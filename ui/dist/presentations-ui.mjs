function Me(e, t) {
  if (e.match(/^[a-z]+:\/\//i))
    return e;
  if (e.match(/^\/\//))
    return window.location.protocol + e;
  if (e.match(/^[a-z]+:/i))
    return e;
  const n = document.implementation.createHTMLDocument(), r = n.createElement("base"), a = n.createElement("a");
  return n.head.appendChild(r), n.body.appendChild(a), t && (r.href = t), a.href = e, a.href;
}
const He = /* @__PURE__ */ (() => {
  let e = 0;
  const t = () => (
    // eslint-disable-next-line no-bitwise
    `0000${(Math.random() * 36 ** 4 << 0).toString(36)}`.slice(-4)
  );
  return () => (e += 1, `u${t()}${e}`);
})();
function K(e) {
  const t = [];
  for (let n = 0, r = e.length; n < r; n++)
    t.push(e[n]);
  return t;
}
let te = null;
function Te(e = {}) {
  return te || (e.includeStyleProperties ? (te = e.includeStyleProperties, te) : (te = K(window.getComputedStyle(document.documentElement)), te));
}
function ce(e, t) {
  const r = (e.ownerDocument.defaultView || window).getComputedStyle(e).getPropertyValue(t);
  return r ? parseFloat(r.replace("px", "")) : 0;
}
function ze(e) {
  const t = ce(e, "border-left-width"), n = ce(e, "border-right-width");
  return e.clientWidth + t + n;
}
function Ie(e) {
  const t = ce(e, "border-top-width"), n = ce(e, "border-bottom-width");
  return e.clientHeight + t + n;
}
function $e(e, t = {}) {
  const n = t.width || ze(e), r = t.height || Ie(e);
  return { width: n, height: r };
}
function Ve() {
  let e, t;
  try {
    t = process;
  } catch {
  }
  const n = t && t.env ? t.env.devicePixelRatio : null;
  return n && (e = parseInt(n, 10), Number.isNaN(e) && (e = 1)), e || window.devicePixelRatio || 1;
}
const V = 16384;
function je(e) {
  (e.width > V || e.height > V) && (e.width > V && e.height > V ? e.width > e.height ? (e.height *= V / e.width, e.width = V) : (e.width *= V / e.height, e.height = V) : e.width > V ? (e.height *= V / e.width, e.width = V) : (e.width *= V / e.height, e.height = V));
}
function le(e) {
  return new Promise((t, n) => {
    const r = new Image();
    r.onload = () => {
      r.decode().then(() => {
        requestAnimationFrame(() => t(r));
      });
    }, r.onerror = n, r.crossOrigin = "anonymous", r.decoding = "async", r.src = e;
  });
}
async function Be(e) {
  return Promise.resolve().then(() => new XMLSerializer().serializeToString(e)).then(encodeURIComponent).then((t) => `data:image/svg+xml;charset=utf-8,${t}`);
}
async function Ge(e, t, n) {
  const r = "http://www.w3.org/2000/svg", a = document.createElementNS(r, "svg"), o = document.createElementNS(r, "foreignObject");
  return a.setAttribute("width", `${t}`), a.setAttribute("height", `${n}`), a.setAttribute("viewBox", `0 0 ${t} ${n}`), o.setAttribute("width", "100%"), o.setAttribute("height", "100%"), o.setAttribute("x", "0"), o.setAttribute("y", "0"), o.setAttribute("externalResourcesRequired", "true"), a.appendChild(o), o.appendChild(e), Be(a);
}
const I = (e, t) => {
  if (e instanceof t)
    return !0;
  const n = Object.getPrototypeOf(e);
  return n === null ? !1 : n.constructor.name === t.name || I(n, t);
};
function qe(e) {
  const t = e.getPropertyValue("content");
  return `${e.cssText} content: '${t.replace(/'|"/g, "")}';`;
}
function Je(e, t) {
  return Te(t).map((n) => {
    const r = e.getPropertyValue(n), a = e.getPropertyPriority(n);
    return `${n}: ${r}${a ? " !important" : ""};`;
  }).join(" ");
}
function Xe(e, t, n, r) {
  const a = `.${e}:${t}`, o = n.cssText ? qe(n) : Je(n, r);
  return document.createTextNode(`${a}{${o}}`);
}
function Ee(e, t, n, r) {
  const a = window.getComputedStyle(e, n), o = a.getPropertyValue("content");
  if (o === "" || o === "none")
    return;
  const c = He();
  try {
    t.className = `${t.className} ${c}`;
  } catch {
    return;
  }
  const u = document.createElement("style");
  u.appendChild(Xe(c, n, a, r)), t.appendChild(u);
}
function Ke(e, t, n) {
  Ee(e, t, ":before", n), Ee(e, t, ":after", n);
}
const ke = "application/font-woff", Se = "image/jpeg", Ye = {
  woff: ke,
  woff2: ke,
  ttf: "application/font-truetype",
  eot: "application/vnd.ms-fontobject",
  png: "image/png",
  jpg: Se,
  jpeg: Se,
  gif: "image/gif",
  tiff: "image/tiff",
  svg: "image/svg+xml",
  webp: "image/webp"
};
function Qe(e) {
  const t = /\.([^./]*?)$/g.exec(e);
  return t ? t[1] : "";
}
function me(e) {
  const t = Qe(e).toLowerCase();
  return Ye[t] || "";
}
function Ze(e) {
  return e.split(/,/)[1];
}
function pe(e) {
  return e.search(/^(data:)/) !== -1;
}
function et(e, t) {
  return `data:${t};base64,${e}`;
}
async function Oe(e, t, n) {
  const r = await fetch(e, t);
  if (r.status === 404)
    throw new Error(`Resource "${r.url}" not found`);
  const a = await r.blob();
  return new Promise((o, c) => {
    const u = new FileReader();
    u.onerror = c, u.onloadend = () => {
      try {
        o(n({ res: r, result: u.result }));
      } catch (p) {
        c(p);
      }
    }, u.readAsDataURL(a);
  });
}
const fe = {};
function tt(e, t, n) {
  let r = e.replace(/\?.*/, "");
  return n && (r = e), /ttf|otf|eot|woff2?/i.test(r) && (r = r.replace(/.*\//, "")), t ? `[${t}]${r}` : r;
}
async function ge(e, t, n) {
  const r = tt(e, t, n.includeQueryParams);
  if (fe[r] != null)
    return fe[r];
  n.cacheBust && (e += (/\?/.test(e) ? "&" : "?") + (/* @__PURE__ */ new Date()).getTime());
  let a;
  try {
    const o = await Oe(e, n.fetchRequestInit, ({ res: c, result: u }) => (t || (t = c.headers.get("Content-Type") || ""), Ze(u)));
    a = et(o, t);
  } catch (o) {
    a = n.imagePlaceholder || "";
    let c = `Failed to fetch resource: ${e}`;
    o && (c = typeof o == "string" ? o : o.message), c && console.warn(c);
  }
  return fe[r] = a, a;
}
async function rt(e) {
  const t = e.toDataURL();
  return t === "data:," ? e.cloneNode(!1) : le(t);
}
async function nt(e, t) {
  if (e.currentSrc) {
    const o = document.createElement("canvas"), c = o.getContext("2d");
    o.width = e.clientWidth, o.height = e.clientHeight, c == null || c.drawImage(e, 0, 0, o.width, o.height);
    const u = o.toDataURL();
    return le(u);
  }
  const n = e.poster, r = me(n), a = await ge(n, r, t);
  return le(a);
}
async function at(e, t) {
  var n;
  try {
    if (!((n = e == null ? void 0 : e.contentDocument) === null || n === void 0) && n.body)
      return await se(e.contentDocument.body, t, !0);
  } catch {
  }
  return e.cloneNode(!1);
}
async function ot(e, t) {
  return I(e, HTMLCanvasElement) ? rt(e) : I(e, HTMLVideoElement) ? nt(e, t) : I(e, HTMLIFrameElement) ? at(e, t) : e.cloneNode(Ne(e));
}
const it = (e) => e.tagName != null && e.tagName.toUpperCase() === "SLOT", Ne = (e) => e.tagName != null && e.tagName.toUpperCase() === "SVG";
async function ct(e, t, n) {
  var r, a;
  if (Ne(t))
    return t;
  let o = [];
  return it(e) && e.assignedNodes ? o = K(e.assignedNodes()) : I(e, HTMLIFrameElement) && (!((r = e.contentDocument) === null || r === void 0) && r.body) ? o = K(e.contentDocument.body.childNodes) : o = K(((a = e.shadowRoot) !== null && a !== void 0 ? a : e).childNodes), o.length === 0 || I(e, HTMLVideoElement) || await o.reduce((c, u) => c.then(() => se(u, n)).then((p) => {
    p && t.appendChild(p);
  }), Promise.resolve()), t;
}
function lt(e, t, n) {
  const r = t.style;
  if (!r)
    return;
  const a = window.getComputedStyle(e);
  a.cssText ? (r.cssText = a.cssText, r.transformOrigin = a.transformOrigin) : Te(n).forEach((o) => {
    let c = a.getPropertyValue(o);
    o === "font-size" && c.endsWith("px") && (c = `${Math.floor(parseFloat(c.substring(0, c.length - 2))) - 0.1}px`), I(e, HTMLIFrameElement) && o === "display" && c === "inline" && (c = "block"), o === "d" && t.getAttribute("d") && (c = `path(${t.getAttribute("d")})`), r.setProperty(o, c, a.getPropertyPriority(o));
  });
}
function st(e, t) {
  I(e, HTMLTextAreaElement) && (t.innerHTML = e.value), I(e, HTMLInputElement) && t.setAttribute("value", e.value);
}
function ut(e, t) {
  if (I(e, HTMLSelectElement)) {
    const n = t, r = Array.from(n.children).find((a) => e.value === a.getAttribute("value"));
    r && r.setAttribute("selected", "");
  }
}
function dt(e, t, n) {
  return I(t, Element) && (lt(e, t, n), Ke(e, t, n), st(e, t), ut(e, t)), t;
}
async function ft(e, t) {
  const n = e.querySelectorAll ? e.querySelectorAll("use") : [];
  if (n.length === 0)
    return e;
  const r = {};
  for (let o = 0; o < n.length; o++) {
    const u = n[o].getAttribute("xlink:href");
    if (u) {
      const p = e.querySelector(u), D = document.querySelector(u);
      !p && D && !r[u] && (r[u] = await se(D, t, !0));
    }
  }
  const a = Object.values(r);
  if (a.length) {
    const o = "http://www.w3.org/1999/xhtml", c = document.createElementNS(o, "svg");
    c.setAttribute("xmlns", o), c.style.position = "absolute", c.style.width = "0", c.style.height = "0", c.style.overflow = "hidden", c.style.display = "none";
    const u = document.createElementNS(o, "defs");
    c.appendChild(u);
    for (let p = 0; p < a.length; p++)
      u.appendChild(a[p]);
    e.appendChild(c);
  }
  return e;
}
async function se(e, t, n) {
  return !n && t.filter && !t.filter(e) ? null : Promise.resolve(e).then((r) => ot(r, t)).then((r) => ct(e, r, t)).then((r) => dt(e, r, t)).then((r) => ft(r, t));
}
const Ae = /url\((['"]?)([^'"]+?)\1\)/g, pt = /url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g, ht = /src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;
function mt(e) {
  const t = e.replace(/([.*+?^${}()|\[\]\/\\])/g, "\\$1");
  return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`, "g");
}
function gt(e) {
  const t = [];
  return e.replace(Ae, (n, r, a) => (t.push(a), n)), t.filter((n) => !pe(n));
}
async function yt(e, t, n, r, a) {
  try {
    const o = n ? Me(t, n) : t, c = me(t);
    let u;
    return a || (u = await ge(o, c, r)), e.replace(mt(t), `$1${u}$3`);
  } catch {
  }
  return e;
}
function xt(e, { preferredFontFormat: t }) {
  return t ? e.replace(ht, (n) => {
    for (; ; ) {
      const [r, , a] = pt.exec(n) || [];
      if (!a)
        return "";
      if (a === t)
        return `src: ${r};`;
    }
  }) : e;
}
function _e(e) {
  return e.search(Ae) !== -1;
}
async function Fe(e, t, n) {
  if (!_e(e))
    return e;
  const r = xt(e, n);
  return gt(r).reduce((o, c) => o.then((u) => yt(u, c, t, n)), Promise.resolve(r));
}
async function re(e, t, n) {
  var r;
  const a = (r = t.style) === null || r === void 0 ? void 0 : r.getPropertyValue(e);
  if (a) {
    const o = await Fe(a, null, n);
    return t.style.setProperty(e, o, t.style.getPropertyPriority(e)), !0;
  }
  return !1;
}
async function wt(e, t) {
  await re("background", e, t) || await re("background-image", e, t), await re("mask", e, t) || await re("-webkit-mask", e, t) || await re("mask-image", e, t) || await re("-webkit-mask-image", e, t);
}
async function vt(e, t) {
  const n = I(e, HTMLImageElement);
  if (!(n && !pe(e.src)) && !(I(e, SVGImageElement) && !pe(e.href.baseVal)))
    return;
  const r = n ? e.src : e.href.baseVal, a = await ge(r, me(r), t);
  await new Promise((o, c) => {
    e.onload = o, e.onerror = t.onImageErrorHandler ? (...p) => {
      try {
        o(t.onImageErrorHandler(...p));
      } catch (D) {
        c(D);
      }
    } : c;
    const u = e;
    u.decode && (u.decode = o), u.loading === "lazy" && (u.loading = "eager"), n ? (e.srcset = "", e.src = a) : e.href.baseVal = a;
  });
}
async function bt(e, t) {
  const r = K(e.childNodes).map((a) => We(a, t));
  await Promise.all(r).then(() => e);
}
async function We(e, t) {
  I(e, Element) && (await wt(e, t), await vt(e, t), await bt(e, t));
}
function Et(e, t) {
  const { style: n } = e;
  t.backgroundColor && (n.backgroundColor = t.backgroundColor), t.width && (n.width = `${t.width}px`), t.height && (n.height = `${t.height}px`);
  const r = t.style;
  return r != null && Object.keys(r).forEach((a) => {
    n[a] = r[a];
  }), e;
}
const Ce = {};
async function Re(e) {
  let t = Ce[e];
  if (t != null)
    return t;
  const r = await (await fetch(e)).text();
  return t = { url: e, cssText: r }, Ce[e] = t, t;
}
async function Pe(e, t) {
  let n = e.cssText;
  const r = /url\(["']?([^"')]+)["']?\)/g, o = (n.match(/url\([^)]+\)/g) || []).map(async (c) => {
    let u = c.replace(r, "$1");
    return u.startsWith("https://") || (u = new URL(u, e.url).href), Oe(u, t.fetchRequestInit, ({ result: p }) => (n = n.replace(c, `url(${p})`), [c, p]));
  });
  return Promise.all(o).then(() => n);
}
function Le(e) {
  if (e == null)
    return [];
  const t = [], n = /(\/\*[\s\S]*?\*\/)/gi;
  let r = e.replace(n, "");
  const a = new RegExp("((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})", "gi");
  for (; ; ) {
    const p = a.exec(r);
    if (p === null)
      break;
    t.push(p[0]);
  }
  r = r.replace(a, "");
  const o = /@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi, c = "((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})", u = new RegExp(c, "gi");
  for (; ; ) {
    let p = o.exec(r);
    if (p === null) {
      if (p = u.exec(r), p === null)
        break;
      o.lastIndex = u.lastIndex;
    } else
      u.lastIndex = o.lastIndex;
    t.push(p[0]);
  }
  return t;
}
async function kt(e, t) {
  const n = [], r = [];
  return e.forEach((a) => {
    if ("cssRules" in a)
      try {
        K(a.cssRules || []).forEach((o, c) => {
          if (o.type === CSSRule.IMPORT_RULE) {
            let u = c + 1;
            const p = o.href, D = Re(p).then((b) => Pe(b, t)).then((b) => Le(b).forEach((B) => {
              try {
                a.insertRule(B, B.startsWith("@import") ? u += 1 : a.cssRules.length);
              } catch (G) {
                console.error("Error inserting rule from remote css", {
                  rule: B,
                  error: G
                });
              }
            })).catch((b) => {
              console.error("Error loading remote css", b.toString());
            });
            r.push(D);
          }
        });
      } catch (o) {
        const c = e.find((u) => u.href == null) || document.styleSheets[0];
        a.href != null && r.push(Re(a.href).then((u) => Pe(u, t)).then((u) => Le(u).forEach((p) => {
          c.insertRule(p, c.cssRules.length);
        })).catch((u) => {
          console.error("Error loading remote stylesheet", u);
        })), console.error("Error inlining remote css file", o);
      }
  }), Promise.all(r).then(() => (e.forEach((a) => {
    if ("cssRules" in a)
      try {
        K(a.cssRules || []).forEach((o) => {
          n.push(o);
        });
      } catch (o) {
        console.error(`Error while reading CSS rules from ${a.href}`, o);
      }
  }), n));
}
function St(e) {
  return e.filter((t) => t.type === CSSRule.FONT_FACE_RULE).filter((t) => _e(t.style.getPropertyValue("src")));
}
async function Ct(e, t) {
  if (e.ownerDocument == null)
    throw new Error("Provided element is not within a Document");
  const n = K(e.ownerDocument.styleSheets), r = await kt(n, t);
  return St(r);
}
function Ue(e) {
  return e.trim().replace(/["']/g, "");
}
function Rt(e) {
  const t = /* @__PURE__ */ new Set();
  function n(r) {
    (r.style.fontFamily || getComputedStyle(r).fontFamily).split(",").forEach((o) => {
      t.add(Ue(o));
    }), Array.from(r.children).forEach((o) => {
      o instanceof HTMLElement && n(o);
    });
  }
  return n(e), t;
}
async function Pt(e, t) {
  const n = await Ct(e, t), r = Rt(e);
  return (await Promise.all(n.filter((o) => r.has(Ue(o.style.fontFamily))).map((o) => {
    const c = o.parentStyleSheet ? o.parentStyleSheet.href : null;
    return Fe(o.cssText, c, t);
  }))).join(`
`);
}
async function Lt(e, t) {
  const n = t.fontEmbedCSS != null ? t.fontEmbedCSS : t.skipFonts ? null : await Pt(e, t);
  if (n) {
    const r = document.createElement("style"), a = document.createTextNode(n);
    r.appendChild(a), e.firstChild ? e.insertBefore(r, e.firstChild) : e.appendChild(r);
  }
}
async function Tt(e, t = {}) {
  const { width: n, height: r } = $e(e, t), a = await se(e, t, !0);
  return await Lt(a, t), await We(a, t), Et(a, t), await Ge(a, n, r);
}
async function $t(e, t = {}) {
  const { width: n, height: r } = $e(e, t), a = await Tt(e, t), o = await le(a), c = document.createElement("canvas"), u = c.getContext("2d"), p = t.pixelRatio || Ve(), D = t.canvasWidth || n, b = t.canvasHeight || r;
  return c.width = D * p, c.height = b * p, t.skipAutoScale || je(c), c.style.width = `${D}`, c.style.height = `${b}`, t.backgroundColor && (u.fillStyle = t.backgroundColor, u.fillRect(0, 0, c.width, c.height)), u.drawImage(o, 0, 0, c.width, c.height), c;
}
async function Ot(e, t = {}) {
  return (await $t(e, t)).toDataURL();
}
const he = "aw-presentations-cache-v2", Nt = (e) => e ? `${he}:${e}` : he, At = 12, _t = 2;
function De(e) {
  return e ? e.checksum ? String(e.checksum) : e.updated_at != null ? String(e.updated_at) : "" : "";
}
function Ft(e) {
  return typeof requestIdleCallback == "function" ? requestIdleCallback(e, { timeout: 2e3 }) : setTimeout(e, 200);
}
function Wt({
  storage: e,
  scope: t = "",
  fetchFn: n,
  htmlUrl: r,
  idle: a = Ft,
  prefetchCount: o = At,
  concurrency: c = _t
} = {}) {
  const u = Nt(t);
  let p = 0;
  if (t)
    try {
      e && e.removeItem(he);
    } catch {
    }
  const D = { prefetched: 0, revalidated: 0, notModified: 0 };
  let b = {};
  try {
    const i = e && e.getItem(u), s = i ? JSON.parse(i) : null;
    s && typeof s == "object" && !Array.isArray(s) && (b = s);
  } catch {
  }
  const B = /* @__PURE__ */ new Set(), G = [], Y = /* @__PURE__ */ new Set();
  let ne = 0;
  function j() {
    try {
      e && e.setItem(u, JSON.stringify(b));
    } catch {
    }
  }
  function q() {
    B.forEach((i) => {
      try {
        i();
      } catch {
      }
    });
  }
  function ae(i, s) {
    const f = De(i);
    return { ...i, checksum: f, cached: s && s.cached === f ? s.cached : null };
  }
  const oe = (i) => {
    const s = b[i];
    return !!s && s.cached !== s.checksum;
  };
  function ue() {
    return Object.values(b).map(({ cached: i, ...s }) => s);
  }
  function de(i) {
    const s = {}, f = [], h = [];
    for (const d of i || []) {
      if (!d || !d.id) continue;
      const S = b[d.id];
      s[d.id] = ae(d, S), (!S || S.checksum !== s[d.id].checksum) && f.push(d.id);
    }
    for (const d of Object.keys(b)) d in s || h.push(d);
    return b = s, j(), (f.length || h.length) && q(), { changed: f, removed: h };
  }
  function ie(i) {
    if (!i || i.type !== "presentation_update") return null;
    if (i.action === "delete") {
      const h = i.id in b;
      return delete b[i.id], j(), h && q(), { action: "delete", id: i.id, changed: h };
    }
    const s = i.presentation;
    if (!s || !s.id) return null;
    const f = b[s.id];
    return b[s.id] = ae(s, f), j(), q(), { action: i.action, id: s.id, changed: !f || f.checksum !== b[s.id].checksum };
  }
  function l() {
    for (; ne < c && G.length; ) {
      const i = G.shift();
      Y.delete(`${i.id}@${i.version}`);
      const s = b[i.id];
      if (!s || s.checksum !== i.version || s.cached === i.version) continue;
      ne += 1;
      const f = async () => {
        try {
          const h = await n(r(i.id, i.version), { credentials: "include", priority: "low" });
          if (h && h.ok) {
            await h.arrayBuffer(), D.prefetched += 1;
            const d = b[i.id];
            d && d.checksum === i.version && (d.cached = i.version, j());
          }
        } catch {
        } finally {
          ne -= 1, l();
        }
      };
      i.urgent ? f() : a(f);
    }
  }
  function g(i, { urgent: s = !1 } = {}) {
    const f = b[i];
    if (!f || !oe(i)) return !1;
    const h = `${i}@${f.checksum}`;
    if (Y.has(h)) return !1;
    Y.add(h);
    const d = { id: i, version: f.checksum, urgent: s };
    return s ? G.unshift(d) : G.push(d), l(), !0;
  }
  function w(i = o) {
    return Object.values(b).sort((f, h) => (h.created_at || 0) - (f.created_at || 0)).slice(0, i).map((f) => f.id).filter((f) => g(f));
  }
  async function P(i) {
    const s = b[i];
    if (!s) return { status: "unknown" };
    D.revalidated += 1;
    const f = p;
    try {
      const h = await n(r(i), {
        credentials: "include",
        cache: "no-store",
        headers: { "If-None-Match": `"${s.checksum}"` }
      });
      if (f !== p) return { status: "stale" };
      if (h.status === 304)
        return D.notModified += 1, { status: "fresh", checksum: s.checksum };
      if (h.status === 404)
        return delete b[i], j(), q(), { status: "gone" };
      if (!h.ok) return { status: "error" };
      const d = (h.headers.get("etag") || "").replace(/^W\//, "").replace(/"/g, "").replace(/-gzip$/, "");
      return !d || d === s.checksum ? { status: "fresh", checksum: s.checksum } : (b[i] = { ...s, checksum: d, cached: null }, j(), q(), g(i, { urgent: !0 }), { status: "changed", checksum: d });
    } catch {
      return { status: "error" };
    }
  }
  function k() {
    p += 1, b = {}, G.length = 0, Y.clear();
    try {
      e && e.removeItem(u);
    } catch {
    }
    q();
  }
  return {
    clear: k,
    list: ue,
    sync: de,
    applyEvent: ie,
    prefetch: g,
    prefetchNewest: w,
    revalidate: P,
    needsFetch: oe,
    get: (i) => b[i] || null,
    subscribe: (i) => (B.add(i), () => B.delete(i)),
    stats: D
  };
}
function Ut(e) {
  var ie;
  const { useState: t, useRef: n, useCallback: r, useEffect: a } = e.React, o = 1280, c = 832, u = (l, g) => e.app.absoluteApiUrl(`/presentations/${l}/html`) + (g ? `?v=${encodeURIComponent(g)}` : ""), p = Wt({
    storage: (() => {
      try {
        return window.localStorage;
      } catch {
        return null;
      }
    })(),
    // Per workspace API origin, so another tenant's titles never flash here.
    scope: e.app.absoluteApiUrl("/"),
    fetchFn: (l, g) => fetch(l, g),
    htmlUrl: u
  });
  try {
    window.addEventListener("aw-auth-failed", () => p.clear());
  } catch {
  }
  function D(l) {
    p.sync(l), p.prefetchNewest();
  }
  function b(l) {
    const g = l === void 0, [w, P] = t(() => g ? p.list() : []), [k, i] = t(() => g && p.list().length === 0), [s, f] = t(""), [h, d] = t(null), [S, T] = t(!1), m = n(""), $ = n(null), E = n(0);
    a(() => {
      g && (async () => {
        try {
          const O = await (await e.sdk.api.fetch(e.app.apiUrl("/presentations"))).json();
          Array.isArray(O) && (D(O), P(O));
        } catch {
        } finally {
          i(!1);
        }
      })();
    }, [g]);
    const C = r((F) => {
      clearTimeout($.current);
      const O = F.trim();
      if (!O) {
        d(null), T(!1);
        return;
      }
      T(!0), $.current = setTimeout(async () => {
        const y = ++E.current;
        try {
          const N = await (await e.sdk.api.fetch(e.app.apiUrl("/presentations?q=" + encodeURIComponent(O)))).json();
          y === E.current && (d(Array.isArray(N) ? N : []), T(!1));
        } catch {
          y === E.current && (d([]), T(!1));
        }
      }, 200);
    }, []);
    a(() => () => clearTimeout($.current), []);
    const z = r((F) => {
      const O = F.target.value;
      m.current = O, f(O), C(O);
    }, [C]);
    a(() => {
      const F = (O) => {
        const y = O.detail;
        !y || y.type !== "presentation_update" || (g && (y.action === "create" ? P((W) => [...W.filter((N) => N.id !== y.presentation.id), y.presentation]) : y.action === "update" ? P((W) => W.map((N) => N.id === y.presentation.id ? y.presentation : N)) : y.action === "delete" && P((W) => W.filter((N) => N.id !== y.id))), y.action === "create" || y.action === "update" ? m.current.trim() && C(m.current) : y.action === "delete" && d((W) => W && W.filter((N) => N.id !== y.id)));
      };
      return window.addEventListener("aw-presentation-update", F), () => window.removeEventListener("aw-presentation-update", F);
    }, [g, C]);
    const A = [...g ? w : l].sort((F, O) => (O.created_at || 0) - (F.created_at || 0)), R = h ?? A, H = r(async (F) => {
      await e.sdk.api.fetch(e.app.apiUrl(`/presentations/${F}`), { method: "DELETE" });
    }, []);
    return { loading: k, term: s, handleTermChange: z, results: h, searchLoading: S, visible: R, count: A.length, deletePresentation: H };
  }
  function B() {
    const [l, g] = t([]), w = r((d, S) => {
      var T;
      (T = window.__awOpenAppWindow) == null || T.call(window, "presentations.viewer", d, S);
    }, []);
    a(() => (window.__awOpenPresentation = (d) => {
      const S = l.find((T) => T.id === d);
      w(d, S == null ? void 0 : S.title);
    }, () => {
      delete window.__awOpenPresentation;
    }), [l, w]), a(() => {
      var T;
      const d = (T = e.sdk.ws) == null ? void 0 : T.createSharedSocket;
      if (!d) {
        console.warn("[presentations] host.sdk.ws.createSharedSocket is unavailable (SPA too old for aw-ws/1 §9.1) — live updates disabled.");
        return;
      }
      return d({
        url: () => e.app.wsUrl("/ws"),
        initType: "presentation_init",
        onFrame: (m) => {
          if (m.type === "presentation_init") {
            const E = m.presentations || [];
            g(E), D(E);
            return;
          }
          if (m.type !== "presentation_update") return;
          const $ = p.applyEvent(m);
          $ && $.changed && m.action === "create" ? p.prefetch(m.presentation.id, { urgent: !0 }) : $ && $.changed && m.action === "update" && p.get(m.presentation.id) && p.prefetch(m.presentation.id);
          try {
            window.dispatchEvent(new CustomEvent("aw-presentation-update", { detail: m }));
          } catch {
          }
          m.action === "create" ? (g((E) => [...E.filter((C) => C.id !== m.presentation.id), m.presentation]), m.presentation.visible !== !1 && !m.silent && w(m.presentation.id, m.presentation.title)) : m.action === "update" ? g((E) => E.map((C) => C.id === m.presentation.id ? m.presentation : C)) : m.action === "delete" && g((E) => E.filter((C) => C.id !== m.id));
        },
        onStatus: ({ state: m }) => {
          if (m === "fatal")
            try {
              window.dispatchEvent(new Event("aw-auth-failed"));
            } catch {
            }
        }
      }).retain();
    }, [w]);
    const P = b(l), [k, i] = t(!1), s = n(null), f = r(() => {
      clearTimeout(s.current), i(!0);
    }, []), h = r(() => {
      clearTimeout(s.current), s.current = setTimeout(() => i(!1), 150);
    }, []);
    return a(() => () => clearTimeout(s.current), []), /* @__PURE__ */ e.h("div", { className: "relative", onMouseEnter: f, onMouseLeave: h }, /* @__PURE__ */ e.h(
      "button",
      {
        onClick: () => {
          var d;
          return (d = window.__awOpenAppWindow) == null ? void 0 : d.call(window, "presentations.gallery", void 0, "Presentations");
        },
        className: "px-3 py-1 text-xs rounded transition-colors cursor-pointer text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-white/5"
      },
      "Presentation",
      l.length > 0 && /* @__PURE__ */ e.h("span", { className: "ml-1.5 inline-flex items-center justify-center min-w-[16px] h-[16px] rounded-full text-[9px] font-bold px-1 bg-[var(--color-accent)]/20 text-[var(--color-accent)]" }, l.length)
    ), k && /* @__PURE__ */ e.h(
      "div",
      {
        className: "absolute left-0 top-full mt-2 z-50 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg shadow-2xl p-3",
        style: { minWidth: 320, maxWidth: 720 }
      },
      /* @__PURE__ */ e.h(
        Y,
        {
          gallery: P,
          onOpen: (d, S) => {
            i(!1), w(d, S);
          },
          cardMinWidth: 160,
          showSectionLabel: !0,
          inputWrapperClassName: "mb-2",
          inputClassName: "w-full text-[11px] bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded px-2 py-1.5 text-[var(--color-text-primary)] outline-none focus:border-[var(--color-accent)]",
          resultsWrapperClassName: "overflow-y-auto",
          resultsWrapperStyle: { maxHeight: "70vh" },
          gridGapClassName: "gap-2",
          emptyPaddingClassName: "px-4 py-6"
        }
      )
    ));
  }
  function G({ presentation: l, onClick: g, onDelete: w }) {
    const P = n(null), [k, i] = t(0.16), [s, f] = t(typeof IntersectionObserver > "u"), [h, d] = t(null), S = h || De(l);
    a(() => {
      d(null);
    }, [l.checksum]);
    const T = n(0), m = r(() => {
      const L = Date.now();
      L - T.current < 15e3 || (T.current = L, p.revalidate(l.id).then((A) => {
        A && A.status === "changed" && d(A.checksum);
      }));
    }, [l.id]), $ = o, E = c, C = E / $;
    a(() => {
      const L = P.current;
      if (!L || typeof ResizeObserver > "u") return;
      const A = new ResizeObserver((R) => {
        for (const H of R) {
          const F = H.contentRect.width;
          F > 0 && i(F / $);
        }
      });
      return A.observe(L), () => A.disconnect();
    }, []), a(() => {
      const L = P.current;
      if (s || !L) return;
      const A = new IntersectionObserver((R) => {
        R.some((H) => H.isIntersecting) && (f(!0), A.disconnect());
      }, { rootMargin: "200px" });
      return A.observe(L), () => A.disconnect();
    }, [s]);
    const z = l.created_at ? new Date(l.created_at * 1e3).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "";
    return /* @__PURE__ */ e.h(
      "div",
      {
        onClick: g,
        onMouseEnter: m,
        className: "group relative rounded-md border border-[var(--color-border)] bg-[var(--color-bg-primary)] overflow-hidden cursor-pointer hover:border-[var(--color-accent)] transition-colors",
        title: l.title
      },
      /* @__PURE__ */ e.h(
        "div",
        {
          ref: P,
          className: "relative bg-[var(--color-bg-primary)]",
          style: { width: "100%", paddingTop: `${C * 100}%`, overflow: "hidden" }
        },
        s && /* @__PURE__ */ e.h(
          "iframe",
          {
            loading: "lazy",
            src: u(l.id, S),
            sandbox: "allow-scripts",
            tabIndex: -1,
            "aria-hidden": !0,
            style: {
              position: "absolute",
              top: 0,
              left: 0,
              width: $,
              height: E,
              border: 0,
              pointerEvents: "none",
              transform: `scale(${k})`,
              transformOrigin: "top left"
            }
          }
        )
      ),
      /* @__PURE__ */ e.h("div", { className: "px-2 py-1.5 border-t border-[var(--color-border)]" }, /* @__PURE__ */ e.h("div", { className: "text-[11px] font-medium text-[var(--color-text-primary)] truncate" }, l.title || "Untitled"), Array.isArray(l.tags) && l.tags.length > 0 && /* @__PURE__ */ e.h("div", { className: "flex flex-wrap gap-0.5 mt-0.5 overflow-hidden", style: { maxHeight: 18 } }, l.tags.slice(0, 4).map((L) => /* @__PURE__ */ e.h(
        "span",
        {
          key: L,
          className: "text-[8px] font-mono leading-none px-1 py-[2px] rounded bg-white/5 border border-white/10 text-[var(--color-text-muted)] truncate",
          title: L
        },
        L
      )), l.tags.length > 4 && /* @__PURE__ */ e.h(
        "span",
        {
          className: "text-[8px] leading-none px-1 py-[2px] text-[var(--color-text-muted)]",
          title: l.tags.slice(4).join(", ")
        },
        "+",
        l.tags.length - 4
      )), z && /* @__PURE__ */ e.h("div", { className: "text-[9px] text-[var(--color-text-muted)] truncate mt-0.5" }, z)),
      /* @__PURE__ */ e.h(
        "button",
        {
          onClick: (L) => {
            L.stopPropagation(), w();
          },
          className: "hidden group-hover:flex absolute top-1 right-1 items-center justify-center w-5 h-5 rounded bg-black/60 text-white/80 hover:text-[var(--color-danger)] hover:bg-black/80",
          title: "Delete presentation"
        },
        /* @__PURE__ */ e.h("svg", { className: "w-3 h-3", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" }, /* @__PURE__ */ e.h("path", { d: "M18 6L6 18M6 6l12 12" }))
      )
    );
  }
  function Y({
    gallery: l,
    onOpen: g,
    cardMinWidth: w,
    narrow: P = !1,
    autoFocus: k = !0,
    inputWrapperClassName: i,
    inputClassName: s,
    resultsWrapperClassName: f,
    resultsWrapperStyle: h,
    gridGapClassName: d = "gap-3",
    emptyPaddingClassName: S = "px-4 py-10",
    showSectionLabel: T = !1
  }) {
    const { term: m, handleTermChange: $, results: E, searchLoading: C, visible: z, loading: L, deletePresentation: A } = l;
    return /* @__PURE__ */ e.h(e.React.Fragment, null, /* @__PURE__ */ e.h("div", { className: i }, /* @__PURE__ */ e.h(
      "input",
      {
        type: "text",
        value: m,
        onChange: $,
        placeholder: "Search title or content…",
        autoFocus: k && !P,
        className: s,
        style: P ? { fontSize: 16 } : void 0
      }
    )), /* @__PURE__ */ e.h("div", { className: f, style: h }, L ? /* @__PURE__ */ e.h("div", { className: `${S} text-center text-xs text-[var(--color-text-muted)]` }, "Loading…") : z.length === 0 && !C ? E !== null ? /* @__PURE__ */ e.h("div", { className: `${S} text-center text-xs text-[var(--color-text-muted)]` }, "No results for “", m.trim(), "”") : /* @__PURE__ */ e.h("div", { className: `${S} text-center text-xs text-[var(--color-text-muted)] italic` }, "No presentations yet. Use ", /* @__PURE__ */ e.h("code", { className: "bg-white/10 px-1 rounded" }, "/aw-presentation"), " to create one.") : /* @__PURE__ */ e.h(e.React.Fragment, null, T && !C && /* @__PURE__ */ e.h("div", { className: "text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mb-2 px-1" }, "Presentations · newest first"), C && /* @__PURE__ */ e.h("div", { className: "text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mb-2 px-1" }, "Searching…"), /* @__PURE__ */ e.h(
      "div",
      {
        className: `grid ${d}`,
        style: { gridTemplateColumns: `repeat(auto-fill, minmax(${w}px, 1fr))` }
      },
      z.map((R) => /* @__PURE__ */ e.h(
        G,
        {
          key: R.id,
          presentation: R,
          onClick: () => g(R.id, R.title),
          onDelete: () => A(R.id)
        }
      ))
    ))));
  }
  function ne() {
    const l = n(null), [g, w] = t(!1), P = b(), k = r((i, s) => {
      var f;
      (f = window.__awOpenAppWindow) == null || f.call(window, "presentations.viewer", i, s);
    }, []);
    return a(() => {
      const i = l.current;
      if (!i || typeof ResizeObserver > "u") return;
      const s = new ResizeObserver((f) => {
        for (const h of f) {
          const d = h.contentRect.width;
          d > 0 && w(d < q);
        }
      });
      return s.observe(i), () => s.disconnect();
    }, []), /* @__PURE__ */ e.h("div", { ref: l, className: "flex flex-col h-full bg-[var(--color-bg-secondary)]" }, /* @__PURE__ */ e.h(
      Y,
      {
        gallery: P,
        onOpen: k,
        cardMinWidth: 200,
        narrow: g,
        inputWrapperClassName: "p-3 border-b border-[var(--color-border)]",
        inputClassName: "w-full text-[12px] bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded px-2.5 py-2 text-[var(--color-text-primary)] outline-none focus:border-[var(--color-accent)]",
        resultsWrapperClassName: "flex-1 overflow-y-auto p-3"
      }
    ));
  }
  const j = /* @__PURE__ */ new Map(), q = 640;
  function ae(l, g, { onClose: w, onTitleChange: P } = {}) {
    const [k, i] = t(null), [s, f] = t(!1), [h, d] = t(null), [S, T] = t(!1), [m, $] = t(!1), [E, C] = t(null), [z, L] = t(null), A = r(async () => {
      if (l)
        try {
          const v = await (await e.sdk.api.fetch(e.app.apiUrl(`/presentations/${l}`))).json();
          if ((v == null ? void 0 : v.success) === !1) return;
          i(v);
        } catch {
        }
    }, [l]);
    a(() => {
      A();
    }, [A]), a(() => {
      const _ = (v) => {
        var U;
        const x = v.detail;
        !x || x.type !== "presentation_update" || (x.action === "delete" && x.id === l ? w == null || w() : (x.action === "update" || x.action === "create") && ((U = x.presentation) == null ? void 0 : U.id) === l && i(x.presentation));
      };
      return window.addEventListener("aw-presentation-update", _), () => window.removeEventListener("aw-presentation-update", _);
    }, [l, w]);
    const R = l ? e.app.absoluteApiUrl(`/presentations/${l}/html`) : null, H = r((_) => {
      const v = document.createElement("a");
      v.download = `${((k == null ? void 0 : k.title) || "presentation").replace(/[^a-zA-Z0-9_-]/g, "_")}.png`, v.href = _, v.click();
    }, [k == null ? void 0 : k.title]), F = r(async () => {
      var _;
      C(null), $(!0);
      try {
        const v = (_ = j.get(g)) == null ? void 0 : _.contentDocument;
        if (v && v.body) {
          const x = await Ot(v.documentElement, {
            backgroundColor: "#111318",
            pixelRatio: 2,
            width: v.documentElement.scrollWidth,
            height: v.documentElement.scrollHeight
          });
          H(x);
          return;
        }
        throw new Error("presentation content is not accessible from this window (cross-origin iframe)");
      } catch (v) {
        console.warn("Client-side export failed, falling back to server render:", v);
        try {
          const x = await e.sdk.api.fetch(e.app.apiUrl(`/presentations/${l}/export`), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({})
          }), U = await x.json().catch(() => null);
          if (!x.ok || !(U != null && U.data_url))
            throw new Error((U == null ? void 0 : U.detail) || `export failed (${x.status})`);
          H(U.data_url);
        } catch (x) {
          console.error("Export failed:", x), C(x.message || "Export failed");
        }
      } finally {
        $(!1);
      }
    }, [l, H, g]), O = r((_) => {
      var v;
      if (P) {
        P(_);
        return;
      }
      (v = window.__awOpenAppWindow) == null || v.call(window, "presentations.viewer", l, _);
    }, [P, l]), y = r(async (_) => {
      const v = (_ || "").trim();
      if (!v || v === (k == null ? void 0 : k.title)) return !0;
      L(null);
      try {
        const x = await e.sdk.api.fetch(e.app.apiUrl(`/presentations/${l}`), {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: v })
        }), U = await x.json().catch(() => null);
        if (!x.ok || (U == null ? void 0 : U.success) === !1)
          throw new Error((U == null ? void 0 : U.error) || `rename failed (${x.status})`);
        return i((ee) => ee && { ...ee, title: v }), O(v), !0;
      } catch (x) {
        return console.error("Rename failed:", x), L(x.message || "Rename failed"), !1;
      }
    }, [k == null ? void 0 : k.title, l, O]), W = r(async (_) => {
      if (l) {
        f(!0), d(null);
        try {
          const x = await (await e.sdk.api.fetch(e.app.apiUrl(`/presentations/${l}/share`), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ expires_in: _ })
          })).json();
          x.success && x.token && d(`${R}?token=${x.token}`);
        } catch (v) {
          console.error("Share failed:", v);
        } finally {
          f(!1);
        }
      }
    }, [l, R]), N = r(() => {
      var _;
      h && ((_ = navigator.clipboard) == null || _.writeText(h).then(() => {
        T(!0), setTimeout(() => T(!1), 2e3);
      }).catch(() => {
      }));
    }, [h]), Q = r(async () => {
      await e.sdk.api.fetch(e.app.apiUrl(`/presentations/${l}`), { method: "DELETE" }), w == null || w();
    }, [l, w]), Z = r(({ asTab: _ = !1 } = {}) => {
      if (R) {
        if (_) {
          window.open(R, "_blank");
          return;
        }
        window.open(R, `presentation-${l}`, "popup=1,width=1000,height=700");
      }
    }, [R, l]);
    return {
      presentation: k,
      htmlUrl: R,
      shareLink: h,
      setShareLink: d,
      shareLoading: s,
      shareCopied: S,
      handleCreateShare: W,
      handleCopy: N,
      exportLoading: m,
      exportError: E,
      setExportError: C,
      handleExport: F,
      commitRename: y,
      renameError: z,
      setRenameError: L,
      handleDelete: Q,
      popOut: Z
    };
  }
  function oe({ windowKey: l, instanceId: g, onClose: w, onTitleChange: P }) {
    const k = g, {
      presentation: i,
      htmlUrl: s,
      shareLink: f,
      setShareLink: h,
      shareLoading: d,
      shareCopied: S,
      handleCreateShare: T,
      handleCopy: m,
      exportLoading: $,
      exportError: E,
      setExportError: C,
      handleExport: z,
      commitRename: L,
      renameError: A,
      setRenameError: R,
      handleDelete: H,
      popOut: F
    } = ae(k, l, { onClose: w, onTitleChange: P }), [O, y] = t(!1), [W, N] = t(""), [Q, Z] = t(!1);
    a(() => {
      O || N((i == null ? void 0 : i.title) || "");
    }, [i == null ? void 0 : i.title, O]);
    const _ = n(null), v = n(null), [x, U] = t(null), ee = r((M) => {
      var X;
      const J = (X = M.current) == null ? void 0 : X.getBoundingClientRect();
      J && U({ top: J.bottom + 6, right: window.innerWidth - J.right });
    }, []), ye = r(async () => {
      await L(W) && y(!1);
    }, [L, W]);
    return a(() => {
      if (!O && !Q && !E) return;
      const M = (X) => {
        var xe, we, ve, be;
        (xe = _.current) != null && xe.contains(X.target) || (we = v.current) != null && we.contains(X.target) || (be = (ve = X.target).closest) != null && be.call(ve, "[data-pres-popover]") || (y(!1), Z(!1), C(null), R(null));
      }, J = (X) => {
        X.key === "Escape" && (y(!1), Z(!1), C(null), R(null));
      };
      return document.addEventListener("mousedown", M), document.addEventListener("keydown", J), () => {
        document.removeEventListener("mousedown", M), document.removeEventListener("keydown", J);
      };
    }, [O, Q, E, C, R]), /* @__PURE__ */ e.h(e.React.Fragment, null, /* @__PURE__ */ e.h(
      "button",
      {
        ref: _,
        onClick: () => {
          Z(!1), y((M) => M ? !1 : (N((i == null ? void 0 : i.title) || ""), R(null), ee(_), !0));
        },
        className: "p-1 rounded hover:bg-white/10 text-[var(--color-text-muted)]",
        title: "Rename presentation"
      },
      /* @__PURE__ */ e.h("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" }, /* @__PURE__ */ e.h("path", { d: "M12 20h9" }), /* @__PURE__ */ e.h("path", { d: "M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4z" }))
    ), /* @__PURE__ */ e.h(
      "button",
      {
        ref: v,
        onClick: () => {
          y(!1), h(null), Z((M) => M ? !1 : (ee(v), !0));
        },
        className: "p-1 rounded hover:bg-white/10 text-[var(--color-text-muted)]",
        title: "Share presentation"
      },
      /* @__PURE__ */ e.h("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" }, /* @__PURE__ */ e.h("circle", { cx: "18", cy: "5", r: "3" }), /* @__PURE__ */ e.h("circle", { cx: "6", cy: "12", r: "3" }), /* @__PURE__ */ e.h("circle", { cx: "18", cy: "19", r: "3" }), /* @__PURE__ */ e.h("path", { d: "M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" }))
    ), /* @__PURE__ */ e.h(
      "button",
      {
        onClick: () => F(),
        className: "p-1 rounded hover:bg-white/10 text-[var(--color-text-muted)]",
        title: "Pop out to new window"
      },
      /* @__PURE__ */ e.h("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" }, /* @__PURE__ */ e.h("path", { d: "M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" }), /* @__PURE__ */ e.h("polyline", { points: "15 3 21 3 21 9" }), /* @__PURE__ */ e.h("line", { x1: "10", y1: "14", x2: "21", y2: "3" }))
    ), /* @__PURE__ */ e.h(
      "button",
      {
        onClick: z,
        disabled: $,
        className: `p-1 rounded ${$ ? "opacity-50 cursor-wait" : "hover:bg-white/10 cursor-pointer"} ${E ? "text-[var(--color-danger)]" : "text-[var(--color-text-muted)]"}`,
        title: E ? `Export failed: ${E}` : "Export as PNG"
      },
      /* @__PURE__ */ e.h("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" }, /* @__PURE__ */ e.h("path", { d: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" }), /* @__PURE__ */ e.h("polyline", { points: "7 10 12 15 17 10" }), /* @__PURE__ */ e.h("line", { x1: "12", y1: "15", x2: "12", y2: "3" }))
    ), /* @__PURE__ */ e.h(
      "button",
      {
        onClick: H,
        className: "p-1 rounded hover:bg-white/10 text-[var(--color-text-muted)] hover:text-[var(--color-danger)]",
        title: "Delete presentation"
      },
      /* @__PURE__ */ e.h("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "currentColor" }, /* @__PURE__ */ e.h("path", { d: "M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z" }), /* @__PURE__ */ e.h("path", { fillRule: "evenodd", d: "M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1 0-2h3a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1h3a1 1 0 0 1 1 1z" }))
    ), O && x && e.ReactDOM.createPortal(
      /* @__PURE__ */ e.h(
        "div",
        {
          "data-pres-popover": !0,
          className: "fixed bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg shadow-2xl p-3",
          style: { top: x.top, right: x.right, minWidth: 260, zIndex: 1e3 }
        },
        /* @__PURE__ */ e.h("div", { className: "text-[11px] font-medium text-[var(--color-text-primary)] mb-2" }, "Rename presentation"),
        /* @__PURE__ */ e.h(
          "input",
          {
            autoFocus: !0,
            value: W,
            onChange: (M) => N(M.target.value),
            onKeyDown: (M) => {
              M.key === "Enter" && ye(), M.key === "Escape" && (y(!1), N((i == null ? void 0 : i.title) || ""), R(null));
            },
            className: "w-full text-[11px] bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded px-2 py-1 text-[var(--color-text-primary)] outline-none focus:border-[var(--color-accent)]"
          }
        ),
        A && /* @__PURE__ */ e.h("div", { className: "text-[10px] text-[var(--color-danger)] mt-1.5" }, A),
        /* @__PURE__ */ e.h("div", { className: "flex justify-end mt-2" }, /* @__PURE__ */ e.h(
          "button",
          {
            onClick: ye,
            disabled: !W.trim(),
            className: "text-[11px] px-2 py-1 rounded bg-[var(--color-accent)]/20 text-[var(--color-accent)] hover:bg-[var(--color-accent)]/30 transition-colors disabled:opacity-40"
          },
          "Rename"
        ))
      ),
      document.body
    ), Q && x && e.ReactDOM.createPortal(
      /* @__PURE__ */ e.h(
        "div",
        {
          "data-pres-popover": !0,
          className: "fixed bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg shadow-2xl p-3",
          style: { top: x.top, right: x.right, minWidth: 260, zIndex: 1e3 }
        },
        /* @__PURE__ */ e.h("div", { className: "text-[11px] font-medium text-[var(--color-text-primary)] mb-2" }, "Share presentation"),
        d ? /* @__PURE__ */ e.h("div", { className: "text-[11px] text-[var(--color-text-muted)] py-2 text-center" }, "Generating link…") : f ? /* @__PURE__ */ e.h("div", { className: "flex flex-col gap-2" }, /* @__PURE__ */ e.h("div", { className: "text-[10px] text-[var(--color-text-muted)]" }, "Link generated:"), /* @__PURE__ */ e.h("div", { className: "flex items-center gap-2 bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded px-2 py-1.5" }, /* @__PURE__ */ e.h("span", { className: "text-[10px] font-mono text-[var(--color-text-primary)] truncate flex-1", title: f }, f), /* @__PURE__ */ e.h("button", { onClick: m, className: "shrink-0 text-[10px] px-2 py-0.5 rounded bg-[var(--color-accent)]/20 text-[var(--color-accent)] hover:bg-[var(--color-accent)]/30 transition-colors" }, S ? "✓ Copied" : "Copy")), /* @__PURE__ */ e.h("button", { onClick: () => h(null), className: "text-[10px] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] text-left" }, "← Generate new link")) : /* @__PURE__ */ e.h("div", { className: "flex flex-col gap-1.5" }, /* @__PURE__ */ e.h("div", { className: "text-[10px] text-[var(--color-text-muted)] mb-1" }, "Link expires after:"), [{ label: "1 hour", value: 3600 }, { label: "1 day", value: 86400 }, { label: "Never expires", value: null }].map(({ label: M, value: J }) => /* @__PURE__ */ e.h(
          "button",
          {
            key: M,
            onClick: () => T(J),
            className: "text-left text-[11px] px-3 py-1.5 rounded bg-[var(--color-bg-primary)] border border-[var(--color-border)] text-[var(--color-text-primary)] hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-colors"
          },
          M
        )))
      ),
      document.body
    ), E && x && e.ReactDOM.createPortal(
      // The `title` attribute never surfaces on touch devices (iOS Safari
      // shows no hover tooltip on tap), so a red icon with no visible
      // reason reads as "broken, does nothing" — this makes it tappable.
      /* @__PURE__ */ e.h(
        "div",
        {
          "data-pres-popover": !0,
          className: "fixed bg-[var(--color-bg-secondary)] border border-[var(--color-danger)]/40 rounded-lg shadow-2xl p-3",
          style: { top: x.top, right: x.right, minWidth: 220, maxWidth: 280, zIndex: 1e3 }
        },
        /* @__PURE__ */ e.h("div", { className: "text-[11px] font-medium text-[var(--color-danger)] mb-1" }, "Export failed"),
        /* @__PURE__ */ e.h("div", { className: "text-[10px] text-[var(--color-text-muted)] mb-2" }, E),
        /* @__PURE__ */ e.h(
          "button",
          {
            onClick: () => C(null),
            className: "text-[10px] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
          },
          "Dismiss"
        )
      ),
      document.body
    ));
  }
  function ue({ actions: l, onDismiss: g }) {
    const {
      presentation: w,
      shareLink: P,
      setShareLink: k,
      shareLoading: i,
      shareCopied: s,
      handleCreateShare: f,
      handleCopy: h,
      exportLoading: d,
      exportError: S,
      setExportError: T,
      handleExport: m,
      commitRename: $,
      renameError: E,
      setRenameError: C,
      handleDelete: z,
      popOut: L
    } = l, [A, R] = t("menu"), [H, F] = t((w == null ? void 0 : w.title) || ""), O = r(async () => {
      await $(H) && g();
    }, [$, H, g]), y = {
      display: "flex",
      alignItems: "center",
      gap: 12,
      width: "100%",
      minHeight: 44,
      padding: "0 16px",
      background: "transparent",
      border: 0,
      color: "var(--color-text-primary)",
      fontSize: 14,
      textAlign: "left",
      cursor: "pointer"
    }, W = {
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 20,
      background: "var(--color-bg-secondary)",
      borderTop: "1px solid var(--color-border)",
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
      paddingTop: 8,
      paddingBottom: 8,
      maxHeight: "80%",
      overflowY: "auto"
    };
    return /* @__PURE__ */ e.h(e.React.Fragment, null, /* @__PURE__ */ e.h(
      "div",
      {
        onClick: g,
        style: { position: "absolute", inset: 0, zIndex: 19, background: "rgba(0,0,0,0.45)" }
      }
    ), /* @__PURE__ */ e.h("div", { style: W, role: "menu" }, A === "menu" && /* @__PURE__ */ e.h(e.React.Fragment, null, /* @__PURE__ */ e.h("button", { style: y, onClick: () => {
      k(null), R("share");
    } }, "Share"), /* @__PURE__ */ e.h(
      "button",
      {
        style: { ...y, opacity: d ? 0.5 : 1 },
        disabled: d,
        onClick: m
      },
      d ? "Exporting…" : "Export as PNG"
    ), /* @__PURE__ */ e.h("button", { style: y, onClick: () => {
      F((w == null ? void 0 : w.title) || ""), C(null), R("rename");
    } }, "Rename"), /* @__PURE__ */ e.h("button", { style: y, onClick: () => {
      L({ asTab: !0 }), g();
    } }, "Open in new tab"), /* @__PURE__ */ e.h(
      "button",
      {
        style: { ...y, color: "var(--color-danger)" },
        onClick: () => {
          z(), g();
        }
      },
      "Delete"
    ), S && /* @__PURE__ */ e.h("div", { style: { padding: "8px 16px", fontSize: 12, color: "var(--color-danger)" } }, "Export failed: ", S, /* @__PURE__ */ e.h(
      "button",
      {
        onClick: () => T(null),
        style: { ...y, minHeight: 36, padding: 0, marginTop: 4, fontSize: 12, color: "var(--color-text-muted)" }
      },
      "Dismiss"
    ))), A === "share" && /* @__PURE__ */ e.h("div", { style: { padding: "8px 16px 4px" } }, /* @__PURE__ */ e.h("div", { style: { fontSize: 12, color: "var(--color-text-muted)", marginBottom: 8 } }, P ? "Link generated:" : "Link expires after:"), i ? /* @__PURE__ */ e.h("div", { style: { fontSize: 13, color: "var(--color-text-muted)", padding: "12px 0" } }, "Generating link…") : P ? /* @__PURE__ */ e.h(e.React.Fragment, null, /* @__PURE__ */ e.h("div", { style: {
      fontSize: 11,
      fontFamily: "monospace",
      wordBreak: "break-all",
      background: "var(--color-bg-primary)",
      border: "1px solid var(--color-border)",
      borderRadius: 6,
      padding: 8,
      color: "var(--color-text-primary)"
    } }, P), /* @__PURE__ */ e.h("button", { style: { ...y, padding: 0, color: "var(--color-accent)" }, onClick: h }, s ? "✓ Copied" : "Copy link")) : [{ label: "1 hour", value: 3600 }, { label: "1 day", value: 86400 }, { label: "Never expires", value: null }].map(({ label: N, value: Q }) => /* @__PURE__ */ e.h("button", { key: N, style: { ...y, padding: 0 }, onClick: () => f(Q) }, N)), /* @__PURE__ */ e.h("button", { style: { ...y, padding: 0, color: "var(--color-text-muted)" }, onClick: () => R("menu") }, "← Back")), A === "rename" && /* @__PURE__ */ e.h("div", { style: { padding: "8px 16px 4px" } }, /* @__PURE__ */ e.h("div", { style: { fontSize: 12, color: "var(--color-text-muted)", marginBottom: 8 } }, "Rename presentation"), /* @__PURE__ */ e.h(
      "input",
      {
        autoFocus: !0,
        value: H,
        onChange: (N) => F(N.target.value),
        onKeyDown: (N) => {
          N.key === "Enter" && O();
        },
        style: {
          // 16px, not smaller: iOS Safari zooms the whole page in on
          // any focused field below that.
          width: "100%",
          minHeight: 44,
          fontSize: 16,
          padding: "0 10px",
          background: "var(--color-bg-primary)",
          color: "var(--color-text-primary)",
          border: "1px solid var(--color-border)",
          borderRadius: 6,
          outline: "none"
        }
      }
    ), E && /* @__PURE__ */ e.h("div", { style: { fontSize: 12, color: "var(--color-danger)", margin: "4px 0" } }, E), /* @__PURE__ */ e.h("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ e.h("button", { style: { ...y, color: "var(--color-text-muted)" }, onClick: () => {
      C(null), R("menu");
    } }, "Cancel"), /* @__PURE__ */ e.h(
      "button",
      {
        style: { ...y, color: "var(--color-accent)", justifyContent: "flex-end" },
        disabled: !H.trim(),
        onClick: O
      },
      "Rename"
    )))));
  }
  function de({ windowKey: l, instanceId: g, onClose: w, onTitleChange: P }) {
    const k = g, i = n(null), s = n(null), [f, h] = t(!1), [d, S] = t(!1), T = ae(k, l, { onClose: w, onTitleChange: P }), { htmlUrl: m } = T;
    return a(() => {
      const $ = s.current;
      if (!$ || typeof ResizeObserver > "u") return;
      const E = new ResizeObserver((C) => {
        for (const z of C) {
          const L = z.contentRect.width;
          L > 0 && h(L < q);
        }
      });
      return E.observe($), () => E.disconnect();
    }, []), a(() => {
      f || S(!1);
    }, [f]), a(() => (j.set(l, i.current), () => j.delete(l)), [l]), /* @__PURE__ */ e.h("div", { ref: s, className: "flex flex-col bg-[var(--color-bg-secondary)] h-full" }, /* @__PURE__ */ e.h("div", { className: "flex-1 relative" }, m && // allow-scripts + allow-popups + allow-popups-to-escape-sandbox,
    // deliberately NOT allow-same-origin: presentation HTML is
    // agent-generated and can be hostile/compromised. Without
    // allow-same-origin the frame is an opaque origin — scripts run, but
    // can't read this API host's cookies/localStorage or ride an
    // authenticated same-origin request. A relative fetch inside a
    // presentation would need to resolve via an absolute URL instead.
    // allow-popups lets target="_blank" links / window.open() inside the
    // presentation open a new tab instead of silently failing; without
    // allow-popups-to-escape-sandbox that new tab would inherit this
    // frame's sandbox restrictions and load as an opaque-origin page
    // itself, breaking any destination that needs its own cookies/session
    // — the escape flag only frees the new tab, it does not loosen this
    // iframe's own restrictions.
    /* @__PURE__ */ e.h("iframe", { ref: i, src: m, sandbox: "allow-scripts allow-popups allow-popups-to-escape-sandbox", className: "absolute inset-0 w-full h-full bg-white border-0", title: "Presentation" }), f && !d && /* @__PURE__ */ e.h(
      "button",
      {
        onClick: () => S(!0),
        "aria-label": "Presentation actions",
        style: {
          position: "absolute",
          bottom: 16,
          right: 16,
          zIndex: 18,
          width: 48,
          height: 48,
          borderRadius: 24,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--color-bg-secondary)",
          border: "1px solid var(--color-border)",
          color: "var(--color-text-primary)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
          cursor: "pointer"
        }
      },
      /* @__PURE__ */ e.h("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "currentColor" }, /* @__PURE__ */ e.h("circle", { cx: "12", cy: "5", r: "2" }), /* @__PURE__ */ e.h("circle", { cx: "12", cy: "12", r: "2" }), /* @__PURE__ */ e.h("circle", { cx: "12", cy: "19", r: "2" }))
    ), f && d && /* @__PURE__ */ e.h(ue, { actions: T, onDismiss: () => S(!1) })));
  }
  e.registerSlot("core.nav", B), e.registerWindow("presentations.gallery", ne), e.registerWindow("presentations.viewer", de), (ie = e.registerWindowActions) == null || ie.call(e, "presentations.viewer", oe);
}
export {
  Ut as default,
  Ut as register
};
