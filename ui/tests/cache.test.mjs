// node --test ui/tests
import test from 'node:test';
import assert from 'node:assert/strict';
import { createPresentationCache, CACHE_KEY, cacheKeyFor, versionOf } from '../src/cache.js';

const mem = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k), _m: m }; };
const ok = (headers = {}) => ({ ok: true, status: 200, headers: new Map(Object.entries(headers)), arrayBuffer: async () => new ArrayBuffer(0) });
const nm = () => ({ ok: false, status: 304, headers: new Map(), arrayBuffer: async () => new ArrayBuffer(0) });
const hdr = (r) => { const h = r.headers; return { get: (k) => h.get(k.toLowerCase()) ?? null }; };
const resp = (r) => ({ ...r, headers: hdr(r) });

function make({ fetchImpl } = {}) {
  const calls = [];
  const storage = mem();
  const fetchFn = async (url, opts) => { calls.push({ url, opts }); return fetchImpl ? fetchImpl(url, opts) : resp(ok()); };
  const idle = (fn) => fn();  // run immediately; ordering is what we test
  const htmlUrl = (id, v) => `/p/${id}/html` + (v ? `?v=${v}` : '');
  const cache = createPresentationCache({ storage, fetchFn, htmlUrl, idle, prefetchCount: 3, concurrency: 2 });
  return { cache, calls, storage, htmlUrl, fetchFn, idle };
}
const P = (id, checksum, created_at) => ({ id, title: id, checksum, created_at });
const tick = () => new Promise((r) => setTimeout(r, 0));

test('sync persists {id: {checksum}} to storage and reload sees it', () => {
  const { cache, storage, fetchFn, htmlUrl, idle } = make();
  cache.sync([P('a', 'c1', 3), P('b', 'c2', 2)]);
  const raw = JSON.parse(storage.getItem(CACHE_KEY));
  assert.equal(raw.a.checksum, 'c1');
  const again = createPresentationCache({ storage, fetchFn, htmlUrl, idle });
  assert.deepEqual(again.list().map((p) => p.id).sort(), ['a', 'b']);
});

test('prefetch only the newest N, and only ids whose checksum is missing/different', async () => {
  const { cache, calls } = make();
  cache.sync([P('a', 'c1', 5), P('b', 'c2', 4), P('c', 'c3', 3), P('d', 'c4', 2)]);
  cache.prefetchNewest();
  await tick(); await tick();
  assert.deepEqual(calls.map((c) => c.url).sort(), ['/p/a/html?v=c1', '/p/b/html?v=c2', '/p/c/html?v=c3']);
  assert.ok(calls.every((c) => c.opts.priority === 'low'));

  // Second load, same checksums: zero requests.
  calls.length = 0;
  cache.sync([P('a', 'c1', 5), P('b', 'c2', 4), P('c', 'c3', 3), P('d', 'c4', 2)]);
  cache.prefetchNewest();
  await tick();
  assert.equal(calls.length, 0);

  // One checksum changed: exactly that one is fetched.
  cache.sync([P('a', 'c1', 5), P('b', 'c2-new', 4), P('c', 'c3', 3), P('d', 'c4', 2)]);
  cache.prefetchNewest();
  await tick();
  assert.deepEqual(calls.map((c) => c.url), ['/p/b/html?v=c2-new']);
});

test('cached state survives reload (localStorage), so a reload costs zero HTML requests', async () => {
  const a = make();
  a.cache.sync([P('a', 'c1', 5)]);
  a.cache.prefetchNewest();
  await tick();
  const b = createPresentationCache({ storage: a.storage, fetchFn: a.fetchFn, htmlUrl: a.htmlUrl, idle: a.idle });
  a.calls.length = 0;
  b.sync([P('a', 'c1', 5)]);
  b.prefetchNewest();
  await tick();
  assert.equal(a.calls.length, 0);
});

