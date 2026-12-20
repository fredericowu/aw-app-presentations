function Ue(e, t) {
  if (e.match(/^[a-z]+:\/\//i))
    return e;
  if (e.match(/^\/\//))
    return window.location.protocol + e;
  if (e.match(/^[a-z]+:/i))
    return e;
  const n = document.implementation.createHTMLDocument(), r = n.createElement("base"), a = n.createElement("a");
  return n.head.appendChild(r), n.body.appendChild(a), t && (r.href = t), a.href = e, a.href;
}
const ze = /* @__PURE__ */ (() => {
  let e = 0;
  const t = () => (
    // eslint-disable-next-line no-bitwise
    `0000${(Math.random() * 36 ** 4 << 0).toString(36)}`.slice(-4)
  );
  return () => (e += 1, `u${t()}${e}`);
})();
function G(e) {
  const t = [];
  for (let n = 0, r = e.length; n < r; n++)
    t.push(e[n]);
  return t;
}
let Y = null;
function ke(e = {}) {
  return Y || (e.includeStyleProperties ? (Y = e.includeStyleProperties, Y) : (Y = G(window.getComputedStyle(document.documentElement)), Y));
}
function Z(e, t) {
  const r = (e.ownerDocument.defaultView || window).getComputedStyle(e).getPropertyValue(t);
  return r ? parseFloat(r.replace("px", "")) : 0;
}
function He(e) {
  const t = Z(e, "border-left-width"), n = Z(e, "border-right-width");
  return e.clientWidth + t + n;
}
function Me(e) {
  const t = Z(e, "border-top-width"), n = Z(e, "border-bottom-width");
  return e.clientHeight + t + n;
}
function Re(e, t = {}) {
  const n = t.width || He(e), r = t.height || Me(e);
  return { width: n, height: r };
}
function Ie() {
  let e, t;
  try {
    t = process;
  } catch {
  }
  const n = t && t.env ? t.env.devicePixelRatio : null;
  return n && (e = parseInt(n, 10), Number.isNaN(e) && (e = 1)), e || window.devicePixelRatio || 1;
}
const M = 16384;
function Ve(e) {
  (e.width > M || e.height > M) && (e.width > M && e.height > M ? e.width > e.height ? (e.height *= M / e.width, e.width = M) : (e.width *= M / e.height, e.height = M) : e.width > M ? (e.height *= M / e.width, e.width = M) : (e.width *= M / e.height, e.height = M));
}
function ee(e) {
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
async function je(e, t, n) {
  const r = "http://www.w3.org/2000/svg", a = document.createElementNS(r, "svg"), o = document.createElementNS(r, "foreignObject");
  return a.setAttribute("width", `${t}`), a.setAttribute("height", `${n}`), a.setAttribute("viewBox", `0 0 ${t} ${n}`), o.setAttribute("width", "100%"), o.setAttribute("height", "100%"), o.setAttribute("x", "0"), o.setAttribute("y", "0"), o.setAttribute("externalResourcesRequired", "true"), a.appendChild(o), o.appendChild(e), Be(a);
}
const H = (e, t) => {
  if (e instanceof t)
    return !0;
  const n = Object.getPrototypeOf(e);
  return n === null ? !1 : n.constructor.name === t.name || H(n, t);
};
function Ge(e) {
  const t = e.getPropertyValue("content");
  return `${e.cssText} content: '${t.replace(/'|"/g, "")}';`;
}
function qe(e, t) {
  return ke(t).map((n) => {
    const r = e.getPropertyValue(n), a = e.getPropertyPriority(n);
    return `${n}: ${r}${a ? " !important" : ""};`;
  }).join(" ");
}
function Je(e, t, n, r) {
  const a = `.${e}:${t}`, o = n.cssText ? Ge(n) : qe(n, r);
  return document.createTextNode(`${a}{${o}}`);
}
function xe(e, t, n, r) {
  const a = window.getComputedStyle(e, n), o = a.getPropertyValue("content");
  if (o === "" || o === "none")
    return;
  const i = ze();
  try {
    t.className = `${t.className} ${i}`;
  } catch {
    return;
  }
  const c = document.createElement("style");
  c.appendChild(Je(i, n, a, r)), t.appendChild(c);
}
function Xe(e, t, n) {
  xe(e, t, ":before", n), xe(e, t, ":after", n);
}
const ye = "application/font-woff", we = "image/jpeg", Ke = {
  woff: ye,
  woff2: ye,
  ttf: "application/font-truetype",
  eot: "application/vnd.ms-fontobject",
  png: "image/png",
  jpg: we,
  jpeg: we,
  gif: "image/gif",
  tiff: "image/tiff",
  svg: "image/svg+xml",
  webp: "image/webp"
};
function Ye(e) {
  const t = /\.([^./]*?)$/g.exec(e);
  return t ? t[1] : "";
}
function ie(e) {
  const t = Ye(e).toLowerCase();
  return Ke[t] || "";
}
function Qe(e) {
  return e.split(/,/)[1];
}
function oe(e) {
  return e.search(/^(data:)/) !== -1;
}
function Ze(e, t) {
  return `data:${t};base64,${e}`;
}
async function Ce(e, t, n) {
  const r = await fetch(e, t);
  if (r.status === 404)
    throw new Error(`Resource "${r.url}" not found`);
  const a = await r.blob();
  return new Promise((o, i) => {
    const c = new FileReader();
    c.onerror = i, c.onloadend = () => {
      try {
        o(n({ res: r, result: c.result }));
      } catch (p) {
        i(p);
      }
    }, c.readAsDataURL(a);
  });
}
const ae = {};
function et(e, t, n) {
  let r = e.replace(/\?.*/, "");
  return n && (r = e), /ttf|otf|eot|woff2?/i.test(r) && (r = r.replace(/.*\//, "")), t ? `[${t}]${r}` : r;
}
async function le(e, t, n) {
  const r = et(e, t, n.includeQueryParams);
  if (ae[r] != null)
    return ae[r];
  n.cacheBust && (e += (/\?/.test(e) ? "&" : "?") + (/* @__PURE__ */ new Date()).getTime());
  let a;
  try {
    const o = await Ce(e, n.fetchRequestInit, ({ res: i, result: c }) => (t || (t = i.headers.get("Content-Type") || ""), Qe(c)));
    a = Ze(o, t);
  } catch (o) {
    a = n.imagePlaceholder || "";
    let i = `Failed to fetch resource: ${e}`;
    o && (i = typeof o == "string" ? o : o.message), i && console.warn(i);
  }
  return ae[r] = a, a;
}
async function tt(e) {
  const t = e.toDataURL();
  return t === "data:," ? e.cloneNode(!1) : ee(t);
}
async function rt(e, t) {
  if (e.currentSrc) {
    const o = document.createElement("canvas"), i = o.getContext("2d");
    o.width = e.clientWidth, o.height = e.clientHeight, i == null || i.drawImage(e, 0, 0, o.width, o.height);
    const c = o.toDataURL();
    return ee(c);
  }
  const n = e.poster, r = ie(n), a = await le(n, r, t);
  return ee(a);
}
async function nt(e, t) {
  var n;
  try {
    if (!((n = e == null ? void 0 : e.contentDocument) === null || n === void 0) && n.body)
      return await te(e.contentDocument.body, t, !0);
  } catch {
  }
  return e.cloneNode(!1);
}
async function at(e, t) {
  return H(e, HTMLCanvasElement) ? tt(e) : H(e, HTMLVideoElement) ? rt(e, t) : H(e, HTMLIFrameElement) ? nt(e, t) : e.cloneNode(Le(e));
}
const ot = (e) => e.tagName != null && e.tagName.toUpperCase() === "SLOT", Le = (e) => e.tagName != null && e.tagName.toUpperCase() === "SVG";
async function it(e, t, n) {
  var r, a;
  if (Le(t))
    return t;
  let o = [];
  return ot(e) && e.assignedNodes ? o = G(e.assignedNodes()) : H(e, HTMLIFrameElement) && (!((r = e.contentDocument) === null || r === void 0) && r.body) ? o = G(e.contentDocument.body.childNodes) : o = G(((a = e.shadowRoot) !== null && a !== void 0 ? a : e).childNodes), o.length === 0 || H(e, HTMLVideoElement) || await o.reduce((i, c) => i.then(() => te(c, n)).then((p) => {
    p && t.appendChild(p);
  }), Promise.resolve()), t;
}
function lt(e, t, n) {
  const r = t.style;
  if (!r)
    return;
  const a = window.getComputedStyle(e);
  a.cssText ? (r.cssText = a.cssText, r.transformOrigin = a.transformOrigin) : ke(n).forEach((o) => {
    let i = a.getPropertyValue(o);
    o === "font-size" && i.endsWith("px") && (i = `${Math.floor(parseFloat(i.substring(0, i.length - 2))) - 0.1}px`), H(e, HTMLIFrameElement) && o === "display" && i === "inline" && (i = "block"), o === "d" && t.getAttribute("d") && (i = `path(${t.getAttribute("d")})`), r.setProperty(o, i, a.getPropertyPriority(o));
  });
}
function ct(e, t) {
  H(e, HTMLTextAreaElement) && (t.innerHTML = e.value), H(e, HTMLInputElement) && t.setAttribute("value", e.value);
}
function st(e, t) {
  if (H(e, HTMLSelectElement)) {
    const n = t, r = Array.from(n.children).find((a) => e.value === a.getAttribute("value"));
    r && r.setAttribute("selected", "");
  }
}
function ut(e, t, n) {
  return H(t, Element) && (lt(e, t, n), Xe(e, t, n), ct(e, t), st(e, t)), t;
}
async function dt(e, t) {
  const n = e.querySelectorAll ? e.querySelectorAll("use") : [];
  if (n.length === 0)
    return e;
  const r = {};
  for (let o = 0; o < n.length; o++) {
    const c = n[o].getAttribute("xlink:href");
    if (c) {
      const p = e.querySelector(c), D = document.querySelector(c);
      !p && D && !r[c] && (r[c] = await te(D, t, !0));
    }
  }
  const a = Object.values(r);
  if (a.length) {
    const o = "http://www.w3.org/1999/xhtml", i = document.createElementNS(o, "svg");
    i.setAttribute("xmlns", o), i.style.position = "absolute", i.style.width = "0", i.style.height = "0", i.style.overflow = "hidden", i.style.display = "none";
    const c = document.createElementNS(o, "defs");
    i.appendChild(c);
    for (let p = 0; p < a.length; p++)
      c.appendChild(a[p]);
    e.appendChild(i);
  }
  return e;
}
async function te(e, t, n) {
  return !n && t.filter && !t.filter(e) ? null : Promise.resolve(e).then((r) => at(r, t)).then((r) => it(e, r, t)).then((r) => ut(e, r, t)).then((r) => dt(r, t));
}
const Pe = /url\((['"]?)([^'"]+?)\1\)/g, ft = /url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g, pt = /src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;
function mt(e) {
  const t = e.replace(/([.*+?^${}()|\[\]\/\\])/g, "\\$1");
  return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`, "g");
}
function ht(e) {
  const t = [];
  return e.replace(Pe, (n, r, a) => (t.push(a), n)), t.filter((n) => !oe(n));
}
async function gt(e, t, n, r, a) {
  try {
    const o = n ? Ue(t, n) : t, i = ie(t);
    let c;
    return a || (c = await le(o, i, r)), e.replace(mt(t), `$1${c}$3`);
  } catch {
  }
  return e;
}
function xt(e, { preferredFontFormat: t }) {
  return t ? e.replace(pt, (n) => {
    for (; ; ) {
      const [r, , a] = ft.exec(n) || [];
      if (!a)
        return "";
      if (a === t)
        return `src: ${r};`;
    }
  }) : e;
}
function Te(e) {
  return e.search(Pe) !== -1;
}
async function $e(e, t, n) {
  if (!Te(e))
    return e;
  const r = xt(e, n);
  return ht(r).reduce((o, i) => o.then((c) => gt(c, i, t, n)), Promise.resolve(r));
}
async function Q(e, t, n) {
  var r;
  const a = (r = t.style) === null || r === void 0 ? void 0 : r.getPropertyValue(e);
  if (a) {
    const o = await $e(a, null, n);
    return t.style.setProperty(e, o, t.style.getPropertyPriority(e)), !0;
  }
  return !1;
}
async function yt(e, t) {
  await Q("background", e, t) || await Q("background-image", e, t), await Q("mask", e, t) || await Q("-webkit-mask", e, t) || await Q("mask-image", e, t) || await Q("-webkit-mask-image", e, t);
}
async function wt(e, t) {
  const n = H(e, HTMLImageElement);
  if (!(n && !oe(e.src)) && !(H(e, SVGImageElement) && !oe(e.href.baseVal)))
    return;
  const r = n ? e.src : e.href.baseVal, a = await le(r, ie(r), t);
  await new Promise((o, i) => {
    e.onload = o, e.onerror = t.onImageErrorHandler ? (...p) => {
      try {
        o(t.onImageErrorHandler(...p));
      } catch (D) {
        i(D);
      }
    } : i;
    const c = e;
    c.decode && (c.decode = o), c.loading === "lazy" && (c.loading = "eager"), n ? (e.srcset = "", e.src = a) : e.href.baseVal = a;
  });
}
async function bt(e, t) {
  const r = G(e.childNodes).map((a) => Oe(a, t));
  await Promise.all(r).then(() => e);
}
async function Oe(e, t) {
  H(e, Element) && (await yt(e, t), await wt(e, t), await bt(e, t));
}
function vt(e, t) {
  const { style: n } = e;
  t.backgroundColor && (n.backgroundColor = t.backgroundColor), t.width && (n.width = `${t.width}px`), t.height && (n.height = `${t.height}px`);
  const r = t.style;
  return r != null && Object.keys(r).forEach((a) => {
    n[a] = r[a];
  }), e;
}
const be = {};
async function ve(e) {
  let t = be[e];
  if (t != null)
    return t;
  const r = await (await fetch(e)).text();
  return t = { url: e, cssText: r }, be[e] = t, t;
}
async function Ee(e, t) {
  let n = e.cssText;
  const r = /url\(["']?([^"')]+)["']?\)/g, o = (n.match(/url\([^)]+\)/g) || []).map(async (i) => {
    let c = i.replace(r, "$1");
    return c.startsWith("https://") || (c = new URL(c, e.url).href), Ce(c, t.fetchRequestInit, ({ result: p }) => (n = n.replace(i, `url(${p})`), [i, p]));
  });
  return Promise.all(o).then(() => n);
}
function Se(e) {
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
  const o = /@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi, i = "((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})", c = new RegExp(i, "gi");
  for (; ; ) {
    let p = o.exec(r);
    if (p === null) {
      if (p = c.exec(r), p === null)
        break;
      o.lastIndex = c.lastIndex;
    } else
      c.lastIndex = o.lastIndex;
    t.push(p[0]);
  }
  return t;
}
async function Et(e, t) {
  const n = [], r = [];
  return e.forEach((a) => {
    if ("cssRules" in a)
      try {
        G(a.cssRules || []).forEach((o, i) => {
          if (o.type === CSSRule.IMPORT_RULE) {
            let c = i + 1;
            const p = o.href, D = ve(p).then((V) => Ee(V, t)).then((V) => Se(V).forEach((J) => {
              try {
                a.insertRule(J, J.startsWith("@import") ? c += 1 : a.cssRules.length);
              } catch (re) {
                console.error("Error inserting rule from remote css", {
                  rule: J,
                  error: re
                });
              }
            })).catch((V) => {
              console.error("Error loading remote css", V.toString());
            });
            r.push(D);
          }
        });
      } catch (o) {
        const i = e.find((c) => c.href == null) || document.styleSheets[0];
        a.href != null && r.push(ve(a.href).then((c) => Ee(c, t)).then((c) => Se(c).forEach((p) => {
          i.insertRule(p, i.cssRules.length);
        })).catch((c) => {
          console.error("Error loading remote stylesheet", c);
        })), console.error("Error inlining remote css file", o);
      }
  }), Promise.all(r).then(() => (e.forEach((a) => {
    if ("cssRules" in a)
      try {
        G(a.cssRules || []).forEach((o) => {
          n.push(o);
        });
      } catch (o) {
        console.error(`Error while reading CSS rules from ${a.href}`, o);
      }
  }), n));
}
function St(e) {
  return e.filter((t) => t.type === CSSRule.FONT_FACE_RULE).filter((t) => Te(t.style.getPropertyValue("src")));
}
async function kt(e, t) {
  if (e.ownerDocument == null)
    throw new Error("Provided element is not within a Document");
  const n = G(e.ownerDocument.styleSheets), r = await Et(n, t);
  return St(r);
}
function Ae(e) {
  return e.trim().replace(/["']/g, "");
}
function Rt(e) {
  const t = /* @__PURE__ */ new Set();
  function n(r) {
    (r.style.fontFamily || getComputedStyle(r).fontFamily).split(",").forEach((o) => {
      t.add(Ae(o));
    }), Array.from(r.children).forEach((o) => {
      o instanceof HTMLElement && n(o);
    });
  }
  return n(e), t;
}
async function Ct(e, t) {
  const n = await kt(e, t), r = Rt(e);
  return (await Promise.all(n.filter((o) => r.has(Ae(o.style.fontFamily))).map((o) => {
    const i = o.parentStyleSheet ? o.parentStyleSheet.href : null;
    return $e(o.cssText, i, t);
  }))).join(`
`);
}
async function Lt(e, t) {
  const n = t.fontEmbedCSS != null ? t.fontEmbedCSS : t.skipFonts ? null : await Ct(e, t);
  if (n) {
    const r = document.createElement("style"), a = document.createTextNode(n);
    r.appendChild(a), e.firstChild ? e.insertBefore(r, e.firstChild) : e.appendChild(r);
  }
}
async function Pt(e, t = {}) {
  const { width: n, height: r } = Re(e, t), a = await te(e, t, !0);
  return await Lt(a, t), await Oe(a, t), vt(a, t), await je(a, n, r);
}
async function Tt(e, t = {}) {
  const { width: n, height: r } = Re(e, t), a = await Pt(e, t), o = await ee(a), i = document.createElement("canvas"), c = i.getContext("2d"), p = t.pixelRatio || Ie(), D = t.canvasWidth || n, V = t.canvasHeight || r;
  return i.width = D * p, i.height = V * p, t.skipAutoScale || Ve(i), i.style.width = `${D}`, i.style.height = `${V}`, t.backgroundColor && (c.fillStyle = t.backgroundColor, c.fillRect(0, 0, i.width, i.height)), c.drawImage(o, 0, 0, i.width, i.height), i;
}
async function $t(e, t = {}) {
  return (await Tt(e, t)).toDataURL();
}
function Ot(e) {
  var de;
  const { useState: t, useRef: n, useCallback: r, useEffect: a } = e.React, o = 1280, i = 832, c = "aw-presentations-list-v1";
  let p = null;
  function D() {
    if (p) return p;
    try {
      const l = window.sessionStorage.getItem(c), h = l ? JSON.parse(l) : null;
      if (Array.isArray(h))
        return p = h, h;
    } catch {
    }
    return null;
  }
  function V(l) {
    p = l;
    try {
      window.sessionStorage.setItem(c, JSON.stringify(l));
    } catch {
    }
  }
  function J(l) {
    const h = l === void 0, [x, b] = t(() => h ? D() || [] : []), [v, m] = t(() => h && !D()), [T, k] = t(""), [$, u] = t(null), [E, S] = t(!1), s = n(""), w = n(null), y = n(0);
    a(() => {
      h && (async () => {
        try {
          const L = await (await e.sdk.api.fetch(e.app.apiUrl("/presentations"))).json();
          Array.isArray(L) ? (V(L), b(L)) : D() || b([]);
        } catch {
          D() || b([]);
        } finally {
          m(!1);
        }
      })();
    }, [h]);
    const R = r((_) => {
      clearTimeout(w.current);
      const L = _.trim();
      if (!L) {
        u(null), S(!1);
        return;
      }
      S(!0), w.current = setTimeout(async () => {
        const d = ++y.current;
        try {
          const P = await (await e.sdk.api.fetch(e.app.apiUrl("/presentations?q=" + encodeURIComponent(L)))).json();
          d === y.current && (u(Array.isArray(P) ? P : []), S(!1));
        } catch {
          d === y.current && (u([]), S(!1));
        }
      }, 200);
    }, []);
    a(() => () => clearTimeout(w.current), []);
    const W = r((_) => {
      const L = _.target.value;
      s.current = L, k(L), R(L);
    }, [R]);
    a(() => {
      const _ = (L) => {
        const d = L.detail;
        !d || d.type !== "presentation_update" || (h && (d.action === "create" ? b((A) => [...A.filter((P) => P.id !== d.presentation.id), d.presentation]) : d.action === "update" ? b((A) => A.map((P) => P.id === d.presentation.id ? d.presentation : P)) : d.action === "delete" && b((A) => A.filter((P) => P.id !== d.id))), d.action === "create" || d.action === "update" ? s.current.trim() && R(s.current) : d.action === "delete" && u((A) => A && A.filter((P) => P.id !== d.id)));
      };
      return window.addEventListener("aw-presentation-update", _), () => window.removeEventListener("aw-presentation-update", _);
    }, [h, R]);
    const z = [...h ? x : l].sort((_, L) => (L.created_at || 0) - (_.created_at || 0)), C = $ ?? z, I = r(async (_) => {
      await e.sdk.api.fetch(e.app.apiUrl(`/presentations/${_}`), { method: "DELETE" });
    }, []);
    return { loading: v, term: T, handleTermChange: W, results: $, searchLoading: E, visible: C, count: z.length, deletePresentation: I };
  }
  function re() {
    const [l, h] = t([]), x = r((u, E) => {
      var S;
      (S = window.__awOpenAppWindow) == null || S.call(window, "presentations.viewer", u, E);
    }, []);
    a(() => (window.__awOpenPresentation = (u) => {
      const E = l.find((S) => S.id === u);
      x(u, E == null ? void 0 : E.title);
    }, () => {
      delete window.__awOpenPresentation;
    }), [l, x]), a(() => {
      var S;
      const u = (S = e.sdk.ws) == null ? void 0 : S.createSharedSocket;
      if (!u) {
        console.warn("[presentations] host.sdk.ws.createSharedSocket is unavailable (SPA too old for aw-ws/1 §9.1) — live updates disabled.");
        return;
      }
      return u({
        url: () => e.app.wsUrl("/ws"),
        initType: "presentation_init",
        onFrame: (s) => {
          if (s.type === "presentation_init") {
            h(s.presentations || []);
            return;
          }
          if (s.type === "presentation_update") {
            try {
              window.dispatchEvent(new CustomEvent("aw-presentation-update", { detail: s }));
            } catch {
            }
            s.action === "create" ? (h((w) => [...w.filter((y) => y.id !== s.presentation.id), s.presentation]), s.presentation.visible !== !1 && !s.silent && x(s.presentation.id, s.presentation.title)) : s.action === "update" ? h((w) => w.map((y) => y.id === s.presentation.id ? s.presentation : y)) : s.action === "delete" && h((w) => w.filter((y) => y.id !== s.id));
          }
        },
        onStatus: ({ state: s }) => {
          if (s === "fatal")
            try {
              window.dispatchEvent(new Event("aw-auth-failed"));
            } catch {
            }
        }
      }).retain();
    }, [x]);
    const b = J(l), [v, m] = t(!1), T = n(null), k = r(() => {
      clearTimeout(T.current), m(!0);
    }, []), $ = r(() => {
      clearTimeout(T.current), T.current = setTimeout(() => m(!1), 150);
    }, []);
    return a(() => () => clearTimeout(T.current), []), /* @__PURE__ */ e.h("div", { className: "relative", onMouseEnter: k, onMouseLeave: $ }, /* @__PURE__ */ e.h(
      "button",
      {
        onClick: () => {
          var u;
          return (u = window.__awOpenAppWindow) == null ? void 0 : u.call(window, "presentations.gallery", void 0, "Presentations");
        },
        className: "px-3 py-1 text-xs rounded transition-colors cursor-pointer text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-white/5"
      },
      "Presentation",
      l.length > 0 && /* @__PURE__ */ e.h("span", { className: "ml-1.5 inline-flex items-center justify-center min-w-[16px] h-[16px] rounded-full text-[9px] font-bold px-1 bg-[var(--color-accent)]/20 text-[var(--color-accent)]" }, l.length)
    ), v && /* @__PURE__ */ e.h(
      "div",
      {
        className: "absolute left-0 top-full mt-2 z-50 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg shadow-2xl p-3",
        style: { minWidth: 320, maxWidth: 720 }
      },
      /* @__PURE__ */ e.h(
        ce,
        {
          gallery: b,
          onOpen: (u, E) => {
            m(!1), x(u, E);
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
  function Ne({ presentation: l, onClick: h, onDelete: x }) {
    const b = n(null), [v, m] = t(0.16), [T, k] = t(typeof IntersectionObserver > "u"), $ = o, u = i, E = u / $;
    a(() => {
      const s = b.current;
      if (!s || typeof ResizeObserver > "u") return;
      const w = new ResizeObserver((y) => {
        for (const R of y) {
          const W = R.contentRect.width;
          W > 0 && m(W / $);
        }
      });
      return w.observe(s), () => w.disconnect();
    }, []), a(() => {
      const s = b.current;
      if (T || !s) return;
      const w = new IntersectionObserver((y) => {
        y.some((R) => R.isIntersecting) && (k(!0), w.disconnect());
      }, { rootMargin: "200px" });
      return w.observe(s), () => w.disconnect();
    }, [T]);
    const S = l.created_at ? new Date(l.created_at * 1e3).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "";
    return /* @__PURE__ */ e.h(
      "div",
      {
        onClick: h,
        className: "group relative rounded-md border border-[var(--color-border)] bg-[var(--color-bg-primary)] overflow-hidden cursor-pointer hover:border-[var(--color-accent)] transition-colors",
        title: l.title
      },
      /* @__PURE__ */ e.h(
        "div",
        {
          ref: b,
          className: "relative bg-[var(--color-bg-primary)]",
          style: { width: "100%", paddingTop: `${E * 100}%`, overflow: "hidden" }
        },
        T && /* @__PURE__ */ e.h(
          "iframe",
          {
            loading: "lazy",
            src: e.app.absoluteApiUrl(`/presentations/${l.id}/html`) + (l.updated_at ? `?v=${l.updated_at}` : ""),
            sandbox: "allow-scripts",
            tabIndex: -1,
            "aria-hidden": !0,
            style: {
              position: "absolute",
              top: 0,
              left: 0,
              width: $,
              height: u,
              border: 0,
              pointerEvents: "none",
              transform: `scale(${v})`,
              transformOrigin: "top left"
            }
          }
        )
      ),
      /* @__PURE__ */ e.h("div", { className: "px-2 py-1.5 border-t border-[var(--color-border)]" }, /* @__PURE__ */ e.h("div", { className: "text-[11px] font-medium text-[var(--color-text-primary)] truncate" }, l.title || "Untitled"), Array.isArray(l.tags) && l.tags.length > 0 && /* @__PURE__ */ e.h("div", { className: "flex flex-wrap gap-0.5 mt-0.5 overflow-hidden", style: { maxHeight: 18 } }, l.tags.slice(0, 4).map((s) => /* @__PURE__ */ e.h(
        "span",
        {
          key: s,
          className: "text-[8px] font-mono leading-none px-1 py-[2px] rounded bg-white/5 border border-white/10 text-[var(--color-text-muted)] truncate",
          title: s
        },
        s
      )), l.tags.length > 4 && /* @__PURE__ */ e.h(
        "span",
        {
          className: "text-[8px] leading-none px-1 py-[2px] text-[var(--color-text-muted)]",
          title: l.tags.slice(4).join(", ")
        },
        "+",
        l.tags.length - 4
      )), S && /* @__PURE__ */ e.h("div", { className: "text-[9px] text-[var(--color-text-muted)] truncate mt-0.5" }, S)),
      /* @__PURE__ */ e.h(
        "button",
        {
          onClick: (s) => {
            s.stopPropagation(), x();
          },
          className: "hidden group-hover:flex absolute top-1 right-1 items-center justify-center w-5 h-5 rounded bg-black/60 text-white/80 hover:text-[var(--color-danger)] hover:bg-black/80",
          title: "Delete presentation"
        },
        /* @__PURE__ */ e.h("svg", { className: "w-3 h-3", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" }, /* @__PURE__ */ e.h("path", { d: "M18 6L6 18M6 6l12 12" }))
      )
    );
  }
  function ce({
    gallery: l,
    onOpen: h,
    cardMinWidth: x,
    narrow: b = !1,
    autoFocus: v = !0,
    inputWrapperClassName: m,
    inputClassName: T,
    resultsWrapperClassName: k,
    resultsWrapperStyle: $,
    gridGapClassName: u = "gap-3",
    emptyPaddingClassName: E = "px-4 py-10",
    showSectionLabel: S = !1
  }) {
    const { term: s, handleTermChange: w, results: y, searchLoading: R, visible: W, loading: U, deletePresentation: z } = l;
    return /* @__PURE__ */ e.h(e.React.Fragment, null, /* @__PURE__ */ e.h("div", { className: m }, /* @__PURE__ */ e.h(
      "input",
      {
        type: "text",
        value: s,
        onChange: w,
        placeholder: "Search title or content…",
        autoFocus: v && !b,
        className: T,
        style: b ? { fontSize: 16 } : void 0
      }
    )), /* @__PURE__ */ e.h("div", { className: k, style: $ }, U ? /* @__PURE__ */ e.h("div", { className: `${E} text-center text-xs text-[var(--color-text-muted)]` }, "Loading…") : W.length === 0 && !R ? y !== null ? /* @__PURE__ */ e.h("div", { className: `${E} text-center text-xs text-[var(--color-text-muted)]` }, "No results for “", s.trim(), "”") : /* @__PURE__ */ e.h("div", { className: `${E} text-center text-xs text-[var(--color-text-muted)] italic` }, "No presentations yet. Use ", /* @__PURE__ */ e.h("code", { className: "bg-white/10 px-1 rounded" }, "/aw-presentation"), " to create one.") : /* @__PURE__ */ e.h(e.React.Fragment, null, S && !R && /* @__PURE__ */ e.h("div", { className: "text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mb-2 px-1" }, "Presentations · newest first"), R && /* @__PURE__ */ e.h("div", { className: "text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mb-2 px-1" }, "Searching…"), /* @__PURE__ */ e.h(
      "div",
      {
        className: `grid ${u}`,
        style: { gridTemplateColumns: `repeat(auto-fill, minmax(${x}px, 1fr))` }
      },
      W.map((C) => /* @__PURE__ */ e.h(
        Ne,
        {
          key: C.id,
          presentation: C,
          onClick: () => h(C.id, C.title),
          onDelete: () => z(C.id)
        }
      ))
    ))));
  }
  function _e() {
    const l = n(null), [h, x] = t(!1), b = J(), v = r((m, T) => {
      var k;
      (k = window.__awOpenAppWindow) == null || k.call(window, "presentations.viewer", m, T);
    }, []);
    return a(() => {
      const m = l.current;
      if (!m || typeof ResizeObserver > "u") return;
      const T = new ResizeObserver((k) => {
        for (const $ of k) {
          const u = $.contentRect.width;
          u > 0 && x(u < se);
        }
      });
      return T.observe(m), () => T.disconnect();
    }, []), /* @__PURE__ */ e.h("div", { ref: l, className: "flex flex-col h-full bg-[var(--color-bg-secondary)]" }, /* @__PURE__ */ e.h(
      ce,
      {
        gallery: b,
        onOpen: v,
        cardMinWidth: 200,
        narrow: h,
        inputWrapperClassName: "p-3 border-b border-[var(--color-border)]",
        inputClassName: "w-full text-[12px] bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded px-2.5 py-2 text-[var(--color-text-primary)] outline-none focus:border-[var(--color-accent)]",
        resultsWrapperClassName: "flex-1 overflow-y-auto p-3"
      }
    ));
  }
  const ne = /* @__PURE__ */ new Map(), se = 640;
  function ue(l, h, { onClose: x, onTitleChange: b } = {}) {
    const [v, m] = t(null), [T, k] = t(!1), [$, u] = t(null), [E, S] = t(!1), [s, w] = t(!1), [y, R] = t(null), [W, U] = t(null), z = r(async () => {
      if (l)
        try {
          const g = await (await e.sdk.api.fetch(e.app.apiUrl(`/presentations/${l}`))).json();
          if ((g == null ? void 0 : g.success) === !1) return;
          m(g);
        } catch {
        }
    }, [l]);
    a(() => {
      z();
    }, [z]), a(() => {
      const O = (g) => {
        var N;
        const f = g.detail;
        !f || f.type !== "presentation_update" || (f.action === "delete" && f.id === l ? x == null || x() : (f.action === "update" || f.action === "create") && ((N = f.presentation) == null ? void 0 : N.id) === l && m(f.presentation));
      };
      return window.addEventListener("aw-presentation-update", O), () => window.removeEventListener("aw-presentation-update", O);
    }, [l, x]);
    const C = l ? e.app.absoluteApiUrl(`/presentations/${l}/html`) : null, I = r((O) => {
      const g = document.createElement("a");
      g.download = `${((v == null ? void 0 : v.title) || "presentation").replace(/[^a-zA-Z0-9_-]/g, "_")}.png`, g.href = O, g.click();
    }, [v == null ? void 0 : v.title]), _ = r(async () => {
      var O;
      R(null), w(!0);
      try {
        const g = (O = ne.get(h)) == null ? void 0 : O.contentDocument;
        if (g && g.body) {
          const f = await $t(g.documentElement, {
            backgroundColor: "#111318",
            pixelRatio: 2,
            width: g.documentElement.scrollWidth,
            height: g.documentElement.scrollHeight
          });
          I(f);
          return;
        }
        throw new Error("presentation content is not accessible from this window (cross-origin iframe)");
      } catch (g) {
        console.warn("Client-side export failed, falling back to server render:", g);
        try {
          const f = await e.sdk.api.fetch(e.app.apiUrl(`/presentations/${l}/export`), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({})
          }), N = await f.json().catch(() => null);
          if (!f.ok || !(N != null && N.data_url))
            throw new Error((N == null ? void 0 : N.detail) || `export failed (${f.status})`);
          I(N.data_url);
        } catch (f) {
          console.error("Export failed:", f), R(f.message || "Export failed");
        }
      } finally {
        w(!1);
      }
    }, [l, I, h]), L = r((O) => {
      var g;
      if (b) {
        b(O);
        return;
      }
      (g = window.__awOpenAppWindow) == null || g.call(window, "presentations.viewer", l, O);
    }, [b, l]), d = r(async (O) => {
      const g = (O || "").trim();
      if (!g || g === (v == null ? void 0 : v.title)) return !0;
      U(null);
      try {
        const f = await e.sdk.api.fetch(e.app.apiUrl(`/presentations/${l}`), {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: g })
        }), N = await f.json().catch(() => null);
        if (!f.ok || (N == null ? void 0 : N.success) === !1)
          throw new Error((N == null ? void 0 : N.error) || `rename failed (${f.status})`);
        return m((K) => K && { ...K, title: g }), L(g), !0;
      } catch (f) {
        return console.error("Rename failed:", f), U(f.message || "Rename failed"), !1;
      }
    }, [v == null ? void 0 : v.title, l, L]), A = r(async (O) => {
      if (l) {
        k(!0), u(null);
        try {
          const f = await (await e.sdk.api.fetch(e.app.apiUrl(`/presentations/${l}/share`), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ expires_in: O })
          })).json();
          f.success && f.token && u(`${C}?token=${f.token}`);
        } catch (g) {
          console.error("Share failed:", g);
        } finally {
          k(!1);
        }
      }
    }, [l, C]), P = r(() => {
      var O;
      $ && ((O = navigator.clipboard) == null || O.writeText($).then(() => {
        S(!0), setTimeout(() => S(!1), 2e3);
      }).catch(() => {
      }));
    }, [$]), q = r(async () => {
      await e.sdk.api.fetch(e.app.apiUrl(`/presentations/${l}`), { method: "DELETE" }), x == null || x();
    }, [l, x]), X = r(({ asTab: O = !1 } = {}) => {
      if (C) {
        if (O) {
          window.open(C, "_blank");
          return;
        }
        window.open(C, `presentation-${l}`, "popup=1,width=1000,height=700");
      }
    }, [C, l]);
    return {
      presentation: v,
      htmlUrl: C,
      shareLink: $,
      setShareLink: u,
      shareLoading: T,
      shareCopied: E,
      handleCreateShare: A,
      handleCopy: P,
      exportLoading: s,
      exportError: y,
      setExportError: R,
      handleExport: _,
      commitRename: d,
      renameError: W,
      setRenameError: U,
      handleDelete: q,
      popOut: X
    };
  }
  function Fe({ windowKey: l, instanceId: h, onClose: x, onTitleChange: b }) {
    const v = h, {
      presentation: m,
      htmlUrl: T,
      shareLink: k,
      setShareLink: $,
      shareLoading: u,
      shareCopied: E,
      handleCreateShare: S,
      handleCopy: s,
      exportLoading: w,
      exportError: y,
      setExportError: R,
      handleExport: W,
      commitRename: U,
      renameError: z,
      setRenameError: C,
      handleDelete: I,
      popOut: _
    } = ue(v, l, { onClose: x, onTitleChange: b }), [L, d] = t(!1), [A, P] = t(""), [q, X] = t(!1);
    a(() => {
      L || P((m == null ? void 0 : m.title) || "");
    }, [m == null ? void 0 : m.title, L]);
    const O = n(null), g = n(null), [f, N] = t(null), K = r((F) => {
      var j;
      const B = (j = F.current) == null ? void 0 : j.getBoundingClientRect();
      B && N({ top: B.bottom + 6, right: window.innerWidth - B.right });
    }, []), fe = r(async () => {
      await U(A) && d(!1);
    }, [U, A]);
    return a(() => {
      if (!L && !q && !y) return;
      const F = (j) => {
        var pe, me, he, ge;
        (pe = O.current) != null && pe.contains(j.target) || (me = g.current) != null && me.contains(j.target) || (ge = (he = j.target).closest) != null && ge.call(he, "[data-pres-popover]") || (d(!1), X(!1), R(null), C(null));
      }, B = (j) => {
        j.key === "Escape" && (d(!1), X(!1), R(null), C(null));
      };
      return document.addEventListener("mousedown", F), document.addEventListener("keydown", B), () => {
        document.removeEventListener("mousedown", F), document.removeEventListener("keydown", B);
      };
    }, [L, q, y, R, C]), /* @__PURE__ */ e.h(e.React.Fragment, null, /* @__PURE__ */ e.h(
      "button",
      {
        ref: O,
        onClick: () => {
          X(!1), d((F) => F ? !1 : (P((m == null ? void 0 : m.title) || ""), C(null), K(O), !0));
        },
        className: "p-1 rounded hover:bg-white/10 text-[var(--color-text-muted)]",
        title: "Rename presentation"
      },
      /* @__PURE__ */ e.h("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" }, /* @__PURE__ */ e.h("path", { d: "M12 20h9" }), /* @__PURE__ */ e.h("path", { d: "M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4z" }))
    ), /* @__PURE__ */ e.h(
      "button",
      {
        ref: g,
        onClick: () => {
          d(!1), $(null), X((F) => F ? !1 : (K(g), !0));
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
        onClick: W,
        disabled: w,
        className: `p-1 rounded ${w ? "opacity-50 cursor-wait" : "hover:bg-white/10 cursor-pointer"} ${y ? "text-[var(--color-danger)]" : "text-[var(--color-text-muted)]"}`,
        title: y ? `Export failed: ${y}` : "Export as PNG"
      },
      /* @__PURE__ */ e.h("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" }, /* @__PURE__ */ e.h("path", { d: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" }), /* @__PURE__ */ e.h("polyline", { points: "7 10 12 15 17 10" }), /* @__PURE__ */ e.h("line", { x1: "12", y1: "15", x2: "12", y2: "3" }))
    ), /* @__PURE__ */ e.h(
      "button",
      {
        onClick: I,
        className: "p-1 rounded hover:bg-white/10 text-[var(--color-text-muted)] hover:text-[var(--color-danger)]",
        title: "Delete presentation"
      },
      /* @__PURE__ */ e.h("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "currentColor" }, /* @__PURE__ */ e.h("path", { d: "M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z" }), /* @__PURE__ */ e.h("path", { fillRule: "evenodd", d: "M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1 0-2h3a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1h3a1 1 0 0 1 1 1z" }))
    ), L && f && e.ReactDOM.createPortal(
      /* @__PURE__ */ e.h(
        "div",
        {
          "data-pres-popover": !0,
          className: "fixed bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg shadow-2xl p-3",
          style: { top: f.top, right: f.right, minWidth: 260, zIndex: 1e3 }
        },
        /* @__PURE__ */ e.h("div", { className: "text-[11px] font-medium text-[var(--color-text-primary)] mb-2" }, "Rename presentation"),
        /* @__PURE__ */ e.h(
          "input",
          {
            autoFocus: !0,
            value: A,
            onChange: (F) => P(F.target.value),
            onKeyDown: (F) => {
              F.key === "Enter" && fe(), F.key === "Escape" && (d(!1), P((m == null ? void 0 : m.title) || ""), C(null));
            },
            className: "w-full text-[11px] bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded px-2 py-1 text-[var(--color-text-primary)] outline-none focus:border-[var(--color-accent)]"
          }
        ),
        z && /* @__PURE__ */ e.h("div", { className: "text-[10px] text-[var(--color-danger)] mt-1.5" }, z),
        /* @__PURE__ */ e.h("div", { className: "flex justify-end mt-2" }, /* @__PURE__ */ e.h(
          "button",
          {
            onClick: fe,
            disabled: !A.trim(),
            className: "text-[11px] px-2 py-1 rounded bg-[var(--color-accent)]/20 text-[var(--color-accent)] hover:bg-[var(--color-accent)]/30 transition-colors disabled:opacity-40"
          },
          "Rename"
        ))
      ),
      document.body
    ), q && f && e.ReactDOM.createPortal(
      /* @__PURE__ */ e.h(
        "div",
        {
          "data-pres-popover": !0,
          className: "fixed bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg shadow-2xl p-3",
          style: { top: f.top, right: f.right, minWidth: 260, zIndex: 1e3 }
        },
        /* @__PURE__ */ e.h("div", { className: "text-[11px] font-medium text-[var(--color-text-primary)] mb-2" }, "Share presentation"),
        u ? /* @__PURE__ */ e.h("div", { className: "text-[11px] text-[var(--color-text-muted)] py-2 text-center" }, "Generating link…") : k ? /* @__PURE__ */ e.h("div", { className: "flex flex-col gap-2" }, /* @__PURE__ */ e.h("div", { className: "text-[10px] text-[var(--color-text-muted)]" }, "Link generated:"), /* @__PURE__ */ e.h("div", { className: "flex items-center gap-2 bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded px-2 py-1.5" }, /* @__PURE__ */ e.h("span", { className: "text-[10px] font-mono text-[var(--color-text-primary)] truncate flex-1", title: k }, k), /* @__PURE__ */ e.h("button", { onClick: s, className: "shrink-0 text-[10px] px-2 py-0.5 rounded bg-[var(--color-accent)]/20 text-[var(--color-accent)] hover:bg-[var(--color-accent)]/30 transition-colors" }, E ? "✓ Copied" : "Copy")), /* @__PURE__ */ e.h("button", { onClick: () => $(null), className: "text-[10px] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] text-left" }, "← Generate new link")) : /* @__PURE__ */ e.h("div", { className: "flex flex-col gap-1.5" }, /* @__PURE__ */ e.h("div", { className: "text-[10px] text-[var(--color-text-muted)] mb-1" }, "Link expires after:"), [{ label: "1 hour", value: 3600 }, { label: "1 day", value: 86400 }, { label: "Never expires", value: null }].map(({ label: F, value: B }) => /* @__PURE__ */ e.h(
          "button",
          {
            key: F,
            onClick: () => S(B),
            className: "text-left text-[11px] px-3 py-1.5 rounded bg-[var(--color-bg-primary)] border border-[var(--color-border)] text-[var(--color-text-primary)] hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-colors"
          },
          F
        )))
      ),
      document.body
    ), y && f && e.ReactDOM.createPortal(
      // The `title` attribute never surfaces on touch devices (iOS Safari
      // shows no hover tooltip on tap), so a red icon with no visible
      // reason reads as "broken, does nothing" — this makes it tappable.
      /* @__PURE__ */ e.h(
        "div",
        {
          "data-pres-popover": !0,
          className: "fixed bg-[var(--color-bg-secondary)] border border-[var(--color-danger)]/40 rounded-lg shadow-2xl p-3",
          style: { top: f.top, right: f.right, minWidth: 220, maxWidth: 280, zIndex: 1e3 }
        },
        /* @__PURE__ */ e.h("div", { className: "text-[11px] font-medium text-[var(--color-danger)] mb-1" }, "Export failed"),
        /* @__PURE__ */ e.h("div", { className: "text-[10px] text-[var(--color-text-muted)] mb-2" }, y),
        /* @__PURE__ */ e.h(
          "button",
          {
            onClick: () => R(null),
            className: "text-[10px] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
          },
          "Dismiss"
        )
      ),
      document.body
    ));
  }
  function We({ actions: l, onDismiss: h }) {
    const {
      presentation: x,
      shareLink: b,
      setShareLink: v,
      shareLoading: m,
      shareCopied: T,
      handleCreateShare: k,
      handleCopy: $,
      exportLoading: u,
      exportError: E,
      setExportError: S,
      handleExport: s,
      commitRename: w,
      renameError: y,
      setRenameError: R,
      handleDelete: W,
      popOut: U
    } = l, [z, C] = t("menu"), [I, _] = t((x == null ? void 0 : x.title) || ""), L = r(async () => {
      await w(I) && h();
    }, [w, I, h]), d = {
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
    }, A = {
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
        onClick: h,
        style: { position: "absolute", inset: 0, zIndex: 19, background: "rgba(0,0,0,0.45)" }
      }
    ), /* @__PURE__ */ e.h("div", { style: A, role: "menu" }, z === "menu" && /* @__PURE__ */ e.h(e.React.Fragment, null, /* @__PURE__ */ e.h("button", { style: d, onClick: () => {
      v(null), C("share");
    } }, "Share"), /* @__PURE__ */ e.h(
      "button",
      {
        style: { ...d, opacity: u ? 0.5 : 1 },
        disabled: u,
        onClick: s
      },
      u ? "Exporting…" : "Export as PNG"
    ), /* @__PURE__ */ e.h("button", { style: d, onClick: () => {
      _((x == null ? void 0 : x.title) || ""), R(null), C("rename");
    } }, "Rename"), /* @__PURE__ */ e.h("button", { style: d, onClick: () => {
      U({ asTab: !0 }), h();
    } }, "Open in new tab"), /* @__PURE__ */ e.h(
      "button",
      {
        style: { ...d, color: "var(--color-danger)" },
        onClick: () => {
          W(), h();
        }
      },
      "Delete"
    ), E && /* @__PURE__ */ e.h("div", { style: { padding: "8px 16px", fontSize: 12, color: "var(--color-danger)" } }, "Export failed: ", E, /* @__PURE__ */ e.h(
      "button",
      {
        onClick: () => S(null),
        style: { ...d, minHeight: 36, padding: 0, marginTop: 4, fontSize: 12, color: "var(--color-text-muted)" }
      },
      "Dismiss"
    ))), z === "share" && /* @__PURE__ */ e.h("div", { style: { padding: "8px 16px 4px" } }, /* @__PURE__ */ e.h("div", { style: { fontSize: 12, color: "var(--color-text-muted)", marginBottom: 8 } }, b ? "Link generated:" : "Link expires after:"), m ? /* @__PURE__ */ e.h("div", { style: { fontSize: 13, color: "var(--color-text-muted)", padding: "12px 0" } }, "Generating link…") : b ? /* @__PURE__ */ e.h(e.React.Fragment, null, /* @__PURE__ */ e.h("div", { style: {
      fontSize: 11,
      fontFamily: "monospace",
      wordBreak: "break-all",
      background: "var(--color-bg-primary)",
      border: "1px solid var(--color-border)",
      borderRadius: 6,
      padding: 8,
      color: "var(--color-text-primary)"
    } }, b), /* @__PURE__ */ e.h("button", { style: { ...d, padding: 0, color: "var(--color-accent)" }, onClick: $ }, T ? "✓ Copied" : "Copy link")) : [{ label: "1 hour", value: 3600 }, { label: "1 day", value: 86400 }, { label: "Never expires", value: null }].map(({ label: P, value: q }) => /* @__PURE__ */ e.h("button", { key: P, style: { ...d, padding: 0 }, onClick: () => k(q) }, P)), /* @__PURE__ */ e.h("button", { style: { ...d, padding: 0, color: "var(--color-text-muted)" }, onClick: () => C("menu") }, "← Back")), z === "rename" && /* @__PURE__ */ e.h("div", { style: { padding: "8px 16px 4px" } }, /* @__PURE__ */ e.h("div", { style: { fontSize: 12, color: "var(--color-text-muted)", marginBottom: 8 } }, "Rename presentation"), /* @__PURE__ */ e.h(
      "input",
      {
        autoFocus: !0,
        value: I,
        onChange: (P) => _(P.target.value),
        onKeyDown: (P) => {
          P.key === "Enter" && L();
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
    ), y && /* @__PURE__ */ e.h("div", { style: { fontSize: 12, color: "var(--color-danger)", margin: "4px 0" } }, y), /* @__PURE__ */ e.h("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ e.h("button", { style: { ...d, color: "var(--color-text-muted)" }, onClick: () => {
      R(null), C("menu");
    } }, "Cancel"), /* @__PURE__ */ e.h(
      "button",
      {
        style: { ...d, color: "var(--color-accent)", justifyContent: "flex-end" },
        disabled: !I.trim(),
        onClick: L
      },
      "Rename"
    )))));
  }
  function De({ windowKey: l, instanceId: h, onClose: x, onTitleChange: b }) {
    const v = h, m = n(null), T = n(null), [k, $] = t(!1), [u, E] = t(!1), S = ue(v, l, { onClose: x, onTitleChange: b }), { htmlUrl: s } = S;
    return a(() => {
      const w = T.current;
      if (!w || typeof ResizeObserver > "u") return;
      const y = new ResizeObserver((R) => {
        for (const W of R) {
          const U = W.contentRect.width;
          U > 0 && $(U < se);
        }
      });
      return y.observe(w), () => y.disconnect();
    }, []), a(() => {
      k || E(!1);
    }, [k]), a(() => (ne.set(l, m.current), () => ne.delete(l)), [l]), /* @__PURE__ */ e.h("div", { ref: T, className: "flex flex-col bg-[var(--color-bg-secondary)] h-full" }, /* @__PURE__ */ e.h("div", { className: "flex-1 relative" }, s && // allow-scripts + allow-popups + allow-popups-to-escape-sandbox,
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
    /* @__PURE__ */ e.h("iframe", { ref: m, src: s, sandbox: "allow-scripts allow-popups allow-popups-to-escape-sandbox", className: "absolute inset-0 w-full h-full bg-white border-0", title: "Presentation" }), k && !u && /* @__PURE__ */ e.h(
      "button",
      {
        onClick: () => E(!0),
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
    ), k && u && /* @__PURE__ */ e.h(We, { actions: S, onDismiss: () => E(!1) })));
  }
  e.registerSlot("core.nav", re), e.registerWindow("presentations.gallery", _e), e.registerWindow("presentations.viewer", De), (de = e.registerWindowActions) == null || de.call(e, "presentations.viewer", Fe);
}
export {
  Ot as default,
  Ot as register
};
