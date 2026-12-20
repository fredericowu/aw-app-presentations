// Client-side presentation cache: a localStorage map of
// ``{id: {checksum, cached, ...list metadata}}`` plus a low-priority HTML
// prefetcher and a conditional revalidation helper. Framework-free and
// dependency-injected (storage / fetch / idle scheduler) so the exact logic
// the gallery runs is unit-testable under ``node --test`` (ui/tests).
//
// ``checksum`` is the server's md5 of the presentation html (list payload,
// WS events, the /html ETag and thumbnail ``?v=``). ``cached`` is the
// checksum whose HTML this browser has already prefetched, so "only fetch
// HTML for ids whose checksum differs or is missing" is ``cached !== checksum``.

export const CACHE_KEY = 'aw-presentations-cache-v2';
// The map is per workspace API origin: `scope` namespaces the storage key so a
// different workspace/tenant never paints another one's titles and tags.
export const cacheKeyFor = (scope) => (scope ? `${CACHE_KEY}:${scope}` : CACHE_KEY);
export const PREFETCH_COUNT = 12;
export const PREFETCH_CONCURRENCY = 2;

// Older servers have no checksum; updated_at is the next-best version.
export function versionOf(p) {
  if (!p) return '';
  if (p.checksum) return String(p.checksum);
  return p.updated_at != null ? String(p.updated_at) : '';
}

function defaultIdle(fn) {
  if (typeof requestIdleCallback === 'function') return requestIdleCallback(fn, { timeout: 2000 });
  return setTimeout(fn, 200);
}