test('WS init re-sync after reconnect: changed + removed reported, only changed refetched', async () => {
  const { cache, calls } = make();
  cache.sync([P('a', 'c1', 3), P('b', 'c2', 2)]);
  cache.prefetchNewest(); await tick();
  calls.length = 0;
  const diff = cache.sync([P('a', 'c1', 3), P('c', 'c9', 4)]);   // b deleted, c created while offline
  assert.deepEqual(diff.removed, ['b']);
  assert.deepEqual(diff.changed, ['c']);
  cache.prefetchNewest(); await tick();
  assert.deepEqual(calls.map((c) => c.url), ['/p/c/html?v=c9']);
  assert.equal(cache.get('b'), null);
});

test('WS create is pre-cached right away (urgent, no idle wait)', async () => {
  let idleCalls = 0;
  const { cache, calls, storage, htmlUrl, fetchFn } = make();
  const c2 = createPresentationCache({ storage, fetchFn, htmlUrl, idle: (fn) => { idleCalls += 1; fn(); } });
  const r = c2.applyEvent({ type: 'presentation_update', action: 'create', presentation: P('n', 'x1', 9) });
  assert.equal(r.changed, true);
  c2.prefetch('n', { urgent: true });
  await tick();
  assert.equal(idleCalls, 0);
  assert.deepEqual(calls.map((c) => c.url), ['/p/n/html?v=x1']);
  void cache;
});

test('WS update changes checksum -> needs refetch; same checksum -> no change; delete removes', async () => {
  const { cache } = make();
  cache.applyEvent({ type: 'presentation_update', action: 'create', presentation: P('a', 'c1', 1) });
  cache.prefetch('a', { urgent: true }); await tick();
  assert.equal(cache.needsFetch('a'), false);
  const same = cache.applyEvent({ type: 'presentation_update', action: 'update', presentation: { ...P('a', 'c1', 1), title: 'renamed' } });
  assert.equal(same.changed, false);
  assert.equal(cache.needsFetch('a'), false);           // title edit keeps the cached html valid
  const diff = cache.applyEvent({ type: 'presentation_update', action: 'update', presentation: P('a', 'c2', 1) });
  assert.equal(diff.changed, true);
  assert.equal(cache.needsFetch('a'), true);
  cache.applyEvent({ type: 'presentation_update', action: 'delete', id: 'a' });
  assert.equal(cache.get('a'), null);
  assert.equal(cache.applyEvent({ type: 'other' }), null);
});

test('concurrency is capped', async () => {
  let live = 0; let peak = 0;
  const { cache } = make({ fetchImpl: async () => { live += 1; peak = Math.max(peak, live); await tick(); live -= 1; return resp(ok()); } });
  cache.sync(Array.from({ length: 8 }, (_, i) => P(`p${i}`, `c${i}`, i)));
  cache.prefetchNewest(8);
  for (let i = 0; i < 12; i++) await tick();
  assert.ok(peak <= 2, `peak ${peak}`);
  assert.equal(cache.stats.prefetched, 8);
});

test('hover revalidation: 304 sends If-None-Match and changes nothing', async () => {
  const { cache, calls } = make({ fetchImpl: async () => resp(nm()) });
  cache.sync([P('a', 'c1', 1)]);
  const r = await cache.revalidate('a');
  assert.equal(r.status, 'fresh');
  assert.equal(calls[0].opts.headers['If-None-Match'], '"c1"');
  assert.equal(cache.get('a').checksum, 'c1');
  assert.equal(calls.length, 1);
  assert.equal(cache.stats.notModified, 1);
});

test('hover revalidation: changed ETag adopts checksum and prefetches the new version', async () => {
  const { cache, calls } = make({
    fetchImpl: async (url, opts) => (opts.headers && opts.headers['If-None-Match']
      ? resp(ok({ etag: '"c2"' })) : resp(ok())),
  });
  cache.sync([P('a', 'c1', 1)]);
  const r = await cache.revalidate('a');
  assert.deepEqual(r, { status: 'changed', checksum: 'c2' });
  await tick();
  assert.equal(cache.get('a').checksum, 'c2');
  assert.ok(calls.some((c) => c.url === '/p/a/html?v=c2'));
  assert.equal(cache.get('a').cached, 'c2');
});

