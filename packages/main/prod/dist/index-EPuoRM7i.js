import { jsxs as Qe, Fragment as Ra, jsx as ge } from "react/jsx-runtime";
import * as Y from "react";
import { useReducer as Pa, useRef as it, useEffect as Zn, useLayoutEffect as Fa, useDebugValue as Da, useState as rt, forwardRef as ka } from "react";
import { u as Pt, a as Cn, e as ks, c as ki, O as Ia, C as Ba } from "./OrbitControls-lj9_EbNm.js";
import { G as rn, M as He, T as Oa, a as Ii, b as Is, R as no, L as Na, c as on, F as Bs, d as Dt, V as Ee, C as mt, S as Ga, P as za, D as ja, e as W, I as Ha, Q as Os, O as ro, f as Va, g as Wa, B as Qn, h as Xa, i as Ns, N as Ka, j as Ya, k as qa, l as An, m as Ja, n as Bi, o as Za, p as Qa, q as $a, r as hi, s as el, t as io, u as oo, v as Vt, w as tl, x as Gs, y as nl, z as gt, A as rl, E as il, H as ol, J as sl, K as al, U as zs, W as ll, X as cl, Y as ul, Z as js, _ as fl, $ as dl, a0 as nn, a1 as Oi, a2 as hl, a3 as Bo, a4 as pl, a5 as En, a6 as ml, a7 as Ne, a8 as Yt, a9 as gl, aa as Hs, ab as Oo, ac as Ni, ad as vl, ae as yl, af as jr, ag as No, ah as Xt, ai as Mt, aj as rr, ak as xl, al as bl, am as _l, an as Sl, ao as wl, ap as Vs, aq as so, ar as Ws, as as Sn, at as Xs, au as Tl, av as Al, aw as lt, ax as El, ay as Cl, az as Ml, aA as Ll, aB as Ul } from "./index-D_VyYzil.js";
const Rl = (c) => typeof c == "object" && typeof c.then == "function", vr = [];
function Pl(c, e, i = (a, n) => a === n) {
  if (c === e) return !0;
  if (!c || !e) return !1;
  const a = c.length;
  if (e.length !== a) return !1;
  for (let n = 0; n < a; n++) if (!i(c[n], e[n])) return !1;
  return !0;
}
function Fl(c, e = null, i = !1, a = {}) {
  e === null && (e = [c]);
  for (const t of vr)
    if (Pl(e, t.keys, t.equal)) {
      if (i) return;
      if (Object.prototype.hasOwnProperty.call(t, "error")) throw t.error;
      if (Object.prototype.hasOwnProperty.call(t, "response"))
        return a.lifespan && a.lifespan > 0 && (t.timeout && clearTimeout(t.timeout), t.timeout = setTimeout(t.remove, a.lifespan)), t.response;
      if (!i) throw t.promise;
    }
  const n = {
    keys: e,
    equal: a.equal,
    remove: () => {
      const t = vr.indexOf(n);
      t !== -1 && vr.splice(t, 1);
    },
    promise: (
      // Execute the promise
      (Rl(c) ? c : c(...e)).then((t) => {
        n.response = t, a.lifespan && a.lifespan > 0 && (n.timeout = setTimeout(n.remove, a.lifespan));
      }).catch((t) => n.error = t)
    )
  };
  if (vr.push(n), !i) throw n.promise;
}
const Dl = (c, e, i) => Fl(c, e, !1, i);
function kl(c) {
  let e;
  const i = /* @__PURE__ */ new Set(), a = (l, u) => {
    const f = typeof l == "function" ? l(e) : l;
    if (f !== e) {
      const d = e;
      e = u ? f : Object.assign({}, e, f), i.forEach((h) => h(e, d));
    }
  }, n = () => e, t = (l, u = n, f = Object.is) => {
    console.warn("[DEPRECATED] Please use `subscribeWithSelector` middleware");
    let d = u(e);
    function h() {
      const m = u(e);
      if (!f(d, m)) {
        const g = d;
        l(d = m, g);
      }
    }
    return i.add(h), () => i.delete(h);
  }, o = { setState: a, getState: n, subscribe: (l, u, f) => u || f ? t(l, u, f) : (i.add(l), () => i.delete(l)), destroy: () => i.clear() };
  return e = c(a, n, o), o;
}
const Il = typeof window > "u" || !window.navigator || /ServerSideRendering|^Deno\//.test(window.navigator.userAgent), Go = Il ? Zn : Fa;
function Ks(c) {
  const e = typeof c == "function" ? kl(c) : c, i = (a = e.getState, n = Object.is) => {
    const [, t] = Pa((p) => p + 1, 0), r = e.getState(), s = it(r), o = it(a), l = it(n), u = it(!1), f = it();
    f.current === void 0 && (f.current = a(r));
    let d, h = !1;
    (s.current !== r || o.current !== a || l.current !== n || u.current) && (d = a(r), h = !n(f.current, d)), Go(() => {
      h && (f.current = d), s.current = r, o.current = a, l.current = n, u.current = !1;
    });
    const m = it(r);
    Go(() => {
      const p = () => {
        try {
          const b = e.getState(), y = o.current(b);
          l.current(f.current, y) || (s.current = b, f.current = y, t());
        } catch {
          u.current = !0, t();
        }
      }, x = e.subscribe(p);
      return e.getState() !== m.current && p(), x;
    }, []);
    const g = h ? d : f.current;
    return Da(g), g;
  };
  return Object.assign(i, e), i[Symbol.iterator] = function() {
    console.warn("[useStore, api] = create() is deprecated and will be removed in v4");
    const a = [i, e];
    return {
      next() {
        const n = a.length <= 0;
        return { value: a.shift(), done: n };
      }
    };
  }, i;
}
class Bl extends rn {
  constructor(e, i) {
    super(), this.inputSource = null, this.xrControllerModel = null, this.index = e, this.controller = i.xr.getController(e), this.grip = i.xr.getControllerGrip(e), this.hand = i.xr.getHand(e), this.grip.userData.name = "grip", this.controller.userData.name = "controller", this.hand.userData.name = "hand", this.visible = !1, this.add(this.controller, this.grip, this.hand), this._onConnected = this._onConnected.bind(this), this._onDisconnected = this._onDisconnected.bind(this), this.controller.addEventListener("connected", this._onConnected), this.controller.addEventListener("disconnected", this._onDisconnected);
  }
  _onConnected(e) {
    e.fake || e.data && (this.visible = !0, this.inputSource = e.data, this.dispatchEvent(e));
  }
  _onDisconnected(e) {
    e.fake || (this.visible = !1, this.inputSource = null, this.dispatchEvent(e));
  }
  dispose() {
    this.controller.removeEventListener("connected", this._onConnected), this.controller.removeEventListener("disconnected", this._onDisconnected);
  }
}
var zo, jo;
const Ol = (c) => Array.from(new Set(c)), ut = typeof window < "u" && ((zo = window.document) != null && zo.createElement || ((jo = window.navigator) == null ? void 0 : jo.product) === "ReactNative") ? Y.useLayoutEffect : Y.useEffect;
function Ct(c) {
  const e = Y.useRef(c);
  return ut(() => void (e.current = c), [c]), e;
}
function hn(c, e, { handedness: i } = {}) {
  const a = Ct(e), n = Oe((t) => t.controllers);
  ut(() => {
    const t = n.map((r) => {
      if (i && r.inputSource && r.inputSource.handedness !== i)
        return;
      const s = (o) => a.current({ nativeEvent: o, target: r });
      return r.controller.addEventListener(c, s), () => r.controller.removeEventListener(c, s);
    });
    return () => t.forEach((r) => r?.());
  }, [n, i, c]);
}
const Ho = new He();
function Nl({ children: c }) {
  const e = Pt((f) => f.events), i = Pt((f) => f.get), a = Pt((f) => f.raycaster), n = Oe((f) => f.controllers), t = Oe((f) => f.interactions), r = Oe((f) => f.hoverState), s = Oe((f) => f.hasInteraction), o = Oe((f) => f.getInteraction), l = Y.useCallback(
    (f) => {
      const d = Array.from(t.keys());
      return Ho.identity().extractRotation(f.matrixWorld), a.ray.origin.setFromMatrixPosition(f.matrixWorld), a.ray.direction.set(0, 0, -1).applyMatrix4(Ho), a.intersectObjects(d, !0);
    },
    [t, a]
  );
  Cn(() => {
    var f;
    if (t.size !== 0)
      for (const d of n) {
        if (!((f = d.inputSource) != null && f.handedness))
          return;
        const h = r[d.inputSource.handedness], m = /* @__PURE__ */ new Set();
        let g = l(d.controller);
        if (e.filter)
          g = e.filter(g, i());
        else {
          const p = g.find((x) => x?.object);
          p && (g = [p]);
        }
        for (const p of g) {
          let x = p.object;
          for (; x; ) {
            if (s(x, "onHover") && !h.has(x)) {
              const y = o(x, "onHover");
              for (const v of y)
                v({ target: d, intersection: p, intersections: g });
            }
            const b = o(x, "onMove");
            b?.forEach((y) => y({ target: d, intersection: p, intersections: g })), h.set(x, p), m.add(x.id), x = x.parent;
          }
        }
        for (const p of h.keys())
          if (!m.has(p.id)) {
            h.delete(p);
            const x = o(p, "onBlur");
            if (!x)
              continue;
            for (const b of x)
              b({ target: d, intersections: g });
          }
      }
  });
  const u = Y.useCallback(
    (f) => (d) => {
      var h;
      if (!((h = d.target.inputSource) != null && h.handedness))
        return;
      const m = r[d.target.inputSource.handedness], g = Array.from(new Set(m.values()));
      t.forEach((p, x) => {
        var b, y, v;
        if (m.has(x)) {
          if (!p[f])
            return;
          for (const _ of p[f])
            (b = _.current) == null || b.call(_, { target: d.target, intersection: m.get(x), intersections: g });
        } else if (f === "onSelect" && p.onSelectMissed)
          for (const _ of p.onSelectMissed)
            (y = _.current) == null || y.call(_, { target: d.target, intersections: g });
        else if (f === "onSqueeze" && p.onSqueezeMissed)
          for (const _ of p.onSqueezeMissed)
            (v = _.current) == null || v.call(_, { target: d.target, intersections: g });
      });
    },
    [r, t]
  );
  return hn("select", u("onSelect")), hn("selectstart", u("onSelectStart")), hn("selectend", u("onSelectEnd")), hn("squeeze", u("onSqueeze")), hn("squeezeend", u("onSqueezeEnd")), hn("squeezestart", u("onSqueezeStart")), /* @__PURE__ */ Y.createElement(Y.Fragment, null, c);
}
function bt(c, e, i) {
  const a = Oe((r) => r.addInteraction), n = Oe((r) => r.removeInteraction), t = Ct(i);
  ut(() => {
    const r = c.current;
    if (!(!r || !t.current))
      return a(r, e, t), () => n(r, e, t);
  }, [c, e, a, n]);
}
const Gl = Y.forwardRef(function({
  onHover: e,
  onBlur: i,
  onSelectStart: a,
  onSelectEnd: n,
  onSelectMissed: t,
  onSelect: r,
  onSqueezeStart: s,
  onSqueezeEnd: o,
  onSqueezeMissed: l,
  onSqueeze: u,
  onMove: f,
  children: d
}, h) {
  const m = Y.useRef(null);
  return Y.useImperativeHandle(h, () => m.current), bt(m, "onHover", e), bt(m, "onBlur", i), bt(m, "onSelectStart", a), bt(m, "onSelectEnd", n), bt(m, "onSelectMissed", t), bt(m, "onSelect", r), bt(m, "onSqueezeStart", s), bt(m, "onSqueezeEnd", o), bt(m, "onSqueezeMissed", l), bt(m, "onSqueeze", u), bt(m, "onMove", f), /* @__PURE__ */ Y.createElement("group", {
    ref: m
  }, d);
}), zl = Y.forwardRef(function({ onSelectStart: e, onSelectEnd: i, children: a, ...n }, t) {
  const r = Y.useRef(), s = Y.useRef(null), o = Y.useMemo(() => new He(), []);
  return Y.useImperativeHandle(t, () => s.current), Cn(() => {
    const l = r.current, u = s.current;
    l && (u.applyMatrix4(o), u.applyMatrix4(l.matrixWorld), u.updateMatrixWorld(), o.copy(l.matrixWorld).invert());
  }), /* @__PURE__ */ Y.createElement(Gl, {
    ref: s,
    onSelectStart: (l) => {
      r.current = l.target.controller, o.copy(l.target.controller.matrixWorld).invert(), e?.(l);
    },
    onSelectEnd: (l) => {
      l.target.controller === r.current && (r.current = void 0), i?.(l);
    },
    ...n
  }, a);
}), Ys = Y.createContext(null), sn = Ks((c, e) => ({ set: c, get: e, session: null, referenceSpaceType: null }));
function jl({
  foveation: c = 0,
  frameRate: e = void 0,
  referenceSpace: i = "local-floor",
  onSessionStart: a,
  onSessionEnd: n,
  onVisibilityChange: t,
  onInputSourcesChange: r,
  children: s
}) {
  const o = Pt((y) => y.gl), l = Pt((y) => y.camera), u = Oe((y) => y.player), f = Oe((y) => y.get), d = Oe((y) => y.set), h = Oe((y) => y.session), m = Oe((y) => y.controllers), g = Ct(a), p = Ct(n), x = Ct(t), b = Ct(r);
  return ut(() => {
    const y = [0, 1].map((v) => {
      const _ = new Bl(v, o), w = () => d((A) => ({ controllers: [...A.controllers, _] })), S = () => d((A) => ({ controllers: A.controllers.filter((C) => C !== _) }));
      return _.addEventListener("connected", w), _.addEventListener("disconnected", S), () => {
        _.removeEventListener("connected", w), _.removeEventListener("disconnected", S);
      };
    });
    return () => y.forEach((v) => v());
  }, [o, d]), ut(() => sn.subscribe(({ session: y }) => d(() => ({ session: y }))), [o.xr, d]), ut(() => {
    o.xr.setFoveation(c), d(() => ({ foveation: c }));
  }, [o.xr, c, d]), ut(() => {
    var y;
    try {
      e && ((y = h?.updateTargetFrameRate) == null || y.call(h, e));
    } catch {
    }
    d(() => ({ frameRate: e }));
  }, [h, e, d]), ut(() => {
    const y = sn.getState();
    o.xr.setReferenceSpaceType(i), d(() => ({ referenceSpace: i })), y.set({ referenceSpaceType: i });
  }, [o.xr, i, d]), ut(() => {
    if (!h)
      return void o.xr.setSession(null);
    const y = (S) => {
      var A;
      d(() => ({ isPresenting: !0 })), (A = g.current) == null || A.call(g, { nativeEvent: { ...S, target: h }, target: h });
    }, v = (S) => {
      var A;
      d(() => ({ isPresenting: !1, session: null })), sn.setState(() => ({ session: null })), (A = p.current) == null || A.call(p, { nativeEvent: { ...S, target: h }, target: h });
    }, _ = (S) => {
      var A;
      (A = x.current) == null || A.call(x, { nativeEvent: S, target: h });
    }, w = (S) => {
      var A;
      const C = Object.values(h.inputSources).some((E) => E.hand);
      d(() => ({ isHandTracking: C })), (A = b.current) == null || A.call(b, { nativeEvent: S, target: h });
    };
    return o.xr.addEventListener("sessionstart", y), o.xr.addEventListener("sessionend", v), h.addEventListener("visibilitychange", _), h.addEventListener("inputsourceschange", w), o.xr.setSession(h).then(() => {
      o.xr.setFoveation(f().foveation);
    }), () => {
      o.xr.removeEventListener("sessionstart", y), o.xr.removeEventListener("sessionend", v), h.removeEventListener("visibilitychange", _), h.removeEventListener("inputsourceschange", w);
    };
  }, [h, o.xr, d, f]), /* @__PURE__ */ Y.createElement(Nl, null, /* @__PURE__ */ Y.createElement("primitive", {
    object: u
  }, /* @__PURE__ */ Y.createElement("primitive", {
    object: l
  }), m.map((y) => /* @__PURE__ */ Y.createElement("primitive", {
    key: y.index,
    object: y
  }))), s);
}
function Hl(c) {
  const e = Y.useMemo(
    () => Ks((i, a) => ({
      set: i,
      get: a,
      controllers: [],
      isPresenting: !1,
      isHandTracking: !1,
      player: new rn(),
      session: null,
      foveation: 0,
      referenceSpace: "local-floor",
      hoverState: {
        left: /* @__PURE__ */ new Map(),
        right: /* @__PURE__ */ new Map(),
        none: /* @__PURE__ */ new Map()
      },
      interactions: /* @__PURE__ */ new Map(),
      hasInteraction(n, t) {
        var r;
        return !!((r = a().interactions.get(n)) != null && r[t].some((s) => s.current));
      },
      getInteraction(n, t) {
        var r;
        return (r = a().interactions.get(n)) == null ? void 0 : r[t].reduce((s, o) => (o.current && s.push(o.current), s), []);
      },
      addInteraction(n, t, r) {
        const s = a().interactions;
        s.has(n) || s.set(n, {
          onHover: [],
          onBlur: [],
          onSelect: [],
          onSelectEnd: [],
          onSelectStart: [],
          onSelectMissed: [],
          onSqueeze: [],
          onSqueezeEnd: [],
          onSqueezeStart: [],
          onSqueezeMissed: [],
          onMove: []
        }), s.get(n)[t].push(r);
      },
      removeInteraction(n, t, r) {
        const s = a().interactions.get(n);
        if (s) {
          const o = s[t].indexOf(r);
          o !== -1 && s[t].splice(o, 1);
        }
      }
    })),
    []
  );
  return /* @__PURE__ */ Y.createElement(Ys.Provider, {
    value: e
  }, /* @__PURE__ */ Y.createElement(jl, {
    ...c
  }));
}
const Vl = (c, e) => {
  var i;
  if (!(!c && !e))
    return c && !e ? { optionalFeatures: [c] } : c && e ? { ...e, optionalFeatures: Ol([...(i = e.optionalFeatures) != null ? i : [], c]) } : e;
}, Wl = async (c, e) => {
  const i = sn.getState();
  if (i.session) {
    console.warn("@react-three/xr: session already started, please stop it first");
    return;
  }
  const a = Vl(i.referenceSpaceType, e), n = await navigator.xr.requestSession(c, a);
  return i.set(() => ({ session: n })), n;
}, Xl = async () => {
  const c = sn.getState();
  if (!c.session) {
    console.warn("@react-three/xr: no session to stop, please start it first");
    return;
  }
  await c.session.end(), c.set({ session: null });
}, Kl = async (c, { sessionInit: e, enterOnly: i, exitOnly: a } = {}) => {
  const n = sn.getState();
  if (!(n.session && i) && !(!n.session && a))
    return n.session ? await Xl() : await Wl(c, e);
}, Yl = (c, e, i) => {
  switch (c) {
    case "entered":
      return `Exit ${e}`;
    case "exited":
      return `Enter ${e}`;
    case "unsupported":
    default:
      switch (i) {
        case "https":
          return "HTTPS needed";
        case "security":
          return `${e} blocked`;
        case "unknown":
        default:
          return `${e} unsupported`;
      }
  }
}, ao = Y.forwardRef(function({ mode: e, sessionInit: i, enterOnly: a = !1, exitOnly: n = !1, onClick: t, onError: r, children: s, ...o }, l) {
  var u;
  const [f, d] = Y.useState("exited"), [h, m] = Y.useState("unknown"), g = Yl(f, e, h), p = e === "inline" ? e : `immersive-${e.toLowerCase()}`, x = Ct(r);
  ut(() => {
    if (!navigator?.xr)
      return void d("unsupported");
    navigator.xr.isSessionSupported(p).then((y) => {
      if (y)
        d("exited");
      else {
        const v = location.protocol === "https:";
        d("unsupported"), m(v ? "unknown" : "https");
      }
    }).catch((y) => {
      d("unsupported"), "name" in y && y.name === "SecurityError" ? m("security") : m("unknown");
    });
  }, [p]), ut(
    () => sn.subscribe((y) => {
      y.session ? d("entered") : f !== "unsupported" && d("exited");
    }),
    [f]
  );
  const b = Y.useCallback(
    async (y) => {
      t?.(y);
      try {
        Kl(p, { sessionInit: i, enterOnly: a, exitOnly: n });
      } catch (v) {
        const _ = x.current;
        if (_ && v instanceof Error)
          _(v);
        else
          throw v;
      }
    },
    [t, p, i, a, n, x]
  );
  return /* @__PURE__ */ Y.createElement("button", {
    ...o,
    ref: l,
    onClick: f === "unsupported" ? t : b
  }, (u = typeof s == "function" ? s(f) : s) != null ? u : g);
}), qs = {
  position: "absolute",
  bottom: "24px",
  left: "50%",
  transform: "translateX(-50%)",
  padding: "12px 24px",
  border: "1px solid white",
  borderRadius: "4px",
  background: "rgba(0, 0, 0, 0.1)",
  color: "white",
  font: "normal 0.8125rem sans-serif",
  outline: "none",
  zIndex: 99999,
  cursor: "pointer"
};
Y.forwardRef(
  ({
    style: c = qs,
    sessionInit: e = {
      domOverlay: typeof document < "u" ? { root: document.body } : void 0,
      optionalFeatures: ["hit-test", "dom-overlay", "dom-overlay-for-handheld-ar"]
    },
    children: i,
    ...a
  }, n) => /* @__PURE__ */ Y.createElement(ao, {
    ...a,
    ref: n,
    mode: "AR",
    style: c,
    sessionInit: e
  }, i)
);
Y.forwardRef(
  ({
    style: c = qs,
    sessionInit: e = { optionalFeatures: ["local-floor", "bounded-floor", "hand-tracking", "layers"] },
    children: i,
    ...a
  }, n) => /* @__PURE__ */ Y.createElement(ao, {
    ...a,
    ref: n,
    mode: "VR",
    style: c,
    sessionInit: e
  }, i)
);
function Oe(c = (i) => i, e) {
  const i = Y.useContext(Ys);
  if (!i)
    throw new Error("useXR must be used within an <XR /> component!");
  return i(c, e);
}
function Vo(c, e) {
  if (e === Oa)
    return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."), c;
  if (e === Ii || e === Is) {
    let i = c.getIndex();
    if (i === null) {
      const r = [], s = c.getAttribute("position");
      if (s !== void 0) {
        for (let o = 0; o < s.count; o++)
          r.push(o);
        c.setIndex(r), i = c.getIndex();
      } else
        return console.error(
          "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."
        ), c;
    }
    const a = i.count - 2, n = [];
    if (i)
      if (e === Ii)
        for (let r = 1; r <= a; r++)
          n.push(i.getX(0)), n.push(i.getX(r)), n.push(i.getX(r + 1));
      else
        for (let r = 0; r < a; r++)
          r % 2 === 0 ? (n.push(i.getX(r)), n.push(i.getX(r + 1)), n.push(i.getX(r + 2))) : (n.push(i.getX(r + 2)), n.push(i.getX(r + 1)), n.push(i.getX(r)));
    n.length / 3 !== a && console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");
    const t = c.clone();
    return t.setIndex(n), t.clearGroups(), t;
  } else
    return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:", e), c;
}
const ql = parseInt(no.replace(/\D+/g, ""));
class Js extends Na {
  constructor(e) {
    super(e), this.dracoLoader = null, this.ktx2Loader = null, this.meshoptDecoder = null, this.pluginCallbacks = [], this.register(function(i) {
      return new ec(i);
    }), this.register(function(i) {
      return new lc(i);
    }), this.register(function(i) {
      return new cc(i);
    }), this.register(function(i) {
      return new uc(i);
    }), this.register(function(i) {
      return new nc(i);
    }), this.register(function(i) {
      return new rc(i);
    }), this.register(function(i) {
      return new ic(i);
    }), this.register(function(i) {
      return new oc(i);
    }), this.register(function(i) {
      return new $l(i);
    }), this.register(function(i) {
      return new sc(i);
    }), this.register(function(i) {
      return new tc(i);
    }), this.register(function(i) {
      return new ac(i);
    }), this.register(function(i) {
      return new Zl(i);
    }), this.register(function(i) {
      return new fc(i);
    }), this.register(function(i) {
      return new dc(i);
    });
  }
  load(e, i, a, n) {
    const t = this;
    let r;
    this.resourcePath !== "" ? r = this.resourcePath : this.path !== "" ? r = this.path : r = on.extractUrlBase(e), this.manager.itemStart(e);
    const s = function(l) {
      n ? n(l) : console.error(l), t.manager.itemError(e), t.manager.itemEnd(e);
    }, o = new Bs(this.manager);
    o.setPath(this.path), o.setResponseType("arraybuffer"), o.setRequestHeader(this.requestHeader), o.setWithCredentials(this.withCredentials), o.load(
      e,
      function(l) {
        try {
          t.parse(
            l,
            r,
            function(u) {
              i(u), t.manager.itemEnd(e);
            },
            s
          );
        } catch (u) {
          s(u);
        }
      },
      a,
      s
    );
  }
  setDRACOLoader(e) {
    return this.dracoLoader = e, this;
  }
  setDDSLoader() {
    throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".');
  }
  setKTX2Loader(e) {
    return this.ktx2Loader = e, this;
  }
  setMeshoptDecoder(e) {
    return this.meshoptDecoder = e, this;
  }
  register(e) {
    return this.pluginCallbacks.indexOf(e) === -1 && this.pluginCallbacks.push(e), this;
  }
  unregister(e) {
    return this.pluginCallbacks.indexOf(e) !== -1 && this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e), 1), this;
  }
  parse(e, i, a, n) {
    let t;
    const r = {}, s = {};
    if (typeof e == "string")
      t = JSON.parse(e);
    else if (e instanceof ArrayBuffer)
      if (on.decodeText(new Uint8Array(e.slice(0, 4))) === Zs) {
        try {
          r[Se.KHR_BINARY_GLTF] = new hc(e);
        } catch (u) {
          n && n(u);
          return;
        }
        t = JSON.parse(r[Se.KHR_BINARY_GLTF].content);
      } else
        t = JSON.parse(on.decodeText(new Uint8Array(e)));
    else
      t = e;
    if (t.asset === void 0 || t.asset.version[0] < 2) {
      n && n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));
      return;
    }
    const o = new Ec(t, {
      path: i || this.resourcePath || "",
      crossOrigin: this.crossOrigin,
      requestHeader: this.requestHeader,
      manager: this.manager,
      ktx2Loader: this.ktx2Loader,
      meshoptDecoder: this.meshoptDecoder
    });
    o.fileLoader.setRequestHeader(this.requestHeader);
    for (let l = 0; l < this.pluginCallbacks.length; l++) {
      const u = this.pluginCallbacks[l](o);
      s[u.name] = u, r[u.name] = !0;
    }
    if (t.extensionsUsed)
      for (let l = 0; l < t.extensionsUsed.length; ++l) {
        const u = t.extensionsUsed[l], f = t.extensionsRequired || [];
        switch (u) {
          case Se.KHR_MATERIALS_UNLIT:
            r[u] = new Ql();
            break;
          case Se.KHR_DRACO_MESH_COMPRESSION:
            r[u] = new pc(t, this.dracoLoader);
            break;
          case Se.KHR_TEXTURE_TRANSFORM:
            r[u] = new mc();
            break;
          case Se.KHR_MESH_QUANTIZATION:
            r[u] = new gc();
            break;
          default:
            f.indexOf(u) >= 0 && s[u] === void 0 && console.warn('THREE.GLTFLoader: Unknown extension "' + u + '".');
        }
      }
    o.setExtensions(r), o.setPlugins(s), o.parse(a, n);
  }
  parseAsync(e, i) {
    const a = this;
    return new Promise(function(n, t) {
      a.parse(e, i, n, t);
    });
  }
}
function Jl() {
  let c = {};
  return {
    get: function(e) {
      return c[e];
    },
    add: function(e, i) {
      c[e] = i;
    },
    remove: function(e) {
      delete c[e];
    },
    removeAll: function() {
      c = {};
    }
  };
}
const Se = {
  KHR_BINARY_GLTF: "KHR_binary_glTF",
  KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
  KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
  KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
  KHR_MATERIALS_IOR: "KHR_materials_ior",
  KHR_MATERIALS_SHEEN: "KHR_materials_sheen",
  KHR_MATERIALS_SPECULAR: "KHR_materials_specular",
  KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
  KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence",
  KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy",
  KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
  KHR_MATERIALS_VOLUME: "KHR_materials_volume",
  KHR_TEXTURE_BASISU: "KHR_texture_basisu",
  KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
  KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
  KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength",
  EXT_TEXTURE_WEBP: "EXT_texture_webp",
  EXT_TEXTURE_AVIF: "EXT_texture_avif",
  EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression",
  EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing"
};
class Zl {
  constructor(e) {
    this.parser = e, this.name = Se.KHR_LIGHTS_PUNCTUAL, this.cache = { refs: {}, uses: {} };
  }
  _markDefs() {
    const e = this.parser, i = this.parser.json.nodes || [];
    for (let a = 0, n = i.length; a < n; a++) {
      const t = i[a];
      t.extensions && t.extensions[this.name] && t.extensions[this.name].light !== void 0 && e._addNodeRef(this.cache, t.extensions[this.name].light);
    }
  }
  _loadLight(e) {
    const i = this.parser, a = "light:" + e;
    let n = i.cache.get(a);
    if (n)
      return n;
    const t = i.json, o = ((t.extensions && t.extensions[this.name] || {}).lights || [])[e];
    let l;
    const u = new mt(16777215);
    o.color !== void 0 && u.fromArray(o.color);
    const f = o.range !== void 0 ? o.range : 0;
    switch (o.type) {
      case "directional":
        l = new ja(u), l.target.position.set(0, 0, -1), l.add(l.target);
        break;
      case "point":
        l = new za(u), l.distance = f;
        break;
      case "spot":
        l = new Ga(u), l.distance = f, o.spot = o.spot || {}, o.spot.innerConeAngle = o.spot.innerConeAngle !== void 0 ? o.spot.innerConeAngle : 0, o.spot.outerConeAngle = o.spot.outerConeAngle !== void 0 ? o.spot.outerConeAngle : Math.PI / 4, l.angle = o.spot.outerConeAngle, l.penumbra = 1 - o.spot.innerConeAngle / o.spot.outerConeAngle, l.target.position.set(0, 0, -1), l.add(l.target);
        break;
      default:
        throw new Error("THREE.GLTFLoader: Unexpected light type: " + o.type);
    }
    return l.position.set(0, 0, 0), l.decay = 2, jt(l, o), o.intensity !== void 0 && (l.intensity = o.intensity), l.name = i.createUniqueName(o.name || "light_" + e), n = Promise.resolve(l), i.cache.add(a, n), n;
  }
  getDependency(e, i) {
    if (e === "light")
      return this._loadLight(i);
  }
  createNodeAttachment(e) {
    const i = this, a = this.parser, t = a.json.nodes[e], s = (t.extensions && t.extensions[this.name] || {}).light;
    return s === void 0 ? null : this._loadLight(s).then(function(o) {
      return a._getNodeRef(i.cache, s, o);
    });
  }
}
class Ql {
  constructor() {
    this.name = Se.KHR_MATERIALS_UNLIT;
  }
  getMaterialType() {
    return Vt;
  }
  extendParams(e, i, a) {
    const n = [];
    e.color = new mt(1, 1, 1), e.opacity = 1;
    const t = i.pbrMetallicRoughness;
    if (t) {
      if (Array.isArray(t.baseColorFactor)) {
        const r = t.baseColorFactor;
        e.color.fromArray(r), e.opacity = r[3];
      }
      t.baseColorTexture !== void 0 && n.push(a.assignTexture(e, "map", t.baseColorTexture, 3001));
    }
    return Promise.all(n);
  }
}
class $l {
  constructor(e) {
    this.parser = e, this.name = Se.KHR_MATERIALS_EMISSIVE_STRENGTH;
  }
  extendMaterialParams(e, i) {
    const n = this.parser.json.materials[e];
    if (!n.extensions || !n.extensions[this.name])
      return Promise.resolve();
    const t = n.extensions[this.name].emissiveStrength;
    return t !== void 0 && (i.emissiveIntensity = t), Promise.resolve();
  }
}
class ec {
  constructor(e) {
    this.parser = e, this.name = Se.KHR_MATERIALS_CLEARCOAT;
  }
  getMaterialType(e) {
    const a = this.parser.json.materials[e];
    return !a.extensions || !a.extensions[this.name] ? null : Dt;
  }
  extendMaterialParams(e, i) {
    const a = this.parser, n = a.json.materials[e];
    if (!n.extensions || !n.extensions[this.name])
      return Promise.resolve();
    const t = [], r = n.extensions[this.name];
    if (r.clearcoatFactor !== void 0 && (i.clearcoat = r.clearcoatFactor), r.clearcoatTexture !== void 0 && t.push(a.assignTexture(i, "clearcoatMap", r.clearcoatTexture)), r.clearcoatRoughnessFactor !== void 0 && (i.clearcoatRoughness = r.clearcoatRoughnessFactor), r.clearcoatRoughnessTexture !== void 0 && t.push(a.assignTexture(i, "clearcoatRoughnessMap", r.clearcoatRoughnessTexture)), r.clearcoatNormalTexture !== void 0 && (t.push(a.assignTexture(i, "clearcoatNormalMap", r.clearcoatNormalTexture)), r.clearcoatNormalTexture.scale !== void 0)) {
      const s = r.clearcoatNormalTexture.scale;
      i.clearcoatNormalScale = new Ee(s, s);
    }
    return Promise.all(t);
  }
}
class tc {
  constructor(e) {
    this.parser = e, this.name = Se.KHR_MATERIALS_IRIDESCENCE;
  }
  getMaterialType(e) {
    const a = this.parser.json.materials[e];
    return !a.extensions || !a.extensions[this.name] ? null : Dt;
  }
  extendMaterialParams(e, i) {
    const a = this.parser, n = a.json.materials[e];
    if (!n.extensions || !n.extensions[this.name])
      return Promise.resolve();
    const t = [], r = n.extensions[this.name];
    return r.iridescenceFactor !== void 0 && (i.iridescence = r.iridescenceFactor), r.iridescenceTexture !== void 0 && t.push(a.assignTexture(i, "iridescenceMap", r.iridescenceTexture)), r.iridescenceIor !== void 0 && (i.iridescenceIOR = r.iridescenceIor), i.iridescenceThicknessRange === void 0 && (i.iridescenceThicknessRange = [100, 400]), r.iridescenceThicknessMinimum !== void 0 && (i.iridescenceThicknessRange[0] = r.iridescenceThicknessMinimum), r.iridescenceThicknessMaximum !== void 0 && (i.iridescenceThicknessRange[1] = r.iridescenceThicknessMaximum), r.iridescenceThicknessTexture !== void 0 && t.push(
      a.assignTexture(i, "iridescenceThicknessMap", r.iridescenceThicknessTexture)
    ), Promise.all(t);
  }
}
class nc {
  constructor(e) {
    this.parser = e, this.name = Se.KHR_MATERIALS_SHEEN;
  }
  getMaterialType(e) {
    const a = this.parser.json.materials[e];
    return !a.extensions || !a.extensions[this.name] ? null : Dt;
  }
  extendMaterialParams(e, i) {
    const a = this.parser, n = a.json.materials[e];
    if (!n.extensions || !n.extensions[this.name])
      return Promise.resolve();
    const t = [];
    i.sheenColor = new mt(0, 0, 0), i.sheenRoughness = 0, i.sheen = 1;
    const r = n.extensions[this.name];
    return r.sheenColorFactor !== void 0 && i.sheenColor.fromArray(r.sheenColorFactor), r.sheenRoughnessFactor !== void 0 && (i.sheenRoughness = r.sheenRoughnessFactor), r.sheenColorTexture !== void 0 && t.push(a.assignTexture(i, "sheenColorMap", r.sheenColorTexture, 3001)), r.sheenRoughnessTexture !== void 0 && t.push(a.assignTexture(i, "sheenRoughnessMap", r.sheenRoughnessTexture)), Promise.all(t);
  }
}
class rc {
  constructor(e) {
    this.parser = e, this.name = Se.KHR_MATERIALS_TRANSMISSION;
  }
  getMaterialType(e) {
    const a = this.parser.json.materials[e];
    return !a.extensions || !a.extensions[this.name] ? null : Dt;
  }
  extendMaterialParams(e, i) {
    const a = this.parser, n = a.json.materials[e];
    if (!n.extensions || !n.extensions[this.name])
      return Promise.resolve();
    const t = [], r = n.extensions[this.name];
    return r.transmissionFactor !== void 0 && (i.transmission = r.transmissionFactor), r.transmissionTexture !== void 0 && t.push(a.assignTexture(i, "transmissionMap", r.transmissionTexture)), Promise.all(t);
  }
}
class ic {
  constructor(e) {
    this.parser = e, this.name = Se.KHR_MATERIALS_VOLUME;
  }
  getMaterialType(e) {
    const a = this.parser.json.materials[e];
    return !a.extensions || !a.extensions[this.name] ? null : Dt;
  }
  extendMaterialParams(e, i) {
    const a = this.parser, n = a.json.materials[e];
    if (!n.extensions || !n.extensions[this.name])
      return Promise.resolve();
    const t = [], r = n.extensions[this.name];
    i.thickness = r.thicknessFactor !== void 0 ? r.thicknessFactor : 0, r.thicknessTexture !== void 0 && t.push(a.assignTexture(i, "thicknessMap", r.thicknessTexture)), i.attenuationDistance = r.attenuationDistance || 1 / 0;
    const s = r.attenuationColor || [1, 1, 1];
    return i.attenuationColor = new mt(s[0], s[1], s[2]), Promise.all(t);
  }
}
class oc {
  constructor(e) {
    this.parser = e, this.name = Se.KHR_MATERIALS_IOR;
  }
  getMaterialType(e) {
    const a = this.parser.json.materials[e];
    return !a.extensions || !a.extensions[this.name] ? null : Dt;
  }
  extendMaterialParams(e, i) {
    const n = this.parser.json.materials[e];
    if (!n.extensions || !n.extensions[this.name])
      return Promise.resolve();
    const t = n.extensions[this.name];
    return i.ior = t.ior !== void 0 ? t.ior : 1.5, Promise.resolve();
  }
}
class sc {
  constructor(e) {
    this.parser = e, this.name = Se.KHR_MATERIALS_SPECULAR;
  }
  getMaterialType(e) {
    const a = this.parser.json.materials[e];
    return !a.extensions || !a.extensions[this.name] ? null : Dt;
  }
  extendMaterialParams(e, i) {
    const a = this.parser, n = a.json.materials[e];
    if (!n.extensions || !n.extensions[this.name])
      return Promise.resolve();
    const t = [], r = n.extensions[this.name];
    i.specularIntensity = r.specularFactor !== void 0 ? r.specularFactor : 1, r.specularTexture !== void 0 && t.push(a.assignTexture(i, "specularIntensityMap", r.specularTexture));
    const s = r.specularColorFactor || [1, 1, 1];
    return i.specularColor = new mt(s[0], s[1], s[2]), r.specularColorTexture !== void 0 && t.push(
      a.assignTexture(i, "specularColorMap", r.specularColorTexture, 3001)
      // sRGBEncoding
    ), Promise.all(t);
  }
}
class ac {
  constructor(e) {
    this.parser = e, this.name = Se.KHR_MATERIALS_ANISOTROPY;
  }
  getMaterialType(e) {
    const a = this.parser.json.materials[e];
    return !a.extensions || !a.extensions[this.name] ? null : Dt;
  }
  extendMaterialParams(e, i) {
    const a = this.parser, n = a.json.materials[e];
    if (!n.extensions || !n.extensions[this.name])
      return Promise.resolve();
    const t = [], r = n.extensions[this.name];
    return r.anisotropyStrength !== void 0 && (i.anisotropy = r.anisotropyStrength), r.anisotropyRotation !== void 0 && (i.anisotropyRotation = r.anisotropyRotation), r.anisotropyTexture !== void 0 && t.push(a.assignTexture(i, "anisotropyMap", r.anisotropyTexture)), Promise.all(t);
  }
}
class lc {
  constructor(e) {
    this.parser = e, this.name = Se.KHR_TEXTURE_BASISU;
  }
  loadTexture(e) {
    const i = this.parser, a = i.json, n = a.textures[e];
    if (!n.extensions || !n.extensions[this.name])
      return null;
    const t = n.extensions[this.name], r = i.options.ktx2Loader;
    if (!r) {
      if (a.extensionsRequired && a.extensionsRequired.indexOf(this.name) >= 0)
        throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");
      return null;
    }
    return i.loadTextureImage(e, t.source, r);
  }
}
class cc {
  constructor(e) {
    this.parser = e, this.name = Se.EXT_TEXTURE_WEBP, this.isSupported = null;
  }
  loadTexture(e) {
    const i = this.name, a = this.parser, n = a.json, t = n.textures[e];
    if (!t.extensions || !t.extensions[i])
      return null;
    const r = t.extensions[i], s = n.images[r.source];
    let o = a.textureLoader;
    if (s.uri) {
      const l = a.options.manager.getHandler(s.uri);
      l !== null && (o = l);
    }
    return this.detectSupport().then(function(l) {
      if (l)
        return a.loadTextureImage(e, r.source, o);
      if (n.extensionsRequired && n.extensionsRequired.indexOf(i) >= 0)
        throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");
      return a.loadTexture(e);
    });
  }
  detectSupport() {
    return this.isSupported || (this.isSupported = new Promise(function(e) {
      const i = new Image();
      i.src = "data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA", i.onload = i.onerror = function() {
        e(i.height === 1);
      };
    })), this.isSupported;
  }
}
class uc {
  constructor(e) {
    this.parser = e, this.name = Se.EXT_TEXTURE_AVIF, this.isSupported = null;
  }
  loadTexture(e) {
    const i = this.name, a = this.parser, n = a.json, t = n.textures[e];
    if (!t.extensions || !t.extensions[i])
      return null;
    const r = t.extensions[i], s = n.images[r.source];
    let o = a.textureLoader;
    if (s.uri) {
      const l = a.options.manager.getHandler(s.uri);
      l !== null && (o = l);
    }
    return this.detectSupport().then(function(l) {
      if (l)
        return a.loadTextureImage(e, r.source, o);
      if (n.extensionsRequired && n.extensionsRequired.indexOf(i) >= 0)
        throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");
      return a.loadTexture(e);
    });
  }
  detectSupport() {
    return this.isSupported || (this.isSupported = new Promise(function(e) {
      const i = new Image();
      i.src = "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=", i.onload = i.onerror = function() {
        e(i.height === 1);
      };
    })), this.isSupported;
  }
}
class fc {
  constructor(e) {
    this.name = Se.EXT_MESHOPT_COMPRESSION, this.parser = e;
  }
  loadBufferView(e) {
    const i = this.parser.json, a = i.bufferViews[e];
    if (a.extensions && a.extensions[this.name]) {
      const n = a.extensions[this.name], t = this.parser.getDependency("buffer", n.buffer), r = this.parser.options.meshoptDecoder;
      if (!r || !r.supported) {
        if (i.extensionsRequired && i.extensionsRequired.indexOf(this.name) >= 0)
          throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");
        return null;
      }
      return t.then(function(s) {
        const o = n.byteOffset || 0, l = n.byteLength || 0, u = n.count, f = n.byteStride, d = new Uint8Array(s, o, l);
        return r.decodeGltfBufferAsync ? r.decodeGltfBufferAsync(u, f, d, n.mode, n.filter).then(function(h) {
          return h.buffer;
        }) : r.ready.then(function() {
          const h = new ArrayBuffer(u * f);
          return r.decodeGltfBuffer(
            new Uint8Array(h),
            u,
            f,
            d,
            n.mode,
            n.filter
          ), h;
        });
      });
    } else
      return null;
  }
}
class dc {
  constructor(e) {
    this.name = Se.EXT_MESH_GPU_INSTANCING, this.parser = e;
  }
  createNodeMesh(e) {
    const i = this.parser.json, a = i.nodes[e];
    if (!a.extensions || !a.extensions[this.name] || a.mesh === void 0)
      return null;
    const n = i.meshes[a.mesh];
    for (const l of n.primitives)
      if (l.mode !== ct.TRIANGLES && l.mode !== ct.TRIANGLE_STRIP && l.mode !== ct.TRIANGLE_FAN && l.mode !== void 0)
        return null;
    const r = a.extensions[this.name].attributes, s = [], o = {};
    for (const l in r)
      s.push(
        this.parser.getDependency("accessor", r[l]).then((u) => (o[l] = u, o[l]))
      );
    return s.length < 1 ? null : (s.push(this.parser.createNodeMesh(e)), Promise.all(s).then((l) => {
      const u = l.pop(), f = u.isGroup ? u.children : [u], d = l[0].count, h = [];
      for (const m of f) {
        const g = new He(), p = new W(), x = new Os(), b = new W(1, 1, 1), y = new Ha(m.geometry, m.material, d);
        for (let v = 0; v < d; v++)
          o.TRANSLATION && p.fromBufferAttribute(o.TRANSLATION, v), o.ROTATION && x.fromBufferAttribute(o.ROTATION, v), o.SCALE && b.fromBufferAttribute(o.SCALE, v), y.setMatrixAt(v, g.compose(p, x, b));
        for (const v in o)
          v !== "TRANSLATION" && v !== "ROTATION" && v !== "SCALE" && m.geometry.setAttribute(v, o[v]);
        ro.prototype.copy.call(y, m), this.parser.assignFinalMaterial(y), h.push(y);
      }
      return u.isGroup ? (u.clear(), u.add(...h), u) : h[0];
    }));
  }
}
const Zs = "glTF", Gn = 12, Wo = { JSON: 1313821514, BIN: 5130562 };
class hc {
  constructor(e) {
    this.name = Se.KHR_BINARY_GLTF, this.content = null, this.body = null;
    const i = new DataView(e, 0, Gn);
    if (this.header = {
      magic: on.decodeText(new Uint8Array(e.slice(0, 4))),
      version: i.getUint32(4, !0),
      length: i.getUint32(8, !0)
    }, this.header.magic !== Zs)
      throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
    if (this.header.version < 2)
      throw new Error("THREE.GLTFLoader: Legacy binary file detected.");
    const a = this.header.length - Gn, n = new DataView(e, Gn);
    let t = 0;
    for (; t < a; ) {
      const r = n.getUint32(t, !0);
      t += 4;
      const s = n.getUint32(t, !0);
      if (t += 4, s === Wo.JSON) {
        const o = new Uint8Array(e, Gn + t, r);
        this.content = on.decodeText(o);
      } else if (s === Wo.BIN) {
        const o = Gn + t;
        this.body = e.slice(o, o + r);
      }
      t += r;
    }
    if (this.content === null)
      throw new Error("THREE.GLTFLoader: JSON content not found.");
  }
}
class pc {
  constructor(e, i) {
    if (!i)
      throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
    this.name = Se.KHR_DRACO_MESH_COMPRESSION, this.json = e, this.dracoLoader = i, this.dracoLoader.preload();
  }
  decodePrimitive(e, i) {
    const a = this.json, n = this.dracoLoader, t = e.extensions[this.name].bufferView, r = e.extensions[this.name].attributes, s = {}, o = {}, l = {};
    for (const u in r) {
      const f = Gi[u] || u.toLowerCase();
      s[f] = r[u];
    }
    for (const u in e.attributes) {
      const f = Gi[u] || u.toLowerCase();
      if (r[u] !== void 0) {
        const d = a.accessors[e.attributes[u]], h = Tn[d.componentType];
        l[f] = h.name, o[f] = d.normalized === !0;
      }
    }
    return i.getDependency("bufferView", t).then(function(u) {
      return new Promise(function(f) {
        n.decodeDracoFile(
          u,
          function(d) {
            for (const h in d.attributes) {
              const m = d.attributes[h], g = o[h];
              g !== void 0 && (m.normalized = g);
            }
            f(d);
          },
          s,
          l
        );
      });
    });
  }
}
class mc {
  constructor() {
    this.name = Se.KHR_TEXTURE_TRANSFORM;
  }
  extendTexture(e, i) {
    return (i.texCoord === void 0 || i.texCoord === e.channel) && i.offset === void 0 && i.rotation === void 0 && i.scale === void 0 || (e = e.clone(), i.texCoord !== void 0 && (e.channel = i.texCoord), i.offset !== void 0 && e.offset.fromArray(i.offset), i.rotation !== void 0 && (e.rotation = i.rotation), i.scale !== void 0 && e.repeat.fromArray(i.scale), e.needsUpdate = !0), e;
  }
}
class gc {
  constructor() {
    this.name = Se.KHR_MESH_QUANTIZATION;
  }
}
class Qs extends ml {
  constructor(e, i, a, n) {
    super(e, i, a, n);
  }
  copySampleValue_(e) {
    const i = this.resultBuffer, a = this.sampleValues, n = this.valueSize, t = e * n * 3 + n;
    for (let r = 0; r !== n; r++)
      i[r] = a[t + r];
    return i;
  }
  interpolate_(e, i, a, n) {
    const t = this.resultBuffer, r = this.sampleValues, s = this.valueSize, o = s * 2, l = s * 3, u = n - i, f = (a - i) / u, d = f * f, h = d * f, m = e * l, g = m - l, p = -2 * h + 3 * d, x = h - d, b = 1 - p, y = x - d + f;
    for (let v = 0; v !== s; v++) {
      const _ = r[g + v + s], w = r[g + v + o] * u, S = r[m + v + s], A = r[m + v] * u;
      t[v] = b * _ + y * w + p * S + x * A;
    }
    return t;
  }
}
const vc = new Os();
class yc extends Qs {
  interpolate_(e, i, a, n) {
    const t = super.interpolate_(e, i, a, n);
    return vc.fromArray(t).normalize().toArray(t), t;
  }
}
const ct = {
  POINTS: 0,
  LINES: 1,
  LINE_LOOP: 2,
  LINE_STRIP: 3,
  TRIANGLES: 4,
  TRIANGLE_STRIP: 5,
  TRIANGLE_FAN: 6
}, Tn = {
  5120: Int8Array,
  5121: Uint8Array,
  5122: Int16Array,
  5123: Uint16Array,
  5125: Uint32Array,
  5126: Float32Array
}, Xo = {
  9728: Ja,
  9729: An,
  9984: qa,
  9985: Ya,
  9986: Ka,
  9987: Ns
}, Ko = {
  33071: Qa,
  33648: Za,
  10497: Bi
}, pi = {
  SCALAR: 1,
  VEC2: 2,
  VEC3: 3,
  VEC4: 4,
  MAT2: 4,
  MAT3: 9,
  MAT4: 16
}, Gi = {
  POSITION: "position",
  NORMAL: "normal",
  TANGENT: "tangent",
  // uv => uv1, 4 uv channels
  // https://github.com/mrdoob/three.js/pull/25943
  // https://github.com/mrdoob/three.js/pull/25788
  ...ql >= 152 ? {
    TEXCOORD_0: "uv",
    TEXCOORD_1: "uv1",
    TEXCOORD_2: "uv2",
    TEXCOORD_3: "uv3"
  } : {
    TEXCOORD_0: "uv",
    TEXCOORD_1: "uv2"
  },
  COLOR_0: "color",
  WEIGHTS_0: "skinWeight",
  JOINTS_0: "skinIndex"
}, Gt = {
  scale: "scale",
  translation: "position",
  rotation: "quaternion",
  weights: "morphTargetInfluences"
}, xc = {
  CUBICSPLINE: void 0,
  // We use a custom interpolant (GLTFCubicSplineInterpolation) for CUBICSPLINE tracks. Each
  // keyframe track will be initialized with a default interpolation type, then modified.
  LINEAR: js,
  STEP: ul
}, mi = {
  OPAQUE: "OPAQUE",
  MASK: "MASK",
  BLEND: "BLEND"
};
function bc(c) {
  return c.DefaultMaterial === void 0 && (c.DefaultMaterial = new io({
    color: 16777215,
    emissive: 0,
    metalness: 1,
    roughness: 1,
    transparent: !1,
    depthTest: !0,
    side: En
  })), c.DefaultMaterial;
}
function Zt(c, e, i) {
  for (const a in i.extensions)
    c[a] === void 0 && (e.userData.gltfExtensions = e.userData.gltfExtensions || {}, e.userData.gltfExtensions[a] = i.extensions[a]);
}
function jt(c, e) {
  e.extras !== void 0 && (typeof e.extras == "object" ? Object.assign(c.userData, e.extras) : console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + e.extras));
}
function _c(c, e, i) {
  let a = !1, n = !1, t = !1;
  for (let l = 0, u = e.length; l < u; l++) {
    const f = e[l];
    if (f.POSITION !== void 0 && (a = !0), f.NORMAL !== void 0 && (n = !0), f.COLOR_0 !== void 0 && (t = !0), a && n && t)
      break;
  }
  if (!a && !n && !t)
    return Promise.resolve(c);
  const r = [], s = [], o = [];
  for (let l = 0, u = e.length; l < u; l++) {
    const f = e[l];
    if (a) {
      const d = f.POSITION !== void 0 ? i.getDependency("accessor", f.POSITION) : c.attributes.position;
      r.push(d);
    }
    if (n) {
      const d = f.NORMAL !== void 0 ? i.getDependency("accessor", f.NORMAL) : c.attributes.normal;
      s.push(d);
    }
    if (t) {
      const d = f.COLOR_0 !== void 0 ? i.getDependency("accessor", f.COLOR_0) : c.attributes.color;
      o.push(d);
    }
  }
  return Promise.all([
    Promise.all(r),
    Promise.all(s),
    Promise.all(o)
  ]).then(function(l) {
    const u = l[0], f = l[1], d = l[2];
    return a && (c.morphAttributes.position = u), n && (c.morphAttributes.normal = f), t && (c.morphAttributes.color = d), c.morphTargetsRelative = !0, c;
  });
}
function Sc(c, e) {
  if (c.updateMorphTargets(), e.weights !== void 0)
    for (let i = 0, a = e.weights.length; i < a; i++)
      c.morphTargetInfluences[i] = e.weights[i];
  if (e.extras && Array.isArray(e.extras.targetNames)) {
    const i = e.extras.targetNames;
    if (c.morphTargetInfluences.length === i.length) {
      c.morphTargetDictionary = {};
      for (let a = 0, n = i.length; a < n; a++)
        c.morphTargetDictionary[i[a]] = a;
    } else
      console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.");
  }
}
function wc(c) {
  let e;
  const i = c.extensions && c.extensions[Se.KHR_DRACO_MESH_COMPRESSION];
  if (i ? e = "draco:" + i.bufferView + ":" + i.indices + ":" + gi(i.attributes) : e = c.indices + ":" + gi(c.attributes) + ":" + c.mode, c.targets !== void 0)
    for (let a = 0, n = c.targets.length; a < n; a++)
      e += ":" + gi(c.targets[a]);
  return e;
}
function gi(c) {
  let e = "";
  const i = Object.keys(c).sort();
  for (let a = 0, n = i.length; a < n; a++)
    e += i[a] + ":" + c[i[a]] + ";";
  return e;
}
function zi(c) {
  switch (c) {
    case Int8Array:
      return 1 / 127;
    case Uint8Array:
      return 1 / 255;
    case Int16Array:
      return 1 / 32767;
    case Uint16Array:
      return 1 / 65535;
    default:
      throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.");
  }
}
function Tc(c) {
  return c.search(/\.jpe?g($|\?)/i) > 0 || c.search(/^data\:image\/jpeg/) === 0 ? "image/jpeg" : c.search(/\.webp($|\?)/i) > 0 || c.search(/^data\:image\/webp/) === 0 ? "image/webp" : "image/png";
}
const Ac = new He();
class Ec {
  constructor(e = {}, i = {}) {
    this.json = e, this.extensions = {}, this.plugins = {}, this.options = i, this.cache = new Jl(), this.associations = /* @__PURE__ */ new Map(), this.primitiveCache = {}, this.nodeCache = {}, this.meshCache = { refs: {}, uses: {} }, this.cameraCache = { refs: {}, uses: {} }, this.lightCache = { refs: {}, uses: {} }, this.sourceCache = {}, this.textureCache = {}, this.nodeNamesUsed = {};
    let a = !1, n = !1, t = -1;
    typeof navigator < "u" && typeof navigator.userAgent < "u" && (a = /^((?!chrome|android).)*safari/i.test(navigator.userAgent) === !0, n = navigator.userAgent.indexOf("Firefox") > -1, t = n ? navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1] : -1), typeof createImageBitmap > "u" || a || n && t < 98 ? this.textureLoader = new Va(this.options.manager) : this.textureLoader = new Wa(this.options.manager), this.textureLoader.setCrossOrigin(this.options.crossOrigin), this.textureLoader.setRequestHeader(this.options.requestHeader), this.fileLoader = new Bs(this.options.manager), this.fileLoader.setResponseType("arraybuffer"), this.options.crossOrigin === "use-credentials" && this.fileLoader.setWithCredentials(!0);
  }
  setExtensions(e) {
    this.extensions = e;
  }
  setPlugins(e) {
    this.plugins = e;
  }
  parse(e, i) {
    const a = this, n = this.json, t = this.extensions;
    this.cache.removeAll(), this.nodeCache = {}, this._invokeAll(function(r) {
      return r._markDefs && r._markDefs();
    }), Promise.all(
      this._invokeAll(function(r) {
        return r.beforeRoot && r.beforeRoot();
      })
    ).then(function() {
      return Promise.all([
        a.getDependencies("scene"),
        a.getDependencies("animation"),
        a.getDependencies("camera")
      ]);
    }).then(function(r) {
      const s = {
        scene: r[0][n.scene || 0],
        scenes: r[0],
        animations: r[1],
        cameras: r[2],
        asset: n.asset,
        parser: a,
        userData: {}
      };
      Zt(t, s, n), jt(s, n), Promise.all(
        a._invokeAll(function(o) {
          return o.afterRoot && o.afterRoot(s);
        })
      ).then(function() {
        e(s);
      });
    }).catch(i);
  }
  /**
   * Marks the special nodes/meshes in json for efficient parse.
   */
  _markDefs() {
    const e = this.json.nodes || [], i = this.json.skins || [], a = this.json.meshes || [];
    for (let n = 0, t = i.length; n < t; n++) {
      const r = i[n].joints;
      for (let s = 0, o = r.length; s < o; s++)
        e[r[s]].isBone = !0;
    }
    for (let n = 0, t = e.length; n < t; n++) {
      const r = e[n];
      r.mesh !== void 0 && (this._addNodeRef(this.meshCache, r.mesh), r.skin !== void 0 && (a[r.mesh].isSkinnedMesh = !0)), r.camera !== void 0 && this._addNodeRef(this.cameraCache, r.camera);
    }
  }
  /**
   * Counts references to shared node / Object3D resources. These resources
   * can be reused, or "instantiated", at multiple nodes in the scene
   * hierarchy. Mesh, Camera, and Light instances are instantiated and must
   * be marked. Non-scenegraph resources (like Materials, Geometries, and
   * Textures) can be reused directly and are not marked here.
   *
   * Example: CesiumMilkTruck sample model reuses "Wheel" meshes.
   */
  _addNodeRef(e, i) {
    i !== void 0 && (e.refs[i] === void 0 && (e.refs[i] = e.uses[i] = 0), e.refs[i]++);
  }
  /** Returns a reference to a shared resource, cloning it if necessary. */
  _getNodeRef(e, i, a) {
    if (e.refs[i] <= 1)
      return a;
    const n = a.clone(), t = (r, s) => {
      const o = this.associations.get(r);
      o != null && this.associations.set(s, o);
      for (const [l, u] of r.children.entries())
        t(u, s.children[l]);
    };
    return t(a, n), n.name += "_instance_" + e.uses[i]++, n;
  }
  _invokeOne(e) {
    const i = Object.values(this.plugins);
    i.push(this);
    for (let a = 0; a < i.length; a++) {
      const n = e(i[a]);
      if (n)
        return n;
    }
    return null;
  }
  _invokeAll(e) {
    const i = Object.values(this.plugins);
    i.unshift(this);
    const a = [];
    for (let n = 0; n < i.length; n++) {
      const t = e(i[n]);
      t && a.push(t);
    }
    return a;
  }
  /**
   * Requests the specified dependency asynchronously, with caching.
   * @param {string} type
   * @param {number} index
   * @return {Promise<Object3D|Material|THREE.Texture|AnimationClip|ArrayBuffer|Object>}
   */
  getDependency(e, i) {
    const a = e + ":" + i;
    let n = this.cache.get(a);
    if (!n) {
      switch (e) {
        case "scene":
          n = this.loadScene(i);
          break;
        case "node":
          n = this._invokeOne(function(t) {
            return t.loadNode && t.loadNode(i);
          });
          break;
        case "mesh":
          n = this._invokeOne(function(t) {
            return t.loadMesh && t.loadMesh(i);
          });
          break;
        case "accessor":
          n = this.loadAccessor(i);
          break;
        case "bufferView":
          n = this._invokeOne(function(t) {
            return t.loadBufferView && t.loadBufferView(i);
          });
          break;
        case "buffer":
          n = this.loadBuffer(i);
          break;
        case "material":
          n = this._invokeOne(function(t) {
            return t.loadMaterial && t.loadMaterial(i);
          });
          break;
        case "texture":
          n = this._invokeOne(function(t) {
            return t.loadTexture && t.loadTexture(i);
          });
          break;
        case "skin":
          n = this.loadSkin(i);
          break;
        case "animation":
          n = this._invokeOne(function(t) {
            return t.loadAnimation && t.loadAnimation(i);
          });
          break;
        case "camera":
          n = this.loadCamera(i);
          break;
        default:
          if (n = this._invokeOne(function(t) {
            return t != this && t.getDependency && t.getDependency(e, i);
          }), !n)
            throw new Error("Unknown type: " + e);
          break;
      }
      this.cache.add(a, n);
    }
    return n;
  }
  /**
   * Requests all dependencies of the specified type asynchronously, with caching.
   * @param {string} type
   * @return {Promise<Array<Object>>}
   */
  getDependencies(e) {
    let i = this.cache.get(e);
    if (!i) {
      const a = this, n = this.json[e + (e === "mesh" ? "es" : "s")] || [];
      i = Promise.all(
        n.map(function(t, r) {
          return a.getDependency(e, r);
        })
      ), this.cache.add(e, i);
    }
    return i;
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#buffers-and-buffer-views
   * @param {number} bufferIndex
   * @return {Promise<ArrayBuffer>}
   */
  loadBuffer(e) {
    const i = this.json.buffers[e], a = this.fileLoader;
    if (i.type && i.type !== "arraybuffer")
      throw new Error("THREE.GLTFLoader: " + i.type + " buffer type is not supported.");
    if (i.uri === void 0 && e === 0)
      return Promise.resolve(this.extensions[Se.KHR_BINARY_GLTF].body);
    const n = this.options;
    return new Promise(function(t, r) {
      a.load(on.resolveURL(i.uri, n.path), t, void 0, function() {
        r(new Error('THREE.GLTFLoader: Failed to load buffer "' + i.uri + '".'));
      });
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#buffers-and-buffer-views
   * @param {number} bufferViewIndex
   * @return {Promise<ArrayBuffer>}
   */
  loadBufferView(e) {
    const i = this.json.bufferViews[e];
    return this.getDependency("buffer", i.buffer).then(function(a) {
      const n = i.byteLength || 0, t = i.byteOffset || 0;
      return a.slice(t, t + n);
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#accessors
   * @param {number} accessorIndex
   * @return {Promise<BufferAttribute|InterleavedBufferAttribute>}
   */
  loadAccessor(e) {
    const i = this, a = this.json, n = this.json.accessors[e];
    if (n.bufferView === void 0 && n.sparse === void 0) {
      const r = pi[n.type], s = Tn[n.componentType], o = n.normalized === !0, l = new s(n.count * r);
      return Promise.resolve(new Qn(l, r, o));
    }
    const t = [];
    return n.bufferView !== void 0 ? t.push(this.getDependency("bufferView", n.bufferView)) : t.push(null), n.sparse !== void 0 && (t.push(this.getDependency("bufferView", n.sparse.indices.bufferView)), t.push(this.getDependency("bufferView", n.sparse.values.bufferView))), Promise.all(t).then(function(r) {
      const s = r[0], o = pi[n.type], l = Tn[n.componentType], u = l.BYTES_PER_ELEMENT, f = u * o, d = n.byteOffset || 0, h = n.bufferView !== void 0 ? a.bufferViews[n.bufferView].byteStride : void 0, m = n.normalized === !0;
      let g, p;
      if (h && h !== f) {
        const x = Math.floor(d / h), b = "InterleavedBuffer:" + n.bufferView + ":" + n.componentType + ":" + x + ":" + n.count;
        let y = i.cache.get(b);
        y || (g = new l(s, x * h, n.count * h / u), y = new Xa(g, h / u), i.cache.add(b, y)), p = new nn(
          y,
          o,
          d % h / u,
          m
        );
      } else
        s === null ? g = new l(n.count * o) : g = new l(s, d, n.count * o), p = new Qn(g, o, m);
      if (n.sparse !== void 0) {
        const x = pi.SCALAR, b = Tn[n.sparse.indices.componentType], y = n.sparse.indices.byteOffset || 0, v = n.sparse.values.byteOffset || 0, _ = new b(
          r[1],
          y,
          n.sparse.count * x
        ), w = new l(r[2], v, n.sparse.count * o);
        s !== null && (p = new Qn(
          p.array.slice(),
          p.itemSize,
          p.normalized
        ));
        for (let S = 0, A = _.length; S < A; S++) {
          const C = _[S];
          if (p.setX(C, w[S * o]), o >= 2 && p.setY(C, w[S * o + 1]), o >= 3 && p.setZ(C, w[S * o + 2]), o >= 4 && p.setW(C, w[S * o + 3]), o >= 5)
            throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.");
        }
      }
      return p;
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#textures
   * @param {number} textureIndex
   * @return {Promise<THREE.Texture|null>}
   */
  loadTexture(e) {
    const i = this.json, a = this.options, t = i.textures[e].source, r = i.images[t];
    let s = this.textureLoader;
    if (r.uri) {
      const o = a.manager.getHandler(r.uri);
      o !== null && (s = o);
    }
    return this.loadTextureImage(e, t, s);
  }
  loadTextureImage(e, i, a) {
    const n = this, t = this.json, r = t.textures[e], s = t.images[i], o = (s.uri || s.bufferView) + ":" + r.sampler;
    if (this.textureCache[o])
      return this.textureCache[o];
    const l = this.loadImageSource(i, a).then(function(u) {
      u.flipY = !1, u.name = r.name || s.name || "", u.name === "" && typeof s.uri == "string" && s.uri.startsWith("data:image/") === !1 && (u.name = s.uri);
      const d = (t.samplers || {})[r.sampler] || {};
      return u.magFilter = Xo[d.magFilter] || An, u.minFilter = Xo[d.minFilter] || Ns, u.wrapS = Ko[d.wrapS] || Bi, u.wrapT = Ko[d.wrapT] || Bi, n.associations.set(u, { textures: e }), u;
    }).catch(function() {
      return null;
    });
    return this.textureCache[o] = l, l;
  }
  loadImageSource(e, i) {
    const a = this, n = this.json, t = this.options;
    if (this.sourceCache[e] !== void 0)
      return this.sourceCache[e].then((f) => f.clone());
    const r = n.images[e], s = self.URL || self.webkitURL;
    let o = r.uri || "", l = !1;
    if (r.bufferView !== void 0)
      o = a.getDependency("bufferView", r.bufferView).then(function(f) {
        l = !0;
        const d = new Blob([f], { type: r.mimeType });
        return o = s.createObjectURL(d), o;
      });
    else if (r.uri === void 0)
      throw new Error("THREE.GLTFLoader: Image " + e + " is missing URI and bufferView");
    const u = Promise.resolve(o).then(function(f) {
      return new Promise(function(d, h) {
        let m = d;
        i.isImageBitmapLoader === !0 && (m = function(g) {
          const p = new Oi(g);
          p.needsUpdate = !0, d(p);
        }), i.load(on.resolveURL(f, t.path), m, void 0, h);
      });
    }).then(function(f) {
      return l === !0 && s.revokeObjectURL(o), f.userData.mimeType = r.mimeType || Tc(r.uri), f;
    }).catch(function(f) {
      throw console.error("THREE.GLTFLoader: Couldn't load texture", o), f;
    });
    return this.sourceCache[e] = u, u;
  }
  /**
   * Asynchronously assigns a texture to the given material parameters.
   * @param {Object} materialParams
   * @param {string} mapName
   * @param {Object} mapDef
   * @return {Promise<Texture>}
   */
  assignTexture(e, i, a, n) {
    const t = this;
    return this.getDependency("texture", a.index).then(function(r) {
      if (!r)
        return null;
      if (a.texCoord !== void 0 && a.texCoord > 0 && (r = r.clone(), r.channel = a.texCoord), t.extensions[Se.KHR_TEXTURE_TRANSFORM]) {
        const s = a.extensions !== void 0 ? a.extensions[Se.KHR_TEXTURE_TRANSFORM] : void 0;
        if (s) {
          const o = t.associations.get(r);
          r = t.extensions[Se.KHR_TEXTURE_TRANSFORM].extendTexture(r, s), t.associations.set(r, o);
        }
      }
      return n !== void 0 && ("colorSpace" in r ? r.colorSpace = n === 3001 ? "srgb" : "srgb-linear" : r.encoding = n), e[i] = r, r;
    });
  }
  /**
   * Assigns final material to a Mesh, Line, or Points instance. The instance
   * already has a material (generated from the glTF material options alone)
   * but reuse of the same glTF material may require multiple threejs materials
   * to accommodate different primitive types, defines, etc. New materials will
   * be created if necessary, and reused from a cache.
   * @param  {Object3D} mesh Mesh, Line, or Points instance.
   */
  assignFinalMaterial(e) {
    const i = e.geometry;
    let a = e.material;
    const n = i.attributes.tangent === void 0, t = i.attributes.color !== void 0, r = i.attributes.normal === void 0;
    if (e.isPoints) {
      const s = "PointsMaterial:" + a.uuid;
      let o = this.cache.get(s);
      o || (o = new $a(), hi.prototype.copy.call(o, a), o.color.copy(a.color), o.map = a.map, o.sizeAttenuation = !1, this.cache.add(s, o)), a = o;
    } else if (e.isLine) {
      const s = "LineBasicMaterial:" + a.uuid;
      let o = this.cache.get(s);
      o || (o = new el(), hi.prototype.copy.call(o, a), o.color.copy(a.color), o.map = a.map, this.cache.add(s, o)), a = o;
    }
    if (n || t || r) {
      let s = "ClonedMaterial:" + a.uuid + ":";
      n && (s += "derivative-tangents:"), t && (s += "vertex-colors:"), r && (s += "flat-shading:");
      let o = this.cache.get(s);
      o || (o = a.clone(), t && (o.vertexColors = !0), r && (o.flatShading = !0), n && (o.normalScale && (o.normalScale.y *= -1), o.clearcoatNormalScale && (o.clearcoatNormalScale.y *= -1)), this.cache.add(s, o), this.associations.set(o, this.associations.get(a))), a = o;
    }
    e.material = a;
  }
  getMaterialType() {
    return io;
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#materials
   * @param {number} materialIndex
   * @return {Promise<Material>}
   */
  loadMaterial(e) {
    const i = this, a = this.json, n = this.extensions, t = a.materials[e];
    let r;
    const s = {}, o = t.extensions || {}, l = [];
    if (o[Se.KHR_MATERIALS_UNLIT]) {
      const f = n[Se.KHR_MATERIALS_UNLIT];
      r = f.getMaterialType(), l.push(f.extendParams(s, t, i));
    } else {
      const f = t.pbrMetallicRoughness || {};
      if (s.color = new mt(1, 1, 1), s.opacity = 1, Array.isArray(f.baseColorFactor)) {
        const d = f.baseColorFactor;
        s.color.fromArray(d), s.opacity = d[3];
      }
      f.baseColorTexture !== void 0 && l.push(i.assignTexture(s, "map", f.baseColorTexture, 3001)), s.metalness = f.metallicFactor !== void 0 ? f.metallicFactor : 1, s.roughness = f.roughnessFactor !== void 0 ? f.roughnessFactor : 1, f.metallicRoughnessTexture !== void 0 && (l.push(i.assignTexture(s, "metalnessMap", f.metallicRoughnessTexture)), l.push(i.assignTexture(s, "roughnessMap", f.metallicRoughnessTexture))), r = this._invokeOne(function(d) {
        return d.getMaterialType && d.getMaterialType(e);
      }), l.push(
        Promise.all(
          this._invokeAll(function(d) {
            return d.extendMaterialParams && d.extendMaterialParams(e, s);
          })
        )
      );
    }
    t.doubleSided === !0 && (s.side = oo);
    const u = t.alphaMode || mi.OPAQUE;
    if (u === mi.BLEND ? (s.transparent = !0, s.depthWrite = !1) : (s.transparent = !1, u === mi.MASK && (s.alphaTest = t.alphaCutoff !== void 0 ? t.alphaCutoff : 0.5)), t.normalTexture !== void 0 && r !== Vt && (l.push(i.assignTexture(s, "normalMap", t.normalTexture)), s.normalScale = new Ee(1, 1), t.normalTexture.scale !== void 0)) {
      const f = t.normalTexture.scale;
      s.normalScale.set(f, f);
    }
    return t.occlusionTexture !== void 0 && r !== Vt && (l.push(i.assignTexture(s, "aoMap", t.occlusionTexture)), t.occlusionTexture.strength !== void 0 && (s.aoMapIntensity = t.occlusionTexture.strength)), t.emissiveFactor !== void 0 && r !== Vt && (s.emissive = new mt().fromArray(t.emissiveFactor)), t.emissiveTexture !== void 0 && r !== Vt && l.push(i.assignTexture(s, "emissiveMap", t.emissiveTexture, 3001)), Promise.all(l).then(function() {
      const f = new r(s);
      return t.name && (f.name = t.name), jt(f, t), i.associations.set(f, { materials: e }), t.extensions && Zt(n, f, t), f;
    });
  }
  /** When Object3D instances are targeted by animation, they need unique names. */
  createUniqueName(e) {
    const i = tl.sanitizeNodeName(e || "");
    return i in this.nodeNamesUsed ? i + "_" + ++this.nodeNamesUsed[i] : (this.nodeNamesUsed[i] = 0, i);
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#geometry
   *
   * Creates BufferGeometries from primitives.
   *
   * @param {Array<GLTF.Primitive>} primitives
   * @return {Promise<Array<BufferGeometry>>}
   */
  loadGeometries(e) {
    const i = this, a = this.extensions, n = this.primitiveCache;
    function t(s) {
      return a[Se.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s, i).then(function(o) {
        return Yo(o, s, i);
      });
    }
    const r = [];
    for (let s = 0, o = e.length; s < o; s++) {
      const l = e[s], u = wc(l), f = n[u];
      if (f)
        r.push(f.promise);
      else {
        let d;
        l.extensions && l.extensions[Se.KHR_DRACO_MESH_COMPRESSION] ? d = t(l) : d = Yo(new Gs(), l, i), n[u] = { primitive: l, promise: d }, r.push(d);
      }
    }
    return Promise.all(r);
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#meshes
   * @param {number} meshIndex
   * @return {Promise<Group|Mesh|SkinnedMesh>}
   */
  loadMesh(e) {
    const i = this, a = this.json, n = this.extensions, t = a.meshes[e], r = t.primitives, s = [];
    for (let o = 0, l = r.length; o < l; o++) {
      const u = r[o].material === void 0 ? bc(this.cache) : this.getDependency("material", r[o].material);
      s.push(u);
    }
    return s.push(i.loadGeometries(r)), Promise.all(s).then(function(o) {
      const l = o.slice(0, o.length - 1), u = o[o.length - 1], f = [];
      for (let h = 0, m = u.length; h < m; h++) {
        const g = u[h], p = r[h];
        let x;
        const b = l[h];
        if (p.mode === ct.TRIANGLES || p.mode === ct.TRIANGLE_STRIP || p.mode === ct.TRIANGLE_FAN || p.mode === void 0)
          x = t.isSkinnedMesh === !0 ? new nl(g, b) : new gt(g, b), x.isSkinnedMesh === !0 && x.normalizeSkinWeights(), p.mode === ct.TRIANGLE_STRIP ? x.geometry = Vo(x.geometry, Is) : p.mode === ct.TRIANGLE_FAN && (x.geometry = Vo(x.geometry, Ii));
        else if (p.mode === ct.LINES)
          x = new rl(g, b);
        else if (p.mode === ct.LINE_STRIP)
          x = new il(g, b);
        else if (p.mode === ct.LINE_LOOP)
          x = new ol(g, b);
        else if (p.mode === ct.POINTS)
          x = new sl(g, b);
        else
          throw new Error("THREE.GLTFLoader: Primitive mode unsupported: " + p.mode);
        Object.keys(x.geometry.morphAttributes).length > 0 && Sc(x, t), x.name = i.createUniqueName(t.name || "mesh_" + e), jt(x, t), p.extensions && Zt(n, x, p), i.assignFinalMaterial(x), f.push(x);
      }
      for (let h = 0, m = f.length; h < m; h++)
        i.associations.set(f[h], {
          meshes: e,
          primitives: h
        });
      if (f.length === 1)
        return t.extensions && Zt(n, f[0], t), f[0];
      const d = new rn();
      t.extensions && Zt(n, d, t), i.associations.set(d, { meshes: e });
      for (let h = 0, m = f.length; h < m; h++)
        d.add(f[h]);
      return d;
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#cameras
   * @param {number} cameraIndex
   * @return {Promise<THREE.Camera>}
   */
  loadCamera(e) {
    let i;
    const a = this.json.cameras[e], n = a[a.type];
    if (!n) {
      console.warn("THREE.GLTFLoader: Missing camera parameters.");
      return;
    }
    return a.type === "perspective" ? i = new al(
      zs.radToDeg(n.yfov),
      n.aspectRatio || 1,
      n.znear || 1,
      n.zfar || 2e6
    ) : a.type === "orthographic" && (i = new ll(-n.xmag, n.xmag, n.ymag, -n.ymag, n.znear, n.zfar)), a.name && (i.name = this.createUniqueName(a.name)), jt(i, a), Promise.resolve(i);
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#skins
   * @param {number} skinIndex
   * @return {Promise<Skeleton>}
   */
  loadSkin(e) {
    const i = this.json.skins[e], a = [];
    for (let n = 0, t = i.joints.length; n < t; n++)
      a.push(this._loadNodeShallow(i.joints[n]));
    return i.inverseBindMatrices !== void 0 ? a.push(this.getDependency("accessor", i.inverseBindMatrices)) : a.push(null), Promise.all(a).then(function(n) {
      const t = n.pop(), r = n, s = [], o = [];
      for (let l = 0, u = r.length; l < u; l++) {
        const f = r[l];
        if (f) {
          s.push(f);
          const d = new He();
          t !== null && d.fromArray(t.array, l * 16), o.push(d);
        } else
          console.warn('THREE.GLTFLoader: Joint "%s" could not be found.', i.joints[l]);
      }
      return new cl(s, o);
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#animations
   * @param {number} animationIndex
   * @return {Promise<AnimationClip>}
   */
  loadAnimation(e) {
    const a = this.json.animations[e], n = a.name ? a.name : "animation_" + e, t = [], r = [], s = [], o = [], l = [];
    for (let u = 0, f = a.channels.length; u < f; u++) {
      const d = a.channels[u], h = a.samplers[d.sampler], m = d.target, g = m.node, p = a.parameters !== void 0 ? a.parameters[h.input] : h.input, x = a.parameters !== void 0 ? a.parameters[h.output] : h.output;
      m.node !== void 0 && (t.push(this.getDependency("node", g)), r.push(this.getDependency("accessor", p)), s.push(this.getDependency("accessor", x)), o.push(h), l.push(m));
    }
    return Promise.all([
      Promise.all(t),
      Promise.all(r),
      Promise.all(s),
      Promise.all(o),
      Promise.all(l)
    ]).then(function(u) {
      const f = u[0], d = u[1], h = u[2], m = u[3], g = u[4], p = [];
      for (let x = 0, b = f.length; x < b; x++) {
        const y = f[x], v = d[x], _ = h[x], w = m[x], S = g[x];
        if (y === void 0)
          continue;
        y.updateMatrix();
        let A;
        switch (Gt[S.path]) {
          case Gt.weights:
            A = pl;
            break;
          case Gt.rotation:
            A = Bo;
            break;
          case Gt.position:
          case Gt.scale:
          default:
            A = hl;
            break;
        }
        const C = y.name ? y.name : y.uuid, E = w.interpolation !== void 0 ? xc[w.interpolation] : js, F = [];
        Gt[S.path] === Gt.weights ? y.traverse(function(L) {
          L.morphTargetInfluences && F.push(L.name ? L.name : L.uuid);
        }) : F.push(C);
        let T = _.array;
        if (_.normalized) {
          const L = zi(T.constructor), U = new Float32Array(T.length);
          for (let O = 0, N = T.length; O < N; O++)
            U[O] = T[O] * L;
          T = U;
        }
        for (let L = 0, U = F.length; L < U; L++) {
          const O = new A(
            F[L] + "." + Gt[S.path],
            v.array,
            T,
            E
          );
          w.interpolation === "CUBICSPLINE" && (O.createInterpolant = function(J) {
            const Q = this instanceof Bo ? yc : Qs;
            return new Q(this.times, this.values, this.getValueSize() / 3, J);
          }, O.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0), p.push(O);
        }
      }
      return new fl(n, void 0, p);
    });
  }
  createNodeMesh(e) {
    const i = this.json, a = this, n = i.nodes[e];
    return n.mesh === void 0 ? null : a.getDependency("mesh", n.mesh).then(function(t) {
      const r = a._getNodeRef(a.meshCache, n.mesh, t);
      return n.weights !== void 0 && r.traverse(function(s) {
        if (s.isMesh)
          for (let o = 0, l = n.weights.length; o < l; o++)
            s.morphTargetInfluences[o] = n.weights[o];
      }), r;
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#nodes-and-hierarchy
   * @param {number} nodeIndex
   * @return {Promise<Object3D>}
   */
  loadNode(e) {
    const i = this.json, a = this, n = i.nodes[e], t = a._loadNodeShallow(e), r = [], s = n.children || [];
    for (let l = 0, u = s.length; l < u; l++)
      r.push(a.getDependency("node", s[l]));
    const o = n.skin === void 0 ? Promise.resolve(null) : a.getDependency("skin", n.skin);
    return Promise.all([t, Promise.all(r), o]).then(function(l) {
      const u = l[0], f = l[1], d = l[2];
      d !== null && u.traverse(function(h) {
        h.isSkinnedMesh && h.bind(d, Ac);
      });
      for (let h = 0, m = f.length; h < m; h++)
        u.add(f[h]);
      return u;
    });
  }
  // ._loadNodeShallow() parses a single node.
  // skin and child nodes are created and added in .loadNode() (no '_' prefix).
  _loadNodeShallow(e) {
    const i = this.json, a = this.extensions, n = this;
    if (this.nodeCache[e] !== void 0)
      return this.nodeCache[e];
    const t = i.nodes[e], r = t.name ? n.createUniqueName(t.name) : "", s = [], o = n._invokeOne(function(l) {
      return l.createNodeMesh && l.createNodeMesh(e);
    });
    return o && s.push(o), t.camera !== void 0 && s.push(
      n.getDependency("camera", t.camera).then(function(l) {
        return n._getNodeRef(n.cameraCache, t.camera, l);
      })
    ), n._invokeAll(function(l) {
      return l.createNodeAttachment && l.createNodeAttachment(e);
    }).forEach(function(l) {
      s.push(l);
    }), this.nodeCache[e] = Promise.all(s).then(function(l) {
      let u;
      if (t.isBone === !0 ? u = new dl() : l.length > 1 ? u = new rn() : l.length === 1 ? u = l[0] : u = new ro(), u !== l[0])
        for (let f = 0, d = l.length; f < d; f++)
          u.add(l[f]);
      if (t.name && (u.userData.name = t.name, u.name = r), jt(u, t), t.extensions && Zt(a, u, t), t.matrix !== void 0) {
        const f = new He();
        f.fromArray(t.matrix), u.applyMatrix4(f);
      } else
        t.translation !== void 0 && u.position.fromArray(t.translation), t.rotation !== void 0 && u.quaternion.fromArray(t.rotation), t.scale !== void 0 && u.scale.fromArray(t.scale);
      return n.associations.has(u) || n.associations.set(u, {}), n.associations.get(u).nodes = e, u;
    }), this.nodeCache[e];
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#scenes
   * @param {number} sceneIndex
   * @return {Promise<Group>}
   */
  loadScene(e) {
    const i = this.extensions, a = this.json.scenes[e], n = this, t = new rn();
    a.name && (t.name = n.createUniqueName(a.name)), jt(t, a), a.extensions && Zt(i, t, a);
    const r = a.nodes || [], s = [];
    for (let o = 0, l = r.length; o < l; o++)
      s.push(n.getDependency("node", r[o]));
    return Promise.all(s).then(function(o) {
      for (let u = 0, f = o.length; u < f; u++)
        t.add(o[u]);
      const l = (u) => {
        const f = /* @__PURE__ */ new Map();
        for (const [d, h] of n.associations)
          (d instanceof hi || d instanceof Oi) && f.set(d, h);
        return u.traverse((d) => {
          const h = n.associations.get(d);
          h != null && f.set(d, h);
        }), f;
      };
      return n.associations = l(t), t;
    });
  }
}
function Cc(c, e, i) {
  const a = e.attributes, n = new Ne();
  if (a.POSITION !== void 0) {
    const s = i.json.accessors[a.POSITION], o = s.min, l = s.max;
    if (o !== void 0 && l !== void 0) {
      if (n.set(new W(o[0], o[1], o[2]), new W(l[0], l[1], l[2])), s.normalized) {
        const u = zi(Tn[s.componentType]);
        n.min.multiplyScalar(u), n.max.multiplyScalar(u);
      }
    } else {
      console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
      return;
    }
  } else
    return;
  const t = e.targets;
  if (t !== void 0) {
    const s = new W(), o = new W();
    for (let l = 0, u = t.length; l < u; l++) {
      const f = t[l];
      if (f.POSITION !== void 0) {
        const d = i.json.accessors[f.POSITION], h = d.min, m = d.max;
        if (h !== void 0 && m !== void 0) {
          if (o.setX(Math.max(Math.abs(h[0]), Math.abs(m[0]))), o.setY(Math.max(Math.abs(h[1]), Math.abs(m[1]))), o.setZ(Math.max(Math.abs(h[2]), Math.abs(m[2]))), d.normalized) {
            const g = zi(Tn[d.componentType]);
            o.multiplyScalar(g);
          }
          s.max(o);
        } else
          console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
      }
    }
    n.expandByVector(s);
  }
  c.boundingBox = n;
  const r = new Yt();
  n.getCenter(r.center), r.radius = n.min.distanceTo(n.max) / 2, c.boundingSphere = r;
}
function Yo(c, e, i) {
  const a = e.attributes, n = [];
  function t(r, s) {
    return i.getDependency("accessor", r).then(function(o) {
      c.setAttribute(s, o);
    });
  }
  for (const r in a) {
    const s = Gi[r] || r.toLowerCase();
    s in c.attributes || n.push(t(a[r], s));
  }
  if (e.indices !== void 0 && !c.index) {
    const r = i.getDependency("accessor", e.indices).then(function(s) {
      c.setIndex(s);
    });
    n.push(r);
  }
  return jt(c, e), Cc(c, e, i), Promise.all(n).then(function() {
    return e.targets !== void 0 ? _c(c, e.targets, i) : c;
  });
}
var Mc = Object.defineProperty, Lc = (c, e, i) => e in c ? Mc(c, e, { enumerable: !0, configurable: !0, writable: !0, value: i }) : c[e] = i, De = (c, e, i) => (Lc(c, typeof e != "symbol" ? e + "" : e, i), i);
const Ie = {
  ComponentState: {
    DEFAULT: "default",
    TOUCHED: "touched",
    PRESSED: "pressed"
  },
  ComponentProperty: {
    BUTTON: "button",
    X_AXIS: "xAxis",
    Y_AXIS: "yAxis",
    STATE: "state"
  },
  ComponentType: {
    TOUCHPAD: "touchpad"
  },
  ButtonTouchThreshold: 0.05,
  AxisTouchThreshold: 0.1,
  VisualResponseProperty: {
    TRANSFORM: "transform",
    VISIBILITY: "visibility"
  }
};
async function $s(c) {
  const e = await fetch(c);
  if (e.ok)
    return e.json();
  throw new Error(e.statusText);
}
async function Uc(c) {
  if (!c)
    throw new Error("No basePath supplied");
  return await $s(`${c}/profilesList.json`);
}
async function Rc(c, e, i = null, a = !0) {
  if (!c)
    throw new Error("No xrInputSource supplied");
  if (!e)
    throw new Error("No basePath supplied");
  const n = await Uc(e);
  let t;
  if (c.profiles.some((o) => {
    const l = n[o];
    return l && (t = {
      profileId: o,
      profilePath: `${e}/${l.path}`,
      deprecated: !!l.deprecated
    }), !!t;
  }), !t) {
    if (!i)
      throw new Error("No matching profile name found");
    const o = n[i];
    if (!o)
      throw new Error(`No matching profile name found and default profile "${i}" missing.`);
    t = {
      profileId: i,
      profilePath: `${e}/${o.path}`,
      deprecated: !!o.deprecated
    };
  }
  const r = await $s(t.profilePath);
  let s;
  if (a) {
    let o;
    if (c.handedness === "any" ? o = r.layouts[Object.keys(r.layouts)[0]] : o = r.layouts[c.handedness], !o)
      throw new Error(`No matching handedness, ${c.handedness}, in profile ${t.profileId}`);
    o.assetPath && (s = t.profilePath.replace("profile.json", o.assetPath));
  }
  return { profile: r, assetPath: s };
}
const Pc = {
  xAxis: 0,
  yAxis: 0,
  button: 0,
  state: Ie.ComponentState.DEFAULT
};
function Fc(c = 0, e = 0) {
  let i = c, a = e;
  if (Math.sqrt(c * c + e * e) > 1) {
    const r = Math.atan2(e, c);
    i = Math.cos(r), a = Math.sin(r);
  }
  return {
    normalizedXAxis: i * 0.5 + 0.5,
    normalizedYAxis: a * 0.5 + 0.5
  };
}
class Dc {
  constructor(e) {
    De(this, "value"), De(this, "componentProperty"), De(this, "states"), De(this, "valueNodeName"), De(this, "valueNodeProperty"), De(this, "minNodeName"), De(this, "maxNodeName"), De(this, "valueNode"), De(this, "minNode"), De(this, "maxNode"), this.componentProperty = e.componentProperty, this.states = e.states, this.valueNodeName = e.valueNodeName, this.valueNodeProperty = e.valueNodeProperty, this.valueNodeProperty === Ie.VisualResponseProperty.TRANSFORM && (this.minNodeName = e.minNodeName, this.maxNodeName = e.maxNodeName), this.value = 0, this.updateFromComponent(Pc);
  }
  /**
   * Computes the visual response's interpolation weight based on component state
   * @param {Object} componentValues - The component from which to update
   * @param {number | undefined} xAxis - The reported X axis value of the component
   * @param {number | undefined} yAxis - The reported Y axis value of the component
   * @param {number | undefined} button - The reported value of the component's button
   * @param {string} state - The component's active state
   */
  updateFromComponent({
    xAxis: e,
    yAxis: i,
    button: a,
    state: n
  }) {
    const { normalizedXAxis: t, normalizedYAxis: r } = Fc(e, i);
    switch (this.componentProperty) {
      case Ie.ComponentProperty.X_AXIS:
        this.value = this.states.includes(n) ? t : 0.5;
        break;
      case Ie.ComponentProperty.Y_AXIS:
        this.value = this.states.includes(n) ? r : 0.5;
        break;
      case Ie.ComponentProperty.BUTTON:
        this.value = this.states.includes(n) && a ? a : 0;
        break;
      case Ie.ComponentProperty.STATE:
        this.valueNodeProperty === Ie.VisualResponseProperty.VISIBILITY ? this.value = this.states.includes(n) : this.value = this.states.includes(n) ? 1 : 0;
        break;
      default:
        throw new Error(`Unexpected visualResponse componentProperty ${this.componentProperty}`);
    }
  }
}
class kc {
  /**
   * @param {string} componentId - Id of the component
   * @param {InputProfileComponent} componentDescription - Description of the component to be created
   */
  constructor(e, i) {
    if (De(this, "id"), De(this, "values"), De(this, "type"), De(this, "gamepadIndices"), De(this, "rootNodeName"), De(this, "visualResponses"), De(this, "touchPointNodeName"), De(this, "touchPointNode"), !e || !i || !i.visualResponses || !i.gamepadIndices || Object.keys(i.gamepadIndices).length === 0)
      throw new Error("Invalid arguments supplied");
    this.id = e, this.type = i.type, this.rootNodeName = i.rootNodeName, this.touchPointNodeName = i.touchPointNodeName, this.visualResponses = {}, Object.keys(i.visualResponses).forEach((a) => {
      const n = new Dc(i.visualResponses[a]);
      this.visualResponses[a] = n;
    }), this.gamepadIndices = Object.assign({}, i.gamepadIndices), this.values = {
      state: Ie.ComponentState.DEFAULT,
      button: this.gamepadIndices.button !== void 0 ? 0 : void 0,
      xAxis: this.gamepadIndices.xAxis !== void 0 ? 0 : void 0,
      yAxis: this.gamepadIndices.yAxis !== void 0 ? 0 : void 0
    };
  }
  get data() {
    return { id: this.id, ...this.values };
  }
  /**
   * @description Poll for updated data based on current gamepad state
   * @param {Object} gamepad - The gamepad object from which the component data should be polled
   */
  updateFromGamepad(e) {
    if (this.values.state = Ie.ComponentState.DEFAULT, this.gamepadIndices.button !== void 0 && e.buttons.length > this.gamepadIndices.button) {
      const i = e.buttons[this.gamepadIndices.button];
      this.values.button = i.value, this.values.button = this.values.button < 0 ? 0 : this.values.button, this.values.button = this.values.button > 1 ? 1 : this.values.button, i.pressed || this.values.button === 1 ? this.values.state = Ie.ComponentState.PRESSED : (i.touched || this.values.button > Ie.ButtonTouchThreshold) && (this.values.state = Ie.ComponentState.TOUCHED);
    }
    this.gamepadIndices.xAxis !== void 0 && e.axes.length > this.gamepadIndices.xAxis && (this.values.xAxis = e.axes[this.gamepadIndices.xAxis], this.values.xAxis = this.values.xAxis < -1 ? -1 : this.values.xAxis, this.values.xAxis = this.values.xAxis > 1 ? 1 : this.values.xAxis, this.values.state === Ie.ComponentState.DEFAULT && Math.abs(this.values.xAxis) > Ie.AxisTouchThreshold && (this.values.state = Ie.ComponentState.TOUCHED)), this.gamepadIndices.yAxis !== void 0 && e.axes.length > this.gamepadIndices.yAxis && (this.values.yAxis = e.axes[this.gamepadIndices.yAxis], this.values.yAxis = this.values.yAxis < -1 ? -1 : this.values.yAxis, this.values.yAxis = this.values.yAxis > 1 ? 1 : this.values.yAxis, this.values.state === Ie.ComponentState.DEFAULT && Math.abs(this.values.yAxis) > Ie.AxisTouchThreshold && (this.values.state = Ie.ComponentState.TOUCHED)), Object.values(this.visualResponses).forEach((i) => {
      i.updateFromComponent(this.values);
    });
  }
}
class Ic {
  /**
   * @param {XRInputSource} xrInputSource - The XRInputSource to build the MotionController around
   * @param {Profile} profile - The best matched profile description for the supplied xrInputSource
   * @param {string} assetUrl
   */
  constructor(e, i, a) {
    if (De(this, "xrInputSource"), De(this, "assetUrl"), De(this, "layoutDescription"), De(this, "id"), De(this, "components"), !e)
      throw new Error("No xrInputSource supplied");
    if (!i)
      throw new Error("No profile supplied");
    if (!i.layouts[e.handedness])
      throw new Error("No layout for " + e.handedness + " handedness");
    this.xrInputSource = e, this.assetUrl = a, this.id = i.profileId, this.layoutDescription = i.layouts[e.handedness], this.components = {}, Object.keys(this.layoutDescription.components).forEach((n) => {
      const t = this.layoutDescription.components[n];
      this.components[n] = new kc(n, t);
    }), this.updateFromGamepad();
  }
  get gripSpace() {
    return this.xrInputSource.gripSpace;
  }
  get targetRaySpace() {
    return this.xrInputSource.targetRaySpace;
  }
  /**
   * @description Returns a subset of component data for simplified debugging
   */
  get data() {
    const e = [];
    return Object.values(this.components).forEach((i) => {
      e.push(i.data);
    }), e;
  }
  /**
   * @description Poll for updated data based on current gamepad state
   */
  updateFromGamepad() {
    Object.values(this.components).forEach((e) => {
      e.updateFromGamepad(this.xrInputSource.gamepad);
    });
  }
}
const Bc = "https://cdn.jsdelivr.net/npm/@webxr-input-profiles/assets@1.0/dist/profiles", Oc = "generic-trigger";
class Nc {
  constructor(e = null, i = Bc) {
    this.gltfLoader = e ?? new Js(), this.path = i, this._assetCache = {};
  }
  initializeControllerModel(e, i) {
    return i.targetRayMode !== "tracked-pointer" || !i.gamepad ? Promise.resolve() : Rc(i, this.path, Oc).then(({ profile: a, assetPath: n }) => {
      if (!n)
        throw new Error("no asset path");
      const t = new Ic(i, a, n);
      e.connectMotionController(t);
      const r = t.assetUrl, s = this._assetCache[r];
      if (s) {
        const o = s.scene.clone();
        e.connectModel(o);
      } else {
        if (!this.gltfLoader)
          throw new Error("GLTFLoader not set.");
        this.gltfLoader.setPath(""), this.gltfLoader.load(
          r,
          (o) => {
            if (!e.motionController) {
              console.warn("motionController gone while gltf load, bailing...");
              return;
            }
            this._assetCache[r] = o;
            const l = o.scene.clone();
            e.connectModel(l);
          },
          void 0,
          () => {
            throw new Error(`Asset ${r} missing or malformed.`);
          }
        );
      }
    }).catch((a) => {
      console.warn(a);
    });
  }
}
const qo = (c) => "envMap" in c, Jo = (c, e) => {
  c.envMap = e, c.needsUpdate = !0;
}, ea = (c, e) => {
  e instanceof gt && (Array.isArray(e.material) ? e.material.forEach((i) => qo(i) ? Jo(i, c) : void 0) : qo(e.material) && Jo(e.material, c));
}, Zo = (c) => "envMapIntensity" in c, Qo = (c, e) => {
  c.envMapIntensity = e, c.needsUpdate = !0;
}, ji = (c, e) => {
  e instanceof gt && (Array.isArray(e.material) ? e.material.forEach((i) => Zo(i) ? Qo(i, c) : void 0) : Zo(e.material) && Qo(e.material, c));
};
function Gc(c, e) {
  Object.values(c.components).forEach((i) => {
    const { type: a, touchPointNodeName: n, visualResponses: t } = i;
    if (a === Ie.ComponentType.TOUCHPAD && n)
      if (i.touchPointNode = e.getObjectByName(n), i.touchPointNode) {
        const r = new gl(1e-3), s = new Vt({ color: 255 }), o = new gt(r, s);
        i.touchPointNode.add(o);
      } else
        console.warn(`Could not find touch dot, ${i.touchPointNodeName}, in touchpad component ${i.id}`);
    Object.values(t).forEach((r) => {
      const { valueNodeName: s, minNodeName: o, maxNodeName: l, valueNodeProperty: u } = r;
      if (u === Ie.VisualResponseProperty.TRANSFORM && o && l) {
        if (r.minNode = e.getObjectByName(o), r.maxNode = e.getObjectByName(l), !r.minNode) {
          console.warn(`Could not find ${o} in the model`);
          return;
        }
        if (!r.maxNode) {
          console.warn(`Could not find ${l} in the model`);
          return;
        }
      }
      r.valueNode = e.getObjectByName(s), r.valueNode || console.warn(`Could not find ${s} in the model`);
    });
  });
}
function zc(c, e) {
  Gc(c.motionController, e), (c.envMap || c.envMapIntensity != null) && e.traverse((i) => {
    c.envMap && ea(c.envMap, i), c.envMapIntensity != null && ji(c.envMapIntensity, i);
  }), c.add(e);
}
class jc extends rn {
  constructor() {
    super(), this.motionController = null, this.envMap = null, this.envMapIntensity = 1, this.scene = null;
  }
  setEnvironmentMap(e, i = 1) {
    var a;
    return this.envMap === e && this.envMapIntensity === i ? this : (this.envMap = e, this.envMapIntensity = i, (a = this.scene) == null || a.traverse((n) => {
      ea(e, n), ji(i, n);
    }), this);
  }
  setEnvironmentMapIntensity(e) {
    var i;
    return this.envMapIntensity === e ? this : (this.envMapIntensity = e, (i = this.scene) == null || i.traverse((a) => ji(e, a)), this);
  }
  connectModel(e) {
    if (!this.motionController) {
      console.warn("scene tried to add, but no motion controller");
      return;
    }
    this.scene = e, zc(this, e), this.dispatchEvent({
      type: "modelconnected",
      data: e
    });
  }
  connectMotionController(e) {
    this.motionController = e, this.dispatchEvent({
      type: "motionconnected",
      data: e
    });
  }
  updateMatrixWorld(e) {
    super.updateMatrixWorld(e), this.motionController && (this.motionController.updateFromGamepad(), Object.values(this.motionController.components).forEach((i) => {
      Object.values(i.visualResponses).forEach((a) => {
        const { valueNode: n, minNode: t, maxNode: r, value: s, valueNodeProperty: o } = a;
        n && (o === Ie.VisualResponseProperty.VISIBILITY && typeof s == "boolean" ? n.visible = s : o === Ie.VisualResponseProperty.TRANSFORM && t && r && typeof s == "number" && (n.quaternion.slerpQuaternions(t.quaternion, r.quaternion, s), n.position.lerpVectors(t.position, r.position, s)));
      });
    }));
  }
  disconnect() {
    this.dispatchEvent({
      type: "motiondisconnected",
      data: this.motionController
    }), this.dispatchEvent({
      type: "modeldisconnected",
      data: this.scene
    }), this.motionController = null, this.scene && this.remove(this.scene), this.scene = null;
  }
  dispose() {
    this.disconnect();
  }
}
const Hc = Y.forwardRef(function({ target: e, hideOnBlur: i = !1, ...a }, n) {
  const t = Oe((o) => o.hoverState), r = Y.useRef(null), s = Y.useMemo(
    () => new Gs().setFromPoints([new W(0, 0, 0), new W(0, 0, -1)]),
    []
  );
  return Y.useImperativeHandle(n, () => r.current), Cn(() => {
    if (!e.inputSource)
      return;
    let o = 1;
    const l = t[e.inputSource.handedness].values().next().value;
    l && e.inputSource.handedness !== "none" ? (o = l.distance, i && (r.current.visible = !1)) : i && (r.current.visible = !0);
    const u = -0.01;
    r.current.scale.z = o + u;
  }), /* @__PURE__ */ Y.createElement("line", {
    ref: r,
    geometry: s,
    "material-opacity": 0.8,
    "material-transparent": !0,
    ...a
  });
}), Vc = new Nc(), Wc = ({
  target: c,
  envMap: e,
  envMapIntensity: i
}) => {
  const a = Y.useRef(null), n = Ct((o) => {
    e != null && o.setEnvironmentMap(e);
  }), t = Ct((o) => o.setEnvironmentMap(null)), r = Ct((o) => {
    i != null && o.setEnvironmentMapIntensity(i);
  }), s = Y.useCallback(
    (o) => {
      var l, u, f;
      if (a.current = o, o) {
        if (c.xrControllerModel = o, (l = c.inputSource) != null && l.hand)
          return;
        n.current(o), r.current(o), c.inputSource ? Vc.initializeControllerModel(o, c.inputSource) : console.warn("no input source on XRController when handleControllerModel");
      } else {
        if ((u = c.inputSource) != null && u.hand)
          return;
        (f = c.xrControllerModel) == null || f.disconnect(), c.xrControllerModel = null;
      }
    },
    [c, r, n]
  );
  return Y.useLayoutEffect(() => {
    a.current && (e ? n.current(a.current) : t.current(a.current));
  }, [e, n, t]), Y.useLayoutEffect(() => {
    a.current && r.current(a.current);
  }, [i, r]), /* @__PURE__ */ Y.createElement("xRControllerModel", {
    ref: s
  });
};
function Xc({ rayMaterial: c = {}, hideRaysOnBlur: e = !1, envMap: i, envMapIntensity: a }) {
  const n = Oe((s) => s.controllers), t = Oe((s) => s.isHandTracking), r = Y.useMemo(
    () => Object.entries(c).reduce(
      (s, [o, l]) => ({
        ...s,
        [`material-${o}`]: l
      }),
      {}
    ),
    [JSON.stringify(c)]
  );
  return Y.useMemo(() => ks({ XRControllerModel: jc }), []), /* @__PURE__ */ Y.createElement(Y.Fragment, null, n.map((s, o) => /* @__PURE__ */ Y.createElement(Y.Fragment, {
    key: o
  }, ki(/* @__PURE__ */ Y.createElement(Wc, {
    target: s,
    envMap: i,
    envMapIntensity: a
  }), s.grip), ki(
    /* @__PURE__ */ Y.createElement(Hc, {
      visible: !t,
      hideOnBlur: e,
      target: s,
      ...r
    }),
    s.controller
  ))));
}
const Kc = "https://cdn.jsdelivr.net/npm/@webxr-input-profiles/assets@1.0/dist/profiles/generic-hand/";
class Yc {
  constructor(e, i, a = Kc, n, t) {
    this.controller = i, this.handModel = e, this.bones = [];
    const r = new Js();
    t || r.setPath(a), r.load(t ?? `${n}.glb`, (s) => {
      const o = s.scene.children[0];
      this.handModel.add(o), this.scene = o;
      const l = o.getObjectByProperty("type", "SkinnedMesh");
      l.frustumCulled = !1, l.castShadow = !0, l.receiveShadow = !0, [
        "wrist",
        "thumb-metacarpal",
        "thumb-phalanx-proximal",
        "thumb-phalanx-distal",
        "thumb-tip",
        "index-finger-metacarpal",
        "index-finger-phalanx-proximal",
        "index-finger-phalanx-intermediate",
        "index-finger-phalanx-distal",
        "index-finger-tip",
        "middle-finger-metacarpal",
        "middle-finger-phalanx-proximal",
        "middle-finger-phalanx-intermediate",
        "middle-finger-phalanx-distal",
        "middle-finger-tip",
        "ring-finger-metacarpal",
        "ring-finger-phalanx-proximal",
        "ring-finger-phalanx-intermediate",
        "ring-finger-phalanx-distal",
        "ring-finger-tip",
        "pinky-finger-metacarpal",
        "pinky-finger-phalanx-proximal",
        "pinky-finger-phalanx-intermediate",
        "pinky-finger-phalanx-distal",
        "pinky-finger-tip"
      ].forEach((f) => {
        const d = o.getObjectByName(f);
        d !== void 0 ? d.jointName = f : console.warn(`Couldn't find ${f} in ${n} hand mesh`), this.bones.push(d);
      });
    });
  }
  updateMesh() {
    const e = this.controller.joints;
    let i = !0;
    for (let a = 0; a < this.bones.length; a++) {
      const n = this.bones[a];
      if (n) {
        const t = e[n.jointName];
        if (t.visible) {
          const r = t.position;
          n.position.copy(r), n.quaternion.copy(t.quaternion), i = !1;
        }
      }
    }
    i && this.scene ? this.scene.visible = !1 : this.scene && (this.scene.visible = !0);
  }
  dispose() {
    this.scene && this.handModel.remove(this.scene);
  }
}
const qc = 0.01, Jc = "index-finger-tip";
class Zc extends ro {
  constructor(e, i, a) {
    super(), this._onConnected = (n) => {
      const t = n.data;
      t.hand && !this.motionController && (this.xrInputSource = t, this.motionController = new Yc(
        this,
        this.controller,
        void 0,
        t.handedness,
        t.handedness === "left" ? this.leftModelPath : this.rightModelPath
      ));
    }, this._onDisconnected = () => {
      var n;
      (n = this.xrInputSource) != null && n.hand && this.motionControllerCleanup();
    }, this.controller = e, this.motionController = null, this.envMap = null, this.leftModelPath = i, this.rightModelPath = a, this.mesh = null, this.xrInputSource = null, e.addEventListener("connected", this._onConnected), e.addEventListener("disconnected", this._onDisconnected);
  }
  motionControllerCleanup() {
    var e;
    this.clear(), (e = this.motionController) == null || e.dispose(), this.motionController = null;
  }
  updateMatrixWorld(e) {
    super.updateMatrixWorld(e), this.motionController && this.motionController.updateMesh();
  }
  getPointerPosition() {
    const e = this.controller.joints[Jc];
    return e ? e.position : null;
  }
  intersectBoxObject(e) {
    const i = this.getPointerPosition();
    if (i) {
      const a = new Yt(i, qc), n = new Ne().setFromObject(e);
      return a.intersectsBox(n);
    } else
      return !1;
  }
  checkButton(e) {
    this.intersectBoxObject(e) ? e.onPress() : e.onClear(), e.isPressed() && e.whilePressed();
  }
  dispose() {
    this.motionControllerCleanup(), this.controller.removeEventListener("connected", this._onConnected), this.controller.removeEventListener("disconnected", this._onDisconnected);
  }
}
function Qc({ modelLeft: c, modelRight: e }) {
  const i = Oe((a) => a.controllers);
  return Y.useMemo(() => ks({ OculusHandModel: Zc }), []), ut(() => {
    for (const a of i)
      a.hand.dispatchEvent({ type: "connected", data: a.inputSource, fake: !0 });
  }, [i, c, e]), /* @__PURE__ */ Y.createElement(Y.Fragment, null, i.map(({ hand: a }) => ki(/* @__PURE__ */ Y.createElement("oculusHandModel", {
    args: [a, c, e]
  }), a)));
}
const ta = parseInt(no.replace(/\D+/g, "")), na = ta >= 125 ? "uv1" : "uv2", $o = /* @__PURE__ */ new Ne(), yr = /* @__PURE__ */ new W();
class lo extends Hs {
  constructor() {
    super(), this.isLineSegmentsGeometry = !0, this.type = "LineSegmentsGeometry";
    const e = [-1, 2, 0, 1, 2, 0, -1, 1, 0, 1, 1, 0, -1, 0, 0, 1, 0, 0, -1, -1, 0, 1, -1, 0], i = [-1, 2, 1, 2, -1, 1, 1, 1, -1, -1, 1, -1, -1, -2, 1, -2], a = [0, 2, 1, 2, 3, 1, 2, 4, 3, 4, 5, 3, 4, 6, 5, 6, 7, 5];
    this.setIndex(a), this.setAttribute("position", new Oo(e, 3)), this.setAttribute("uv", new Oo(i, 2));
  }
  applyMatrix4(e) {
    const i = this.attributes.instanceStart, a = this.attributes.instanceEnd;
    return i !== void 0 && (i.applyMatrix4(e), a.applyMatrix4(e), i.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  setPositions(e) {
    let i;
    e instanceof Float32Array ? i = e : Array.isArray(e) && (i = new Float32Array(e));
    const a = new Ni(i, 6, 1);
    return this.setAttribute("instanceStart", new nn(a, 3, 0)), this.setAttribute("instanceEnd", new nn(a, 3, 3)), this.computeBoundingBox(), this.computeBoundingSphere(), this;
  }
  setColors(e, i = 3) {
    let a;
    e instanceof Float32Array ? a = e : Array.isArray(e) && (a = new Float32Array(e));
    const n = new Ni(a, i * 2, 1);
    return this.setAttribute("instanceColorStart", new nn(n, i, 0)), this.setAttribute("instanceColorEnd", new nn(n, i, i)), this;
  }
  fromWireframeGeometry(e) {
    return this.setPositions(e.attributes.position.array), this;
  }
  fromEdgesGeometry(e) {
    return this.setPositions(e.attributes.position.array), this;
  }
  fromMesh(e) {
    return this.fromWireframeGeometry(new vl(e.geometry)), this;
  }
  fromLineSegments(e) {
    const i = e.geometry;
    return this.setPositions(i.attributes.position.array), this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Ne());
    const e = this.attributes.instanceStart, i = this.attributes.instanceEnd;
    e !== void 0 && i !== void 0 && (this.boundingBox.setFromBufferAttribute(e), $o.setFromBufferAttribute(i), this.boundingBox.union($o));
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Yt()), this.boundingBox === null && this.computeBoundingBox();
    const e = this.attributes.instanceStart, i = this.attributes.instanceEnd;
    if (e !== void 0 && i !== void 0) {
      const a = this.boundingSphere.center;
      this.boundingBox.getCenter(a);
      let n = 0;
      for (let t = 0, r = e.count; t < r; t++)
        yr.fromBufferAttribute(e, t), n = Math.max(n, a.distanceToSquared(yr)), yr.fromBufferAttribute(i, t), n = Math.max(n, a.distanceToSquared(yr));
      this.boundingSphere.radius = Math.sqrt(n), isNaN(this.boundingSphere.radius) && console.error(
        "THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",
        this
      );
    }
  }
  toJSON() {
  }
  applyMatrix(e) {
    return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."), this.applyMatrix4(e);
  }
}
class ra extends lo {
  constructor() {
    super(), this.isLineGeometry = !0, this.type = "LineGeometry";
  }
  setPositions(e) {
    const i = e.length - 3, a = new Float32Array(2 * i);
    for (let n = 0; n < i; n += 3)
      a[2 * n] = e[n], a[2 * n + 1] = e[n + 1], a[2 * n + 2] = e[n + 2], a[2 * n + 3] = e[n + 3], a[2 * n + 4] = e[n + 4], a[2 * n + 5] = e[n + 5];
    return super.setPositions(a), this;
  }
  setColors(e, i = 3) {
    const a = e.length - i, n = new Float32Array(2 * a);
    if (i === 3)
      for (let t = 0; t < a; t += i)
        n[2 * t] = e[t], n[2 * t + 1] = e[t + 1], n[2 * t + 2] = e[t + 2], n[2 * t + 3] = e[t + 3], n[2 * t + 4] = e[t + 4], n[2 * t + 5] = e[t + 5];
    else
      for (let t = 0; t < a; t += i)
        n[2 * t] = e[t], n[2 * t + 1] = e[t + 1], n[2 * t + 2] = e[t + 2], n[2 * t + 3] = e[t + 3], n[2 * t + 4] = e[t + 4], n[2 * t + 5] = e[t + 5], n[2 * t + 6] = e[t + 6], n[2 * t + 7] = e[t + 7];
    return super.setColors(n, i), this;
  }
  fromLine(e) {
    const i = e.geometry;
    return this.setPositions(i.attributes.position.array), this;
  }
}
class co extends yl {
  constructor(e) {
    super({
      type: "LineMaterial",
      uniforms: jr.clone(
        jr.merge([
          No.common,
          No.fog,
          {
            worldUnits: { value: 1 },
            linewidth: { value: 1 },
            resolution: { value: new Ee(1, 1) },
            dashOffset: { value: 0 },
            dashScale: { value: 1 },
            dashSize: { value: 1 },
            gapSize: { value: 1 }
            // todo FIX - maybe change to totalSize
          }
        ])
      ),
      vertexShader: (
        /* glsl */
        `
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`
      ),
      fragmentShader: (
        /* glsl */
        `
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${ta >= 154 ? "colorspace_fragment" : "encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`
      ),
      clipping: !0
      // required for clipping support
    }), this.isLineMaterial = !0, this.onBeforeCompile = function() {
      this.transparent ? this.defines.USE_LINE_COLOR_ALPHA = "1" : delete this.defines.USE_LINE_COLOR_ALPHA;
    }, Object.defineProperties(this, {
      color: {
        enumerable: !0,
        get: function() {
          return this.uniforms.diffuse.value;
        },
        set: function(i) {
          this.uniforms.diffuse.value = i;
        }
      },
      worldUnits: {
        enumerable: !0,
        get: function() {
          return "WORLD_UNITS" in this.defines;
        },
        set: function(i) {
          i === !0 ? this.defines.WORLD_UNITS = "" : delete this.defines.WORLD_UNITS;
        }
      },
      linewidth: {
        enumerable: !0,
        get: function() {
          return this.uniforms.linewidth.value;
        },
        set: function(i) {
          this.uniforms.linewidth.value = i;
        }
      },
      dashed: {
        enumerable: !0,
        get: function() {
          return "USE_DASH" in this.defines;
        },
        set(i) {
          !!i != "USE_DASH" in this.defines && (this.needsUpdate = !0), i === !0 ? this.defines.USE_DASH = "" : delete this.defines.USE_DASH;
        }
      },
      dashScale: {
        enumerable: !0,
        get: function() {
          return this.uniforms.dashScale.value;
        },
        set: function(i) {
          this.uniforms.dashScale.value = i;
        }
      },
      dashSize: {
        enumerable: !0,
        get: function() {
          return this.uniforms.dashSize.value;
        },
        set: function(i) {
          this.uniforms.dashSize.value = i;
        }
      },
      dashOffset: {
        enumerable: !0,
        get: function() {
          return this.uniforms.dashOffset.value;
        },
        set: function(i) {
          this.uniforms.dashOffset.value = i;
        }
      },
      gapSize: {
        enumerable: !0,
        get: function() {
          return this.uniforms.gapSize.value;
        },
        set: function(i) {
          this.uniforms.gapSize.value = i;
        }
      },
      opacity: {
        enumerable: !0,
        get: function() {
          return this.uniforms.opacity.value;
        },
        set: function(i) {
          this.uniforms.opacity.value = i;
        }
      },
      resolution: {
        enumerable: !0,
        get: function() {
          return this.uniforms.resolution.value;
        },
        set: function(i) {
          this.uniforms.resolution.value.copy(i);
        }
      },
      alphaToCoverage: {
        enumerable: !0,
        get: function() {
          return "USE_ALPHA_TO_COVERAGE" in this.defines;
        },
        set: function(i) {
          !!i != "USE_ALPHA_TO_COVERAGE" in this.defines && (this.needsUpdate = !0), i === !0 ? (this.defines.USE_ALPHA_TO_COVERAGE = "", this.extensions.derivatives = !0) : (delete this.defines.USE_ALPHA_TO_COVERAGE, this.extensions.derivatives = !1);
        }
      }
    }), this.setValues(e);
  }
}
const vi = /* @__PURE__ */ new Xt(), es = /* @__PURE__ */ new W(), ts = /* @__PURE__ */ new W(), Ve = /* @__PURE__ */ new Xt(), We = /* @__PURE__ */ new Xt(), Tt = /* @__PURE__ */ new Xt(), yi = /* @__PURE__ */ new W(), xi = /* @__PURE__ */ new He(), Ye = /* @__PURE__ */ new Mt(), ns = /* @__PURE__ */ new W(), xr = /* @__PURE__ */ new Ne(), br = /* @__PURE__ */ new Yt(), At = /* @__PURE__ */ new Xt();
let Et, an;
function rs(c, e, i) {
  return At.set(0, 0, -e, 1).applyMatrix4(c.projectionMatrix), At.multiplyScalar(1 / At.w), At.x = an / i.width, At.y = an / i.height, At.applyMatrix4(c.projectionMatrixInverse), At.multiplyScalar(1 / At.w), Math.abs(Math.max(At.x, At.y));
}
function $c(c, e) {
  const i = c.matrixWorld, a = c.geometry, n = a.attributes.instanceStart, t = a.attributes.instanceEnd, r = Math.min(a.instanceCount, n.count);
  for (let s = 0, o = r; s < o; s++) {
    Ye.start.fromBufferAttribute(n, s), Ye.end.fromBufferAttribute(t, s), Ye.applyMatrix4(i);
    const l = new W(), u = new W();
    Et.distanceSqToSegment(Ye.start, Ye.end, u, l), u.distanceTo(l) < an * 0.5 && e.push({
      point: u,
      pointOnLine: l,
      distance: Et.origin.distanceTo(u),
      object: c,
      face: null,
      faceIndex: s,
      uv: null,
      [na]: null
    });
  }
}
function eu(c, e, i) {
  const a = e.projectionMatrix, t = c.material.resolution, r = c.matrixWorld, s = c.geometry, o = s.attributes.instanceStart, l = s.attributes.instanceEnd, u = Math.min(s.instanceCount, o.count), f = -e.near;
  Et.at(1, Tt), Tt.w = 1, Tt.applyMatrix4(e.matrixWorldInverse), Tt.applyMatrix4(a), Tt.multiplyScalar(1 / Tt.w), Tt.x *= t.x / 2, Tt.y *= t.y / 2, Tt.z = 0, yi.copy(Tt), xi.multiplyMatrices(e.matrixWorldInverse, r);
  for (let d = 0, h = u; d < h; d++) {
    if (Ve.fromBufferAttribute(o, d), We.fromBufferAttribute(l, d), Ve.w = 1, We.w = 1, Ve.applyMatrix4(xi), We.applyMatrix4(xi), Ve.z > f && We.z > f)
      continue;
    if (Ve.z > f) {
      const y = Ve.z - We.z, v = (Ve.z - f) / y;
      Ve.lerp(We, v);
    } else if (We.z > f) {
      const y = We.z - Ve.z, v = (We.z - f) / y;
      We.lerp(Ve, v);
    }
    Ve.applyMatrix4(a), We.applyMatrix4(a), Ve.multiplyScalar(1 / Ve.w), We.multiplyScalar(1 / We.w), Ve.x *= t.x / 2, Ve.y *= t.y / 2, We.x *= t.x / 2, We.y *= t.y / 2, Ye.start.copy(Ve), Ye.start.z = 0, Ye.end.copy(We), Ye.end.z = 0;
    const g = Ye.closestPointToPointParameter(yi, !0);
    Ye.at(g, ns);
    const p = zs.lerp(Ve.z, We.z, g), x = p >= -1 && p <= 1, b = yi.distanceTo(ns) < an * 0.5;
    if (x && b) {
      Ye.start.fromBufferAttribute(o, d), Ye.end.fromBufferAttribute(l, d), Ye.start.applyMatrix4(r), Ye.end.applyMatrix4(r);
      const y = new W(), v = new W();
      Et.distanceSqToSegment(Ye.start, Ye.end, v, y), i.push({
        point: v,
        pointOnLine: y,
        distance: Et.origin.distanceTo(v),
        object: c,
        face: null,
        faceIndex: d,
        uv: null,
        [na]: null
      });
    }
  }
}
class ia extends gt {
  constructor(e = new lo(), i = new co({ color: Math.random() * 16777215 })) {
    super(e, i), this.isLineSegments2 = !0, this.type = "LineSegments2";
  }
  // for backwards-compatibility, but could be a method of LineSegmentsGeometry...
  computeLineDistances() {
    const e = this.geometry, i = e.attributes.instanceStart, a = e.attributes.instanceEnd, n = new Float32Array(2 * i.count);
    for (let r = 0, s = 0, o = i.count; r < o; r++, s += 2)
      es.fromBufferAttribute(i, r), ts.fromBufferAttribute(a, r), n[s] = s === 0 ? 0 : n[s - 1], n[s + 1] = n[s] + es.distanceTo(ts);
    const t = new Ni(n, 2, 1);
    return e.setAttribute("instanceDistanceStart", new nn(t, 1, 0)), e.setAttribute("instanceDistanceEnd", new nn(t, 1, 1)), this;
  }
  raycast(e, i) {
    const a = this.material.worldUnits, n = e.camera;
    n === null && !a && console.error(
      'LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'
    );
    const t = e.params.Line2 !== void 0 && e.params.Line2.threshold || 0;
    Et = e.ray;
    const r = this.matrixWorld, s = this.geometry, o = this.material;
    an = o.linewidth + t, s.boundingSphere === null && s.computeBoundingSphere(), br.copy(s.boundingSphere).applyMatrix4(r);
    let l;
    if (a)
      l = an * 0.5;
    else {
      const f = Math.max(n.near, br.distanceToPoint(Et.origin));
      l = rs(n, f, o.resolution);
    }
    if (br.radius += l, Et.intersectsSphere(br) === !1)
      return;
    s.boundingBox === null && s.computeBoundingBox(), xr.copy(s.boundingBox).applyMatrix4(r);
    let u;
    if (a)
      u = an * 0.5;
    else {
      const f = Math.max(n.near, xr.distanceToPoint(Et.origin));
      u = rs(n, f, o.resolution);
    }
    xr.expandByScalar(u), Et.intersectsBox(xr) !== !1 && (a ? $c(this, i) : eu(this, n, i));
  }
  onBeforeRender(e) {
    const i = this.material.uniforms;
    i && i.resolution && (e.getViewport(vi), this.material.uniforms.resolution.value.set(vi.z, vi.w));
  }
}
class tu extends ia {
  constructor(e = new ra(), i = new co({ color: Math.random() * 16777215 })) {
    super(e, i), this.isLine2 = !0, this.type = "Line2";
  }
}
const nu = /* @__PURE__ */ Y.forwardRef(function({
  points: e,
  color: i = 16777215,
  vertexColors: a,
  linewidth: n,
  lineWidth: t,
  segments: r,
  dashed: s,
  ...o
}, l) {
  var u, f;
  const d = Pt((x) => x.size), h = Y.useMemo(() => r ? new ia() : new tu(), [r]), [m] = Y.useState(() => new co()), g = (a == null || (u = a[0]) == null ? void 0 : u.length) === 4 ? 4 : 3, p = Y.useMemo(() => {
    const x = r ? new lo() : new ra(), b = e.map((y) => {
      const v = Array.isArray(y);
      return y instanceof W || y instanceof Xt ? [y.x, y.y, y.z] : y instanceof Ee ? [y.x, y.y, 0] : v && y.length === 3 ? [y[0], y[1], y[2]] : v && y.length === 2 ? [y[0], y[1], 0] : y;
    });
    if (x.setPositions(b.flat()), a) {
      i = 16777215;
      const y = a.map((v) => v instanceof mt ? v.toArray() : v);
      x.setColors(y.flat(), g);
    }
    return x;
  }, [e, r, a, g]);
  return Y.useLayoutEffect(() => {
    h.computeLineDistances();
  }, [e, h]), Y.useLayoutEffect(() => {
    s ? m.defines.USE_DASH = "" : delete m.defines.USE_DASH, m.needsUpdate = !0;
  }, [s, m]), Y.useEffect(() => () => {
    p.dispose(), m.dispose();
  }, [p]), /* @__PURE__ */ Y.createElement("primitive", rr({
    object: h,
    ref: l
  }, o), /* @__PURE__ */ Y.createElement("primitive", {
    object: p,
    attach: "geometry"
  }), /* @__PURE__ */ Y.createElement("primitive", rr({
    object: m,
    attach: "material",
    color: i,
    vertexColors: !!a,
    resolution: [d.width, d.height],
    linewidth: (f = n ?? t) !== null && f !== void 0 ? f : 1,
    dashed: s,
    transparent: g === 4
  }, o)));
});
function ru() {
  var c = /* @__PURE__ */ Object.create(null);
  function e(n, t) {
    var r = n.id, s = n.name, o = n.dependencies;
    o === void 0 && (o = []);
    var l = n.init;
    l === void 0 && (l = function() {
    });
    var u = n.getTransferables;
    if (u === void 0 && (u = null), !c[r])
      try {
        o = o.map(function(d) {
          return d && d.isWorkerModule && (e(d, function(h) {
            if (h instanceof Error)
              throw h;
          }), d = c[d.id].value), d;
        }), l = a("<" + s + ">.init", l), u && (u = a("<" + s + ">.getTransferables", u));
        var f = null;
        typeof l == "function" ? f = l.apply(void 0, o) : console.error("worker module init function failed to rehydrate"), c[r] = {
          id: r,
          value: f,
          getTransferables: u
        }, t(f);
      } catch (d) {
        d && d.noLog || console.error(d), t(d);
      }
  }
  function i(n, t) {
    var r, s = n.id, o = n.args;
    (!c[s] || typeof c[s].value != "function") && t(new Error("Worker module " + s + ": not found or its 'init' did not return a function"));
    try {
      var l = (r = c[s]).value.apply(r, o);
      l && typeof l.then == "function" ? l.then(u, function(f) {
        return t(f instanceof Error ? f : new Error("" + f));
      }) : u(l);
    } catch (f) {
      t(f);
    }
    function u(f) {
      try {
        var d = c[s].getTransferables && c[s].getTransferables(f);
        (!d || !Array.isArray(d) || !d.length) && (d = void 0), t(f, d);
      } catch (h) {
        console.error(h), t(h);
      }
    }
  }
  function a(n, t) {
    var r = void 0;
    self.troikaDefine = function(o) {
      return r = o;
    };
    var s = URL.createObjectURL(
      new Blob(
        ["/** " + n.replace(/\*/g, "") + ` **/

troikaDefine(
` + t + `
)`],
        { type: "application/javascript" }
      )
    );
    try {
      importScripts(s);
    } catch (o) {
      console.error(o);
    }
    return URL.revokeObjectURL(s), delete self.troikaDefine, r;
  }
  self.addEventListener("message", function(n) {
    var t = n.data, r = t.messageId, s = t.action, o = t.data;
    try {
      s === "registerModule" && e(o, function(l) {
        l instanceof Error ? postMessage({
          messageId: r,
          success: !1,
          error: l.message
        }) : postMessage({
          messageId: r,
          success: !0,
          result: { isCallable: typeof l == "function" }
        });
      }), s === "callModule" && i(o, function(l, u) {
        l instanceof Error ? postMessage({
          messageId: r,
          success: !1,
          error: l.message
        }) : postMessage({
          messageId: r,
          success: !0,
          result: l
        }, u || void 0);
      });
    } catch (l) {
      postMessage({
        messageId: r,
        success: !1,
        error: l.stack
      });
    }
  });
}
function iu(c) {
  var e = function() {
    for (var i = [], a = arguments.length; a--; ) i[a] = arguments[a];
    return e._getInitResult().then(function(n) {
      if (typeof n == "function")
        return n.apply(void 0, i);
      throw new Error("Worker module function was called but `init` did not return a callable function");
    });
  };
  return e._getInitResult = function() {
    var i = c.dependencies, a = c.init;
    i = Array.isArray(i) ? i.map(function(t) {
      return t && (t = t.onMainThread || t, t._getInitResult && (t = t._getInitResult())), t;
    }) : [];
    var n = Promise.all(i).then(function(t) {
      return a.apply(null, t);
    });
    return e._getInitResult = function() {
      return n;
    }, n;
  }, e;
}
var oa = function() {
  var c = !1;
  if (typeof window < "u" && typeof window.document < "u")
    try {
      var e = new Worker(
        URL.createObjectURL(new Blob([""], { type: "application/javascript" }))
      );
      e.terminate(), c = !0;
    } catch (i) {
      console.log(
        "Troika createWorkerModule: web workers not allowed; falling back to main thread execution. Cause: [" + i.message + "]"
      );
    }
  return oa = function() {
    return c;
  }, c;
}, ou = 0, su = 0, bi = !1, $n = /* @__PURE__ */ Object.create(null), er = /* @__PURE__ */ Object.create(null), Hi = /* @__PURE__ */ Object.create(null);
function Mn(c) {
  if ((!c || typeof c.init != "function") && !bi)
    throw new Error("requires `options.init` function");
  var e = c.dependencies, i = c.init, a = c.getTransferables, n = c.workerId, t = iu(c);
  n == null && (n = "#default");
  var r = "workerModule" + ++ou, s = c.name || r, o = null;
  e = e && e.map(function(u) {
    return typeof u == "function" && !u.workerModuleData && (bi = !0, u = Mn({
      workerId: n,
      name: "<" + s + "> function dependency: " + u.name,
      init: `function(){return (
` + Nr(u) + `
)}`
    }), bi = !1), u && u.workerModuleData && (u = u.workerModuleData), u;
  });
  function l() {
    for (var u = [], f = arguments.length; f--; ) u[f] = arguments[f];
    if (!oa())
      return t.apply(void 0, u);
    if (!o) {
      o = is(n, "registerModule", l.workerModuleData);
      var d = function() {
        o = null, er[n].delete(d);
      };
      (er[n] || (er[n] = /* @__PURE__ */ new Set())).add(d);
    }
    return o.then(function(h) {
      var m = h.isCallable;
      if (m)
        return is(n, "callModule", { id: r, args: u });
      throw new Error("Worker module function was called but `init` did not return a callable function");
    });
  }
  return l.workerModuleData = {
    isWorkerModule: !0,
    id: r,
    name: s,
    dependencies: e,
    init: Nr(i),
    getTransferables: a && Nr(a)
  }, l.onMainThread = t, l;
}
function au(c) {
  er[c] && er[c].forEach(function(e) {
    e();
  }), $n[c] && ($n[c].terminate(), delete $n[c]);
}
function Nr(c) {
  var e = c.toString();
  return !/^function/.test(e) && /^\w+\s*\(/.test(e) && (e = "function " + e), e;
}
function lu(c) {
  var e = $n[c];
  if (!e) {
    var i = Nr(ru);
    e = $n[c] = new Worker(
      URL.createObjectURL(
        new Blob(
          ["/** Worker Module Bootstrap: " + c.replace(/\*/g, "") + ` **/

;(` + i + ")()"],
          { type: "application/javascript" }
        )
      )
    ), e.onmessage = function(a) {
      var n = a.data, t = n.messageId, r = Hi[t];
      if (!r)
        throw new Error("WorkerModule response with empty or unknown messageId");
      delete Hi[t], r(n);
    };
  }
  return e;
}
function is(c, e, i) {
  return new Promise(function(a, n) {
    var t = ++su;
    Hi[t] = function(r) {
      r.success ? a(r.result) : n(new Error("Error in worker " + e + " call: " + r.error));
    }, lu(c).postMessage({
      messageId: t,
      action: e,
      data: i
    });
  });
}
function sa() {
  var c = function(e) {
    function i(j, z, M, P, I, B, k, X) {
      var R = 1 - k;
      X.x = R * R * j + 2 * R * k * M + k * k * I, X.y = R * R * z + 2 * R * k * P + k * k * B;
    }
    function a(j, z, M, P, I, B, k, X, R, D) {
      var G = 1 - R;
      D.x = G * G * G * j + 3 * G * G * R * M + 3 * G * R * R * I + R * R * R * k, D.y = G * G * G * z + 3 * G * G * R * P + 3 * G * R * R * B + R * R * R * X;
    }
    function n(j, z) {
      for (var M = /([MLQCZ])([^MLQCZ]*)/g, P, I, B, k, X; P = M.exec(j); ) {
        var R = P[2].replace(/^\s*|\s*$/g, "").split(/[,\s]+/).map(function(D) {
          return parseFloat(D);
        });
        switch (P[1]) {
          case "M":
            k = I = R[0], X = B = R[1];
            break;
          case "L":
            (R[0] !== k || R[1] !== X) && z("L", k, X, k = R[0], X = R[1]);
            break;
          case "Q": {
            z("Q", k, X, k = R[2], X = R[3], R[0], R[1]);
            break;
          }
          case "C": {
            z("C", k, X, k = R[4], X = R[5], R[0], R[1], R[2], R[3]);
            break;
          }
          case "Z":
            (k !== I || X !== B) && z("L", k, X, I, B);
            break;
        }
      }
    }
    function t(j, z, M) {
      M === void 0 && (M = 16);
      var P = { x: 0, y: 0 };
      n(j, function(I, B, k, X, R, D, G, Z, K) {
        switch (I) {
          case "L":
            z(B, k, X, R);
            break;
          case "Q": {
            for (var H = B, ee = k, te = 1; te < M; te++)
              i(
                B,
                k,
                D,
                G,
                X,
                R,
                te / (M - 1),
                P
              ), z(H, ee, P.x, P.y), H = P.x, ee = P.y;
            break;
          }
          case "C": {
            for (var $ = B, re = k, fe = 1; fe < M; fe++)
              a(
                B,
                k,
                D,
                G,
                Z,
                K,
                X,
                R,
                fe / (M - 1),
                P
              ), z($, re, P.x, P.y), $ = P.x, re = P.y;
            break;
          }
        }
      });
    }
    var r = "precision highp float;attribute vec2 aUV;varying vec2 vUV;void main(){vUV=aUV;gl_Position=vec4(mix(vec2(-1.0),vec2(1.0),aUV),0.0,1.0);}", s = "precision highp float;uniform sampler2D tex;varying vec2 vUV;void main(){gl_FragColor=texture2D(tex,vUV);}", o = /* @__PURE__ */ new WeakMap(), l = {
      premultipliedAlpha: !1,
      preserveDrawingBuffer: !0,
      antialias: !1,
      depth: !1
    };
    function u(j, z) {
      var M = j.getContext ? j.getContext("webgl", l) : j, P = o.get(M);
      if (!P) {
        let G = function($) {
          var re = B[$];
          if (!re && (re = B[$] = M.getExtension($), !re))
            throw new Error($ + " not supported");
          return re;
        }, Z = function($, re) {
          var fe = M.createShader(re);
          return M.shaderSource(fe, $), M.compileShader(fe), fe;
        }, K = function($, re, fe, q) {
          if (!k[$]) {
            var se = {}, oe = {}, V = M.createProgram();
            M.attachShader(V, Z(re, M.VERTEX_SHADER)), M.attachShader(V, Z(fe, M.FRAGMENT_SHADER)), M.linkProgram(V), k[$] = {
              program: V,
              transaction: function(ie) {
                M.useProgram(V), ie({
                  setUniform: function(ne, we) {
                    for (var ae = [], ce = arguments.length - 2; ce-- > 0; ) ae[ce] = arguments[ce + 2];
                    var he = oe[we] || (oe[we] = M.getUniformLocation(V, we));
                    M["uniform" + ne].apply(M, [he].concat(ae));
                  },
                  setAttribute: function(ne, we, ae, ce, he) {
                    var ve = se[ne];
                    ve || (ve = se[ne] = {
                      buf: M.createBuffer(),
                      // TODO should we destroy our buffers?
                      loc: M.getAttribLocation(V, ne),
                      data: null
                    }), M.bindBuffer(M.ARRAY_BUFFER, ve.buf), M.vertexAttribPointer(ve.loc, we, M.FLOAT, !1, 0, 0), M.enableVertexAttribArray(ve.loc), I ? M.vertexAttribDivisor(ve.loc, ce) : G("ANGLE_instanced_arrays").vertexAttribDivisorANGLE(ve.loc, ce), he !== ve.data && (M.bufferData(M.ARRAY_BUFFER, he, ae), ve.data = he);
                  }
                });
              }
            };
          }
          k[$].transaction(q);
        }, H = function($, re) {
          R++;
          try {
            M.activeTexture(M.TEXTURE0 + R);
            var fe = X[$];
            fe || (fe = X[$] = M.createTexture(), M.bindTexture(M.TEXTURE_2D, fe), M.texParameteri(M.TEXTURE_2D, M.TEXTURE_MIN_FILTER, M.NEAREST), M.texParameteri(M.TEXTURE_2D, M.TEXTURE_MAG_FILTER, M.NEAREST)), M.bindTexture(M.TEXTURE_2D, fe), re(fe, R);
          } finally {
            R--;
          }
        }, ee = function($, re, fe) {
          var q = M.createFramebuffer();
          D.push(q), M.bindFramebuffer(M.FRAMEBUFFER, q), M.activeTexture(M.TEXTURE0 + re), M.bindTexture(M.TEXTURE_2D, $), M.framebufferTexture2D(M.FRAMEBUFFER, M.COLOR_ATTACHMENT0, M.TEXTURE_2D, $, 0);
          try {
            fe(q);
          } finally {
            M.deleteFramebuffer(q), M.bindFramebuffer(M.FRAMEBUFFER, D[--D.length - 1] || null);
          }
        }, te = function() {
          B = {}, k = {}, X = {}, R = -1, D.length = 0;
        };
        var I = typeof WebGL2RenderingContext < "u" && M instanceof WebGL2RenderingContext, B = {}, k = {}, X = {}, R = -1, D = [];
        M.canvas.addEventListener("webglcontextlost", function($) {
          te(), $.preventDefault();
        }, !1), o.set(M, P = {
          gl: M,
          isWebGL2: I,
          getExtension: G,
          withProgram: K,
          withTexture: H,
          withTextureFramebuffer: ee,
          handleContextLoss: te
        });
      }
      z(P);
    }
    function f(j, z, M, P, I, B, k, X) {
      k === void 0 && (k = 15), X === void 0 && (X = null), u(j, function(R) {
        var D = R.gl, G = R.withProgram, Z = R.withTexture;
        Z("copy", function(K, H) {
          D.texImage2D(D.TEXTURE_2D, 0, D.RGBA, I, B, 0, D.RGBA, D.UNSIGNED_BYTE, z), G("copy", r, s, function(ee) {
            var te = ee.setUniform, $ = ee.setAttribute;
            $("aUV", 2, D.STATIC_DRAW, 0, new Float32Array([0, 0, 2, 0, 0, 2])), te("1i", "image", H), D.bindFramebuffer(D.FRAMEBUFFER, X || null), D.disable(D.BLEND), D.colorMask(k & 8, k & 4, k & 2, k & 1), D.viewport(M, P, I, B), D.scissor(M, P, I, B), D.drawArrays(D.TRIANGLES, 0, 3);
          });
        });
      });
    }
    function d(j, z, M) {
      var P = j.width, I = j.height;
      u(j, function(B) {
        var k = B.gl, X = new Uint8Array(P * I * 4);
        k.readPixels(0, 0, P, I, k.RGBA, k.UNSIGNED_BYTE, X), j.width = z, j.height = M, f(k, X, 0, 0, P, I);
      });
    }
    var h = /* @__PURE__ */ Object.freeze({
      __proto__: null,
      withWebGLContext: u,
      renderImageData: f,
      resizeWebGLCanvasWithoutClearing: d
    });
    function m(j, z, M, P, I, B) {
      B === void 0 && (B = 1);
      var k = new Uint8Array(j * z), X = P[2] - P[0], R = P[3] - P[1], D = [];
      t(M, function($, re, fe, q) {
        D.push({
          x1: $,
          y1: re,
          x2: fe,
          y2: q,
          minX: Math.min($, fe),
          minY: Math.min(re, q),
          maxX: Math.max($, fe),
          maxY: Math.max(re, q)
        });
      }), D.sort(function($, re) {
        return $.maxX - re.maxX;
      });
      for (var G = 0; G < j; G++)
        for (var Z = 0; Z < z; Z++) {
          var K = ee(
            P[0] + X * (G + 0.5) / j,
            P[1] + R * (Z + 0.5) / z
          ), H = Math.pow(1 - Math.abs(K) / I, B) / 2;
          K < 0 && (H = 1 - H), H = Math.max(0, Math.min(255, Math.round(H * 255))), k[Z * j + G] = H;
        }
      return k;
      function ee($, re) {
        for (var fe = 1 / 0, q = 1 / 0, se = D.length; se--; ) {
          var oe = D[se];
          if (oe.maxX + q <= $)
            break;
          if ($ + q > oe.minX && re - q < oe.maxY && re + q > oe.minY) {
            var V = x($, re, oe.x1, oe.y1, oe.x2, oe.y2);
            V < fe && (fe = V, q = Math.sqrt(fe));
          }
        }
        return te($, re) && (q = -q), q;
      }
      function te($, re) {
        for (var fe = 0, q = D.length; q--; ) {
          var se = D[q];
          if (se.maxX <= $)
            break;
          var oe = se.y1 > re != se.y2 > re && $ < (se.x2 - se.x1) * (re - se.y1) / (se.y2 - se.y1) + se.x1;
          oe && (fe += se.y1 < se.y2 ? 1 : -1);
        }
        return fe !== 0;
      }
    }
    function g(j, z, M, P, I, B, k, X, R, D) {
      B === void 0 && (B = 1), X === void 0 && (X = 0), R === void 0 && (R = 0), D === void 0 && (D = 0), p(j, z, M, P, I, B, k, null, X, R, D);
    }
    function p(j, z, M, P, I, B, k, X, R, D, G) {
      B === void 0 && (B = 1), R === void 0 && (R = 0), D === void 0 && (D = 0), G === void 0 && (G = 0);
      for (var Z = m(j, z, M, P, I, B), K = new Uint8Array(Z.length * 4), H = 0; H < Z.length; H++)
        K[H * 4 + G] = Z[H];
      f(k, K, R, D, j, z, 1 << 3 - G, X);
    }
    function x(j, z, M, P, I, B) {
      var k = I - M, X = B - P, R = k * k + X * X, D = R ? Math.max(0, Math.min(1, ((j - M) * k + (z - P) * X) / R)) : 0, G = j - (M + D * k), Z = z - (P + D * X);
      return G * G + Z * Z;
    }
    var b = /* @__PURE__ */ Object.freeze({
      __proto__: null,
      generate: m,
      generateIntoCanvas: g,
      generateIntoFramebuffer: p
    }), y = "precision highp float;uniform vec4 uGlyphBounds;attribute vec2 aUV;attribute vec4 aLineSegment;varying vec4 vLineSegment;varying vec2 vGlyphXY;void main(){vLineSegment=aLineSegment;vGlyphXY=mix(uGlyphBounds.xy,uGlyphBounds.zw,aUV);gl_Position=vec4(mix(vec2(-1.0),vec2(1.0),aUV),0.0,1.0);}", v = "precision highp float;uniform vec4 uGlyphBounds;uniform float uMaxDistance;uniform float uExponent;varying vec4 vLineSegment;varying vec2 vGlyphXY;float absDistToSegment(vec2 point,vec2 lineA,vec2 lineB){vec2 lineDir=lineB-lineA;float lenSq=dot(lineDir,lineDir);float t=lenSq==0.0 ? 0.0 : clamp(dot(point-lineA,lineDir)/lenSq,0.0,1.0);vec2 linePt=lineA+t*lineDir;return distance(point,linePt);}void main(){vec4 seg=vLineSegment;vec2 p=vGlyphXY;float dist=absDistToSegment(p,seg.xy,seg.zw);float val=pow(1.0-clamp(dist/uMaxDistance,0.0,1.0),uExponent)*0.5;bool crossing=(seg.y>p.y!=seg.w>p.y)&&(p.x<(seg.z-seg.x)*(p.y-seg.y)/(seg.w-seg.y)+seg.x);bool crossingUp=crossing&&vLineSegment.y<vLineSegment.w;gl_FragColor=vec4(crossingUp ? 1.0/255.0 : 0.0,crossing&&!crossingUp ? 1.0/255.0 : 0.0,0.0,val);}", _ = "precision highp float;uniform sampler2D tex;varying vec2 vUV;void main(){vec4 color=texture2D(tex,vUV);bool inside=color.r!=color.g;float val=inside ? 1.0-color.a : color.a;gl_FragColor=vec4(val);}", w = new Float32Array([0, 0, 2, 0, 0, 2]), S = null, A = !1, C = {}, E = /* @__PURE__ */ new WeakMap();
    function F(j) {
      if (!A && !O(j))
        throw new Error("WebGL generation not supported");
    }
    function T(j, z, M, P, I, B, k) {
      if (B === void 0 && (B = 1), k === void 0 && (k = null), !k && (k = S, !k)) {
        var X = typeof OffscreenCanvas == "function" ? new OffscreenCanvas(1, 1) : typeof document < "u" ? document.createElement("canvas") : null;
        if (!X)
          throw new Error("OffscreenCanvas or DOM canvas not supported");
        k = S = X.getContext("webgl", { depth: !1 });
      }
      F(k);
      var R = new Uint8Array(j * z * 4);
      u(k, function(K) {
        var H = K.gl, ee = K.withTexture, te = K.withTextureFramebuffer;
        ee("readable", function($, re) {
          H.texImage2D(H.TEXTURE_2D, 0, H.RGBA, j, z, 0, H.RGBA, H.UNSIGNED_BYTE, null), te($, re, function(fe) {
            U(
              j,
              z,
              M,
              P,
              I,
              B,
              H,
              fe,
              0,
              0,
              0
              // red channel
            ), H.readPixels(0, 0, j, z, H.RGBA, H.UNSIGNED_BYTE, R);
          });
        });
      });
      for (var D = new Uint8Array(j * z), G = 0, Z = 0; G < R.length; G += 4)
        D[Z++] = R[G];
      return D;
    }
    function L(j, z, M, P, I, B, k, X, R, D) {
      B === void 0 && (B = 1), X === void 0 && (X = 0), R === void 0 && (R = 0), D === void 0 && (D = 0), U(j, z, M, P, I, B, k, null, X, R, D);
    }
    function U(j, z, M, P, I, B, k, X, R, D, G) {
      B === void 0 && (B = 1), R === void 0 && (R = 0), D === void 0 && (D = 0), G === void 0 && (G = 0), F(k);
      var Z = [];
      t(M, function(K, H, ee, te) {
        Z.push(K, H, ee, te);
      }), Z = new Float32Array(Z), u(k, function(K) {
        var H = K.gl, ee = K.isWebGL2, te = K.getExtension, $ = K.withProgram, re = K.withTexture, fe = K.withTextureFramebuffer, q = K.handleContextLoss;
        if (re("rawDistances", function(se, oe) {
          (j !== se._lastWidth || z !== se._lastHeight) && H.texImage2D(
            H.TEXTURE_2D,
            0,
            H.RGBA,
            se._lastWidth = j,
            se._lastHeight = z,
            0,
            H.RGBA,
            H.UNSIGNED_BYTE,
            null
          ), $("main", y, v, function(V) {
            var me = V.setAttribute, ie = V.setUniform, le = !ee && te("ANGLE_instanced_arrays"), ne = !ee && te("EXT_blend_minmax");
            me("aUV", 2, H.STATIC_DRAW, 0, w), me("aLineSegment", 4, H.DYNAMIC_DRAW, 1, Z), ie.apply(void 0, ["4f", "uGlyphBounds"].concat(P)), ie("1f", "uMaxDistance", I), ie("1f", "uExponent", B), fe(se, oe, function(we) {
              H.enable(H.BLEND), H.colorMask(!0, !0, !0, !0), H.viewport(0, 0, j, z), H.scissor(0, 0, j, z), H.blendFunc(H.ONE, H.ONE), H.blendEquationSeparate(H.FUNC_ADD, ee ? H.MAX : ne.MAX_EXT), H.clear(H.COLOR_BUFFER_BIT), ee ? H.drawArraysInstanced(H.TRIANGLES, 0, 3, Z.length / 4) : le.drawArraysInstancedANGLE(H.TRIANGLES, 0, 3, Z.length / 4);
            });
          }), $("post", r, _, function(V) {
            V.setAttribute("aUV", 2, H.STATIC_DRAW, 0, w), V.setUniform("1i", "tex", oe), H.bindFramebuffer(H.FRAMEBUFFER, X), H.disable(H.BLEND), H.colorMask(G === 0, G === 1, G === 2, G === 3), H.viewport(R, D, j, z), H.scissor(R, D, j, z), H.drawArrays(H.TRIANGLES, 0, 3);
          });
        }), H.isContextLost())
          throw q(), new Error("webgl context lost");
      });
    }
    function O(j) {
      var z = !j || j === S ? C : j.canvas || j, M = E.get(z);
      if (M === void 0) {
        A = !0;
        var P = null;
        try {
          var I = [
            97,
            106,
            97,
            61,
            99,
            137,
            118,
            80,
            80,
            118,
            137,
            99,
            61,
            97,
            106,
            97
          ], B = T(
            4,
            4,
            "M8,8L16,8L24,24L16,24Z",
            [0, 0, 32, 32],
            24,
            1,
            j
          );
          M = B && I.length === B.length && B.every(function(k, X) {
            return k === I[X];
          }), M || (P = "bad trial run results", console.info(I, B));
        } catch (k) {
          M = !1, P = k.message;
        }
        P && console.warn("WebGL SDF generation not supported:", P), A = !1, E.set(z, M);
      }
      return M;
    }
    var N = /* @__PURE__ */ Object.freeze({
      __proto__: null,
      generate: T,
      generateIntoCanvas: L,
      generateIntoFramebuffer: U,
      isSupported: O
    });
    function J(j, z, M, P, I, B) {
      I === void 0 && (I = Math.max(P[2] - P[0], P[3] - P[1]) / 2), B === void 0 && (B = 1);
      try {
        return T.apply(N, arguments);
      } catch (k) {
        return console.info("WebGL SDF generation failed, falling back to JS", k), m.apply(b, arguments);
      }
    }
    function Q(j, z, M, P, I, B, k, X, R, D) {
      I === void 0 && (I = Math.max(P[2] - P[0], P[3] - P[1]) / 2), B === void 0 && (B = 1), X === void 0 && (X = 0), R === void 0 && (R = 0), D === void 0 && (D = 0);
      try {
        return L.apply(N, arguments);
      } catch (G) {
        return console.info("WebGL SDF generation failed, falling back to JS", G), g.apply(b, arguments);
      }
    }
    return e.forEachPathCommand = n, e.generate = J, e.generateIntoCanvas = Q, e.javascript = b, e.pathToLineSegments = t, e.webgl = N, e.webglUtils = h, Object.defineProperty(e, "__esModule", { value: !0 }), e;
  }({});
  return c;
}
function cu() {
  var c = function(e) {
    var i = {
      R: "13k,1a,2,3,3,2+1j,ch+16,a+1,5+2,2+n,5,a,4,6+16,4+3,h+1b,4mo,179q,2+9,2+11,2i9+7y,2+68,4,3+4,5+13,4+3,2+4k,3+29,8+cf,1t+7z,w+17,3+3m,1t+3z,16o1+5r,8+30,8+mc,29+1r,29+4v,75+73",
      EN: "1c+9,3d+1,6,187+9,513,4+5,7+9,sf+j,175h+9,qw+q,161f+1d,4xt+a,25i+9",
      ES: "17,2,6dp+1,f+1,av,16vr,mx+1,4o,2",
      ET: "z+2,3h+3,b+1,ym,3e+1,2o,p4+1,8,6u,7c,g6,1wc,1n9+4,30+1b,2n,6d,qhx+1,h0m,a+1,49+2,63+1,4+1,6bb+3,12jj",
      AN: "16o+5,2j+9,2+1,35,ed,1ff2+9,87+u",
      CS: "18,2+1,b,2u,12k,55v,l,17v0,2,3,53,2+1,b",
      B: "a,3,f+2,2v,690",
      S: "9,2,k",
      WS: "c,k,4f4,1vk+a,u,1j,335",
      ON: "x+1,4+4,h+5,r+5,r+3,z,5+3,2+1,2+1,5,2+2,3+4,o,w,ci+1,8+d,3+d,6+8,2+g,39+1,9,6+1,2,33,b8,3+1,3c+1,7+1,5r,b,7h+3,sa+5,2,3i+6,jg+3,ur+9,2v,ij+1,9g+9,7+a,8m,4+1,49+x,14u,2+2,c+2,e+2,e+2,e+1,i+n,e+e,2+p,u+2,e+2,36+1,2+3,2+1,b,2+2,6+5,2,2,2,h+1,5+4,6+3,3+f,16+2,5+3l,3+81,1y+p,2+40,q+a,m+13,2r+ch,2+9e,75+hf,3+v,2+2w,6e+5,f+6,75+2a,1a+p,2+2g,d+5x,r+b,6+3,4+o,g,6+1,6+2,2k+1,4,2j,5h+z,1m+1,1e+f,t+2,1f+e,d+3,4o+3,2s+1,w,535+1r,h3l+1i,93+2,2s,b+1,3l+x,2v,4g+3,21+3,kz+1,g5v+1,5a,j+9,n+v,2,3,2+8,2+1,3+2,2,3,46+1,4+4,h+5,r+5,r+a,3h+2,4+6,b+4,78,1r+24,4+c,4,1hb,ey+6,103+j,16j+c,1ux+7,5+g,fsh,jdq+1t,4,57+2e,p1,1m,1m,1m,1m,4kt+1,7j+17,5+2r,d+e,3+e,2+e,2+10,m+4,w,1n+5,1q,4z+5,4b+rb,9+c,4+c,4+37,d+2g,8+b,l+b,5+1j,9+9,7+13,9+t,3+1,27+3c,2+29,2+3q,d+d,3+4,4+2,6+6,a+o,8+6,a+2,e+6,16+42,2+1i",
      BN: "0+8,6+d,2s+5,2+p,e,4m9,1kt+2,2b+5,5+5,17q9+v,7k,6p+8,6+1,119d+3,440+7,96s+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+75,6p+2rz,1ben+1,1ekf+1,1ekf+1",
      NSM: "lc+33,7o+6,7c+18,2,2+1,2+1,2,21+a,1d+k,h,2u+6,3+5,3+1,2+3,10,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,g+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+g,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,k1+w,2db+2,3y,2p+v,ff+3,30+1,n9x+3,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,r2,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+5,3+1,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2d+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,f0c+4,1o+6,t5,1s+3,2a,f5l+1,43t+2,i+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,gzhy+6n",
      AL: "16w,3,2,e+1b,z+2,2+2s,g+1,8+1,b+m,2+t,s+2i,c+e,4h+f,1d+1e,1bwe+dp,3+3z,x+c,2+1,35+3y,2rm+z,5+7,b+5,dt+l,c+u,17nl+27,1t+27,4x+6n,3+d",
      LRO: "6ct",
      RLO: "6cu",
      LRE: "6cq",
      RLE: "6cr",
      PDF: "6cs",
      LRI: "6ee",
      RLI: "6ef",
      FSI: "6eg",
      PDI: "6eh"
    }, a = {}, n = {};
    a.L = 1, n[1] = "L", Object.keys(i).forEach(function(q, se) {
      a[q] = 1 << se + 1, n[a[q]] = q;
    }), Object.freeze(a);
    var t = a.LRI | a.RLI | a.FSI, r = a.L | a.R | a.AL, s = a.B | a.S | a.WS | a.ON | a.FSI | a.LRI | a.RLI | a.PDI, o = a.BN | a.RLE | a.LRE | a.RLO | a.LRO | a.PDF, l = a.S | a.WS | a.B | t | a.PDI | o, u = null;
    function f() {
      if (!u) {
        u = /* @__PURE__ */ new Map();
        var q = function(oe) {
          if (i.hasOwnProperty(oe)) {
            var V = 0;
            i[oe].split(",").forEach(function(me) {
              var ie = me.split("+"), le = ie[0], ne = ie[1];
              le = parseInt(le, 36), ne = ne ? parseInt(ne, 36) : 0, u.set(V += le, a[oe]);
              for (var we = 0; we < ne; we++)
                u.set(++V, a[oe]);
            });
          }
        };
        for (var se in i) q(se);
      }
    }
    function d(q) {
      return f(), u.get(q.codePointAt(0)) || a.L;
    }
    function h(q) {
      return n[d(q)];
    }
    var m = {
      pairs: "14>1,1e>2,u>2,2wt>1,1>1,1ge>1,1wp>1,1j>1,f>1,hm>1,1>1,u>1,u6>1,1>1,+5,28>1,w>1,1>1,+3,b8>1,1>1,+3,1>3,-1>-1,3>1,1>1,+2,1s>1,1>1,x>1,th>1,1>1,+2,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,4q>1,1e>2,u>2,2>1,+1",
      canonical: "6f1>-6dx,6dy>-6dx,6ec>-6ed,6ee>-6ed,6ww>2jj,-2ji>2jj,14r4>-1e7l,1e7m>-1e7l,1e7m>-1e5c,1e5d>-1e5b,1e5c>-14qx,14qy>-14qx,14vn>-1ecg,1ech>-1ecg,1edu>-1ecg,1eci>-1ecg,1eda>-1ecg,1eci>-1ecg,1eci>-168q,168r>-168q,168s>-14ye,14yf>-14ye"
    };
    function g(q, se) {
      var oe = 36, V = 0, me = /* @__PURE__ */ new Map(), ie = se && /* @__PURE__ */ new Map(), le;
      return q.split(",").forEach(function ne(we) {
        if (we.indexOf("+") !== -1)
          for (var ae = +we; ae--; )
            ne(le);
        else {
          le = we;
          var ce = we.split(">"), he = ce[0], ve = ce[1];
          he = String.fromCodePoint(V += parseInt(he, oe)), ve = String.fromCodePoint(V += parseInt(ve, oe)), me.set(he, ve), se && ie.set(ve, he);
        }
      }), { map: me, reverseMap: ie };
    }
    var p, x, b;
    function y() {
      if (!p) {
        var q = g(m.pairs, !0), se = q.map, oe = q.reverseMap;
        p = se, x = oe, b = g(m.canonical, !1).map;
      }
    }
    function v(q) {
      return y(), p.get(q) || null;
    }
    function _(q) {
      return y(), x.get(q) || null;
    }
    function w(q) {
      return y(), b.get(q) || null;
    }
    var S = a.L, A = a.R, C = a.EN, E = a.ES, F = a.ET, T = a.AN, L = a.CS, U = a.B, O = a.S, N = a.ON, J = a.BN, Q = a.NSM, j = a.AL, z = a.LRO, M = a.RLO, P = a.LRE, I = a.RLE, B = a.PDF, k = a.LRI, X = a.RLI, R = a.FSI, D = a.PDI;
    function G(q, se) {
      for (var oe = 125, V = new Uint32Array(q.length), me = 0; me < q.length; me++)
        V[me] = d(q[me]);
      var ie = /* @__PURE__ */ new Map();
      function le(tt, xt) {
        var nt = V[tt];
        V[tt] = xt, ie.set(nt, ie.get(nt) - 1), nt & s && ie.set(s, ie.get(s) - 1), ie.set(xt, (ie.get(xt) || 0) + 1), xt & s && ie.set(s, (ie.get(s) || 0) + 1);
      }
      for (var ne = new Uint8Array(q.length), we = /* @__PURE__ */ new Map(), ae = [], ce = null, he = 0; he < q.length; he++)
        ce || ae.push(ce = {
          start: he,
          end: q.length - 1,
          // 3.3.1 P2-P3: Determine the paragraph level
          level: se === "rtl" ? 1 : se === "ltr" ? 0 : ko(he, !1)
        }), V[he] & U && (ce.end = he, ce = null);
      for (var ve = I | P | M | z | t | D | B | U, Ce = function(tt) {
        return tt + (tt & 1 ? 1 : 2);
      }, Fe = function(tt) {
        return tt + (tt & 1 ? 2 : 1);
      }, xe = 0; xe < ae.length; xe++) {
        ce = ae[xe];
        var be = [{
          _level: ce.level,
          _override: 0,
          //0=neutral, 1=L, 2=R
          _isolate: 0
          //bool
        }], de = void 0, ke = 0, Ue = 0, et = 0;
        ie.clear();
        for (var Me = ce.start; Me <= ce.end; Me++) {
          var pe = V[Me];
          if (de = be[be.length - 1], ie.set(pe, (ie.get(pe) || 0) + 1), pe & s && ie.set(s, (ie.get(s) || 0) + 1), pe & ve)
            if (pe & (I | P)) {
              ne[Me] = de._level;
              var Te = (pe === I ? Fe : Ce)(de._level);
              Te <= oe && !ke && !Ue ? be.push({
                _level: Te,
                _override: 0,
                _isolate: 0
              }) : ke || Ue++;
            } else if (pe & (M | z)) {
              ne[Me] = de._level;
              var kt = (pe === M ? Fe : Ce)(de._level);
              kt <= oe && !ke && !Ue ? be.push({
                _level: kt,
                _override: pe & M ? A : S,
                _isolate: 0
              }) : ke || Ue++;
            } else if (pe & t) {
              pe & R && (pe = ko(Me + 1, !0) === 1 ? X : k), ne[Me] = de._level, de._override && le(Me, de._override);
              var Ae = (pe === X ? Fe : Ce)(de._level);
              Ae <= oe && ke === 0 && Ue === 0 ? (et++, be.push({
                _level: Ae,
                _override: 0,
                _isolate: 1,
                _isolInitIndex: Me
              })) : ke++;
            } else if (pe & D) {
              if (ke > 0)
                ke--;
              else if (et > 0) {
                for (Ue = 0; !be[be.length - 1]._isolate; )
                  be.pop();
                var _e = be[be.length - 1]._isolInitIndex;
                _e != null && (we.set(_e, Me), we.set(Me, _e)), be.pop(), et--;
              }
              de = be[be.length - 1], ne[Me] = de._level, de._override && le(Me, de._override);
            } else pe & B ? (ke === 0 && (Ue > 0 ? Ue-- : !de._isolate && be.length > 1 && (be.pop(), de = be[be.length - 1])), ne[Me] = de._level) : pe & U && (ne[Me] = ce.level);
          else
            ne[Me] = de._level, de._override && pe !== J && le(Me, de._override);
        }
        for (var Ge = [], Re = null, ye = ce.start; ye <= ce.end; ye++) {
          var Pe = V[ye];
          if (!(Pe & o)) {
            var Je = ne[ye], qe = Pe & t, je = Pe === D;
            Re && Je === Re._level ? (Re._end = ye, Re._endsWithIsolInit = qe) : Ge.push(Re = {
              _start: ye,
              _end: ye,
              _level: Je,
              _startsWithPDI: je,
              _endsWithIsolInit: qe
            });
          }
        }
        for (var vt = [], It = 0; It < Ge.length; It++) {
          var Lt = Ge[It];
          if (!Lt._startsWithPDI || Lt._startsWithPDI && !we.has(Lt._start)) {
            for (var Bt = [Re = Lt], qt = void 0; Re && Re._endsWithIsolInit && (qt = we.get(Re._end)) != null; )
              for (var Ut = It + 1; Ut < Ge.length; Ut++)
                if (Ge[Ut]._start === qt) {
                  Bt.push(Re = Ge[Ut]);
                  break;
                }
            for (var Ze = [], Jt = 0; Jt < Bt.length; Jt++)
              for (var mo = Bt[Jt], Kr = mo._start; Kr <= mo._end; Kr++)
                Ze.push(Kr);
            for (var Aa = ne[Ze[0]], go = ce.level, ir = Ze[0] - 1; ir >= 0; ir--)
              if (!(V[ir] & o)) {
                go = ne[ir];
                break;
              }
            var Yr = Ze[Ze.length - 1], Ea = ne[Yr], vo = ce.level;
            if (!(V[Yr] & t)) {
              for (var or = Yr + 1; or <= ce.end; or++)
                if (!(V[or] & o)) {
                  vo = ne[or];
                  break;
                }
            }
            vt.push({
              _seqIndices: Ze,
              _sosType: Math.max(go, Aa) % 2 ? A : S,
              _eosType: Math.max(vo, Ea) % 2 ? A : S
            });
          }
        }
        for (var qr = 0; qr < vt.length; qr++) {
          var Jr = vt[qr], ue = Jr._seqIndices, Un = Jr._sosType, Ca = Jr._eosType, cn = ne[ue[0]] & 1 ? A : S;
          if (ie.get(Q))
            for (var sr = 0; sr < ue.length; sr++) {
              var yo = ue[sr];
              if (V[yo] & Q) {
                for (var Zr = Un, ar = sr - 1; ar >= 0; ar--)
                  if (!(V[ue[ar]] & o)) {
                    Zr = V[ue[ar]];
                    break;
                  }
                le(yo, Zr & (t | D) ? N : Zr);
              }
            }
          if (ie.get(C))
            for (var lr = 0; lr < ue.length; lr++) {
              var xo = ue[lr];
              if (V[xo] & C)
                for (var cr = lr - 1; cr >= -1; cr--) {
                  var bo = cr === -1 ? Un : V[ue[cr]];
                  if (bo & r) {
                    bo === j && le(xo, T);
                    break;
                  }
                }
            }
          if (ie.get(j))
            for (var Qr = 0; Qr < ue.length; Qr++) {
              var _o = ue[Qr];
              V[_o] & j && le(_o, A);
            }
          if (ie.get(E) || ie.get(L))
            for (var Rn = 1; Rn < ue.length - 1; Rn++) {
              var $r = ue[Rn];
              if (V[$r] & (E | L)) {
                for (var un = 0, ei = 0, ti = Rn - 1; ti >= 0 && (un = V[ue[ti]], !!(un & o)); ti--)
                  ;
                for (var ni = Rn + 1; ni < ue.length && (ei = V[ue[ni]], !!(ei & o)); ni++)
                  ;
                un === ei && (V[$r] === E ? un === C : un & (C | T)) && le($r, un);
              }
            }
          if (ie.get(C))
            for (var wt = 0; wt < ue.length; wt++) {
              var Ma = ue[wt];
              if (V[Ma] & C) {
                for (var ur = wt - 1; ur >= 0 && V[ue[ur]] & (F | o); ur--)
                  le(ue[ur], C);
                for (wt++; wt < ue.length && V[ue[wt]] & (F | o | C); wt++)
                  V[ue[wt]] !== C && le(ue[wt], C);
              }
            }
          if (ie.get(F) || ie.get(E) || ie.get(L))
            for (var Pn = 0; Pn < ue.length; Pn++) {
              var So = ue[Pn];
              if (V[So] & (F | E | L)) {
                le(So, N);
                for (var fr = Pn - 1; fr >= 0 && V[ue[fr]] & o; fr--)
                  le(ue[fr], N);
                for (var dr = Pn + 1; dr < ue.length && V[ue[dr]] & o; dr++)
                  le(ue[dr], N);
              }
            }
          if (ie.get(C))
            for (var ri = 0, wo = Un; ri < ue.length; ri++) {
              var To = ue[ri], ii = V[To];
              ii & C ? wo === S && le(To, S) : ii & r && (wo = ii);
            }
          if (ie.get(s)) {
            var Fn = A | C | T, Ao = Fn | S, hr = [];
            {
              for (var fn = [], dn = 0; dn < ue.length; dn++)
                if (V[ue[dn]] & s) {
                  var Dn = q[ue[dn]], Eo = void 0;
                  if (v(Dn) !== null)
                    if (fn.length < 63)
                      fn.push({ char: Dn, seqIndex: dn });
                    else
                      break;
                  else if ((Eo = _(Dn)) !== null)
                    for (var kn = fn.length - 1; kn >= 0; kn--) {
                      var oi = fn[kn].char;
                      if (oi === Eo || oi === _(w(Dn)) || v(w(oi)) === Dn) {
                        hr.push([fn[kn].seqIndex, dn]), fn.length = kn;
                        break;
                      }
                    }
                }
              hr.sort(function(tt, xt) {
                return tt[0] - xt[0];
              });
            }
            for (var si = 0; si < hr.length; si++) {
              for (var Co = hr[si], pr = Co[0], ai = Co[1], Mo = !1, yt = 0, li = pr + 1; li < ai; li++) {
                var Lo = ue[li];
                if (V[Lo] & Ao) {
                  Mo = !0;
                  var Uo = V[Lo] & Fn ? A : S;
                  if (Uo === cn) {
                    yt = Uo;
                    break;
                  }
                }
              }
              if (Mo && !yt) {
                yt = Un;
                for (var ci = pr - 1; ci >= 0; ci--) {
                  var Ro = ue[ci];
                  if (V[Ro] & Ao) {
                    var Po = V[Ro] & Fn ? A : S;
                    Po !== cn ? yt = Po : yt = cn;
                    break;
                  }
                }
              }
              if (yt) {
                if (V[ue[pr]] = V[ue[ai]] = yt, yt !== cn) {
                  for (var In = pr + 1; In < ue.length; In++)
                    if (!(V[ue[In]] & o)) {
                      d(q[ue[In]]) & Q && (V[ue[In]] = yt);
                      break;
                    }
                }
                if (yt !== cn) {
                  for (var Bn = ai + 1; Bn < ue.length; Bn++)
                    if (!(V[ue[Bn]] & o)) {
                      d(q[ue[Bn]]) & Q && (V[ue[Bn]] = yt);
                      break;
                    }
                }
              }
            }
            for (var Ot = 0; Ot < ue.length; Ot++)
              if (V[ue[Ot]] & s) {
                for (var Fo = Ot, ui = Ot, fi = Un, On = Ot - 1; On >= 0; On--)
                  if (V[ue[On]] & o)
                    Fo = On;
                  else {
                    fi = V[ue[On]] & Fn ? A : S;
                    break;
                  }
                for (var Do = Ca, Nn = Ot + 1; Nn < ue.length; Nn++)
                  if (V[ue[Nn]] & (s | o))
                    ui = Nn;
                  else {
                    Do = V[ue[Nn]] & Fn ? A : S;
                    break;
                  }
                for (var di = Fo; di <= ui; di++)
                  V[ue[di]] = fi === Do ? fi : cn;
                Ot = ui;
              }
          }
        }
        for (var st = ce.start; st <= ce.end; st++) {
          var La = ne[st], mr = V[st];
          if (La & 1 ? mr & (S | C | T) && ne[st]++ : mr & A ? ne[st]++ : mr & (T | C) && (ne[st] += 2), mr & o && (ne[st] = st === 0 ? ce.level : ne[st - 1]), st === ce.end || d(q[st]) & (O | U))
            for (var gr = st; gr >= 0 && d(q[gr]) & l; gr--)
              ne[gr] = ce.level;
        }
      }
      return {
        levels: ne,
        paragraphs: ae
      };
      function ko(tt, xt) {
        for (var nt = tt; nt < q.length; nt++) {
          var Nt = V[nt];
          if (Nt & (A | j))
            return 1;
          if (Nt & (U | S) || xt && Nt === D)
            return 0;
          if (Nt & t) {
            var Io = Ua(nt);
            nt = Io === -1 ? q.length : Io;
          }
        }
        return 0;
      }
      function Ua(tt) {
        for (var xt = 1, nt = tt + 1; nt < q.length; nt++) {
          var Nt = V[nt];
          if (Nt & U)
            break;
          if (Nt & D) {
            if (--xt === 0)
              return nt;
          } else Nt & t && xt++;
        }
        return -1;
      }
    }
    var Z = "14>1,j>2,t>2,u>2,1a>g,2v3>1,1>1,1ge>1,1wd>1,b>1,1j>1,f>1,ai>3,-2>3,+1,8>1k0,-1jq>1y7,-1y6>1hf,-1he>1h6,-1h5>1ha,-1h8>1qi,-1pu>1,6>3u,-3s>7,6>1,1>1,f>1,1>1,+2,3>1,1>1,+13,4>1,1>1,6>1eo,-1ee>1,3>1mg,-1me>1mk,-1mj>1mi,-1mg>1mi,-1md>1,1>1,+2,1>10k,-103>1,1>1,4>1,5>1,1>1,+10,3>1,1>8,-7>8,+1,-6>7,+1,a>1,1>1,u>1,u6>1,1>1,+5,26>1,1>1,2>1,2>2,8>1,7>1,4>1,1>1,+5,b8>1,1>1,+3,1>3,-2>1,2>1,1>1,+2,c>1,3>1,1>1,+2,h>1,3>1,a>1,1>1,2>1,3>1,1>1,d>1,f>1,3>1,1a>1,1>1,6>1,7>1,13>1,k>1,1>1,+19,4>1,1>1,+2,2>1,1>1,+18,m>1,a>1,1>1,lk>1,1>1,4>1,2>1,f>1,3>1,1>1,+3,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,6>1,4j>1,j>2,t>2,u>2,2>1,+1", K;
    function H() {
      if (!K) {
        var q = g(Z, !0), se = q.map, oe = q.reverseMap;
        oe.forEach(function(V, me) {
          se.set(me, V);
        }), K = se;
      }
    }
    function ee(q) {
      return H(), K.get(q) || null;
    }
    function te(q, se, oe, V) {
      var me = q.length;
      oe = Math.max(0, oe == null ? 0 : +oe), V = Math.min(me - 1, V == null ? me - 1 : +V);
      for (var ie = /* @__PURE__ */ new Map(), le = oe; le <= V; le++)
        if (se[le] & 1) {
          var ne = ee(q[le]);
          ne !== null && ie.set(le, ne);
        }
      return ie;
    }
    function $(q, se, oe, V) {
      var me = q.length;
      oe = Math.max(0, oe == null ? 0 : +oe), V = Math.min(me - 1, V == null ? me - 1 : +V);
      var ie = [];
      return se.paragraphs.forEach(function(le) {
        var ne = Math.max(oe, le.start), we = Math.min(V, le.end);
        if (ne < we) {
          for (var ae = se.levels.slice(ne, we + 1), ce = we; ce >= ne && d(q[ce]) & l; ce--)
            ae[ce] = le.level;
          for (var he = le.level, ve = 1 / 0, Ce = 0; Ce < ae.length; Ce++) {
            var Fe = ae[Ce];
            Fe > he && (he = Fe), Fe < ve && (ve = Fe | 1);
          }
          for (var xe = he; xe >= ve; xe--)
            for (var be = 0; be < ae.length; be++)
              if (ae[be] >= xe) {
                for (var de = be; be + 1 < ae.length && ae[be + 1] >= xe; )
                  be++;
                be > de && ie.push([de + ne, be + ne]);
              }
        }
      }), ie;
    }
    function re(q, se, oe, V) {
      var me = fe(q, se, oe, V), ie = [].concat(q);
      return me.forEach(function(le, ne) {
        ie[ne] = (se.levels[le] & 1 ? ee(q[le]) : null) || q[le];
      }), ie.join("");
    }
    function fe(q, se, oe, V) {
      for (var me = $(q, se, oe, V), ie = [], le = 0; le < q.length; le++)
        ie[le] = le;
      return me.forEach(function(ne) {
        for (var we = ne[0], ae = ne[1], ce = ie.slice(we, ae + 1), he = ce.length; he--; )
          ie[ae - he] = ce[he];
      }), ie;
    }
    return e.closingToOpeningBracket = _, e.getBidiCharType = d, e.getBidiCharTypeName = h, e.getCanonicalBracket = w, e.getEmbeddingLevels = G, e.getMirroredCharacter = ee, e.getMirroredCharactersMap = te, e.getReorderSegments = $, e.getReorderedIndices = fe, e.getReorderedString = re, e.openingToClosingBracket = v, Object.defineProperty(e, "__esModule", { value: !0 }), e;
  }({});
  return c;
}
const aa = /\bvoid\s+main\s*\(\s*\)\s*{/g;
function Vi(c) {
  const e = /^[ \t]*#include +<([\w\d./]+)>/gm;
  function i(a, n) {
    let t = Sl[n];
    return t ? Vi(t) : a;
  }
  return c.replace(e, i);
}
const Ke = [];
for (let c = 0; c < 256; c++)
  Ke[c] = (c < 16 ? "0" : "") + c.toString(16);
function uu() {
  const c = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, i = Math.random() * 4294967295 | 0, a = Math.random() * 4294967295 | 0;
  return (Ke[c & 255] + Ke[c >> 8 & 255] + Ke[c >> 16 & 255] + Ke[c >> 24 & 255] + "-" + Ke[e & 255] + Ke[e >> 8 & 255] + "-" + Ke[e >> 16 & 15 | 64] + Ke[e >> 24 & 255] + "-" + Ke[i & 63 | 128] + Ke[i >> 8 & 255] + "-" + Ke[i >> 16 & 255] + Ke[i >> 24 & 255] + Ke[a & 255] + Ke[a >> 8 & 255] + Ke[a >> 16 & 255] + Ke[a >> 24 & 255]).toUpperCase();
}
const Qt = Object.assign || function() {
  let c = arguments[0];
  for (let e = 1, i = arguments.length; e < i; e++) {
    let a = arguments[e];
    if (a)
      for (let n in a)
        Object.prototype.hasOwnProperty.call(a, n) && (c[n] = a[n]);
  }
  return c;
}, fu = Date.now(), os = /* @__PURE__ */ new WeakMap(), ss = /* @__PURE__ */ new Map();
let du = 1e10;
function Wi(c, e) {
  const i = gu(e);
  let a = os.get(c);
  if (a || os.set(c, a = /* @__PURE__ */ Object.create(null)), a[i])
    return new a[i]();
  const n = `_onBeforeCompile${i}`, t = function(l, u) {
    c.onBeforeCompile.call(this, l, u);
    const f = this.customProgramCacheKey() + "|" + l.vertexShader + "|" + l.fragmentShader;
    let d = ss[f];
    if (!d) {
      const h = hu(this, l, e, i);
      d = ss[f] = h;
    }
    l.vertexShader = d.vertexShader, l.fragmentShader = d.fragmentShader, Qt(l.uniforms, this.uniforms), e.timeUniform && (l.uniforms[e.timeUniform] = {
      get value() {
        return Date.now() - fu;
      }
    }), this[n] && this[n](l);
  }, r = function() {
    return s(e.chained ? c : c.clone());
  }, s = function(l) {
    const u = Object.create(l, o);
    return Object.defineProperty(u, "baseMaterial", { value: c }), Object.defineProperty(u, "id", { value: du++ }), u.uuid = uu(), u.uniforms = Qt({}, l.uniforms, e.uniforms), u.defines = Qt({}, l.defines, e.defines), u.defines[`TROIKA_DERIVED_MATERIAL_${i}`] = "", u.extensions = Qt({}, l.extensions, e.extensions), u._listeners = void 0, u;
  }, o = {
    constructor: { value: r },
    isDerivedMaterial: { value: !0 },
    type: {
      get: () => c.type,
      set: (l) => {
        c.type = l;
      }
    },
    isDerivedFrom: {
      writable: !0,
      configurable: !0,
      value: function(l) {
        const u = this.baseMaterial;
        return l === u || u.isDerivedMaterial && u.isDerivedFrom(l) || !1;
      }
    },
    customProgramCacheKey: {
      writable: !0,
      configurable: !0,
      value: function() {
        return c.customProgramCacheKey() + "|" + i;
      }
    },
    onBeforeCompile: {
      get() {
        return t;
      },
      set(l) {
        this[n] = l;
      }
    },
    copy: {
      writable: !0,
      configurable: !0,
      value: function(l) {
        return c.copy.call(this, l), !c.isShaderMaterial && !c.isDerivedMaterial && (Qt(this.extensions, l.extensions), Qt(this.defines, l.defines), Qt(this.uniforms, jr.clone(l.uniforms))), this;
      }
    },
    clone: {
      writable: !0,
      configurable: !0,
      value: function() {
        const l = new c.constructor();
        return s(l).copy(this);
      }
    },
    /**
     * Utility to get a MeshDepthMaterial that will honor this derived material's vertex
     * transformations and discarded fragments.
     */
    getDepthMaterial: {
      writable: !0,
      configurable: !0,
      value: function() {
        let l = this._depthMaterial;
        return l || (l = this._depthMaterial = Wi(
          c.isDerivedMaterial ? c.getDepthMaterial() : new bl({ depthPacking: _l }),
          e
        ), l.defines.IS_DEPTH_MATERIAL = "", l.uniforms = this.uniforms), l;
      }
    },
    /**
     * Utility to get a MeshDistanceMaterial that will honor this derived material's vertex
     * transformations and discarded fragments.
     */
    getDistanceMaterial: {
      writable: !0,
      configurable: !0,
      value: function() {
        let l = this._distanceMaterial;
        return l || (l = this._distanceMaterial = Wi(
          c.isDerivedMaterial ? c.getDistanceMaterial() : new xl(),
          e
        ), l.defines.IS_DISTANCE_MATERIAL = "", l.uniforms = this.uniforms), l;
      }
    },
    dispose: {
      writable: !0,
      configurable: !0,
      value() {
        const { _depthMaterial: l, _distanceMaterial: u } = this;
        l && l.dispose(), u && u.dispose(), c.dispose.call(this);
      }
    }
  };
  return a[i] = r, new r();
}
function hu(c, { vertexShader: e, fragmentShader: i }, a, n) {
  let {
    vertexDefs: t,
    vertexMainIntro: r,
    vertexMainOutro: s,
    vertexTransform: o,
    fragmentDefs: l,
    fragmentMainIntro: u,
    fragmentMainOutro: f,
    fragmentColorTransform: d,
    customRewriter: h,
    timeUniform: m
  } = a;
  if (t = t || "", r = r || "", s = s || "", l = l || "", u = u || "", f = f || "", (o || h) && (e = Vi(e)), (d || h) && (i = i.replace(
    /^[ \t]*#include <((?:tonemapping|encodings|colorspace|fog|premultiplied_alpha|dithering)_fragment)>/gm,
    `
//!BEGIN_POST_CHUNK $1
$&
//!END_POST_CHUNK
`
  ), i = Vi(i)), h) {
    let g = h({ vertexShader: e, fragmentShader: i });
    e = g.vertexShader, i = g.fragmentShader;
  }
  if (d) {
    let g = [];
    i = i.replace(
      /^\/\/!BEGIN_POST_CHUNK[^]+?^\/\/!END_POST_CHUNK/gm,
      // [^]+? = non-greedy match of any chars including newlines
      (p) => (g.push(p), "")
    ), f = `${d}
${g.join(`
`)}
${f}`;
  }
  if (m) {
    const g = `
uniform float ${m};
`;
    t = g + t, l = g + l;
  }
  return o && (e = `vec3 troika_position_${n};
vec3 troika_normal_${n};
vec2 troika_uv_${n};
${e}
`, t = `${t}
void troikaVertexTransform${n}(inout vec3 position, inout vec3 normal, inout vec2 uv) {
  ${o}
}
`, r = `
troika_position_${n} = vec3(position);
troika_normal_${n} = vec3(normal);
troika_uv_${n} = vec2(uv);
troikaVertexTransform${n}(troika_position_${n}, troika_normal_${n}, troika_uv_${n});
${r}
`, e = e.replace(/\b(position|normal|uv)\b/g, (g, p, x, b) => /\battribute\s+vec[23]\s+$/.test(b.substr(0, x)) ? p : `troika_${p}_${n}`), c.map && c.map.channel > 0 || (e = e.replace(/\bMAP_UV\b/g, `troika_uv_${n}`))), e = as(e, n, t, r, s), i = as(i, n, l, u, f), {
    vertexShader: e,
    fragmentShader: i
  };
}
function as(c, e, i, a, n) {
  return (a || n || i) && (c = c.replace(
    aa,
    `
${i}
void troikaOrigMain${e}() {`
  ), c += `
void main() {
  ${a}
  troikaOrigMain${e}();
  ${n}
}`), c;
}
function pu(c, e) {
  return c === "uniforms" ? void 0 : typeof e == "function" ? e.toString() : e;
}
let mu = 0;
const ls = /* @__PURE__ */ new Map();
function gu(c) {
  const e = JSON.stringify(c, pu);
  let i = ls.get(e);
  return i == null && ls.set(e, i = ++mu), i;
}
/*!
Custom build of Typr.ts (https://github.com/fredli74/Typr.ts) for use in Troika text rendering.
Original MIT license applies: https://github.com/fredli74/Typr.ts/blob/master/LICENSE
*/
function vu() {
  return typeof window > "u" && (self.window = self), function(c) {
    var e = { parse: function(n) {
      var t = e._bin, r = new Uint8Array(n);
      if (t.readASCII(r, 0, 4) == "ttcf") {
        var s = 4;
        t.readUshort(r, s), s += 2, t.readUshort(r, s), s += 2;
        var o = t.readUint(r, s);
        s += 4;
        for (var l = [], u = 0; u < o; u++) {
          var f = t.readUint(r, s);
          s += 4, l.push(e._readFont(r, f));
        }
        return l;
      }
      return [e._readFont(r, 0)];
    }, _readFont: function(n, t) {
      var r = e._bin, s = t;
      r.readFixed(n, t), t += 4;
      var o = r.readUshort(n, t);
      t += 2, r.readUshort(n, t), t += 2, r.readUshort(n, t), t += 2, r.readUshort(n, t), t += 2;
      for (var l = ["cmap", "head", "hhea", "maxp", "hmtx", "name", "OS/2", "post", "loca", "glyf", "kern", "CFF ", "GDEF", "GPOS", "GSUB", "SVG "], u = { _data: n, _offset: s }, f = {}, d = 0; d < o; d++) {
        var h = r.readASCII(n, t, 4);
        t += 4, r.readUint(n, t), t += 4;
        var m = r.readUint(n, t);
        t += 4;
        var g = r.readUint(n, t);
        t += 4, f[h] = { offset: m, length: g };
      }
      for (d = 0; d < l.length; d++) {
        var p = l[d];
        f[p] && (u[p.trim()] = e[p.trim()].parse(n, f[p].offset, f[p].length, u));
      }
      return u;
    }, _tabOffset: function(n, t, r) {
      for (var s = e._bin, o = s.readUshort(n, r + 4), l = r + 12, u = 0; u < o; u++) {
        var f = s.readASCII(n, l, 4);
        l += 4, s.readUint(n, l), l += 4;
        var d = s.readUint(n, l);
        if (l += 4, s.readUint(n, l), l += 4, f == t) return d;
      }
      return 0;
    } };
    e._bin = { readFixed: function(n, t) {
      return (n[t] << 8 | n[t + 1]) + (n[t + 2] << 8 | n[t + 3]) / 65540;
    }, readF2dot14: function(n, t) {
      return e._bin.readShort(n, t) / 16384;
    }, readInt: function(n, t) {
      return e._bin._view(n).getInt32(t);
    }, readInt8: function(n, t) {
      return e._bin._view(n).getInt8(t);
    }, readShort: function(n, t) {
      return e._bin._view(n).getInt16(t);
    }, readUshort: function(n, t) {
      return e._bin._view(n).getUint16(t);
    }, readUshorts: function(n, t, r) {
      for (var s = [], o = 0; o < r; o++) s.push(e._bin.readUshort(n, t + 2 * o));
      return s;
    }, readUint: function(n, t) {
      return e._bin._view(n).getUint32(t);
    }, readUint64: function(n, t) {
      return 4294967296 * e._bin.readUint(n, t) + e._bin.readUint(n, t + 4);
    }, readASCII: function(n, t, r) {
      for (var s = "", o = 0; o < r; o++) s += String.fromCharCode(n[t + o]);
      return s;
    }, readUnicode: function(n, t, r) {
      for (var s = "", o = 0; o < r; o++) {
        var l = n[t++] << 8 | n[t++];
        s += String.fromCharCode(l);
      }
      return s;
    }, _tdec: typeof window < "u" && window.TextDecoder ? new window.TextDecoder() : null, readUTF8: function(n, t, r) {
      var s = e._bin._tdec;
      return s && t == 0 && r == n.length ? s.decode(n) : e._bin.readASCII(n, t, r);
    }, readBytes: function(n, t, r) {
      for (var s = [], o = 0; o < r; o++) s.push(n[t + o]);
      return s;
    }, readASCIIArray: function(n, t, r) {
      for (var s = [], o = 0; o < r; o++) s.push(String.fromCharCode(n[t + o]));
      return s;
    }, _view: function(n) {
      return n._dataView || (n._dataView = n.buffer ? new DataView(n.buffer, n.byteOffset, n.byteLength) : new DataView(new Uint8Array(n).buffer));
    } }, e._lctf = {}, e._lctf.parse = function(n, t, r, s, o) {
      var l = e._bin, u = {}, f = t;
      l.readFixed(n, t), t += 4;
      var d = l.readUshort(n, t);
      t += 2;
      var h = l.readUshort(n, t);
      t += 2;
      var m = l.readUshort(n, t);
      return t += 2, u.scriptList = e._lctf.readScriptList(n, f + d), u.featureList = e._lctf.readFeatureList(n, f + h), u.lookupList = e._lctf.readLookupList(n, f + m, o), u;
    }, e._lctf.readLookupList = function(n, t, r) {
      var s = e._bin, o = t, l = [], u = s.readUshort(n, t);
      t += 2;
      for (var f = 0; f < u; f++) {
        var d = s.readUshort(n, t);
        t += 2;
        var h = e._lctf.readLookupTable(n, o + d, r);
        l.push(h);
      }
      return l;
    }, e._lctf.readLookupTable = function(n, t, r) {
      var s = e._bin, o = t, l = { tabs: [] };
      l.ltype = s.readUshort(n, t), t += 2, l.flag = s.readUshort(n, t), t += 2;
      var u = s.readUshort(n, t);
      t += 2;
      for (var f = l.ltype, d = 0; d < u; d++) {
        var h = s.readUshort(n, t);
        t += 2;
        var m = r(n, f, o + h, l);
        l.tabs.push(m);
      }
      return l;
    }, e._lctf.numOfOnes = function(n) {
      for (var t = 0, r = 0; r < 32; r++) (n >>> r & 1) != 0 && t++;
      return t;
    }, e._lctf.readClassDef = function(n, t) {
      var r = e._bin, s = [], o = r.readUshort(n, t);
      if (t += 2, o == 1) {
        var l = r.readUshort(n, t);
        t += 2;
        var u = r.readUshort(n, t);
        t += 2;
        for (var f = 0; f < u; f++) s.push(l + f), s.push(l + f), s.push(r.readUshort(n, t)), t += 2;
      }
      if (o == 2) {
        var d = r.readUshort(n, t);
        for (t += 2, f = 0; f < d; f++) s.push(r.readUshort(n, t)), t += 2, s.push(r.readUshort(n, t)), t += 2, s.push(r.readUshort(n, t)), t += 2;
      }
      return s;
    }, e._lctf.getInterval = function(n, t) {
      for (var r = 0; r < n.length; r += 3) {
        var s = n[r], o = n[r + 1];
        if (n[r + 2], s <= t && t <= o) return r;
      }
      return -1;
    }, e._lctf.readCoverage = function(n, t) {
      var r = e._bin, s = {};
      s.fmt = r.readUshort(n, t), t += 2;
      var o = r.readUshort(n, t);
      return t += 2, s.fmt == 1 && (s.tab = r.readUshorts(n, t, o)), s.fmt == 2 && (s.tab = r.readUshorts(n, t, 3 * o)), s;
    }, e._lctf.coverageIndex = function(n, t) {
      var r = n.tab;
      if (n.fmt == 1) return r.indexOf(t);
      if (n.fmt == 2) {
        var s = e._lctf.getInterval(r, t);
        if (s != -1) return r[s + 2] + (t - r[s]);
      }
      return -1;
    }, e._lctf.readFeatureList = function(n, t) {
      var r = e._bin, s = t, o = [], l = r.readUshort(n, t);
      t += 2;
      for (var u = 0; u < l; u++) {
        var f = r.readASCII(n, t, 4);
        t += 4;
        var d = r.readUshort(n, t);
        t += 2;
        var h = e._lctf.readFeatureTable(n, s + d);
        h.tag = f.trim(), o.push(h);
      }
      return o;
    }, e._lctf.readFeatureTable = function(n, t) {
      var r = e._bin, s = t, o = {}, l = r.readUshort(n, t);
      t += 2, l > 0 && (o.featureParams = s + l);
      var u = r.readUshort(n, t);
      t += 2, o.tab = [];
      for (var f = 0; f < u; f++) o.tab.push(r.readUshort(n, t + 2 * f));
      return o;
    }, e._lctf.readScriptList = function(n, t) {
      var r = e._bin, s = t, o = {}, l = r.readUshort(n, t);
      t += 2;
      for (var u = 0; u < l; u++) {
        var f = r.readASCII(n, t, 4);
        t += 4;
        var d = r.readUshort(n, t);
        t += 2, o[f.trim()] = e._lctf.readScriptTable(n, s + d);
      }
      return o;
    }, e._lctf.readScriptTable = function(n, t) {
      var r = e._bin, s = t, o = {}, l = r.readUshort(n, t);
      t += 2, l > 0 && (o.default = e._lctf.readLangSysTable(n, s + l));
      var u = r.readUshort(n, t);
      t += 2;
      for (var f = 0; f < u; f++) {
        var d = r.readASCII(n, t, 4);
        t += 4;
        var h = r.readUshort(n, t);
        t += 2, o[d.trim()] = e._lctf.readLangSysTable(n, s + h);
      }
      return o;
    }, e._lctf.readLangSysTable = function(n, t) {
      var r = e._bin, s = {};
      r.readUshort(n, t), t += 2, s.reqFeature = r.readUshort(n, t), t += 2;
      var o = r.readUshort(n, t);
      return t += 2, s.features = r.readUshorts(n, t, o), s;
    }, e.CFF = {}, e.CFF.parse = function(n, t, r) {
      var s = e._bin;
      (n = new Uint8Array(n.buffer, t, r))[t = 0], n[++t], n[++t], n[++t], t++;
      var o = [];
      t = e.CFF.readIndex(n, t, o);
      for (var l = [], u = 0; u < o.length - 1; u++) l.push(s.readASCII(n, t + o[u], o[u + 1] - o[u]));
      t += o[o.length - 1];
      var f = [];
      t = e.CFF.readIndex(n, t, f);
      var d = [];
      for (u = 0; u < f.length - 1; u++) d.push(e.CFF.readDict(n, t + f[u], t + f[u + 1]));
      t += f[f.length - 1];
      var h = d[0], m = [];
      t = e.CFF.readIndex(n, t, m);
      var g = [];
      for (u = 0; u < m.length - 1; u++) g.push(s.readASCII(n, t + m[u], m[u + 1] - m[u]));
      if (t += m[m.length - 1], e.CFF.readSubrs(n, t, h), h.CharStrings) {
        t = h.CharStrings, m = [], t = e.CFF.readIndex(n, t, m);
        var p = [];
        for (u = 0; u < m.length - 1; u++) p.push(s.readBytes(n, t + m[u], m[u + 1] - m[u]));
        h.CharStrings = p;
      }
      if (h.ROS) {
        t = h.FDArray;
        var x = [];
        for (t = e.CFF.readIndex(n, t, x), h.FDArray = [], u = 0; u < x.length - 1; u++) {
          var b = e.CFF.readDict(n, t + x[u], t + x[u + 1]);
          e.CFF._readFDict(n, b, g), h.FDArray.push(b);
        }
        t += x[x.length - 1], t = h.FDSelect, h.FDSelect = [];
        var y = n[t];
        if (t++, y != 3) throw y;
        var v = s.readUshort(n, t);
        for (t += 2, u = 0; u < v + 1; u++) h.FDSelect.push(s.readUshort(n, t), n[t + 2]), t += 3;
      }
      return h.Encoding && (h.Encoding = e.CFF.readEncoding(n, h.Encoding, h.CharStrings.length)), h.charset && (h.charset = e.CFF.readCharset(n, h.charset, h.CharStrings.length)), e.CFF._readFDict(n, h, g), h;
    }, e.CFF._readFDict = function(n, t, r) {
      var s;
      for (var o in t.Private && (s = t.Private[1], t.Private = e.CFF.readDict(n, s, s + t.Private[0]), t.Private.Subrs && e.CFF.readSubrs(n, s + t.Private.Subrs, t.Private)), t) ["FamilyName", "FontName", "FullName", "Notice", "version", "Copyright"].indexOf(o) != -1 && (t[o] = r[t[o] - 426 + 35]);
    }, e.CFF.readSubrs = function(n, t, r) {
      var s = e._bin, o = [];
      t = e.CFF.readIndex(n, t, o);
      var l, u = o.length;
      l = u < 1240 ? 107 : u < 33900 ? 1131 : 32768, r.Bias = l, r.Subrs = [];
      for (var f = 0; f < o.length - 1; f++) r.Subrs.push(s.readBytes(n, t + o[f], o[f + 1] - o[f]));
    }, e.CFF.tableSE = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 0, 111, 112, 113, 114, 0, 115, 116, 117, 118, 119, 120, 121, 122, 0, 123, 0, 124, 125, 126, 127, 128, 129, 130, 131, 0, 132, 133, 0, 134, 135, 136, 137, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 138, 0, 139, 0, 0, 0, 0, 140, 141, 142, 143, 0, 0, 0, 0, 0, 144, 0, 0, 0, 145, 0, 0, 146, 147, 148, 149, 0, 0, 0, 0], e.CFF.glyphByUnicode = function(n, t) {
      for (var r = 0; r < n.charset.length; r++) if (n.charset[r] == t) return r;
      return -1;
    }, e.CFF.glyphBySE = function(n, t) {
      return t < 0 || t > 255 ? -1 : e.CFF.glyphByUnicode(n, e.CFF.tableSE[t]);
    }, e.CFF.readEncoding = function(n, t, r) {
      e._bin;
      var s = [".notdef"], o = n[t];
      if (t++, o != 0) throw "error: unknown encoding format: " + o;
      var l = n[t];
      t++;
      for (var u = 0; u < l; u++) s.push(n[t + u]);
      return s;
    }, e.CFF.readCharset = function(n, t, r) {
      var s = e._bin, o = [".notdef"], l = n[t];
      if (t++, l == 0) for (var u = 0; u < r; u++) {
        var f = s.readUshort(n, t);
        t += 2, o.push(f);
      }
      else {
        if (l != 1 && l != 2) throw "error: format: " + l;
        for (; o.length < r; ) {
          f = s.readUshort(n, t), t += 2;
          var d = 0;
          for (l == 1 ? (d = n[t], t++) : (d = s.readUshort(n, t), t += 2), u = 0; u <= d; u++) o.push(f), f++;
        }
      }
      return o;
    }, e.CFF.readIndex = function(n, t, r) {
      var s = e._bin, o = s.readUshort(n, t) + 1, l = n[t += 2];
      if (t++, l == 1) for (var u = 0; u < o; u++) r.push(n[t + u]);
      else if (l == 2) for (u = 0; u < o; u++) r.push(s.readUshort(n, t + 2 * u));
      else if (l == 3) for (u = 0; u < o; u++) r.push(16777215 & s.readUint(n, t + 3 * u - 1));
      else if (o != 1) throw "unsupported offset size: " + l + ", count: " + o;
      return (t += o * l) - 1;
    }, e.CFF.getCharString = function(n, t, r) {
      var s = e._bin, o = n[t], l = n[t + 1];
      n[t + 2], n[t + 3], n[t + 4];
      var u = 1, f = null, d = null;
      o <= 20 && (f = o, u = 1), o == 12 && (f = 100 * o + l, u = 2), 21 <= o && o <= 27 && (f = o, u = 1), o == 28 && (d = s.readShort(n, t + 1), u = 3), 29 <= o && o <= 31 && (f = o, u = 1), 32 <= o && o <= 246 && (d = o - 139, u = 1), 247 <= o && o <= 250 && (d = 256 * (o - 247) + l + 108, u = 2), 251 <= o && o <= 254 && (d = 256 * -(o - 251) - l - 108, u = 2), o == 255 && (d = s.readInt(n, t + 1) / 65535, u = 5), r.val = d ?? "o" + f, r.size = u;
    }, e.CFF.readCharString = function(n, t, r) {
      for (var s = t + r, o = e._bin, l = []; t < s; ) {
        var u = n[t], f = n[t + 1];
        n[t + 2], n[t + 3], n[t + 4];
        var d = 1, h = null, m = null;
        u <= 20 && (h = u, d = 1), u == 12 && (h = 100 * u + f, d = 2), u != 19 && u != 20 || (h = u, d = 2), 21 <= u && u <= 27 && (h = u, d = 1), u == 28 && (m = o.readShort(n, t + 1), d = 3), 29 <= u && u <= 31 && (h = u, d = 1), 32 <= u && u <= 246 && (m = u - 139, d = 1), 247 <= u && u <= 250 && (m = 256 * (u - 247) + f + 108, d = 2), 251 <= u && u <= 254 && (m = 256 * -(u - 251) - f - 108, d = 2), u == 255 && (m = o.readInt(n, t + 1) / 65535, d = 5), l.push(m ?? "o" + h), t += d;
      }
      return l;
    }, e.CFF.readDict = function(n, t, r) {
      for (var s = e._bin, o = {}, l = []; t < r; ) {
        var u = n[t], f = n[t + 1];
        n[t + 2], n[t + 3], n[t + 4];
        var d = 1, h = null, m = null;
        if (u == 28 && (m = s.readShort(n, t + 1), d = 3), u == 29 && (m = s.readInt(n, t + 1), d = 5), 32 <= u && u <= 246 && (m = u - 139, d = 1), 247 <= u && u <= 250 && (m = 256 * (u - 247) + f + 108, d = 2), 251 <= u && u <= 254 && (m = 256 * -(u - 251) - f - 108, d = 2), u == 255) throw m = s.readInt(n, t + 1) / 65535, d = 5, "unknown number";
        if (u == 30) {
          var g = [];
          for (d = 1; ; ) {
            var p = n[t + d];
            d++;
            var x = p >> 4, b = 15 & p;
            if (x != 15 && g.push(x), b != 15 && g.push(b), b == 15) break;
          }
          for (var y = "", v = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, ".", "e", "e-", "reserved", "-", "endOfNumber"], _ = 0; _ < g.length; _++) y += v[g[_]];
          m = parseFloat(y);
        }
        u <= 21 && (h = ["version", "Notice", "FullName", "FamilyName", "Weight", "FontBBox", "BlueValues", "OtherBlues", "FamilyBlues", "FamilyOtherBlues", "StdHW", "StdVW", "escape", "UniqueID", "XUID", "charset", "Encoding", "CharStrings", "Private", "Subrs", "defaultWidthX", "nominalWidthX"][u], d = 1, u == 12 && (h = ["Copyright", "isFixedPitch", "ItalicAngle", "UnderlinePosition", "UnderlineThickness", "PaintType", "CharstringType", "FontMatrix", "StrokeWidth", "BlueScale", "BlueShift", "BlueFuzz", "StemSnapH", "StemSnapV", "ForceBold", 0, 0, "LanguageGroup", "ExpansionFactor", "initialRandomSeed", "SyntheticBase", "PostScript", "BaseFontName", "BaseFontBlend", 0, 0, 0, 0, 0, 0, "ROS", "CIDFontVersion", "CIDFontRevision", "CIDFontType", "CIDCount", "UIDBase", "FDArray", "FDSelect", "FontName"][f], d = 2)), h != null ? (o[h] = l.length == 1 ? l[0] : l, l = []) : l.push(m), t += d;
      }
      return o;
    }, e.cmap = {}, e.cmap.parse = function(n, t, r) {
      n = new Uint8Array(n.buffer, t, r), t = 0;
      var s = e._bin, o = {};
      s.readUshort(n, t), t += 2;
      var l = s.readUshort(n, t);
      t += 2;
      var u = [];
      o.tables = [];
      for (var f = 0; f < l; f++) {
        var d = s.readUshort(n, t);
        t += 2;
        var h = s.readUshort(n, t);
        t += 2;
        var m = s.readUint(n, t);
        t += 4;
        var g = "p" + d + "e" + h, p = u.indexOf(m);
        if (p == -1) {
          var x;
          p = o.tables.length, u.push(m);
          var b = s.readUshort(n, m);
          b == 0 ? x = e.cmap.parse0(n, m) : b == 4 ? x = e.cmap.parse4(n, m) : b == 6 ? x = e.cmap.parse6(n, m) : b == 12 ? x = e.cmap.parse12(n, m) : console.debug("unknown format: " + b, d, h, m), o.tables.push(x);
        }
        if (o[g] != null) throw "multiple tables for one platform+encoding";
        o[g] = p;
      }
      return o;
    }, e.cmap.parse0 = function(n, t) {
      var r = e._bin, s = {};
      s.format = r.readUshort(n, t), t += 2;
      var o = r.readUshort(n, t);
      t += 2, r.readUshort(n, t), t += 2, s.map = [];
      for (var l = 0; l < o - 6; l++) s.map.push(n[t + l]);
      return s;
    }, e.cmap.parse4 = function(n, t) {
      var r = e._bin, s = t, o = {};
      o.format = r.readUshort(n, t), t += 2;
      var l = r.readUshort(n, t);
      t += 2, r.readUshort(n, t), t += 2;
      var u = r.readUshort(n, t);
      t += 2;
      var f = u / 2;
      o.searchRange = r.readUshort(n, t), t += 2, o.entrySelector = r.readUshort(n, t), t += 2, o.rangeShift = r.readUshort(n, t), t += 2, o.endCount = r.readUshorts(n, t, f), t += 2 * f, t += 2, o.startCount = r.readUshorts(n, t, f), t += 2 * f, o.idDelta = [];
      for (var d = 0; d < f; d++) o.idDelta.push(r.readShort(n, t)), t += 2;
      for (o.idRangeOffset = r.readUshorts(n, t, f), t += 2 * f, o.glyphIdArray = []; t < s + l; ) o.glyphIdArray.push(r.readUshort(n, t)), t += 2;
      return o;
    }, e.cmap.parse6 = function(n, t) {
      var r = e._bin, s = {};
      s.format = r.readUshort(n, t), t += 2, r.readUshort(n, t), t += 2, r.readUshort(n, t), t += 2, s.firstCode = r.readUshort(n, t), t += 2;
      var o = r.readUshort(n, t);
      t += 2, s.glyphIdArray = [];
      for (var l = 0; l < o; l++) s.glyphIdArray.push(r.readUshort(n, t)), t += 2;
      return s;
    }, e.cmap.parse12 = function(n, t) {
      var r = e._bin, s = {};
      s.format = r.readUshort(n, t), t += 2, t += 2, r.readUint(n, t), t += 4, r.readUint(n, t), t += 4;
      var o = r.readUint(n, t);
      t += 4, s.groups = [];
      for (var l = 0; l < o; l++) {
        var u = t + 12 * l, f = r.readUint(n, u + 0), d = r.readUint(n, u + 4), h = r.readUint(n, u + 8);
        s.groups.push([f, d, h]);
      }
      return s;
    }, e.glyf = {}, e.glyf.parse = function(n, t, r, s) {
      for (var o = [], l = 0; l < s.maxp.numGlyphs; l++) o.push(null);
      return o;
    }, e.glyf._parseGlyf = function(n, t) {
      var r = e._bin, s = n._data, o = e._tabOffset(s, "glyf", n._offset) + n.loca[t];
      if (n.loca[t] == n.loca[t + 1]) return null;
      var l = {};
      if (l.noc = r.readShort(s, o), o += 2, l.xMin = r.readShort(s, o), o += 2, l.yMin = r.readShort(s, o), o += 2, l.xMax = r.readShort(s, o), o += 2, l.yMax = r.readShort(s, o), o += 2, l.xMin >= l.xMax || l.yMin >= l.yMax) return null;
      if (l.noc > 0) {
        l.endPts = [];
        for (var u = 0; u < l.noc; u++) l.endPts.push(r.readUshort(s, o)), o += 2;
        var f = r.readUshort(s, o);
        if (o += 2, s.length - o < f) return null;
        l.instructions = r.readBytes(s, o, f), o += f;
        var d = l.endPts[l.noc - 1] + 1;
        for (l.flags = [], u = 0; u < d; u++) {
          var h = s[o];
          if (o++, l.flags.push(h), (8 & h) != 0) {
            var m = s[o];
            o++;
            for (var g = 0; g < m; g++) l.flags.push(h), u++;
          }
        }
        for (l.xs = [], u = 0; u < d; u++) {
          var p = (2 & l.flags[u]) != 0, x = (16 & l.flags[u]) != 0;
          p ? (l.xs.push(x ? s[o] : -s[o]), o++) : x ? l.xs.push(0) : (l.xs.push(r.readShort(s, o)), o += 2);
        }
        for (l.ys = [], u = 0; u < d; u++)
          p = (4 & l.flags[u]) != 0, x = (32 & l.flags[u]) != 0, p ? (l.ys.push(x ? s[o] : -s[o]), o++) : x ? l.ys.push(0) : (l.ys.push(r.readShort(s, o)), o += 2);
        var b = 0, y = 0;
        for (u = 0; u < d; u++) b += l.xs[u], y += l.ys[u], l.xs[u] = b, l.ys[u] = y;
      } else {
        var v;
        l.parts = [];
        do {
          v = r.readUshort(s, o), o += 2;
          var _ = { m: { a: 1, b: 0, c: 0, d: 1, tx: 0, ty: 0 }, p1: -1, p2: -1 };
          if (l.parts.push(_), _.glyphIndex = r.readUshort(s, o), o += 2, 1 & v) {
            var w = r.readShort(s, o);
            o += 2;
            var S = r.readShort(s, o);
            o += 2;
          } else
            w = r.readInt8(s, o), o++, S = r.readInt8(s, o), o++;
          2 & v ? (_.m.tx = w, _.m.ty = S) : (_.p1 = w, _.p2 = S), 8 & v ? (_.m.a = _.m.d = r.readF2dot14(s, o), o += 2) : 64 & v ? (_.m.a = r.readF2dot14(s, o), o += 2, _.m.d = r.readF2dot14(s, o), o += 2) : 128 & v && (_.m.a = r.readF2dot14(s, o), o += 2, _.m.b = r.readF2dot14(s, o), o += 2, _.m.c = r.readF2dot14(s, o), o += 2, _.m.d = r.readF2dot14(s, o), o += 2);
        } while (32 & v);
        if (256 & v) {
          var A = r.readUshort(s, o);
          for (o += 2, l.instr = [], u = 0; u < A; u++) l.instr.push(s[o]), o++;
        }
      }
      return l;
    }, e.GDEF = {}, e.GDEF.parse = function(n, t, r, s) {
      var o = t;
      t += 4;
      var l = e._bin.readUshort(n, t);
      return { glyphClassDef: l === 0 ? null : e._lctf.readClassDef(n, o + l) };
    }, e.GPOS = {}, e.GPOS.parse = function(n, t, r, s) {
      return e._lctf.parse(n, t, r, s, e.GPOS.subt);
    }, e.GPOS.subt = function(n, t, r, s) {
      var o = e._bin, l = r, u = {};
      if (u.fmt = o.readUshort(n, r), r += 2, t == 1 || t == 2 || t == 3 || t == 7 || t == 8 && u.fmt <= 2) {
        var f = o.readUshort(n, r);
        r += 2, u.coverage = e._lctf.readCoverage(n, f + l);
      }
      if (t == 1 && u.fmt == 1) {
        var d = o.readUshort(n, r);
        r += 2, d != 0 && (u.pos = e.GPOS.readValueRecord(n, r, d));
      } else if (t == 2 && u.fmt >= 1 && u.fmt <= 2) {
        d = o.readUshort(n, r), r += 2;
        var h = o.readUshort(n, r);
        r += 2;
        var m = e._lctf.numOfOnes(d), g = e._lctf.numOfOnes(h);
        if (u.fmt == 1) {
          u.pairsets = [];
          var p = o.readUshort(n, r);
          r += 2;
          for (var x = 0; x < p; x++) {
            var b = l + o.readUshort(n, r);
            r += 2;
            var y = o.readUshort(n, b);
            b += 2;
            for (var v = [], _ = 0; _ < y; _++) {
              var w = o.readUshort(n, b);
              b += 2, d != 0 && (T = e.GPOS.readValueRecord(n, b, d), b += 2 * m), h != 0 && (L = e.GPOS.readValueRecord(n, b, h), b += 2 * g), v.push({ gid2: w, val1: T, val2: L });
            }
            u.pairsets.push(v);
          }
        }
        if (u.fmt == 2) {
          var S = o.readUshort(n, r);
          r += 2;
          var A = o.readUshort(n, r);
          r += 2;
          var C = o.readUshort(n, r);
          r += 2;
          var E = o.readUshort(n, r);
          for (r += 2, u.classDef1 = e._lctf.readClassDef(n, l + S), u.classDef2 = e._lctf.readClassDef(n, l + A), u.matrix = [], x = 0; x < C; x++) {
            var F = [];
            for (_ = 0; _ < E; _++) {
              var T = null, L = null;
              d != 0 && (T = e.GPOS.readValueRecord(n, r, d), r += 2 * m), h != 0 && (L = e.GPOS.readValueRecord(n, r, h), r += 2 * g), F.push({ val1: T, val2: L });
            }
            u.matrix.push(F);
          }
        }
      } else if (t == 4 && u.fmt == 1) u.markCoverage = e._lctf.readCoverage(n, o.readUshort(n, r) + l), u.baseCoverage = e._lctf.readCoverage(n, o.readUshort(n, r + 2) + l), u.markClassCount = o.readUshort(n, r + 4), u.markArray = e.GPOS.readMarkArray(n, o.readUshort(n, r + 6) + l), u.baseArray = e.GPOS.readBaseArray(n, o.readUshort(n, r + 8) + l, u.markClassCount);
      else if (t == 6 && u.fmt == 1) u.mark1Coverage = e._lctf.readCoverage(n, o.readUshort(n, r) + l), u.mark2Coverage = e._lctf.readCoverage(n, o.readUshort(n, r + 2) + l), u.markClassCount = o.readUshort(n, r + 4), u.mark1Array = e.GPOS.readMarkArray(n, o.readUshort(n, r + 6) + l), u.mark2Array = e.GPOS.readBaseArray(n, o.readUshort(n, r + 8) + l, u.markClassCount);
      else {
        if (t == 9 && u.fmt == 1) {
          var U = o.readUshort(n, r);
          r += 2;
          var O = o.readUint(n, r);
          if (r += 4, s.ltype == 9) s.ltype = U;
          else if (s.ltype != U) throw "invalid extension substitution";
          return e.GPOS.subt(n, s.ltype, l + O);
        }
        console.debug("unsupported GPOS table LookupType", t, "format", u.fmt);
      }
      return u;
    }, e.GPOS.readValueRecord = function(n, t, r) {
      var s = e._bin, o = [];
      return o.push(1 & r ? s.readShort(n, t) : 0), t += 1 & r ? 2 : 0, o.push(2 & r ? s.readShort(n, t) : 0), t += 2 & r ? 2 : 0, o.push(4 & r ? s.readShort(n, t) : 0), t += 4 & r ? 2 : 0, o.push(8 & r ? s.readShort(n, t) : 0), t += 8 & r ? 2 : 0, o;
    }, e.GPOS.readBaseArray = function(n, t, r) {
      var s = e._bin, o = [], l = t, u = s.readUshort(n, t);
      t += 2;
      for (var f = 0; f < u; f++) {
        for (var d = [], h = 0; h < r; h++) d.push(e.GPOS.readAnchorRecord(n, l + s.readUshort(n, t))), t += 2;
        o.push(d);
      }
      return o;
    }, e.GPOS.readMarkArray = function(n, t) {
      var r = e._bin, s = [], o = t, l = r.readUshort(n, t);
      t += 2;
      for (var u = 0; u < l; u++) {
        var f = e.GPOS.readAnchorRecord(n, r.readUshort(n, t + 2) + o);
        f.markClass = r.readUshort(n, t), s.push(f), t += 4;
      }
      return s;
    }, e.GPOS.readAnchorRecord = function(n, t) {
      var r = e._bin, s = {};
      return s.fmt = r.readUshort(n, t), s.x = r.readShort(n, t + 2), s.y = r.readShort(n, t + 4), s;
    }, e.GSUB = {}, e.GSUB.parse = function(n, t, r, s) {
      return e._lctf.parse(n, t, r, s, e.GSUB.subt);
    }, e.GSUB.subt = function(n, t, r, s) {
      var o = e._bin, l = r, u = {};
      if (u.fmt = o.readUshort(n, r), r += 2, t != 1 && t != 2 && t != 4 && t != 5 && t != 6) return null;
      if (t == 1 || t == 2 || t == 4 || t == 5 && u.fmt <= 2 || t == 6 && u.fmt <= 2) {
        var f = o.readUshort(n, r);
        r += 2, u.coverage = e._lctf.readCoverage(n, l + f);
      }
      if (t == 1 && u.fmt >= 1 && u.fmt <= 2) {
        if (u.fmt == 1) u.delta = o.readShort(n, r), r += 2;
        else if (u.fmt == 2) {
          var d = o.readUshort(n, r);
          r += 2, u.newg = o.readUshorts(n, r, d), r += 2 * u.newg.length;
        }
      } else if (t == 2 && u.fmt == 1) {
        d = o.readUshort(n, r), r += 2, u.seqs = [];
        for (var h = 0; h < d; h++) {
          var m = o.readUshort(n, r) + l;
          r += 2;
          var g = o.readUshort(n, m);
          u.seqs.push(o.readUshorts(n, m + 2, g));
        }
      } else if (t == 4)
        for (u.vals = [], d = o.readUshort(n, r), r += 2, h = 0; h < d; h++) {
          var p = o.readUshort(n, r);
          r += 2, u.vals.push(e.GSUB.readLigatureSet(n, l + p));
        }
      else if (t == 5 && u.fmt == 2) {
        if (u.fmt == 2) {
          var x = o.readUshort(n, r);
          r += 2, u.cDef = e._lctf.readClassDef(n, l + x), u.scset = [];
          var b = o.readUshort(n, r);
          for (r += 2, h = 0; h < b; h++) {
            var y = o.readUshort(n, r);
            r += 2, u.scset.push(y == 0 ? null : e.GSUB.readSubClassSet(n, l + y));
          }
        }
      } else if (t == 6 && u.fmt == 3) {
        if (u.fmt == 3) {
          for (h = 0; h < 3; h++) {
            d = o.readUshort(n, r), r += 2;
            for (var v = [], _ = 0; _ < d; _++) v.push(e._lctf.readCoverage(n, l + o.readUshort(n, r + 2 * _)));
            r += 2 * d, h == 0 && (u.backCvg = v), h == 1 && (u.inptCvg = v), h == 2 && (u.ahedCvg = v);
          }
          d = o.readUshort(n, r), r += 2, u.lookupRec = e.GSUB.readSubstLookupRecords(n, r, d);
        }
      } else {
        if (t == 7 && u.fmt == 1) {
          var w = o.readUshort(n, r);
          r += 2;
          var S = o.readUint(n, r);
          if (r += 4, s.ltype == 9) s.ltype = w;
          else if (s.ltype != w) throw "invalid extension substitution";
          return e.GSUB.subt(n, s.ltype, l + S);
        }
        console.debug("unsupported GSUB table LookupType", t, "format", u.fmt);
      }
      return u;
    }, e.GSUB.readSubClassSet = function(n, t) {
      var r = e._bin.readUshort, s = t, o = [], l = r(n, t);
      t += 2;
      for (var u = 0; u < l; u++) {
        var f = r(n, t);
        t += 2, o.push(e.GSUB.readSubClassRule(n, s + f));
      }
      return o;
    }, e.GSUB.readSubClassRule = function(n, t) {
      var r = e._bin.readUshort, s = {}, o = r(n, t), l = r(n, t += 2);
      t += 2, s.input = [];
      for (var u = 0; u < o - 1; u++) s.input.push(r(n, t)), t += 2;
      return s.substLookupRecords = e.GSUB.readSubstLookupRecords(n, t, l), s;
    }, e.GSUB.readSubstLookupRecords = function(n, t, r) {
      for (var s = e._bin.readUshort, o = [], l = 0; l < r; l++) o.push(s(n, t), s(n, t + 2)), t += 4;
      return o;
    }, e.GSUB.readChainSubClassSet = function(n, t) {
      var r = e._bin, s = t, o = [], l = r.readUshort(n, t);
      t += 2;
      for (var u = 0; u < l; u++) {
        var f = r.readUshort(n, t);
        t += 2, o.push(e.GSUB.readChainSubClassRule(n, s + f));
      }
      return o;
    }, e.GSUB.readChainSubClassRule = function(n, t) {
      for (var r = e._bin, s = {}, o = ["backtrack", "input", "lookahead"], l = 0; l < o.length; l++) {
        var u = r.readUshort(n, t);
        t += 2, l == 1 && u--, s[o[l]] = r.readUshorts(n, t, u), t += 2 * s[o[l]].length;
      }
      return u = r.readUshort(n, t), t += 2, s.subst = r.readUshorts(n, t, 2 * u), t += 2 * s.subst.length, s;
    }, e.GSUB.readLigatureSet = function(n, t) {
      var r = e._bin, s = t, o = [], l = r.readUshort(n, t);
      t += 2;
      for (var u = 0; u < l; u++) {
        var f = r.readUshort(n, t);
        t += 2, o.push(e.GSUB.readLigature(n, s + f));
      }
      return o;
    }, e.GSUB.readLigature = function(n, t) {
      var r = e._bin, s = { chain: [] };
      s.nglyph = r.readUshort(n, t), t += 2;
      var o = r.readUshort(n, t);
      t += 2;
      for (var l = 0; l < o - 1; l++) s.chain.push(r.readUshort(n, t)), t += 2;
      return s;
    }, e.head = {}, e.head.parse = function(n, t, r) {
      var s = e._bin, o = {};
      return s.readFixed(n, t), t += 4, o.fontRevision = s.readFixed(n, t), t += 4, s.readUint(n, t), t += 4, s.readUint(n, t), t += 4, o.flags = s.readUshort(n, t), t += 2, o.unitsPerEm = s.readUshort(n, t), t += 2, o.created = s.readUint64(n, t), t += 8, o.modified = s.readUint64(n, t), t += 8, o.xMin = s.readShort(n, t), t += 2, o.yMin = s.readShort(n, t), t += 2, o.xMax = s.readShort(n, t), t += 2, o.yMax = s.readShort(n, t), t += 2, o.macStyle = s.readUshort(n, t), t += 2, o.lowestRecPPEM = s.readUshort(n, t), t += 2, o.fontDirectionHint = s.readShort(n, t), t += 2, o.indexToLocFormat = s.readShort(n, t), t += 2, o.glyphDataFormat = s.readShort(n, t), t += 2, o;
    }, e.hhea = {}, e.hhea.parse = function(n, t, r) {
      var s = e._bin, o = {};
      return s.readFixed(n, t), t += 4, o.ascender = s.readShort(n, t), t += 2, o.descender = s.readShort(n, t), t += 2, o.lineGap = s.readShort(n, t), t += 2, o.advanceWidthMax = s.readUshort(n, t), t += 2, o.minLeftSideBearing = s.readShort(n, t), t += 2, o.minRightSideBearing = s.readShort(n, t), t += 2, o.xMaxExtent = s.readShort(n, t), t += 2, o.caretSlopeRise = s.readShort(n, t), t += 2, o.caretSlopeRun = s.readShort(n, t), t += 2, o.caretOffset = s.readShort(n, t), t += 2, t += 8, o.metricDataFormat = s.readShort(n, t), t += 2, o.numberOfHMetrics = s.readUshort(n, t), t += 2, o;
    }, e.hmtx = {}, e.hmtx.parse = function(n, t, r, s) {
      for (var o = e._bin, l = { aWidth: [], lsBearing: [] }, u = 0, f = 0, d = 0; d < s.maxp.numGlyphs; d++) d < s.hhea.numberOfHMetrics && (u = o.readUshort(n, t), t += 2, f = o.readShort(n, t), t += 2), l.aWidth.push(u), l.lsBearing.push(f);
      return l;
    }, e.kern = {}, e.kern.parse = function(n, t, r, s) {
      var o = e._bin, l = o.readUshort(n, t);
      if (t += 2, l == 1) return e.kern.parseV1(n, t - 2, r, s);
      var u = o.readUshort(n, t);
      t += 2;
      for (var f = { glyph1: [], rval: [] }, d = 0; d < u; d++) {
        t += 2, r = o.readUshort(n, t), t += 2;
        var h = o.readUshort(n, t);
        t += 2;
        var m = h >>> 8;
        if ((m &= 15) != 0) throw "unknown kern table format: " + m;
        t = e.kern.readFormat0(n, t, f);
      }
      return f;
    }, e.kern.parseV1 = function(n, t, r, s) {
      var o = e._bin;
      o.readFixed(n, t), t += 4;
      var l = o.readUint(n, t);
      t += 4;
      for (var u = { glyph1: [], rval: [] }, f = 0; f < l; f++) {
        o.readUint(n, t), t += 4;
        var d = o.readUshort(n, t);
        t += 2, o.readUshort(n, t), t += 2;
        var h = d >>> 8;
        if ((h &= 15) != 0) throw "unknown kern table format: " + h;
        t = e.kern.readFormat0(n, t, u);
      }
      return u;
    }, e.kern.readFormat0 = function(n, t, r) {
      var s = e._bin, o = -1, l = s.readUshort(n, t);
      t += 2, s.readUshort(n, t), t += 2, s.readUshort(n, t), t += 2, s.readUshort(n, t), t += 2;
      for (var u = 0; u < l; u++) {
        var f = s.readUshort(n, t);
        t += 2;
        var d = s.readUshort(n, t);
        t += 2;
        var h = s.readShort(n, t);
        t += 2, f != o && (r.glyph1.push(f), r.rval.push({ glyph2: [], vals: [] }));
        var m = r.rval[r.rval.length - 1];
        m.glyph2.push(d), m.vals.push(h), o = f;
      }
      return t;
    }, e.loca = {}, e.loca.parse = function(n, t, r, s) {
      var o = e._bin, l = [], u = s.head.indexToLocFormat, f = s.maxp.numGlyphs + 1;
      if (u == 0) for (var d = 0; d < f; d++) l.push(o.readUshort(n, t + (d << 1)) << 1);
      if (u == 1) for (d = 0; d < f; d++) l.push(o.readUint(n, t + (d << 2)));
      return l;
    }, e.maxp = {}, e.maxp.parse = function(n, t, r) {
      var s = e._bin, o = {}, l = s.readUint(n, t);
      return t += 4, o.numGlyphs = s.readUshort(n, t), t += 2, l == 65536 && (o.maxPoints = s.readUshort(n, t), t += 2, o.maxContours = s.readUshort(n, t), t += 2, o.maxCompositePoints = s.readUshort(n, t), t += 2, o.maxCompositeContours = s.readUshort(n, t), t += 2, o.maxZones = s.readUshort(n, t), t += 2, o.maxTwilightPoints = s.readUshort(n, t), t += 2, o.maxStorage = s.readUshort(n, t), t += 2, o.maxFunctionDefs = s.readUshort(n, t), t += 2, o.maxInstructionDefs = s.readUshort(n, t), t += 2, o.maxStackElements = s.readUshort(n, t), t += 2, o.maxSizeOfInstructions = s.readUshort(n, t), t += 2, o.maxComponentElements = s.readUshort(n, t), t += 2, o.maxComponentDepth = s.readUshort(n, t), t += 2), o;
    }, e.name = {}, e.name.parse = function(n, t, r) {
      var s = e._bin, o = {};
      s.readUshort(n, t), t += 2;
      var l = s.readUshort(n, t);
      t += 2, s.readUshort(n, t);
      for (var u, f = ["copyright", "fontFamily", "fontSubfamily", "ID", "fullName", "version", "postScriptName", "trademark", "manufacturer", "designer", "description", "urlVendor", "urlDesigner", "licence", "licenceURL", "---", "typoFamilyName", "typoSubfamilyName", "compatibleFull", "sampleText", "postScriptCID", "wwsFamilyName", "wwsSubfamilyName", "lightPalette", "darkPalette"], d = t += 2, h = 0; h < l; h++) {
        var m = s.readUshort(n, t);
        t += 2;
        var g = s.readUshort(n, t);
        t += 2;
        var p = s.readUshort(n, t);
        t += 2;
        var x = s.readUshort(n, t);
        t += 2;
        var b = s.readUshort(n, t);
        t += 2;
        var y = s.readUshort(n, t);
        t += 2;
        var v, _ = f[x], w = d + 12 * l + y;
        if (m == 0) v = s.readUnicode(n, w, b / 2);
        else if (m == 3 && g == 0) v = s.readUnicode(n, w, b / 2);
        else if (g == 0) v = s.readASCII(n, w, b);
        else if (g == 1) v = s.readUnicode(n, w, b / 2);
        else if (g == 3) v = s.readUnicode(n, w, b / 2);
        else {
          if (m != 1) throw "unknown encoding " + g + ", platformID: " + m;
          v = s.readASCII(n, w, b), console.debug("reading unknown MAC encoding " + g + " as ASCII");
        }
        var S = "p" + m + "," + p.toString(16);
        o[S] == null && (o[S] = {}), o[S][_ !== void 0 ? _ : x] = v, o[S]._lang = p;
      }
      for (var A in o) if (o[A].postScriptName != null && o[A]._lang == 1033) return o[A];
      for (var A in o) if (o[A].postScriptName != null && o[A]._lang == 0) return o[A];
      for (var A in o) if (o[A].postScriptName != null && o[A]._lang == 3084) return o[A];
      for (var A in o) if (o[A].postScriptName != null) return o[A];
      for (var A in o) {
        u = A;
        break;
      }
      return console.debug("returning name table with languageID " + o[u]._lang), o[u];
    }, e["OS/2"] = {}, e["OS/2"].parse = function(n, t, r) {
      var s = e._bin.readUshort(n, t);
      t += 2;
      var o = {};
      if (s == 0) e["OS/2"].version0(n, t, o);
      else if (s == 1) e["OS/2"].version1(n, t, o);
      else if (s == 2 || s == 3 || s == 4) e["OS/2"].version2(n, t, o);
      else {
        if (s != 5) throw "unknown OS/2 table version: " + s;
        e["OS/2"].version5(n, t, o);
      }
      return o;
    }, e["OS/2"].version0 = function(n, t, r) {
      var s = e._bin;
      return r.xAvgCharWidth = s.readShort(n, t), t += 2, r.usWeightClass = s.readUshort(n, t), t += 2, r.usWidthClass = s.readUshort(n, t), t += 2, r.fsType = s.readUshort(n, t), t += 2, r.ySubscriptXSize = s.readShort(n, t), t += 2, r.ySubscriptYSize = s.readShort(n, t), t += 2, r.ySubscriptXOffset = s.readShort(n, t), t += 2, r.ySubscriptYOffset = s.readShort(n, t), t += 2, r.ySuperscriptXSize = s.readShort(n, t), t += 2, r.ySuperscriptYSize = s.readShort(n, t), t += 2, r.ySuperscriptXOffset = s.readShort(n, t), t += 2, r.ySuperscriptYOffset = s.readShort(n, t), t += 2, r.yStrikeoutSize = s.readShort(n, t), t += 2, r.yStrikeoutPosition = s.readShort(n, t), t += 2, r.sFamilyClass = s.readShort(n, t), t += 2, r.panose = s.readBytes(n, t, 10), t += 10, r.ulUnicodeRange1 = s.readUint(n, t), t += 4, r.ulUnicodeRange2 = s.readUint(n, t), t += 4, r.ulUnicodeRange3 = s.readUint(n, t), t += 4, r.ulUnicodeRange4 = s.readUint(n, t), t += 4, r.achVendID = [s.readInt8(n, t), s.readInt8(n, t + 1), s.readInt8(n, t + 2), s.readInt8(n, t + 3)], t += 4, r.fsSelection = s.readUshort(n, t), t += 2, r.usFirstCharIndex = s.readUshort(n, t), t += 2, r.usLastCharIndex = s.readUshort(n, t), t += 2, r.sTypoAscender = s.readShort(n, t), t += 2, r.sTypoDescender = s.readShort(n, t), t += 2, r.sTypoLineGap = s.readShort(n, t), t += 2, r.usWinAscent = s.readUshort(n, t), t += 2, r.usWinDescent = s.readUshort(n, t), t += 2;
    }, e["OS/2"].version1 = function(n, t, r) {
      var s = e._bin;
      return t = e["OS/2"].version0(n, t, r), r.ulCodePageRange1 = s.readUint(n, t), t += 4, r.ulCodePageRange2 = s.readUint(n, t), t += 4;
    }, e["OS/2"].version2 = function(n, t, r) {
      var s = e._bin;
      return t = e["OS/2"].version1(n, t, r), r.sxHeight = s.readShort(n, t), t += 2, r.sCapHeight = s.readShort(n, t), t += 2, r.usDefault = s.readUshort(n, t), t += 2, r.usBreak = s.readUshort(n, t), t += 2, r.usMaxContext = s.readUshort(n, t), t += 2;
    }, e["OS/2"].version5 = function(n, t, r) {
      var s = e._bin;
      return t = e["OS/2"].version2(n, t, r), r.usLowerOpticalPointSize = s.readUshort(n, t), t += 2, r.usUpperOpticalPointSize = s.readUshort(n, t), t += 2;
    }, e.post = {}, e.post.parse = function(n, t, r) {
      var s = e._bin, o = {};
      return o.version = s.readFixed(n, t), t += 4, o.italicAngle = s.readFixed(n, t), t += 4, o.underlinePosition = s.readShort(n, t), t += 2, o.underlineThickness = s.readShort(n, t), t += 2, o;
    }, e == null && (e = {}), e.U == null && (e.U = {}), e.U.codeToGlyph = function(n, t) {
      var r = n.cmap, s = -1;
      if (r.p0e4 != null ? s = r.p0e4 : r.p3e1 != null ? s = r.p3e1 : r.p1e0 != null ? s = r.p1e0 : r.p0e3 != null && (s = r.p0e3), s == -1) throw "no familiar platform and encoding!";
      var o = r.tables[s];
      if (o.format == 0) return t >= o.map.length ? 0 : o.map[t];
      if (o.format == 4) {
        for (var l = -1, u = 0; u < o.endCount.length; u++) if (t <= o.endCount[u]) {
          l = u;
          break;
        }
        return l == -1 || o.startCount[l] > t ? 0 : 65535 & (o.idRangeOffset[l] != 0 ? o.glyphIdArray[t - o.startCount[l] + (o.idRangeOffset[l] >> 1) - (o.idRangeOffset.length - l)] : t + o.idDelta[l]);
      }
      if (o.format == 12) {
        if (t > o.groups[o.groups.length - 1][1]) return 0;
        for (u = 0; u < o.groups.length; u++) {
          var f = o.groups[u];
          if (f[0] <= t && t <= f[1]) return f[2] + (t - f[0]);
        }
        return 0;
      }
      throw "unknown cmap table format " + o.format;
    }, e.U.glyphToPath = function(n, t) {
      var r = { cmds: [], crds: [] };
      if (n.SVG && n.SVG.entries[t]) {
        var s = n.SVG.entries[t];
        return s == null ? r : (typeof s == "string" && (s = e.SVG.toPath(s), n.SVG.entries[t] = s), s);
      }
      if (n.CFF) {
        var o = { x: 0, y: 0, stack: [], nStems: 0, haveWidth: !1, width: n.CFF.Private ? n.CFF.Private.defaultWidthX : 0, open: !1 }, l = n.CFF, u = n.CFF.Private;
        if (l.ROS) {
          for (var f = 0; l.FDSelect[f + 2] <= t; ) f += 2;
          u = l.FDArray[l.FDSelect[f + 1]].Private;
        }
        e.U._drawCFF(n.CFF.CharStrings[t], o, l, u, r);
      } else n.glyf && e.U._drawGlyf(t, n, r);
      return r;
    }, e.U._drawGlyf = function(n, t, r) {
      var s = t.glyf[n];
      s == null && (s = t.glyf[n] = e.glyf._parseGlyf(t, n)), s != null && (s.noc > -1 ? e.U._simpleGlyph(s, r) : e.U._compoGlyph(s, t, r));
    }, e.U._simpleGlyph = function(n, t) {
      for (var r = 0; r < n.noc; r++) {
        for (var s = r == 0 ? 0 : n.endPts[r - 1] + 1, o = n.endPts[r], l = s; l <= o; l++) {
          var u = l == s ? o : l - 1, f = l == o ? s : l + 1, d = 1 & n.flags[l], h = 1 & n.flags[u], m = 1 & n.flags[f], g = n.xs[l], p = n.ys[l];
          if (l == s) if (d) {
            if (!h) {
              e.U.P.moveTo(t, g, p);
              continue;
            }
            e.U.P.moveTo(t, n.xs[u], n.ys[u]);
          } else h ? e.U.P.moveTo(t, n.xs[u], n.ys[u]) : e.U.P.moveTo(t, (n.xs[u] + g) / 2, (n.ys[u] + p) / 2);
          d ? h && e.U.P.lineTo(t, g, p) : m ? e.U.P.qcurveTo(t, g, p, n.xs[f], n.ys[f]) : e.U.P.qcurveTo(t, g, p, (g + n.xs[f]) / 2, (p + n.ys[f]) / 2);
        }
        e.U.P.closePath(t);
      }
    }, e.U._compoGlyph = function(n, t, r) {
      for (var s = 0; s < n.parts.length; s++) {
        var o = { cmds: [], crds: [] }, l = n.parts[s];
        e.U._drawGlyf(l.glyphIndex, t, o);
        for (var u = l.m, f = 0; f < o.crds.length; f += 2) {
          var d = o.crds[f], h = o.crds[f + 1];
          r.crds.push(d * u.a + h * u.b + u.tx), r.crds.push(d * u.c + h * u.d + u.ty);
        }
        for (f = 0; f < o.cmds.length; f++) r.cmds.push(o.cmds[f]);
      }
    }, e.U._getGlyphClass = function(n, t) {
      var r = e._lctf.getInterval(t, n);
      return r == -1 ? 0 : t[r + 2];
    }, e.U._applySubs = function(n, t, r, s) {
      for (var o = n.length - t - 1, l = 0; l < r.tabs.length; l++) if (r.tabs[l] != null) {
        var u, f = r.tabs[l];
        if (!f.coverage || (u = e._lctf.coverageIndex(f.coverage, n[t])) != -1) {
          if (r.ltype == 1) n[t], f.fmt == 1 ? n[t] = n[t] + f.delta : n[t] = f.newg[u];
          else if (r.ltype == 4) for (var d = f.vals[u], h = 0; h < d.length; h++) {
            var m = d[h], g = m.chain.length;
            if (!(g > o)) {
              for (var p = !0, x = 0, b = 0; b < g; b++) {
                for (; n[t + x + (1 + b)] == -1; ) x++;
                m.chain[b] != n[t + x + (1 + b)] && (p = !1);
              }
              if (p) {
                for (n[t] = m.nglyph, b = 0; b < g + x; b++) n[t + b + 1] = -1;
                break;
              }
            }
          }
          else if (r.ltype == 5 && f.fmt == 2) for (var y = e._lctf.getInterval(f.cDef, n[t]), v = f.cDef[y + 2], _ = f.scset[v], w = 0; w < _.length; w++) {
            var S = _[w], A = S.input;
            if (!(A.length > o)) {
              for (p = !0, b = 0; b < A.length; b++) {
                var C = e._lctf.getInterval(f.cDef, n[t + 1 + b]);
                if (y == -1 && f.cDef[C + 2] != A[b]) {
                  p = !1;
                  break;
                }
              }
              if (p) {
                var E = S.substLookupRecords;
                for (h = 0; h < E.length; h += 2) E[h], E[h + 1];
              }
            }
          }
          else if (r.ltype == 6 && f.fmt == 3) {
            if (!e.U._glsCovered(n, f.backCvg, t - f.backCvg.length) || !e.U._glsCovered(n, f.inptCvg, t) || !e.U._glsCovered(n, f.ahedCvg, t + f.inptCvg.length)) continue;
            var F = f.lookupRec;
            for (w = 0; w < F.length; w += 2) {
              y = F[w];
              var T = s[F[w + 1]];
              e.U._applySubs(n, t + y, T, s);
            }
          }
        }
      }
    }, e.U._glsCovered = function(n, t, r) {
      for (var s = 0; s < t.length; s++)
        if (e._lctf.coverageIndex(t[s], n[r + s]) == -1) return !1;
      return !0;
    }, e.U.glyphsToPath = function(n, t, r) {
      for (var s = { cmds: [], crds: [] }, o = 0, l = 0; l < t.length; l++) {
        var u = t[l];
        if (u != -1) {
          for (var f = l < t.length - 1 && t[l + 1] != -1 ? t[l + 1] : 0, d = e.U.glyphToPath(n, u), h = 0; h < d.crds.length; h += 2) s.crds.push(d.crds[h] + o), s.crds.push(d.crds[h + 1]);
          for (r && s.cmds.push(r), h = 0; h < d.cmds.length; h++) s.cmds.push(d.cmds[h]);
          r && s.cmds.push("X"), o += n.hmtx.aWidth[u], l < t.length - 1 && (o += e.U.getPairAdjustment(n, u, f));
        }
      }
      return s;
    }, e.U.P = {}, e.U.P.moveTo = function(n, t, r) {
      n.cmds.push("M"), n.crds.push(t, r);
    }, e.U.P.lineTo = function(n, t, r) {
      n.cmds.push("L"), n.crds.push(t, r);
    }, e.U.P.curveTo = function(n, t, r, s, o, l, u) {
      n.cmds.push("C"), n.crds.push(t, r, s, o, l, u);
    }, e.U.P.qcurveTo = function(n, t, r, s, o) {
      n.cmds.push("Q"), n.crds.push(t, r, s, o);
    }, e.U.P.closePath = function(n) {
      n.cmds.push("Z");
    }, e.U._drawCFF = function(n, t, r, s, o) {
      for (var l = t.stack, u = t.nStems, f = t.haveWidth, d = t.width, h = t.open, m = 0, g = t.x, p = t.y, x = 0, b = 0, y = 0, v = 0, _ = 0, w = 0, S = 0, A = 0, C = 0, E = 0, F = { val: 0, size: 0 }; m < n.length; ) {
        e.CFF.getCharString(n, m, F);
        var T = F.val;
        if (m += F.size, T == "o1" || T == "o18") l.length % 2 != 0 && !f && (d = l.shift() + s.nominalWidthX), u += l.length >> 1, l.length = 0, f = !0;
        else if (T == "o3" || T == "o23")
          l.length % 2 != 0 && !f && (d = l.shift() + s.nominalWidthX), u += l.length >> 1, l.length = 0, f = !0;
        else if (T == "o4") l.length > 1 && !f && (d = l.shift() + s.nominalWidthX, f = !0), h && e.U.P.closePath(o), p += l.pop(), e.U.P.moveTo(o, g, p), h = !0;
        else if (T == "o5") for (; l.length > 0; ) g += l.shift(), p += l.shift(), e.U.P.lineTo(o, g, p);
        else if (T == "o6" || T == "o7") for (var L = l.length, U = T == "o6", O = 0; O < L; O++) {
          var N = l.shift();
          U ? g += N : p += N, U = !U, e.U.P.lineTo(o, g, p);
        }
        else if (T == "o8" || T == "o24") {
          L = l.length;
          for (var J = 0; J + 6 <= L; ) x = g + l.shift(), b = p + l.shift(), y = x + l.shift(), v = b + l.shift(), g = y + l.shift(), p = v + l.shift(), e.U.P.curveTo(o, x, b, y, v, g, p), J += 6;
          T == "o24" && (g += l.shift(), p += l.shift(), e.U.P.lineTo(o, g, p));
        } else {
          if (T == "o11") break;
          if (T == "o1234" || T == "o1235" || T == "o1236" || T == "o1237") T == "o1234" && (b = p, y = (x = g + l.shift()) + l.shift(), E = v = b + l.shift(), w = v, A = p, g = (S = (_ = (C = y + l.shift()) + l.shift()) + l.shift()) + l.shift(), e.U.P.curveTo(o, x, b, y, v, C, E), e.U.P.curveTo(o, _, w, S, A, g, p)), T == "o1235" && (x = g + l.shift(), b = p + l.shift(), y = x + l.shift(), v = b + l.shift(), C = y + l.shift(), E = v + l.shift(), _ = C + l.shift(), w = E + l.shift(), S = _ + l.shift(), A = w + l.shift(), g = S + l.shift(), p = A + l.shift(), l.shift(), e.U.P.curveTo(o, x, b, y, v, C, E), e.U.P.curveTo(o, _, w, S, A, g, p)), T == "o1236" && (x = g + l.shift(), b = p + l.shift(), y = x + l.shift(), E = v = b + l.shift(), w = v, S = (_ = (C = y + l.shift()) + l.shift()) + l.shift(), A = w + l.shift(), g = S + l.shift(), e.U.P.curveTo(o, x, b, y, v, C, E), e.U.P.curveTo(o, _, w, S, A, g, p)), T == "o1237" && (x = g + l.shift(), b = p + l.shift(), y = x + l.shift(), v = b + l.shift(), C = y + l.shift(), E = v + l.shift(), _ = C + l.shift(), w = E + l.shift(), S = _ + l.shift(), A = w + l.shift(), Math.abs(S - g) > Math.abs(A - p) ? g = S + l.shift() : p = A + l.shift(), e.U.P.curveTo(o, x, b, y, v, C, E), e.U.P.curveTo(o, _, w, S, A, g, p));
          else if (T == "o14") {
            if (l.length > 0 && !f && (d = l.shift() + r.nominalWidthX, f = !0), l.length == 4) {
              var Q = l.shift(), j = l.shift(), z = l.shift(), M = l.shift(), P = e.CFF.glyphBySE(r, z), I = e.CFF.glyphBySE(r, M);
              e.U._drawCFF(r.CharStrings[P], t, r, s, o), t.x = Q, t.y = j, e.U._drawCFF(r.CharStrings[I], t, r, s, o);
            }
            h && (e.U.P.closePath(o), h = !1);
          } else if (T == "o19" || T == "o20")
            l.length % 2 != 0 && !f && (d = l.shift() + s.nominalWidthX), u += l.length >> 1, l.length = 0, f = !0, m += u + 7 >> 3;
          else if (T == "o21") l.length > 2 && !f && (d = l.shift() + s.nominalWidthX, f = !0), p += l.pop(), g += l.pop(), h && e.U.P.closePath(o), e.U.P.moveTo(o, g, p), h = !0;
          else if (T == "o22") l.length > 1 && !f && (d = l.shift() + s.nominalWidthX, f = !0), g += l.pop(), h && e.U.P.closePath(o), e.U.P.moveTo(o, g, p), h = !0;
          else if (T == "o25") {
            for (; l.length > 6; ) g += l.shift(), p += l.shift(), e.U.P.lineTo(o, g, p);
            x = g + l.shift(), b = p + l.shift(), y = x + l.shift(), v = b + l.shift(), g = y + l.shift(), p = v + l.shift(), e.U.P.curveTo(o, x, b, y, v, g, p);
          } else if (T == "o26") for (l.length % 2 && (g += l.shift()); l.length > 0; ) x = g, b = p + l.shift(), g = y = x + l.shift(), p = (v = b + l.shift()) + l.shift(), e.U.P.curveTo(o, x, b, y, v, g, p);
          else if (T == "o27") for (l.length % 2 && (p += l.shift()); l.length > 0; ) b = p, y = (x = g + l.shift()) + l.shift(), v = b + l.shift(), g = y + l.shift(), p = v, e.U.P.curveTo(o, x, b, y, v, g, p);
          else if (T == "o10" || T == "o29") {
            var B = T == "o10" ? s : r;
            if (l.length == 0) console.debug("error: empty stack");
            else {
              var k = l.pop(), X = B.Subrs[k + B.Bias];
              t.x = g, t.y = p, t.nStems = u, t.haveWidth = f, t.width = d, t.open = h, e.U._drawCFF(X, t, r, s, o), g = t.x, p = t.y, u = t.nStems, f = t.haveWidth, d = t.width, h = t.open;
            }
          } else if (T == "o30" || T == "o31") {
            var R = l.length, D = (J = 0, T == "o31");
            for (J += R - (L = -3 & R); J < L; ) D ? (b = p, y = (x = g + l.shift()) + l.shift(), p = (v = b + l.shift()) + l.shift(), L - J == 5 ? (g = y + l.shift(), J++) : g = y, D = !1) : (x = g, b = p + l.shift(), y = x + l.shift(), v = b + l.shift(), g = y + l.shift(), L - J == 5 ? (p = v + l.shift(), J++) : p = v, D = !0), e.U.P.curveTo(o, x, b, y, v, g, p), J += 4;
          } else {
            if ((T + "").charAt(0) == "o") throw console.debug("Unknown operation: " + T, n), T;
            l.push(T);
          }
        }
      }
      t.x = g, t.y = p, t.nStems = u, t.haveWidth = f, t.width = d, t.open = h;
    };
    var i = e, a = { Typr: i };
    return c.Typr = i, c.default = a, Object.defineProperty(c, "__esModule", { value: !0 }), c;
  }({}).Typr;
}
/*!
Custom bundle of woff2otf (https://github.com/arty-name/woff2otf) with fflate
(https://github.com/101arrowz/fflate) for use in Troika text rendering. 
Original licenses apply: 
- fflate: https://github.com/101arrowz/fflate/blob/master/LICENSE (MIT)
- woff2otf.js: https://github.com/arty-name/woff2otf/blob/master/woff2otf.js (Apache2)
*/
function yu() {
  return function(c) {
    var e = Uint8Array, i = Uint16Array, a = Uint32Array, n = new e([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]), t = new e([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]), r = new e([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), s = function(T, L) {
      for (var U = new i(31), O = 0; O < 31; ++O) U[O] = L += 1 << T[O - 1];
      var N = new a(U[30]);
      for (O = 1; O < 30; ++O) for (var J = U[O]; J < U[O + 1]; ++J) N[J] = J - U[O] << 5 | O;
      return [U, N];
    }, o = s(n, 2), l = o[0], u = o[1];
    l[28] = 258, u[258] = 28;
    for (var f = s(t, 0)[0], d = new i(32768), h = 0; h < 32768; ++h) {
      var m = (43690 & h) >>> 1 | (21845 & h) << 1;
      m = (61680 & (m = (52428 & m) >>> 2 | (13107 & m) << 2)) >>> 4 | (3855 & m) << 4, d[h] = ((65280 & m) >>> 8 | (255 & m) << 8) >>> 1;
    }
    var g = function(T, L, U) {
      for (var O = T.length, N = 0, J = new i(L); N < O; ++N) ++J[T[N] - 1];
      var Q, j = new i(L);
      for (N = 0; N < L; ++N) j[N] = j[N - 1] + J[N - 1] << 1;
      {
        Q = new i(1 << L);
        var z = 15 - L;
        for (N = 0; N < O; ++N) if (T[N]) for (var M = N << 4 | T[N], P = L - T[N], I = j[T[N] - 1]++ << P, B = I | (1 << P) - 1; I <= B; ++I) Q[d[I] >>> z] = M;
      }
      return Q;
    }, p = new e(288);
    for (h = 0; h < 144; ++h) p[h] = 8;
    for (h = 144; h < 256; ++h) p[h] = 9;
    for (h = 256; h < 280; ++h) p[h] = 7;
    for (h = 280; h < 288; ++h) p[h] = 8;
    var x = new e(32);
    for (h = 0; h < 32; ++h) x[h] = 5;
    var b = g(p, 9), y = g(x, 5), v = function(T) {
      for (var L = T[0], U = 1; U < T.length; ++U) T[U] > L && (L = T[U]);
      return L;
    }, _ = function(T, L, U) {
      var O = L / 8 | 0;
      return (T[O] | T[O + 1] << 8) >> (7 & L) & U;
    }, w = function(T, L) {
      var U = L / 8 | 0;
      return (T[U] | T[U + 1] << 8 | T[U + 2] << 16) >> (7 & L);
    }, S = ["unexpected EOF", "invalid block type", "invalid length/literal", "invalid distance", "stream finished", "no stream handler", , "no callback", "invalid UTF-8 data", "extra field too long", "date not in range 1980-2099", "filename too long", "stream finishing", "invalid zip data"], A = function(T, L, U) {
      var O = new Error(L || S[T]);
      if (O.code = T, Error.captureStackTrace && Error.captureStackTrace(O, A), !U) throw O;
      return O;
    }, C = function(T, L, U) {
      var O = T.length;
      if (!O || U && !U.l && O < 5) return L || new e(0);
      var N = !L || U, J = !U || U.i;
      U || (U = {}), L || (L = new e(3 * O));
      var Q, j = function(de) {
        var ke = L.length;
        if (de > ke) {
          var Ue = new e(Math.max(2 * ke, de));
          Ue.set(L), L = Ue;
        }
      }, z = U.f || 0, M = U.p || 0, P = U.b || 0, I = U.l, B = U.d, k = U.m, X = U.n, R = 8 * O;
      do {
        if (!I) {
          U.f = z = _(T, M, 1);
          var D = _(T, M + 1, 3);
          if (M += 3, !D) {
            var G = T[(oe = ((Q = M) / 8 | 0) + (7 & Q && 1) + 4) - 4] | T[oe - 3] << 8, Z = oe + G;
            if (Z > O) {
              J && A(0);
              break;
            }
            N && j(P + G), L.set(T.subarray(oe, Z), P), U.b = P += G, U.p = M = 8 * Z;
            continue;
          }
          if (D == 1) I = b, B = y, k = 9, X = 5;
          else if (D == 2) {
            var K = _(T, M, 31) + 257, H = _(T, M + 10, 15) + 4, ee = K + _(T, M + 5, 31) + 1;
            M += 14;
            for (var te = new e(ee), $ = new e(19), re = 0; re < H; ++re) $[r[re]] = _(T, M + 3 * re, 7);
            M += 3 * H;
            var fe = v($), q = (1 << fe) - 1, se = g($, fe);
            for (re = 0; re < ee; ) {
              var oe, V = se[_(T, M, q)];
              if (M += 15 & V, (oe = V >>> 4) < 16) te[re++] = oe;
              else {
                var me = 0, ie = 0;
                for (oe == 16 ? (ie = 3 + _(T, M, 3), M += 2, me = te[re - 1]) : oe == 17 ? (ie = 3 + _(T, M, 7), M += 3) : oe == 18 && (ie = 11 + _(T, M, 127), M += 7); ie--; ) te[re++] = me;
              }
            }
            var le = te.subarray(0, K), ne = te.subarray(K);
            k = v(le), X = v(ne), I = g(le, k), B = g(ne, X);
          } else A(1);
          if (M > R) {
            J && A(0);
            break;
          }
        }
        N && j(P + 131072);
        for (var we = (1 << k) - 1, ae = (1 << X) - 1, ce = M; ; ce = M) {
          var he = (me = I[w(T, M) & we]) >>> 4;
          if ((M += 15 & me) > R) {
            J && A(0);
            break;
          }
          if (me || A(2), he < 256) L[P++] = he;
          else {
            if (he == 256) {
              ce = M, I = null;
              break;
            }
            var ve = he - 254;
            if (he > 264) {
              var Ce = n[re = he - 257];
              ve = _(T, M, (1 << Ce) - 1) + l[re], M += Ce;
            }
            var Fe = B[w(T, M) & ae], xe = Fe >>> 4;
            if (Fe || A(3), M += 15 & Fe, ne = f[xe], xe > 3 && (Ce = t[xe], ne += w(T, M) & (1 << Ce) - 1, M += Ce), M > R) {
              J && A(0);
              break;
            }
            N && j(P + 131072);
            for (var be = P + ve; P < be; P += 4) L[P] = L[P - ne], L[P + 1] = L[P + 1 - ne], L[P + 2] = L[P + 2 - ne], L[P + 3] = L[P + 3 - ne];
            P = be;
          }
        }
        U.l = I, U.p = ce, U.b = P, I && (z = 1, U.m = k, U.d = B, U.n = X);
      } while (!z);
      return P == L.length ? L : function(de, ke, Ue) {
        (Ue == null || Ue > de.length) && (Ue = de.length);
        var et = new (de instanceof i ? i : de instanceof a ? a : e)(Ue - ke);
        return et.set(de.subarray(ke, Ue)), et;
      }(L, 0, P);
    }, E = new e(0), F = typeof TextDecoder < "u" && new TextDecoder();
    try {
      F.decode(E, { stream: !0 });
    } catch {
    }
    return c.convert_streams = function(T) {
      var L = new DataView(T), U = 0;
      function O() {
        var K = L.getUint16(U);
        return U += 2, K;
      }
      function N() {
        var K = L.getUint32(U);
        return U += 4, K;
      }
      function J(K) {
        G.setUint16(Z, K), Z += 2;
      }
      function Q(K) {
        G.setUint32(Z, K), Z += 4;
      }
      for (var j = { signature: N(), flavor: N(), length: N(), numTables: O(), reserved: O(), totalSfntSize: N(), majorVersion: O(), minorVersion: O(), metaOffset: N(), metaLength: N(), metaOrigLength: N(), privOffset: N(), privLength: N() }, z = 0; Math.pow(2, z) <= j.numTables; ) z++;
      z--;
      for (var M = 16 * Math.pow(2, z), P = 16 * j.numTables - M, I = 12, B = [], k = 0; k < j.numTables; k++) B.push({ tag: N(), offset: N(), compLength: N(), origLength: N(), origChecksum: N() }), I += 16;
      var X, R = new Uint8Array(12 + 16 * B.length + B.reduce(function(K, H) {
        return K + H.origLength + 4;
      }, 0)), D = R.buffer, G = new DataView(D), Z = 0;
      return Q(j.flavor), J(j.numTables), J(M), J(z), J(P), B.forEach(function(K) {
        Q(K.tag), Q(K.origChecksum), Q(I), Q(K.origLength), K.outOffset = I, (I += K.origLength) % 4 != 0 && (I += 4 - I % 4);
      }), B.forEach(function(K) {
        var H, ee = T.slice(K.offset, K.offset + K.compLength);
        if (K.compLength != K.origLength) {
          var te = new Uint8Array(K.origLength);
          H = new Uint8Array(ee, 2), C(H, te);
        } else te = new Uint8Array(ee);
        R.set(te, K.outOffset);
        var $ = 0;
        (I = K.outOffset + K.origLength) % 4 != 0 && ($ = 4 - I % 4), R.set(new Uint8Array($).buffer, K.outOffset + K.origLength), X = I + $;
      }), D.slice(0, X);
    }, Object.defineProperty(c, "__esModule", { value: !0 }), c;
  }({}).convert_streams;
}
function xu(c, e) {
  const i = {
    M: 2,
    L: 2,
    Q: 4,
    C: 6,
    Z: 0
  }, a = { C: "18g,ca,368,1kz", D: "17k,6,2,2+4,5+c,2+6,2+1,10+1,9+f,j+11,2+1,a,2,2+1,15+2,3,j+2,6+3,2+8,2,2,2+1,w+a,4+e,3+3,2,3+2,3+5,23+w,2f+4,3,2+9,2,b,2+3,3,1k+9,6+1,3+1,2+2,2+d,30g,p+y,1,1+1g,f+x,2,sd2+1d,jf3+4,f+3,2+4,2+2,b+3,42,2,4+2,2+1,2,3,t+1,9f+w,2,el+2,2+g,d+2,2l,2+1,5,3+1,2+1,2,3,6,16wm+1v", R: "17m+3,2,2,6+3,m,15+2,2+2,h+h,13,3+8,2,2,3+1,2,p+1,x,5+4,5,a,2,2,3,u,c+2,g+1,5,2+1,4+1,5j,6+1,2,b,2+2,f,2+1,1s+2,2,3+1,7,1ez0,2,2+1,4+4,b,4,3,b,42,2+2,4,3,2+1,2,o+3,ae,ep,x,2o+2,3+1,3,5+1,6", L: "x9u,jff,a,fd,jv", T: "4t,gj+33,7o+4,1+1,7c+18,2,2+1,2+1,2,21+a,2,1b+k,h,2u+6,3+5,3+1,2+3,y,2,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,3,7,6+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+d,1,1+1,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,ek,3+1,r+4,1e+4,6+5,2p+c,1+3,1,1+2,1+b,2db+2,3y,2p+v,ff+3,30+1,n9x,1+2,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,5s,6y+2,ea,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+9,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2,2b+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,470+8,at4+4,1o+6,t5,1s+3,2a,f5l+1,2+3,43o+2,a+7,1+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,1,gzau,v+2n,3l+6n" }, n = 1, t = 2, r = 4, s = 8, o = 16, l = 32;
  let u;
  function f(S) {
    if (!u) {
      const A = {
        R: t,
        L: n,
        D: r,
        C: o,
        U: l,
        T: s
      };
      u = /* @__PURE__ */ new Map();
      for (let C in a) {
        let E = 0;
        a[C].split(",").forEach((F) => {
          let [T, L] = F.split("+");
          T = parseInt(T, 36), L = L ? parseInt(L, 36) : 0, u.set(E += T, A[C]);
          for (let U = L; U--; )
            u.set(++E, A[C]);
        });
      }
    }
    return u.get(S) || l;
  }
  const d = 1, h = 2, m = 3, g = 4, p = [null, "isol", "init", "fina", "medi"];
  function x(S) {
    const A = new Uint8Array(S.length);
    let C = l, E = d, F = -1;
    for (let T = 0; T < S.length; T++) {
      const L = S.codePointAt(T);
      let U = f(L) | 0, O = d;
      U & s || (C & (n | r | o) ? U & (t | r | o) ? (O = m, (E === d || E === m) && A[F]++) : U & (n | l) && (E === h || E === g) && A[F]-- : C & (t | l) && (E === h || E === g) && A[F]--, E = A[T] = O, C = U, F = T, L > 65535 && T++);
    }
    return A;
  }
  function b(S, A) {
    const C = [];
    for (let F = 0; F < A.length; F++) {
      const T = A.codePointAt(F);
      T > 65535 && F++, C.push(c.U.codeToGlyph(S, T));
    }
    const E = S.GSUB;
    if (E) {
      const { lookupList: F, featureList: T } = E;
      let L;
      const U = /^(rlig|liga|mset|isol|init|fina|medi|half|pres|blws|ccmp)$/, O = [];
      T.forEach((N) => {
        if (U.test(N.tag))
          for (let J = 0; J < N.tab.length; J++) {
            if (O[N.tab[J]]) continue;
            O[N.tab[J]] = !0;
            const Q = F[N.tab[J]], j = /^(isol|init|fina|medi)$/.test(N.tag);
            j && !L && (L = x(A));
            for (let z = 0; z < C.length; z++)
              (!L || !j || p[L[z]] === N.tag) && c.U._applySubs(C, z, Q, F);
          }
      });
    }
    return C;
  }
  function y(S, A) {
    const C = new Int16Array(A.length * 3);
    let E = 0;
    for (; E < A.length; E++) {
      const U = A[E];
      if (U === -1) continue;
      C[E * 3 + 2] = S.hmtx.aWidth[U];
      const O = S.GPOS;
      if (O) {
        const N = O.lookupList;
        for (let J = 0; J < N.length; J++) {
          const Q = N[J];
          for (let j = 0; j < Q.tabs.length; j++) {
            const z = Q.tabs[j];
            if (Q.ltype === 1) {
              if (c._lctf.coverageIndex(z.coverage, U) !== -1 && z.pos) {
                L(z.pos, E);
                break;
              }
            } else if (Q.ltype === 2) {
              let M = null, P = F();
              if (P !== -1) {
                const I = c._lctf.coverageIndex(z.coverage, A[P]);
                if (I !== -1) {
                  if (z.fmt === 1) {
                    const B = z.pairsets[I];
                    for (let k = 0; k < B.length; k++)
                      B[k].gid2 === U && (M = B[k]);
                  } else if (z.fmt === 2) {
                    const B = c.U._getGlyphClass(A[P], z.classDef1), k = c.U._getGlyphClass(U, z.classDef2);
                    M = z.matrix[B][k];
                  }
                  if (M) {
                    M.val1 && L(M.val1, P), M.val2 && L(M.val2, E);
                    break;
                  }
                }
              }
            } else if (Q.ltype === 4) {
              const M = c._lctf.coverageIndex(z.markCoverage, U);
              if (M !== -1) {
                const P = F(T), I = P === -1 ? -1 : c._lctf.coverageIndex(z.baseCoverage, A[P]);
                if (I !== -1) {
                  const B = z.markArray[M], k = z.baseArray[I][B.markClass];
                  C[E * 3] = k.x - B.x + C[P * 3] - C[P * 3 + 2], C[E * 3 + 1] = k.y - B.y + C[P * 3 + 1];
                  break;
                }
              }
            } else if (Q.ltype === 6) {
              const M = c._lctf.coverageIndex(z.mark1Coverage, U);
              if (M !== -1) {
                const P = F();
                if (P !== -1) {
                  const I = A[P];
                  if (v(S, I) === 3) {
                    const B = c._lctf.coverageIndex(z.mark2Coverage, I);
                    if (B !== -1) {
                      const k = z.mark1Array[M], X = z.mark2Array[B][k.markClass];
                      C[E * 3] = X.x - k.x + C[P * 3] - C[P * 3 + 2], C[E * 3 + 1] = X.y - k.y + C[P * 3 + 1];
                      break;
                    }
                  }
                }
              }
            }
          }
        }
      } else if (S.kern && !S.cff) {
        const N = F();
        if (N !== -1) {
          const J = S.kern.glyph1.indexOf(A[N]);
          if (J !== -1) {
            const Q = S.kern.rval[J].glyph2.indexOf(U);
            Q !== -1 && (C[N * 3 + 2] += S.kern.rval[J].vals[Q]);
          }
        }
      }
    }
    return C;
    function F(U) {
      for (let O = E - 1; O >= 0; O--)
        if (A[O] !== -1 && (!U || U(A[O])))
          return O;
      return -1;
    }
    function T(U) {
      return v(S, U) === 1;
    }
    function L(U, O) {
      for (let N = 0; N < 3; N++)
        C[O * 3 + N] += U[N] || 0;
    }
  }
  function v(S, A) {
    const C = S.GDEF && S.GDEF.glyphClassDef;
    return C ? c.U._getGlyphClass(A, C) : 0;
  }
  function _(...S) {
    for (let A = 0; A < S.length; A++)
      if (typeof S[A] == "number")
        return S[A];
  }
  function w(S) {
    const A = /* @__PURE__ */ Object.create(null), C = S["OS/2"], E = S.hhea, F = S.head.unitsPerEm, T = _(C && C.sTypoAscender, E && E.ascender, F), L = {
      unitsPerEm: F,
      ascender: T,
      descender: _(C && C.sTypoDescender, E && E.descender, 0),
      capHeight: _(C && C.sCapHeight, T),
      xHeight: _(C && C.sxHeight, T),
      lineGap: _(C && C.sTypoLineGap, E && E.lineGap),
      supportsCodePoint(U) {
        return c.U.codeToGlyph(S, U) > 0;
      },
      forEachGlyph(U, O, N, J) {
        let Q = 0;
        const j = 1 / L.unitsPerEm * O, z = b(S, U);
        let M = 0;
        const P = y(S, z);
        return z.forEach((I, B) => {
          if (I !== -1) {
            let k = A[I];
            if (!k) {
              const { cmds: X, crds: R } = c.U.glyphToPath(S, I);
              let D = "", G = 0;
              for (let te = 0, $ = X.length; te < $; te++) {
                const re = i[X[te]];
                D += X[te];
                for (let fe = 1; fe <= re; fe++)
                  D += (fe > 1 ? "," : "") + R[G++];
              }
              let Z, K, H, ee;
              if (R.length) {
                Z = K = 1 / 0, H = ee = -1 / 0;
                for (let te = 0, $ = R.length; te < $; te += 2) {
                  let re = R[te], fe = R[te + 1];
                  re < Z && (Z = re), fe < K && (K = fe), re > H && (H = re), fe > ee && (ee = fe);
                }
              } else
                Z = H = K = ee = 0;
              k = A[I] = {
                index: I,
                advanceWidth: S.hmtx.aWidth[I],
                xMin: Z,
                yMin: K,
                xMax: H,
                yMax: ee,
                path: D
              };
            }
            J.call(
              null,
              k,
              Q + P[B * 3] * j,
              P[B * 3 + 1] * j,
              M
            ), Q += P[B * 3 + 2] * j, N && (Q += N * O);
          }
          M += U.codePointAt(M) > 65535 ? 2 : 1;
        }), Q;
      }
    };
    return L;
  }
  return function(A) {
    const C = new Uint8Array(A, 0, 4), E = c._bin.readASCII(C, 0, 4);
    if (E === "wOFF")
      A = e(A);
    else if (E === "wOF2")
      throw new Error("woff2 fonts not supported");
    return w(c.parse(A)[0]);
  };
}
const bu = /* @__PURE__ */ Mn({
  name: "Typr Font Parser",
  dependencies: [vu, yu, xu],
  init(c, e, i) {
    const a = c(), n = e();
    return i(a, n);
  }
});
/*!
Custom bundle of @unicode-font-resolver/client v1.0.2 (https://github.com/lojjic/unicode-font-resolver)
for use in Troika text rendering. 
Original MIT license applies
*/
function _u() {
  return function(c) {
    var e = function() {
      this.buckets = /* @__PURE__ */ new Map();
    };
    e.prototype.add = function(y) {
      var v = y >> 5;
      this.buckets.set(v, (this.buckets.get(v) || 0) | 1 << (31 & y));
    }, e.prototype.has = function(y) {
      var v = this.buckets.get(y >> 5);
      return v !== void 0 && (v & 1 << (31 & y)) != 0;
    }, e.prototype.serialize = function() {
      var y = [];
      return this.buckets.forEach(function(v, _) {
        y.push((+_).toString(36) + ":" + v.toString(36));
      }), y.join(",");
    }, e.prototype.deserialize = function(y) {
      var v = this;
      this.buckets.clear(), y.split(",").forEach(function(_) {
        var w = _.split(":");
        v.buckets.set(parseInt(w[0], 36), parseInt(w[1], 36));
      });
    };
    var i = Math.pow(2, 8), a = i - 1, n = ~a;
    function t(y) {
      var v = function(w) {
        return w & n;
      }(y).toString(16), _ = function(w) {
        return (w & n) + i - 1;
      }(y).toString(16);
      return "codepoint-index/plane" + (y >> 16) + "/" + v + "-" + _ + ".json";
    }
    function r(y, v) {
      var _ = y & a, w = v.codePointAt(_ / 6 | 0);
      return ((w = (w || 48) - 48) & 1 << _ % 6) != 0;
    }
    function s(y, v) {
      var _;
      (_ = y, _.replace(/U\+/gi, "").replace(/^,+|,+$/g, "").split(/,+/).map(function(w) {
        return w.split("-").map(function(S) {
          return parseInt(S.trim(), 16);
        });
      })).forEach(function(w) {
        var S = w[0], A = w[1];
        A === void 0 && (A = S), v(S, A);
      });
    }
    function o(y, v) {
      s(y, function(_, w) {
        for (var S = _; S <= w; S++) v(S);
      });
    }
    var l = {}, u = {}, f = /* @__PURE__ */ new WeakMap(), d = "https://cdn.jsdelivr.net/gh/lojjic/unicode-font-resolver@v1.0.1/packages/data";
    function h(y) {
      var v = f.get(y);
      return v || (v = new e(), o(y.ranges, function(_) {
        return v.add(_);
      }), f.set(y, v)), v;
    }
    var m, g = /* @__PURE__ */ new Map();
    function p(y, v, _) {
      return y[v] ? v : y[_] ? _ : function(w) {
        for (var S in w) return S;
      }(y);
    }
    function x(y, v) {
      var _ = v;
      if (!y.includes(_)) {
        _ = 1 / 0;
        for (var w = 0; w < y.length; w++) Math.abs(y[w] - v) < Math.abs(_ - v) && (_ = y[w]);
      }
      return _;
    }
    function b(y) {
      return m || (m = /* @__PURE__ */ new Set(), o("9-D,20,85,A0,1680,2000-200A,2028-202F,205F,3000", function(v) {
        m.add(v);
      })), m.has(y);
    }
    return c.CodePointSet = e, c.clearCache = function() {
      l = {}, u = {};
    }, c.getFontsForString = function(y, v) {
      v === void 0 && (v = {});
      var _, w = v.lang;
      w === void 0 && (w = /\p{Script=Hangul}/u.test(_ = y) ? "ko" : /\p{Script=Hiragana}|\p{Script=Katakana}/u.test(_) ? "ja" : "en");
      var S = v.category;
      S === void 0 && (S = "sans-serif");
      var A = v.style;
      A === void 0 && (A = "normal");
      var C = v.weight;
      C === void 0 && (C = 400);
      var E = (v.dataUrl || d).replace(/\/$/g, ""), F = /* @__PURE__ */ new Map(), T = new Uint8Array(y.length), L = {}, U = {}, O = new Array(y.length), N = /* @__PURE__ */ new Map(), J = !1;
      function Q(M) {
        var P = g.get(M);
        return P || (P = fetch(E + "/" + M).then(function(I) {
          if (!I.ok) throw new Error(I.statusText);
          return I.json().then(function(B) {
            if (!Array.isArray(B) || B[0] !== 1) throw new Error("Incorrect schema version; need 1, got " + B[0]);
            return B[1];
          });
        }).catch(function(I) {
          if (E !== d) return J || (console.error('unicode-font-resolver: Failed loading from dataUrl "' + E + '", trying default CDN. ' + I.message), J = !0), E = d, g.delete(M), Q(M);
          throw I;
        }), g.set(M, P)), P;
      }
      for (var j = function(M) {
        var P = y.codePointAt(M), I = t(P);
        O[M] = I, l[I] || N.has(I) || N.set(I, Q(I).then(function(B) {
          l[I] = B;
        })), P > 65535 && (M++, z = M);
      }, z = 0; z < y.length; z++) j(z);
      return Promise.all(N.values()).then(function() {
        N.clear();
        for (var M = function(I) {
          var B = y.codePointAt(I), k = null, X = l[O[I]], R = void 0;
          for (var D in X) {
            var G = U[D];
            if (G === void 0 && (G = U[D] = new RegExp(D).test(w || "en")), G) {
              for (var Z in R = D, X[D]) if (r(B, X[D][Z])) {
                k = Z;
                break;
              }
              break;
            }
          }
          if (!k) {
            e: for (var K in X) if (K !== R) {
              for (var H in X[K]) if (r(B, X[K][H])) {
                k = H;
                break e;
              }
            }
          }
          k || (console.debug("No font coverage for U+" + B.toString(16)), k = "latin"), O[I] = k, u[k] || N.has(k) || N.set(k, Q("font-meta/" + k + ".json").then(function(ee) {
            u[k] = ee;
          })), B > 65535 && (I++, P = I);
        }, P = 0; P < y.length; P++) M(P);
        return Promise.all(N.values());
      }).then(function() {
        for (var M, P = null, I = 0; I < y.length; I++) {
          var B = y.codePointAt(I);
          if (P && (b(B) || h(P).has(B))) T[I] = T[I - 1];
          else {
            P = u[O[I]];
            var k = L[P.id];
            if (!k) {
              var X = P.typeforms, R = p(X, S, "sans-serif"), D = p(X[R], A, "normal"), G = x((M = X[R]) === null || M === void 0 ? void 0 : M[D], C);
              k = L[P.id] = E + "/font-files/" + P.id + "/" + R + "." + D + "." + G + ".woff";
            }
            var Z = F.get(k);
            Z == null && (Z = F.size, F.set(k, Z)), T[I] = Z;
          }
          B > 65535 && (I++, T[I] = T[I - 1]);
        }
        return { fontUrls: Array.from(F.keys()), chars: T };
      });
    }, Object.defineProperty(c, "__esModule", { value: !0 }), c;
  }({});
}
function Su(c, e) {
  const i = /* @__PURE__ */ Object.create(null), a = /* @__PURE__ */ Object.create(null);
  function n(r, s) {
    const o = (l) => {
      console.error(`Failure loading font ${r}`, l);
    };
    try {
      const l = new XMLHttpRequest();
      l.open("get", r, !0), l.responseType = "arraybuffer", l.onload = function() {
        if (l.status >= 400)
          o(new Error(l.statusText));
        else if (l.status > 0)
          try {
            const u = c(l.response);
            u.src = r, s(u);
          } catch (u) {
            o(u);
          }
      }, l.onerror = o, l.send();
    } catch (l) {
      o(l);
    }
  }
  function t(r, s) {
    let o = i[r];
    o ? s(o) : a[r] ? a[r].push(s) : (a[r] = [s], n(r, (l) => {
      l.src = r, i[r] = l, a[r].forEach((u) => u(l)), delete a[r];
    }));
  }
  return function(r, s, {
    lang: o,
    fonts: l = [],
    style: u = "normal",
    weight: f = "normal",
    unicodeFontsURL: d
  } = {}) {
    const h = new Uint8Array(r.length), m = [];
    r.length || b();
    const g = /* @__PURE__ */ new Map(), p = [];
    if (u !== "italic" && (u = "normal"), typeof f != "number" && (f = f === "bold" ? 700 : 400), l && !Array.isArray(l) && (l = [l]), l = l.slice().filter((v) => !v.lang || v.lang.test(o)).reverse(), l.length) {
      let S = 0;
      (function A(C = 0) {
        for (let E = C, F = r.length; E < F; E++) {
          const T = r.codePointAt(E);
          if (S === 1 && m[h[E - 1]].supportsCodePoint(T) || E > 0 && /\s/.test(r[E]))
            h[E] = h[E - 1], S === 2 && (p[p.length - 1][1] = E);
          else
            for (let L = h[E], U = l.length; L <= U; L++)
              if (L === U) {
                const O = S === 2 ? p[p.length - 1] : p[p.length] = [E, E];
                O[1] = E, S = 2;
              } else {
                h[E] = L;
                const { src: O, unicodeRange: N } = l[L];
                if (!N || y(T, N)) {
                  const J = i[O];
                  if (!J) {
                    t(O, () => {
                      A(E);
                    });
                    return;
                  }
                  if (J.supportsCodePoint(T)) {
                    let Q = g.get(J);
                    typeof Q != "number" && (Q = m.length, m.push(J), g.set(J, Q)), h[E] = Q, S = 1;
                    break;
                  }
                }
              }
          T > 65535 && E + 1 < F && (h[E + 1] = h[E], E++, S === 2 && (p[p.length - 1][1] = E));
        }
        x();
      })();
    } else
      p.push([0, r.length - 1]), x();
    function x() {
      if (p.length) {
        const v = p.map((_) => r.substring(_[0], _[1] + 1)).join(`
`);
        e.getFontsForString(v, {
          lang: o || void 0,
          style: u,
          weight: f,
          dataUrl: d
        }).then(({ fontUrls: _, chars: w }) => {
          const S = m.length;
          let A = 0;
          p.forEach((E) => {
            for (let F = 0, T = E[1] - E[0]; F <= T; F++)
              h[E[0] + F] = w[A++] + S;
            A++;
          });
          let C = 0;
          _.forEach((E, F) => {
            t(E, (T) => {
              m[F + S] = T, ++C === _.length && b();
            });
          });
        });
      } else
        b();
    }
    function b() {
      s({
        chars: h,
        fonts: m
      });
    }
    function y(v, _) {
      for (let w = 0; w < _.length; w++) {
        const [S, A = S] = _[w];
        if (S <= v && v <= A)
          return !0;
      }
      return !1;
    }
  };
}
const wu = /* @__PURE__ */ Mn({
  name: "FontResolver",
  dependencies: [
    Su,
    bu,
    _u
  ],
  init(c, e, i) {
    return c(e, i());
  }
});
function Tu(c, e) {
  const a = /[\u00AD\u034F\u061C\u115F-\u1160\u17B4-\u17B5\u180B-\u180E\u200B-\u200F\u202A-\u202E\u2060-\u206F\u3164\uFE00-\uFE0F\uFEFF\uFFA0\uFFF0-\uFFF8]/, n = "[^\\S\\u00A0]", t = new RegExp(`${n}|[\\-\\u007C\\u00AD\\u2010\\u2012-\\u2014\\u2027\\u2056\\u2E17\\u2E40]`);
  function r({ text: m, lang: g, fonts: p, style: x, weight: b, preResolvedFonts: y, unicodeFontsURL: v }, _) {
    const w = ({ chars: S, fonts: A }) => {
      let C, E;
      const F = [];
      for (let T = 0; T < S.length; T++)
        S[T] !== E ? (E = S[T], F.push(C = { start: T, end: T, fontObj: A[S[T]] })) : C.end = T;
      _(F);
    };
    y ? w(y) : c(
      m,
      w,
      { lang: g, fonts: p, style: x, weight: b, unicodeFontsURL: v }
    );
  }
  function s({
    text: m = "",
    font: g,
    lang: p,
    sdfGlyphSize: x = 64,
    fontSize: b = 400,
    fontWeight: y = 1,
    fontStyle: v = "normal",
    letterSpacing: _ = 0,
    lineHeight: w = "normal",
    maxWidth: S = 1 / 0,
    direction: A,
    textAlign: C = "left",
    textIndent: E = 0,
    whiteSpace: F = "normal",
    overflowWrap: T = "normal",
    anchorX: L = 0,
    anchorY: U = 0,
    metricsOnly: O = !1,
    unicodeFontsURL: N,
    preResolvedFonts: J = null,
    includeCaretPositions: Q = !1,
    chunkedBoundsSize: j = 8192,
    colorRanges: z = null
  }, M) {
    const P = f(), I = { fontLoad: 0, typesetting: 0 };
    m.indexOf("\r") > -1 && (console.info("Typesetter: got text with \\r chars; normalizing to \\n"), m = m.replace(/\r\n/g, `
`).replace(/\r/g, `
`)), b = +b, _ = +_, S = +S, w = w || "normal", E = +E, r({
      text: m,
      lang: p,
      style: v,
      weight: y,
      fonts: typeof g == "string" ? [{ src: g }] : g,
      unicodeFontsURL: N,
      preResolvedFonts: J
    }, (B) => {
      I.fontLoad = f() - P;
      const k = isFinite(S);
      let X = null, R = null, D = null, G = null, Z = null, K = null, H = null, ee = null, te = 0, $ = 0, re = F !== "nowrap";
      const fe = /* @__PURE__ */ new Map(), q = f();
      let se = E, oe = 0, V = new d();
      const me = [V];
      B.forEach((ae) => {
        const { fontObj: ce } = ae, { ascender: he, descender: ve, unitsPerEm: Ce, lineGap: Fe, capHeight: xe, xHeight: be } = ce;
        let de = fe.get(ce);
        if (!de) {
          const pe = b / Ce, Te = w === "normal" ? (he - ve + Fe) * pe : w * b, kt = (Te - (he - ve) * pe) / 2, Ae = Math.min(Te, (he - ve) * pe), _e = (he + ve) / 2 * pe + Ae / 2;
          de = {
            index: fe.size,
            src: ce.src,
            fontObj: ce,
            fontSizeMult: pe,
            unitsPerEm: Ce,
            ascender: he * pe,
            descender: ve * pe,
            capHeight: xe * pe,
            xHeight: be * pe,
            lineHeight: Te,
            baseline: -kt - he * pe,
            // baseline offset from top of line height
            // cap: -halfLeading - capHeight * fontSizeMult, // cap from top of line height
            // ex: -halfLeading - xHeight * fontSizeMult, // ex from top of line height
            caretTop: _e,
            caretBottom: _e - Ae
          }, fe.set(ce, de);
        }
        const { fontSizeMult: ke } = de, Ue = m.slice(ae.start, ae.end + 1);
        let et, Me;
        ce.forEachGlyph(Ue, b, _, (pe, Te, kt, Ae) => {
          Te += oe, Ae += ae.start, et = Te, Me = pe;
          const _e = m.charAt(Ae), Ge = pe.advanceWidth * ke, Re = V.count;
          let ye;
          if ("isEmpty" in pe || (pe.isWhitespace = !!_e && new RegExp(n).test(_e), pe.canBreakAfter = !!_e && t.test(_e), pe.isEmpty = pe.xMin === pe.xMax || pe.yMin === pe.yMax || a.test(_e)), !pe.isWhitespace && !pe.isEmpty && $++, re && k && !pe.isWhitespace && Te + Ge + se > S && Re) {
            if (V.glyphAt(Re - 1).glyphObj.canBreakAfter)
              ye = new d(), se = -Te;
            else
              for (let Je = Re; Je--; )
                if (Je === 0 && T === "break-word") {
                  ye = new d(), se = -Te;
                  break;
                } else if (V.glyphAt(Je).glyphObj.canBreakAfter) {
                  ye = V.splitAt(Je + 1);
                  const qe = ye.glyphAt(0).x;
                  se -= qe;
                  for (let je = ye.count; je--; )
                    ye.glyphAt(je).x -= qe;
                  break;
                }
            ye && (V.isSoftWrapped = !0, V = ye, me.push(V), te = S);
          }
          let Pe = V.glyphAt(V.count);
          Pe.glyphObj = pe, Pe.x = Te + se, Pe.y = kt, Pe.width = Ge, Pe.charIndex = Ae, Pe.fontData = de, _e === `
` && (V = new d(), me.push(V), se = -(Te + Ge + _ * b) + E);
        }), oe = et + Me.advanceWidth * ke + _ * b;
      });
      let ie = 0;
      me.forEach((ae) => {
        let ce = !0;
        for (let he = ae.count; he--; ) {
          const ve = ae.glyphAt(he);
          ce && !ve.glyphObj.isWhitespace && (ae.width = ve.x + ve.width, ae.width > te && (te = ae.width), ce = !1);
          let { lineHeight: Ce, capHeight: Fe, xHeight: xe, baseline: be } = ve.fontData;
          Ce > ae.lineHeight && (ae.lineHeight = Ce);
          const de = be - ae.baseline;
          de < 0 && (ae.baseline += de, ae.cap += de, ae.ex += de), ae.cap = Math.max(ae.cap, ae.baseline + Fe), ae.ex = Math.max(ae.ex, ae.baseline + xe);
        }
        ae.baseline -= ie, ae.cap -= ie, ae.ex -= ie, ie += ae.lineHeight;
      });
      let le = 0, ne = 0;
      if (L && (typeof L == "number" ? le = -L : typeof L == "string" && (le = -te * (L === "left" ? 0 : L === "center" ? 0.5 : L === "right" ? 1 : l(L)))), U && (typeof U == "number" ? ne = -U : typeof U == "string" && (ne = U === "top" ? 0 : U === "top-baseline" ? -me[0].baseline : U === "top-cap" ? -me[0].cap : U === "top-ex" ? -me[0].ex : U === "middle" ? ie / 2 : U === "bottom" ? ie : U === "bottom-baseline" ? -me[me.length - 1].baseline : l(U) * ie)), !O) {
        const ae = e.getEmbeddingLevels(m, A);
        X = new Uint16Array($), R = new Uint8Array($), D = new Float32Array($ * 2), G = {}, H = [1 / 0, 1 / 0, -1 / 0, -1 / 0], ee = [], Q && (K = new Float32Array(m.length * 4)), z && (Z = new Uint8Array($ * 3));
        let ce = 0, he = -1, ve = -1, Ce, Fe;
        if (me.forEach((xe, be) => {
          let { count: de, width: ke } = xe;
          if (de > 0) {
            let Ue = 0;
            for (let Ae = de; Ae-- && xe.glyphAt(Ae).glyphObj.isWhitespace; )
              Ue++;
            let et = 0, Me = 0;
            if (C === "center")
              et = (te - ke) / 2;
            else if (C === "right")
              et = te - ke;
            else if (C === "justify" && xe.isSoftWrapped) {
              let Ae = 0;
              for (let _e = de - Ue; _e--; )
                xe.glyphAt(_e).glyphObj.isWhitespace && Ae++;
              Me = (te - ke) / Ae;
            }
            if (Me || et) {
              let Ae = 0;
              for (let _e = 0; _e < de; _e++) {
                let Ge = xe.glyphAt(_e);
                const Re = Ge.glyphObj;
                Ge.x += et + Ae, Me !== 0 && Re.isWhitespace && _e < de - Ue && (Ae += Me, Ge.width += Me);
              }
            }
            const pe = e.getReorderSegments(
              m,
              ae,
              xe.glyphAt(0).charIndex,
              xe.glyphAt(xe.count - 1).charIndex
            );
            for (let Ae = 0; Ae < pe.length; Ae++) {
              const [_e, Ge] = pe[Ae];
              let Re = 1 / 0, ye = -1 / 0;
              for (let Pe = 0; Pe < de; Pe++)
                if (xe.glyphAt(Pe).charIndex >= _e) {
                  let Je = Pe, qe = Pe;
                  for (; qe < de; qe++) {
                    let je = xe.glyphAt(qe);
                    if (je.charIndex > Ge)
                      break;
                    qe < de - Ue && (Re = Math.min(Re, je.x), ye = Math.max(ye, je.x + je.width));
                  }
                  for (let je = Je; je < qe; je++) {
                    const vt = xe.glyphAt(je);
                    vt.x = ye - (vt.x + vt.width - Re);
                  }
                  break;
                }
            }
            let Te;
            const kt = (Ae) => Te = Ae;
            for (let Ae = 0; Ae < de; Ae++) {
              const _e = xe.glyphAt(Ae);
              Te = _e.glyphObj;
              const Ge = Te.index, Re = ae.levels[_e.charIndex] & 1;
              if (Re) {
                const ye = e.getMirroredCharacter(m[_e.charIndex]);
                ye && _e.fontData.fontObj.forEachGlyph(ye, 0, 0, kt);
              }
              if (Q) {
                const { charIndex: ye, fontData: Pe } = _e, Je = _e.x + le, qe = _e.x + _e.width + le;
                K[ye * 4] = Re ? qe : Je, K[ye * 4 + 1] = Re ? Je : qe, K[ye * 4 + 2] = xe.baseline + Pe.caretBottom + ne, K[ye * 4 + 3] = xe.baseline + Pe.caretTop + ne;
                const je = ye - he;
                je > 1 && u(K, he, je), he = ye;
              }
              if (z) {
                const { charIndex: ye } = _e;
                for (; ye > ve; )
                  ve++, z.hasOwnProperty(ve) && (Fe = z[ve]);
              }
              if (!Te.isWhitespace && !Te.isEmpty) {
                const ye = ce++, { fontSizeMult: Pe, src: Je, index: qe } = _e.fontData, je = G[Je] || (G[Je] = {});
                je[Ge] || (je[Ge] = {
                  path: Te.path,
                  pathBounds: [Te.xMin, Te.yMin, Te.xMax, Te.yMax]
                });
                const vt = _e.x + le, It = _e.y + xe.baseline + ne;
                D[ye * 2] = vt, D[ye * 2 + 1] = It;
                const Lt = vt + Te.xMin * Pe, Bt = It + Te.yMin * Pe, qt = vt + Te.xMax * Pe, Ut = It + Te.yMax * Pe;
                Lt < H[0] && (H[0] = Lt), Bt < H[1] && (H[1] = Bt), qt > H[2] && (H[2] = qt), Ut > H[3] && (H[3] = Ut), ye % j === 0 && (Ce = { start: ye, end: ye, rect: [1 / 0, 1 / 0, -1 / 0, -1 / 0] }, ee.push(Ce)), Ce.end++;
                const Ze = Ce.rect;
                if (Lt < Ze[0] && (Ze[0] = Lt), Bt < Ze[1] && (Ze[1] = Bt), qt > Ze[2] && (Ze[2] = qt), Ut > Ze[3] && (Ze[3] = Ut), X[ye] = Ge, R[ye] = qe, z) {
                  const Jt = ye * 3;
                  Z[Jt] = Fe >> 16 & 255, Z[Jt + 1] = Fe >> 8 & 255, Z[Jt + 2] = Fe & 255;
                }
              }
            }
          }
        }), K) {
          const xe = m.length - he;
          xe > 1 && u(K, he, xe);
        }
      }
      const we = [];
      fe.forEach(({ index: ae, src: ce, unitsPerEm: he, ascender: ve, descender: Ce, lineHeight: Fe, capHeight: xe, xHeight: be }) => {
        we[ae] = { src: ce, unitsPerEm: he, ascender: ve, descender: Ce, lineHeight: Fe, capHeight: xe, xHeight: be };
      }), I.typesetting = f() - q, M({
        glyphIds: X,
        //id for each glyph, specific to that glyph's font
        glyphFontIndices: R,
        //index into fontData for each glyph
        glyphPositions: D,
        //x,y of each glyph's origin in layout
        glyphData: G,
        //dict holding data about each glyph appearing in the text
        fontData: we,
        //data about each font used in the text
        caretPositions: K,
        //startX,endX,bottomY caret positions for each char
        // caretHeight, //height of cursor from bottom to top - todo per glyph?
        glyphColors: Z,
        //color for each glyph, if color ranges supplied
        chunkedBounds: ee,
        //total rects per (n=chunkedBoundsSize) consecutive glyphs
        fontSize: b,
        //calculated em height
        topBaseline: ne + me[0].baseline,
        //y coordinate of the top line's baseline
        blockBounds: [
          //bounds for the whole block of text, including vertical padding for lineHeight
          le,
          ne - ie,
          le + te,
          ne
        ],
        visibleBounds: H,
        //total bounds of visible text paths, may be larger or smaller than blockBounds
        timings: I
      });
    });
  }
  function o(m, g) {
    s({ ...m, metricsOnly: !0 }, (p) => {
      const [x, b, y, v] = p.blockBounds;
      g({
        width: y - x,
        height: v - b
      });
    });
  }
  function l(m) {
    let g = m.match(/^([\d.]+)%$/), p = g ? parseFloat(g[1]) : NaN;
    return isNaN(p) ? 0 : p / 100;
  }
  function u(m, g, p) {
    const x = m[g * 4], b = m[g * 4 + 1], y = m[g * 4 + 2], v = m[g * 4 + 3], _ = (b - x) / p;
    for (let w = 0; w < p; w++) {
      const S = (g + w) * 4;
      m[S] = x + _ * w, m[S + 1] = x + _ * (w + 1), m[S + 2] = y, m[S + 3] = v;
    }
  }
  function f() {
    return (self.performance || Date).now();
  }
  function d() {
    this.data = [];
  }
  const h = ["glyphObj", "x", "y", "width", "charIndex", "fontData"];
  return d.prototype = {
    width: 0,
    lineHeight: 0,
    baseline: 0,
    cap: 0,
    ex: 0,
    isSoftWrapped: !1,
    get count() {
      return Math.ceil(this.data.length / h.length);
    },
    glyphAt(m) {
      let g = d.flyweight;
      return g.data = this.data, g.index = m, g;
    },
    splitAt(m) {
      let g = new d();
      return g.data = this.data.splice(m * h.length), g;
    }
  }, d.flyweight = h.reduce((m, g, p, x) => (Object.defineProperty(m, g, {
    get() {
      return this.data[this.index * h.length + p];
    },
    set(b) {
      this.data[this.index * h.length + p] = b;
    }
  }), m), { data: null, index: 0 }), {
    typeset: s,
    measure: o
  };
}
const ln = () => (self.performance || Date).now(), Vr = /* @__PURE__ */ sa();
let cs;
function Au(c, e, i, a, n, t, r, s, o, l, u = !0) {
  return u ? Cu(c, e, i, a, n, t, r, s, o, l).then(
    null,
    (f) => (cs || (console.warn("WebGL SDF generation failed, falling back to JS", f), cs = !0), fs(c, e, i, a, n, t, r, s, o, l))
  ) : fs(c, e, i, a, n, t, r, s, o, l);
}
const Gr = [], Eu = 5;
let Xi = 0;
function la() {
  const c = ln();
  for (; Gr.length && ln() - c < Eu; )
    Gr.shift()();
  Xi = Gr.length ? setTimeout(la, 0) : 0;
}
const Cu = (...c) => new Promise((e, i) => {
  Gr.push(() => {
    const a = ln();
    try {
      Vr.webgl.generateIntoCanvas(...c), e({ timing: ln() - a });
    } catch (n) {
      i(n);
    }
  }), Xi || (Xi = setTimeout(la, 0));
}), Mu = 4, Lu = 2e3, us = {};
let Uu = 0;
function fs(c, e, i, a, n, t, r, s, o, l) {
  const u = "TroikaTextSDFGenerator_JS_" + Uu++ % Mu;
  let f = us[u];
  return f || (f = us[u] = {
    workerModule: Mn({
      name: u,
      workerId: u,
      dependencies: [
        sa,
        ln
      ],
      init(d, h) {
        const m = d().javascript.generate;
        return function(...g) {
          const p = h();
          return {
            textureData: m(...g),
            timing: h() - p
          };
        };
      },
      getTransferables(d) {
        return [d.textureData.buffer];
      }
    }),
    requests: 0,
    idleTimer: null
  }), f.requests++, clearTimeout(f.idleTimer), f.workerModule(c, e, i, a, n, t).then(({ textureData: d, timing: h }) => {
    const m = ln(), g = new Uint8Array(d.length * 4);
    for (let p = 0; p < d.length; p++)
      g[p * 4 + l] = d[p];
    return Vr.webglUtils.renderImageData(r, g, s, o, c, e, 1 << 3 - l), h += ln() - m, --f.requests === 0 && (f.idleTimer = setTimeout(() => {
      au(u);
    }, Lu)), { timing: h };
  });
}
function Ru(c) {
  c._warm || (Vr.webgl.isSupported(c), c._warm = !0);
}
const Pu = Vr.webglUtils.resizeWebGLCanvasWithoutClearing, qn = {
  unicodeFontsURL: null,
  sdfGlyphSize: 64,
  sdfMargin: 1 / 16,
  sdfExponent: 9,
  textureWidth: 2048
}, Fu = /* @__PURE__ */ new mt();
function pn() {
  return (self.performance || Date).now();
}
const ds = /* @__PURE__ */ Object.create(null);
function ca(c, e) {
  c = Iu({}, c);
  const i = pn(), a = [];
  if (c.font && a.push({ label: "user", src: Bu(c.font) }), c.font = a, c.text = "" + c.text, c.sdfGlyphSize = c.sdfGlyphSize || qn.sdfGlyphSize, c.unicodeFontsURL = c.unicodeFontsURL || qn.unicodeFontsURL, c.colorRanges != null) {
    let d = {};
    for (let h in c.colorRanges)
      if (c.colorRanges.hasOwnProperty(h)) {
        let m = c.colorRanges[h];
        typeof m != "number" && (m = Fu.set(m).getHex()), d[h] = m;
      }
    c.colorRanges = d;
  }
  Object.freeze(c);
  const { textureWidth: n, sdfExponent: t } = qn, { sdfGlyphSize: r } = c, s = n / r * 4;
  let o = ds[r];
  if (!o) {
    const d = document.createElement("canvas");
    d.width = n, d.height = r * 256 / s, o = ds[r] = {
      glyphCount: 0,
      sdfGlyphSize: r,
      sdfCanvas: d,
      sdfTexture: new Oi(
        d,
        void 0,
        void 0,
        void 0,
        An,
        An
      ),
      contextLost: !1,
      glyphsByFont: /* @__PURE__ */ new Map()
    }, o.sdfTexture.generateMipmaps = !1, Du(o);
  }
  const { sdfTexture: l, sdfCanvas: u } = o;
  da(c).then((d) => {
    const { glyphIds: h, glyphFontIndices: m, fontData: g, glyphPositions: p, fontSize: x, timings: b } = d, y = [], v = new Float32Array(h.length * 4);
    let _ = 0, w = 0;
    const S = pn(), A = g.map((L) => {
      let U = o.glyphsByFont.get(L.src);
      return U || o.glyphsByFont.set(L.src, U = /* @__PURE__ */ new Map()), U;
    });
    h.forEach((L, U) => {
      const O = m[U], { src: N, unitsPerEm: J } = g[O];
      let Q = A[O].get(L);
      if (!Q) {
        const { path: I, pathBounds: B } = d.glyphData[N][L], k = Math.max(B[2] - B[0], B[3] - B[1]) / r * (qn.sdfMargin * r + 0.5), X = o.glyphCount++, R = [
          B[0] - k,
          B[1] - k,
          B[2] + k,
          B[3] + k
        ];
        A[O].set(L, Q = { path: I, atlasIndex: X, sdfViewBox: R }), y.push(Q);
      }
      const { sdfViewBox: j } = Q, z = p[w++], M = p[w++], P = x / J;
      v[_++] = z + j[0] * P, v[_++] = M + j[1] * P, v[_++] = z + j[2] * P, v[_++] = M + j[3] * P, h[U] = Q.atlasIndex;
    }), b.quads = (b.quads || 0) + (pn() - S);
    const C = pn();
    b.sdf = {};
    const E = u.height, F = Math.ceil(o.glyphCount / s), T = Math.pow(2, Math.ceil(Math.log2(F * r)));
    T > E && (console.info(`Increasing SDF texture size ${E}->${T}`), Pu(u, n, T), l.dispose()), Promise.all(y.map(
      (L) => ua(L, o, c.gpuAccelerateSDF).then(({ timing: U }) => {
        b.sdf[L.atlasIndex] = U;
      })
    )).then(() => {
      y.length && !o.contextLost && (fa(o), l.needsUpdate = !0), b.sdfTotal = pn() - C, b.total = pn() - i, e(Object.freeze({
        parameters: c,
        sdfTexture: l,
        sdfGlyphSize: r,
        sdfExponent: t,
        glyphBounds: v,
        glyphAtlasIndices: h,
        glyphColors: d.glyphColors,
        caretPositions: d.caretPositions,
        chunkedBounds: d.chunkedBounds,
        ascender: d.ascender,
        descender: d.descender,
        lineHeight: d.lineHeight,
        capHeight: d.capHeight,
        xHeight: d.xHeight,
        topBaseline: d.topBaseline,
        blockBounds: d.blockBounds,
        visibleBounds: d.visibleBounds,
        timings: d.timings
      }));
    });
  }), Promise.resolve().then(() => {
    o.contextLost || Ru(u);
  });
}
function ua({ path: c, atlasIndex: e, sdfViewBox: i }, { sdfGlyphSize: a, sdfCanvas: n, contextLost: t }, r) {
  if (t)
    return Promise.resolve({ timing: -1 });
  const { textureWidth: s, sdfExponent: o } = qn, l = Math.max(i[2] - i[0], i[3] - i[1]), u = Math.floor(e / 4), f = u % (s / a) * a, d = Math.floor(u / (s / a)) * a, h = e % 4;
  return Au(a, a, c, i, l, o, n, f, d, h, r);
}
function Du(c) {
  const e = c.sdfCanvas;
  e.addEventListener("webglcontextlost", (i) => {
    console.log("Context Lost", i), i.preventDefault(), c.contextLost = !0;
  }), e.addEventListener("webglcontextrestored", (i) => {
    console.log("Context Restored", i), c.contextLost = !1;
    const a = [];
    c.glyphsByFont.forEach((n) => {
      n.forEach((t) => {
        a.push(ua(t, c, !0));
      });
    }), Promise.all(a).then(() => {
      fa(c), c.sdfTexture.needsUpdate = !0;
    });
  });
}
function ku({ font: c, characters: e, sdfGlyphSize: i }, a) {
  let n = Array.isArray(e) ? e.join(`
`) : "" + e;
  ca({ font: c, sdfGlyphSize: i, text: n }, a);
}
function Iu(c, e) {
  for (let i in e)
    e.hasOwnProperty(i) && (c[i] = e[i]);
  return c;
}
let _r;
function Bu(c) {
  return _r || (_r = typeof document > "u" ? {} : document.createElement("a")), _r.href = c, _r.href;
}
function fa(c) {
  if (typeof createImageBitmap != "function") {
    console.info("Safari<15: applying SDF canvas workaround");
    const { sdfCanvas: e, sdfTexture: i } = c, { width: a, height: n } = e, t = c.sdfCanvas.getContext("webgl");
    let r = i.image.data;
    (!r || r.length !== a * n * 4) && (r = new Uint8Array(a * n * 4), i.image = { width: a, height: n, data: r }, i.flipY = !1, i.isDataTexture = !0), t.readPixels(0, 0, a, n, t.RGBA, t.UNSIGNED_BYTE, r);
  }
}
const Ou = /* @__PURE__ */ Mn({
  name: "Typesetter",
  dependencies: [
    Tu,
    wu,
    cu
  ],
  init(c, e, i) {
    return c(e, i());
  }
}), da = /* @__PURE__ */ Mn({
  name: "Typesetter",
  dependencies: [
    Ou
  ],
  init(c) {
    return function(e) {
      return new Promise((i) => {
        c.typeset(e, i);
      });
    };
  },
  getTransferables(c) {
    const e = [];
    for (let i in c)
      c[i] && c[i].buffer && e.push(c[i].buffer);
    return e;
  }
});
da.onMainThread;
const hs = {};
function Nu(c) {
  let e = hs[c];
  return e || (e = hs[c] = new so(1, 1, c, c).translate(0.5, 0.5, 0)), e;
}
const Gu = "aTroikaGlyphBounds", ps = "aTroikaGlyphIndex", zu = "aTroikaGlyphColor";
class ju extends Hs {
  constructor() {
    super(), this.detail = 1, this.curveRadius = 0, this.groups = [
      { start: 0, count: 1 / 0, materialIndex: 0 },
      { start: 0, count: 1 / 0, materialIndex: 1 }
    ], this.boundingSphere = new Yt(), this.boundingBox = new Ne();
  }
  computeBoundingSphere() {
  }
  computeBoundingBox() {
  }
  set detail(e) {
    if (e !== this._detail) {
      this._detail = e, (typeof e != "number" || e < 1) && (e = 1);
      let i = Nu(e);
      ["position", "normal", "uv"].forEach((a) => {
        this.attributes[a] = i.attributes[a].clone();
      }), this.setIndex(i.getIndex().clone());
    }
  }
  get detail() {
    return this._detail;
  }
  set curveRadius(e) {
    e !== this._curveRadius && (this._curveRadius = e, this._updateBounds());
  }
  get curveRadius() {
    return this._curveRadius;
  }
  /**
   * Update the geometry for a new set of glyphs.
   * @param {Float32Array} glyphBounds - An array holding the planar bounds for all glyphs
   *        to be rendered, 4 entries for each glyph: x1,x2,y1,y1
   * @param {Float32Array} glyphAtlasIndices - An array holding the index of each glyph within
   *        the SDF atlas texture.
   * @param {Array} blockBounds - An array holding the [minX, minY, maxX, maxY] across all glyphs
   * @param {Array} [chunkedBounds] - An array of objects describing bounds for each chunk of N
   *        consecutive glyphs: `{start:N, end:N, rect:[minX, minY, maxX, maxY]}`. This can be
   *        used with `applyClipRect` to choose an optimized `instanceCount`.
   * @param {Uint8Array} [glyphColors] - An array holding r,g,b values for each glyph.
   */
  updateGlyphs(e, i, a, n, t) {
    this.updateAttributeData(Gu, e, 4), this.updateAttributeData(ps, i, 1), this.updateAttributeData(zu, t, 3), this._blockBounds = a, this._chunkedBounds = n, this.instanceCount = i.length, this._updateBounds();
  }
  _updateBounds() {
    const e = this._blockBounds;
    if (e) {
      const { curveRadius: i, boundingBox: a } = this;
      if (i) {
        const { PI: n, floor: t, min: r, max: s, sin: o, cos: l } = Math, u = n / 2, f = n * 2, d = Math.abs(i), h = e[0] / d, m = e[2] / d, g = t((h + u) / f) !== t((m + u) / f) ? -d : r(o(h) * d, o(m) * d), p = t((h - u) / f) !== t((m - u) / f) ? d : s(o(h) * d, o(m) * d), x = t((h + n) / f) !== t((m + n) / f) ? d * 2 : s(d - l(h) * d, d - l(m) * d);
        a.min.set(g, e[1], i < 0 ? -x : 0), a.max.set(p, e[3], i < 0 ? 0 : x);
      } else
        a.min.set(e[0], e[1], 0), a.max.set(e[2], e[3], 0);
      a.getBoundingSphere(this.boundingSphere);
    }
  }
  /**
   * Given a clipping rect, and the chunkedBounds from the last updateGlyphs call, choose the lowest
   * `instanceCount` that will show all glyphs within the clipped view. This is an optimization
   * for long blocks of text that are clipped, to skip vertex shader evaluation for glyphs that would
   * be clipped anyway.
   *
   * Note that since `drawElementsInstanced[ANGLE]` only accepts an instance count and not a starting
   * offset, this optimization becomes less effective as the clipRect moves closer to the end of the
   * text block. We could fix that by switching from instancing to a full geometry with a drawRange,
   * but at the expense of much larger attribute buffers (see classdoc above.)
   *
   * @param {Vector4} clipRect
   */
  applyClipRect(e) {
    let i = this.getAttribute(ps).count, a = this._chunkedBounds;
    if (a)
      for (let n = a.length; n--; ) {
        i = a[n].end;
        let t = a[n].rect;
        if (t[1] < e.w && t[3] > e.y && t[0] < e.z && t[2] > e.x)
          break;
      }
    this.instanceCount = i;
  }
  /**
   * Utility for updating instance attributes with automatic resizing
   */
  updateAttributeData(e, i, a) {
    const n = this.getAttribute(e);
    i ? n && n.array.length === i.length ? (n.array.set(i), n.needsUpdate = !0) : (this.setAttribute(e, new wl(i, a)), delete this._maxInstanceCount, this.dispose()) : n && this.deleteAttribute(e);
  }
}
const Hu = `
uniform vec2 uTroikaSDFTextureSize;
uniform float uTroikaSDFGlyphSize;
uniform vec4 uTroikaTotalBounds;
uniform vec4 uTroikaClipRect;
uniform mat3 uTroikaOrient;
uniform bool uTroikaUseGlyphColors;
uniform float uTroikaEdgeOffset;
uniform float uTroikaBlurRadius;
uniform vec2 uTroikaPositionOffset;
uniform float uTroikaCurveRadius;
attribute vec4 aTroikaGlyphBounds;
attribute float aTroikaGlyphIndex;
attribute vec3 aTroikaGlyphColor;
varying vec2 vTroikaGlyphUV;
varying vec4 vTroikaTextureUVBounds;
varying float vTroikaTextureChannel;
varying vec3 vTroikaGlyphColor;
varying vec2 vTroikaGlyphDimensions;
`, Vu = `
vec4 bounds = aTroikaGlyphBounds;
bounds.xz += uTroikaPositionOffset.x;
bounds.yw -= uTroikaPositionOffset.y;

vec4 outlineBounds = vec4(
  bounds.xy - uTroikaEdgeOffset - uTroikaBlurRadius,
  bounds.zw + uTroikaEdgeOffset + uTroikaBlurRadius
);
vec4 clippedBounds = vec4(
  clamp(outlineBounds.xy, uTroikaClipRect.xy, uTroikaClipRect.zw),
  clamp(outlineBounds.zw, uTroikaClipRect.xy, uTroikaClipRect.zw)
);

vec2 clippedXY = (mix(clippedBounds.xy, clippedBounds.zw, position.xy) - bounds.xy) / (bounds.zw - bounds.xy);

position.xy = mix(bounds.xy, bounds.zw, clippedXY);

uv = (position.xy - uTroikaTotalBounds.xy) / (uTroikaTotalBounds.zw - uTroikaTotalBounds.xy);

float rad = uTroikaCurveRadius;
if (rad != 0.0) {
  float angle = position.x / rad;
  position.xz = vec2(sin(angle) * rad, rad - cos(angle) * rad);
  normal.xz = vec2(sin(angle), cos(angle));
}
  
position = uTroikaOrient * position;
normal = uTroikaOrient * normal;

vTroikaGlyphUV = clippedXY.xy;
vTroikaGlyphDimensions = vec2(bounds[2] - bounds[0], bounds[3] - bounds[1]);


float txCols = uTroikaSDFTextureSize.x / uTroikaSDFGlyphSize;
vec2 txUvPerSquare = uTroikaSDFGlyphSize / uTroikaSDFTextureSize;
vec2 txStartUV = txUvPerSquare * vec2(
  mod(floor(aTroikaGlyphIndex / 4.0), txCols),
  floor(floor(aTroikaGlyphIndex / 4.0) / txCols)
);
vTroikaTextureUVBounds = vec4(txStartUV, vec2(txStartUV) + txUvPerSquare);
vTroikaTextureChannel = mod(aTroikaGlyphIndex, 4.0);
`, Wu = `
uniform sampler2D uTroikaSDFTexture;
uniform vec2 uTroikaSDFTextureSize;
uniform float uTroikaSDFGlyphSize;
uniform float uTroikaSDFExponent;
uniform float uTroikaEdgeOffset;
uniform float uTroikaFillOpacity;
uniform float uTroikaBlurRadius;
uniform vec3 uTroikaStrokeColor;
uniform float uTroikaStrokeWidth;
uniform float uTroikaStrokeOpacity;
uniform bool uTroikaSDFDebug;
varying vec2 vTroikaGlyphUV;
varying vec4 vTroikaTextureUVBounds;
varying float vTroikaTextureChannel;
varying vec2 vTroikaGlyphDimensions;

float troikaSdfValueToSignedDistance(float alpha) {
  // Inverse of exponential encoding in webgl-sdf-generator
  
  float maxDimension = max(vTroikaGlyphDimensions.x, vTroikaGlyphDimensions.y);
  float absDist = (1.0 - pow(2.0 * (alpha > 0.5 ? 1.0 - alpha : alpha), 1.0 / uTroikaSDFExponent)) * maxDimension;
  float signedDist = absDist * (alpha > 0.5 ? -1.0 : 1.0);
  return signedDist;
}

float troikaGlyphUvToSdfValue(vec2 glyphUV) {
  vec2 textureUV = mix(vTroikaTextureUVBounds.xy, vTroikaTextureUVBounds.zw, glyphUV);
  vec4 rgba = texture2D(uTroikaSDFTexture, textureUV);
  float ch = floor(vTroikaTextureChannel + 0.5); //NOTE: can't use round() in WebGL1
  return ch == 0.0 ? rgba.r : ch == 1.0 ? rgba.g : ch == 2.0 ? rgba.b : rgba.a;
}

float troikaGlyphUvToDistance(vec2 uv) {
  return troikaSdfValueToSignedDistance(troikaGlyphUvToSdfValue(uv));
}

float troikaGetAADist() {
  
  #if defined(GL_OES_standard_derivatives) || __VERSION__ >= 300
  return length(fwidth(vTroikaGlyphUV * vTroikaGlyphDimensions)) * 0.5;
  #else
  return vTroikaGlyphDimensions.x / 64.0;
  #endif
}

float troikaGetFragDistValue() {
  vec2 clampedGlyphUV = clamp(vTroikaGlyphUV, 0.5 / uTroikaSDFGlyphSize, 1.0 - 0.5 / uTroikaSDFGlyphSize);
  float distance = troikaGlyphUvToDistance(clampedGlyphUV);
 
  // Extrapolate distance when outside bounds:
  distance += clampedGlyphUV == vTroikaGlyphUV ? 0.0 : 
    length((vTroikaGlyphUV - clampedGlyphUV) * vTroikaGlyphDimensions);

  

  return distance;
}

float troikaGetEdgeAlpha(float distance, float distanceOffset, float aaDist) {
  #if defined(IS_DEPTH_MATERIAL) || defined(IS_DISTANCE_MATERIAL)
  float alpha = step(-distanceOffset, -distance);
  #else

  float alpha = smoothstep(
    distanceOffset + aaDist,
    distanceOffset - aaDist,
    distance
  );
  #endif

  return alpha;
}
`, Xu = `
float aaDist = troikaGetAADist();
float fragDistance = troikaGetFragDistValue();
float edgeAlpha = uTroikaSDFDebug ?
  troikaGlyphUvToSdfValue(vTroikaGlyphUV) :
  troikaGetEdgeAlpha(fragDistance, uTroikaEdgeOffset, max(aaDist, uTroikaBlurRadius));

#if !defined(IS_DEPTH_MATERIAL) && !defined(IS_DISTANCE_MATERIAL)
vec4 fillRGBA = gl_FragColor;
fillRGBA.a *= uTroikaFillOpacity;
vec4 strokeRGBA = uTroikaStrokeWidth == 0.0 ? fillRGBA : vec4(uTroikaStrokeColor, uTroikaStrokeOpacity);
if (fillRGBA.a == 0.0) fillRGBA.rgb = strokeRGBA.rgb;
gl_FragColor = mix(fillRGBA, strokeRGBA, smoothstep(
  -uTroikaStrokeWidth - aaDist,
  -uTroikaStrokeWidth + aaDist,
  fragDistance
));
gl_FragColor.a *= edgeAlpha;
#endif

if (edgeAlpha == 0.0) {
  discard;
}
`;
function Ku(c) {
  const e = Wi(c, {
    chained: !0,
    extensions: {
      derivatives: !0
    },
    uniforms: {
      uTroikaSDFTexture: { value: null },
      uTroikaSDFTextureSize: { value: new Ee() },
      uTroikaSDFGlyphSize: { value: 0 },
      uTroikaSDFExponent: { value: 0 },
      uTroikaTotalBounds: { value: new Xt(0, 0, 0, 0) },
      uTroikaClipRect: { value: new Xt(0, 0, 0, 0) },
      uTroikaEdgeOffset: { value: 0 },
      uTroikaFillOpacity: { value: 1 },
      uTroikaPositionOffset: { value: new Ee() },
      uTroikaCurveRadius: { value: 0 },
      uTroikaBlurRadius: { value: 0 },
      uTroikaStrokeWidth: { value: 0 },
      uTroikaStrokeColor: { value: new mt() },
      uTroikaStrokeOpacity: { value: 1 },
      uTroikaOrient: { value: new Vs() },
      uTroikaUseGlyphColors: { value: !0 },
      uTroikaSDFDebug: { value: !1 }
    },
    vertexDefs: Hu,
    vertexTransform: Vu,
    fragmentDefs: Wu,
    fragmentColorTransform: Xu,
    customRewriter({ vertexShader: i, fragmentShader: a }) {
      let n = /\buniform\s+vec3\s+diffuse\b/;
      return n.test(a) && (a = a.replace(n, "varying vec3 vTroikaGlyphColor").replace(/\bdiffuse\b/g, "vTroikaGlyphColor"), n.test(i) || (i = i.replace(
        aa,
        `uniform vec3 diffuse;
$&
vTroikaGlyphColor = uTroikaUseGlyphColors ? aTroikaGlyphColor / 255.0 : diffuse;
`
      ))), { vertexShader: i, fragmentShader: a };
    }
  });
  return e.transparent = !0, e.forceSinglePass = !0, Object.defineProperties(e, {
    isTroikaTextMaterial: { value: !0 },
    // WebGLShadowMap reverses the side of the shadow material by default, which fails
    // for planes, so here we force the `shadowSide` to always match the main side.
    shadowSide: {
      get() {
        return this.side;
      },
      set() {
      }
    }
  }), e;
}
const uo = /* @__PURE__ */ new Vt({
  color: 16777215,
  side: oo,
  transparent: !0
}), ms = 8421504, gs = /* @__PURE__ */ new He(), Sr = /* @__PURE__ */ new W(), _i = /* @__PURE__ */ new W(), zn = [], Yu = /* @__PURE__ */ new W(), Si = "+x+y";
function vs(c) {
  return Array.isArray(c) ? c[0] : c;
}
let ha = () => {
  const c = new gt(
    new so(1, 1),
    uo
  );
  return ha = () => c, c;
}, pa = () => {
  const c = new gt(
    new so(1, 1, 32, 1),
    uo
  );
  return pa = () => c, c;
};
const qu = { type: "syncstart" }, Ju = { type: "synccomplete" }, ma = [
  "font",
  "fontSize",
  "fontStyle",
  "fontWeight",
  "lang",
  "letterSpacing",
  "lineHeight",
  "maxWidth",
  "overflowWrap",
  "text",
  "direction",
  "textAlign",
  "textIndent",
  "whiteSpace",
  "anchorX",
  "anchorY",
  "colorRanges",
  "sdfGlyphSize"
], Zu = ma.concat(
  "material",
  "color",
  "depthOffset",
  "clipRect",
  "curveRadius",
  "orientation",
  "glyphGeometryDetail"
);
let ga = class extends gt {
  constructor() {
    const e = new ju();
    super(e, null), this.text = "", this.anchorX = 0, this.anchorY = 0, this.curveRadius = 0, this.direction = "auto", this.font = null, this.unicodeFontsURL = null, this.fontSize = 0.1, this.fontWeight = "normal", this.fontStyle = "normal", this.lang = null, this.letterSpacing = 0, this.lineHeight = "normal", this.maxWidth = 1 / 0, this.overflowWrap = "normal", this.textAlign = "left", this.textIndent = 0, this.whiteSpace = "normal", this.material = null, this.color = null, this.colorRanges = null, this.outlineWidth = 0, this.outlineColor = 0, this.outlineOpacity = 1, this.outlineBlur = 0, this.outlineOffsetX = 0, this.outlineOffsetY = 0, this.strokeWidth = 0, this.strokeColor = ms, this.strokeOpacity = 1, this.fillOpacity = 1, this.depthOffset = 0, this.clipRect = null, this.orientation = Si, this.glyphGeometryDetail = 1, this.sdfGlyphSize = null, this.gpuAccelerateSDF = !0, this.debugSDF = !1;
  }
  /**
   * Updates the text rendering according to the current text-related configuration properties.
   * This is an async process, so you can pass in a callback function to be executed when it
   * finishes.
   * @param {function} [callback]
   */
  sync(e) {
    this._needsSync && (this._needsSync = !1, this._isSyncing ? (this._queuedSyncs || (this._queuedSyncs = [])).push(e) : (this._isSyncing = !0, this.dispatchEvent(qu), ca({
      text: this.text,
      font: this.font,
      lang: this.lang,
      fontSize: this.fontSize || 0.1,
      fontWeight: this.fontWeight || "normal",
      fontStyle: this.fontStyle || "normal",
      letterSpacing: this.letterSpacing || 0,
      lineHeight: this.lineHeight || "normal",
      maxWidth: this.maxWidth,
      direction: this.direction || "auto",
      textAlign: this.textAlign,
      textIndent: this.textIndent,
      whiteSpace: this.whiteSpace,
      overflowWrap: this.overflowWrap,
      anchorX: this.anchorX,
      anchorY: this.anchorY,
      colorRanges: this.colorRanges,
      includeCaretPositions: !0,
      //TODO parameterize
      sdfGlyphSize: this.sdfGlyphSize,
      gpuAccelerateSDF: this.gpuAccelerateSDF,
      unicodeFontsURL: this.unicodeFontsURL
    }, (i) => {
      this._isSyncing = !1, this._textRenderInfo = i, this.geometry.updateGlyphs(
        i.glyphBounds,
        i.glyphAtlasIndices,
        i.blockBounds,
        i.chunkedBounds,
        i.glyphColors
      );
      const a = this._queuedSyncs;
      a && (this._queuedSyncs = null, this._needsSync = !0, this.sync(() => {
        a.forEach((n) => n && n());
      })), this.dispatchEvent(Ju), e && e();
    })));
  }
  /**
   * Initiate a sync if needed - note it won't complete until next frame at the
   * earliest so if possible it's a good idea to call sync() manually as soon as
   * all the properties have been set.
   * @override
   */
  onBeforeRender(e, i, a, n, t, r) {
    this.sync(), t.isTroikaTextMaterial && this._prepareForRender(t);
  }
  /**
   * Shortcut to dispose the geometry specific to this instance.
   * Note: we don't also dispose the derived material here because if anything else is
   * sharing the same base material it will result in a pause next frame as the program
   * is recompiled. Instead users can dispose the base material manually, like normal,
   * and we'll also dispose the derived material at that time.
   */
  dispose() {
    this.geometry.dispose();
  }
  /**
   * @property {TroikaTextRenderInfo|null} textRenderInfo
   * @readonly
   * The current processed rendering data for this TextMesh, returned by the TextBuilder after
   * a `sync()` call. This will be `null` initially, and may be stale for a short period until
   * the asynchrous `sync()` process completes.
   */
  get textRenderInfo() {
    return this._textRenderInfo || null;
  }
  /**
   * Create the text derived material from the base material. Can be overridden to use a custom
   * derived material.
   */
  createDerivedMaterial(e) {
    return Ku(e);
  }
  // Handler for automatically wrapping the base material with our upgrades. We do the wrapping
  // lazily on _read_ rather than write to avoid unnecessary wrapping on transient values.
  get material() {
    let e = this._derivedMaterial;
    const i = this._baseMaterial || this._defaultMaterial || (this._defaultMaterial = uo.clone());
    if ((!e || !e.isDerivedFrom(i)) && (e = this._derivedMaterial = this.createDerivedMaterial(i), i.addEventListener("dispose", function a() {
      i.removeEventListener("dispose", a), e.dispose();
    })), this.hasOutline()) {
      let a = e._outlineMtl;
      return a || (a = e._outlineMtl = Object.create(e, {
        id: { value: e.id + 0.1 }
      }), a.isTextOutlineMaterial = !0, a.depthWrite = !1, a.map = null, e.addEventListener("dispose", function n() {
        e.removeEventListener("dispose", n), a.dispose();
      })), [
        a,
        e
      ];
    } else
      return e;
  }
  set material(e) {
    e && e.isTroikaTextMaterial ? (this._derivedMaterial = e, this._baseMaterial = e.baseMaterial) : this._baseMaterial = e;
  }
  hasOutline() {
    return !!(this.outlineWidth || this.outlineBlur || this.outlineOffsetX || this.outlineOffsetY);
  }
  get glyphGeometryDetail() {
    return this.geometry.detail;
  }
  set glyphGeometryDetail(e) {
    this.geometry.detail = e;
  }
  get curveRadius() {
    return this.geometry.curveRadius;
  }
  set curveRadius(e) {
    this.geometry.curveRadius = e;
  }
  // Create and update material for shadows upon request:
  get customDepthMaterial() {
    return vs(this.material).getDepthMaterial();
  }
  set customDepthMaterial(e) {
  }
  get customDistanceMaterial() {
    return vs(this.material).getDistanceMaterial();
  }
  set customDistanceMaterial(e) {
  }
  _prepareForRender(e) {
    const i = e.isTextOutlineMaterial, a = e.uniforms, n = this.textRenderInfo;
    if (n) {
      const { sdfTexture: s, blockBounds: o } = n;
      a.uTroikaSDFTexture.value = s, a.uTroikaSDFTextureSize.value.set(s.image.width, s.image.height), a.uTroikaSDFGlyphSize.value = n.sdfGlyphSize, a.uTroikaSDFExponent.value = n.sdfExponent, a.uTroikaTotalBounds.value.fromArray(o), a.uTroikaUseGlyphColors.value = !i && !!n.glyphColors;
      let l = 0, u = 0, f = 0, d, h, m, g = 0, p = 0;
      if (i) {
        let { outlineWidth: b, outlineOffsetX: y, outlineOffsetY: v, outlineBlur: _, outlineOpacity: w } = this;
        l = this._parsePercent(b) || 0, u = Math.max(0, this._parsePercent(_) || 0), d = w, g = this._parsePercent(y) || 0, p = this._parsePercent(v) || 0;
      } else
        f = Math.max(0, this._parsePercent(this.strokeWidth) || 0), f && (m = this.strokeColor, a.uTroikaStrokeColor.value.set(m ?? ms), h = this.strokeOpacity, h == null && (h = 1)), d = this.fillOpacity;
      a.uTroikaEdgeOffset.value = l, a.uTroikaPositionOffset.value.set(g, p), a.uTroikaBlurRadius.value = u, a.uTroikaStrokeWidth.value = f, a.uTroikaStrokeOpacity.value = h, a.uTroikaFillOpacity.value = d ?? 1, a.uTroikaCurveRadius.value = this.curveRadius || 0;
      let x = this.clipRect;
      if (x && Array.isArray(x) && x.length === 4)
        a.uTroikaClipRect.value.fromArray(x);
      else {
        const b = (this.fontSize || 0.1) * 100;
        a.uTroikaClipRect.value.set(
          o[0] - b,
          o[1] - b,
          o[2] + b,
          o[3] + b
        );
      }
      this.geometry.applyClipRect(a.uTroikaClipRect.value);
    }
    a.uTroikaSDFDebug.value = !!this.debugSDF, e.polygonOffset = !!this.depthOffset, e.polygonOffsetFactor = e.polygonOffsetUnits = this.depthOffset || 0;
    const t = i ? this.outlineColor || 0 : this.color;
    if (t == null)
      delete e.color;
    else {
      const s = e.hasOwnProperty("color") ? e.color : e.color = new mt();
      (t !== s._input || typeof t == "object") && s.set(s._input = t);
    }
    let r = this.orientation || Si;
    if (r !== e._orientation) {
      let s = a.uTroikaOrient.value;
      r = r.replace(/[^-+xyz]/g, "");
      let o = r !== Si && r.match(/^([-+])([xyz])([-+])([xyz])$/);
      if (o) {
        let [, l, u, f, d] = o;
        Sr.set(0, 0, 0)[u] = l === "-" ? 1 : -1, _i.set(0, 0, 0)[d] = f === "-" ? -1 : 1, gs.lookAt(Yu, Sr.cross(_i), _i), s.setFromMatrix4(gs);
      } else
        s.identity();
      e._orientation = r;
    }
  }
  _parsePercent(e) {
    if (typeof e == "string") {
      let i = e.match(/^(-?[\d.]+)%$/), a = i ? parseFloat(i[1]) : NaN;
      e = (isNaN(a) ? 0 : a / 100) * this.fontSize;
    }
    return e;
  }
  /**
   * Translate a point in local space to an x/y in the text plane.
   */
  localPositionToTextCoords(e, i = new Ee()) {
    i.copy(e);
    const a = this.curveRadius;
    return a && (i.x = Math.atan2(e.x, Math.abs(a) - Math.abs(e.z)) * Math.abs(a)), i;
  }
  /**
   * Translate a point in world space to an x/y in the text plane.
   */
  worldPositionToTextCoords(e, i = new Ee()) {
    return Sr.copy(e), this.localPositionToTextCoords(this.worldToLocal(Sr), i);
  }
  /**
   * @override Custom raycasting to test against the whole text block's max rectangular bounds
   * TODO is there any reason to make this more granular, like within individual line or glyph rects?
   */
  raycast(e, i) {
    const { textRenderInfo: a, curveRadius: n } = this;
    if (a) {
      const t = a.blockBounds, r = n ? pa() : ha(), s = r.geometry, { position: o, uv: l } = s.attributes;
      for (let u = 0; u < l.count; u++) {
        let f = t[0] + l.getX(u) * (t[2] - t[0]);
        const d = t[1] + l.getY(u) * (t[3] - t[1]);
        let h = 0;
        n && (h = n - Math.cos(f / n) * n, f = Math.sin(f / n) * n), o.setXYZ(u, f, d, h);
      }
      s.boundingSphere = this.geometry.boundingSphere, s.boundingBox = this.geometry.boundingBox, r.matrixWorld = this.matrixWorld, r.material.side = this.material.side, zn.length = 0, r.raycast(e, zn);
      for (let u = 0; u < zn.length; u++)
        zn[u].object = this, i.push(zn[u]);
    }
  }
  copy(e) {
    const i = this.geometry;
    return super.copy(e), this.geometry = i, Zu.forEach((a) => {
      this[a] = e[a];
    }), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
};
ma.forEach((c) => {
  const e = "_private_" + c;
  Object.defineProperty(ga.prototype, c, {
    get() {
      return this[e];
    },
    set(i) {
      i !== this[e] && (this[e] = i, this._needsSync = !0);
    }
  });
});
new Ne();
new mt();
const va = /* @__PURE__ */ Y.forwardRef(({
  sdfGlyphSize: c = 64,
  anchorX: e = "center",
  anchorY: i = "middle",
  font: a,
  fontSize: n = 1,
  children: t,
  characters: r,
  onSync: s,
  ...o
}, l) => {
  const u = Pt(({
    invalidate: m
  }) => m), [f] = Y.useState(() => new ga()), [d, h] = Y.useMemo(() => {
    const m = [];
    let g = "";
    return Y.Children.forEach(t, (p) => {
      typeof p == "string" || typeof p == "number" ? g += p : m.push(p);
    }), [m, g];
  }, [t]);
  return Dl(() => new Promise((m) => ku({
    font: a,
    characters: r
  }, m)), ["troika-text", a, r]), Y.useLayoutEffect(() => void f.sync(() => {
    u(), s && s(f);
  })), Y.useEffect(() => () => f.dispose(), [f]), /* @__PURE__ */ Y.createElement("primitive", rr({
    object: f,
    ref: l,
    font: a,
    text: h,
    anchorX: e,
    anchorY: i,
    fontSize: n,
    sdfGlyphSize: c
  }, o), d);
}), ya = 0, Qu = 1, xa = 2, ys = 2, wi = 1.25, xs = 1, tr = 6 * 4 + 4 + 4, Wr = 65535, $u = Math.pow(2, -24), Ti = Symbol("SKIP_GENERATION");
function ef(c) {
  return c.index ? c.index.count : c.attributes.position.count;
}
function Ln(c) {
  return ef(c) / 3;
}
function tf(c, e = ArrayBuffer) {
  return c > 65535 ? new Uint32Array(new e(4 * c)) : new Uint16Array(new e(2 * c));
}
function nf(c, e) {
  if (!c.index) {
    const i = c.attributes.position.count, a = e.useSharedArrayBuffer ? SharedArrayBuffer : ArrayBuffer, n = tf(i, a);
    c.setIndex(new Qn(n, 1));
    for (let t = 0; t < i; t++)
      n[t] = t;
  }
}
function ba(c, e) {
  const i = Ln(c), a = e || c.drawRange, n = a.start / 3, t = (a.start + a.count) / 3, r = Math.max(0, n), s = Math.min(i, t) - r;
  return [{
    offset: Math.floor(r),
    count: Math.floor(s)
  }];
}
function _a(c, e) {
  if (!c.groups || !c.groups.length)
    return ba(c, e);
  const i = [], a = /* @__PURE__ */ new Set(), n = e || c.drawRange, t = n.start / 3, r = (n.start + n.count) / 3;
  for (const o of c.groups) {
    const l = o.start / 3, u = (o.start + o.count) / 3;
    a.add(Math.max(t, l)), a.add(Math.min(r, u));
  }
  const s = Array.from(a.values()).sort((o, l) => o - l);
  for (let o = 0; o < s.length - 1; o++) {
    const l = s[o], u = s[o + 1];
    i.push({
      offset: Math.floor(l),
      count: Math.floor(u - l)
    });
  }
  return i;
}
function rf(c, e) {
  const i = Ln(c), a = _a(c, e).sort((r, s) => r.offset - s.offset), n = a[a.length - 1];
  n.count = Math.min(i - n.offset, n.count);
  let t = 0;
  return a.forEach(({ count: r }) => t += r), i !== t;
}
function Ai(c, e, i, a, n) {
  let t = 1 / 0, r = 1 / 0, s = 1 / 0, o = -1 / 0, l = -1 / 0, u = -1 / 0, f = 1 / 0, d = 1 / 0, h = 1 / 0, m = -1 / 0, g = -1 / 0, p = -1 / 0;
  for (let x = e * 6, b = (e + i) * 6; x < b; x += 6) {
    const y = c[x + 0], v = c[x + 1], _ = y - v, w = y + v;
    _ < t && (t = _), w > o && (o = w), y < f && (f = y), y > m && (m = y);
    const S = c[x + 2], A = c[x + 3], C = S - A, E = S + A;
    C < r && (r = C), E > l && (l = E), S < d && (d = S), S > g && (g = S);
    const F = c[x + 4], T = c[x + 5], L = F - T, U = F + T;
    L < s && (s = L), U > u && (u = U), F < h && (h = F), F > p && (p = F);
  }
  a[0] = t, a[1] = r, a[2] = s, a[3] = o, a[4] = l, a[5] = u, n[0] = f, n[1] = d, n[2] = h, n[3] = m, n[4] = g, n[5] = p;
}
function of(c, e = null, i = null, a = null) {
  const n = c.attributes.position, t = c.index ? c.index.array : null, r = Ln(c), s = n.normalized;
  let o;
  e === null ? (o = new Float32Array(r * 6), i = 0, a = r) : (o = e, i = i || 0, a = a || r);
  const l = n.array, u = n.offset || 0;
  let f = 3;
  n.isInterleavedBufferAttribute && (f = n.data.stride);
  const d = ["getX", "getY", "getZ"];
  for (let h = i; h < i + a; h++) {
    const m = h * 3, g = h * 6;
    let p = m + 0, x = m + 1, b = m + 2;
    t && (p = t[p], x = t[x], b = t[b]), s || (p = p * f + u, x = x * f + u, b = b * f + u);
    for (let y = 0; y < 3; y++) {
      let v, _, w;
      s ? (v = n[d[y]](p), _ = n[d[y]](x), w = n[d[y]](b)) : (v = l[p + y], _ = l[x + y], w = l[b + y]);
      let S = v;
      _ < S && (S = _), w < S && (S = w);
      let A = v;
      _ > A && (A = _), w > A && (A = w);
      const C = (A - S) / 2, E = y * 2;
      o[g + E + 0] = S + C, o[g + E + 1] = C + (Math.abs(S) + C) * $u;
    }
  }
  return o;
}
function Be(c, e, i) {
  return i.min.x = e[c], i.min.y = e[c + 1], i.min.z = e[c + 2], i.max.x = e[c + 3], i.max.y = e[c + 4], i.max.z = e[c + 5], i;
}
function bs(c) {
  let e = -1, i = -1 / 0;
  for (let a = 0; a < 3; a++) {
    const n = c[a + 3] - c[a];
    n > i && (i = n, e = a);
  }
  return e;
}
function _s(c, e) {
  e.set(c);
}
function Ss(c, e, i) {
  let a, n;
  for (let t = 0; t < 3; t++) {
    const r = t + 3;
    a = c[t], n = e[t], i[t] = a < n ? a : n, a = c[r], n = e[r], i[r] = a > n ? a : n;
  }
}
function wr(c, e, i) {
  for (let a = 0; a < 3; a++) {
    const n = e[c + 2 * a], t = e[c + 2 * a + 1], r = n - t, s = n + t;
    r < i[a] && (i[a] = r), s > i[a + 3] && (i[a + 3] = s);
  }
}
function jn(c) {
  const e = c[3] - c[0], i = c[4] - c[1], a = c[5] - c[2];
  return 2 * (e * i + i * a + a * e);
}
const Rt = 32, sf = (c, e) => c.candidate - e.candidate, zt = new Array(Rt).fill().map(() => ({
  count: 0,
  bounds: new Float32Array(6),
  rightCacheBounds: new Float32Array(6),
  leftCacheBounds: new Float32Array(6),
  candidate: 0
})), Tr = new Float32Array(6);
function af(c, e, i, a, n, t) {
  let r = -1, s = 0;
  if (t === ya)
    r = bs(e), r !== -1 && (s = (e[r] + e[r + 3]) / 2);
  else if (t === Qu)
    r = bs(c), r !== -1 && (s = lf(i, a, n, r));
  else if (t === xa) {
    const o = jn(c);
    let l = wi * n;
    const u = a * 6, f = (a + n) * 6;
    for (let d = 0; d < 3; d++) {
      const h = e[d], p = (e[d + 3] - h) / Rt;
      if (n < Rt / 4) {
        const x = [...zt];
        x.length = n;
        let b = 0;
        for (let v = u; v < f; v += 6, b++) {
          const _ = x[b];
          _.candidate = i[v + 2 * d], _.count = 0;
          const {
            bounds: w,
            leftCacheBounds: S,
            rightCacheBounds: A
          } = _;
          for (let C = 0; C < 3; C++)
            A[C] = 1 / 0, A[C + 3] = -1 / 0, S[C] = 1 / 0, S[C + 3] = -1 / 0, w[C] = 1 / 0, w[C + 3] = -1 / 0;
          wr(v, i, w);
        }
        x.sort(sf);
        let y = n;
        for (let v = 0; v < y; v++) {
          const _ = x[v];
          for (; v + 1 < y && x[v + 1].candidate === _.candidate; )
            x.splice(v + 1, 1), y--;
        }
        for (let v = u; v < f; v += 6) {
          const _ = i[v + 2 * d];
          for (let w = 0; w < y; w++) {
            const S = x[w];
            _ >= S.candidate ? wr(v, i, S.rightCacheBounds) : (wr(v, i, S.leftCacheBounds), S.count++);
          }
        }
        for (let v = 0; v < y; v++) {
          const _ = x[v], w = _.count, S = n - _.count, A = _.leftCacheBounds, C = _.rightCacheBounds;
          let E = 0;
          w !== 0 && (E = jn(A) / o);
          let F = 0;
          S !== 0 && (F = jn(C) / o);
          const T = xs + wi * (E * w + F * S);
          T < l && (r = d, l = T, s = _.candidate);
        }
      } else {
        for (let y = 0; y < Rt; y++) {
          const v = zt[y];
          v.count = 0, v.candidate = h + p + y * p;
          const _ = v.bounds;
          for (let w = 0; w < 3; w++)
            _[w] = 1 / 0, _[w + 3] = -1 / 0;
        }
        for (let y = u; y < f; y += 6) {
          let w = ~~((i[y + 2 * d] - h) / p);
          w >= Rt && (w = Rt - 1);
          const S = zt[w];
          S.count++, wr(y, i, S.bounds);
        }
        const x = zt[Rt - 1];
        _s(x.bounds, x.rightCacheBounds);
        for (let y = Rt - 2; y >= 0; y--) {
          const v = zt[y], _ = zt[y + 1];
          Ss(v.bounds, _.rightCacheBounds, v.rightCacheBounds);
        }
        let b = 0;
        for (let y = 0; y < Rt - 1; y++) {
          const v = zt[y], _ = v.count, w = v.bounds, A = zt[y + 1].rightCacheBounds;
          _ !== 0 && (b === 0 ? _s(w, Tr) : Ss(w, Tr, Tr)), b += _;
          let C = 0, E = 0;
          b !== 0 && (C = jn(Tr) / o);
          const F = n - b;
          F !== 0 && (E = jn(A) / o);
          const T = xs + wi * (C * b + E * F);
          T < l && (r = d, l = T, s = v.candidate);
        }
      }
    }
  } else
    console.warn(`MeshBVH: Invalid build strategy value ${t} used.`);
  return { axis: r, pos: s };
}
function lf(c, e, i, a) {
  let n = 0;
  for (let t = e, r = e + i; t < r; t++)
    n += c[t * 6 + a * 2];
  return n / i;
}
class Ei {
  constructor() {
    this.boundingData = new Float32Array(6);
  }
}
function cf(c, e, i, a, n, t) {
  let r = a, s = a + n - 1;
  const o = t.pos, l = t.axis * 2;
  for (; ; ) {
    for (; r <= s && i[r * 6 + l] < o; )
      r++;
    for (; r <= s && i[s * 6 + l] >= o; )
      s--;
    if (r < s) {
      for (let u = 0; u < 3; u++) {
        let f = e[r * 3 + u];
        e[r * 3 + u] = e[s * 3 + u], e[s * 3 + u] = f;
      }
      for (let u = 0; u < 6; u++) {
        let f = i[r * 6 + u];
        i[r * 6 + u] = i[s * 6 + u], i[s * 6 + u] = f;
      }
      r++, s--;
    } else
      return r;
  }
}
function uf(c, e, i, a, n, t) {
  let r = a, s = a + n - 1;
  const o = t.pos, l = t.axis * 2;
  for (; ; ) {
    for (; r <= s && i[r * 6 + l] < o; )
      r++;
    for (; r <= s && i[s * 6 + l] >= o; )
      s--;
    if (r < s) {
      let u = c[r];
      c[r] = c[s], c[s] = u;
      for (let f = 0; f < 6; f++) {
        let d = i[r * 6 + f];
        i[r * 6 + f] = i[s * 6 + f], i[s * 6 + f] = d;
      }
      r++, s--;
    } else
      return r;
  }
}
function ot(c, e) {
  return e[c + 15] === 65535;
}
function at(c, e) {
  return e[c + 6];
}
function ft(c, e) {
  return e[c + 14];
}
function dt(c) {
  return c + 8;
}
function ht(c, e) {
  return e[c + 6];
}
function Sa(c, e) {
  return e[c + 7];
}
let wa, Jn, zr, Ta;
const ff = Math.pow(2, 32);
function Ki(c) {
  return "count" in c ? 1 : 1 + Ki(c.left) + Ki(c.right);
}
function df(c, e, i) {
  return wa = new Float32Array(i), Jn = new Uint32Array(i), zr = new Uint16Array(i), Ta = new Uint8Array(i), Yi(c, e);
}
function Yi(c, e) {
  const i = c / 4, a = c / 2, n = "count" in e, t = e.boundingData;
  for (let r = 0; r < 6; r++)
    wa[i + r] = t[r];
  if (n)
    if (e.buffer) {
      const r = e.buffer;
      Ta.set(new Uint8Array(r), c);
      for (let s = c, o = c + r.byteLength; s < o; s += tr) {
        const l = s / 2;
        ot(l, zr) || (Jn[s / 4 + 6] += i);
      }
      return c + r.byteLength;
    } else {
      const r = e.offset, s = e.count;
      return Jn[i + 6] = r, zr[a + 14] = s, zr[a + 15] = Wr, c + tr;
    }
  else {
    const r = e.left, s = e.right, o = e.splitAxis;
    let l;
    if (l = Yi(c + tr, r), l / 4 > ff)
      throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");
    return Jn[i + 6] = l / 4, l = Yi(l, s), Jn[i + 7] = o, l;
  }
}
function hf(c, e) {
  const i = (c.index ? c.index.count : c.attributes.position.count) / 3, a = i > 2 ** 16, n = a ? 4 : 2, t = e ? new SharedArrayBuffer(i * n) : new ArrayBuffer(i * n), r = a ? new Uint32Array(t) : new Uint16Array(t);
  for (let s = 0, o = r.length; s < o; s++)
    r[s] = s;
  return r;
}
function pf(c, e, i, a, n) {
  const {
    maxDepth: t,
    verbose: r,
    maxLeafTris: s,
    strategy: o,
    onProgress: l,
    indirect: u
  } = n, f = c._indirectBuffer, d = c.geometry, h = d.index ? d.index.array : null, m = u ? uf : cf, g = Ln(d), p = new Float32Array(6);
  let x = !1;
  const b = new Ei();
  return Ai(e, i, a, b.boundingData, p), v(b, i, a, p), b;
  function y(_) {
    l && l(_ / g);
  }
  function v(_, w, S, A = null, C = 0) {
    if (!x && C >= t && (x = !0, r && (console.warn(`MeshBVH: Max depth of ${t} reached when generating BVH. Consider increasing maxDepth.`), console.warn(d))), S <= s || C >= t)
      return y(w + S), _.offset = w, _.count = S, _;
    const E = af(_.boundingData, A, e, w, S, o);
    if (E.axis === -1)
      return y(w + S), _.offset = w, _.count = S, _;
    const F = m(f, h, e, w, S, E);
    if (F === w || F === w + S)
      y(w + S), _.offset = w, _.count = S;
    else {
      _.splitAxis = E.axis;
      const T = new Ei(), L = w, U = F - w;
      _.left = T, Ai(e, L, U, T.boundingData, p), v(T, L, U, p, C + 1);
      const O = new Ei(), N = F, J = S - U;
      _.right = O, Ai(e, N, J, O.boundingData, p), v(O, N, J, p, C + 1);
    }
    return _;
  }
}
function mf(c, e) {
  const i = c.geometry;
  e.indirect && (c._indirectBuffer = hf(i, e.useSharedArrayBuffer), rf(i, e.range) && !e.verbose && console.warn(
    'MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.'
  )), c._indirectBuffer || nf(i, e);
  const a = e.useSharedArrayBuffer ? SharedArrayBuffer : ArrayBuffer, n = of(i), t = e.indirect ? ba(i, e.range) : _a(i, e.range);
  c._roots = t.map((r) => {
    const s = pf(c, n, r.offset, r.count, e), o = Ki(s), l = new a(tr * o);
    return df(0, s, l), l;
  });
}
class Ft {
  constructor() {
    this.min = 1 / 0, this.max = -1 / 0;
  }
  setFromPointsField(e, i) {
    let a = 1 / 0, n = -1 / 0;
    for (let t = 0, r = e.length; t < r; t++) {
      const o = e[t][i];
      a = o < a ? o : a, n = o > n ? o : n;
    }
    this.min = a, this.max = n;
  }
  setFromPoints(e, i) {
    let a = 1 / 0, n = -1 / 0;
    for (let t = 0, r = i.length; t < r; t++) {
      const s = i[t], o = e.dot(s);
      a = o < a ? o : a, n = o > n ? o : n;
    }
    this.min = a, this.max = n;
  }
  isSeparated(e) {
    return this.min > e.max || e.min > this.max;
  }
}
Ft.prototype.setFromBox = function() {
  const c = new W();
  return function(i, a) {
    const n = a.min, t = a.max;
    let r = 1 / 0, s = -1 / 0;
    for (let o = 0; o <= 1; o++)
      for (let l = 0; l <= 1; l++)
        for (let u = 0; u <= 1; u++) {
          c.x = n.x * o + t.x * (1 - o), c.y = n.y * l + t.y * (1 - l), c.z = n.z * u + t.z * (1 - u);
          const f = i.dot(c);
          r = Math.min(f, r), s = Math.max(f, s);
        }
    this.min = r, this.max = s;
  };
}();
const gf = function() {
  const c = new W(), e = new W(), i = new W();
  return function(n, t, r) {
    const s = n.start, o = c, l = t.start, u = e;
    i.subVectors(s, l), c.subVectors(n.end, n.start), e.subVectors(t.end, t.start);
    const f = i.dot(u), d = u.dot(o), h = u.dot(u), m = i.dot(o), p = o.dot(o) * h - d * d;
    let x, b;
    p !== 0 ? x = (f * d - m * h) / p : x = 0, b = (f + x * d) / h, r.x = x, r.y = b;
  };
}(), fo = function() {
  const c = new Ee(), e = new W(), i = new W();
  return function(n, t, r, s) {
    gf(n, t, c);
    let o = c.x, l = c.y;
    if (o >= 0 && o <= 1 && l >= 0 && l <= 1) {
      n.at(o, r), t.at(l, s);
      return;
    } else if (o >= 0 && o <= 1) {
      l < 0 ? t.at(0, s) : t.at(1, s), n.closestPointToPoint(s, !0, r);
      return;
    } else if (l >= 0 && l <= 1) {
      o < 0 ? n.at(0, r) : n.at(1, r), t.closestPointToPoint(r, !0, s);
      return;
    } else {
      let u;
      o < 0 ? u = n.start : u = n.end;
      let f;
      l < 0 ? f = t.start : f = t.end;
      const d = e, h = i;
      if (n.closestPointToPoint(f, !0, e), t.closestPointToPoint(u, !0, i), d.distanceToSquared(f) <= h.distanceToSquared(u)) {
        r.copy(d), s.copy(f);
        return;
      } else {
        r.copy(u), s.copy(h);
        return;
      }
    }
  };
}(), vf = function() {
  const c = new W(), e = new W(), i = new Ws(), a = new Mt();
  return function(t, r) {
    const { radius: s, center: o } = t, { a: l, b: u, c: f } = r;
    if (a.start = l, a.end = u, a.closestPointToPoint(o, !0, c).distanceTo(o) <= s || (a.start = l, a.end = f, a.closestPointToPoint(o, !0, c).distanceTo(o) <= s) || (a.start = u, a.end = f, a.closestPointToPoint(o, !0, c).distanceTo(o) <= s)) return !0;
    const g = r.getPlane(i);
    if (Math.abs(g.distanceToPoint(o)) <= s) {
      const x = g.projectPoint(o, e);
      if (r.containsPoint(x)) return !0;
    }
    return !1;
  };
}(), yf = 1e-15;
function Ci(c) {
  return Math.abs(c) < yf;
}
class St extends Sn {
  constructor(...e) {
    super(...e), this.isExtendedTriangle = !0, this.satAxes = new Array(4).fill().map(() => new W()), this.satBounds = new Array(4).fill().map(() => new Ft()), this.points = [this.a, this.b, this.c], this.sphere = new Yt(), this.plane = new Ws(), this.needsUpdate = !0;
  }
  intersectsSphere(e) {
    return vf(e, this);
  }
  update() {
    const e = this.a, i = this.b, a = this.c, n = this.points, t = this.satAxes, r = this.satBounds, s = t[0], o = r[0];
    this.getNormal(s), o.setFromPoints(s, n);
    const l = t[1], u = r[1];
    l.subVectors(e, i), u.setFromPoints(l, n);
    const f = t[2], d = r[2];
    f.subVectors(i, a), d.setFromPoints(f, n);
    const h = t[3], m = r[3];
    h.subVectors(a, e), m.setFromPoints(h, n), this.sphere.setFromPoints(this.points), this.plane.setFromNormalAndCoplanarPoint(s, e), this.needsUpdate = !1;
  }
}
St.prototype.closestPointToSegment = function() {
  const c = new W(), e = new W(), i = new Mt();
  return function(n, t = null, r = null) {
    const { start: s, end: o } = n, l = this.points;
    let u, f = 1 / 0;
    for (let d = 0; d < 3; d++) {
      const h = (d + 1) % 3;
      i.start.copy(l[d]), i.end.copy(l[h]), fo(i, n, c, e), u = c.distanceToSquared(e), u < f && (f = u, t && t.copy(c), r && r.copy(e));
    }
    return this.closestPointToPoint(s, c), u = s.distanceToSquared(c), u < f && (f = u, t && t.copy(c), r && r.copy(s)), this.closestPointToPoint(o, c), u = o.distanceToSquared(c), u < f && (f = u, t && t.copy(c), r && r.copy(o)), Math.sqrt(f);
  };
}();
St.prototype.intersectsTriangle = function() {
  const c = new St(), e = new Array(3), i = new Array(3), a = new Ft(), n = new Ft(), t = new W(), r = new W(), s = new W(), o = new W(), l = new W(), u = new Mt(), f = new Mt(), d = new Mt(), h = new W();
  function m(g, p, x) {
    const b = g.points;
    let y = 0, v = -1;
    for (let _ = 0; _ < 3; _++) {
      const { start: w, end: S } = u;
      w.copy(b[_]), S.copy(b[(_ + 1) % 3]), u.delta(r);
      const A = Ci(p.distanceToPoint(w));
      if (Ci(p.normal.dot(r)) && A) {
        x.copy(u), y = 2;
        break;
      }
      const C = p.intersectLine(u, h);
      if (!C && A && h.copy(w), (C || A) && !Ci(h.distanceTo(S))) {
        if (y <= 1)
          (y === 1 ? x.start : x.end).copy(h), A && (v = y);
        else if (y >= 2) {
          (v === 1 ? x.start : x.end).copy(h), y = 2;
          break;
        }
        if (y++, y === 2 && v === -1)
          break;
      }
    }
    return y;
  }
  return function(p, x = null, b = !1) {
    this.needsUpdate && this.update(), p.isExtendedTriangle ? p.needsUpdate && p.update() : (c.copy(p), c.update(), p = c);
    const y = this.plane, v = p.plane;
    if (Math.abs(y.normal.dot(v.normal)) > 1 - 1e-10) {
      const _ = this.satBounds, w = this.satAxes;
      i[0] = p.a, i[1] = p.b, i[2] = p.c;
      for (let C = 0; C < 4; C++) {
        const E = _[C], F = w[C];
        if (a.setFromPoints(F, i), E.isSeparated(a)) return !1;
      }
      const S = p.satBounds, A = p.satAxes;
      e[0] = this.a, e[1] = this.b, e[2] = this.c;
      for (let C = 0; C < 4; C++) {
        const E = S[C], F = A[C];
        if (a.setFromPoints(F, e), E.isSeparated(a)) return !1;
      }
      for (let C = 0; C < 4; C++) {
        const E = w[C];
        for (let F = 0; F < 4; F++) {
          const T = A[F];
          if (t.crossVectors(E, T), a.setFromPoints(t, e), n.setFromPoints(t, i), a.isSeparated(n)) return !1;
        }
      }
      return x && (b || console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."), x.start.set(0, 0, 0), x.end.set(0, 0, 0)), !0;
    } else {
      const _ = m(this, v, f);
      if (_ === 1 && p.containsPoint(f.end))
        return x && (x.start.copy(f.end), x.end.copy(f.end)), !0;
      if (_ !== 2)
        return !1;
      const w = m(p, y, d);
      if (w === 1 && this.containsPoint(d.end))
        return x && (x.start.copy(d.end), x.end.copy(d.end)), !0;
      if (w !== 2)
        return !1;
      if (f.delta(s), d.delta(o), s.dot(o) < 0) {
        let L = d.start;
        d.start = d.end, d.end = L;
      }
      const S = f.start.dot(s), A = f.end.dot(s), C = d.start.dot(s), E = d.end.dot(s), F = A < C, T = S < E;
      return S !== E && C !== A && F === T ? !1 : (x && (l.subVectors(f.start, d.start), l.dot(s) > 0 ? x.start.copy(f.start) : x.start.copy(d.start), l.subVectors(f.end, d.end), l.dot(s) < 0 ? x.end.copy(f.end) : x.end.copy(d.end)), !0);
    }
  };
}();
St.prototype.distanceToPoint = function() {
  const c = new W();
  return function(i) {
    return this.closestPointToPoint(i, c), i.distanceTo(c);
  };
}();
St.prototype.distanceToTriangle = function() {
  const c = new W(), e = new W(), i = ["a", "b", "c"], a = new Mt(), n = new Mt();
  return function(r, s = null, o = null) {
    const l = s || o ? a : null;
    if (this.intersectsTriangle(r, l))
      return (s || o) && (s && l.getCenter(s), o && l.getCenter(o)), 0;
    let u = 1 / 0;
    for (let f = 0; f < 3; f++) {
      let d;
      const h = i[f], m = r[h];
      this.closestPointToPoint(m, c), d = m.distanceToSquared(c), d < u && (u = d, s && s.copy(c), o && o.copy(m));
      const g = this[h];
      r.closestPointToPoint(g, c), d = g.distanceToSquared(c), d < u && (u = d, s && s.copy(g), o && o.copy(c));
    }
    for (let f = 0; f < 3; f++) {
      const d = i[f], h = i[(f + 1) % 3];
      a.set(this[d], this[h]);
      for (let m = 0; m < 3; m++) {
        const g = i[m], p = i[(m + 1) % 3];
        n.set(r[g], r[p]), fo(a, n, c, e);
        const x = c.distanceToSquared(e);
        x < u && (u = x, s && s.copy(c), o && o.copy(e));
      }
    }
    return Math.sqrt(u);
  };
}();
class $e {
  constructor(e, i, a) {
    this.isOrientedBox = !0, this.min = new W(), this.max = new W(), this.matrix = new He(), this.invMatrix = new He(), this.points = new Array(8).fill().map(() => new W()), this.satAxes = new Array(3).fill().map(() => new W()), this.satBounds = new Array(3).fill().map(() => new Ft()), this.alignedSatBounds = new Array(3).fill().map(() => new Ft()), this.needsUpdate = !1, e && this.min.copy(e), i && this.max.copy(i), a && this.matrix.copy(a);
  }
  set(e, i, a) {
    this.min.copy(e), this.max.copy(i), this.matrix.copy(a), this.needsUpdate = !0;
  }
  copy(e) {
    this.min.copy(e.min), this.max.copy(e.max), this.matrix.copy(e.matrix), this.needsUpdate = !0;
  }
}
$e.prototype.update = /* @__PURE__ */ function() {
  return function() {
    const e = this.matrix, i = this.min, a = this.max, n = this.points;
    for (let l = 0; l <= 1; l++)
      for (let u = 0; u <= 1; u++)
        for (let f = 0; f <= 1; f++) {
          const d = 1 * l | 2 * u | 4 * f, h = n[d];
          h.x = l ? a.x : i.x, h.y = u ? a.y : i.y, h.z = f ? a.z : i.z, h.applyMatrix4(e);
        }
    const t = this.satBounds, r = this.satAxes, s = n[0];
    for (let l = 0; l < 3; l++) {
      const u = r[l], f = t[l], d = 1 << l, h = n[d];
      u.subVectors(s, h), f.setFromPoints(u, n);
    }
    const o = this.alignedSatBounds;
    o[0].setFromPointsField(n, "x"), o[1].setFromPointsField(n, "y"), o[2].setFromPointsField(n, "z"), this.invMatrix.copy(this.matrix).invert(), this.needsUpdate = !1;
  };
}();
$e.prototype.intersectsBox = function() {
  const c = new Ft();
  return function(i) {
    this.needsUpdate && this.update();
    const a = i.min, n = i.max, t = this.satBounds, r = this.satAxes, s = this.alignedSatBounds;
    if (c.min = a.x, c.max = n.x, s[0].isSeparated(c) || (c.min = a.y, c.max = n.y, s[1].isSeparated(c)) || (c.min = a.z, c.max = n.z, s[2].isSeparated(c))) return !1;
    for (let o = 0; o < 3; o++) {
      const l = r[o], u = t[o];
      if (c.setFromBox(l, i), u.isSeparated(c)) return !1;
    }
    return !0;
  };
}();
$e.prototype.intersectsTriangle = function() {
  const c = new St(), e = new Array(3), i = new Ft(), a = new Ft(), n = new W();
  return function(r) {
    this.needsUpdate && this.update(), r.isExtendedTriangle ? r.needsUpdate && r.update() : (c.copy(r), c.update(), r = c);
    const s = this.satBounds, o = this.satAxes;
    e[0] = r.a, e[1] = r.b, e[2] = r.c;
    for (let d = 0; d < 3; d++) {
      const h = s[d], m = o[d];
      if (i.setFromPoints(m, e), h.isSeparated(i)) return !1;
    }
    const l = r.satBounds, u = r.satAxes, f = this.points;
    for (let d = 0; d < 3; d++) {
      const h = l[d], m = u[d];
      if (i.setFromPoints(m, f), h.isSeparated(i)) return !1;
    }
    for (let d = 0; d < 3; d++) {
      const h = o[d];
      for (let m = 0; m < 4; m++) {
        const g = u[m];
        if (n.crossVectors(h, g), i.setFromPoints(n, e), a.setFromPoints(n, f), i.isSeparated(a)) return !1;
      }
    }
    return !0;
  };
}();
$e.prototype.closestPointToPoint = /* @__PURE__ */ function() {
  return function(e, i) {
    return this.needsUpdate && this.update(), i.copy(e).applyMatrix4(this.invMatrix).clamp(this.min, this.max).applyMatrix4(this.matrix), i;
  };
}();
$e.prototype.distanceToPoint = function() {
  const c = new W();
  return function(i) {
    return this.closestPointToPoint(i, c), i.distanceTo(c);
  };
}();
$e.prototype.distanceToBox = function() {
  const c = ["x", "y", "z"], e = new Array(12).fill().map(() => new Mt()), i = new Array(12).fill().map(() => new Mt()), a = new W(), n = new W();
  return function(r, s = 0, o = null, l = null) {
    if (this.needsUpdate && this.update(), this.intersectsBox(r))
      return (o || l) && (r.getCenter(n), this.closestPointToPoint(n, a), r.closestPointToPoint(a, n), o && o.copy(a), l && l.copy(n)), 0;
    const u = s * s, f = r.min, d = r.max, h = this.points;
    let m = 1 / 0;
    for (let p = 0; p < 8; p++) {
      const x = h[p];
      n.copy(x).clamp(f, d);
      const b = x.distanceToSquared(n);
      if (b < m && (m = b, o && o.copy(x), l && l.copy(n), b < u))
        return Math.sqrt(b);
    }
    let g = 0;
    for (let p = 0; p < 3; p++)
      for (let x = 0; x <= 1; x++)
        for (let b = 0; b <= 1; b++) {
          const y = (p + 1) % 3, v = (p + 2) % 3, _ = x << y | b << v, w = 1 << p | x << y | b << v, S = h[_], A = h[w];
          e[g].set(S, A);
          const E = c[p], F = c[y], T = c[v], L = i[g], U = L.start, O = L.end;
          U[E] = f[E], U[F] = x ? f[F] : d[F], U[T] = b ? f[T] : d[F], O[E] = d[E], O[F] = x ? f[F] : d[F], O[T] = b ? f[T] : d[F], g++;
        }
    for (let p = 0; p <= 1; p++)
      for (let x = 0; x <= 1; x++)
        for (let b = 0; b <= 1; b++) {
          n.x = p ? d.x : f.x, n.y = x ? d.y : f.y, n.z = b ? d.z : f.z, this.closestPointToPoint(n, a);
          const y = n.distanceToSquared(a);
          if (y < m && (m = y, o && o.copy(a), l && l.copy(n), y < u))
            return Math.sqrt(y);
        }
    for (let p = 0; p < 12; p++) {
      const x = e[p];
      for (let b = 0; b < 12; b++) {
        const y = i[b];
        fo(x, y, a, n);
        const v = a.distanceToSquared(n);
        if (v < m && (m = v, o && o.copy(a), l && l.copy(n), v < u))
          return Math.sqrt(v);
      }
    }
    return Math.sqrt(m);
  };
}();
class ho {
  constructor(e) {
    this._getNewPrimitive = e, this._primitives = [];
  }
  getPrimitive() {
    const e = this._primitives;
    return e.length === 0 ? this._getNewPrimitive() : e.pop();
  }
  releasePrimitive(e) {
    this._primitives.push(e);
  }
}
class xf extends ho {
  constructor() {
    super(() => new St());
  }
}
const pt = /* @__PURE__ */ new xf();
class bf {
  constructor() {
    this.float32Array = null, this.uint16Array = null, this.uint32Array = null;
    const e = [];
    let i = null;
    this.setBuffer = (a) => {
      i && e.push(i), i = a, this.float32Array = new Float32Array(a), this.uint16Array = new Uint16Array(a), this.uint32Array = new Uint32Array(a);
    }, this.clearBuffer = () => {
      i = null, this.float32Array = null, this.uint16Array = null, this.uint32Array = null, e.length !== 0 && this.setBuffer(e.pop());
    };
  }
}
const Le = new bf();
let Wt, wn;
const mn = [], Ar = /* @__PURE__ */ new ho(() => new Ne());
function _f(c, e, i, a, n, t) {
  Wt = Ar.getPrimitive(), wn = Ar.getPrimitive(), mn.push(Wt, wn), Le.setBuffer(c._roots[e]);
  const r = qi(0, c.geometry, i, a, n, t);
  Le.clearBuffer(), Ar.releasePrimitive(Wt), Ar.releasePrimitive(wn), mn.pop(), mn.pop();
  const s = mn.length;
  return s > 0 && (wn = mn[s - 1], Wt = mn[s - 2]), r;
}
function qi(c, e, i, a, n = null, t = 0, r = 0) {
  const { float32Array: s, uint16Array: o, uint32Array: l } = Le;
  let u = c * 2;
  if (ot(u, o)) {
    const d = at(c, l), h = ft(u, o);
    return Be(c, s, Wt), a(d, h, !1, r, t + c, Wt);
  } else {
    let E = function(T) {
      const { uint16Array: L, uint32Array: U } = Le;
      let O = T * 2;
      for (; !ot(O, L); )
        T = dt(T), O = T * 2;
      return at(T, U);
    }, F = function(T) {
      const { uint16Array: L, uint32Array: U } = Le;
      let O = T * 2;
      for (; !ot(O, L); )
        T = ht(T, U), O = T * 2;
      return at(T, U) + ft(O, L);
    };
    const d = dt(c), h = ht(c, l);
    let m = d, g = h, p, x, b, y;
    if (n && (b = Wt, y = wn, Be(m, s, b), Be(g, s, y), p = n(b), x = n(y), x < p)) {
      m = h, g = d;
      const T = p;
      p = x, x = T, b = y;
    }
    b || (b = Wt, Be(m, s, b));
    const v = ot(m * 2, o), _ = i(b, v, p, r + 1, t + m);
    let w;
    if (_ === ys) {
      const T = E(m), U = F(m) - T;
      w = a(T, U, !0, r + 1, t + m, b);
    } else
      w = _ && qi(
        m,
        e,
        i,
        a,
        n,
        t,
        r + 1
      );
    if (w) return !0;
    y = wn, Be(g, s, y);
    const S = ot(g * 2, o), A = i(y, S, x, r + 1, t + g);
    let C;
    if (A === ys) {
      const T = E(g), U = F(g) - T;
      C = a(T, U, !0, r + 1, t + g, y);
    } else
      C = A && qi(
        g,
        e,
        i,
        a,
        n,
        t,
        r + 1
      );
    return !!C;
  }
}
const Hn = /* @__PURE__ */ new W(), Mi = /* @__PURE__ */ new W();
function Sf(c, e, i = {}, a = 0, n = 1 / 0) {
  const t = a * a, r = n * n;
  let s = 1 / 0, o = null;
  if (c.shapecast(
    {
      boundsTraverseOrder: (u) => (Hn.copy(e).clamp(u.min, u.max), Hn.distanceToSquared(e)),
      intersectsBounds: (u, f, d) => d < s && d < r,
      intersectsTriangle: (u, f) => {
        u.closestPointToPoint(e, Hn);
        const d = e.distanceToSquared(Hn);
        return d < s && (Mi.copy(Hn), s = d, o = f), d < t;
      }
    }
  ), s === 1 / 0) return null;
  const l = Math.sqrt(s);
  return i.point ? i.point.copy(Mi) : i.point = Mi.clone(), i.distance = l, i.faceIndex = o, i;
}
const wf = parseInt(no) >= 169, $t = /* @__PURE__ */ new W(), en = /* @__PURE__ */ new W(), tn = /* @__PURE__ */ new W(), Er = /* @__PURE__ */ new Ee(), Cr = /* @__PURE__ */ new Ee(), Mr = /* @__PURE__ */ new Ee(), ws = /* @__PURE__ */ new W(), Ts = /* @__PURE__ */ new W(), As = /* @__PURE__ */ new W(), Vn = /* @__PURE__ */ new W();
function Tf(c, e, i, a, n, t, r, s) {
  let o;
  if (t === Xs ? o = c.intersectTriangle(a, i, e, !0, n) : o = c.intersectTriangle(e, i, a, t !== oo, n), o === null) return null;
  const l = c.origin.distanceTo(n);
  return l < r || l > s ? null : {
    distance: l,
    point: n.clone()
  };
}
function Af(c, e, i, a, n, t, r, s, o, l, u) {
  $t.fromBufferAttribute(e, t), en.fromBufferAttribute(e, r), tn.fromBufferAttribute(e, s);
  const f = Tf(c, $t, en, tn, Vn, o, l, u);
  if (f) {
    const d = new W();
    Sn.getBarycoord(Vn, $t, en, tn, d), a && (Er.fromBufferAttribute(a, t), Cr.fromBufferAttribute(a, r), Mr.fromBufferAttribute(a, s), f.uv = Sn.getInterpolation(Vn, $t, en, tn, Er, Cr, Mr, new Ee())), n && (Er.fromBufferAttribute(n, t), Cr.fromBufferAttribute(n, r), Mr.fromBufferAttribute(n, s), f.uv1 = Sn.getInterpolation(Vn, $t, en, tn, Er, Cr, Mr, new Ee())), i && (ws.fromBufferAttribute(i, t), Ts.fromBufferAttribute(i, r), As.fromBufferAttribute(i, s), f.normal = Sn.getInterpolation(Vn, $t, en, tn, ws, Ts, As, new W()), f.normal.dot(c.direction) > 0 && f.normal.multiplyScalar(-1));
    const h = {
      a: t,
      b: r,
      c: s,
      normal: new W(),
      materialIndex: 0
    };
    Sn.getNormal($t, en, tn, h.normal), f.face = h, f.faceIndex = t, wf && (f.barycoord = d);
  }
  return f;
}
function Xr(c, e, i, a, n, t, r) {
  const s = a * 3;
  let o = s + 0, l = s + 1, u = s + 2;
  const f = c.index;
  c.index && (o = f.getX(o), l = f.getX(l), u = f.getX(u));
  const { position: d, normal: h, uv: m, uv1: g } = c.attributes, p = Af(i, d, h, m, g, o, l, u, e, t, r);
  return p ? (p.faceIndex = a, n && n.push(p), p) : null;
}
function ze(c, e, i, a) {
  const n = c.a, t = c.b, r = c.c;
  let s = e, o = e + 1, l = e + 2;
  i && (s = i.getX(s), o = i.getX(o), l = i.getX(l)), n.x = a.getX(s), n.y = a.getY(s), n.z = a.getZ(s), t.x = a.getX(o), t.y = a.getY(o), t.z = a.getZ(o), r.x = a.getX(l), r.y = a.getY(l), r.z = a.getZ(l);
}
function Ef(c, e, i, a, n, t, r, s) {
  const { geometry: o, _indirectBuffer: l } = c;
  for (let u = a, f = a + n; u < f; u++)
    Xr(o, e, i, u, t, r, s);
}
function Cf(c, e, i, a, n, t, r) {
  const { geometry: s, _indirectBuffer: o } = c;
  let l = 1 / 0, u = null;
  for (let f = a, d = a + n; f < d; f++) {
    let h;
    h = Xr(s, e, i, f, null, t, r), h && h.distance < l && (u = h, l = h.distance);
  }
  return u;
}
function Mf(c, e, i, a, n, t, r) {
  const { geometry: s } = i, { index: o } = s, l = s.attributes.position;
  for (let u = c, f = e + c; u < f; u++) {
    let d;
    if (d = u, ze(r, d * 3, o, l), r.needsUpdate = !0, a(r, d, n, t))
      return !0;
  }
  return !1;
}
function Lf(c, e = null) {
  e && Array.isArray(e) && (e = new Set(e));
  const i = c.geometry, a = i.index ? i.index.array : null, n = i.attributes.position;
  let t, r, s, o, l = 0;
  const u = c._roots;
  for (let d = 0, h = u.length; d < h; d++)
    t = u[d], r = new Uint32Array(t), s = new Uint16Array(t), o = new Float32Array(t), f(0, l), l += t.byteLength;
  function f(d, h, m = !1) {
    const g = d * 2;
    if (s[g + 15] === Wr) {
      const x = r[d + 6], b = s[g + 14];
      let y = 1 / 0, v = 1 / 0, _ = 1 / 0, w = -1 / 0, S = -1 / 0, A = -1 / 0;
      for (let C = 3 * x, E = 3 * (x + b); C < E; C++) {
        let F = a[C];
        const T = n.getX(F), L = n.getY(F), U = n.getZ(F);
        T < y && (y = T), T > w && (w = T), L < v && (v = L), L > S && (S = L), U < _ && (_ = U), U > A && (A = U);
      }
      return o[d + 0] !== y || o[d + 1] !== v || o[d + 2] !== _ || o[d + 3] !== w || o[d + 4] !== S || o[d + 5] !== A ? (o[d + 0] = y, o[d + 1] = v, o[d + 2] = _, o[d + 3] = w, o[d + 4] = S, o[d + 5] = A, !0) : !1;
    } else {
      const x = d + 8, b = r[d + 6], y = x + h, v = b + h;
      let _ = m, w = !1, S = !1;
      e ? _ || (w = e.has(y), S = e.has(v), _ = !w && !S) : (w = !0, S = !0);
      const A = _ || w, C = _ || S;
      let E = !1;
      A && (E = f(x, h, _));
      let F = !1;
      C && (F = f(b, h, _));
      const T = E || F;
      if (T)
        for (let L = 0; L < 3; L++) {
          const U = x + L, O = b + L, N = o[U], J = o[U + 3], Q = o[O], j = o[O + 3];
          o[d + L] = N < Q ? N : Q, o[d + L + 3] = J > j ? J : j;
        }
      return T;
    }
  }
}
function Kt(c, e, i, a, n) {
  let t, r, s, o, l, u;
  const f = 1 / i.direction.x, d = 1 / i.direction.y, h = 1 / i.direction.z, m = i.origin.x, g = i.origin.y, p = i.origin.z;
  let x = e[c], b = e[c + 3], y = e[c + 1], v = e[c + 3 + 1], _ = e[c + 2], w = e[c + 3 + 2];
  return f >= 0 ? (t = (x - m) * f, r = (b - m) * f) : (t = (b - m) * f, r = (x - m) * f), d >= 0 ? (s = (y - g) * d, o = (v - g) * d) : (s = (v - g) * d, o = (y - g) * d), t > o || s > r || ((s > t || isNaN(t)) && (t = s), (o < r || isNaN(r)) && (r = o), h >= 0 ? (l = (_ - p) * h, u = (w - p) * h) : (l = (w - p) * h, u = (_ - p) * h), t > u || l > r) ? !1 : ((l > t || t !== t) && (t = l), (u < r || r !== r) && (r = u), t <= n && r >= a);
}
function Uf(c, e, i, a, n, t, r, s) {
  const { geometry: o, _indirectBuffer: l } = c;
  for (let u = a, f = a + n; u < f; u++) {
    let d = l ? l[u] : u;
    Xr(o, e, i, d, t, r, s);
  }
}
function Rf(c, e, i, a, n, t, r) {
  const { geometry: s, _indirectBuffer: o } = c;
  let l = 1 / 0, u = null;
  for (let f = a, d = a + n; f < d; f++) {
    let h;
    h = Xr(s, e, i, o ? o[f] : f, null, t, r), h && h.distance < l && (u = h, l = h.distance);
  }
  return u;
}
function Pf(c, e, i, a, n, t, r) {
  const { geometry: s } = i, { index: o } = s, l = s.attributes.position;
  for (let u = c, f = e + c; u < f; u++) {
    let d;
    if (d = i.resolveTriangleIndex(u), ze(r, d * 3, o, l), r.needsUpdate = !0, a(r, d, n, t))
      return !0;
  }
  return !1;
}
function Ff(c, e, i, a, n, t, r) {
  Le.setBuffer(c._roots[e]), Ji(0, c, i, a, n, t, r), Le.clearBuffer();
}
function Ji(c, e, i, a, n, t, r) {
  const { float32Array: s, uint16Array: o, uint32Array: l } = Le, u = c * 2;
  if (ot(u, o)) {
    const d = at(c, l), h = ft(u, o);
    Ef(e, i, a, d, h, n, t, r);
  } else {
    const d = dt(c);
    Kt(d, s, a, t, r) && Ji(d, e, i, a, n, t, r);
    const h = ht(c, l);
    Kt(h, s, a, t, r) && Ji(h, e, i, a, n, t, r);
  }
}
const Df = ["x", "y", "z"];
function kf(c, e, i, a, n, t) {
  Le.setBuffer(c._roots[e]);
  const r = Zi(0, c, i, a, n, t);
  return Le.clearBuffer(), r;
}
function Zi(c, e, i, a, n, t) {
  const { float32Array: r, uint16Array: s, uint32Array: o } = Le;
  let l = c * 2;
  if (ot(l, s)) {
    const f = at(c, o), d = ft(l, s);
    return Cf(e, i, a, f, d, n, t);
  } else {
    const f = Sa(c, o), d = Df[f], m = a.direction[d] >= 0;
    let g, p;
    m ? (g = dt(c), p = ht(c, o)) : (g = ht(c, o), p = dt(c));
    const b = Kt(g, r, a, n, t) ? Zi(g, e, i, a, n, t) : null;
    if (b) {
      const _ = b.point[d];
      if (m ? _ <= r[p + f] : (
        // min bounding data
        _ >= r[p + f + 3]
      ))
        return b;
    }
    const v = Kt(p, r, a, n, t) ? Zi(p, e, i, a, n, t) : null;
    return b && v ? b.distance <= v.distance ? b : v : b || v || null;
  }
}
const Lr = /* @__PURE__ */ new Ne(), gn = /* @__PURE__ */ new St(), vn = /* @__PURE__ */ new St(), Wn = /* @__PURE__ */ new He(), Es = /* @__PURE__ */ new $e(), Ur = /* @__PURE__ */ new $e();
function If(c, e, i, a) {
  Le.setBuffer(c._roots[e]);
  const n = Qi(0, c, i, a);
  return Le.clearBuffer(), n;
}
function Qi(c, e, i, a, n = null) {
  const { float32Array: t, uint16Array: r, uint32Array: s } = Le;
  let o = c * 2;
  if (n === null && (i.boundingBox || i.computeBoundingBox(), Es.set(i.boundingBox.min, i.boundingBox.max, a), n = Es), ot(o, r)) {
    const u = e.geometry, f = u.index, d = u.attributes.position, h = i.index, m = i.attributes.position, g = at(c, s), p = ft(o, r);
    if (Wn.copy(a).invert(), i.boundsTree)
      return Be(c, t, Ur), Ur.matrix.copy(Wn), Ur.needsUpdate = !0, i.boundsTree.shapecast({
        intersectsBounds: (b) => Ur.intersectsBox(b),
        intersectsTriangle: (b) => {
          b.a.applyMatrix4(a), b.b.applyMatrix4(a), b.c.applyMatrix4(a), b.needsUpdate = !0;
          for (let y = g * 3, v = (p + g) * 3; y < v; y += 3)
            if (ze(vn, y, f, d), vn.needsUpdate = !0, b.intersectsTriangle(vn))
              return !0;
          return !1;
        }
      });
    for (let x = g * 3, b = (p + g) * 3; x < b; x += 3) {
      ze(gn, x, f, d), gn.a.applyMatrix4(Wn), gn.b.applyMatrix4(Wn), gn.c.applyMatrix4(Wn), gn.needsUpdate = !0;
      for (let y = 0, v = h.count; y < v; y += 3)
        if (ze(vn, y, h, m), vn.needsUpdate = !0, gn.intersectsTriangle(vn))
          return !0;
    }
  } else {
    const u = c + 8, f = s[c + 6];
    return Be(u, t, Lr), !!(n.intersectsBox(Lr) && Qi(u, e, i, a, n) || (Be(f, t, Lr), n.intersectsBox(Lr) && Qi(f, e, i, a, n)));
  }
}
const Rr = /* @__PURE__ */ new He(), Li = /* @__PURE__ */ new $e(), Xn = /* @__PURE__ */ new $e(), Bf = /* @__PURE__ */ new W(), Of = /* @__PURE__ */ new W(), Nf = /* @__PURE__ */ new W(), Gf = /* @__PURE__ */ new W();
function zf(c, e, i, a = {}, n = {}, t = 0, r = 1 / 0) {
  e.boundingBox || e.computeBoundingBox(), Li.set(e.boundingBox.min, e.boundingBox.max, i), Li.needsUpdate = !0;
  const s = c.geometry, o = s.attributes.position, l = s.index, u = e.attributes.position, f = e.index, d = pt.getPrimitive(), h = pt.getPrimitive();
  let m = Bf, g = Of, p = null, x = null;
  n && (p = Nf, x = Gf);
  let b = 1 / 0, y = null, v = null;
  return Rr.copy(i).invert(), Xn.matrix.copy(Rr), c.shapecast(
    {
      boundsTraverseOrder: (_) => Li.distanceToBox(_),
      intersectsBounds: (_, w, S) => S < b && S < r ? (w && (Xn.min.copy(_.min), Xn.max.copy(_.max), Xn.needsUpdate = !0), !0) : !1,
      intersectsRange: (_, w) => {
        if (e.boundsTree)
          return e.boundsTree.shapecast({
            boundsTraverseOrder: (A) => Xn.distanceToBox(A),
            intersectsBounds: (A, C, E) => E < b && E < r,
            intersectsRange: (A, C) => {
              for (let E = A, F = A + C; E < F; E++) {
                ze(h, 3 * E, f, u), h.a.applyMatrix4(i), h.b.applyMatrix4(i), h.c.applyMatrix4(i), h.needsUpdate = !0;
                for (let T = _, L = _ + w; T < L; T++) {
                  ze(d, 3 * T, l, o), d.needsUpdate = !0;
                  const U = d.distanceToTriangle(h, m, p);
                  if (U < b && (g.copy(m), x && x.copy(p), b = U, y = T, v = E), U < t)
                    return !0;
                }
              }
            }
          });
        {
          const S = Ln(e);
          for (let A = 0, C = S; A < C; A++) {
            ze(h, 3 * A, f, u), h.a.applyMatrix4(i), h.b.applyMatrix4(i), h.c.applyMatrix4(i), h.needsUpdate = !0;
            for (let E = _, F = _ + w; E < F; E++) {
              ze(d, 3 * E, l, o), d.needsUpdate = !0;
              const T = d.distanceToTriangle(h, m, p);
              if (T < b && (g.copy(m), x && x.copy(p), b = T, y = E, v = A), T < t)
                return !0;
            }
          }
        }
      }
    }
  ), pt.releasePrimitive(d), pt.releasePrimitive(h), b === 1 / 0 ? null : (a.point ? a.point.copy(g) : a.point = g.clone(), a.distance = b, a.faceIndex = y, n && (n.point ? n.point.copy(x) : n.point = x.clone(), n.point.applyMatrix4(Rr), g.applyMatrix4(Rr), n.distance = g.sub(n.point).length(), n.faceIndex = v), a);
}
function jf(c, e = null) {
  e && Array.isArray(e) && (e = new Set(e));
  const i = c.geometry, a = i.index ? i.index.array : null, n = i.attributes.position;
  let t, r, s, o, l = 0;
  const u = c._roots;
  for (let d = 0, h = u.length; d < h; d++)
    t = u[d], r = new Uint32Array(t), s = new Uint16Array(t), o = new Float32Array(t), f(0, l), l += t.byteLength;
  function f(d, h, m = !1) {
    const g = d * 2;
    if (s[g + 15] === Wr) {
      const x = r[d + 6], b = s[g + 14];
      let y = 1 / 0, v = 1 / 0, _ = 1 / 0, w = -1 / 0, S = -1 / 0, A = -1 / 0;
      for (let C = x, E = x + b; C < E; C++) {
        const F = 3 * c.resolveTriangleIndex(C);
        for (let T = 0; T < 3; T++) {
          let L = F + T;
          L = a ? a[L] : L;
          const U = n.getX(L), O = n.getY(L), N = n.getZ(L);
          U < y && (y = U), U > w && (w = U), O < v && (v = O), O > S && (S = O), N < _ && (_ = N), N > A && (A = N);
        }
      }
      return o[d + 0] !== y || o[d + 1] !== v || o[d + 2] !== _ || o[d + 3] !== w || o[d + 4] !== S || o[d + 5] !== A ? (o[d + 0] = y, o[d + 1] = v, o[d + 2] = _, o[d + 3] = w, o[d + 4] = S, o[d + 5] = A, !0) : !1;
    } else {
      const x = d + 8, b = r[d + 6], y = x + h, v = b + h;
      let _ = m, w = !1, S = !1;
      e ? _ || (w = e.has(y), S = e.has(v), _ = !w && !S) : (w = !0, S = !0);
      const A = _ || w, C = _ || S;
      let E = !1;
      A && (E = f(x, h, _));
      let F = !1;
      C && (F = f(b, h, _));
      const T = E || F;
      if (T)
        for (let L = 0; L < 3; L++) {
          const U = x + L, O = b + L, N = o[U], J = o[U + 3], Q = o[O], j = o[O + 3];
          o[d + L] = N < Q ? N : Q, o[d + L + 3] = J > j ? J : j;
        }
      return T;
    }
  }
}
function Hf(c, e, i, a, n, t, r) {
  Le.setBuffer(c._roots[e]), $i(0, c, i, a, n, t, r), Le.clearBuffer();
}
function $i(c, e, i, a, n, t, r) {
  const { float32Array: s, uint16Array: o, uint32Array: l } = Le, u = c * 2;
  if (ot(u, o)) {
    const d = at(c, l), h = ft(u, o);
    Uf(e, i, a, d, h, n, t, r);
  } else {
    const d = dt(c);
    Kt(d, s, a, t, r) && $i(d, e, i, a, n, t, r);
    const h = ht(c, l);
    Kt(h, s, a, t, r) && $i(h, e, i, a, n, t, r);
  }
}
const Vf = ["x", "y", "z"];
function Wf(c, e, i, a, n, t) {
  Le.setBuffer(c._roots[e]);
  const r = eo(0, c, i, a, n, t);
  return Le.clearBuffer(), r;
}
function eo(c, e, i, a, n, t) {
  const { float32Array: r, uint16Array: s, uint32Array: o } = Le;
  let l = c * 2;
  if (ot(l, s)) {
    const f = at(c, o), d = ft(l, s);
    return Rf(e, i, a, f, d, n, t);
  } else {
    const f = Sa(c, o), d = Vf[f], m = a.direction[d] >= 0;
    let g, p;
    m ? (g = dt(c), p = ht(c, o)) : (g = ht(c, o), p = dt(c));
    const b = Kt(g, r, a, n, t) ? eo(g, e, i, a, n, t) : null;
    if (b) {
      const _ = b.point[d];
      if (m ? _ <= r[p + f] : (
        // min bounding data
        _ >= r[p + f + 3]
      ))
        return b;
    }
    const v = Kt(p, r, a, n, t) ? eo(p, e, i, a, n, t) : null;
    return b && v ? b.distance <= v.distance ? b : v : b || v || null;
  }
}
const Pr = /* @__PURE__ */ new Ne(), yn = /* @__PURE__ */ new St(), xn = /* @__PURE__ */ new St(), Kn = /* @__PURE__ */ new He(), Cs = /* @__PURE__ */ new $e(), Fr = /* @__PURE__ */ new $e();
function Xf(c, e, i, a) {
  Le.setBuffer(c._roots[e]);
  const n = to(0, c, i, a);
  return Le.clearBuffer(), n;
}
function to(c, e, i, a, n = null) {
  const { float32Array: t, uint16Array: r, uint32Array: s } = Le;
  let o = c * 2;
  if (n === null && (i.boundingBox || i.computeBoundingBox(), Cs.set(i.boundingBox.min, i.boundingBox.max, a), n = Cs), ot(o, r)) {
    const u = e.geometry, f = u.index, d = u.attributes.position, h = i.index, m = i.attributes.position, g = at(c, s), p = ft(o, r);
    if (Kn.copy(a).invert(), i.boundsTree)
      return Be(c, t, Fr), Fr.matrix.copy(Kn), Fr.needsUpdate = !0, i.boundsTree.shapecast({
        intersectsBounds: (b) => Fr.intersectsBox(b),
        intersectsTriangle: (b) => {
          b.a.applyMatrix4(a), b.b.applyMatrix4(a), b.c.applyMatrix4(a), b.needsUpdate = !0;
          for (let y = g, v = p + g; y < v; y++)
            if (ze(xn, 3 * e.resolveTriangleIndex(y), f, d), xn.needsUpdate = !0, b.intersectsTriangle(xn))
              return !0;
          return !1;
        }
      });
    for (let x = g, b = p + g; x < b; x++) {
      const y = e.resolveTriangleIndex(x);
      ze(yn, 3 * y, f, d), yn.a.applyMatrix4(Kn), yn.b.applyMatrix4(Kn), yn.c.applyMatrix4(Kn), yn.needsUpdate = !0;
      for (let v = 0, _ = h.count; v < _; v += 3)
        if (ze(xn, v, h, m), xn.needsUpdate = !0, yn.intersectsTriangle(xn))
          return !0;
    }
  } else {
    const u = c + 8, f = s[c + 6];
    return Be(u, t, Pr), !!(n.intersectsBox(Pr) && to(u, e, i, a, n) || (Be(f, t, Pr), n.intersectsBox(Pr) && to(f, e, i, a, n)));
  }
}
const Dr = /* @__PURE__ */ new He(), Ui = /* @__PURE__ */ new $e(), Yn = /* @__PURE__ */ new $e(), Kf = /* @__PURE__ */ new W(), Yf = /* @__PURE__ */ new W(), qf = /* @__PURE__ */ new W(), Jf = /* @__PURE__ */ new W();
function Zf(c, e, i, a = {}, n = {}, t = 0, r = 1 / 0) {
  e.boundingBox || e.computeBoundingBox(), Ui.set(e.boundingBox.min, e.boundingBox.max, i), Ui.needsUpdate = !0;
  const s = c.geometry, o = s.attributes.position, l = s.index, u = e.attributes.position, f = e.index, d = pt.getPrimitive(), h = pt.getPrimitive();
  let m = Kf, g = Yf, p = null, x = null;
  n && (p = qf, x = Jf);
  let b = 1 / 0, y = null, v = null;
  return Dr.copy(i).invert(), Yn.matrix.copy(Dr), c.shapecast(
    {
      boundsTraverseOrder: (_) => Ui.distanceToBox(_),
      intersectsBounds: (_, w, S) => S < b && S < r ? (w && (Yn.min.copy(_.min), Yn.max.copy(_.max), Yn.needsUpdate = !0), !0) : !1,
      intersectsRange: (_, w) => {
        if (e.boundsTree) {
          const S = e.boundsTree;
          return S.shapecast({
            boundsTraverseOrder: (A) => Yn.distanceToBox(A),
            intersectsBounds: (A, C, E) => E < b && E < r,
            intersectsRange: (A, C) => {
              for (let E = A, F = A + C; E < F; E++) {
                const T = S.resolveTriangleIndex(E);
                ze(h, 3 * T, f, u), h.a.applyMatrix4(i), h.b.applyMatrix4(i), h.c.applyMatrix4(i), h.needsUpdate = !0;
                for (let L = _, U = _ + w; L < U; L++) {
                  const O = c.resolveTriangleIndex(L);
                  ze(d, 3 * O, l, o), d.needsUpdate = !0;
                  const N = d.distanceToTriangle(h, m, p);
                  if (N < b && (g.copy(m), x && x.copy(p), b = N, y = L, v = E), N < t)
                    return !0;
                }
              }
            }
          });
        } else {
          const S = Ln(e);
          for (let A = 0, C = S; A < C; A++) {
            ze(h, 3 * A, f, u), h.a.applyMatrix4(i), h.b.applyMatrix4(i), h.c.applyMatrix4(i), h.needsUpdate = !0;
            for (let E = _, F = _ + w; E < F; E++) {
              const T = c.resolveTriangleIndex(E);
              ze(d, 3 * T, l, o), d.needsUpdate = !0;
              const L = d.distanceToTriangle(h, m, p);
              if (L < b && (g.copy(m), x && x.copy(p), b = L, y = E, v = A), L < t)
                return !0;
            }
          }
        }
      }
    }
  ), pt.releasePrimitive(d), pt.releasePrimitive(h), b === 1 / 0 ? null : (a.point ? a.point.copy(g) : a.point = g.clone(), a.distance = b, a.faceIndex = y, n && (n.point ? n.point.copy(x) : n.point = x.clone(), n.point.applyMatrix4(Dr), g.applyMatrix4(Dr), n.distance = g.sub(n.point).length(), n.faceIndex = v), a);
}
function Qf() {
  return typeof SharedArrayBuffer < "u";
}
const nr = new Le.constructor(), Hr = new Le.constructor(), Ht = new ho(() => new Ne()), bn = new Ne(), _n = new Ne(), Ri = new Ne(), Pi = new Ne();
let Fi = !1;
function $f(c, e, i, a) {
  if (Fi)
    throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");
  Fi = !0;
  const n = c._roots, t = e._roots;
  let r, s = 0, o = 0;
  const l = new He().copy(i).invert();
  for (let u = 0, f = n.length; u < f; u++) {
    nr.setBuffer(n[u]), o = 0;
    const d = Ht.getPrimitive();
    Be(0, nr.float32Array, d), d.applyMatrix4(l);
    for (let h = 0, m = t.length; h < m && (Hr.setBuffer(t[h]), r = _t(
      0,
      0,
      i,
      l,
      a,
      s,
      o,
      0,
      0,
      d
    ), Hr.clearBuffer(), o += t[h].length, !r); h++)
      ;
    if (Ht.releasePrimitive(d), nr.clearBuffer(), s += n[u].length, r)
      break;
  }
  return Fi = !1, r;
}
function _t(c, e, i, a, n, t = 0, r = 0, s = 0, o = 0, l = null, u = !1) {
  let f, d;
  u ? (f = Hr, d = nr) : (f = nr, d = Hr);
  const h = f.float32Array, m = f.uint32Array, g = f.uint16Array, p = d.float32Array, x = d.uint32Array, b = d.uint16Array, y = c * 2, v = e * 2, _ = ot(y, g), w = ot(v, b);
  let S = !1;
  if (w && _)
    u ? S = n(
      at(e, x),
      ft(e * 2, b),
      at(c, m),
      ft(c * 2, g),
      o,
      r + e,
      s,
      t + c
    ) : S = n(
      at(c, m),
      ft(c * 2, g),
      at(e, x),
      ft(e * 2, b),
      s,
      t + c,
      o,
      r + e
    );
  else if (w) {
    const A = Ht.getPrimitive();
    Be(e, p, A), A.applyMatrix4(i);
    const C = dt(c), E = ht(c, m);
    Be(C, h, bn), Be(E, h, _n);
    const F = A.intersectsBox(bn), T = A.intersectsBox(_n);
    S = F && _t(
      e,
      C,
      a,
      i,
      n,
      r,
      t,
      o,
      s + 1,
      A,
      !u
    ) || T && _t(
      e,
      E,
      a,
      i,
      n,
      r,
      t,
      o,
      s + 1,
      A,
      !u
    ), Ht.releasePrimitive(A);
  } else {
    const A = dt(e), C = ht(e, x);
    Be(A, p, Ri), Be(C, p, Pi);
    const E = l.intersectsBox(Ri), F = l.intersectsBox(Pi);
    if (E && F)
      S = _t(
        c,
        A,
        i,
        a,
        n,
        t,
        r,
        s,
        o + 1,
        l,
        u
      ) || _t(
        c,
        C,
        i,
        a,
        n,
        t,
        r,
        s,
        o + 1,
        l,
        u
      );
    else if (E)
      if (_)
        S = _t(
          c,
          A,
          i,
          a,
          n,
          t,
          r,
          s,
          o + 1,
          l,
          u
        );
      else {
        const T = Ht.getPrimitive();
        T.copy(Ri).applyMatrix4(i);
        const L = dt(c), U = ht(c, m);
        Be(L, h, bn), Be(U, h, _n);
        const O = T.intersectsBox(bn), N = T.intersectsBox(_n);
        S = O && _t(
          A,
          L,
          a,
          i,
          n,
          r,
          t,
          o,
          s + 1,
          T,
          !u
        ) || N && _t(
          A,
          U,
          a,
          i,
          n,
          r,
          t,
          o,
          s + 1,
          T,
          !u
        ), Ht.releasePrimitive(T);
      }
    else if (F)
      if (_)
        S = _t(
          c,
          C,
          i,
          a,
          n,
          t,
          r,
          s,
          o + 1,
          l,
          u
        );
      else {
        const T = Ht.getPrimitive();
        T.copy(Pi).applyMatrix4(i);
        const L = dt(c), U = ht(c, m);
        Be(L, h, bn), Be(U, h, _n);
        const O = T.intersectsBox(bn), N = T.intersectsBox(_n);
        S = O && _t(
          C,
          L,
          a,
          i,
          n,
          r,
          t,
          o,
          s + 1,
          T,
          !u
        ) || N && _t(
          C,
          U,
          a,
          i,
          n,
          r,
          t,
          o,
          s + 1,
          T,
          !u
        ), Ht.releasePrimitive(T);
      }
  }
  return S;
}
const kr = /* @__PURE__ */ new $e(), Ms = /* @__PURE__ */ new Ne(), ed = {
  strategy: ya,
  maxDepth: 40,
  maxLeafTris: 10,
  useSharedArrayBuffer: !1,
  setBoundingBox: !0,
  onProgress: null,
  indirect: !1,
  verbose: !0,
  range: null
};
class po {
  static serialize(e, i = {}) {
    i = {
      cloneBuffers: !0,
      ...i
    };
    const a = e.geometry, n = e._roots, t = e._indirectBuffer, r = a.getIndex();
    let s;
    return i.cloneBuffers ? s = {
      roots: n.map((o) => o.slice()),
      index: r ? r.array.slice() : null,
      indirectBuffer: t ? t.slice() : null
    } : s = {
      roots: n,
      index: r ? r.array : null,
      indirectBuffer: t
    }, s;
  }
  static deserialize(e, i, a = {}) {
    a = {
      setIndex: !0,
      indirect: !!e.indirectBuffer,
      ...a
    };
    const { index: n, roots: t, indirectBuffer: r } = e, s = new po(i, { ...a, [Ti]: !0 });
    if (s._roots = t, s._indirectBuffer = r || null, a.setIndex) {
      const o = i.getIndex();
      if (o === null) {
        const l = new Qn(e.index, 1, !1);
        i.setIndex(l);
      } else o.array !== n && (o.array.set(n), o.needsUpdate = !0);
    }
    return s;
  }
  get indirect() {
    return !!this._indirectBuffer;
  }
  constructor(e, i = {}) {
    if (e.isBufferGeometry) {
      if (e.index && e.index.isInterleavedBufferAttribute)
        throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.");
    } else throw new Error("MeshBVH: Only BufferGeometries are supported.");
    if (i = Object.assign({
      ...ed,
      // undocumented options
      // Whether to skip generating the tree. Used for deserialization.
      [Ti]: !1
    }, i), i.useSharedArrayBuffer && !Qf())
      throw new Error("MeshBVH: SharedArrayBuffer is not available.");
    this.geometry = e, this._roots = null, this._indirectBuffer = null, i[Ti] || (mf(this, i), !e.boundingBox && i.setBoundingBox && (e.boundingBox = this.getBoundingBox(new Ne()))), this.resolveTriangleIndex = i.indirect ? (a) => this._indirectBuffer[a] : (a) => a;
  }
  refit(e = null) {
    return (this.indirect ? jf : Lf)(this, e);
  }
  traverse(e, i = 0) {
    const a = this._roots[i], n = new Uint32Array(a), t = new Uint16Array(a);
    r(0);
    function r(s, o = 0) {
      const l = s * 2, u = t[l + 15] === Wr;
      if (u) {
        const f = n[s + 6], d = t[l + 14];
        e(o, u, new Float32Array(a, s * 4, 6), f, d);
      } else {
        const f = s + tr / 4, d = n[s + 6], h = n[s + 7];
        e(o, u, new Float32Array(a, s * 4, 6), h) || (r(f, o + 1), r(d, o + 1));
      }
    }
  }
  /* Core Cast Functions */
  raycast(e, i = En, a = 0, n = 1 / 0) {
    const t = this._roots, r = this.geometry, s = [], o = i.isMaterial, l = Array.isArray(i), u = r.groups, f = o ? i.side : i, d = this.indirect ? Hf : Ff;
    for (let h = 0, m = t.length; h < m; h++) {
      const g = l ? i[u[h].materialIndex].side : f, p = s.length;
      if (d(this, h, g, e, s, a, n), l) {
        const x = u[h].materialIndex;
        for (let b = p, y = s.length; b < y; b++)
          s[b].face.materialIndex = x;
      }
    }
    return s;
  }
  raycastFirst(e, i = En, a = 0, n = 1 / 0) {
    const t = this._roots, r = this.geometry, s = i.isMaterial, o = Array.isArray(i);
    let l = null;
    const u = r.groups, f = s ? i.side : i, d = this.indirect ? Wf : kf;
    for (let h = 0, m = t.length; h < m; h++) {
      const g = o ? i[u[h].materialIndex].side : f, p = d(this, h, g, e, a, n);
      p != null && (l == null || p.distance < l.distance) && (l = p, o && (p.face.materialIndex = u[h].materialIndex));
    }
    return l;
  }
  intersectsGeometry(e, i) {
    let a = !1;
    const n = this._roots, t = this.indirect ? Xf : If;
    for (let r = 0, s = n.length; r < s && (a = t(this, r, e, i), !a); r++)
      ;
    return a;
  }
  shapecast(e) {
    const i = pt.getPrimitive(), a = this.indirect ? Pf : Mf;
    let {
      boundsTraverseOrder: n,
      intersectsBounds: t,
      intersectsRange: r,
      intersectsTriangle: s
    } = e;
    if (r && s) {
      const f = r;
      r = (d, h, m, g, p) => f(d, h, m, g, p) ? !0 : a(d, h, this, s, m, g, i);
    } else r || (s ? r = (f, d, h, m) => a(f, d, this, s, h, m, i) : r = (f, d, h) => h);
    let o = !1, l = 0;
    const u = this._roots;
    for (let f = 0, d = u.length; f < d; f++) {
      const h = u[f];
      if (o = _f(this, f, t, r, n, l), o)
        break;
      l += h.byteLength;
    }
    return pt.releasePrimitive(i), o;
  }
  bvhcast(e, i, a) {
    let {
      intersectsRanges: n,
      intersectsTriangles: t
    } = a;
    const r = pt.getPrimitive(), s = this.geometry.index, o = this.geometry.attributes.position, l = this.indirect ? (m) => {
      const g = this.resolveTriangleIndex(m);
      ze(r, g * 3, s, o);
    } : (m) => {
      ze(r, m * 3, s, o);
    }, u = pt.getPrimitive(), f = e.geometry.index, d = e.geometry.attributes.position, h = e.indirect ? (m) => {
      const g = e.resolveTriangleIndex(m);
      ze(u, g * 3, f, d);
    } : (m) => {
      ze(u, m * 3, f, d);
    };
    if (t) {
      const m = (g, p, x, b, y, v, _, w) => {
        for (let S = x, A = x + b; S < A; S++) {
          h(S), u.a.applyMatrix4(i), u.b.applyMatrix4(i), u.c.applyMatrix4(i), u.needsUpdate = !0;
          for (let C = g, E = g + p; C < E; C++)
            if (l(C), r.needsUpdate = !0, t(r, u, C, S, y, v, _, w))
              return !0;
        }
        return !1;
      };
      if (n) {
        const g = n;
        n = function(p, x, b, y, v, _, w, S) {
          return g(p, x, b, y, v, _, w, S) ? !0 : m(p, x, b, y, v, _, w, S);
        };
      } else
        n = m;
    }
    return $f(this, e, i, n);
  }
  /* Derived Cast Functions */
  intersectsBox(e, i) {
    return kr.set(e.min, e.max, i), kr.needsUpdate = !0, this.shapecast(
      {
        intersectsBounds: (a) => kr.intersectsBox(a),
        intersectsTriangle: (a) => kr.intersectsTriangle(a)
      }
    );
  }
  intersectsSphere(e) {
    return this.shapecast(
      {
        intersectsBounds: (i) => e.intersectsBox(i),
        intersectsTriangle: (i) => i.intersectsSphere(e)
      }
    );
  }
  closestPointToGeometry(e, i, a = {}, n = {}, t = 0, r = 1 / 0) {
    return (this.indirect ? Zf : zf)(
      this,
      e,
      i,
      a,
      n,
      t,
      r
    );
  }
  closestPointToPoint(e, i = {}, a = 0, n = 1 / 0) {
    return Sf(
      this,
      e,
      i,
      a,
      n
    );
  }
  getBoundingBox(e) {
    return e.makeEmpty(), this._roots.forEach((a) => {
      Be(0, new Float32Array(a), Ms), e.union(Ms);
    }), e;
  }
}
function Ls(c, e, i) {
  return c === null ? null : (c.point.applyMatrix4(e.matrixWorld), c.distance = c.point.distanceTo(i.ray.origin), c.object = e, c);
}
const Ir = /* @__PURE__ */ new Al(), Us = /* @__PURE__ */ new W(), Rs = /* @__PURE__ */ new He(), td = gt.prototype.raycast, nd = Tl.prototype.raycast, Ps = /* @__PURE__ */ new W(), Xe = /* @__PURE__ */ new gt(), Br = [];
function rd(c, e) {
  this.isBatchedMesh ? id.call(this, c, e) : od.call(this, c, e);
}
function id(c, e) {
  if (this.boundsTrees) {
    const i = this.boundsTrees, a = this._drawInfo || this._instanceInfo, n = this._drawRanges || this._geometryInfo, t = this.matrixWorld;
    Xe.material = this.material, Xe.geometry = this.geometry;
    const r = Xe.geometry.boundsTree, s = Xe.geometry.drawRange;
    Xe.geometry.boundingSphere === null && (Xe.geometry.boundingSphere = new Yt());
    for (let o = 0, l = a.length; o < l; o++) {
      if (!this.getVisibleAt(o))
        continue;
      const u = a[o].geometryIndex;
      if (Xe.geometry.boundsTree = i[u], this.getMatrixAt(o, Xe.matrixWorld).premultiply(t), !Xe.geometry.boundsTree) {
        this.getBoundingBoxAt(u, Xe.geometry.boundingBox), this.getBoundingSphereAt(u, Xe.geometry.boundingSphere);
        const f = n[u];
        Xe.geometry.setDrawRange(f.start, f.count);
      }
      Xe.raycast(c, Br);
      for (let f = 0, d = Br.length; f < d; f++) {
        const h = Br[f];
        h.object = this, h.batchId = o, e.push(h);
      }
      Br.length = 0;
    }
    Xe.geometry.boundsTree = r, Xe.geometry.drawRange = s, Xe.material = null, Xe.geometry = null;
  } else
    nd.call(this, c, e);
}
function od(c, e) {
  if (this.geometry.boundsTree) {
    if (this.material === void 0) return;
    Rs.copy(this.matrixWorld).invert(), Ir.copy(c.ray).applyMatrix4(Rs), Ps.setFromMatrixScale(this.matrixWorld), Us.copy(Ir.direction).multiply(Ps);
    const i = Us.length(), a = c.near / i, n = c.far / i, t = this.geometry.boundsTree;
    if (c.firstHitOnly === !0) {
      const r = Ls(t.raycastFirst(Ir, this.material, a, n), this, c);
      r && e.push(r);
    } else {
      const r = t.raycast(Ir, this.material, a, n);
      for (let s = 0, o = r.length; s < o; s++) {
        const l = Ls(r[s], this, c);
        l && e.push(l);
      }
    }
  } else
    td.call(this, c, e);
}
function sd(c = {}) {
  return this.boundsTree = new po(this, c), this.boundsTree;
}
function ad() {
  this.boundsTree = null;
}
const Fs = (c) => c.isMesh, ld = /* @__PURE__ */ Y.forwardRef(({
  enabled: c = !0,
  firstHitOnly: e = !1,
  children: i,
  strategy: a = xa,
  verbose: n = !1,
  setBoundingBox: t = !0,
  maxDepth: r = 40,
  maxLeafTris: s = 10,
  indirect: o = !1,
  ...l
}, u) => {
  const f = Y.useRef(null), d = Pt((h) => h.raycaster);
  return Y.useImperativeHandle(u, () => f.current, []), Y.useEffect(() => {
    if (c) {
      const h = {
        strategy: a,
        verbose: n,
        setBoundingBox: t,
        maxDepth: r,
        maxLeafTris: s,
        indirect: o
      }, m = f.current;
      return d.firstHitOnly = e, m.traverse((g) => {
        Fs(g) && !g.geometry.boundsTree && g.raycast === gt.prototype.raycast && (g.raycast = rd, g.geometry.computeBoundsTree = sd, g.geometry.disposeBoundsTree = ad, g.geometry.computeBoundsTree(h));
      }), () => {
        delete d.firstHitOnly, m.traverse((g) => {
          Fs(g) && g.geometry.boundsTree && (g.geometry.disposeBoundsTree(), g.raycast = gt.prototype.raycast);
        });
      };
    }
  }, []), /* @__PURE__ */ Y.createElement("group", rr({
    ref: f
  }, l), i);
}), cd = /* @__PURE__ */ Y.forwardRef(function({
  children: e,
  object: i,
  disable: a,
  disableX: n,
  disableY: t,
  disableZ: r,
  left: s,
  right: o,
  top: l,
  bottom: u,
  front: f,
  back: d,
  onCentered: h,
  precise: m = !0,
  cacheKey: g = 0,
  ...p
}, x) {
  const b = Y.useRef(null), y = Y.useRef(null), v = Y.useRef(null), [_] = Y.useState(() => new Ne()), [w] = Y.useState(() => new W()), [S] = Y.useState(() => new Yt());
  return Y.useLayoutEffect(() => {
    y.current.matrixWorld.identity(), _.setFromObject(i ?? v.current, m);
    const A = _.max.x - _.min.x, C = _.max.y - _.min.y, E = _.max.z - _.min.z;
    _.getCenter(w), _.getBoundingSphere(S);
    const F = l ? C / 2 : u ? -C / 2 : 0, T = s ? -A / 2 : o ? A / 2 : 0, L = f ? E / 2 : d ? -E / 2 : 0;
    y.current.position.set(a || n ? 0 : -w.x + T, a || t ? 0 : -w.y + F, a || r ? 0 : -w.z + L), h?.({
      parent: b.current.parent,
      container: b.current,
      width: A,
      height: C,
      depth: E,
      boundingBox: _,
      boundingSphere: S,
      center: w,
      verticalAlignment: F,
      horizontalAlignment: T,
      depthAlignment: L
    });
  }, [g, h, l, s, f, a, n, t, r, i, m, o, u, d, _, w, S]), Y.useImperativeHandle(x, () => b.current, []), /* @__PURE__ */ Y.createElement("group", rr({
    ref: b
  }, p), /* @__PURE__ */ Y.createElement("group", {
    ref: y
  }, /* @__PURE__ */ Y.createElement("group", {
    ref: v
  }, e)));
});
function ud() {
  const { controllers: c } = Oe(), e = it(), i = it();
  return Cn(() => {
    if (c && c[0] && c[1]) {
      if (c[0].controller) {
        const a = c[0].hand.joints["index-finger-tip"].position;
        e.current.position.copy(a);
      }
      if (c[1].controller) {
        const a = c[1].hand.joints["index-finger-tip"].position;
        i.current.position.copy(a);
      }
    }
  }), Qe(Ra, { children: [Qe("mesh", { name: "leftTipBbox", ref: i, children: [ge("boxGeometry", { args: [0.02, 0.02, 0.02] }), ge("meshStandardMaterial", { color: "blue", transparent: !0, opacity: 0 })] }), Qe("mesh", { name: "rightTipBbox", ref: e, children: [ge("boxGeometry", { args: [0.02, 0.02, 0.02] }), ge("meshStandardMaterial", { color: "orange", transparent: !0, opacity: 0 })] })] });
}
function Di(c) {
  const { currentLine: e, scale: i } = c, a = it();
  return Qe("group", { children: [ge(cd, { bottom: !0, right: !0, position: [e.midPoint.x, e.midPoint.y, e.midPoint.z], rotation: [0, 0, 0], children: ge(va, { color: "gray", scale: 0.05, ref: a, children: `${(e.startPoint.distanceTo(e.endPoint) * i).toFixed(2)} µm` }) }), ge(nu, {
    points: [e.startPoint, e.endPoint],
    color: "white",
    lineWidth: 2,
    dashed: !1,
    segments: !0
  })] });
}
function fd(c) {
  const { segmentationGroup: e, segmentationSettings: i, segmentationSceneScale: a, renderingSettings: n, materialRef: t, highlightEntity: r, setObsHighlight: s } = c, o = it(), l = it(), u = it(), { isPresenting: f } = Oe();
  Zn(() => {
    f && o?.current ? t !== null && (t.current.material.uniforms.u_physical_Pixel.value = 0.2) : f || t !== null && (t.current.material.uniforms.u_physical_Pixel.value = 2.5);
  }, [f]);
  const { scene: d } = Pt(), { controllers: h } = Oe(), [m, g] = rt(!1), [p, x] = rt(!1), [b, y] = rt(!1), [v, _] = rt({
    startPoint: new W(),
    midPoint: new W(),
    endPoint: new W(),
    setStartPoint: !1,
    setEndPoint: !1
  }), [w, S] = rt([]), [A, C] = rt(0);
  return Cn(() => {
    if (f) {
      const E = d.getObjectByName("rightTipBbox"), F = d.getObjectByName("leftTipBbox"), T = new Ne().setFromObject(F), L = new Ne().setFromObject(E);
      let U = !1;
      if (C(A - 1), T.intersectsBox(L) && T.max.x !== -L.min.x && (g(!0), y(!0), _({
        startPoint: new W(),
        midPoint: new W(),
        endPoint: new W(),
        setStartPoint: !1,
        setEndPoint: !1
      })), m) {
        let O = h[1].hand.joints["index-finger-tip"].position.clone(), N = h[0].hand.joints["index-finger-tip"].position.clone();
        O = O.applyMatrix4(u.current.matrixWorld.clone().invert()), N = N.applyMatrix4(u.current.matrixWorld.clone().invert());
        let J = O.clone(), Q = N.clone();
        v.setStartPoint && (J = v.startPoint), v.setEndPoint && (Q = v.endPoint), _({
          startPoint: J,
          midPoint: new W().addVectors(J, Q).multiplyScalar(0.5),
          endPoint: Q,
          setStartPoint: v.setStartPoint,
          setEndPoint: v.setEndPoint
        }), h[0].hand.inputState.pinching === !0 && _({
          startPoint: v.startPoint,
          midPoint: v.midPoint,
          endPoint: v.endPoint,
          setStartPoint: v.setStartPoint,
          setEndPoint: !0
        }), h[1].hand.inputState.pinching === !0 && _({
          startPoint: v.startPoint,
          midPoint: v.midPoint,
          endPoint: v.endPoint,
          setStartPoint: !0,
          setEndPoint: v.setEndPoint
        }), v.setStartPoint && v.setEndPoint && (w.push(v), S(w), y(!1), g(!1), C(8));
      } else A <= 0 && o?.current && f && (o.current.children[0].children.forEach((O, N) => {
        const J = o.current.children[0].children[N], Q = new Ne().setFromObject(J), j = T.intersectsBox(Q), z = L.intersectsBox(Q);
        (j || z) && (U = !0, s(J.name), x(!0), h[1] !== void 0 && j && h[1].hand.inputState.pinching === !0 && (C(10), U = !1, h[1].hand.inputState.pinching = !1), h[0] !== void 0 && z && h[0].hand.inputState.pinching === !0 && (C(10), U = !1, h[0].hand.inputState.pinching = !1));
      }), !U && p && (s(null), x(!1)));
    }
  }, [m, p, v, w, b, A, f]), ge("group", { children: Oe().isPresenting ? Qe(zl, { children: [Qe("group", { ref: u, children: [e?.visible ? Qe("group", { children: [ge("hemisphereLight", { skyColor: 8421504, groundColor: 6316128 }), ge("directionalLight", { color: 16777215, position: [0, -800, 0] }), ge("primitive", { ref: o, object: e, position: [-0.18, 1.13, -1], scale: [
    2e-3 * a[0],
    2e-3 * a[1],
    2e-3 * a[2]
  ] })] }) : null, n.uniforms && n.shader ? ge("group", { children: Qe("mesh", { name: "cube", position: [-0.18, 1.13, -1], rotation: [0, 0, 0], scale: [
    2e-3 * n.meshScale[0],
    2e-3 * n.meshScale[1],
    2e-3 * n.meshScale[2]
  ], ref: t, children: [ge("boxGeometry", { args: n.geometrySize }), ge("shaderMaterial", { customProgramCacheKey: () => "1", side: En, uniforms: n.uniforms, needsUpdate: !0, transparent: !0, vertexShader: n.shader.vertexShader, fragmentShader: n.shader.fragmentShader })] }) }) : null] }), ge("group", { name: "currentLine", ref: l, children: b ? ge(Di, { currentLine: v, scale: 1 / 2e-3 * 0.4 }) : null }), ge("group", { name: "lines", children: w.map((E) => ge(Di, { currentLine: E, scale: 1 / 2e-3 * 0.4 })) })] }) : Qe("group", { children: [Qe("group", { children: [e?.visible ? Qe("group", { children: [ge("hemisphereLight", { skyColor: 8421504, groundColor: 6316128 }), ge("directionalLight", { color: 16777215, position: [0, -800, 0] }), ge("directionalLight", { color: 16777215, position: [0, 800, 0] }), ge(ld, { firstHitOnly: !0, children: ge("primitive", { ref: o, object: e, position: [0, 0, 0], onClick: (E) => {
    E.object.parent.userData.name === "finalPass" && r(E.object.name, E.object.userData.layerScope, E.object.userData.channelScope);
  }, onPointerOver: (E) => {
    s(E.object.name);
  }, onPointerOut: (E) => s(null) }) })] }) : null, n.uniforms && n.shader ? ge("group", { children: Qe("mesh", { scale: n.meshScale, ref: t, children: [ge("boxGeometry", { args: n.geometrySize }), ge("shaderMaterial", { customProgramCacheKey: () => "1", side: En, uniforms: n.uniforms, needsUpdate: !0, transparent: !0, vertexShader: n.shader.vertexShader, fragmentShader: n.shader.fragmentShader })] }) }) : null] }), ge("group", { name: "lines", children: w.map((E) => ge(Di, { currentLine: E, scale: 1 })) })] }) });
}
function dd() {
  const { controllers: c } = Oe();
  return Cn(() => {
    c?.[0] && c?.[1] && (c[0]?.hand?.children?.[25]?.children?.[0]?.children?.[0] && (c[0].hand.children[25].children[0].children[0].material.transparent = !0, c[0].hand.children[25].children[0].children[0].material.opacity = 0.5), c[1]?.hand?.children?.[25]?.children?.[0]?.children?.[0] && (c[1].hand.children[25].children[0].children[0].material.transparent = !0, c[1].hand.children[25].children[0].children[0].material.opacity = 0.5));
  }), null;
}
class hd {
  /**
   * @param {number} xLength Width of the volume
   * @param {number} yLength Length of the volume
   * @param {number} zLength Depth of the volume
   * @param {string} type The type of data (uint8, uint16, ...)
   * @param {ArrayBuffer} arrayBuffer The buffer with volume data
   */
  constructor(e, i, a, n, t) {
    if (this.spacing = [1, 1, 1], this.offset = [0, 0, 0], this.matrix = new Vs(), this.matrix.identity(), this.sliceList = [], this.lowerThresholdValue = -1 / 0, this.upperThresholdValue = 1 / 0, arguments.length > 0) {
      switch (this.xLength = Number(e) || 1, this.yLength = Number(i) || 1, this.zLength = Number(a) || 1, n) {
        case "Uint8":
        case "uint8":
        case "uchar":
        case "unsigned char":
        case "uint8_t":
          this.data = new Uint8Array(t);
          break;
        case "Int8":
        case "int8":
        case "signed char":
        case "int8_t":
          this.data = new Int8Array(t);
          break;
        case "Int16":
        case "int16":
        case "short":
        case "short int":
        case "signed short":
        case "signed short int":
        case "int16_t":
          this.data = new Int16Array(t);
          break;
        case "Uint16":
        case "uint16":
        case "ushort":
        case "unsigned short":
        case "unsigned short int":
        case "uint16_t":
          this.data = new Uint16Array(t);
          break;
        case "Int32":
        case "int32":
        case "int":
        case "signed int":
        case "int32_t":
          this.data = new Int32Array(t);
          break;
        case "Uint32":
        case "uint32":
        case "uint":
        case "unsigned int":
        case "uint32_t":
          this.data = new Uint32Array(t);
          break;
        case "longlong":
        case "long long":
        case "long long int":
        case "signed long long":
        case "signed long long int":
        case "int64":
        case "int64_t":
        case "ulonglong":
        case "unsigned long long":
        case "unsigned long long int":
        case "uint64":
        case "uint64_t":
          throw new Error("uint64_t type is not supported in JavaScript");
        case "Float32":
        case "float32":
        case "float":
          this.data = new Float32Array(t);
          break;
        case "Float64":
        case "float64":
        case "double":
          this.data = new Float64Array(t);
          break;
        default:
          this.data = new Uint8Array(t);
      }
      if (this.data.length !== this.xLength * this.yLength * this.zLength)
        throw new Error("lengths are not matching arrayBuffer size");
    }
  }
  get lowerThreshold() {
    return this.lowerThresholdValue;
  }
  set lowerThreshold(e) {
    this.lowerThresholdValue = e, this.sliceList.forEach((i) => {
      i.geometryNeedsUpdate = !0;
    });
  }
  get upperThreshold() {
    return this.upperThresholdValue;
  }
  set upperThreshold(e) {
    this.upperThresholdValue = e, this.sliceList.forEach((i) => {
      i.geometryNeedsUpdate = !0;
    });
  }
  /**
   * Shortcut for data[access(i,j,k)]
   * @param {number} i    First coordinate
   * @param {number} j    Second coordinate
   * @param {number} k    Third coordinate
   * @returns {number}  value in the data array
   */
  getData(e, i, a) {
    return this.data[a * this.xLength * this.yLength + i * this.xLength + e];
  }
  /**
   * Compute the index in the data
   * array corresponding to the given coordinates in IJK system
   * @param {number} i    First coordinate
   * @param {number} j    Second coordinate
   * @param {number} k    Third coordinate
   * @returns {number}  index
   */
  access(e, i, a) {
    return a * this.xLength * this.yLength + i * this.xLength + e;
  }
  /**
   * Retrieve the IJK coordinates of the voxel
   * corresponding of the given index in the data
   * @param {number} index index of the voxel
   * @returns {Array}  [x,y,z]
   */
  reverseAccess(e) {
    const i = Math.floor(e / (this.yLength * this.xLength)), a = Math.floor((e - i * this.yLength * this.xLength) / this.xLength);
    return [e - i * this.yLength * this.xLength - a * this.xLength, a, i];
  }
  /**
   * Apply a function to all the voxels, be careful,
   * the value will be replaced
   * @param {Function} functionToMap A function to apply to every voxel,
   * will be called with the following parameters:
   * - value of the voxel
   * - index of the voxel
   * - the data (TypedArray)
   * @param {Object} context  You can specify a context in which call the function,
   * default if this Volume
   * @returns {Volume} this
   */
  map(e, i) {
    const { length: a } = this.data, n = i || this;
    for (let t = 0; t < a; t++)
      this.data[t] = e.call(n, this.data[t], t, this.data);
    return this;
  }
  /**
   * Compute the orientation
   * of the slice and returns all the information relative to the
   * geometry such as sliceAccess,
   * the plane matrix (orientation and position in RAS coordinate)
   * and the dimensions of the plane in both coordinate system.
   * @param {string} axis  the normal axis to the slice 'x' 'y' or 'z'
   * @param {number} index the index of the slice
   * @returns {Object} an object containing all the usefull information
   * on the geometry of the slice
   */
  extractPerpendicularPlane(e, i) {
    const a = new He().identity(), n = this;
    let t, r, s, o;
    const l = new W(), u = new W(), f = new W(), d = new W(this.xLength, this.yLength, this.zLength);
    switch (e) {
      case "x":
        l.set(1, 0, 0), u.set(0, 0, -1), f.set(0, -1, 0), t = this.spacing[2], r = this.spacing[1], o = new W(i, 0, 0), a.multiply(new He().makeRotationY(Math.PI / 2)), s = (n.RASDimensions[0] - 1) / 2, a.setPosition(new W(i - s, 0, 0));
        break;
      case "y":
        l.set(0, 1, 0), u.set(1, 0, 0), f.set(0, 0, 1), t = this.spacing[0], r = this.spacing[2], o = new W(0, i, 0), a.multiply(new He().makeRotationX(-Math.PI / 2)), s = (n.RASDimensions[1] - 1) / 2, a.setPosition(new W(0, i - s, 0));
        break;
      case "z":
      default:
        l.set(0, 0, 1), u.set(1, 0, 0), f.set(0, -1, 0), t = this.spacing[0], r = this.spacing[1], o = new W(0, 0, i), s = (n.RASDimensions[2] - 1) / 2, a.setPosition(new W(0, 0, i - s));
        break;
    }
    u.applyMatrix4(n.inverseMatrix).normalize(), u.argVar = "i", f.applyMatrix4(n.inverseMatrix).normalize(), f.argVar = "j", l.applyMatrix4(n.inverseMatrix).normalize();
    const h = Math.floor(Math.abs(u.dot(d))), m = Math.floor(Math.abs(f.dot(d))), g = Math.abs(h * t), p = Math.abs(m * r);
    o = Math.abs(Math.round(o.applyMatrix4(n.inverseMatrix).dot(l)));
    const x = [new W(1, 0, 0), new W(0, 1, 0), new W(0, 0, 1)], b = [u, f, l].find((w) => Math.abs(w.dot(x[0])) > 0.9), y = [u, f, l].find((w) => Math.abs(w.dot(x[1])) > 0.9), v = [u, f, l].find((w) => Math.abs(w.dot(x[2])) > 0.9);
    function _(w, S) {
      const A = b === l ? o : b.arglet === "i" ? w : S, C = y === l ? o : y.arglet === "i" ? w : S, E = v === l ? o : v.arglet === "i" ? w : S, F = b.dot(x[0]) > 0 ? A : n.xLength - 1 - A, T = y.dot(x[1]) > 0 ? C : n.yLength - 1 - C, L = v.dot(x[2]) > 0 ? E : n.zLength - 1 - E;
      return n.access(F, T, L);
    }
    return {
      iLength: h,
      jLength: m,
      sliceAccess: _,
      matrix: a,
      planeWidth: g,
      planeHeight: p
    };
  }
  /**
   * Compute the minimum
   * and the maximum of the data in the volume
   * @returns {Array} [min,max]
   */
  computeMinMax() {
    let e = 1 / 0, i = -1 / 0;
    const a = this.data.length;
    let n = 0;
    for (n = 0; n < a; n++)
      if (!Number.isNaN(this.data[n])) {
        const t = this.data[n];
        e = Math.min(e, t), i = Math.max(i, t);
      }
    return this.min = e, this.max = i, [e, i];
  }
}
const pd = {
  uniforms: {
    u_size: { value: new W(1, 1, 1) },
    u_renderstyle: { value: 0 },
    u_renderthreshold: { value: 0.5 },
    u_opacity: { value: 0.5 },
    u_clim: { value: new Ee(0.2, 0.8) },
    u_clim2: { value: new Ee(0.2, 0.8) },
    u_clim3: { value: new Ee(0.2, 0.8) },
    u_clim4: { value: new Ee(0.2, 0.8) },
    u_clim5: { value: new Ee(0.2, 0.8) },
    u_clim6: { value: new Ee(0.2, 0.8) },
    u_xClip: { value: new Ee(-1, 1e6) },
    u_yClip: { value: new Ee(-1, 1e6) },
    u_zClip: { value: new Ee(-1, 1e6) },
    u_data: { value: null },
    u_stop_geom: { value: null },
    u_geo_color: { value: null },
    u_window_size: { value: new Ee(1, 1) },
    u_vol_scale: { value: new Ee(1, 1, 1) },
    u_physical_Pixel: { value: 0.5 },
    volumeTex: { value: null },
    volumeTex2: { value: null },
    volumeTex3: { value: null },
    volumeTex4: { value: null },
    volumeTex5: { value: null },
    volumeTex6: { value: null },
    u_color: { value: new W(0, 0, 0) },
    u_color2: { value: new W(0, 0, 0) },
    u_color3: { value: new W(0, 0, 0) },
    u_color4: { value: new W(0, 0, 0) },
    u_color5: { value: new W(0, 0, 0) },
    u_color6: { value: new W(0, 0, 0) },
    u_cmdata: { value: null },
    near: { value: 0.1 },
    far: { value: 1e4 },
    alphaScale: { value: 0 },
    dtScale: { value: 1 },
    volumeCount: { value: 0 },
    finalGamma: { value: 0 },
    boxSize: { value: new W(1, 1, 1) }
  },
  vertexShader: [
    "out vec3 rayDirUnnorm;",
    "out vec3 cameraCorrected;",
    "uniform vec3 u_vol_scale;",
    "uniform vec3 u_size;",
    "varying vec3 worldSpaceCoords;",
    "varying vec2 vUv;",
    "varying vec4 glPosition;",
    "uniform highp vec3 boxSize;",
    "void main()",
    "{",
    "   worldSpaceCoords = position / boxSize + vec3(0.5, 0.5, 0.5); //move it from [-0.5;0.5] to [0,1]",
    "   cameraCorrected = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz;",
    "   rayDirUnnorm = position - cameraCorrected;",
    "   gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);",
    "   glPosition = gl_Position;",
    "   vUv = uv;",
    "}"
  ].join(`
`),
  fragmentShader: [
    "#include <packing>",
    "precision highp float;",
    " precision mediump sampler3D;",
    "in vec3 rayDirUnnorm;",
    "in vec3 cameraCorrected;",
    "uniform sampler3D volumeTex;",
    "uniform sampler3D volumeTex2;",
    "uniform sampler3D volumeTex3;",
    "uniform sampler3D volumeTex4;",
    "uniform sampler3D volumeTex5;",
    "uniform sampler3D volumeTex6;",
    "uniform vec2 u_clim;",
    "uniform vec2 u_clim2;",
    "uniform vec2 u_clim3;",
    "uniform vec2 u_clim4;",
    "uniform vec2 u_clim5;",
    "uniform vec2 u_clim6;",
    "uniform vec2 u_window_size;",
    "uniform vec2 u_xClip;",
    "uniform vec2 u_yClip;",
    "uniform vec2 u_zClip;",
    "uniform sampler2D u_cmdata;",
    "uniform sampler2D u_stop_geom;",
    "uniform sampler2D u_geo_color;",
    "uniform vec3 u_color;",
    "uniform vec3 u_color2;",
    "uniform vec3 u_color3;",
    "uniform vec3 u_color4;",
    "uniform vec3 u_color5;",
    "uniform vec3 u_color6;",
    "uniform float alphaScale;",
    "uniform float dtScale;",
    "uniform float finalGamma;",
    "uniform float volumeCount;",
    "uniform highp vec3 boxSize;",
    "uniform vec3 u_size;",
    "uniform int u_renderstyle;",
    "uniform float u_opacity;",
    "uniform vec3 u_vol_scale;",
    "uniform float near;",
    "uniform float u_physical_Pixel;",
    "varying vec2 vUv;",
    "varying vec4 glPosition;",
    "uniform float far;",
    "varying vec3 worldSpaceCoords;",
    "float linearize_z(float z) {",
    "        return near * far / (far + z * (near - far));",
    "}",
    "vec2 intersect_hit(vec3 orig, vec3 dir) {",
    "  vec3 boxMin = vec3(-0.5) * boxSize;",
    "  vec3 boxMax = vec3( 0.5) * boxSize;",
    "  if(u_xClip.x > -1.0){   boxMin.x = u_xClip.x-(boxSize.x/2.0);",
    "   if(u_xClip.y < boxSize.x)",
    "       boxMax.x = u_xClip.y-(boxSize.x/2.0);",
    "  }",
    "  if(u_yClip.x > -1.0){   boxMin.y = u_yClip.x-(boxSize.y/2.0);",
    "   if(u_yClip.y < boxSize.y)",
    "      boxMax.y = u_yClip.y-(boxSize.y/2.0);",
    "  }",
    "  if(u_zClip.x > -1.0){   boxMin.z = u_zClip.x-(boxSize.z/2.0);",
    "   if(u_zClip.y < boxSize.z)       boxMax.z = u_zClip.y-(boxSize.z/2.0);",
    "  }",
    "  vec3 invDir = 1.0 / dir;",
    "  vec3 tmin0 = (boxMin - orig) * invDir;",
    "  vec3 tmax0 = (boxMax - orig) * invDir;",
    "  vec3 tmin = min(tmin0, tmax0);",
    "  vec3 tmax = max(tmin0, tmax0);",
    "  float t0 = max(tmin.x, max(tmin.y, tmin.z));",
    "  float t1 = min(tmax.x, min(tmax.y, tmax.z));",
    "  return vec2(t0, t1);",
    "}",
    "   // Pseudo-random number gen from",
    "   // http://www.reedbeta.com/blog/quick-and-easy-gpu-random-numbers-in-d3d11/",
    "   // with some tweaks for the range of values",
    "       float wang_hash(int seed) {",
    "     seed = (seed ^ 61) ^ (seed >> 16);",
    "     seed *= 9;",
    "     seed = seed ^ (seed >> 4);",
    "     seed *= 0x27d4eb2d;",
    "     seed = seed ^ (seed >> 15);",
    "     return float(seed % 2147483647) / float(2147483647);",
    "     }",
    "float linear_to_srgb(float x) {",
    "   if (x <= 0.0031308f) {",
    "     return 12.92f * x;",
    "   }",
    "   return 1.055f * pow(x, 1.f / 2.4f) - 0.055f;",
    "}",
    "void main(void) {",
    // For finding the settings for the MESH
    // "  gl_FragColor = vec4(worldSpaceCoords.x,worldSpaceCoords.y,worldSpaceCoords.z,0.5);",
    // "  return;",
    //
    "  //STEP 1: Normalize the view Ray",
    "  vec3 rayDir = normalize(rayDirUnnorm);",
    "  //STEP 2: Intersect the ray with the volume bounds to find the interval along the ray overlapped by the volume",
    "  vec2 t_hit = intersect_hit(cameraCorrected, rayDir);",
    "  if (t_hit.x >= t_hit.y) {",
    "    discard;",
    "  }",
    "  //No sample behind the eye",
    "  t_hit.x = max(t_hit.x, 0.0);",
    "  //STEP 3: Compute the step size to march through the volume grid",
    "  ivec3 volumeTexSize = textureSize(volumeTex, 0);",
    "  vec3 dt_vec = 1.0 / (vec3(volumeTexSize) * abs(rayDir));",
    "  float dt = min(dt_vec.x, min(dt_vec.y, dt_vec.z));",
    "  dt = max(1.0, dt);",
    "  // Ray starting point, in the real space where the box may not be a cube.",
    "  // Prevents a lost WebGL context.",
    // "   if (dt < 0.0000001) {",
    // "     gl_FragColor = vec4(1.0);",
    // "     return;",
    // "   }",
    " float offset = wang_hash(int(gl_FragCoord.x + 640.0 * gl_FragCoord.y));",
    " vec3 p = cameraCorrected + (t_hit.x + offset + dt) * rayDir;",
    "  // Most browsers do not need this initialization, but add it to be safe.",
    "  gl_FragColor = vec4(0.0);",
    "  p = p / boxSize + vec3(0.5);",
    "  vec3 step = (rayDir * dt) / boxSize;",
    "  // ",
    "  // Initialization of some variables.",
    "  float max_val = 0.0;",
    "  float max_val2 = 0.0;",
    "  float max_val3 = 0.0;",
    "  float max_val4 = 0.0;",
    "  float max_val5 = 0.0;",
    "  float max_val6 = 0.0;",
    "  vec3 rgbCombo = vec3(0.0);",
    "  float total = 0.0;",
    "  int max_i = 30000;",
    "  int i = 0;",
    "  float x = gl_FragCoord.x/u_window_size.x;",
    "  float y = gl_FragCoord.y/u_window_size.y;",
    "  vec3 meshPos = texture2D(u_stop_geom, vec2(x,y)).xyz;",
    // "  vec3 meshPos = texture2D(u_stop_geom, vec2(gl_FragCoord.x,gl_FragCoord.y)).xyz;",
    //  "  gl_FragColor = vec4(meshPos,1.0);",
    //  "  return;",
    "  float dist = 1000.0;",
    "  for (float t = t_hit.x; t < t_hit.y; t += dt) {",
    "       if(meshPos != vec3(0.0))           dist = distance(p,meshPos);",
    "      float val = texture(volumeTex, p.xyz).r;",
    "      val = max(0.0, (val - u_clim[0]) / (u_clim[1] - u_clim[0]));",
    "      rgbCombo += max(0.0, min(1.0, val)) * u_color;",
    "      total += val;",
    "      if(volumeCount > 1.0){           float val2 = texture(volumeTex2, p.xyz).r;",
    "           val2 = max(0.0,(val2 - u_clim2[0]) / (u_clim2[1] - u_clim2[0]));",
    "           rgbCombo += max(0.0, min(1.0, val2)) * u_color2;",
    "           total += val2;",
    "       }",
    "       if(volumeCount > 2.0){           float val3 = texture(volumeTex3, p.xyz).r;",
    "           val3 = max(0.0,(val3 - u_clim3[0]) / (u_clim3[1] - u_clim3[0]));",
    "           rgbCombo += max(0.0, min(1.0, val3)) * u_color3;",
    "           total += val3;",
    "       }",
    "       if(volumeCount > 3.0){           float val4 = texture(volumeTex4, p.xyz).r;",
    "           val4 = max(0.0,(val4 - u_clim4[0]) / (u_clim4[1] - u_clim4[0]));",
    "           rgbCombo += max(0.0, min(1.0, val4)) * u_color4;",
    "           total += val4;",
    "       }",
    "       if(volumeCount > 4.0){           float val5 = texture(volumeTex5, p.xyz).r;",
    "           val5 = max(0.0,(val5 - u_clim5[0]) / (u_clim5[1] - u_clim5[0]));",
    "           rgbCombo += max(0.0, min(1.0, val5)) * u_color5;",
    "           total += val5;",
    "        }",
    "        if(volumeCount > 5.0){           float val6 = texture(volumeTex6, p.xyz).r;",
    "           val6 = max(0.0,(val6 - u_clim6[0]) / (u_clim6[1] - u_clim6[0]));",
    "           rgbCombo += max(0.0, min(1.0, val6)) * u_color6;",
    "           total += val6;",
    "       }",
    // STOP the traversal if there has been data and the distance to the object is too small
    "       if(total > 0.0 && dist < 0.1){",
    "           break;",
    "       }else if(dist < 0.1){           gl_FragColor = vec4(0.0,0.0,0.0,0.0);",
    "           break;",
    "       }",
    "       if(u_renderstyle == 0 && (max_val > u_clim[1] && max_val2 >= u_clim2[1] && max_val3 >= u_clim3[1] && max_val4 >= u_clim4[1] && max_val5 >= u_clim5[1] &&  max_val6 >= u_clim6[1])) break;",
    "       if(u_renderstyle == 2){           total = min(total, 1.0);",
    "           vec4 val_color = vec4(rgbCombo, total);",
    "           val_color.a = 1.0 - pow(1.0 - val_color.a, 1.0);",
    "           gl_FragColor.rgb += (1.0 - gl_FragColor.a) * val_color.a * val_color.rgb;",
    "           gl_FragColor.a += (1.0 - gl_FragColor.a) * val_color.a * dtScale;",
    "           if (gl_FragColor.a >= 0.95) {",
    "               break;",
    "           }",
    "       }",
    // "       }",
    "       p += step;",
    "  }",
    "   gl_FragDepth = distance(worldSpaceCoords,p)*u_physical_Pixel;",
    // "   gl_FragColor = vec4(gl_FragDepth,gl_FragDepth,gl_FragDepth,1.0);",
    // "   return;",
    "   if(u_renderstyle == 0 && (max_val <  u_clim[0] && max_val2 < u_clim2[0] && max_val3 < u_clim3[0] &&   max_val4 <  u_clim4[0] && max_val5 <  u_clim5[0] && max_val6 <  u_clim6[0])){",
    "        gl_FragColor = vec4(0,0,0,0);",
    "   }else if(u_renderstyle == 0){",
    "       max_val = (max_val - u_clim[0]) / (u_clim[1] - u_clim[0]);",
    "       max_val2 = (max_val2 - u_clim2[0]) / (u_clim2[1] - u_clim2[0]);",
    "       max_val3 = (max_val3 - u_clim3[0]) / (u_clim3[1] - u_clim3[0]);",
    "       max_val4 = (max_val4 - u_clim4[0]) / (u_clim4[1] - u_clim4[0]);",
    "       max_val5 = (max_val5 - u_clim5[0]) / (u_clim5[1] - u_clim5[0]);",
    "       max_val6 = (max_val6 - u_clim6[0]) / (u_clim6[1] - u_clim6[0]);",
    "       vec3 color = u_color * max_val;",
    "       if(volumeCount > 1.0) color = color +  u_color2 * max_val2;",
    "       if(volumeCount > 3.0) color = color +  u_color4 * max_val4;",
    "       if(volumeCount > 2.0) color = color +  u_color3 * max_val3;",
    "       if(volumeCount > 4.0) color = color +  u_color5 * max_val5;",
    "       if(volumeCount > 5.0) color = color +  u_color6 * max_val6;",
    "       vec3 colorCorrected = vec3(min(color[0], 1.0), min(color[1],1.0), min(color[2],1.0));",
    "        gl_FragColor = vec4(color,1.0);",
    "    }",
    "    gl_FragColor.r = linear_to_srgb(gl_FragColor.r);",
    "    gl_FragColor.g = linear_to_srgb(gl_FragColor.g);",
    "    gl_FragColor.b = linear_to_srgb(gl_FragColor.b);",
    "}"
  ].join(`
`)
}, md = {
  maximumIntensityProjection: 0,
  minimumIntensityProjection: 1,
  additive: 2
};
function gd(c, e, i, a, n, t) {
  const { spatialRenderingMode: r } = t, s = n?.image?.instance?.getData();
  if (!s)
    return {
      channelsVisible: null,
      resolution: null,
      data: null,
      colors: null,
      contrastLimits: null,
      allChannels: null,
      channelTargetC: null
    };
  const o = n.image.instance, l = r === "3D", u = e[lt.PHOTOMETRIC_INTERPRETATION] === "RGB", f = e[lt.VOLUMETRIC_RENDERING_ALGORITHM], d = md[f], h = e[lt.SPATIAL_LAYER_VISIBLE], m = e[lt.SPATIAL_LAYER_OPACITY];
  o.isInterleaved();
  const g = u ? [
    [255, 0, 0],
    [0, 255, 0],
    [0, 0, 255]
  ] : i.map((E) => a[E][lt.SPATIAL_CHANNEL_COLOR]), p = u ? [
    [0, 255],
    [0, 255],
    [0, 255]
  ] : i.map((E) => a[E][lt.SPATIAL_CHANNEL_WINDOW] || [0, 255]), x = u ? [
    // Layer visible AND channel visible
    h && !0,
    h && !0,
    h && !0
  ] : i.map((E) => (
    // Layer visible AND channel visible
    h && a[E][lt.SPATIAL_CHANNEL_VISIBLE]
  )), b = u ? [
    // Layer visible AND channel visible
    h && !0,
    h && !0,
    h && !0
  ] : i.map((E) => (
    // Layer visible AND channel visible
    h && o.getChannelIndex(a[E][lt.SPATIAL_TARGET_C])
  )), y = o.getAutoTargetResolution(), v = e[lt.SPATIAL_TARGET_RESOLUTION], _ = v === null || Number.isNaN(v) ? y : v, w = n.image.loaders[0].channels;
  let S = e[lt.SPATIAL_SLICE_X], A = e[lt.SPATIAL_SLICE_Y], C = e[lt.SPATIAL_SLICE_Z];
  return S = S !== null ? S : new Ee(-1, 1e5), A = A !== null ? A : new Ee(-1, 1e5), C = C !== null ? C : new Ee(-1, 1e5), {
    channelsVisible: x,
    allChannels: w,
    channelTargetC: b,
    resolution: _,
    data: s,
    colors: g,
    contrastLimits: p,
    is3dMode: l,
    renderingMode: d,
    layerTransparency: m,
    xSlice: S,
    ySlice: A,
    zSlice: C
  };
}
function vd(c, e, i, a, n) {
  const { images: t = {}, imageLayerScopes: r, imageLayerCoordination: s, imageChannelScopesByLayer: o, imageChannelCoordination: l } = c, u = r[0], f = o[u], d = s[0][u], h = l[0][u], { channelsVisible: m, allChannels: g, channelTargetC: p, resolution: x, data: b, colors: y, contrastLimits: v, is3dMode: _, renderingMode: w, layerTransparency: S, xSlice: A, ySlice: C, zSlice: E } = gd(u, d, f, h, t[u], c);
  return p !== null && (e.channelTargetC.length !== 0 && (e.channelTargetC.toString() !== p.toString() || e.resolution.toString() !== x.toString()) ? a || n(!0) : (e.channelsVisible.toString() !== m.toString() || e.colors.toString() !== y.toString() || e.is3dMode !== _ || e.contrastLimits.toString() !== v.toString() || e.renderingMode.toString() !== w.toString() || e.layerTransparency.toString() !== S.toString() || e.xSlice.toString() !== A.toString() || e.ySlice.toString() !== C.toString() || e.zSlice.toString() !== E.toString()) && (i({
    channelsVisible: m,
    allChannels: g,
    channelTargetC: p,
    resolution: x,
    data: b,
    colors: y,
    contrastLimits: v,
    is3dMode: _,
    renderingMode: w,
    layerTransparency: S,
    xSlice: A,
    ySlice: C,
    zSlice: E
  }), n(!1))), {
    images: t,
    layerScope: u,
    imageLayerScopes: r,
    imageLayerCoordination: s,
    imageChannelScopesByLayer: o,
    imageChannelCoordination: l,
    channelsVisible: m,
    allChannels: g,
    channelTargetC: p,
    resolution: x,
    data: b,
    colors: y,
    contrastLimits: v,
    is3dMode: _,
    renderingMode: w,
    layerTransparency: S,
    xSlice: A,
    ySlice: C,
    zSlice: E
  };
}
function Or(c, e) {
  const [i, a] = e;
  return (c - i) / Math.sqrt(a ** 2 - i ** 2);
}
function yd(c, e, i, a, n, t, r, s, o, l, u, f, d) {
  c.boxSize.value.set(i.xLength, i.yLength, i.zLength), c.volumeTex.value = e.length > 0 ? e[0] : null, c.volumeTex2.value = e.length > 1 ? e[1] : null, c.volumeTex3.value = e.length > 2 ? e[2] : null, c.volumeTex4.value = e.length > 3 ? e[3] : null, c.volumeTex5.value = e.length > 4 ? e[4] : null, c.volumeTex6.value = e.length > 5 ? e[5] : null, c.near.value = 0.1, c.far.value = 3e3, c.alphaScale.value = 1, c.dtScale.value = s, c.finalGamma.value = 4.5, c.volumeCount.value = e.length, c.u_size.value.set(i.xLength, i.yLength, i.zLength), c.u_stop_geom.value = null, c.u_window_size.value.set(0, 0), c.u_vol_scale.value.set(1 / i.xLength, 1 / i.yLength, 1 / i.zLength * 2), c.u_renderstyle.value = n, c.u_clim.value.set(t.length > 0 ? t[0][0] : null, t.length > 0 ? t[0][1] : null), c.u_clim2.value.set(t.length > 1 ? t[1][0] : null, t.length > 1 ? t[1][1] : null), c.u_clim3.value.set(t.length > 2 ? t[2][0] : null, t.length > 2 ? t[2][1] : null), c.u_clim4.value.set(t.length > 3 ? t[3][0] : null, t.length > 3 ? t[3][1] : null), c.u_clim5.value.set(t.length > 4 ? t[4][0] : null, t.length > 4 ? t[4][1] : null), c.u_clim6.value.set(t.length > 5 ? t[5][0] : null, t.length > 5 ? t[5][1] : null), c.u_xClip.value.set(o[0] * (1 / f[0]) / d[0] * i.xLength, o[1] * (1 / f[0]) / d[0] * i.xLength), c.u_yClip.value.set(l[0] * (1 / f[1]) / d[1] * i.yLength, l[1] * (1 / f[1]) / d[1] * i.yLength), c.u_zClip.value.set(u[0] * (1 / f[2]) / d[2] * i.zLength, u[1] * (1 / f[1]) / d[2] * i.zLength), c.u_color.value.set(r.length > 0 ? r[0][0] : null, r.length > 0 ? r[0][1] : null, r.length > 0 ? r[0][2] : null), c.u_color2.value.set(r.length > 1 ? r[1][0] : null, r.length > 1 ? r[1][1] : null, r.length > 1 ? r[1][2] : null), c.u_color3.value.set(r.length > 2 ? r[2][0] : null, r.length > 2 ? r[2][1] : null, r.length > 2 ? r[2][2] : null), c.u_color4.value.set(r.length > 3 ? r[3][0] : null, r.length > 3 ? r[3][1] : null, r.length > 3 ? r[3][2] : null), c.u_color5.value.set(r.length > 4 ? r[4][0] : null, r.length > 4 ? r[4][1] : null, r.length > 4 ? r[4][2] : null), c.u_color6.value.set(r.length > 5 ? r[5][0] : null, r.length > 5 ? r[5][1] : null, r.length > 5 ? r[5][2] : null);
}
function Ds(c, e, i, a, n, t, r, s, o, l, u, f, d, h) {
  const m = [], g = [], p = [];
  let x = null, b = s;
  if (b == null || !Array.isArray(b) || b.length < 3)
    b = [
      { size: b?.[0]?.size ?? 1 },
      { size: b?.[1]?.size ?? 1 },
      { size: b?.[2]?.size ?? 1 }
    ];
  else
    for (let w = 0; w < b.length; w++)
      (!b[w] || b[w].size === void 0 || b[w].size === null) && (b[w] = { size: 1 });
  if (e.forEach((w, S) => {
    i[S] && (x = c.get(w), m.push(n.get(w)), g.push([a[S][0] / 255, a[S][1] / 255, a[S][2] / 255]), t[S][0] === 0 && t[S][1] === 255 ? p.push([
      Or(r.get(w)[0], r.get(w)),
      Or(r.get(w)[1], r.get(w))
    ]) : p.push([
      Or(t[S][0], r.get(w)),
      Or(t[S][1], r.get(w))
    ]));
  }), x === null)
    return null;
  const y = {}, v = pd, _ = jr.clone(v.uniforms);
  return yd(_, m, x, y, o, p, g, l, u, f, d, [b[0].size, b[1].size, b[2] ? b[2].size : 1], h), [
    _,
    v,
    [1, b[1].size / b[0].size, b[2] ? b[2].size / b[0].size : 1],
    [x.xLength, x.yLength, x.zLength],
    [1, x.yLength / x.xLength, x.zLength / x.xLength]
  ];
}
const xd = {
  Uint8: Uint8Array,
  Uint16: Uint16Array,
  Uint32: Uint32Array,
  Int8: Int8Array,
  Int16: Int16Array,
  Int32: Int32Array,
  Float32: Float32Array,
  Float64: Float64Array
};
async function bd({ source: c, selection: e, onUpdate: i = () => {
}, downsampleDepth: a = 1, signal: n }) {
  const { shape: t, labels: r, dtype: s } = c, { height: o, width: l } = Ll(c), u = t[r.indexOf("z")], f = Math.max(1, Math.floor(u / a)), d = o * l, h = xd[s], m = new h(d * f);
  return await Promise.all(new Array(f).fill(0).map(async (g, p) => {
    const x = {
      ...e,
      z: p * a
    }, { data: b } = await c.getRaster({
      selection: x,
      signal: n
    });
    let y = 0;
    for (i({ z: p, total: f, progress: 0.5 }); y < d; ) {
      const v = p * d + (d - y - 1), _ = (l - y - 1) % l + l * Math.floor(y / l);
      m[v] = b[_], y += 1;
    }
    i({ z: p, total: f, progress: 1 });
  })), {
    data: m,
    height: o,
    width: l,
    depth: f
  };
}
function _d(c, e, i) {
  return bd({
    source: i[e],
    selection: { t: 0, c },
    // corresponds to the first channel of the first timepoint
    downsampleDepth: 2 ** e
  });
}
function Sd(c) {
  const e = new hd();
  return e.xLength = c.width, e.yLength = c.height, e.zLength = c.depth, e.data = c.data, e;
}
function wd(c) {
  const e = new El(c.data, c.xLength, c.yLength, c.zLength);
  return e.format = Cl, e.type = Ml, e.generateMipmaps = !1, e.minFilter = An, e.magFilter = An, e.needsUpdate = !0, e;
}
function Td(c) {
  const { x: e, y: i, z: a } = c?.meta?.physicalSizes ?? {};
  return [e, i, a];
}
function Ad(c) {
  const [e, i] = c.computeMinMax(), a = new Float32Array(c.data.length);
  for (let n = 0; n < c.data.length; n++)
    a[n] = (c.data[n] - e) / Math.sqrt(i ** 2 - e ** 2);
  return a;
}
async function Ed(c, e, i, a, n, t, r) {
  let s = null, o = null;
  const { shape: l, labels: u } = i[0], f = c.filter((h) => !a.has(h) || e !== r), d = await Promise.all(f.map((h) => _d(h, e, i)));
  return f.forEach((h, m) => {
    const g = d[m];
    s = Sd(g);
    const p = s.computeMinMax();
    s.data = Ad(s), a.set(h, s), n.set(h, wd(s)), t.set(h, p), o = Td(i[e]);
  }), [
    a,
    n,
    t,
    o,
    [l[u.indexOf("x")], l[u.indexOf("y")], l[u.indexOf("z")]]
  ];
}
function Cd(c) {
  const e = it(null), i = it(null), [a, n] = rt(!1), [t, r] = rt(!1), [s, o] = rt(null), [l, u] = rt([1, 1, 1]), [f, d] = rt({
    uniforms: null,
    shader: null,
    meshScale: null,
    geometrySize: null,
    boxSize: null
  }), [h, m] = rt({
    volumes: /* @__PURE__ */ new Map(),
    textures: /* @__PURE__ */ new Map(),
    volumeMinMax: /* @__PURE__ */ new Map(),
    scale: null,
    resolution: null,
    originalScale: null
  }), [g, p] = rt({
    channelsVisible: [],
    allChannels: [],
    channelTargetC: [],
    resolution: null,
    data: null,
    colors: [],
    contrastLimits: [],
    is3dMode: !1,
    renderingMode: null,
    layerTransparency: 1
  }), [x, b] = rt({
    visible: !0,
    color: [1, 1, 1],
    opacity: 1,
    multiVisible: "",
    multiOpacity: "",
    multiColor: "",
    data: null,
    obsSets: []
  }), { images: y, layerScope: v, channelsVisible: _, allChannels: w, channelTargetC: S, resolution: A, data: C, colors: E, contrastLimits: F, is3dMode: T, renderingMode: L, layerTransparency: U, xSlice: O, ySlice: N, zSlice: J } = vd(c, g, p, t, r), { obsSegmentations: Q, onEntitySelected: j, segmentationLayerCoordination: z, segmentationChannelCoordination: M, segmentationChannelScopesByLayer: P } = c;
  let I = () => {
  };
  const B = [];
  if (M[0][v] !== void 0) {
    const R = M[0][v][v], { setObsHighlight: D } = M[1][v][v];
    I = D;
    const G = M[0][v][v].additionalObsSets;
    G !== null && R.obsSetSelection.forEach((Z) => {
      const K = Z[1];
      G.tree[0].children.forEach((H) => {
        H.name === K && H.set.forEach(([ee]) => {
          const te = { name: "", id: "", color: [255, 255, 255] };
          te.name = K, te.id = ee, R.obsSetColor.forEach(($) => {
            $.path[1] === K && (te.color = $.color);
          }), B.push(te);
        });
      });
    }), R.obsHighlight !== null && B.push({ name: "", id: R.obsHighlight, color: [255, 34, 0] });
  }
  if (Q?.[v]?.obsSegmentations && s == null) {
    const { scene: R, sceneOptions: D } = Q[v].obsSegmentations;
    if (R?.children) {
      const G = new Ul(), Z = new rn();
      Z.userData.name = "finalPass", R.children.forEach((H) => {
        let ee = H;
        ee.material === void 0 && (ee = H.children[0]), (ee.material instanceof Dt || ee.material instanceof Vt) && (ee.material = new io());
        let te = ee.name.replace("mesh_", "").replace("mesh", "").replace("glb", "").replace("_dec", "").replace("_Decobj", "").replace("obj", "").replace("_DEc", "").replace(".", "").replace("_Dec", "");
        te.includes("_") && (te = te.split("_")[0]), ee.name = te, ee.userData.name = te, ee.userData.layerScope = v, ee.material.transparent = !0, ee.material.writeDepthTexture = !0, ee.material.depthTest = !0, ee.material.depthWrite = !0, ee.material.needsUpdate = !0, ee.material.side = D?.materialSide === "back" ? Xs : En;
        const $ = ee.clone();
        $.geometry = ee.geometry.clone(), $.geometry.translate(D?.targetX ?? 0, D?.targetY ?? 0, D?.targetZ ?? 0), $.geometry.scale(D?.scaleX ?? 1, D?.scaleY ?? 1, D?.scaleZ ?? 1), $.geometry.rotateX(D?.rotationX ?? 0), $.geometry.rotateY(D?.rotationY ?? 0), $.geometry.rotateZ(D?.rotationZ ?? 0);
        const re = ee.clone();
        re.material = ee.material.clone(), re.geometry = $.geometry.clone(), Z.add(re);
      }), G.add(Z), G.scale.set(D?.sceneScaleX ?? 1, D?.sceneScaleY ?? 1, D?.sceneScaleZ ?? 1);
      const K = [
        D?.sceneScaleX ?? 1,
        D?.sceneScaleY ?? 1,
        D?.sceneScaleZ ?? 1
      ];
      u(K), G.rotateX(D?.sceneRotationX ?? 0), G.rotateY(D?.sceneRotationY ?? 0), G.rotateZ(D?.sceneRotationZ ?? 0), o(G);
    }
  }
  if (M[0] !== void 0 && M[0][v] !== void 0) {
    const R = M[0][v][v];
    let D = "";
    B.forEach((Z) => {
      D += `${Z.id};${Z.color.toString()};${Z.name}`;
    });
    let G = "";
    if (x.obsSets.forEach((Z) => {
      G += `${Z.id};${Z.color.toString()};${Z.name}`;
    }), P[v].length > 1) {
      let Z = "", K = "", H = "", ee = !1, te = 0;
      P[v].forEach(($) => {
        const re = M[0][v][$];
        Z += `${re.spatialChannelColor.toString()};`, K += `${re.spatialChannelOpacity};`, H += `${re.spatialChannelVisible};`, ee |= re.spatialChannelVisible, te += re.spatialChannelOpacity;
      }), (Z !== x.multiColor || K !== x.multiOpacity || H !== x.multiVisible) && b({
        color: R.spatialChannelColor,
        opacity: te,
        visible: ee,
        multiColor: Z,
        multiVisible: H,
        multiOpacity: K,
        data: Q,
        obsSets: B
      });
    } else (R.spatialChannelColor.toString() !== x.color.toString() || R.spatialChannelVisible !== x.visible || R.spatialChannelOpacity !== x.opacity || D !== G) && b({
      color: R.spatialChannelColor,
      opacity: R.spatialChannelOpacity,
      visible: R.spatialChannelVisible,
      multiColor: "",
      multiVisible: "",
      multiOpacity: "",
      data: Q,
      obsSets: B
    });
  }
  if (Zn(() => {
    if (s !== null) {
      let R = 0, D = 0;
      for (let G = 0; G < s.children.length; G++)
        s.children[G].userData.name === "finalPass" ? D = G : R = G;
      s.children[D].children.forEach((G, Z) => {
        let { color: K } = x;
        const H = G.userData.name;
        if (x.obsSets.forEach((ee) => {
          ee.id === H && (K = ee.color);
        }), P[v].length > 1)
          P[v].forEach((ee) => {
            const te = M[0][v][ee];
            te.spatialTargetC === H && (G.material.color.r = te.spatialChannelColor[0] / 255, G.material.color.g = te.spatialChannelColor[1] / 255, G.material.color.b = te.spatialChannelColor[2] / 255, G.material.opacity = te.spatialChannelOpacity, G.visible = te.spatialChannelVisible, G.material.needsUpdate = !0, G.userData.layerScope = v, G.userData.channelScope = ee, s.children[R].children[Z].material.needsUpdate = !0);
          });
        else {
          G.material.color.r = K[0] / 255, G.material.color.g = K[1] / 255, G.material.color.b = K[2] / 255, G.material.opacity = x.opacity, G.material.visible = x.visible, G.material.needsUpdate = !0, G.userData.layerScope = v;
          const ee = Object.keys(M[0][v])?.[0];
          G.userData.channelScope = ee;
        }
      });
    }
  }, [x, s]), y[v]?.image?.instance?.getData() !== void 0 && !t && !a && F !== null && F[0][1] !== 255 && T && (r(!0), n(!0)), Zn(() => {
    const R = async () => {
      const D = await Ed(S, A, C, h.volumes, h.textures, h.volumeMinMax, h.resolution);
      if (D[0] !== null)
        if (m({
          resolution: A,
          volumes: D[0],
          textures: D[1],
          volumeMinMax: D[2],
          scale: D[3] !== null ? D[3] : h.scale,
          originalScale: D[4]
        }), !f.uniforms || !f.shader) {
          const G = Ds(D[0], S, _, E, D[1], F, D[2], D[3], L, U, O, N, J, D[4]);
          G !== null && d({
            uniforms: G[0],
            shader: G[1],
            meshScale: G[2],
            geometrySize: G[3],
            boxSize: G[4]
          });
        } else
          p({
            channelsVisible: _,
            allChannels: w,
            channelTargetC: S,
            resolution: A,
            data: C,
            colors: E,
            contrastLimits: F,
            is3dMode: T,
            renderingMode: L,
            layerTransparency: U,
            xSlice: O,
            ySlice: N,
            zSlice: J
          });
    };
    t && (A !== g.resolution && e.current && (e.current.material.uniforms.volumeCount.value = 0, e.current.material.uniforms.volumeTex.value = null), R(), r(!1));
  }, [t]), Zn(() => {
    if (f.uniforms && f.shader) {
      const R = Ds(h.volumes, g.channelTargetC, g.channelsVisible, g.colors, h.textures, g.contrastLimits, h.volumeMinMax, h.scale, g.renderingMode, g.layerTransparency, g.xSlice, g.ySlice, g.zSlice, h.originalScale);
      if (R !== null) {
        let D = 0;
        g.channelsVisible.forEach((G) => {
          G && D++;
        }), r(!1), e?.current?.material?.uniforms && (e.current.material.uniforms.u_clim.value = R[0].u_clim.value, e.current.material.uniforms.u_clim2.value = R[0].u_clim2.value, e.current.material.uniforms.u_clim3.value = R[0].u_clim3.value, e.current.material.uniforms.u_clim4.value = R[0].u_clim4.value, e.current.material.uniforms.u_clim5.value = R[0].u_clim5.value, e.current.material.uniforms.u_clim6.value = R[0].u_clim6.value, e.current.material.uniforms.u_xClip.value = R[0].u_xClip.value, e.current.material.uniforms.u_yClip.value = R[0].u_yClip.value, e.current.material.uniforms.u_zClip.value = R[0].u_zClip.value, e.current.material.uniforms.u_color.value = R[0].u_color.value, e.current.material.uniforms.u_color2.value = R[0].u_color2.value, e.current.material.uniforms.u_color3.value = R[0].u_color3.value, e.current.material.uniforms.u_color4.value = R[0].u_color4.value, e.current.material.uniforms.u_color5.value = R[0].u_color5.value, e.current.material.uniforms.u_color6.value = R[0].u_color6.value, e.current.material.uniforms.volumeTex.value = R[0].volumeTex.value, e.current.material.uniforms.volumeTex2.value = R[0].volumeTex2.value, e.current.material.uniforms.volumeTex3.value = R[0].volumeTex3.value, e.current.material.uniforms.volumeTex4.value = R[0].volumeTex4.value, e.current.material.uniforms.volumeTex5.value = R[0].volumeTex5.value, e.current.material.uniforms.volumeTex6.value = R[0].volumeTex6.value, e.current.material.uniforms.volumeCount.value = D, e.current.material.uniforms.u_renderstyle.value = g.renderingMode, e.current.material.uniforms.dtScale.value = g.layerTransparency);
      } else e?.current?.material?.uniforms && (e.current.material.uniforms.volumeCount.value = 0, e.current.material.uniforms.volumeTex.value = null);
    }
  }, [g]), !g.is3dMode)
    return null;
  if (g.is3dMode && (!f.uniforms || !f.shader))
    return Qe("group", { children: [ge("ambientLight", {}), ge("pointLight", { position: [10, 10, 10] }), ge(va, { color: "white", scale: 20, fontWeight: 1e3, children: "Loading ..." })] });
  const X = {
    segmentationGroup: s,
    segmentationSettings: x,
    segmentationSceneScale: l,
    renderingSettings: f,
    materialRef: e,
    highlightEntity: j,
    setObsHighlight: I
  };
  return Qe("group", { children: [ge(Xc, {}), ge(Qc, {}), ge(ud, {}), ge(dd, {}), ge(fd, { ...X }), ge(Ia, { ref: i, enableDamping: !1, dampingFactor: 0, zoomDampingFactor: 0, smoothZoom: !1 })] });
}
const Fd = ka((c, e) => Qe("div", { style: { width: "100%", height: "100%" }, children: [ge(ao, { mode: "AR", sessionInit: { optionalFeatures: ["hand-tracking"] }, style: {
  border: "none",
  background: "rgba(0, 0, 0, 0.0)",
  zIndex: 1,
  position: "absolute"
}, children: (i) => i !== "unsupported" ? ge("div", { style: {
  border: "1px solid white",
  padding: "12px 24px",
  borderRadius: "4px",
  background: "rgba(0, 0, 0, 0.1)",
  color: "white",
  font: "normal 0.8125rem sans-serif",
  outline: "none",
  cursor: "pointer"
}, children: i === "entered" ? "Exit AR" : "Enter AR" }) : null }), ge(Ba, { style: { position: "absolute", top: 0, left: 0 }, camera: {
  fov: 50,
  up: [0, 1, 0],
  position: [0, 0, 800],
  near: 0.1,
  far: 3e3
}, gl: { antialias: !0, logarithmicDepthBuffer: !1 }, ref: e, children: ge(Hl, { children: ge(Cd, { ...c }) }) })] }));
export {
  Fd as SpatialWrapper
};