export function createPresentationCache({
  storage,
  scope = '',
  fetchFn,
  htmlUrl,
  idle = defaultIdle,
  prefetchCount = PREFETCH_COUNT,
  concurrency = PREFETCH_CONCURRENCY,
} = {}) {
  const key = cacheKeyFor(scope);
  // Bumped by clear(): an await that straddles an identity change must not
  // write the previous identity's data back (see revalidate()).
  let generation = 0;
  // Pre-scoping builds stored the list under the bare key, unscoped, so it
  // could hold another tenant's titles. Nothing reads it any more: remove it.
  if (scope) { try { storage && storage.removeItem(CACHE_KEY); } catch { /* non-fatal */ } }
  const stats = { prefetched: 0, revalidated: 0, notModified: 0 };
  let entries = {};
  try {
    const raw = storage && storage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : null;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) entries = parsed;
  } catch { /* corrupt or unavailable storage: start empty */ }

  const listeners = new Set();
  const queue = [];          // [{id, version}]
  const queued = new Set();  // `${id}@${version}`
  let running = 0;

  function persist() {
    try { storage && storage.setItem(key, JSON.stringify(entries)); } catch { /* quota: non-fatal */ }
  }
  function emit() { listeners.forEach((fn) => { try { fn(); } catch { /* listener bug must not break the cache */ } }); }
  function meta(p, prev) {
    // `cached` survives only while the version it was recorded for is current.
    const version = versionOf(p);
    return { ...p, checksum: version, cached: prev && prev.cached === version ? prev.cached : null };
  }
  const needsFetch = (id) => {
    const e = entries[id];
    return !!e && e.cached !== e.checksum;
  };

  function list() {
    // eslint-disable-next-line no-unused-vars
    return Object.values(entries).map(({ cached, ...rest }) => rest);
  }

  // Replace the whole known set from a full list (REST list, or WS init/re-sync
  // after a reconnect). Returns what actually changed vs. the stored map.
  function sync(items) {
    const next = {};
    const changed = [];
    const removed = [];
    for (const p of items || []) {
      if (!p || !p.id) continue;
      const prev = entries[p.id];
      next[p.id] = meta(p, prev);
      if (!prev || prev.checksum !== next[p.id].checksum) changed.push(p.id);
    }
    for (const id of Object.keys(entries)) if (!(id in next)) removed.push(id);
    entries = next;
    persist();
    if (changed.length || removed.length) emit();
    return { changed, removed };
  }

  // One WS event. Returns {action, id, changed}; `changed` is true when the
  // content version differs from what we had (a create is always changed).
  function applyEvent(msg) {
    if (!msg || msg.type !== 'presentation_update') return null;
    if (msg.action === 'delete') {
      const had = msg.id in entries;
      delete entries[msg.id];
      persist();
      if (had) emit();
      return { action: 'delete', id: msg.id, changed: had };
    }
    const p = msg.presentation;
    if (!p || !p.id) return null;
    const prev = entries[p.id];
    entries[p.id] = meta(p, prev);
    persist();
    emit();
    return { action: msg.action, id: p.id, changed: !prev || prev.checksum !== entries[p.id].checksum };
  }

  // ---- low-priority HTML prefetch -----------------------------------------
  function pump() {
    while (running < concurrency && queue.length) {
      const job = queue.shift();
      queued.delete(`${job.id}@${job.version}`);
      const e = entries[job.id];
      if (!e || e.checksum !== job.version || e.cached === job.version) continue;  // stale/obsolete job
      running += 1;
      const run = async () => {
        try {
          const r = await fetchFn(htmlUrl(job.id, job.version), { credentials: 'include', priority: 'low' });
          if (r && r.ok) {
            await r.arrayBuffer();  // drain so the body lands in the HTTP cache
            stats.prefetched += 1;
            const cur = entries[job.id];
            if (cur && cur.checksum === job.version) { cur.cached = job.version; persist(); }
          }
        } catch { /* best effort: the iframe just fetches it itself */ }
        finally { running -= 1; pump(); }
      };
      if (job.urgent) run(); else idle(run);
    }
  }

  // urgent: skip the idle wait and jump the queue (a brand-new presentation).
  function prefetch(id, { urgent = false } = {}) {
    const e = entries[id];
    if (!e || !needsFetch(id)) return false;
    const key = `${id}@${e.checksum}`;
    if (queued.has(key)) return false;
    queued.add(key);
    const job = { id, version: e.checksum, urgent };
    if (urgent) queue.unshift(job); else queue.push(job);
    pump();
    return true;
  }

  // Newest-N by created_at, only those whose HTML is not yet cached at the
  // current checksum. Returns the ids it queued.
  function prefetchNewest(n = prefetchCount) {
    const ids = Object.values(entries)
      .sort((a, b) => (b.created_at || 0) - (a.created_at || 0))
      .slice(0, n)
      .map((e) => e.id);
    return ids.filter((id) => prefetch(id));
  }

  // Hover revalidation: conditional GET with If-None-Match. 304 -> nothing
  // to do. 200 with a different ETag -> adopt the new checksum and prefetch
  // the new version right away. 404 -> drop the entry.
  async function revalidate(id) {
    const e = entries[id];
    if (!e) return { status: 'unknown' };
    stats.revalidated += 1;
    const gen = generation;
    try {
      const r = await fetchFn(htmlUrl(id), {
        credentials: 'include',
        cache: 'no-store',
        headers: { 'If-None-Match': `"${e.checksum}"` },
      });
      if (gen !== generation) return { status: 'stale' };  // clear() ran while in flight
      if (r.status === 304) { stats.notModified += 1; return { status: 'fresh', checksum: e.checksum }; }
      if (r.status === 404) { delete entries[id]; persist(); emit(); return { status: 'gone' }; }
      if (!r.ok) return { status: 'error' };
      const etag = (r.headers.get('etag') || '').replace(/^W\//, '').replace(/"/g, '').replace(/-gzip$/, '');  // edge gzip suffixes the ETag
      if (!etag || etag === e.checksum) return { status: 'fresh', checksum: e.checksum };
      entries[id] = { ...e, checksum: etag, cached: null };
      persist();
      emit();
      prefetch(id, { urgent: true });
      return { status: 'changed', checksum: etag };
    } catch {
      return { status: 'error' };
    }
  }

  // Identity change (logout / 401): drop everything, in memory and on disk.
  function clear() {
    generation += 1;
    entries = {};
    queue.length = 0;
    queued.clear();
    try { storage && storage.removeItem(key); } catch { /* non-fatal */ }
    emit();
  }

  return {
    clear, list, sync, applyEvent, prefetch, prefetchNewest, revalidate, needsFetch,
    get: (id) => entries[id] || null,
    subscribe: (fn) => { listeners.add(fn); return () => listeners.delete(fn); },
    stats,
  };
}