test('hover revalidation: 404 drops the entry', async () => {
  const { cache } = make({ fetchImpl: async () => resp({ ok: false, status: 404, headers: new Map() }) });
  cache.sync([P('a', 'c1', 1)]);
  assert.equal((await cache.revalidate('a')).status, 'gone');
  assert.equal(cache.get('a'), null);
});

test('versionOf falls back to updated_at for servers without checksum', () => {
  assert.equal(versionOf({ checksum: 'x', updated_at: 5 }), 'x');
  assert.equal(versionOf({ updated_at: 5 }), '5');
});

test('cache is scoped per workspace: another scope never sees the stored list', () => {
  const { storage, fetchFn, htmlUrl, idle } = make();
  const a = createPresentationCache({ storage, scope: 'https://ws-a/api', fetchFn, htmlUrl, idle });
  a.sync([P('a', 'c1', 1)]);
  assert.ok(storage.getItem(cacheKeyFor('https://ws-a/api')));
  const b = createPresentationCache({ storage, scope: 'https://ws-b/api', fetchFn, htmlUrl, idle });
  assert.deepEqual(b.list(), []);
  const a2 = createPresentationCache({ storage, scope: 'https://ws-a/api', fetchFn, htmlUrl, idle });
  assert.deepEqual(a2.list().map((p) => p.id), ['a']);
});

test('clear() drops memory and storage (identity change)', () => {
  const { storage, fetchFn, htmlUrl, idle } = make();
  const c = createPresentationCache({ storage, scope: 's', fetchFn, htmlUrl, idle });
  c.sync([P('a', 'c1', 1)]);
  c.clear();
  assert.deepEqual(c.list(), []);
  assert.equal(storage.getItem(cacheKeyFor('s')), null);
});

test('edit refresh: a WS update with a new checksum triggers an urgent prefetch of the new version', async () => {
  const { cache, calls } = make();
  cache.sync([P('a', 'c1', 1)]);
  await tick();
  calls.length = 0;
  const r = cache.applyEvent({ type: 'presentation_update', action: 'update', presentation: P('a', 'c2', 1) });
  assert.equal(r.changed, true);
  cache.prefetch('a', { urgent: true });
  await tick();
  assert.ok(calls.some((c) => c.url.includes('v=c2')));
});

test('clear() while a revalidate is in flight: a late 200 / 404 must not repopulate or persist', async () => {
  for (const status of [200, 404]) {
    let release;
    const gate = new Promise((r) => { release = r; });
    const { storage, htmlUrl, idle } = make();
    const fetchFn = async () => {
      await gate;
      return status === 404
        ? resp({ ok: false, status: 404, headers: new Map() })
        : resp(ok({ etag: '"c2"' }));
    };
    const c = createPresentationCache({ storage, scope: 's', fetchFn, htmlUrl, idle });
    c.sync([P('a', 'c1', 1)]);
    const pending = c.revalidate('a');
    c.clear();
    release();
    const r = await pending;
    assert.equal(r.status, 'stale');
    assert.deepEqual(c.list(), []);
    assert.equal(storage.getItem(cacheKeyFor('s')), null);
  }
});

test('scoped cache removes the legacy unscoped key once at construction', () => {
  const { storage, fetchFn, htmlUrl, idle } = make();
  storage.setItem(CACHE_KEY, JSON.stringify({ old: { id: 'old', checksum: 'x' } }));
  createPresentationCache({ storage, scope: 'https://ws-a/api', fetchFn, htmlUrl, idle });
  assert.equal(storage.getItem(CACHE_KEY), null);
  // unscoped construction (no scope) must keep using the bare key
  storage.setItem(CACHE_KEY, '{}');
  createPresentationCache({ storage, fetchFn, htmlUrl, idle });
  assert.equal(storage.getItem(CACHE_KEY), '{}');
});

test('revalidate strips the edge "-gzip" ETag suffix so the adopted checksum matches the list payload', async () => {
  const { cache } = make({ fetchImpl: async () => resp(ok({ etag: '"c2-gzip"' })) });
  cache.sync([P('a', 'c1', 1)]);
  const r = await cache.revalidate('a');
  assert.equal(r.status, 'changed');
  assert.equal(r.checksum, 'c2');
  assert.equal(cache.get('a').checksum, 'c2');
});
