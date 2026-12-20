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
function X(e) {
  const t = [];
  for (let n = 0, r = e.length; n < r; n++)
    t.push(e[n]);
  return t;
}
let ee = null;
function Le(e = {}) {
  return ee || (e.includeStyleProperties ? (ee = e.includeStyleProperties, ee) : (ee = X(window.getComputedStyle(document.documentElement)), ee));
}
function le(e, t) {
  const r = (e.ownerDocument.defaultView || window).getComputedStyle(e).getPropertyValue(t);
  return r ? parseFloat(r.replace("px", "")) : 0;
}
function ze(e) {
  const t = le(e, "border-left-width"), n = le(e, "border-right-width");
  return e.clientWidth + t + n;
}
function Ie(e) {
  const t = le(e, "border-top-width"), n = le(e, "border-bottom-width");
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
function se(e) {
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
  return Le(t).map((n) => {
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
  const s = He();
  try {
    t.className = `${t.className} ${s}`;
  } catch {
    return;
  }
  const c = document.createElement("style");
  c.appendChild(Xe(s, n, a, r)), t.appendChild(c);
}
function Ye(e, t, n) {
  be(e, t, ":before", n), be(e, t, ":after", n);
}
const Ee = "application/font-woff", ke = "image/jpeg", Ke = {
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
  return Ke[t] || "";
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
  return new Promise((o, s) => {
    const c = new FileReader();
    c.onerror = s, c.onloadend = () => {
      try {
        o(n({ res: r, result: c.result }));
      } catch (h) {
        s(h);
      }
    }, c.readAsDataURL(a);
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
    const o = await Oe(e, n.fetchRequestInit, ({ res: s, result: c }) => (t || (t = s.headers.get("Content-Type") || ""), Ze(c)));
    a = et(o, t);
  } catch (o) {
    a = n.imagePlaceholder || "";
    let s = `Failed to fetch resource: ${e}`;
    o && (s = typeof o == "string" ? o : o.message), s && console.warn(s);
  }
  return fe[r] = a, a;
}
async function rt(e) {
  const t = e.toDataURL();
  return t === "data:," ? e.cloneNode(!1) : se(t);
}
async function nt(e, t) {
  if (e.currentSrc) {
    const o = document.createElement("canvas"), s = o.getContext("2d");
    o.width = e.clientWidth, o.height = e.clientHeight, s == null || s.drawImage(e, 0, 0, o.width, o.height);
    const c = o.toDataURL();
    return se(c);
  }
  const n = e.poster, r = he(n), a = await me(n, r, t);
  return se(a);
}
async function at(e, t) {
  var n;
  try {
    if (!((n = e == null ? void 0 : e.contentDocument) === null || n === void 0) && n.body)
      return await ue(e.contentDocument.body, t, !0);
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
  return it(e) && e.assignedNodes ? o = X(e.assignedNodes()) : I(e, HTMLIFrameElement) && (!((r = e.contentDocument) === null || r === void 0) && r.body) ? o = X(e.contentDocument.body.childNodes) : o = X(((a = e.shadowRoot) !== null && a !== void 0 ? a : e).childNodes), o.length === 0 || I(e, HTMLVideoElement) || await o.reduce((s, c) => s.then(() => ue(c, n)).then((h) => {
    h && t.appendChild(h);
  }), Promise.resolve()), t;
}
function lt(e, t, n) {
  const r = t.style;
  if (!r)
    return;
  const a = window.getComputedStyle(e);
  a.cssText ? (r.cssText = a.cssText, r.transformOrigin = a.transformOrigin) : Le(n).forEach((o) => {
    let s = a.getPropertyValue(o);
    o === "font-size" && s.endsWith("px") && (s = `${Math.floor(parseFloat(s.substring(0, s.length - 2))) - 0.1}px`), I(e, HTMLIFrameElement) && o === "display" && s === "inline" && (s = "block"), o === "d" && t.getAttribute("d") && (s = `path(${t.getAttribute("d")})`), r.setProperty(o, s, a.getPropertyPriority(o));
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
  return I(t, Element) && (lt(e, t, n), Ye(e, t, n), st(e, t), ut(e, t)), t;
}
async function ft(e, t) {
  const n = e.querySelectorAll ? e.querySelectorAll("use") : [];
  if (n.length === 0)
    return e;
  const r = {};
  for (let o = 0; o < n.length; o++) {
    const c = n[o].getAttribute("xlink:href");
    if (c) {
      const h = e.querySelector(c), U = document.querySelector(c);
      !h && U && !r[c] && (r[c] = await ue(U, t, !0));
    }
  }
  const a = Object.values(r);
  if (a.length) {
    const o = "http://www.w3.org/1999/xhtml", s = document.createElementNS(o, "svg");
    s.setAttribute("xmlns", o), s.style.position = "absolute", s.style.width = "0", s.style.height = "0", s.style.overflow = "hidden", s.style.display = "none";
    const c = document.createElementNS(o, "defs");
    s.appendChild(c);
    for (let h = 0; h < a.length; h++)
      c.appendChild(a[h]);
    e.appendChild(s);
  }
  return e;
}
async function ue(e, t, n) {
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
async function xt(e, t, n, r, a) {
  try {
    const o = n ? Me(t, n) : t, s = he(t);
    let c;
    return a || (c = await me(o, s, r)), e.replace(mt(t), `$1${c}$3`);
  } catch {
  }
  return e;
}
function yt(e, { preferredFontFormat: t }) {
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
  const r = yt(e, n);
  return gt(r).reduce((o, s) => o.then((c) => xt(c, s, t, n)), Promise.resolve(r));
}
async function te(e, t, n) {
  var r;
  const a = (r = t.style) === null || r === void 0 ? void 0 : r.getPropertyValue(e);
  if (a) {
    const o = await Fe(a, null, n);
    return t.style.setProperty(e, o, t.style.getPropertyPriority(e)), !0;
  }
  return !1;
}
async function wt(e, t) {
  await te("background", e, t) || await te("background-image", e, t), await te("mask", e, t) || await te("-webkit-mask", e, t) || await te("mask-image", e, t) || await te("-webkit-mask-image", e, t);
}
async function vt(e, t) {
  const n = I(e, HTMLImageElement);
  if (!(n && !pe(e.src)) && !(I(e, SVGImageElement) && !pe(e.href.baseVal)))
    return;
  const r = n ? e.src : e.href.baseVal, a = await me(r, he(r), t);
  await new Promise((o, s) => {
    e.onload = o, e.onerror = t.onImageErrorHandler ? (...h) => {
      try {
        o(t.onImageErrorHandler(...h));
      } catch (U) {
        s(U);
      }
    } : s;
    const c = e;
    c.decode && (c.decode = o), c.loading === "lazy" && (c.loading = "eager"), n ? (e.srcset = "", e.src = a) : e.href.baseVal = a;
  });
}
async function bt(e, t) {
  const r = X(e.childNodes).map((a) => We(a, t));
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
  const r = /url\(["']?([^"')]+)["']?\)/g, o = (n.match(/url\([^)]+\)/g) || []).map(async (s) => {
    let c = s.replace(r, "$1");
    return c.startsWith("https://") || (c = new URL(c, e.url).href), Oe(c, t.fetchRequestInit, ({ result: h }) => (n = n.replace(s, `url(${h})`), [s, h]));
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
    const h = a.exec(r);
    if (h === null)
      break;
    t.push(h[0]);
  }
  r = r.replace(a, "");
  const o = /@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi, s = "((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})", c = new RegExp(s, "gi");
  for (; ; ) {
    let h = o.exec(r);
    if (h === null) {
      if (h = c.exec(r), h === null)
        break;
      o.lastIndex = c.lastIndex;
    } else
      c.lastIndex = o.lastIndex;
    t.push(h[0]);
  }
  return t;
}
async function kt(e, t) {
  const n = [], r = [];
  return e.forEach((a) => {
    if ("cssRules" in a)
      try {
        X(a.cssRules || []).forEach((o, s) => {
          if (o.type === CSSRule.IMPORT_RULE) {
            let c = s + 1;
            const h = o.href, U = Ce(h).then((H) => Re(H, t)).then((H) => Pe(H).forEach((B) => {
              try {
                a.insertRule(B, B.startsWith("@import") ? c += 1 : a.cssRules.length);
              } catch (j) {
                console.error("Error inserting rule from remote css", {
                  rule: B,
                  error: j
                });
              }
            })).catch((H) => {
              console.error("Error loading remote css", H.toString());
            });
            r.push(U);
          }
        });
      } catch (o) {
        const s = e.find((c) => c.href == null) || document.styleSheets[0];
        a.href != null && r.push(Ce(a.href).then((c) => Re(c, t)).then((c) => Pe(c).forEach((h) => {
          s.insertRule(h, s.cssRules.length);
        })).catch((c) => {
          console.error("Error loading remote stylesheet", c);
        })), console.error("Error inlining remote css file", o);
      }
  }), Promise.all(r).then(() => (e.forEach((a) => {
    if ("cssRules" in a)
      try {
        X(a.cssRules || []).forEach((o) => {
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
  const n = X(e.ownerDocument.styleSheets), r = await kt(n, t);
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
    const s = o.parentStyleSheet ? o.parentStyleSheet.href : null;
    return Fe(o.cssText, s, t);
  }))).join(`
`);
}
async function Tt(e, t) {
  const n = t.fontEmbedCSS != null ? t.fontEmbedCSS : t.skipFonts ? null : await Pt(e, t);
  if (n) {
    const r = document.createElement("style"), a = document.createTextNode(n);
    r.appendChild(a), e.firstChild ? e.insertBefore(r, e.firstChild) : e.appendChild(r);
  }
}
async function Lt(e, t = {}) {
  const { width: n, height: r } = $e(e, t), a = await ue(e, t, !0);
  return await Tt(a, t), await We(a, t), Et(a, t), await Ge(a, n, r);
}
async function $t(e, t = {}) {
  const { width: n, height: r } = $e(e, t), a = await Lt(e, t), o = await se(a), s = document.createElement("canvas"), c = s.getContext("2d"), h = t.pixelRatio || Ve(), U = t.canvasWidth || n, H = t.canvasHeight || r;
  return s.width = U * h, s.height = H * h, t.skipAutoScale || je(s), s.style.width = `${U}`, s.style.height = `${H}`, t.backgroundColor && (c.fillStyle = t.backgroundColor, c.fillRect(0, 0, s.width, s.height)), c.drawImage(o, 0, 0, s.width, s.height), s;
}
async function Ot(e, t = {}) {
  return (await $t(e, t)).toDataURL();
}
const Te = "aw-presentations-cache-v2", Nt = 12, At = 2;
function De(e) {
  return e ? e.checksum ? String(e.checksum) : e.updated_at != null ? String(e.updated_at) : "" : "";
}
function _t(e) {
  return typeof requestIdleCallback == "function" ? requestIdleCallback(e, { timeout: 2e3 }) : setTimeout(e, 200);
}
function Ft({
  storage: e,
  fetchFn: t,
  htmlUrl: n,
  idle: r = _t,
  prefetchCount: a = Nt,
  concurrency: o = At
} = {}) {
  const s = { prefetched: 0, revalidated: 0, notModified: 0 };
  let c = {};
  try {
    const i = e && e.getItem(Te), l = i ? JSON.parse(i) : null;
    l && typeof l == "object" && !Array.isArray(l) && (c = l);
  } catch {
  }
  const h = /* @__PURE__ */ new Set(), U = [], H = /* @__PURE__ */ new Set();
  let B = 0;
  function j() {
    try {
      e && e.setItem(Te, JSON.stringify(c));
    } catch {
    }
  }
  function G() {
    h.forEach((i) => {
      try {
        i();
      } catch {
      }
    });
  }
  function ne(i, l) {
    const d = De(i);
    return { ...i, checksum: d, cached: l && l.cached === d ? l.cached : null };
  }
  const K = (i) => {
    const l = c[i];
    return !!l && l.cached !== l.checksum;
  };
  function ae() {
    return Object.values(c).map(({ cached: i, ...l }) => l);
  }
  function oe(i) {
    const l = {}, d = [], p = [];
    for (const f of i || []) {
      if (!f || !f.id) continue;
      const k = c[f.id];
      l[f.id] = ne(f, k), (!k || k.checksum !== l[f.id].checksum) && d.push(f.id);
    }
    for (const f of Object.keys(c)) f in l || p.push(f);
    return c = l, j(), (d.length || p.length) && G(), { changed: d, removed: p };
  }
  function de(i) {
    if (!i || i.type !== "presentation_update") return null;
    if (i.action === "delete") {
      const p = i.id in c;
      return delete c[i.id], j(), p && G(), { action: "delete", id: i.id, changed: p };
    }
    const l = i.presentation;
    if (!l || !l.id) return null;
    const d = c[l.id];
    return c[l.id] = ne(l, d), j(), G(), { action: i.action, id: l.id, changed: !d || d.checksum !== c[l.id].checksum };
  }
  function ie() {
    for (; B < o && U.length; ) {
      const i = U.shift();
      H.delete(`${i.id}@${i.version}`);
      const l = c[i.id];
      if (!l || l.checksum !== i.version || l.cached === i.version) continue;
      B += 1;
      const d = async () => {
        try {
          const p = await t(n(i.id, i.version), { credentials: "include", priority: "low" });
          if (p && p.ok) {
            await p.arrayBuffer(), s.prefetched += 1;
            const f = c[i.id];
            f && f.checksum === i.version && (f.cached = i.version, j());
          }
        } catch {
        } finally {
          B -= 1, ie();
        }
      };
      i.urgent ? d() : r(d);
    }
  }
  function re(i, { urgent: l = !1 } = {}) {
    const d = c[i];
    if (!d || !K(i)) return !1;
    const p = `${i}@${d.checksum}`;
    if (H.has(p)) return !1;
    H.add(p);
    const f = { id: i, version: d.checksum, urgent: l };
    return l ? U.unshift(f) : U.push(f), ie(), !0;
  }
  function ce(i = a) {
    return Object.values(c).sort((d, p) => (p.created_at || 0) - (d.created_at || 0)).slice(0, i).map((d) => d.id).filter((d) => re(d));
  }
  async function u(i) {
    const l = c[i];
    if (!l) return { status: "unknown" };
    s.revalidated += 1;
    try {
      const d = await t(n(i), {
        credentials: "include",
        cache: "no-store",
        headers: { "If-None-Match": `"${l.checksum}"` }
      });
      if (d.status === 304)
        return s.notModified += 1, { status: "fresh", checksum: l.checksum };
      if (d.status === 404)
        return delete c[i], j(), G(), { status: "gone" };
      if (!d.ok) return { status: "error" };
      const p = (d.headers.get("etag") || "").replace(/^W\//, "").replace(/"/g, "");
      return !p || p === l.checksum ? { status: "fresh", checksum: l.checksum } : (c[i] = { ...l, checksum: p, cached: null }, j(), G(), re(i, { urgent: !0 }), { status: "changed", checksum: p });
    } catch {
      return { status: "error" };
    }
  }
  return {
    list: ae,
    sync: oe,
    applyEvent: de,
    prefetch: re,
    prefetchNewest: ce,
    revalidate: u,
    needsFetch: K,
    get: (i) => c[i] || null,
    subscribe: (i) => (h.add(i), () => h.delete(i)),
    stats: s
  };
}
function Wt(e) {
  var ce;
  const { useState: t, useRef: n, useCallback: r, useEffect: a } = e.React, o = 1280, s = 832, c = (u, i) => e.app.absoluteApiUrl(`/presentations/${u}/html`) + (i ? `?v=${encodeURIComponent(i)}` : ""), h = Ft({
    storage: (() => {
      try {
        return window.localStorage;
      } catch {
        return null;
      }
    })(),
    fetchFn: (u, i) => fetch(u, i),
    htmlUrl: c
  });
  function U(u) {
    h.sync(u), h.prefetchNewest();
  }
  function H(u) {
    const i = u === void 0, [l, d] = t(() => i ? h.list() : []), [p, f] = t(() => i && h.list().length === 0), [k, P] = t(""), [A, g] = t(null), [C, R] = t(!1), m = n(""), T = n(null), v = n(0);
    a(() => {
      i && (async () => {
        try {
          const L = await (await e.sdk.api.fetch(e.app.apiUrl("/presentations"))).json();
          Array.isArray(L) && (U(L), d(L));
        } catch {
        } finally {
          f(!1);
        }
      })();
    }, [i]);
    const b = r((_) => {
      clearTimeout(T.current);
      const L = _.trim();
      if (!L) {
        g(null), R(!1);
        return;
      }
      R(!0), T.current = setTimeout(async () => {
        const x = ++v.current;
        try {
          const $ = await (await e.sdk.api.fetch(e.app.apiUrl("/presentations?q=" + encodeURIComponent(L)))).json();
          x === v.current && (g(Array.isArray($) ? $ : []), R(!1));
        } catch {
          x === v.current && (g([]), R(!1));
        }
      }, 200);
    }, []);
    a(() => () => clearTimeout(T.current), []);
    const z = r((_) => {
      const L = _.target.value;
      m.current = L, P(L), b(L);
    }, [b]);
    a(() => {
      const _ = (L) => {
        const x = L.detail;
        !x || x.type !== "presentation_update" || (i && (x.action === "create" ? d((F) => [...F.filter(($) => $.id !== x.presentation.id), x.presentation]) : x.action === "update" ? d((F) => F.map(($) => $.id === x.presentation.id ? x.presentation : $)) : x.action === "delete" && d((F) => F.filter(($) => $.id !== x.id))), x.action === "create" || x.action === "update" ? m.current.trim() && b(m.current) : x.action === "delete" && g((F) => F && F.filter(($) => $.id !== x.id)));
      };
      return window.addEventListener("aw-presentation-update", _), () => window.removeEventListener("aw-presentation-update", _);
    }, [i, b]);
    const O = [...i ? l : u].sort((_, L) => (L.created_at || 0) - (_.created_at || 0)), E = A ?? O, M = r(async (_) => {
      await e.sdk.api.fetch(e.app.apiUrl(`/presentations/${_}`), { method: "DELETE" });
    }, []);
    return { loading: p, term: k, handleTermChange: z, results: A, searchLoading: C, visible: E, count: O.length, deletePresentation: M };
  }
  function B() {
    const [u, i] = t([]), l = r((g, C) => {
      var R;
      (R = window.__awOpenAppWindow) == null || R.call(window, "presentations.viewer", g, C);
    }, []);
    a(() => (window.__awOpenPresentation = (g) => {
      const C = u.find((R) => R.id === g);
      l(g, C == null ? void 0 : C.title);
    }, () => {
      delete window.__awOpenPresentation;
    }), [u, l]), a(() => {
      var R;
      const g = (R = e.sdk.ws) == null ? void 0 : R.createSharedSocket;
      if (!g) {
        console.warn("[presentations] host.sdk.ws.createSharedSocket is unavailable (SPA too old for aw-ws/1 §9.1) — live updates disabled.");
        return;
      }
      return g({
        url: () => e.app.wsUrl("/ws"),
        initType: "presentation_init",
        onFrame: (m) => {
          if (m.type === "presentation_init") {
            const v = m.presentations || [];
            i(v), U(v);
            return;
          }
          if (m.type !== "presentation_update") return;
          const T = h.applyEvent(m);
          T && T.changed && m.action === "create" ? h.prefetch(m.presentation.id, { urgent: !0 }) : T && T.changed && m.action === "update" && h.get(m.presentation.id) && h.prefetch(m.presentation.id);
          try {
            window.dispatchEvent(new CustomEvent("aw-presentation-update", { detail: m }));
          } catch {
          }
          m.action === "create" ? (i((v) => [...v.filter((b) => b.id !== m.presentation.id), m.presentation]), m.presentation.visible !== !1 && !m.silent && l(m.presentation.id, m.presentation.title)) : m.action === "update" ? i((v) => v.map((b) => b.id === m.presentation.id ? m.presentation : b)) : m.action === "delete" && i((v) => v.filter((b) => b.id !== m.id));
        },
        onStatus: ({ state: m }) => {
          if (m === "fatal")
            try {
              window.dispatchEvent(new Event("aw-auth-failed"));
            } catch {
            }
        }
      }).retain();
    }, [l]);
    const d = H(u), [p, f] = t(!1), k = n(null), P = r(() => {
      clearTimeout(k.current), f(!0);
    }, []), A = r(() => {
      clearTimeout(k.current), k.current = setTimeout(() => f(!1), 150);
    }, []);
    return a(() => () => clearTimeout(k.current), []), /* @__PURE__ */ e.h("div", { className: "relative", onMouseEnter: P, onMouseLeave: A }, /* @__PURE__ */ e.h(
      "button",
      {
        onClick: () => {
          var g;
          return (g = window.__awOpenAppWindow) == null ? void 0 : g.call(window, "presentations.gallery", void 0, "Presentations");
        },
        className: "px-3 py-1 text-xs rounded transition-colors cursor-pointer text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-white/5"
      },
      "Presentation",
      u.length > 0 && /* @__PURE__ */ e.h("span", { className: "ml-1.5 inline-flex items-center justify-center min-w-[16px] h-[16px] rounded-full text-[9px] font-bold px-1 bg-[var(--color-accent)]/20 text-[var(--color-accent)]" }, u.length)
    ), p && /* @__PURE__ */ e.h(
      "div",
      {
        className: "absolute left-0 top-full mt-2 z-50 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg shadow-2xl p-3",
        style: { minWidth: 320, maxWidth: 720 }
      },
      /* @__PURE__ */ e.h(
        G,
        {
          gallery: d,
          onOpen: (g, C) => {
            f(!1), l(g, C);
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
  function j({ presentation: u, onClick: i, onDelete: l }) {
    const d = n(null), [p, f] = t(0.16), [k, P] = t(typeof IntersectionObserver > "u"), [A, g] = t(null), C = A || De(u);
    a(() => {
      g(null);
    }, [u.checksum]);
    const R = n(0), m = r(() => {
      const S = Date.now();
      S - R.current < 15e3 || (R.current = S, h.revalidate(u.id).then((O) => {
        O && O.status === "changed" && g(O.checksum);
      }));
    }, [u.id]), T = o, v = s, b = v / T;
    a(() => {
      const S = d.current;
      if (!S || typeof ResizeObserver > "u") return;
      const O = new ResizeObserver((E) => {
        for (const M of E) {
          const _ = M.contentRect.width;
          _ > 0 && f(_ / T);
        }
      });
      return O.observe(S), () => O.disconnect();
    }, []), a(() => {
      const S = d.current;
      if (k || !S) return;
      const O = new IntersectionObserver((E) => {
        E.some((M) => M.isIntersecting) && (P(!0), O.disconnect());
      }, { rootMargin: "200px" });
      return O.observe(S), () => O.disconnect();
    }, [k]);
    const z = u.created_at ? new Date(u.created_at * 1e3).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "";
    return /* @__PURE__ */ e.h(
      "div",
      {
        onClick: i,
        onMouseEnter: m,
        className: "group relative rounded-md border border-[var(--color-border)] bg-[var(--color-bg-primary)] overflow-hidden cursor-pointer hover:border-[var(--color-accent)] transition-colors",
        title: u.title
      },
      /* @__PURE__ */ e.h(
        "div",
        {
          ref: d,
          className: "relative bg-[var(--color-bg-primary)]",
          style: { width: "100%", paddingTop: `${b * 100}%`, overflow: "hidden" }
        },
        k && /* @__PURE__ */ e.h(
          "iframe",
          {
            loading: "lazy",
            src: c(u.id, C),
            sandbox: "allow-scripts",
            tabIndex: -1,
            "aria-hidden": !0,
            style: {
              position: "absolute",
              top: 0,
              left: 0,
              width: T,
              height: v,
              border: 0,
              pointerEvents: "none",
              transform: `scale(${p})`,
              transformOrigin: "top left"
            }
          }
        )
      ),
      /* @__PURE__ */ e.h("div", { className: "px-2 py-1.5 border-t border-[var(--color-border)]" }, /* @__PURE__ */ e.h("div", { className: "text-[11px] font-medium text-[var(--color-text-primary)] truncate" }, u.title || "Untitled"), Array.isArray(u.tags) && u.tags.length > 0 && /* @__PURE__ */ e.h("div", { className: "flex flex-wrap gap-0.5 mt-0.5 overflow-hidden", style: { maxHeight: 18 } }, u.tags.slice(0, 4).map((S) => /* @__PURE__ */ e.h(
        "span",
        {
          key: S,
          className: "text-[8px] font-mono leading-none px-1 py-[2px] rounded bg-white/5 border border-white/10 text-[var(--color-text-muted)] truncate",
          title: S
        },
        S
      )), u.tags.length > 4 && /* @__PURE__ */ e.h(
        "span",
        {
          className: "text-[8px] leading-none px-1 py-[2px] text-[var(--color-text-muted)]",
          title: u.tags.slice(4).join(", ")
        },
        "+",
        u.tags.length - 4
      )), z && /* @__PURE__ */ e.h("div", { className: "text-[9px] text-[var(--color-text-muted)] truncate mt-0.5" }, z)),
      /* @__PURE__ */ e.h(
        "button",
        {
          onClick: (S) => {
            S.stopPropagation(), l();
          },
          className: "hidden group-hover:flex absolute top-1 right-1 items-center justify-center w-5 h-5 rounded bg-black/60 text-white/80 hover:text-[var(--color-danger)] hover:bg-black/80",
          title: "Delete presentation"
        },
        /* @__PURE__ */ e.h("svg", { className: "w-3 h-3", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" }, /* @__PURE__ */ e.h("path", { d: "M18 6L6 18M6 6l12 12" }))
      )
    );
  }
  function G({
    gallery: u,
    onOpen: i,
    cardMinWidth: l,
    narrow: d = !1,
    autoFocus: p = !0,
    inputWrapperClassName: f,
    inputClassName: k,
    resultsWrapperClassName: P,
    resultsWrapperStyle: A,
    gridGapClassName: g = "gap-3",
    emptyPaddingClassName: C = "px-4 py-10",
    showSectionLabel: R = !1
  }) {
    const { term: m, handleTermChange: T, results: v, searchLoading: b, visible: z, loading: S, deletePresentation: O } = u;
    return /* @__PURE__ */ e.h(e.React.Fragment, null, /* @__PURE__ */ e.h("div", { className: f }, /* @__PURE__ */ e.h(
      "input",
      {
        type: "text",
        value: m,
        onChange: T,
        placeholder: "Search title or content…",
        autoFocus: p && !d,
        className: k,
        style: d ? { fontSize: 16 } : void 0
      }
    )), /* @__PURE__ */ e.h("div", { className: P, style: A }, S ? /* @__PURE__ */ e.h("div", { className: `${C} text-center text-xs text-[var(--color-text-muted)]` }, "Loading…") : z.length === 0 && !b ? v !== null ? /* @__PURE__ */ e.h("div", { className: `${C} text-center text-xs text-[var(--color-text-muted)]` }, "No results for “", m.trim(), "”") : /* @__PURE__ */ e.h("div", { className: `${C} text-center text-xs text-[var(--color-text-muted)] italic` }, "No presentations yet. Use ", /* @__PURE__ */ e.h("code", { className: "bg-white/10 px-1 rounded" }, "/aw-presentation"), " to create one.") : /* @__PURE__ */ e.h(e.React.Fragment, null, R && !b && /* @__PURE__ */ e.h("div", { className: "text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mb-2 px-1" }, "Presentations · newest first"), b && /* @__PURE__ */ e.h("div", { className: "text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mb-2 px-1" }, "Searching…"), /* @__PURE__ */ e.h(
      "div",
      {
        className: `grid ${g}`,
        style: { gridTemplateColumns: `repeat(auto-fill, minmax(${l}px, 1fr))` }
      },
      z.map((E) => /* @__PURE__ */ e.h(
        j,
        {
          key: E.id,
          presentation: E,
          onClick: () => i(E.id, E.title),
          onDelete: () => O(E.id)
        }
      ))
    ))));
  }
  function ne() {
    const u = n(null), [i, l] = t(!1), d = H(), p = r((f, k) => {
      var P;
      (P = window.__awOpenAppWindow) == null || P.call(window, "presentations.viewer", f, k);
    }, []);
    return a(() => {
      const f = u.current;
      if (!f || typeof ResizeObserver > "u") return;
      const k = new ResizeObserver((P) => {
        for (const A of P) {
          const g = A.contentRect.width;
          g > 0 && l(g < ae);
        }
      });
      return k.observe(f), () => k.disconnect();
    }, []), /* @__PURE__ */ e.h("div", { ref: u, className: "flex flex-col h-full bg-[var(--color-bg-secondary)]" }, /* @__PURE__ */ e.h(
      G,
      {
        gallery: d,
        onOpen: p,
        cardMinWidth: 200,
        narrow: i,
        inputWrapperClassName: "p-3 border-b border-[var(--color-border)]",
        inputClassName: "w-full text-[12px] bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded px-2.5 py-2 text-[var(--color-text-primary)] outline-none focus:border-[var(--color-accent)]",
        resultsWrapperClassName: "flex-1 overflow-y-auto p-3"
      }
    ));
  }
  const K = /* @__PURE__ */ new Map(), ae = 640;
  function oe(u, i, { onClose: l, onTitleChange: d } = {}) {
    const [p, f] = t(null), [k, P] = t(!1), [A, g] = t(null), [C, R] = t(!1), [m, T] = t(!1), [v, b] = t(null), [z, S] = t(null), O = r(async () => {
      if (u)
        try {
          const w = await (await e.sdk.api.fetch(e.app.apiUrl(`/presentations/${u}`))).json();
          if ((w == null ? void 0 : w.success) === !1) return;
          f(w);
        } catch {
        }
    }, [u]);
    a(() => {
      O();
    }, [O]), a(() => {
      const N = (w) => {
        var W;
        const y = w.detail;
        !y || y.type !== "presentation_update" || (y.action === "delete" && y.id === u ? l == null || l() : (y.action === "update" || y.action === "create") && ((W = y.presentation) == null ? void 0 : W.id) === u && f(y.presentation));
      };
      return window.addEventListener("aw-presentation-update", N), () => window.removeEventListener("aw-presentation-update", N);
    }, [u, l]);
    const E = u ? e.app.absoluteApiUrl(`/presentations/${u}/html`) : null, M = r((N) => {
      const w = document.createElement("a");
      w.download = `${((p == null ? void 0 : p.title) || "presentation").replace(/[^a-zA-Z0-9_-]/g, "_")}.png`, w.href = N, w.click();
    }, [p == null ? void 0 : p.title]), _ = r(async () => {
      var N;
      b(null), T(!0);
      try {
        const w = (N = K.get(i)) == null ? void 0 : N.contentDocument;
        if (w && w.body) {
          const y = await Ot(w.documentElement, {
            backgroundColor: "#111318",
            pixelRatio: 2,
            width: w.documentElement.scrollWidth,
            height: w.documentElement.scrollHeight
          });
          M(y);
          return;
        }
        throw new Error("presentation content is not accessible from this window (cross-origin iframe)");
      } catch (w) {
        console.warn("Client-side export failed, falling back to server render:", w);
        try {
          const y = await e.sdk.api.fetch(e.app.apiUrl(`/presentations/${u}/export`), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({})
          }), W = await y.json().catch(() => null);
          if (!y.ok || !(W != null && W.data_url))
            throw new Error((W == null ? void 0 : W.detail) || `export failed (${y.status})`);
          M(W.data_url);
        } catch (y) {
          console.error("Export failed:", y), b(y.message || "Export failed");
        }
      } finally {
        T(!1);
      }
    }, [u, M, i]), L = r((N) => {
      var w;
      if (d) {
        d(N);
        return;
      }
      (w = window.__awOpenAppWindow) == null || w.call(window, "presentations.viewer", u, N);
    }, [d, u]), x = r(async (N) => {
      const w = (N || "").trim();
      if (!w || w === (p == null ? void 0 : p.title)) return !0;
      S(null);
      try {
        const y = await e.sdk.api.fetch(e.app.apiUrl(`/presentations/${u}`), {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: w })
        }), W = await y.json().catch(() => null);
        if (!y.ok || (W == null ? void 0 : W.success) === !1)
          throw new Error((W == null ? void 0 : W.error) || `rename failed (${y.status})`);
        return f((Z) => Z && { ...Z, title: w }), L(w), !0;
      } catch (y) {
        return console.error("Rename failed:", y), S(y.message || "Rename failed"), !1;
      }
    }, [p == null ? void 0 : p.title, u, L]), F = r(async (N) => {
      if (u) {
        P(!0), g(null);
        try {
          const y = await (await e.sdk.api.fetch(e.app.apiUrl(`/presentations/${u}/share`), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ expires_in: N })
          })).json();
          y.success && y.token && g(`${E}?token=${y.token}`);
        } catch (w) {
          console.error("Share failed:", w);
        } finally {
          P(!1);
        }
      }
    }, [u, E]), $ = r(() => {
      var N;
      A && ((N = navigator.clipboard) == null || N.writeText(A).then(() => {
        R(!0), setTimeout(() => R(!1), 2e3);
      }).catch(() => {
      }));
    }, [A]), Y = r(async () => {
      await e.sdk.api.fetch(e.app.apiUrl(`/presentations/${u}`), { method: "DELETE" }), l == null || l();
    }, [u, l]), Q = r(({ asTab: N = !1 } = {}) => {
      if (E) {
        if (N) {
          window.open(E, "_blank");
          return;
        }
        window.open(E, `presentation-${u}`, "popup=1,width=1000,height=700");
      }
    }, [E, u]);
    return {
      presentation: p,
      htmlUrl: E,
      shareLink: A,
      setShareLink: g,
      shareLoading: k,
      shareCopied: C,
      handleCreateShare: F,
      handleCopy: $,
      exportLoading: m,
      exportError: v,
      setExportError: b,
      handleExport: _,
      commitRename: x,
      renameError: z,
      setRenameError: S,
      handleDelete: Y,
      popOut: Q
    };
  }
  function de({ windowKey: u, instanceId: i, onClose: l, onTitleChange: d }) {
    const p = i, {
      presentation: f,
      htmlUrl: k,
      shareLink: P,
      setShareLink: A,
      shareLoading: g,
      shareCopied: C,
      handleCreateShare: R,
      handleCopy: m,
      exportLoading: T,
      exportError: v,
      setExportError: b,
      handleExport: z,
      commitRename: S,
      renameError: O,
      setRenameError: E,
      handleDelete: M,
      popOut: _
    } = oe(p, u, { onClose: l, onTitleChange: d }), [L, x] = t(!1), [F, $] = t(""), [Y, Q] = t(!1);
    a(() => {
      L || $((f == null ? void 0 : f.title) || "");
    }, [f == null ? void 0 : f.title, L]);
    const N = n(null), w = n(null), [y, W] = t(null), Z = r((D) => {
      var J;
      const q = (J = D.current) == null ? void 0 : J.getBoundingClientRect();
      q && W({ top: q.bottom + 6, right: window.innerWidth - q.right });
    }, []), ge = r(async () => {
      await S(F) && x(!1);
    }, [S, F]);
    return a(() => {
      if (!L && !Y && !v) return;
      const D = (J) => {
        var xe, ye, we, ve;
        (xe = N.current) != null && xe.contains(J.target) || (ye = w.current) != null && ye.contains(J.target) || (ve = (we = J.target).closest) != null && ve.call(we, "[data-pres-popover]") || (x(!1), Q(!1), b(null), E(null));
      }, q = (J) => {
        J.key === "Escape" && (x(!1), Q(!1), b(null), E(null));
      };
      return document.addEventListener("mousedown", D), document.addEventListener("keydown", q), () => {
        document.removeEventListener("mousedown", D), document.removeEventListener("keydown", q);
      };
    }, [L, Y, v, b, E]), /* @__PURE__ */ e.h(e.React.Fragment, null, /* @__PURE__ */ e.h(
      "button",
      {
        ref: N,
        onClick: () => {
          Q(!1), x((D) => D ? !1 : ($((f == null ? void 0 : f.title) || ""), E(null), Z(N), !0));
        },
        className: "p-1 rounded hover:bg-white/10 text-[var(--color-text-muted)]",
        title: "Rename presentation"
      },
      /* @__PURE__ */ e.h("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" }, /* @__PURE__ */ e.h("path", { d: "M12 20h9" }), /* @__PURE__ */ e.h("path", { d: "M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4z" }))
    ), /* @__PURE__ */ e.h(
      "button",
      {
        ref: w,
        onClick: () => {
          x(!1), A(null), Q((D) => D ? !1 : (Z(w), !0));
        },
        className: "p-1 rounded hover:bg-white/10 text-[var(--color-text-muted)]",
        title: "Share presentation"
      },
      /* @__PURE__ */ e.h("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" }, /* @__PURE__ */ e.h("circle", { cx: "18", cy: "5", r: "3" }), /* @__PURE__ */ e.h("circle", { cx: "6", cy: "12", r: "3" }), /* @__PURE__ */ e.h("circle", { cx: "18", cy: "19", r: "3" }), /* @__PURE__ */ e.h("path", { d: "M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" }))
    ), /* @__PURE__ */ e.h(
      "button",
      {
        onClick: () => _(),
        className: "p-1 rounded hover:bg-white/10 text-[var(--color-text-muted)]",
        title: "Pop out to new window"
      },
      /* @__PURE__ */ e.h("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" }, /* @__PURE__ */ e.h("path", { d: "M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" }), /* @__PURE__ */ e.h("polyline", { points: "15 3 21 3 21 9" }), /* @__PURE__ */ e.h("line", { x1: "10", y1: "14", x2: "21", y2: "3" }))
    ), /* @__PURE__ */ e.h(
      "button",
      {
        onClick: z,
        disabled: T,
        className: `p-1 rounded ${T ? "opacity-50 cursor-wait" : "hover:bg-white/10 cursor-pointer"} ${v ? "text-[var(--color-danger)]" : "text-[var(--color-text-muted)]"}`,
        title: v ? `Export failed: ${v}` : "Export as PNG"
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
    ), L && y && e.ReactDOM.createPortal(
      /* @__PURE__ */ e.h(
        "div",
        {
          "data-pres-popover": !0,
          className: "fixed bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg shadow-2xl p-3",
          style: { top: y.top, right: y.right, minWidth: 260, zIndex: 1e3 }
        },
        /* @__PURE__ */ e.h("div", { className: "text-[11px] font-medium text-[var(--color-text-primary)] mb-2" }, "Rename presentation"),
        /* @__PURE__ */ e.h(
          "input",
          {
            autoFocus: !0,
            value: F,
            onChange: (D) => $(D.target.value),
            onKeyDown: (D) => {
              D.key === "Enter" && ge(), D.key === "Escape" && (x(!1), $((f == null ? void 0 : f.title) || ""), E(null));
            },
            className: "w-full text-[11px] bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded px-2 py-1 text-[var(--color-text-primary)] outline-none focus:border-[var(--color-accent)]"
          }
        ),
        O && /* @__PURE__ */ e.h("div", { className: "text-[10px] text-[var(--color-danger)] mt-1.5" }, O),
        /* @__PURE__ */ e.h("div", { className: "flex justify-end mt-2" }, /* @__PURE__ */ e.h(
          "button",
          {
            onClick: ge,
            disabled: !F.trim(),
            className: "text-[11px] px-2 py-1 rounded bg-[var(--color-accent)]/20 text-[var(--color-accent)] hover:bg-[var(--color-accent)]/30 transition-colors disabled:opacity-40"
          },
          "Rename"
        ))
      ),
      document.body
    ), Y && y && e.ReactDOM.createPortal(
      /* @__PURE__ */ e.h(
        "div",
        {
          "data-pres-popover": !0,
          className: "fixed bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg shadow-2xl p-3",
          style: { top: y.top, right: y.right, minWidth: 260, zIndex: 1e3 }
        },
        /* @__PURE__ */ e.h("div", { className: "text-[11px] font-medium text-[var(--color-text-primary)] mb-2" }, "Share presentation"),
        g ? /* @__PURE__ */ e.h("div", { className: "text-[11px] text-[var(--color-text-muted)] py-2 text-center" }, "Generating link…") : P ? /* @__PURE__ */ e.h("div", { className: "flex flex-col gap-2" }, /* @__PURE__ */ e.h("div", { className: "text-[10px] text-[var(--color-text-muted)]" }, "Link generated:"), /* @__PURE__ */ e.h("div", { className: "flex items-center gap-2 bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded px-2 py-1.5" }, /* @__PURE__ */ e.h("span", { className: "text-[10px] font-mono text-[var(--color-text-primary)] truncate flex-1", title: P }, P), /* @__PURE__ */ e.h("button", { onClick: m, className: "shrink-0 text-[10px] px-2 py-0.5 rounded bg-[var(--color-accent)]/20 text-[var(--color-accent)] hover:bg-[var(--color-accent)]/30 transition-colors" }, C ? "✓ Copied" : "Copy")), /* @__PURE__ */ e.h("button", { onClick: () => A(null), className: "text-[10px] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] text-left" }, "← Generate new link")) : /* @__PURE__ */ e.h("div", { className: "flex flex-col gap-1.5" }, /* @__PURE__ */ e.h("div", { className: "text-[10px] text-[var(--color-text-muted)] mb-1" }, "Link expires after:"), [{ label: "1 hour", value: 3600 }, { label: "1 day", value: 86400 }, { label: "Never expires", value: null }].map(({ label: D, value: q }) => /* @__PURE__ */ e.h(
          "button",
          {
            key: D,
            onClick: () => R(q),
            className: "text-left text-[11px] px-3 py-1.5 rounded bg-[var(--color-bg-primary)] border border-[var(--color-border)] text-[var(--color-text-primary)] hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-colors"
          },
          D
        )))
      ),
      document.body
    ), v && y && e.ReactDOM.createPortal(
      // The `title` attribute never surfaces on touch devices (iOS Safari
      // shows no hover tooltip on tap), so a red icon with no visible
      // reason reads as "broken, does nothing" — this makes it tappable.
      /* @__PURE__ */ e.h(
        "div",
        {
          "data-pres-popover": !0,
          className: "fixed bg-[var(--color-bg-secondary)] border border-[var(--color-danger)]/40 rounded-lg shadow-2xl p-3",
          style: { top: y.top, right: y.right, minWidth: 220, maxWidth: 280, zIndex: 1e3 }
        },
        /* @__PURE__ */ e.h("div", { className: "text-[11px] font-medium text-[var(--color-danger)] mb-1" }, "Export failed"),
        /* @__PURE__ */ e.h("div", { className: "text-[10px] text-[var(--color-text-muted)] mb-2" }, v),
        /* @__PURE__ */ e.h(
          "button",
          {
            onClick: () => b(null),
            className: "text-[10px] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
          },
          "Dismiss"
        )
      ),
      document.body
    ));
  }
  function ie({ actions: u, onDismiss: i }) {
    const {
      presentation: l,
      shareLink: d,
      setShareLink: p,
      shareLoading: f,
      shareCopied: k,
      handleCreateShare: P,
      handleCopy: A,
      exportLoading: g,
      exportError: C,
      setExportError: R,
      handleExport: m,
      commitRename: T,
      renameError: v,
      setRenameError: b,
      handleDelete: z,
      popOut: S
    } = u, [O, E] = t("menu"), [M, _] = t((l == null ? void 0 : l.title) || ""), L = r(async () => {
      await T(M) && i();
    }, [T, M, i]), x = {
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
    }, F = {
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
        onClick: i,
        style: { position: "absolute", inset: 0, zIndex: 19, background: "rgba(0,0,0,0.45)" }
      }
    ), /* @__PURE__ */ e.h("div", { style: F, role: "menu" }, O === "menu" && /* @__PURE__ */ e.h(e.React.Fragment, null, /* @__PURE__ */ e.h("button", { style: x, onClick: () => {
      p(null), E("share");
    } }, "Share"), /* @__PURE__ */ e.h(
      "button",
      {
        style: { ...x, opacity: g ? 0.5 : 1 },
        disabled: g,
        onClick: m
      },
      g ? "Exporting…" : "Export as PNG"
    ), /* @__PURE__ */ e.h("button", { style: x, onClick: () => {
      _((l == null ? void 0 : l.title) || ""), b(null), E("rename");
    } }, "Rename"), /* @__PURE__ */ e.h("button", { style: x, onClick: () => {
      S({ asTab: !0 }), i();
    } }, "Open in new tab"), /* @__PURE__ */ e.h(
      "button",
      {
        style: { ...x, color: "var(--color-danger)" },
        onClick: () => {
          z(), i();
        }
      },
      "Delete"
    ), C && /* @__PURE__ */ e.h("div", { style: { padding: "8px 16px", fontSize: 12, color: "var(--color-danger)" } }, "Export failed: ", C, /* @__PURE__ */ e.h(
      "button",
      {
        onClick: () => R(null),
        style: { ...x, minHeight: 36, padding: 0, marginTop: 4, fontSize: 12, color: "var(--color-text-muted)" }
      },
      "Dismiss"
    ))), O === "share" && /* @__PURE__ */ e.h("div", { style: { padding: "8px 16px 4px" } }, /* @__PURE__ */ e.h("div", { style: { fontSize: 12, color: "var(--color-text-muted)", marginBottom: 8 } }, d ? "Link generated:" : "Link expires after:"), f ? /* @__PURE__ */ e.h("div", { style: { fontSize: 13, color: "var(--color-text-muted)", padding: "12px 0" } }, "Generating link…") : d ? /* @__PURE__ */ e.h(e.React.Fragment, null, /* @__PURE__ */ e.h("div", { style: {
      fontSize: 11,
      fontFamily: "monospace",
      wordBreak: "break-all",
      background: "var(--color-bg-primary)",
      border: "1px solid var(--color-border)",
      borderRadius: 6,
      padding: 8,
      color: "var(--color-text-primary)"
    } }, d), /* @__PURE__ */ e.h("button", { style: { ...x, padding: 0, color: "var(--color-accent)" }, onClick: A }, k ? "✓ Copied" : "Copy link")) : [{ label: "1 hour", value: 3600 }, { label: "1 day", value: 86400 }, { label: "Never expires", value: null }].map(({ label: $, value: Y }) => /* @__PURE__ */ e.h("button", { key: $, style: { ...x, padding: 0 }, onClick: () => P(Y) }, $)), /* @__PURE__ */ e.h("button", { style: { ...x, padding: 0, color: "var(--color-text-muted)" }, onClick: () => E("menu") }, "← Back")), O === "rename" && /* @__PURE__ */ e.h("div", { style: { padding: "8px 16px 4px" } }, /* @__PURE__ */ e.h("div", { style: { fontSize: 12, color: "var(--color-text-muted)", marginBottom: 8 } }, "Rename presentation"), /* @__PURE__ */ e.h(
      "input",
      {
        autoFocus: !0,
        value: M,
        onChange: ($) => _($.target.value),
        onKeyDown: ($) => {
          $.key === "Enter" && L();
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
    ), v && /* @__PURE__ */ e.h("div", { style: { fontSize: 12, color: "var(--color-danger)", margin: "4px 0" } }, v), /* @__PURE__ */ e.h("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ e.h("button", { style: { ...x, color: "var(--color-text-muted)" }, onClick: () => {
      b(null), E("menu");
    } }, "Cancel"), /* @__PURE__ */ e.h(
      "button",
      {
        style: { ...x, color: "var(--color-accent)", justifyContent: "flex-end" },
        disabled: !M.trim(),
        onClick: L
      },
      "Rename"
    )))));
  }
  function re({ windowKey: u, instanceId: i, onClose: l, onTitleChange: d }) {
    const p = i, f = n(null), k = n(null), [P, A] = t(!1), [g, C] = t(!1), R = oe(p, u, { onClose: l, onTitleChange: d }), { htmlUrl: m } = R;
    return a(() => {
      const T = k.current;
      if (!T || typeof ResizeObserver > "u") return;
      const v = new ResizeObserver((b) => {
        for (const z of b) {
          const S = z.contentRect.width;
          S > 0 && A(S < ae);
        }
      });
      return v.observe(T), () => v.disconnect();
    }, []), a(() => {
      P || C(!1);
    }, [P]), a(() => (K.set(u, f.current), () => K.delete(u)), [u]), /* @__PURE__ */ e.h("div", { ref: k, className: "flex flex-col bg-[var(--color-bg-secondary)] h-full" }, /* @__PURE__ */ e.h("div", { className: "flex-1 relative" }, m && // allow-scripts + allow-popups + allow-popups-to-escape-sandbox,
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
    /* @__PURE__ */ e.h("iframe", { ref: f, src: m, sandbox: "allow-scripts allow-popups allow-popups-to-escape-sandbox", className: "absolute inset-0 w-full h-full bg-white border-0", title: "Presentation" }), P && !g && /* @__PURE__ */ e.h(
      "button",
      {
        onClick: () => C(!0),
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
    ), P && g && /* @__PURE__ */ e.h(ie, { actions: R, onDismiss: () => C(!1) })));
  }
  e.registerSlot("core.nav", B), e.registerWindow("presentations.gallery", ne), e.registerWindow("presentations.viewer", re), (ce = e.registerWindowActions) == null || ce.call(e, "presentations.viewer", de);
}
export {
  Wt as default,
  Wt as register
};
