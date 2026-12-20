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
function ie(e, t) {
  const r = (e.ownerDocument.defaultView || window).getComputedStyle(e).getPropertyValue(t);
  return r ? parseFloat(r.replace("px", "")) : 0;
}
function ze(e) {
  const t = ie(e, "border-left-width"), n = ie(e, "border-right-width");
  return e.clientWidth + t + n;
}
function Ie(e) {
  const t = ie(e, "border-top-width"), n = ie(e, "border-bottom-width");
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
function ce(e) {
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
function be(e, t, n, r) {
  const a = window.getComputedStyle(e, n), o = a.getPropertyValue("content");
  if (o === "" || o === "none")
    return;
  const l = He();
  try {
    t.className = `${t.className} ${l}`;
  } catch {
    return;
  }
  const u = document.createElement("style");
  u.appendChild(Xe(l, n, a, r)), t.appendChild(u);
}
function Ke(e, t, n) {
  be(e, t, ":before", n), be(e, t, ":after", n);
}
const Ee = "application/font-woff", ke = "image/jpeg", Ye = {
  woff: Ee,
  woff2: Ee,
  ttf: "application/font-truetype",
  eot: "application/vnd.ms-fontobject",
  png: "image/png",
  jpg: ke,
  jpeg: ke,
  gif: "image/gif",
  tiff: "image/tiff",
  svg: "image/svg+xml",
  webp: "image/webp"
};
function Qe(e) {
  const t = /\.([^./]*?)$/g.exec(e);
  return t ? t[1] : "";
}
function he(e) {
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
  return new Promise((o, l) => {
    const u = new FileReader();
    u.onerror = l, u.onloadend = () => {
      try {
        o(n({ res: r, result: u.result }));
      } catch (f) {
        l(f);
      }
    }, u.readAsDataURL(a);
  });
}
const fe = {};
function tt(e, t, n) {
  let r = e.replace(/\?.*/, "");
  return n && (r = e), /ttf|otf|eot|woff2?/i.test(r) && (r = r.replace(/.*\//, "")), t ? `[${t}]${r}` : r;
}
async function me(e, t, n) {
  const r = tt(e, t, n.includeQueryParams);
  if (fe[r] != null)
    return fe[r];
  n.cacheBust && (e += (/\?/.test(e) ? "&" : "?") + (/* @__PURE__ */ new Date()).getTime());
  let a;
  try {
    const o = await Oe(e, n.fetchRequestInit, ({ res: l, result: u }) => (t || (t = l.headers.get("Content-Type") || ""), Ze(u)));
    a = et(o, t);
  } catch (o) {
    a = n.imagePlaceholder || "";
    let l = `Failed to fetch resource: ${e}`;
    o && (l = typeof o == "string" ? o : o.message), l && console.warn(l);
  }
  return fe[r] = a, a;
}
async function rt(e) {
  const t = e.toDataURL();
  return t === "data:," ? e.cloneNode(!1) : ce(t);
}
async function nt(e, t) {
  if (e.currentSrc) {
    const o = document.createElement("canvas"), l = o.getContext("2d");
    o.width = e.clientWidth, o.height = e.clientHeight, l == null || l.drawImage(e, 0, 0, o.width, o.height);
    const u = o.toDataURL();
    return ce(u);
  }
  const n = e.poster, r = he(n), a = await me(n, r, t);
  return ce(a);
}
async function at(e, t) {
  var n;
  try {
    if (!((n = e == null ? void 0 : e.contentDocument) === null || n === void 0) && n.body)
      return await le(e.contentDocument.body, t, !0);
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
  return it(e) && e.assignedNodes ? o = K(e.assignedNodes()) : I(e, HTMLIFrameElement) && (!((r = e.contentDocument) === null || r === void 0) && r.body) ? o = K(e.contentDocument.body.childNodes) : o = K(((a = e.shadowRoot) !== null && a !== void 0 ? a : e).childNodes), o.length === 0 || I(e, HTMLVideoElement) || await o.reduce((l, u) => l.then(() => le(u, n)).then((f) => {
    f && t.appendChild(f);
  }), Promise.resolve()), t;
}
function lt(e, t, n) {
  const r = t.style;
  if (!r)
    return;
  const a = window.getComputedStyle(e);
  a.cssText ? (r.cssText = a.cssText, r.transformOrigin = a.transformOrigin) : Te(n).forEach((o) => {
    let l = a.getPropertyValue(o);
    o === "font-size" && l.endsWith("px") && (l = `${Math.floor(parseFloat(l.substring(0, l.length - 2))) - 0.1}px`), I(e, HTMLIFrameElement) && o === "display" && l === "inline" && (l = "block"), o === "d" && t.getAttribute("d") && (l = `path(${t.getAttribute("d")})`), r.setProperty(o, l, a.getPropertyPriority(o));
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
      const f = e.querySelector(u), b = document.querySelector(u);
      !f && b && !r[u] && (r[u] = await le(b, t, !0));
    }
  }
  const a = Object.values(r);
  if (a.length) {
    const o = "http://www.w3.org/1999/xhtml", l = document.createElementNS(o, "svg");
    l.setAttribute("xmlns", o), l.style.position = "absolute", l.style.width = "0", l.style.height = "0", l.style.overflow = "hidden", l.style.display = "none";
    const u = document.createElementNS(o, "defs");
    l.appendChild(u);
    for (let f = 0; f < a.length; f++)
      u.appendChild(a[f]);
    e.appendChild(l);
  }
  return e;
}
async function le(e, t, n) {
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
    const o = n ? Me(t, n) : t, l = he(t);
    let u;
    return a || (u = await me(o, l, r)), e.replace(mt(t), `$1${u}$3`);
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
  return gt(r).reduce((o, l) => o.then((u) => yt(u, l, t, n)), Promise.resolve(r));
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
  const r = n ? e.src : e.href.baseVal, a = await me(r, he(r), t);
  await new Promise((o, l) => {
    e.onload = o, e.onerror = t.onImageErrorHandler ? (...f) => {
      try {
        o(t.onImageErrorHandler(...f));
      } catch (b) {
        l(b);
      }
    } : l;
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
const Se = {};
async function Ce(e) {
  let t = Se[e];
  if (t != null)
    return t;
  const r = await (await fetch(e)).text();
  return t = { url: e, cssText: r }, Se[e] = t, t;
}
async function Re(e, t) {
  let n = e.cssText;
  const r = /url\(["']?([^"')]+)["']?\)/g, o = (n.match(/url\([^)]+\)/g) || []).map(async (l) => {
    let u = l.replace(r, "$1");
    return u.startsWith("https://") || (u = new URL(u, e.url).href), Oe(u, t.fetchRequestInit, ({ result: f }) => (n = n.replace(l, `url(${f})`), [l, f]));
  });
  return Promise.all(o).then(() => n);
}
function Pe(e) {
  if (e == null)
    return [];
  const t = [], n = /(\/\*[\s\S]*?\*\/)/gi;
  let r = e.replace(n, "");
  const a = new RegExp("((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})", "gi");
  for (; ; ) {
    const f = a.exec(r);
    if (f === null)
      break;
    t.push(f[0]);
  }
  r = r.replace(a, "");
  const o = /@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi, l = "((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})", u = new RegExp(l, "gi");
  for (; ; ) {
    let f = o.exec(r);
    if (f === null) {
      if (f = u.exec(r), f === null)
        break;
      o.lastIndex = u.lastIndex;
    } else
      u.lastIndex = o.lastIndex;
    t.push(f[0]);
  }
  return t;
}
async function kt(e, t) {
  const n = [], r = [];
  return e.forEach((a) => {
    if ("cssRules" in a)
      try {
        K(a.cssRules || []).forEach((o, l) => {
          if (o.type === CSSRule.IMPORT_RULE) {
            let u = l + 1;
            const f = o.href, b = Ce(f).then((H) => Re(H, t)).then((H) => Pe(H).forEach((j) => {
              try {
                a.insertRule(j, j.startsWith("@import") ? u += 1 : a.cssRules.length);
              } catch (G) {
                console.error("Error inserting rule from remote css", {
                  rule: j,
                  error: G
                });
              }
            })).catch((H) => {
              console.error("Error loading remote css", H.toString());
            });
            r.push(b);
          }
        });
      } catch (o) {
        const l = e.find((u) => u.href == null) || document.styleSheets[0];
        a.href != null && r.push(Ce(a.href).then((u) => Re(u, t)).then((u) => Pe(u).forEach((f) => {
          l.insertRule(f, l.cssRules.length);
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
    const l = o.parentStyleSheet ? o.parentStyleSheet.href : null;
    return Fe(o.cssText, l, t);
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
  const { width: n, height: r } = $e(e, t), a = await le(e, t, !0);
  return await Lt(a, t), await We(a, t), Et(a, t), await Ge(a, n, r);
}
async function $t(e, t = {}) {
  const { width: n, height: r } = $e(e, t), a = await Tt(e, t), o = await ce(a), l = document.createElement("canvas"), u = l.getContext("2d"), f = t.pixelRatio || Ve(), b = t.canvasWidth || n, H = t.canvasHeight || r;
  return l.width = b * f, l.height = H * f, t.skipAutoScale || je(l), l.style.width = `${b}`, l.style.height = `${H}`, t.backgroundColor && (u.fillStyle = t.backgroundColor, u.fillRect(0, 0, l.width, l.height)), u.drawImage(o, 0, 0, l.width, l.height), l;
}
async function Ot(e, t = {}) {
  return (await $t(e, t)).toDataURL();
}
const Le = "aw-presentations-cache-v2", Nt = (e) => e ? `${Le}:${e}` : Le, At = 12, _t = 2;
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
  concurrency: l = _t
} = {}) {
  const u = Nt(t), f = { prefetched: 0, revalidated: 0, notModified: 0 };
  let b = {};
  try {
    const i = e && e.getItem(u), c = i ? JSON.parse(i) : null;
    c && typeof c == "object" && !Array.isArray(c) && (b = c);
  } catch {
  }
  const H = /* @__PURE__ */ new Set(), j = [], G = /* @__PURE__ */ new Set();
  let Q = 0;
  function q() {
    try {
      e && e.setItem(u, JSON.stringify(b));
    } catch {
    }
  }
  function B() {
    H.forEach((i) => {
      try {
        i();
      } catch {
      }
    });
  }
  function ne(i, c) {
    const d = De(i);
    return { ...i, checksum: d, cached: c && c.cached === d ? c.cached : null };
  }
  const ae = (i) => {
    const c = b[i];
    return !!c && c.cached !== c.checksum;
  };
  function se() {
    return Object.values(b).map(({ cached: i, ...c }) => c);
  }
  function ue(i) {
    const c = {}, d = [], p = [];
    for (const g of i || []) {
      if (!g || !g.id) continue;
      const h = b[g.id];
      c[g.id] = ne(g, h), (!h || h.checksum !== c[g.id].checksum) && d.push(g.id);
    }
    for (const g of Object.keys(b)) g in c || p.push(g);
    return b = c, q(), (d.length || p.length) && B(), { changed: d, removed: p };
  }
  function de(i) {
    if (!i || i.type !== "presentation_update") return null;
    if (i.action === "delete") {
      const p = i.id in b;
      return delete b[i.id], q(), p && B(), { action: "delete", id: i.id, changed: p };
    }
    const c = i.presentation;
    if (!c || !c.id) return null;
    const d = b[c.id];
    return b[c.id] = ne(c, d), q(), B(), { action: i.action, id: c.id, changed: !d || d.checksum !== b[c.id].checksum };
  }
  function oe() {
    for (; Q < l && j.length; ) {
      const i = j.shift();
      G.delete(`${i.id}@${i.version}`);
      const c = b[i.id];
      if (!c || c.checksum !== i.version || c.cached === i.version) continue;
      Q += 1;
      const d = async () => {
        try {
          const p = await n(r(i.id, i.version), { credentials: "include", priority: "low" });
          if (p && p.ok) {
            await p.arrayBuffer(), f.prefetched += 1;
            const g = b[i.id];
            g && g.checksum === i.version && (g.cached = i.version, q());
          }
        } catch {
        } finally {
          Q -= 1, oe();
        }
      };
      i.urgent ? d() : a(d);
    }
  }
  function s(i, { urgent: c = !1 } = {}) {
    const d = b[i];
    if (!d || !ae(i)) return !1;
    const p = `${i}@${d.checksum}`;
    if (G.has(p)) return !1;
    G.add(p);
    const g = { id: i, version: d.checksum, urgent: c };
    return c ? j.unshift(g) : j.push(g), oe(), !0;
  }
  function y(i = o) {
    return Object.values(b).sort((d, p) => (p.created_at || 0) - (d.created_at || 0)).slice(0, i).map((d) => d.id).filter((d) => s(d));
  }
  async function v(i) {
    const c = b[i];
    if (!c) return { status: "unknown" };
    f.revalidated += 1;
    try {
      const d = await n(r(i), {
        credentials: "include",
        cache: "no-store",
        headers: { "If-None-Match": `"${c.checksum}"` }
      });
      if (d.status === 304)
        return f.notModified += 1, { status: "fresh", checksum: c.checksum };
      if (d.status === 404)
        return delete b[i], q(), B(), { status: "gone" };
      if (!d.ok) return { status: "error" };
      const p = (d.headers.get("etag") || "").replace(/^W\//, "").replace(/"/g, "");
      return !p || p === c.checksum ? { status: "fresh", checksum: c.checksum } : (b[i] = { ...c, checksum: p, cached: null }, q(), B(), s(i, { urgent: !0 }), { status: "changed", checksum: p });
    } catch {
      return { status: "error" };
    }
  }
  function R() {
    b = {}, j.length = 0, G.clear();
    try {
      e && e.removeItem(u);
    } catch {
    }
    B();
  }
  return {
    clear: R,
    list: se,
    sync: ue,
    applyEvent: de,
    prefetch: s,
    prefetchNewest: y,
    revalidate: v,
    needsFetch: ae,
    get: (i) => b[i] || null,
    subscribe: (i) => (H.add(i), () => H.delete(i)),
    stats: f
  };
}
function Ut(e) {
  var oe;
  const { useState: t, useRef: n, useCallback: r, useEffect: a } = e.React, o = 1280, l = 832, u = (s, y) => e.app.absoluteApiUrl(`/presentations/${s}/html`) + (y ? `?v=${encodeURIComponent(y)}` : ""), f = Wt({
    storage: (() => {
      try {
        return window.localStorage;
      } catch {
        return null;
      }
    })(),
    // Per workspace API origin, so another tenant's titles never flash here.
    scope: e.app.absoluteApiUrl("/"),
    fetchFn: (s, y) => fetch(s, y),
    htmlUrl: u
  });
  try {
    window.addEventListener("aw-auth-failed", () => f.clear());
  } catch {
  }
  function b(s) {
    f.sync(s), f.prefetchNewest();
  }
  function H(s) {
    const y = s === void 0, [v, R] = t(() => y ? f.list() : []), [i, c] = t(() => y && f.list().length === 0), [d, p] = t(""), [g, h] = t(null), [L, T] = t(!1), m = n(""), $ = n(null), k = n(0);
    a(() => {
      y && (async () => {
        try {
          const O = await (await e.sdk.api.fetch(e.app.apiUrl("/presentations"))).json();
          Array.isArray(O) && (b(O), R(O));
        } catch {
        } finally {
          c(!1);
        }
      })();
    }, [y]);
    const S = r((F) => {
      clearTimeout($.current);
      const O = F.trim();
      if (!O) {
        h(null), T(!1);
        return;
      }
      T(!0), $.current = setTimeout(async () => {
        const x = ++k.current;
        try {
          const N = await (await e.sdk.api.fetch(e.app.apiUrl("/presentations?q=" + encodeURIComponent(O)))).json();
          x === k.current && (h(Array.isArray(N) ? N : []), T(!1));
        } catch {
          x === k.current && (h([]), T(!1));
        }
      }, 200);
    }, []);
    a(() => () => clearTimeout($.current), []);
    const z = r((F) => {
      const O = F.target.value;
      m.current = O, p(O), S(O);
    }, [S]);
    a(() => {
      const F = (O) => {
        const x = O.detail;
        !x || x.type !== "presentation_update" || (y && (x.action === "create" ? R((W) => [...W.filter((N) => N.id !== x.presentation.id), x.presentation]) : x.action === "update" ? R((W) => W.map((N) => N.id === x.presentation.id ? x.presentation : N)) : x.action === "delete" && R((W) => W.filter((N) => N.id !== x.id))), x.action === "create" || x.action === "update" ? m.current.trim() && S(m.current) : x.action === "delete" && h((W) => W && W.filter((N) => N.id !== x.id)));
      };
      return window.addEventListener("aw-presentation-update", F), () => window.removeEventListener("aw-presentation-update", F);
    }, [y, S]);
    const A = [...y ? v : s].sort((F, O) => (O.created_at || 0) - (F.created_at || 0)), C = g ?? A, M = r(async (F) => {
      await e.sdk.api.fetch(e.app.apiUrl(`/presentations/${F}`), { method: "DELETE" });
    }, []);
    return { loading: i, term: d, handleTermChange: z, results: g, searchLoading: L, visible: C, count: A.length, deletePresentation: M };
  }
  function j() {
    const [s, y] = t([]), v = r((h, L) => {
      var T;
      (T = window.__awOpenAppWindow) == null || T.call(window, "presentations.viewer", h, L);
    }, []);
    a(() => (window.__awOpenPresentation = (h) => {
      const L = s.find((T) => T.id === h);
      v(h, L == null ? void 0 : L.title);
    }, () => {
      delete window.__awOpenPresentation;
    }), [s, v]), a(() => {
      var T;
      const h = (T = e.sdk.ws) == null ? void 0 : T.createSharedSocket;
      if (!h) {
        console.warn("[presentations] host.sdk.ws.createSharedSocket is unavailable (SPA too old for aw-ws/1 §9.1) — live updates disabled.");
        return;
      }
      return h({
        url: () => e.app.wsUrl("/ws"),
        initType: "presentation_init",
        onFrame: (m) => {
          if (m.type === "presentation_init") {
            const k = m.presentations || [];
            y(k), b(k);
            return;
          }
          if (m.type !== "presentation_update") return;
          const $ = f.applyEvent(m);
          $ && $.changed && m.action === "create" ? f.prefetch(m.presentation.id, { urgent: !0 }) : $ && $.changed && m.action === "update" && f.get(m.presentation.id) && f.prefetch(m.presentation.id);
          try {
            window.dispatchEvent(new CustomEvent("aw-presentation-update", { detail: m }));
          } catch {
          }
          m.action === "create" ? (y((k) => [...k.filter((S) => S.id !== m.presentation.id), m.presentation]), m.presentation.visible !== !1 && !m.silent && v(m.presentation.id, m.presentation.title)) : m.action === "update" ? y((k) => k.map((S) => S.id === m.presentation.id ? m.presentation : S)) : m.action === "delete" && y((k) => k.filter((S) => S.id !== m.id));
        },
        onStatus: ({ state: m }) => {
          if (m === "fatal")
            try {
              window.dispatchEvent(new Event("aw-auth-failed"));
            } catch {
            }
        }
      }).retain();
    }, [v]);
    const R = H(s), [i, c] = t(!1), d = n(null), p = r(() => {
      clearTimeout(d.current), c(!0);
    }, []), g = r(() => {
      clearTimeout(d.current), d.current = setTimeout(() => c(!1), 150);
    }, []);
    return a(() => () => clearTimeout(d.current), []), /* @__PURE__ */ e.h("div", { className: "relative", onMouseEnter: p, onMouseLeave: g }, /* @__PURE__ */ e.h(
      "button",
      {
        onClick: () => {
          var h;
          return (h = window.__awOpenAppWindow) == null ? void 0 : h.call(window, "presentations.gallery", void 0, "Presentations");
        },
        className: "px-3 py-1 text-xs rounded transition-colors cursor-pointer text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-white/5"
      },
      "Presentation",
      s.length > 0 && /* @__PURE__ */ e.h("span", { className: "ml-1.5 inline-flex items-center justify-center min-w-[16px] h-[16px] rounded-full text-[9px] font-bold px-1 bg-[var(--color-accent)]/20 text-[var(--color-accent)]" }, s.length)
    ), i && /* @__PURE__ */ e.h(
      "div",
      {
        className: "absolute left-0 top-full mt-2 z-50 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg shadow-2xl p-3",
        style: { minWidth: 320, maxWidth: 720 }
      },
      /* @__PURE__ */ e.h(
        Q,
        {
          gallery: R,
          onOpen: (h, L) => {
            c(!1), v(h, L);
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
  function G({ presentation: s, onClick: y, onDelete: v }) {
    const R = n(null), [i, c] = t(0.16), [d, p] = t(typeof IntersectionObserver > "u"), [g, h] = t(null), L = g || De(s);
    a(() => {
      h(null);
    }, [s.checksum]);
    const T = n(0), m = r(() => {
      const P = Date.now();
      P - T.current < 15e3 || (T.current = P, f.revalidate(s.id).then((A) => {
        A && A.status === "changed" && h(A.checksum);
      }));
    }, [s.id]), $ = o, k = l, S = k / $;
    a(() => {
      const P = R.current;
      if (!P || typeof ResizeObserver > "u") return;
      const A = new ResizeObserver((C) => {
        for (const M of C) {
          const F = M.contentRect.width;
          F > 0 && c(F / $);
        }
      });
      return A.observe(P), () => A.disconnect();
    }, []), a(() => {
      const P = R.current;
      if (d || !P) return;
      const A = new IntersectionObserver((C) => {
        C.some((M) => M.isIntersecting) && (p(!0), A.disconnect());
      }, { rootMargin: "200px" });
      return A.observe(P), () => A.disconnect();
    }, [d]);
    const z = s.created_at ? new Date(s.created_at * 1e3).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "";
    return /* @__PURE__ */ e.h(
      "div",
      {
        onClick: y,
        onMouseEnter: m,
        className: "group relative rounded-md border border-[var(--color-border)] bg-[var(--color-bg-primary)] overflow-hidden cursor-pointer hover:border-[var(--color-accent)] transition-colors",
        title: s.title
      },
      /* @__PURE__ */ e.h(
        "div",
        {
          ref: R,
          className: "relative bg-[var(--color-bg-primary)]",
          style: { width: "100%", paddingTop: `${S * 100}%`, overflow: "hidden" }
        },
        d && /* @__PURE__ */ e.h(
          "iframe",
          {
            loading: "lazy",
            src: u(s.id, L),
            sandbox: "allow-scripts",
            tabIndex: -1,
            "aria-hidden": !0,
            style: {
              position: "absolute",
              top: 0,
              left: 0,
              width: $,
              height: k,
              border: 0,
              pointerEvents: "none",
              transform: `scale(${i})`,
              transformOrigin: "top left"
            }
          }
        )
      ),
      /* @__PURE__ */ e.h("div", { className: "px-2 py-1.5 border-t border-[var(--color-border)]" }, /* @__PURE__ */ e.h("div", { className: "text-[11px] font-medium text-[var(--color-text-primary)] truncate" }, s.title || "Untitled"), Array.isArray(s.tags) && s.tags.length > 0 && /* @__PURE__ */ e.h("div", { className: "flex flex-wrap gap-0.5 mt-0.5 overflow-hidden", style: { maxHeight: 18 } }, s.tags.slice(0, 4).map((P) => /* @__PURE__ */ e.h(
        "span",
        {
          key: P,
          className: "text-[8px] font-mono leading-none px-1 py-[2px] rounded bg-white/5 border border-white/10 text-[var(--color-text-muted)] truncate",
          title: P
        },
        P
      )), s.tags.length > 4 && /* @__PURE__ */ e.h(
        "span",
        {
          className: "text-[8px] leading-none px-1 py-[2px] text-[var(--color-text-muted)]",
          title: s.tags.slice(4).join(", ")
        },
        "+",
        s.tags.length - 4
      )), z && /* @__PURE__ */ e.h("div", { className: "text-[9px] text-[var(--color-text-muted)] truncate mt-0.5" }, z)),
      /* @__PURE__ */ e.h(
        "button",
        {
          onClick: (P) => {
            P.stopPropagation(), v();
          },
          className: "hidden group-hover:flex absolute top-1 right-1 items-center justify-center w-5 h-5 rounded bg-black/60 text-white/80 hover:text-[var(--color-danger)] hover:bg-black/80",
          title: "Delete presentation"
        },
        /* @__PURE__ */ e.h("svg", { className: "w-3 h-3", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" }, /* @__PURE__ */ e.h("path", { d: "M18 6L6 18M6 6l12 12" }))
      )
    );
  }
  function Q({
    gallery: s,
    onOpen: y,
    cardMinWidth: v,
    narrow: R = !1,
    autoFocus: i = !0,
    inputWrapperClassName: c,
    inputClassName: d,
    resultsWrapperClassName: p,
    resultsWrapperStyle: g,
    gridGapClassName: h = "gap-3",
    emptyPaddingClassName: L = "px-4 py-10",
    showSectionLabel: T = !1
  }) {
    const { term: m, handleTermChange: $, results: k, searchLoading: S, visible: z, loading: P, deletePresentation: A } = s;
    return /* @__PURE__ */ e.h(e.React.Fragment, null, /* @__PURE__ */ e.h("div", { className: c }, /* @__PURE__ */ e.h(
      "input",
      {
        type: "text",
        value: m,
        onChange: $,
        placeholder: "Search title or content…",
        autoFocus: i && !R,
        className: d,
        style: R ? { fontSize: 16 } : void 0
      }
    )), /* @__PURE__ */ e.h("div", { className: p, style: g }, P ? /* @__PURE__ */ e.h("div", { className: `${L} text-center text-xs text-[var(--color-text-muted)]` }, "Loading…") : z.length === 0 && !S ? k !== null ? /* @__PURE__ */ e.h("div", { className: `${L} text-center text-xs text-[var(--color-text-muted)]` }, "No results for “", m.trim(), "”") : /* @__PURE__ */ e.h("div", { className: `${L} text-center text-xs text-[var(--color-text-muted)] italic` }, "No presentations yet. Use ", /* @__PURE__ */ e.h("code", { className: "bg-white/10 px-1 rounded" }, "/aw-presentation"), " to create one.") : /* @__PURE__ */ e.h(e.React.Fragment, null, T && !S && /* @__PURE__ */ e.h("div", { className: "text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mb-2 px-1" }, "Presentations · newest first"), S && /* @__PURE__ */ e.h("div", { className: "text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mb-2 px-1" }, "Searching…"), /* @__PURE__ */ e.h(
      "div",
      {
        className: `grid ${h}`,
        style: { gridTemplateColumns: `repeat(auto-fill, minmax(${v}px, 1fr))` }
      },
      z.map((C) => /* @__PURE__ */ e.h(
        G,
        {
          key: C.id,
          presentation: C,
          onClick: () => y(C.id, C.title),
          onDelete: () => A(C.id)
        }
      ))
    ))));
  }
  function q() {
    const s = n(null), [y, v] = t(!1), R = H(), i = r((c, d) => {
      var p;
      (p = window.__awOpenAppWindow) == null || p.call(window, "presentations.viewer", c, d);
    }, []);
    return a(() => {
      const c = s.current;
      if (!c || typeof ResizeObserver > "u") return;
      const d = new ResizeObserver((p) => {
        for (const g of p) {
          const h = g.contentRect.width;
          h > 0 && v(h < ne);
        }
      });
      return d.observe(c), () => d.disconnect();
    }, []), /* @__PURE__ */ e.h("div", { ref: s, className: "flex flex-col h-full bg-[var(--color-bg-secondary)]" }, /* @__PURE__ */ e.h(
      Q,
      {
        gallery: R,
        onOpen: i,
        cardMinWidth: 200,
        narrow: y,
        inputWrapperClassName: "p-3 border-b border-[var(--color-border)]",
        inputClassName: "w-full text-[12px] bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded px-2.5 py-2 text-[var(--color-text-primary)] outline-none focus:border-[var(--color-accent)]",
        resultsWrapperClassName: "flex-1 overflow-y-auto p-3"
      }
    ));
  }
  const B = /* @__PURE__ */ new Map(), ne = 640;
  function ae(s, y, { onClose: v, onTitleChange: R } = {}) {
    const [i, c] = t(null), [d, p] = t(!1), [g, h] = t(null), [L, T] = t(!1), [m, $] = t(!1), [k, S] = t(null), [z, P] = t(null), A = r(async () => {
      if (s)
        try {
          const E = await (await e.sdk.api.fetch(e.app.apiUrl(`/presentations/${s}`))).json();
          if ((E == null ? void 0 : E.success) === !1) return;
          c(E);
        } catch {
        }
    }, [s]);
    a(() => {
      A();
    }, [A]), a(() => {
      const _ = (E) => {
        var U;
        const w = E.detail;
        !w || w.type !== "presentation_update" || (w.action === "delete" && w.id === s ? v == null || v() : (w.action === "update" || w.action === "create") && ((U = w.presentation) == null ? void 0 : U.id) === s && c(w.presentation));
      };
      return window.addEventListener("aw-presentation-update", _), () => window.removeEventListener("aw-presentation-update", _);
    }, [s, v]);
    const C = s ? e.app.absoluteApiUrl(`/presentations/${s}/html`) : null, M = r((_) => {
      const E = document.createElement("a");
      E.download = `${((i == null ? void 0 : i.title) || "presentation").replace(/[^a-zA-Z0-9_-]/g, "_")}.png`, E.href = _, E.click();
    }, [i == null ? void 0 : i.title]), F = r(async () => {
      var _;
      S(null), $(!0);
      try {
        const E = (_ = B.get(y)) == null ? void 0 : _.contentDocument;
        if (E && E.body) {
          const w = await Ot(E.documentElement, {
            backgroundColor: "#111318",
            pixelRatio: 2,
            width: E.documentElement.scrollWidth,
            height: E.documentElement.scrollHeight
          });
          M(w);
          return;
        }
        throw new Error("presentation content is not accessible from this window (cross-origin iframe)");
      } catch (E) {
        console.warn("Client-side export failed, falling back to server render:", E);
        try {
          const w = await e.sdk.api.fetch(e.app.apiUrl(`/presentations/${s}/export`), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({})
          }), U = await w.json().catch(() => null);
          if (!w.ok || !(U != null && U.data_url))
            throw new Error((U == null ? void 0 : U.detail) || `export failed (${w.status})`);
          M(U.data_url);
        } catch (w) {
          console.error("Export failed:", w), S(w.message || "Export failed");
        }
      } finally {
        $(!1);
      }
    }, [s, M, y]), O = r((_) => {
      var E;
      if (R) {
        R(_);
        return;
      }
      (E = window.__awOpenAppWindow) == null || E.call(window, "presentations.viewer", s, _);
    }, [R, s]), x = r(async (_) => {
      const E = (_ || "").trim();
      if (!E || E === (i == null ? void 0 : i.title)) return !0;
      P(null);
      try {
        const w = await e.sdk.api.fetch(e.app.apiUrl(`/presentations/${s}`), {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: E })
        }), U = await w.json().catch(() => null);
        if (!w.ok || (U == null ? void 0 : U.success) === !1)
          throw new Error((U == null ? void 0 : U.error) || `rename failed (${w.status})`);
        return c((ee) => ee && { ...ee, title: E }), O(E), !0;
      } catch (w) {
        return console.error("Rename failed:", w), P(w.message || "Rename failed"), !1;
      }
    }, [i == null ? void 0 : i.title, s, O]), W = r(async (_) => {
      if (s) {
        p(!0), h(null);
        try {
          const w = await (await e.sdk.api.fetch(e.app.apiUrl(`/presentations/${s}/share`), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ expires_in: _ })
          })).json();
          w.success && w.token && h(`${C}?token=${w.token}`);
        } catch (E) {
          console.error("Share failed:", E);
        } finally {
          p(!1);
        }
      }
    }, [s, C]), N = r(() => {
      var _;
      g && ((_ = navigator.clipboard) == null || _.writeText(g).then(() => {
        T(!0), setTimeout(() => T(!1), 2e3);
      }).catch(() => {
      }));
    }, [g]), Y = r(async () => {
      await e.sdk.api.fetch(e.app.apiUrl(`/presentations/${s}`), { method: "DELETE" }), v == null || v();
    }, [s, v]), Z = r(({ asTab: _ = !1 } = {}) => {
      if (C) {
        if (_) {
          window.open(C, "_blank");
          return;
        }
        window.open(C, `presentation-${s}`, "popup=1,width=1000,height=700");
      }
    }, [C, s]);
    return {
      presentation: i,
      htmlUrl: C,
      shareLink: g,
      setShareLink: h,
      shareLoading: d,
      shareCopied: L,
      handleCreateShare: W,
      handleCopy: N,
      exportLoading: m,
      exportError: k,
      setExportError: S,
      handleExport: F,
      commitRename: x,
      renameError: z,
      setRenameError: P,
      handleDelete: Y,
      popOut: Z
    };
  }
  function se({ windowKey: s, instanceId: y, onClose: v, onTitleChange: R }) {
    const i = y, {
      presentation: c,
      htmlUrl: d,
      shareLink: p,
      setShareLink: g,
      shareLoading: h,
      shareCopied: L,
      handleCreateShare: T,
      handleCopy: m,
      exportLoading: $,
      exportError: k,
      setExportError: S,
      handleExport: z,
      commitRename: P,
      renameError: A,
      setRenameError: C,
      handleDelete: M,
      popOut: F
    } = ae(i, s, { onClose: v, onTitleChange: R }), [O, x] = t(!1), [W, N] = t(""), [Y, Z] = t(!1);
    a(() => {
      O || N((c == null ? void 0 : c.title) || "");
    }, [c == null ? void 0 : c.title, O]);
    const _ = n(null), E = n(null), [w, U] = t(null), ee = r((D) => {
      var X;
      const J = (X = D.current) == null ? void 0 : X.getBoundingClientRect();
      J && U({ top: J.bottom + 6, right: window.innerWidth - J.right });
    }, []), ge = r(async () => {
      await P(W) && x(!1);
    }, [P, W]);
    return a(() => {
      if (!O && !Y && !k) return;
      const D = (X) => {
        var ye, xe, we, ve;
        (ye = _.current) != null && ye.contains(X.target) || (xe = E.current) != null && xe.contains(X.target) || (ve = (we = X.target).closest) != null && ve.call(we, "[data-pres-popover]") || (x(!1), Z(!1), S(null), C(null));
      }, J = (X) => {
        X.key === "Escape" && (x(!1), Z(!1), S(null), C(null));
      };
      return document.addEventListener("mousedown", D), document.addEventListener("keydown", J), () => {
        document.removeEventListener("mousedown", D), document.removeEventListener("keydown", J);
      };
    }, [O, Y, k, S, C]), /* @__PURE__ */ e.h(e.React.Fragment, null, /* @__PURE__ */ e.h(
      "button",
      {
        ref: _,
        onClick: () => {
          Z(!1), x((D) => D ? !1 : (N((c == null ? void 0 : c.title) || ""), C(null), ee(_), !0));
        },
        className: "p-1 rounded hover:bg-white/10 text-[var(--color-text-muted)]",
        title: "Rename presentation"
      },
      /* @__PURE__ */ e.h("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" }, /* @__PURE__ */ e.h("path", { d: "M12 20h9" }), /* @__PURE__ */ e.h("path", { d: "M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4z" }))
    ), /* @__PURE__ */ e.h(
      "button",
      {
        ref: E,
        onClick: () => {
          x(!1), g(null), Z((D) => D ? !1 : (ee(E), !0));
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
        className: `p-1 rounded ${$ ? "opacity-50 cursor-wait" : "hover:bg-white/10 cursor-pointer"} ${k ? "text-[var(--color-danger)]" : "text-[var(--color-text-muted)]"}`,
        title: k ? `Export failed: ${k}` : "Export as PNG"
      },
      /* @__PURE__ */ e.h("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" }, /* @__PURE__ */ e.h("path", { d: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" }), /* @__PURE__ */ e.h("polyline", { points: "7 10 12 15 17 10" }), /* @__PURE__ */ e.h("line", { x1: "12", y1: "15", x2: "12", y2: "3" }))
    ), /* @__PURE__ */ e.h(
      "button",
      {
        onClick: M,
        className: "p-1 rounded hover:bg-white/10 text-[var(--color-text-muted)] hover:text-[var(--color-danger)]",
        title: "Delete presentation"
      },
      /* @__PURE__ */ e.h("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "currentColor" }, /* @__PURE__ */ e.h("path", { d: "M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z" }), /* @__PURE__ */ e.h("path", { fillRule: "evenodd", d: "M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1 0-2h3a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1h3a1 1 0 0 1 1 1z" }))
    ), O && w && e.ReactDOM.createPortal(
      /* @__PURE__ */ e.h(
        "div",
        {
          "data-pres-popover": !0,
          className: "fixed bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg shadow-2xl p-3",
          style: { top: w.top, right: w.right, minWidth: 260, zIndex: 1e3 }
        },
        /* @__PURE__ */ e.h("div", { className: "text-[11px] font-medium text-[var(--color-text-primary)] mb-2" }, "Rename presentation"),
        /* @__PURE__ */ e.h(
          "input",
          {
            autoFocus: !0,
            value: W,
            onChange: (D) => N(D.target.value),
            onKeyDown: (D) => {
              D.key === "Enter" && ge(), D.key === "Escape" && (x(!1), N((c == null ? void 0 : c.title) || ""), C(null));
            },
            className: "w-full text-[11px] bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded px-2 py-1 text-[var(--color-text-primary)] outline-none focus:border-[var(--color-accent)]"
          }
        ),
        A && /* @__PURE__ */ e.h("div", { className: "text-[10px] text-[var(--color-danger)] mt-1.5" }, A),
        /* @__PURE__ */ e.h("div", { className: "flex justify-end mt-2" }, /* @__PURE__ */ e.h(
          "button",
          {
            onClick: ge,
            disabled: !W.trim(),
            className: "text-[11px] px-2 py-1 rounded bg-[var(--color-accent)]/20 text-[var(--color-accent)] hover:bg-[var(--color-accent)]/30 transition-colors disabled:opacity-40"
          },
          "Rename"
        ))
      ),
      document.body
    ), Y && w && e.ReactDOM.createPortal(
      /* @__PURE__ */ e.h(
        "div",
        {
          "data-pres-popover": !0,
          className: "fixed bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg shadow-2xl p-3",
          style: { top: w.top, right: w.right, minWidth: 260, zIndex: 1e3 }
        },
        /* @__PURE__ */ e.h("div", { className: "text-[11px] font-medium text-[var(--color-text-primary)] mb-2" }, "Share presentation"),
        h ? /* @__PURE__ */ e.h("div", { className: "text-[11px] text-[var(--color-text-muted)] py-2 text-center" }, "Generating link…") : p ? /* @__PURE__ */ e.h("div", { className: "flex flex-col gap-2" }, /* @__PURE__ */ e.h("div", { className: "text-[10px] text-[var(--color-text-muted)]" }, "Link generated:"), /* @__PURE__ */ e.h("div", { className: "flex items-center gap-2 bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded px-2 py-1.5" }, /* @__PURE__ */ e.h("span", { className: "text-[10px] font-mono text-[var(--color-text-primary)] truncate flex-1", title: p }, p), /* @__PURE__ */ e.h("button", { onClick: m, className: "shrink-0 text-[10px] px-2 py-0.5 rounded bg-[var(--color-accent)]/20 text-[var(--color-accent)] hover:bg-[var(--color-accent)]/30 transition-colors" }, L ? "✓ Copied" : "Copy")), /* @__PURE__ */ e.h("button", { onClick: () => g(null), className: "text-[10px] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] text-left" }, "← Generate new link")) : /* @__PURE__ */ e.h("div", { className: "flex flex-col gap-1.5" }, /* @__PURE__ */ e.h("div", { className: "text-[10px] text-[var(--color-text-muted)] mb-1" }, "Link expires after:"), [{ label: "1 hour", value: 3600 }, { label: "1 day", value: 86400 }, { label: "Never expires", value: null }].map(({ label: D, value: J }) => /* @__PURE__ */ e.h(
          "button",
          {
            key: D,
            onClick: () => T(J),
            className: "text-left text-[11px] px-3 py-1.5 rounded bg-[var(--color-bg-primary)] border border-[var(--color-border)] text-[var(--color-text-primary)] hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-colors"
          },
          D
        )))
      ),
      document.body
    ), k && w && e.ReactDOM.createPortal(
      // The `title` attribute never surfaces on touch devices (iOS Safari
      // shows no hover tooltip on tap), so a red icon with no visible
      // reason reads as "broken, does nothing" — this makes it tappable.
      /* @__PURE__ */ e.h(
        "div",
        {
          "data-pres-popover": !0,
          className: "fixed bg-[var(--color-bg-secondary)] border border-[var(--color-danger)]/40 rounded-lg shadow-2xl p-3",
          style: { top: w.top, right: w.right, minWidth: 220, maxWidth: 280, zIndex: 1e3 }
        },
        /* @__PURE__ */ e.h("div", { className: "text-[11px] font-medium text-[var(--color-danger)] mb-1" }, "Export failed"),
        /* @__PURE__ */ e.h("div", { className: "text-[10px] text-[var(--color-text-muted)] mb-2" }, k),
        /* @__PURE__ */ e.h(
          "button",
          {
            onClick: () => S(null),
            className: "text-[10px] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
          },
          "Dismiss"
        )
      ),
      document.body
    ));
  }
  function ue({ actions: s, onDismiss: y }) {
    const {
      presentation: v,
      shareLink: R,
      setShareLink: i,
      shareLoading: c,
      shareCopied: d,
      handleCreateShare: p,
      handleCopy: g,
      exportLoading: h,
      exportError: L,
      setExportError: T,
      handleExport: m,
      commitRename: $,
      renameError: k,
      setRenameError: S,
      handleDelete: z,
      popOut: P
    } = s, [A, C] = t("menu"), [M, F] = t((v == null ? void 0 : v.title) || ""), O = r(async () => {
      await $(M) && y();
    }, [$, M, y]), x = {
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
        onClick: y,
        style: { position: "absolute", inset: 0, zIndex: 19, background: "rgba(0,0,0,0.45)" }
      }
    ), /* @__PURE__ */ e.h("div", { style: W, role: "menu" }, A === "menu" && /* @__PURE__ */ e.h(e.React.Fragment, null, /* @__PURE__ */ e.h("button", { style: x, onClick: () => {
      i(null), C("share");
    } }, "Share"), /* @__PURE__ */ e.h(
      "button",
      {
        style: { ...x, opacity: h ? 0.5 : 1 },
        disabled: h,
        onClick: m
      },
      h ? "Exporting…" : "Export as PNG"
    ), /* @__PURE__ */ e.h("button", { style: x, onClick: () => {
      F((v == null ? void 0 : v.title) || ""), S(null), C("rename");
    } }, "Rename"), /* @__PURE__ */ e.h("button", { style: x, onClick: () => {
      P({ asTab: !0 }), y();
    } }, "Open in new tab"), /* @__PURE__ */ e.h(
      "button",
      {
        style: { ...x, color: "var(--color-danger)" },
        onClick: () => {
          z(), y();
        }
      },
      "Delete"
    ), L && /* @__PURE__ */ e.h("div", { style: { padding: "8px 16px", fontSize: 12, color: "var(--color-danger)" } }, "Export failed: ", L, /* @__PURE__ */ e.h(
      "button",
      {
        onClick: () => T(null),
        style: { ...x, minHeight: 36, padding: 0, marginTop: 4, fontSize: 12, color: "var(--color-text-muted)" }
      },
      "Dismiss"
    ))), A === "share" && /* @__PURE__ */ e.h("div", { style: { padding: "8px 16px 4px" } }, /* @__PURE__ */ e.h("div", { style: { fontSize: 12, color: "var(--color-text-muted)", marginBottom: 8 } }, R ? "Link generated:" : "Link expires after:"), c ? /* @__PURE__ */ e.h("div", { style: { fontSize: 13, color: "var(--color-text-muted)", padding: "12px 0" } }, "Generating link…") : R ? /* @__PURE__ */ e.h(e.React.Fragment, null, /* @__PURE__ */ e.h("div", { style: {
      fontSize: 11,
      fontFamily: "monospace",
      wordBreak: "break-all",
      background: "var(--color-bg-primary)",
      border: "1px solid var(--color-border)",
      borderRadius: 6,
      padding: 8,
      color: "var(--color-text-primary)"
    } }, R), /* @__PURE__ */ e.h("button", { style: { ...x, padding: 0, color: "var(--color-accent)" }, onClick: g }, d ? "✓ Copied" : "Copy link")) : [{ label: "1 hour", value: 3600 }, { label: "1 day", value: 86400 }, { label: "Never expires", value: null }].map(({ label: N, value: Y }) => /* @__PURE__ */ e.h("button", { key: N, style: { ...x, padding: 0 }, onClick: () => p(Y) }, N)), /* @__PURE__ */ e.h("button", { style: { ...x, padding: 0, color: "var(--color-text-muted)" }, onClick: () => C("menu") }, "← Back")), A === "rename" && /* @__PURE__ */ e.h("div", { style: { padding: "8px 16px 4px" } }, /* @__PURE__ */ e.h("div", { style: { fontSize: 12, color: "var(--color-text-muted)", marginBottom: 8 } }, "Rename presentation"), /* @__PURE__ */ e.h(
      "input",
      {
        autoFocus: !0,
        value: M,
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
    ), k && /* @__PURE__ */ e.h("div", { style: { fontSize: 12, color: "var(--color-danger)", margin: "4px 0" } }, k), /* @__PURE__ */ e.h("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ e.h("button", { style: { ...x, color: "var(--color-text-muted)" }, onClick: () => {
      S(null), C("menu");
    } }, "Cancel"), /* @__PURE__ */ e.h(
      "button",
      {
        style: { ...x, color: "var(--color-accent)", justifyContent: "flex-end" },
        disabled: !M.trim(),
        onClick: O
      },
      "Rename"
    )))));
  }
  function de({ windowKey: s, instanceId: y, onClose: v, onTitleChange: R }) {
    const i = y, c = n(null), d = n(null), [p, g] = t(!1), [h, L] = t(!1), T = ae(i, s, { onClose: v, onTitleChange: R }), { htmlUrl: m } = T;
    return a(() => {
      const $ = d.current;
      if (!$ || typeof ResizeObserver > "u") return;
      const k = new ResizeObserver((S) => {
        for (const z of S) {
          const P = z.contentRect.width;
          P > 0 && g(P < ne);
        }
      });
      return k.observe($), () => k.disconnect();
    }, []), a(() => {
      p || L(!1);
    }, [p]), a(() => (B.set(s, c.current), () => B.delete(s)), [s]), /* @__PURE__ */ e.h("div", { ref: d, className: "flex flex-col bg-[var(--color-bg-secondary)] h-full" }, /* @__PURE__ */ e.h("div", { className: "flex-1 relative" }, m && // allow-scripts + allow-popups + allow-popups-to-escape-sandbox,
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
    /* @__PURE__ */ e.h("iframe", { ref: c, src: m, sandbox: "allow-scripts allow-popups allow-popups-to-escape-sandbox", className: "absolute inset-0 w-full h-full bg-white border-0", title: "Presentation" }), p && !h && /* @__PURE__ */ e.h(
      "button",
      {
        onClick: () => L(!0),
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
    ), p && h && /* @__PURE__ */ e.h(ue, { actions: T, onDismiss: () => L(!1) })));
  }
  e.registerSlot("core.nav", j), e.registerWindow("presentations.gallery", q), e.registerWindow("presentations.viewer", de), (oe = e.registerWindowActions) == null || oe.call(e, "presentations.viewer", se);
}
export {
  Ut as default,
  Ut as register
};
