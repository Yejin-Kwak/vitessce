import * as et from "react";
import hc, { useState as Wv, useRef as $s, useEffect as sn, useMemo as Pv } from "react";
import { aM as Fv, aN as No, aO as wv, aP as Iv, aQ as go, W as uu, K as iu, aB as $v, aR as wi, aS as kv, aT as tp, aU as ep, aV as lp, aW as Mo, aX as ap, aY as np, aZ as ks, C as up, aK as ip, aF as cp, V as de, e as Wt, a_ as fp, a$ as sp, b0 as op, b1 as to, Q as eo, b2 as Ma, b3 as Oa, av as mp, ar as vp, aj as pp } from "./index-D_VyYzil.js";
import { jsx as Pt, Fragment as dp } from "react/jsx-runtime";
var Ii = { exports: {} }, el = {};
/**
 * @license React
 * react-reconciler-constants.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var lo;
function rp() {
  return lo || (lo = 1, el.ConcurrentRoot = 1, el.ContinuousEventPriority = 8, el.DefaultEventPriority = 32, el.DiscreteEventPriority = 2, el.IdleEventPriority = 268435456, el.LegacyRoot = 0, el.NoEventPriority = 0), el;
}
var ao;
function hp() {
  return ao || (ao = 1, Ii.exports = rp()), Ii.exports;
}
var cu = hp(), $i = { exports: {} }, ki = {};
/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var no;
function yp() {
  if (no) return ki;
  no = 1;
  var c = hc, i = Fv();
  function o(j, T) {
    return j === T && (j !== 0 || 1 / j === 1 / T) || j !== j && T !== T;
  }
  var f = typeof Object.is == "function" ? Object.is : o, m = i.useSyncExternalStore, N = c.useRef, R = c.useEffect, S = c.useMemo, y = c.useDebugValue;
  return ki.useSyncExternalStoreWithSelector = function(j, T, g, _, U) {
    var X = N(null);
    if (X.current === null) {
      var W = { hasValue: !1, value: null };
      X.current = W;
    } else W = X.current;
    X = S(
      function() {
        function M(H) {
          if (!z) {
            if (z = !0, Z = H, H = _(H), U !== void 0 && W.hasValue) {
              var it = W.value;
              if (U(it, H))
                return V = it;
            }
            return V = H;
          }
          if (it = V, f(Z, H)) return it;
          var lt = _(H);
          return U !== void 0 && U(it, lt) ? (Z = H, it) : (Z = H, V = lt);
        }
        var z = !1, Z, V, Q = g === void 0 ? null : g;
        return [
          function() {
            return M(T());
          },
          Q === null ? void 0 : function() {
            return M(Q());
          }
        ];
      },
      [T, g, _, U]
    );
    var P = m(j, X[0], X[1]);
    return R(
      function() {
        W.hasValue = !0, W.value = P;
      },
      [P]
    ), y(P), P;
  }, ki;
}
var uo;
function Ep() {
  return uo || (uo = 1, $i.exports = yp()), $i.exports;
}
var Sp = Ep();
const bp = /* @__PURE__ */ No(Sp), { useSyncExternalStoreWithSelector: zp } = bp, Tp = (c) => c;
function Np(c, i = Tp, o) {
  const f = zp(
    c.subscribe,
    c.getState,
    c.getInitialState,
    i,
    o
  );
  return hc.useDebugValue(f), f;
}
const io = (c, i) => {
  const o = wv(c), f = (m, N = i) => Np(o, m, N);
  return Object.assign(f, o), f;
}, Oo = (c, i) => c ? io(c, i) : io;
var tc = { exports: {} }, ec = { exports: {} }, lc = { exports: {} }, ac = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var co;
function gp() {
  return co || (co = 1, function(c) {
    function i(C, G) {
      var x = C.length;
      C.push(G);
      t: for (; 0 < x; ) {
        var w = x - 1 >>> 1, st = C[w];
        if (0 < m(st, G))
          C[w] = G, C[x] = st, x = w;
        else break t;
      }
    }
    function o(C) {
      return C.length === 0 ? null : C[0];
    }
    function f(C) {
      if (C.length === 0) return null;
      var G = C[0], x = C.pop();
      if (x !== G) {
        C[0] = x;
        t: for (var w = 0, st = C.length, nt = st >>> 1; w < nt; ) {
          var vt = 2 * (w + 1) - 1, gt = C[vt], pt = vt + 1, Vt = C[pt];
          if (0 > m(gt, x))
            pt < st && 0 > m(Vt, gt) ? (C[w] = Vt, C[pt] = x, w = pt) : (C[w] = gt, C[vt] = x, w = vt);
          else if (pt < st && 0 > m(Vt, x))
            C[w] = Vt, C[pt] = x, w = pt;
          else break t;
        }
      }
      return G;
    }
    function m(C, G) {
      var x = C.sortIndex - G.sortIndex;
      return x !== 0 ? x : C.id - G.id;
    }
    if (c.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var N = performance;
      c.unstable_now = function() {
        return N.now();
      };
    } else {
      var R = Date, S = R.now();
      c.unstable_now = function() {
        return R.now() - S;
      };
    }
    var y = [], j = [], T = 1, g = null, _ = 3, U = !1, X = !1, W = !1, P = typeof setTimeout == "function" ? setTimeout : null, M = typeof clearTimeout == "function" ? clearTimeout : null, z = typeof setImmediate < "u" ? setImmediate : null;
    function Z(C) {
      for (var G = o(j); G !== null; ) {
        if (G.callback === null) f(j);
        else if (G.startTime <= C)
          f(j), G.sortIndex = G.expirationTime, i(y, G);
        else break;
        G = o(j);
      }
    }
    function V(C) {
      if (W = !1, Z(C), !X)
        if (o(y) !== null)
          X = !0, yt();
        else {
          var G = o(j);
          G !== null && jt(V, G.startTime - C);
        }
    }
    var Q = !1, H = -1, it = 5, lt = -1;
    function $() {
      return !(c.unstable_now() - lt < it);
    }
    function B() {
      if (Q) {
        var C = c.unstable_now();
        lt = C;
        var G = !0;
        try {
          t: {
            X = !1, W && (W = !1, M(H), H = -1), U = !0;
            var x = _;
            try {
              e: {
                for (Z(C), g = o(y); g !== null && !(g.expirationTime > C && $()); ) {
                  var w = g.callback;
                  if (typeof w == "function") {
                    g.callback = null, _ = g.priorityLevel;
                    var st = w(
                      g.expirationTime <= C
                    );
                    if (C = c.unstable_now(), typeof st == "function") {
                      g.callback = st, Z(C), G = !0;
                      break e;
                    }
                    g === o(y) && f(y), Z(C);
                  } else f(y);
                  g = o(y);
                }
                if (g !== null) G = !0;
                else {
                  var nt = o(j);
                  nt !== null && jt(
                    V,
                    nt.startTime - C
                  ), G = !1;
                }
              }
              break t;
            } finally {
              g = null, _ = x, U = !1;
            }
            G = void 0;
          }
        } finally {
          G ? at() : Q = !1;
        }
      }
    }
    var at;
    if (typeof z == "function")
      at = function() {
        z(B);
      };
    else if (typeof MessageChannel < "u") {
      var It = new MessageChannel(), F = It.port2;
      It.port1.onmessage = B, at = function() {
        F.postMessage(null);
      };
    } else
      at = function() {
        P(B, 0);
      };
    function yt() {
      Q || (Q = !0, at());
    }
    function jt(C, G) {
      H = P(function() {
        C(c.unstable_now());
      }, G);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(C) {
      C.callback = null;
    }, c.unstable_continueExecution = function() {
      X || U || (X = !0, yt());
    }, c.unstable_forceFrameRate = function(C) {
      0 > C || 125 < C ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : it = 0 < C ? Math.floor(1e3 / C) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return _;
    }, c.unstable_getFirstCallbackNode = function() {
      return o(y);
    }, c.unstable_next = function(C) {
      switch (_) {
        case 1:
        case 2:
        case 3:
          var G = 3;
          break;
        default:
          G = _;
      }
      var x = _;
      _ = G;
      try {
        return C();
      } finally {
        _ = x;
      }
    }, c.unstable_pauseExecution = function() {
    }, c.unstable_requestPaint = function() {
    }, c.unstable_runWithPriority = function(C, G) {
      switch (C) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          C = 3;
      }
      var x = _;
      _ = C;
      try {
        return G();
      } finally {
        _ = x;
      }
    }, c.unstable_scheduleCallback = function(C, G, x) {
      var w = c.unstable_now();
      switch (typeof x == "object" && x !== null ? (x = x.delay, x = typeof x == "number" && 0 < x ? w + x : w) : x = w, C) {
        case 1:
          var st = -1;
          break;
        case 2:
          st = 250;
          break;
        case 5:
          st = 1073741823;
          break;
        case 4:
          st = 1e4;
          break;
        default:
          st = 5e3;
      }
      return st = x + st, C = {
        id: T++,
        callback: G,
        priorityLevel: C,
        startTime: x,
        expirationTime: st,
        sortIndex: -1
      }, x > w ? (C.sortIndex = x, i(j, C), o(y) === null && C === o(j) && (W ? (M(H), H = -1) : W = !0, jt(V, x - w))) : (C.sortIndex = st, i(y, C), X || U || (X = !0, yt())), C;
    }, c.unstable_shouldYield = $, c.unstable_wrapCallback = function(C) {
      var G = _;
      return function() {
        var x = _;
        _ = G;
        try {
          return C.apply(this, arguments);
        } finally {
          _ = x;
        }
      };
    };
  }(ac)), ac;
}
var fo;
function _o() {
  return fo || (fo = 1, lc.exports = gp()), lc.exports;
}
/**
 * @license React
 * react-reconciler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var so;
function Mp() {
  return so || (so = 1, function(c) {
    c.exports = function(i) {
      function o(t, e, l, a) {
        return new om(t, e, l, a);
      }
      function f() {
      }
      function m(t) {
        var e = "https://react.dev/errors/" + t;
        if (1 < arguments.length) {
          e += "?args[]=" + encodeURIComponent(arguments[1]);
          for (var l = 2; l < arguments.length; l++)
            e += "&args[]=" + encodeURIComponent(arguments[l]);
        }
        return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
      }
      function N(t) {
        return t === null || typeof t != "object" ? null : (t = Es && t[Es] || t["@@iterator"], typeof t == "function" ? t : null);
      }
      function R(t) {
        if (t == null) return null;
        if (typeof t == "function")
          return t.$$typeof === hm ? null : t.displayName || t.name || null;
        if (typeof t == "string") return t;
        switch (t) {
          case ia:
            return "Fragment";
          case ua:
            return "Portal";
          case yi:
            return "Profiler";
          case rs:
            return "StrictMode";
          case Si:
            return "Suspense";
          case bi:
            return "SuspenseList";
        }
        if (typeof t == "object")
          switch (t.$$typeof) {
            case dl:
              return (t.displayName || "Context") + ".Provider";
            case hs:
              return (t._context.displayName || "Context") + ".Consumer";
            case Ei:
              var e = t.render;
              return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
            case zi:
              return e = t.displayName || null, e !== null ? e : R(t.type) || "Memo";
            case rl:
              e = t._payload, t = t._init;
              try {
                return R(t(e));
              } catch {
              }
          }
        return null;
      }
      function S(t) {
        if (Ti === void 0)
          try {
            throw Error();
          } catch (l) {
            var e = l.stack.trim().match(/\n( *(at )?)/);
            Ti = e && e[1] || "", Ss = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
          }
        return `
` + Ti + t + Ss;
      }
      function y(t, e) {
        if (!t || Ni) return "";
        Ni = !0;
        var l = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
          var a = {
            DetermineComponentFrameRoot: function() {
              try {
                if (e) {
                  var q = function() {
                    throw Error();
                  };
                  if (Object.defineProperty(q.prototype, "props", {
                    set: function() {
                      throw Error();
                    }
                  }), typeof Reflect == "object" && Reflect.construct) {
                    try {
                      Reflect.construct(q, []);
                    } catch (tt) {
                      var Y = tt;
                    }
                    Reflect.construct(t, [], q);
                  } else {
                    try {
                      q.call();
                    } catch (tt) {
                      Y = tt;
                    }
                    t.call(q.prototype);
                  }
                } else {
                  try {
                    throw Error();
                  } catch (tt) {
                    Y = tt;
                  }
                  (q = t()) && typeof q.catch == "function" && q.catch(function() {
                  });
                }
              } catch (tt) {
                if (tt && Y && typeof tt.stack == "string")
                  return [tt.stack, Y.stack];
              }
              return [null, null];
            }
          };
          a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
          var n = Object.getOwnPropertyDescriptor(
            a.DetermineComponentFrameRoot,
            "name"
          );
          n && n.configurable && Object.defineProperty(
            a.DetermineComponentFrameRoot,
            "name",
            { value: "DetermineComponentFrameRoot" }
          );
          var u = a.DetermineComponentFrameRoot(), s = u[0], v = u[1];
          if (s && v) {
            var r = s.split(`
`), b = v.split(`
`);
            for (n = a = 0; a < r.length && !r[a].includes("DetermineComponentFrameRoot"); )
              a++;
            for (; n < b.length && !b[n].includes(
              "DetermineComponentFrameRoot"
            ); )
              n++;
            if (a === r.length || n === b.length)
              for (a = r.length - 1, n = b.length - 1; 1 <= a && 0 <= n && r[a] !== b[n]; )
                n--;
            for (; 1 <= a && 0 <= n; a--, n--)
              if (r[a] !== b[n]) {
                if (a !== 1 || n !== 1)
                  do
                    if (a--, n--, 0 > n || r[a] !== b[n]) {
                      var A = `
` + r[a].replace(" at new ", " at ");
                      return t.displayName && A.includes("<anonymous>") && (A = A.replace("<anonymous>", t.displayName)), A;
                    }
                  while (1 <= a && 0 <= n);
                break;
              }
          }
        } finally {
          Ni = !1, Error.prepareStackTrace = l;
        }
        return (l = t ? t.displayName || t.name : "") ? S(l) : "";
      }
      function j(t) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            return S(t.type);
          case 16:
            return S("Lazy");
          case 13:
            return S("Suspense");
          case 19:
            return S("SuspenseList");
          case 0:
          case 15:
            return t = y(t.type, !1), t;
          case 11:
            return t = y(t.type.render, !1), t;
          case 1:
            return t = y(t.type, !0), t;
          default:
            return "";
        }
      }
      function T(t) {
        try {
          var e = "";
          do
            e += j(t), t = t.return;
          while (t);
          return e;
        } catch (l) {
          return `
Error generating stack: ` + l.message + `
` + l.stack;
        }
      }
      function g(t) {
        var e = t, l = t;
        if (t.alternate) for (; e.return; ) e = e.return;
        else {
          t = e;
          do
            e = t, (e.flags & 4098) !== 0 && (l = e.return), t = e.return;
          while (t);
        }
        return e.tag === 3 ? l : null;
      }
      function _(t) {
        if (g(t) !== t)
          throw Error(m(188));
      }
      function U(t) {
        var e = t.alternate;
        if (!e) {
          if (e = g(t), e === null) throw Error(m(188));
          return e !== t ? null : t;
        }
        for (var l = t, a = e; ; ) {
          var n = l.return;
          if (n === null) break;
          var u = n.alternate;
          if (u === null) {
            if (a = n.return, a !== null) {
              l = a;
              continue;
            }
            break;
          }
          if (n.child === u.child) {
            for (u = n.child; u; ) {
              if (u === l) return _(n), t;
              if (u === a) return _(n), e;
              u = u.sibling;
            }
            throw Error(m(188));
          }
          if (l.return !== a.return) l = n, a = u;
          else {
            for (var s = !1, v = n.child; v; ) {
              if (v === l) {
                s = !0, l = n, a = u;
                break;
              }
              if (v === a) {
                s = !0, a = n, l = u;
                break;
              }
              v = v.sibling;
            }
            if (!s) {
              for (v = u.child; v; ) {
                if (v === l) {
                  s = !0, l = u, a = n;
                  break;
                }
                if (v === a) {
                  s = !0, a = u, l = n;
                  break;
                }
                v = v.sibling;
              }
              if (!s) throw Error(m(189));
            }
          }
          if (l.alternate !== a) throw Error(m(190));
        }
        if (l.tag !== 3) throw Error(m(188));
        return l.stateNode.current === l ? t : e;
      }
      function X(t) {
        var e = t.tag;
        if (e === 5 || e === 26 || e === 27 || e === 6) return t;
        for (t = t.child; t !== null; ) {
          if (e = X(t), e !== null) return e;
          t = t.sibling;
        }
        return null;
      }
      function W(t) {
        var e = t.tag;
        if (e === 5 || e === 26 || e === 27 || e === 6) return t;
        for (t = t.child; t !== null; ) {
          if (t.tag !== 4 && (e = W(t), e !== null))
            return e;
          t = t.sibling;
        }
        return null;
      }
      function P(t) {
        return { current: t };
      }
      function M(t) {
        0 > fa || (t.current = Di[fa], Di[fa] = null, fa--);
      }
      function z(t, e) {
        fa++, Di[fa] = t.current, t.current = e;
      }
      function Z(t) {
        return t >>>= 0, t === 0 ? 32 : 31 - (Hv(t) / Uv | 0) | 0;
      }
      function V(t) {
        var e = t & 42;
        if (e !== 0) return e;
        switch (t & -t) {
          case 1:
            return 1;
          case 2:
            return 2;
          case 4:
            return 4;
          case 8:
            return 8;
          case 16:
            return 16;
          case 32:
            return 32;
          case 64:
            return 64;
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return t & 4194176;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
            return t & 62914560;
          case 67108864:
            return 67108864;
          case 134217728:
            return 134217728;
          case 268435456:
            return 268435456;
          case 536870912:
            return 536870912;
          case 1073741824:
            return 0;
          default:
            return t;
        }
      }
      function Q(t, e) {
        var l = t.pendingLanes;
        if (l === 0) return 0;
        var a = 0, n = t.suspendedLanes, u = t.pingedLanes, s = t.warmLanes;
        t = t.finishedLanes !== 0;
        var v = l & 134217727;
        return v !== 0 ? (l = v & ~n, l !== 0 ? a = V(l) : (u &= v, u !== 0 ? a = V(u) : t || (s = v & ~s, s !== 0 && (a = V(s))))) : (v = l & ~n, v !== 0 ? a = V(v) : u !== 0 ? a = V(u) : t || (s = l & ~s, s !== 0 && (a = V(s)))), a === 0 ? 0 : e !== 0 && e !== a && (e & n) === 0 && (n = a & -a, s = e & -e, n >= s || n === 32 && (s & 4194176) !== 0) ? e : a;
      }
      function H(t, e) {
        return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
      }
      function it(t, e) {
        switch (t) {
          case 1:
          case 2:
          case 4:
          case 8:
            return e + 250;
          case 16:
          case 32:
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return e + 5e3;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
            return -1;
          case 67108864:
          case 134217728:
          case 268435456:
          case 536870912:
          case 1073741824:
            return -1;
          default:
            return -1;
        }
      }
      function lt() {
        var t = Yn;
        return Yn <<= 1, (Yn & 4194176) === 0 && (Yn = 128), t;
      }
      function $() {
        var t = Bn;
        return Bn <<= 1, (Bn & 62914560) === 0 && (Bn = 4194304), t;
      }
      function B(t) {
        for (var e = [], l = 0; 31 > l; l++) e.push(t);
        return e;
      }
      function at(t, e) {
        t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
      }
      function It(t, e, l, a, n, u) {
        var s = t.pendingLanes;
        t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
        var v = t.entanglements, r = t.expirationTimes, b = t.hiddenUpdates;
        for (l = s & ~l; 0 < l; ) {
          var A = 31 - se(l), q = 1 << A;
          v[A] = 0, r[A] = -1;
          var Y = b[A];
          if (Y !== null)
            for (b[A] = null, A = 0; A < Y.length; A++) {
              var tt = Y[A];
              tt !== null && (tt.lane &= -536870913);
            }
          l &= ~q;
        }
        a !== 0 && F(t, a, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(s & ~e));
      }
      function F(t, e, l) {
        t.pendingLanes |= e, t.suspendedLanes &= ~e;
        var a = 31 - se(e);
        t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 4194218;
      }
      function yt(t, e) {
        var l = t.entangledLanes |= e;
        for (t = t.entanglements; l; ) {
          var a = 31 - se(l), n = 1 << a;
          n & e | t[a] & e && (t[a] |= e), l &= ~n;
        }
      }
      function jt(t) {
        return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
      }
      function C(t) {
        if (oe && typeof oe.onCommitFiberRoot == "function")
          try {
            oe.onCommitFiberRoot(
              wa,
              t,
              void 0,
              (t.current.flags & 128) === 128
            );
          } catch {
          }
      }
      function G(t) {
        if (typeof Bv == "function" && Qv(t), oe && typeof oe.setStrictMode == "function")
          try {
            oe.setStrictMode(wa, t);
          } catch {
          }
      }
      function x(t, e) {
        return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
      }
      function w(t, e) {
        if (typeof t == "object" && t !== null) {
          var l = Js.get(t);
          return l !== void 0 ? l : (e = {
            value: t,
            source: e,
            stack: T(e)
          }, Js.set(t, e), e);
        }
        return {
          value: t,
          source: e,
          stack: T(e)
        };
      }
      function st(t, e) {
        oa[ma++] = Vn, oa[ma++] = Xn, Xn = t, Vn = e;
      }
      function nt(t, e, l) {
        Se[be++] = Fe, Se[be++] = we, Se[be++] = Ql, Ql = t;
        var a = Fe;
        t = we;
        var n = 32 - se(a) - 1;
        a &= ~(1 << n), l += 1;
        var u = 32 - se(e) + n;
        if (30 < u) {
          var s = n - n % 5;
          u = (a & (1 << s) - 1).toString(32), a >>= s, n -= s, Fe = 1 << 32 - se(e) + n | l << n | a, we = u + t;
        } else
          Fe = 1 << u | l << n | a, we = t;
      }
      function vt(t) {
        t.return !== null && (st(t, 1), nt(t, 1, 0));
      }
      function gt(t) {
        for (; t === Xn; )
          Xn = oa[--ma], oa[ma] = null, Vn = oa[--ma], oa[ma] = null;
        for (; t === Ql; )
          Ql = Se[--be], Se[be] = null, we = Se[--be], Se[be] = null, Fe = Se[--be], Se[be] = null;
      }
      function pt(t, e) {
        z(yl, e), z(Ia, t), z(Gt, null), t = Sm(e), M(Gt), z(Gt, t);
      }
      function Vt() {
        M(Gt), M(Ia), M(yl);
      }
      function Xe(t) {
        t.memoizedState !== null && z(Zn, t);
        var e = Gt.current, l = bm(e, t.type);
        e !== l && (z(Ia, t), z(Gt, l));
      }
      function Fl(t) {
        Ia.current === t && (M(Gt), M(Ia)), Zn.current === t && (M(Zn), Pe ? Bl._currentValue = ca : Bl._currentValue2 = ca);
      }
      function Ve(t) {
        var e = Error(m(418, ""));
        throw al(w(e, t)), Ui;
      }
      function pn(t, e) {
        if (!ye) throw Error(m(175));
        pv(
          t.stateNode,
          t.type,
          t.memoizedProps,
          e,
          t
        ) || Ve(t);
      }
      function dn(t) {
        for (wt = t.return; wt; )
          switch (wt.tag) {
            case 3:
            case 27:
              qe = !0;
              return;
            case 5:
            case 13:
              qe = !1;
              return;
            default:
              wt = wt.return;
          }
      }
      function Ol(t) {
        if (!ye || t !== wt) return !1;
        if (!dt) return dn(t), dt = !0, !1;
        var e = !1;
        if (Jt ? t.tag !== 3 && t.tag !== 27 && (t.tag !== 5 || Cs(t.type) && !qn(t.type, t.memoizedProps)) && (e = !0) : t.tag !== 3 && (t.tag !== 5 || Cs(t.type) && !qn(t.type, t.memoizedProps)) && (e = !0), e && Lt && Ve(t), dn(t), t.tag === 13) {
          if (!ye) throw Error(m(316));
          if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(m(317));
          Lt = hv(t);
        } else
          Lt = wt ? Us(t.stateNode) : null;
        return !0;
      }
      function ll() {
        ye && (Lt = wt = null, dt = !1);
      }
      function al(t) {
        He === null ? He = [t] : He.push(t);
      }
      function _l() {
        for (var t = va, e = Ri = va = 0; e < t; ) {
          var l = ze[e];
          ze[e++] = null;
          var a = ze[e];
          ze[e++] = null;
          var n = ze[e];
          ze[e++] = null;
          var u = ze[e];
          if (ze[e++] = null, a !== null && n !== null) {
            var s = a.pending;
            s === null ? n.next = n : (n.next = s.next, s.next = n), a.pending = n;
          }
          u !== 0 && Ra(l, n, u);
        }
      }
      function wl(t, e, l, a) {
        ze[va++] = t, ze[va++] = e, ze[va++] = l, ze[va++] = a, Ri |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
      }
      function Ua(t, e, l, a) {
        return wl(t, e, l, a), Al(t);
      }
      function Me(t, e) {
        return wl(t, null, null, e), Al(t);
      }
      function Ra(t, e, l) {
        t.lanes |= l;
        var a = t.alternate;
        a !== null && (a.lanes |= l);
        for (var n = !1, u = t.return; u !== null; )
          u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
        n && e !== null && t.tag === 3 && (u = t.stateNode, n = 31 - se(l), u = u.hiddenUpdates, t = u[n], t === null ? u[n] = [e] : t.push(e), e.lane = l | 536870912);
      }
      function Al(t) {
        if (50 < cn)
          throw cn = 0, Fi = null, Error(m(185));
        for (var e = t.return; e !== null; )
          t = e, e = t.return;
        return t.tag === 3 ? t.stateNode : null;
      }
      function re(t) {
        t !== pa && t.next === null && (pa === null ? Gn = pa = t : pa = pa.next = t), Kn = !0, Ci || (Ci = !0, ru(rn));
      }
      function nl(t, e) {
        if (!qi && Kn) {
          qi = !0;
          do
            for (var l = !1, a = Gn; a !== null; ) {
              if (t !== 0) {
                var n = a.pendingLanes;
                if (n === 0) var u = 0;
                else {
                  var s = a.suspendedLanes, v = a.pingedLanes;
                  u = (1 << 31 - se(42 | t) + 1) - 1, u &= n & ~(s & ~v), u = u & 201326677 ? u & 201326677 | 1 : u ? u | 2 : 0;
                }
                u !== 0 && (l = !0, hn(a, u));
              } else
                u = mt, u = Q(
                  a,
                  a === zt ? u : 0
                ), (u & 3) === 0 || H(a, u) || (l = !0, hn(a, u));
              a = a.next;
            }
          while (l);
          qi = !1;
        }
      }
      function rn() {
        Kn = Ci = !1;
        var t = 0;
        da !== 0 && (Am() && (t = da), da = 0);
        for (var e = je(), l = null, a = Gn; a !== null; ) {
          var n = a.next, u = Il(a, e);
          u === 0 ? (a.next = null, l === null ? Gn = n : l.next = n, n === null && (pa = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (Kn = !0)), a = n;
        }
        nl(t);
      }
      function Il(t, e) {
        for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
          var s = 31 - se(u), v = 1 << s, r = n[s];
          r === -1 ? ((v & l) === 0 || (v & a) !== 0) && (n[s] = it(v, e)) : r <= e && (t.expiredLanes |= v), u &= ~v;
        }
        if (e = zt, l = mt, l = Q(
          t,
          t === e ? l : 0
        ), a = t.callbackNode, l === 0 || t === e && Tt === 2 || t.cancelPendingCommit !== null)
          return a !== null && a !== null && ji(a), t.callbackNode = null, t.callbackPriority = 0;
        if ((l & 3) === 0 || H(t, l)) {
          if (e = l & -l, e === t.callbackPriority) return e;
          switch (a !== null && ji(a), jt(l)) {
            case 2:
            case 8:
              l = qv;
              break;
            case 32:
              l = Hi;
              break;
            case 268435456:
              l = Yv;
              break;
            default:
              l = Hi;
          }
          return a = ul.bind(null, t), l = Qn(l, a), t.callbackPriority = e, t.callbackNode = l, e;
        }
        return a !== null && a !== null && ji(a), t.callbackPriority = 2, t.callbackNode = null, 2;
      }
      function ul(t, e) {
        var l = t.callbackNode;
        if (Cl() && t.callbackNode !== l)
          return null;
        var a = mt;
        return a = Q(
          t,
          t === zt ? a : 0
        ), a === 0 ? null : (Pf(t, a, e), Il(t, je()), t.callbackNode != null && t.callbackNode === l ? ul.bind(null, t) : null);
      }
      function hn(t, e) {
        if (Cl()) return null;
        Pf(t, e, !0);
      }
      function ru(t) {
        Cm ? qm(function() {
          (bt & 6) !== 0 ? Qn(xs, t) : t();
        }) : Qn(xs, t);
      }
      function $l() {
        return da === 0 && (da = lt()), da;
      }
      function Ca(t, e) {
        if ($a === null) {
          var l = $a = [];
          Yi = 0, ra = $l(), ha = {
            status: "pending",
            value: void 0,
            then: function(a) {
              l.push(a);
            }
          };
        }
        return Yi++, e.then(yn, yn), e;
      }
      function yn() {
        if (--Yi === 0 && $a !== null) {
          ha !== null && (ha.status = "fulfilled");
          var t = $a;
          $a = null, ra = 0, ha = null;
          for (var e = 0; e < t.length; e++) (0, t[e])();
        }
      }
      function hu(t, e) {
        var l = [], a = {
          status: "pending",
          value: null,
          reason: null,
          then: function(n) {
            l.push(n);
          }
        };
        return t.then(
          function() {
            a.status = "fulfilled", a.value = e;
            for (var n = 0; n < l.length; n++) (0, l[n])(e);
          },
          function(n) {
            for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
              (0, l[n])(void 0);
          }
        ), a;
      }
      function kl(t) {
        t.updateQueue = {
          baseState: t.memoizedState,
          firstBaseUpdate: null,
          lastBaseUpdate: null,
          shared: { pending: null, lanes: 0, hiddenCallbacks: null },
          callbacks: null
        };
      }
      function qa(t, e) {
        t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
          baseState: t.baseState,
          firstBaseUpdate: t.firstBaseUpdate,
          lastBaseUpdate: t.lastBaseUpdate,
          shared: t.shared,
          callbacks: null
        });
      }
      function Re(t) {
        return { lane: t, tag: 0, payload: null, callback: null, next: null };
      }
      function Oe(t, e, l) {
        var a = t.updateQueue;
        if (a === null) return null;
        if (a = a.shared, (bt & 2) !== 0) {
          var n = a.pending;
          return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = Al(t), Ra(t, null, l), e;
        }
        return wl(t, a, e, l), Al(t);
      }
      function Ze(t, e, l) {
        if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194176) !== 0)) {
          var a = e.lanes;
          a &= t.pendingLanes, l |= a, e.lanes = l, yt(t, l);
        }
      }
      function d(t, e) {
        var l = t.updateQueue, a = t.alternate;
        if (a !== null && (a = a.updateQueue, l === a)) {
          var n = null, u = null;
          if (l = l.firstBaseUpdate, l !== null) {
            do {
              var s = {
                lane: l.lane,
                tag: l.tag,
                payload: l.payload,
                callback: null,
                next: null
              };
              u === null ? n = u = s : u = u.next = s, l = l.next;
            } while (l !== null);
            u === null ? n = u = e : u = u.next = e;
          } else n = u = e;
          l = {
            baseState: a.baseState,
            firstBaseUpdate: n,
            lastBaseUpdate: u,
            shared: a.shared,
            callbacks: a.callbacks
          }, t.updateQueue = l;
          return;
        }
        t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e;
      }
      function D() {
        if (Bi) {
          var t = ha;
          if (t !== null) throw t;
        }
      }
      function J(t, e, l, a) {
        Bi = !1;
        var n = t.updateQueue;
        El = !1;
        var u = n.firstBaseUpdate, s = n.lastBaseUpdate, v = n.shared.pending;
        if (v !== null) {
          n.shared.pending = null;
          var r = v, b = r.next;
          r.next = null, s === null ? u = b : s.next = b, s = r;
          var A = t.alternate;
          A !== null && (A = A.updateQueue, v = A.lastBaseUpdate, v !== s && (v === null ? A.firstBaseUpdate = b : v.next = b, A.lastBaseUpdate = r));
        }
        if (u !== null) {
          var q = n.baseState;
          s = 0, A = b = r = null, v = u;
          do {
            var Y = v.lane & -536870913, tt = Y !== v.lane;
            if (tt ? (mt & Y) === Y : (a & Y) === Y) {
              Y !== 0 && Y === ra && (Bi = !0), A !== null && (A = A.next = {
                lane: 0,
                tag: v.tag,
                payload: v.payload,
                callback: null,
                next: null
              });
              t: {
                var ge = t, fn = v;
                Y = e;
                var Wl = l;
                switch (fn.tag) {
                  case 1:
                    if (ge = fn.payload, typeof ge == "function") {
                      q = ge.call(
                        Wl,
                        q,
                        Y
                      );
                      break t;
                    }
                    q = ge;
                    break t;
                  case 3:
                    ge.flags = ge.flags & -65537 | 128;
                  case 0:
                    if (ge = fn.payload, Y = typeof ge == "function" ? ge.call(Wl, q, Y) : ge, Y == null) break t;
                    q = hi({}, q, Y);
                    break t;
                  case 2:
                    El = !0;
                }
              }
              Y = v.callback, Y !== null && (t.flags |= 64, tt && (t.flags |= 8192), tt = n.callbacks, tt === null ? n.callbacks = [Y] : tt.push(Y));
            } else
              tt = {
                lane: Y,
                tag: v.tag,
                payload: v.payload,
                callback: v.callback,
                next: null
              }, A === null ? (b = A = tt, r = q) : A = A.next = tt, s |= Y;
            if (v = v.next, v === null) {
              if (v = n.shared.pending, v === null)
                break;
              tt = v, v = tt.next, tt.next = null, n.lastBaseUpdate = tt, n.shared.pending = null;
            }
          } while (!0);
          A === null && (r = q), n.baseState = r, n.firstBaseUpdate = b, n.lastBaseUpdate = A, u === null && (n.shared.lanes = 0), zl |= s, t.lanes = s, t.memoizedState = q;
        }
      }
      function ot(t, e) {
        if (typeof t != "function")
          throw Error(m(191, t));
        t.call(e);
      }
      function Ht(t, e) {
        var l = t.callbacks;
        if (l !== null)
          for (t.callbacks = null, t = 0; t < l.length; t++)
            ot(l[t], e);
      }
      function $t(t, e) {
        if (me(t, e)) return !0;
        if (typeof t != "object" || t === null || typeof e != "object" || e === null)
          return !1;
        var l = Object.keys(t), a = Object.keys(e);
        if (l.length !== a.length) return !1;
        for (a = 0; a < l.length; a++) {
          var n = l[a];
          if (!Xv.call(e, n) || !me(t[n], e[n]))
            return !1;
        }
        return !0;
      }
      function _e(t) {
        return t = t.status, t === "fulfilled" || t === "rejected";
      }
      function Ya() {
      }
      function Ba(t, e, l) {
        switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(Ya, Ya), e = l), e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, t === ka ? Error(m(483)) : t;
          default:
            if (typeof e.status == "string") e.then(Ya, Ya);
            else {
              if (t = zt, t !== null && 100 < t.shellSuspendCounter)
                throw Error(m(482));
              t = e, t.status = "pending", t.then(
                function(a) {
                  if (e.status === "pending") {
                    var n = e;
                    n.status = "fulfilled", n.value = a;
                  }
                },
                function(a) {
                  if (e.status === "pending") {
                    var n = e;
                    n.status = "rejected", n.reason = a;
                  }
                }
              );
            }
            switch (e.status) {
              case "fulfilled":
                return e.value;
              case "rejected":
                throw t = e.reason, t === ka ? Error(m(483)) : t;
            }
            throw ya = e, ka;
        }
      }
      function he() {
        if (ya === null) throw Error(m(459));
        var t = ya;
        return ya = null, t;
      }
      function kt(t) {
        var e = tn;
        return tn += 1, Ea === null && (Ea = []), Ba(Ea, t, e);
      }
      function Ae(t, e) {
        e = e.props.ref, t.ref = e !== void 0 ? e : null;
      }
      function Ce(t, e) {
        throw e.$$typeof === pm ? Error(m(525)) : (t = Object.prototype.toString.call(e), Error(
          m(
            31,
            t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
          )
        ));
      }
      function il(t) {
        var e = t._init;
        return e(t._payload);
      }
      function Dl(t) {
        function e(h, p) {
          if (t) {
            var E = h.deletions;
            E === null ? (h.deletions = [p], h.flags |= 16) : E.push(p);
          }
        }
        function l(h, p) {
          if (!t) return null;
          for (; p !== null; )
            e(h, p), p = p.sibling;
          return null;
        }
        function a(h) {
          for (var p = /* @__PURE__ */ new Map(); h !== null; )
            h.key !== null ? p.set(h.key, h) : p.set(h.index, h), h = h.sibling;
          return p;
        }
        function n(h, p) {
          return h = pl(h, p), h.index = 0, h.sibling = null, h;
        }
        function u(h, p, E) {
          return h.index = E, t ? (E = h.alternate, E !== null ? (E = E.index, E < p ? (h.flags |= 33554434, p) : E) : (h.flags |= 33554434, p)) : (h.flags |= 1048576, p);
        }
        function s(h) {
          return t && h.alternate === null && (h.flags |= 33554434), h;
        }
        function v(h, p, E, O) {
          return p === null || p.tag !== 6 ? (p = pi(E, h.mode, O), p.return = h, p) : (p = n(p, E), p.return = h, p);
        }
        function r(h, p, E, O) {
          var K = E.type;
          return K === ia ? A(
            h,
            p,
            E.props.children,
            O,
            E.key
          ) : p !== null && (p.elementType === K || typeof K == "object" && K !== null && K.$$typeof === rl && il(K) === p.type) ? (p = n(p, E.props), Ae(p, E), p.return = h, p) : (p = Un(
            E.type,
            E.key,
            E.props,
            null,
            h.mode,
            O
          ), Ae(p, E), p.return = h, p);
        }
        function b(h, p, E, O) {
          return p === null || p.tag !== 4 || p.stateNode.containerInfo !== E.containerInfo || p.stateNode.implementation !== E.implementation ? (p = di(E, h.mode, O), p.return = h, p) : (p = n(p, E.children || []), p.return = h, p);
        }
        function A(h, p, E, O, K) {
          return p === null || p.tag !== 7 ? (p = ql(
            E,
            h.mode,
            O,
            K
          ), p.return = h, p) : (p = n(p, E), p.return = h, p);
        }
        function q(h, p, E) {
          if (typeof p == "string" && p !== "" || typeof p == "number" || typeof p == "bigint")
            return p = pi(
              "" + p,
              h.mode,
              E
            ), p.return = h, p;
          if (typeof p == "object" && p !== null) {
            switch (p.$$typeof) {
              case Rn:
                return E = Un(
                  p.type,
                  p.key,
                  p.props,
                  null,
                  h.mode,
                  E
                ), Ae(E, p), E.return = h, E;
              case ua:
                return p = di(
                  p,
                  h.mode,
                  E
                ), p.return = h, p;
              case rl:
                var O = p._init;
                return p = O(p._payload), q(h, p, E);
            }
            if (Cn(p) || N(p))
              return p = ql(
                p,
                h.mode,
                E,
                null
              ), p.return = h, p;
            if (typeof p.then == "function")
              return q(h, kt(p), E);
            if (p.$$typeof === dl)
              return q(
                h,
                On(h, p),
                E
              );
            Ce(h, p);
          }
          return null;
        }
        function Y(h, p, E, O) {
          var K = p !== null ? p.key : null;
          if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
            return K !== null ? null : v(h, p, "" + E, O);
          if (typeof E == "object" && E !== null) {
            switch (E.$$typeof) {
              case Rn:
                return E.key === K ? r(h, p, E, O) : null;
              case ua:
                return E.key === K ? b(h, p, E, O) : null;
              case rl:
                return K = E._init, E = K(E._payload), Y(h, p, E, O);
            }
            if (Cn(E) || N(E))
              return K !== null ? null : A(h, p, E, O, null);
            if (typeof E.then == "function")
              return Y(
                h,
                p,
                kt(E),
                O
              );
            if (E.$$typeof === dl)
              return Y(
                h,
                p,
                On(h, E),
                O
              );
            Ce(h, E);
          }
          return null;
        }
        function tt(h, p, E, O, K) {
          if (typeof O == "string" && O !== "" || typeof O == "number" || typeof O == "bigint")
            return h = h.get(E) || null, v(p, h, "" + O, K);
          if (typeof O == "object" && O !== null) {
            switch (O.$$typeof) {
              case Rn:
                return h = h.get(
                  O.key === null ? E : O.key
                ) || null, r(p, h, O, K);
              case ua:
                return h = h.get(
                  O.key === null ? E : O.key
                ) || null, b(p, h, O, K);
              case rl:
                var Nt = O._init;
                return O = Nt(O._payload), tt(
                  h,
                  p,
                  E,
                  O,
                  K
                );
            }
            if (Cn(O) || N(O))
              return h = h.get(E) || null, A(p, h, O, K, null);
            if (typeof O.then == "function")
              return tt(
                h,
                p,
                E,
                kt(O),
                K
              );
            if (O.$$typeof === dl)
              return tt(
                h,
                p,
                E,
                On(p, O),
                K
              );
            Ce(p, O);
          }
          return null;
        }
        function ge(h, p, E, O) {
          for (var K = null, Nt = null, I = p, rt = p = 0, Xt = null; I !== null && rt < E.length; rt++) {
            I.index > rt ? (Xt = I, I = null) : Xt = I.sibling;
            var ht = Y(
              h,
              I,
              E[rt],
              O
            );
            if (ht === null) {
              I === null && (I = Xt);
              break;
            }
            t && I && ht.alternate === null && e(h, I), p = u(ht, p, rt), Nt === null ? K = ht : Nt.sibling = ht, Nt = ht, I = Xt;
          }
          if (rt === E.length)
            return l(h, I), dt && st(h, rt), K;
          if (I === null) {
            for (; rt < E.length; rt++)
              I = q(h, E[rt], O), I !== null && (p = u(
                I,
                p,
                rt
              ), Nt === null ? K = I : Nt.sibling = I, Nt = I);
            return dt && st(h, rt), K;
          }
          for (I = a(I); rt < E.length; rt++)
            Xt = tt(
              I,
              h,
              rt,
              E[rt],
              O
            ), Xt !== null && (t && Xt.alternate !== null && I.delete(
              Xt.key === null ? rt : Xt.key
            ), p = u(
              Xt,
              p,
              rt
            ), Nt === null ? K = Xt : Nt.sibling = Xt, Nt = Xt);
          return t && I.forEach(function(Nl) {
            return e(h, Nl);
          }), dt && st(h, rt), K;
        }
        function fn(h, p, E, O) {
          if (E == null) throw Error(m(151));
          for (var K = null, Nt = null, I = p, rt = p = 0, Xt = null, ht = E.next(); I !== null && !ht.done; rt++, ht = E.next()) {
            I.index > rt ? (Xt = I, I = null) : Xt = I.sibling;
            var Nl = Y(h, I, ht.value, O);
            if (Nl === null) {
              I === null && (I = Xt);
              break;
            }
            t && I && Nl.alternate === null && e(h, I), p = u(Nl, p, rt), Nt === null ? K = Nl : Nt.sibling = Nl, Nt = Nl, I = Xt;
          }
          if (ht.done)
            return l(h, I), dt && st(h, rt), K;
          if (I === null) {
            for (; !ht.done; rt++, ht = E.next())
              ht = q(h, ht.value, O), ht !== null && (p = u(
                ht,
                p,
                rt
              ), Nt === null ? K = ht : Nt.sibling = ht, Nt = ht);
            return dt && st(h, rt), K;
          }
          for (I = a(I); !ht.done; rt++, ht = E.next())
            ht = tt(
              I,
              h,
              rt,
              ht.value,
              O
            ), ht !== null && (t && ht.alternate !== null && I.delete(ht.key === null ? rt : ht.key), p = u(ht, p, rt), Nt === null ? K = ht : Nt.sibling = ht, Nt = ht);
          return t && I.forEach(function(Lv) {
            return e(h, Lv);
          }), dt && st(h, rt), K;
        }
        function Wl(h, p, E, O) {
          if (typeof E == "object" && E !== null && E.type === ia && E.key === null && (E = E.props.children), typeof E == "object" && E !== null) {
            switch (E.$$typeof) {
              case Rn:
                t: {
                  for (var K = E.key; p !== null; ) {
                    if (p.key === K) {
                      if (K = E.type, K === ia) {
                        if (p.tag === 7) {
                          l(
                            h,
                            p.sibling
                          ), O = n(
                            p,
                            E.props.children
                          ), O.return = h, h = O;
                          break t;
                        }
                      } else if (p.elementType === K || typeof K == "object" && K !== null && K.$$typeof === rl && il(K) === p.type) {
                        l(
                          h,
                          p.sibling
                        ), O = n(p, E.props), Ae(O, E), O.return = h, h = O;
                        break t;
                      }
                      l(h, p);
                      break;
                    } else e(h, p);
                    p = p.sibling;
                  }
                  E.type === ia ? (O = ql(
                    E.props.children,
                    h.mode,
                    O,
                    E.key
                  ), O.return = h, h = O) : (O = Un(
                    E.type,
                    E.key,
                    E.props,
                    null,
                    h.mode,
                    O
                  ), Ae(O, E), O.return = h, h = O);
                }
                return s(h);
              case ua:
                t: {
                  for (K = E.key; p !== null; ) {
                    if (p.key === K)
                      if (p.tag === 4 && p.stateNode.containerInfo === E.containerInfo && p.stateNode.implementation === E.implementation) {
                        l(
                          h,
                          p.sibling
                        ), O = n(
                          p,
                          E.children || []
                        ), O.return = h, h = O;
                        break t;
                      } else {
                        l(h, p);
                        break;
                      }
                    else e(h, p);
                    p = p.sibling;
                  }
                  O = di(E, h.mode, O), O.return = h, h = O;
                }
                return s(h);
              case rl:
                return K = E._init, E = K(E._payload), Wl(
                  h,
                  p,
                  E,
                  O
                );
            }
            if (Cn(E))
              return ge(
                h,
                p,
                E,
                O
              );
            if (N(E)) {
              if (K = N(E), typeof K != "function")
                throw Error(m(150));
              return E = K.call(E), fn(
                h,
                p,
                E,
                O
              );
            }
            if (typeof E.then == "function")
              return Wl(
                h,
                p,
                kt(E),
                O
              );
            if (E.$$typeof === dl)
              return Wl(
                h,
                p,
                On(h, E),
                O
              );
            Ce(h, E);
          }
          return typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint" ? (E = "" + E, p !== null && p.tag === 6 ? (l(h, p.sibling), O = n(p, E), O.return = h, h = O) : (l(h, p), O = pi(E, h.mode, O), O.return = h, h = O), s(h)) : l(h, p);
        }
        return function(h, p, E, O) {
          try {
            tn = 0;
            var K = Wl(
              h,
              p,
              E,
              O
            );
            return Ea = null, K;
          } catch (I) {
            if (I === ka) throw I;
            var Nt = o(29, I, null, h.mode);
            return Nt.lanes = O, Nt.return = h, Nt;
          } finally {
          }
        };
      }
      function Nc(t, e) {
        t = tl, z(Jn, t), z(Sa, e), tl = t | e.baseLanes;
      }
      function yu() {
        z(Jn, tl), z(Sa, Sa.current);
      }
      function Eu() {
        tl = Jn.current, M(Sa), M(Jn);
      }
      function cl(t) {
        var e = t.alternate;
        z(Yt, Yt.current & 1), z(Te, t), Ye === null && (e === null || Sa.current !== null || e.memoizedState !== null) && (Ye = t);
      }
      function gc(t) {
        if (t.tag === 22) {
          if (z(Yt, Yt.current), z(Te, t), Ye === null) {
            var e = t.alternate;
            e !== null && e.memoizedState !== null && (Ye = t);
          }
        } else fl();
      }
      function fl() {
        z(Yt, Yt.current), z(Te, Te.current);
      }
      function Ge(t) {
        M(Te), Ye === t && (Ye = null), M(Yt);
      }
      function En(t) {
        for (var e = t; e !== null; ) {
          if (e.tag === 13) {
            var l = e.memoizedState;
            if (l !== null && (l = l.dehydrated, l === null || Oi(l) || _i(l)))
              return e;
          } else if (e.tag === 19 && e.memoizedProps.revealOrder !== void 0) {
            if ((e.flags & 128) !== 0) return e;
          } else if (e.child !== null) {
            e.child.return = e, e = e.child;
            continue;
          }
          if (e === t) break;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) return null;
            e = e.return;
          }
          e.sibling.return = e.return, e = e.sibling;
        }
        return null;
      }
      function Ut() {
        throw Error(m(321));
      }
      function Su(t, e) {
        if (e === null) return !1;
        for (var l = 0; l < e.length && l < t.length; l++)
          if (!me(t[l], e[l])) return !1;
        return !0;
      }
      function bu(t, e, l, a, n, u) {
        return Sl = u, ut = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, k.H = t === null || t.memoizedState === null ? Zl : bl, Vl = !1, u = l(a, n), Vl = !1, ba && (u = Oc(
          e,
          l,
          a,
          n
        )), Mc(t), u;
      }
      function Mc(t) {
        k.H = Be;
        var e = St !== null && St.next !== null;
        if (Sl = 0, Ct = St = ut = null, Ln = !1, en = 0, za = null, e) throw Error(m(300));
        t === null || Bt || (t = t.dependencies, t !== null && Mn(t) && (Bt = !0));
      }
      function Oc(t, e, l, a) {
        ut = t;
        var n = 0;
        do {
          if (ba && (za = null), en = 0, ba = !1, 25 <= n) throw Error(m(301));
          if (n += 1, Ct = St = null, t.updateQueue != null) {
            var u = t.updateQueue;
            u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
          }
          k.H = Gl, u = e(l, a);
        } while (ba);
        return u;
      }
      function xo() {
        var t = k.H, e = t.useState()[0];
        return e = typeof e.then == "function" ? Qa(e) : e, t = t.useState()[0], (St !== null ? St.memoizedState : null) !== t && (ut.flags |= 1024), e;
      }
      function zu() {
        var t = Wn !== 0;
        return Wn = 0, t;
      }
      function Tu(t, e, l) {
        e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
      }
      function Nu(t) {
        if (Ln) {
          for (t = t.memoizedState; t !== null; ) {
            var e = t.queue;
            e !== null && (e.pending = null), t = t.next;
          }
          Ln = !1;
        }
        Sl = 0, Ct = St = ut = null, ba = !1, en = Wn = 0, za = null;
      }
      function te() {
        var t = {
          memoizedState: null,
          baseState: null,
          baseQueue: null,
          queue: null,
          next: null
        };
        return Ct === null ? ut.memoizedState = Ct = t : Ct = Ct.next = t, Ct;
      }
      function Rt() {
        if (St === null) {
          var t = ut.alternate;
          t = t !== null ? t.memoizedState : null;
        } else t = St.next;
        var e = Ct === null ? ut.memoizedState : Ct.next;
        if (e !== null)
          Ct = e, St = t;
        else {
          if (t === null)
            throw ut.alternate === null ? Error(m(467)) : Error(m(310));
          St = t, t = {
            memoizedState: St.memoizedState,
            baseState: St.baseState,
            baseQueue: St.baseQueue,
            queue: St.queue,
            next: null
          }, Ct === null ? ut.memoizedState = Ct = t : Ct = Ct.next = t;
        }
        return Ct;
      }
      function Qa(t) {
        var e = en;
        return en += 1, za === null && (za = []), t = Ba(za, t, e), e = ut, (Ct === null ? e.memoizedState : Ct.next) === null && (e = e.alternate, k.H = e === null || e.memoizedState === null ? Zl : bl), t;
      }
      function Sn(t) {
        if (t !== null && typeof t == "object") {
          if (typeof t.then == "function") return Qa(t);
          if (t.$$typeof === dl) return Kt(t);
        }
        throw Error(m(438, String(t)));
      }
      function gu(t) {
        var e = null, l = ut.updateQueue;
        if (l !== null && (e = l.memoCache), e == null) {
          var a = ut.alternate;
          a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
            data: a.data.map(function(n) {
              return n.slice();
            }),
            index: 0
          })));
        }
        if (e == null && (e = { data: [], index: 0 }), l === null && (l = Xi(), ut.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
          for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
            l[a] = rm;
        return e.index++, l;
      }
      function Ke(t, e) {
        return typeof e == "function" ? e(t) : e;
      }
      function bn(t) {
        var e = Rt();
        return Mu(e, St, t);
      }
      function Mu(t, e, l) {
        var a = t.queue;
        if (a === null) throw Error(m(311));
        a.lastRenderedReducer = l;
        var n = t.baseQueue, u = a.pending;
        if (u !== null) {
          if (n !== null) {
            var s = n.next;
            n.next = u.next, u.next = s;
          }
          e.baseQueue = n = u, a.pending = null;
        }
        if (u = t.baseState, n === null) t.memoizedState = u;
        else {
          e = n.next;
          var v = s = null, r = null, b = e, A = !1;
          do {
            var q = b.lane & -536870913;
            if (q !== b.lane ? (mt & q) === q : (Sl & q) === q) {
              var Y = b.revertLane;
              if (Y === 0)
                r !== null && (r = r.next = {
                  lane: 0,
                  revertLane: 0,
                  action: b.action,
                  hasEagerState: b.hasEagerState,
                  eagerState: b.eagerState,
                  next: null
                }), q === ra && (A = !0);
              else if ((Sl & Y) === Y) {
                b = b.next, Y === ra && (A = !0);
                continue;
              } else
                q = {
                  lane: 0,
                  revertLane: b.revertLane,
                  action: b.action,
                  hasEagerState: b.hasEagerState,
                  eagerState: b.eagerState,
                  next: null
                }, r === null ? (v = r = q, s = u) : r = r.next = q, ut.lanes |= Y, zl |= Y;
              q = b.action, Vl && l(u, q), u = b.hasEagerState ? b.eagerState : l(u, q);
            } else
              Y = {
                lane: q,
                revertLane: b.revertLane,
                action: b.action,
                hasEagerState: b.hasEagerState,
                eagerState: b.eagerState,
                next: null
              }, r === null ? (v = r = Y, s = u) : r = r.next = Y, ut.lanes |= q, zl |= q;
            b = b.next;
          } while (b !== null && b !== e);
          if (r === null ? s = u : r.next = v, !me(u, t.memoizedState) && (Bt = !0, A && (l = ha, l !== null)))
            throw l;
          t.memoizedState = u, t.baseState = s, t.baseQueue = r, a.lastRenderedState = u;
        }
        return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
      }
      function Ou(t) {
        var e = Rt(), l = e.queue;
        if (l === null) throw Error(m(311));
        l.lastRenderedReducer = t;
        var a = l.dispatch, n = l.pending, u = e.memoizedState;
        if (n !== null) {
          l.pending = null;
          var s = n = n.next;
          do
            u = t(u, s.action), s = s.next;
          while (s !== n);
          me(u, e.memoizedState) || (Bt = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), l.lastRenderedState = u;
        }
        return [u, a];
      }
      function _c(t, e, l) {
        var a = ut, n = Rt(), u = dt;
        if (u) {
          if (l === void 0)
            throw Error(m(407));
          l = l();
        } else l = e();
        var s = !me(
          (St || n).memoizedState,
          l
        );
        if (s && (n.memoizedState = l, Bt = !0), n = n.queue, Du(jc.bind(null, a, n, t), [
          t
        ]), n.getSnapshot !== e || s || Ct !== null && Ct.memoizedState.tag & 1) {
          if (a.flags |= 2048, ta(
            9,
            Dc.bind(
              null,
              a,
              n,
              l,
              e
            ),
            { destroy: void 0 },
            null
          ), zt === null) throw Error(m(349));
          u || (Sl & 60) !== 0 || Ac(a, e, l);
        }
        return l;
      }
      function Ac(t, e, l) {
        t.flags |= 16384, t = { getSnapshot: e, value: l }, e = ut.updateQueue, e === null ? (e = Xi(), ut.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
      }
      function Dc(t, e, l, a) {
        e.value = l, e.getSnapshot = a, Hc(e) && Uc(t);
      }
      function jc(t, e, l) {
        return l(function() {
          Hc(e) && Uc(t);
        });
      }
      function Hc(t) {
        var e = t.getSnapshot;
        t = t.value;
        try {
          var l = e();
          return !me(t, l);
        } catch {
          return !0;
        }
      }
      function Uc(t) {
        var e = Me(t, 2);
        e !== null && Ft(e, t, 2);
      }
      function _u(t) {
        var e = te();
        if (typeof t == "function") {
          var l = t;
          if (t = l(), Vl) {
            G(!0);
            try {
              l();
            } finally {
              G(!1);
            }
          }
        }
        return e.memoizedState = e.baseState = t, e.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Ke,
          lastRenderedState: t
        }, e;
      }
      function Rc(t, e, l, a) {
        return t.baseState = l, Mu(
          t,
          St,
          typeof a == "function" ? a : Ke
        );
      }
      function Jo(t, e, l, a, n) {
        if (Nn(t)) throw Error(m(485));
        if (t = e.action, t !== null) {
          var u = {
            payload: n,
            action: t,
            next: null,
            isTransition: !0,
            status: "pending",
            value: null,
            reason: null,
            listeners: [],
            then: function(s) {
              u.listeners.push(s);
            }
          };
          k.T !== null ? l(!0) : u.isTransition = !1, a(u), l = e.pending, l === null ? (u.next = e.pending = u, Cc(e, u)) : (u.next = l.next, e.pending = l.next = u);
        }
      }
      function Cc(t, e) {
        var l = e.action, a = e.payload, n = t.state;
        if (e.isTransition) {
          var u = k.T, s = {};
          k.T = s;
          try {
            var v = l(n, a), r = k.S;
            r !== null && r(s, v), qc(t, e, v);
          } catch (b) {
            Au(t, e, b);
          } finally {
            k.T = u;
          }
        } else
          try {
            u = l(n, a), qc(t, e, u);
          } catch (b) {
            Au(t, e, b);
          }
      }
      function qc(t, e, l) {
        l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
          function(a) {
            Yc(t, e, a);
          },
          function(a) {
            return Au(t, e, a);
          }
        ) : Yc(t, e, l);
      }
      function Yc(t, e, l) {
        e.status = "fulfilled", e.value = l, Bc(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Cc(t, l)));
      }
      function Au(t, e, l) {
        var a = t.pending;
        if (t.pending = null, a !== null) {
          a = a.next;
          do
            e.status = "rejected", e.reason = l, Bc(e), e = e.next;
          while (e !== a);
        }
        t.action = null;
      }
      function Bc(t) {
        t = t.listeners;
        for (var e = 0; e < t.length; e++) (0, t[e])();
      }
      function Qc(t, e) {
        return e;
      }
      function Xc(t, e) {
        if (dt) {
          var l = zt.formState;
          if (l !== null) {
            t: {
              var a = ut;
              if (dt) {
                if (Lt) {
                  var n = iv(
                    Lt,
                    qe
                  );
                  if (n) {
                    Lt = Us(n), a = cv(n);
                    break t;
                  }
                }
                Ve(a);
              }
              a = !1;
            }
            a && (e = l[0]);
          }
        }
        l = te(), l.memoizedState = l.baseState = e, a = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Qc,
          lastRenderedState: e
        }, l.queue = a, l = lf.bind(
          null,
          ut,
          a
        ), a.dispatch = l, a = _u(!1);
        var u = Ru.bind(
          null,
          ut,
          !1,
          a.queue
        );
        return a = te(), n = {
          state: e,
          dispatch: null,
          action: t,
          pending: null
        }, a.queue = n, l = Jo.bind(
          null,
          ut,
          n,
          u,
          l
        ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
      }
      function Vc(t) {
        var e = Rt();
        return Zc(e, St, t);
      }
      function Zc(t, e, l) {
        e = Mu(
          t,
          e,
          Qc
        )[0], t = bn(Ke)[0], e = typeof e == "object" && e !== null && typeof e.then == "function" ? Qa(e) : e;
        var a = Rt(), n = a.queue, u = n.dispatch;
        return l !== a.memoizedState && (ut.flags |= 2048, ta(
          9,
          Lo.bind(null, n, l),
          { destroy: void 0 },
          null
        )), [e, u, t];
      }
      function Lo(t, e) {
        t.action = e;
      }
      function Gc(t) {
        var e = Rt(), l = St;
        if (l !== null)
          return Zc(e, l, t);
        Rt(), e = e.memoizedState, l = Rt();
        var a = l.queue.dispatch;
        return l.memoizedState = t, [e, a, !1];
      }
      function ta(t, e, l, a) {
        return t = { tag: t, create: e, inst: l, deps: a, next: null }, e = ut.updateQueue, e === null && (e = Xi(), ut.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
      }
      function Kc() {
        return Rt().memoizedState;
      }
      function zn(t, e, l, a) {
        var n = te();
        ut.flags |= t, n.memoizedState = ta(
          1 | e,
          l,
          { destroy: void 0 },
          a === void 0 ? null : a
        );
      }
      function Tn(t, e, l, a) {
        var n = Rt();
        a = a === void 0 ? null : a;
        var u = n.memoizedState.inst;
        St !== null && a !== null && Su(a, St.memoizedState.deps) ? n.memoizedState = ta(e, l, u, a) : (ut.flags |= t, n.memoizedState = ta(1 | e, l, u, a));
      }
      function xc(t, e) {
        zn(8390656, 8, t, e);
      }
      function Du(t, e) {
        Tn(2048, 8, t, e);
      }
      function Jc(t, e) {
        return Tn(4, 2, t, e);
      }
      function Lc(t, e) {
        return Tn(4, 4, t, e);
      }
      function Wc(t, e) {
        if (typeof e == "function") {
          t = t();
          var l = e(t);
          return function() {
            typeof l == "function" ? l() : e(null);
          };
        }
        if (e != null)
          return t = t(), e.current = t, function() {
            e.current = null;
          };
      }
      function Pc(t, e, l) {
        l = l != null ? l.concat([t]) : null, Tn(
          4,
          4,
          Wc.bind(null, e, t),
          l
        );
      }
      function ju() {
      }
      function Fc(t, e) {
        var l = Rt();
        e = e === void 0 ? null : e;
        var a = l.memoizedState;
        return e !== null && Su(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
      }
      function wc(t, e) {
        var l = Rt();
        e = e === void 0 ? null : e;
        var a = l.memoizedState;
        if (e !== null && Su(e, a[1]))
          return a[0];
        if (a = t(), Vl) {
          G(!0);
          try {
            t();
          } finally {
            G(!1);
          }
        }
        return l.memoizedState = [a, e], a;
      }
      function Hu(t, e, l) {
        return l === void 0 || (Sl & 1073741824) !== 0 ? t.memoizedState = e : (t.memoizedState = l, t = Wf(), ut.lanes |= t, zl |= t, l);
      }
      function Ic(t, e, l, a) {
        return me(l, e) ? l : Sa.current !== null ? (t = Hu(t, l, a), me(t, e) || (Bt = !0), t) : (Sl & 42) === 0 ? (Bt = !0, t.memoizedState = l) : (t = Wf(), ut.lanes |= t, zl |= t, e);
      }
      function $c(t, e, l, a, n) {
        var u = Yl();
        le(
          u !== 0 && 8 > u ? u : 8
        );
        var s = k.T, v = {};
        k.T = v, Ru(t, !1, e, l);
        try {
          var r = n(), b = k.S;
          if (b !== null && b(v, r), r !== null && typeof r == "object" && typeof r.then == "function") {
            var A = hu(
              r,
              a
            );
            Xa(
              t,
              e,
              A,
              ce(t)
            );
          } else
            Xa(
              t,
              e,
              a,
              ce(t)
            );
        } catch (q) {
          Xa(
            t,
            e,
            { then: function() {
            }, status: "rejected", reason: q },
            ce()
          );
        } finally {
          le(u), k.T = s;
        }
      }
      function kc(t) {
        var e = t.memoizedState;
        if (e !== null) return e;
        e = {
          memoizedState: ca,
          baseState: ca,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Ke,
            lastRenderedState: ca
          },
          next: null
        };
        var l = {};
        return e.next = {
          memoizedState: l,
          baseState: l,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Ke,
            lastRenderedState: l
          },
          next: null
        }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
      }
      function Uu() {
        return Kt(Bl);
      }
      function tf() {
        return Rt().memoizedState;
      }
      function ef() {
        return Rt().memoizedState;
      }
      function Wo(t) {
        for (var e = t.return; e !== null; ) {
          switch (e.tag) {
            case 24:
            case 3:
              var l = ce();
              t = Re(l);
              var a = Oe(e, t, l);
              a !== null && (Ft(a, e, l), Ze(a, e, l)), e = { cache: Lu() }, t.payload = e;
              return;
          }
          e = e.return;
        }
      }
      function Po(t, e, l) {
        var a = ce();
        l = {
          lane: a,
          revertLane: 0,
          action: l,
          hasEagerState: !1,
          eagerState: null,
          next: null
        }, Nn(t) ? af(e, l) : (l = Ua(t, e, l, a), l !== null && (Ft(l, t, a), nf(l, e, a)));
      }
      function lf(t, e, l) {
        var a = ce();
        Xa(t, e, l, a);
      }
      function Xa(t, e, l, a) {
        var n = {
          lane: a,
          revertLane: 0,
          action: l,
          hasEagerState: !1,
          eagerState: null,
          next: null
        };
        if (Nn(t)) af(e, n);
        else {
          var u = t.alternate;
          if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
            try {
              var s = e.lastRenderedState, v = u(s, l);
              if (n.hasEagerState = !0, n.eagerState = v, me(v, s))
                return wl(t, e, n, 0), zt === null && _l(), !1;
            } catch {
            } finally {
            }
          if (l = Ua(t, e, n, a), l !== null)
            return Ft(l, t, a), nf(l, e, a), !0;
        }
        return !1;
      }
      function Ru(t, e, l, a) {
        if (a = {
          lane: 2,
          revertLane: $l(),
          action: a,
          hasEagerState: !1,
          eagerState: null,
          next: null
        }, Nn(t)) {
          if (e) throw Error(m(479));
        } else
          e = Ua(
            t,
            l,
            a,
            2
          ), e !== null && Ft(e, t, 2);
      }
      function Nn(t) {
        var e = t.alternate;
        return t === ut || e !== null && e === ut;
      }
      function af(t, e) {
        ba = Ln = !0;
        var l = t.pending;
        l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
      }
      function nf(t, e, l) {
        if ((l & 4194176) !== 0) {
          var a = e.lanes;
          a &= t.pendingLanes, l |= a, e.lanes = l, yt(t, l);
        }
      }
      function Cu(t, e, l, a) {
        e = t.memoizedState, l = l(a, e), l = l == null ? e : hi({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
      }
      function uf(t, e, l, a, n, u, s) {
        return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, s) : e.prototype && e.prototype.isPureReactComponent ? !$t(l, a) || !$t(n, u) : !0;
      }
      function cf(t, e, l, a) {
        t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && Vi.enqueueReplaceState(e, e.state, null);
      }
      function jl(t, e) {
        var l = e;
        if ("ref" in e) {
          l = {};
          for (var a in e)
            a !== "ref" && (l[a] = e[a]);
        }
        if (t = t.defaultProps) {
          l === e && (l = hi({}, l));
          for (var n in t)
            l[n] === void 0 && (l[n] = t[n]);
        }
        return l;
      }
      function gn(t, e) {
        try {
          var l = t.onUncaughtError;
          l(e.value, { componentStack: e.stack });
        } catch (a) {
          setTimeout(function() {
            throw a;
          });
        }
      }
      function ff(t, e, l) {
        try {
          var a = t.onCaughtError;
          a(l.value, {
            componentStack: l.stack,
            errorBoundary: e.tag === 1 ? e.stateNode : null
          });
        } catch (n) {
          setTimeout(function() {
            throw n;
          });
        }
      }
      function qu(t, e, l) {
        return l = Re(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
          gn(t, e);
        }, l;
      }
      function sf(t) {
        return t = Re(t), t.tag = 3, t;
      }
      function of(t, e, l, a) {
        var n = l.type.getDerivedStateFromError;
        if (typeof n == "function") {
          var u = a.value;
          t.payload = function() {
            return n(u);
          }, t.callback = function() {
            ff(e, l, a);
          };
        }
        var s = l.stateNode;
        s !== null && typeof s.componentDidCatch == "function" && (t.callback = function() {
          ff(e, l, a), typeof n != "function" && (Tl === null ? Tl = /* @__PURE__ */ new Set([this]) : Tl.add(this));
          var v = a.stack;
          this.componentDidCatch(a.value, {
            componentStack: v !== null ? v : ""
          });
        });
      }
      function Fo(t, e, l, a, n) {
        if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
          if (e = l.alternate, e !== null && Za(
            e,
            l,
            n,
            !0
          ), l = Te.current, l !== null) {
            switch (l.tag) {
              case 13:
                return Ye === null ? si() : l.alternate === null && Dt === 0 && (Dt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === xn ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), mi(t, a, n)), !1;
              case 22:
                return l.flags |= 65536, a === xn ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
                  transitions: null,
                  markerInstances: null,
                  retryQueue: /* @__PURE__ */ new Set([a])
                }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), mi(t, a, n)), !1;
            }
            throw Error(m(435, l.tag));
          }
          return mi(t, a, n), si(), !1;
        }
        if (dt)
          return e = Te.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== Ui && (t = Error(m(422), { cause: a }), al(
            w(t, l)
          ))) : (a !== Ui && (e = Error(m(423), {
            cause: a
          }), al(
            w(e, l)
          )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = w(a, l), n = qu(
            t.stateNode,
            a,
            n
          ), d(t, n), Dt !== 4 && (Dt = 2)), !1;
        var u = Error(m(520), { cause: a });
        if (u = w(u, l), an === null ? an = [u] : an.push(u), Dt !== 4 && (Dt = 2), e === null) return !0;
        a = w(a, l), l = e;
        do {
          switch (l.tag) {
            case 3:
              return l.flags |= 65536, t = n & -n, l.lanes |= t, t = qu(l.stateNode, a, t), d(l, t), !1;
            case 1:
              if (e = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Tl === null || !Tl.has(
                u
              ))))
                return l.flags |= 65536, n &= -n, l.lanes |= n, n = sf(n), of(
                  n,
                  t,
                  l,
                  a
                ), d(l, n), !1;
          }
          l = l.return;
        } while (l !== null);
        return !1;
      }
      function Zt(t, e, l, a) {
        e.child = t === null ? Ls(e, null, l, a) : Xl(
          e,
          t.child,
          l,
          a
        );
      }
      function mf(t, e, l, a, n) {
        l = l.render;
        var u = e.ref;
        if ("ref" in a) {
          var s = {};
          for (var v in a)
            v !== "ref" && (s[v] = a[v]);
        } else s = a;
        return Hl(e), a = bu(
          t,
          e,
          l,
          s,
          u,
          n
        ), v = zu(), t !== null && !Bt ? (Tu(t, e, n), xe(t, e, n)) : (dt && v && vt(e), e.flags |= 1, Zt(t, e, a, n), e.child);
      }
      function vf(t, e, l, a, n) {
        if (t === null) {
          var u = l.type;
          return typeof u == "function" && !vi(u) && u.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = u, pf(
            t,
            e,
            u,
            a,
            n
          )) : (t = Un(
            l.type,
            null,
            a,
            e,
            e.mode,
            n
          ), t.ref = e.ref, t.return = e, e.child = t);
        }
        if (u = t.child, !Ku(t, n)) {
          var s = u.memoizedProps;
          if (l = l.compare, l = l !== null ? l : $t, l(s, a) && t.ref === e.ref)
            return xe(
              t,
              e,
              n
            );
        }
        return e.flags |= 1, t = pl(u, a), t.ref = e.ref, t.return = e, e.child = t;
      }
      function pf(t, e, l, a, n) {
        if (t !== null) {
          var u = t.memoizedProps;
          if ($t(u, a) && t.ref === e.ref)
            if (Bt = !1, e.pendingProps = a = u, Ku(t, n))
              (t.flags & 131072) !== 0 && (Bt = !0);
            else
              return e.lanes = t.lanes, xe(t, e, n);
        }
        return Yu(
          t,
          e,
          l,
          a,
          n
        );
      }
      function df(t, e, l) {
        var a = e.pendingProps, n = a.children, u = (e.stateNode._pendingVisibility & 2) !== 0, s = t !== null ? t.memoizedState : null;
        if (Va(t, e), a.mode === "hidden" || u) {
          if ((e.flags & 128) !== 0) {
            if (a = s !== null ? s.baseLanes | l : l, t !== null) {
              for (n = e.child = t.child, u = 0; n !== null; )
                u = u | n.lanes | n.childLanes, n = n.sibling;
              e.childLanes = u & ~a;
            } else e.childLanes = 0, e.child = null;
            return rf(
              t,
              e,
              a,
              l
            );
          }
          if ((l & 536870912) !== 0)
            e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && _n(
              e,
              s !== null ? s.cachePool : null
            ), s !== null ? Nc(e, s) : yu(), gc(e);
          else
            return e.lanes = e.childLanes = 536870912, rf(
              t,
              e,
              s !== null ? s.baseLanes | l : l,
              l
            );
        } else
          s !== null ? (_n(e, s.cachePool), Nc(e, s), fl(), e.memoizedState = null) : (t !== null && _n(e, null), yu(), fl());
        return Zt(t, e, n, l), e.child;
      }
      function rf(t, e, l, a) {
        var n = Wu();
        return n = n === null ? null : {
          parent: Pe ? _t._currentValue : _t._currentValue2,
          pool: n
        }, e.memoizedState = {
          baseLanes: l,
          cachePool: n
        }, t !== null && _n(e, null), yu(), gc(e), t !== null && Za(t, e, a, !0), null;
      }
      function Va(t, e) {
        var l = e.ref;
        if (l === null)
          t !== null && t.ref !== null && (e.flags |= 2097664);
        else {
          if (typeof l != "function" && typeof l != "object")
            throw Error(m(284));
          (t === null || t.ref !== l) && (e.flags |= 2097664);
        }
      }
      function Yu(t, e, l, a, n) {
        return Hl(e), l = bu(
          t,
          e,
          l,
          a,
          void 0,
          n
        ), a = zu(), t !== null && !Bt ? (Tu(t, e, n), xe(t, e, n)) : (dt && a && vt(e), e.flags |= 1, Zt(t, e, l, n), e.child);
      }
      function hf(t, e, l, a, n, u) {
        return Hl(e), e.updateQueue = null, l = Oc(
          e,
          a,
          l,
          n
        ), Mc(t), a = zu(), t !== null && !Bt ? (Tu(t, e, u), xe(t, e, u)) : (dt && a && vt(e), e.flags |= 1, Zt(t, e, l, u), e.child);
      }
      function yf(t, e, l, a, n) {
        if (Hl(e), e.stateNode === null) {
          var u = sa, s = l.contextType;
          typeof s == "object" && s !== null && (u = Kt(s)), u = new l(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Vi, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, kl(e), s = l.contextType, u.context = typeof s == "object" && s !== null ? Kt(s) : sa, u.state = e.memoizedState, s = l.getDerivedStateFromProps, typeof s == "function" && (Cu(
            e,
            l,
            s,
            a
          ), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (s = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), s !== u.state && Vi.enqueueReplaceState(
            u,
            u.state,
            null
          ), J(e, a, u, n), D(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
        } else if (t === null) {
          u = e.stateNode;
          var v = e.memoizedProps, r = jl(l, v);
          u.props = r;
          var b = u.context, A = l.contextType;
          s = sa, typeof A == "object" && A !== null && (s = Kt(A));
          var q = l.getDerivedStateFromProps;
          A = typeof q == "function" || typeof u.getSnapshotBeforeUpdate == "function", v = e.pendingProps !== v, A || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (v || b !== s) && cf(
            e,
            u,
            a,
            s
          ), El = !1;
          var Y = e.memoizedState;
          u.state = Y, J(e, a, u, n), D(), b = e.memoizedState, v || Y !== b || El ? (typeof q == "function" && (Cu(
            e,
            l,
            q,
            a
          ), b = e.memoizedState), (r = El || uf(
            e,
            l,
            r,
            a,
            Y,
            b,
            s
          )) ? (A || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = b), u.props = a, u.state = b, u.context = s, a = r) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
        } else {
          u = e.stateNode, qa(t, e), s = e.memoizedProps, A = jl(l, s), u.props = A, q = e.pendingProps, Y = u.context, b = l.contextType, r = sa, typeof b == "object" && b !== null && (r = Kt(b)), v = l.getDerivedStateFromProps, (b = typeof v == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (s !== q || Y !== r) && cf(
            e,
            u,
            a,
            r
          ), El = !1, Y = e.memoizedState, u.state = Y, J(e, a, u, n), D();
          var tt = e.memoizedState;
          s !== q || Y !== tt || El || t !== null && t.dependencies !== null && Mn(t.dependencies) ? (typeof v == "function" && (Cu(
            e,
            l,
            v,
            a
          ), tt = e.memoizedState), (A = El || uf(
            e,
            l,
            A,
            a,
            Y,
            tt,
            r
          ) || t !== null && t.dependencies !== null && Mn(t.dependencies)) ? (b || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, tt, r), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
            a,
            tt,
            r
          )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || s === t.memoizedProps && Y === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || s === t.memoizedProps && Y === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = tt), u.props = a, u.state = tt, u.context = r, a = A) : (typeof u.componentDidUpdate != "function" || s === t.memoizedProps && Y === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || s === t.memoizedProps && Y === t.memoizedState || (e.flags |= 1024), a = !1);
        }
        return u = a, Va(t, e), a = (e.flags & 128) !== 0, u || a ? (u = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && a ? (e.child = Xl(
          e,
          t.child,
          null,
          n
        ), e.child = Xl(
          e,
          null,
          l,
          n
        )) : Zt(t, e, l, n), e.memoizedState = u.state, t = e.child) : t = xe(
          t,
          e,
          n
        ), t;
      }
      function Ef(t, e, l, a) {
        return ll(), e.flags |= 256, Zt(t, e, l, a), e.child;
      }
      function Bu(t) {
        return { baseLanes: t, cachePool: gf() };
      }
      function Qu(t, e, l) {
        return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Ne), t;
      }
      function Sf(t, e, l) {
        var a = e.pendingProps, n = !1, u = (e.flags & 128) !== 0, s;
        if ((s = u) || (s = t !== null && t.memoizedState === null ? !1 : (Yt.current & 2) !== 0), s && (n = !0, e.flags &= -129), s = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
          if (dt) {
            if (n ? cl(e) : fl(), dt) {
              var v = Lt, r;
              (r = v) && (v = vv(
                v,
                qe
              ), v !== null ? (e.memoizedState = {
                dehydrated: v,
                treeContext: Ql !== null ? { id: Fe, overflow: we } : null,
                retryLane: 536870912
              }, r = o(18, null, null, 0), r.stateNode = v, r.return = e, e.child = r, wt = e, Lt = null, r = !0) : r = !1), r || Ve(e);
            }
            if (v = e.memoizedState, v !== null && (v = v.dehydrated, v !== null))
              return _i(v) ? e.lanes = 16 : e.lanes = 536870912, null;
            Ge(e);
          }
          return v = a.children, a = a.fallback, n ? (fl(), n = e.mode, v = Vu(
            { mode: "hidden", children: v },
            n
          ), a = ql(
            a,
            n,
            l,
            null
          ), v.return = e, a.return = e, v.sibling = a, e.child = v, n = e.child, n.memoizedState = Bu(l), n.childLanes = Qu(
            t,
            s,
            l
          ), e.memoizedState = Zi, a) : (cl(e), Xu(e, v));
        }
        if (r = t.memoizedState, r !== null && (v = r.dehydrated, v !== null)) {
          if (u)
            e.flags & 256 ? (cl(e), e.flags &= -257, e = Zu(
              t,
              e,
              l
            )) : e.memoizedState !== null ? (fl(), e.child = t.child, e.flags |= 128, e = null) : (fl(), n = a.fallback, v = e.mode, a = Vu(
              { mode: "visible", children: a.children },
              v
            ), n = ql(
              n,
              v,
              l,
              null
            ), n.flags |= 2, a.return = e, n.return = e, a.sibling = n, e.child = a, Xl(
              e,
              t.child,
              null,
              l
            ), a = e.child, a.memoizedState = Bu(l), a.childLanes = Qu(
              t,
              s,
              l
            ), e.memoizedState = Zi, e = n);
          else if (cl(e), _i(v))
            s = nv(v).digest, a = Error(m(419)), a.stack = "", a.digest = s, al({ value: a, source: null, stack: null }), e = Zu(
              t,
              e,
              l
            );
          else if (Bt || Za(
            t,
            e,
            l,
            !1
          ), s = (l & t.childLanes) !== 0, Bt || s) {
            if (s = zt, s !== null) {
              if (a = l & -l, (a & 42) !== 0) a = 1;
              else
                switch (a) {
                  case 2:
                    a = 1;
                    break;
                  case 8:
                    a = 4;
                    break;
                  case 32:
                    a = 16;
                    break;
                  case 128:
                  case 256:
                  case 512:
                  case 1024:
                  case 2048:
                  case 4096:
                  case 8192:
                  case 16384:
                  case 32768:
                  case 65536:
                  case 131072:
                  case 262144:
                  case 524288:
                  case 1048576:
                  case 2097152:
                  case 4194304:
                  case 8388608:
                  case 16777216:
                  case 33554432:
                    a = 64;
                    break;
                  case 268435456:
                    a = 134217728;
                    break;
                  default:
                    a = 0;
                }
              if (a = (a & (s.suspendedLanes | l)) !== 0 ? 0 : a, a !== 0 && a !== r.retryLane)
                throw r.retryLane = a, Me(t, a), Ft(s, t, a), Ps;
            }
            Oi(v) || si(), e = Zu(
              t,
              e,
              l
            );
          } else
            Oi(v) ? (e.flags |= 128, e.child = t.child, e = cm.bind(
              null,
              t
            ), uv(v, e), e = null) : (t = r.treeContext, ye && (Lt = sv(v), wt = e, dt = !0, He = null, qe = !1, t !== null && (Se[be++] = Fe, Se[be++] = we, Se[be++] = Ql, Fe = t.id, we = t.overflow, Ql = e)), e = Xu(
              e,
              a.children
            ), e.flags |= 4096);
          return e;
        }
        return n ? (fl(), n = a.fallback, v = e.mode, r = t.child, u = r.sibling, a = pl(r, {
          mode: "hidden",
          children: a.children
        }), a.subtreeFlags = r.subtreeFlags & 31457280, u !== null ? n = pl(u, n) : (n = ql(
          n,
          v,
          l,
          null
        ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, a = n, n = e.child, v = t.child.memoizedState, v === null ? v = Bu(l) : (r = v.cachePool, r !== null ? (u = Pe ? _t._currentValue : _t._currentValue2, r = r.parent !== u ? { parent: u, pool: u } : r) : r = gf(), v = {
          baseLanes: v.baseLanes | l,
          cachePool: r
        }), n.memoizedState = v, n.childLanes = Qu(
          t,
          s,
          l
        ), e.memoizedState = Zi, a) : (cl(e), l = t.child, t = l.sibling, l = pl(l, {
          mode: "visible",
          children: a.children
        }), l.return = e, l.sibling = null, t !== null && (s = e.deletions, s === null ? (e.deletions = [t], e.flags |= 16) : s.push(t)), e.child = l, e.memoizedState = null, l);
      }
      function Xu(t, e) {
        return e = Vu(
          { mode: "visible", children: e },
          t.mode
        ), e.return = t, t.child = e;
      }
      function Vu(t, e) {
        return ss(t, e, 0, null);
      }
      function Zu(t, e, l) {
        return Xl(e, t.child, null, l), t = Xu(
          e,
          e.pendingProps.children
        ), t.flags |= 2, e.memoizedState = null, t;
      }
      function bf(t, e, l) {
        t.lanes |= e;
        var a = t.alternate;
        a !== null && (a.lanes |= e), xu(t.return, e, l);
      }
      function Gu(t, e, l, a, n) {
        var u = t.memoizedState;
        u === null ? t.memoizedState = {
          isBackwards: e,
          rendering: null,
          renderingStartTime: 0,
          last: a,
          tail: l,
          tailMode: n
        } : (u.isBackwards = e, u.rendering = null, u.renderingStartTime = 0, u.last = a, u.tail = l, u.tailMode = n);
      }
      function zf(t, e, l) {
        var a = e.pendingProps, n = a.revealOrder, u = a.tail;
        if (Zt(t, e, a.children, l), a = Yt.current, (a & 2) !== 0)
          a = a & 1 | 2, e.flags |= 128;
        else {
          if (t !== null && (t.flags & 128) !== 0)
            t: for (t = e.child; t !== null; ) {
              if (t.tag === 13)
                t.memoizedState !== null && bf(t, l, e);
              else if (t.tag === 19)
                bf(t, l, e);
              else if (t.child !== null) {
                t.child.return = t, t = t.child;
                continue;
              }
              if (t === e) break t;
              for (; t.sibling === null; ) {
                if (t.return === null || t.return === e)
                  break t;
                t = t.return;
              }
              t.sibling.return = t.return, t = t.sibling;
            }
          a &= 1;
        }
        switch (z(Yt, a), n) {
          case "forwards":
            for (l = e.child, n = null; l !== null; )
              t = l.alternate, t !== null && En(t) === null && (n = l), l = l.sibling;
            l = n, l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), Gu(
              e,
              !1,
              n,
              l,
              u
            );
            break;
          case "backwards":
            for (l = null, n = e.child, e.child = null; n !== null; ) {
              if (t = n.alternate, t !== null && En(t) === null) {
                e.child = n;
                break;
              }
              t = n.sibling, n.sibling = l, l = n, n = t;
            }
            Gu(
              e,
              !0,
              l,
              null,
              u
            );
            break;
          case "together":
            Gu(e, !1, null, null, void 0);
            break;
          default:
            e.memoizedState = null;
        }
        return e.child;
      }
      function xe(t, e, l) {
        if (t !== null && (e.dependencies = t.dependencies), zl |= e.lanes, (l & e.childLanes) === 0)
          if (t !== null) {
            if (Za(
              t,
              e,
              l,
              !1
            ), (l & e.childLanes) === 0)
              return null;
          } else return null;
        if (t !== null && e.child !== t.child)
          throw Error(m(153));
        if (e.child !== null) {
          for (t = e.child, l = pl(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
            t = t.sibling, l = l.sibling = pl(t, t.pendingProps), l.return = e;
          l.sibling = null;
        }
        return e.child;
      }
      function Ku(t, e) {
        return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Mn(t)));
      }
      function wo(t, e, l) {
        switch (e.tag) {
          case 3:
            pt(
              e,
              e.stateNode.containerInfo
            ), sl(e, _t, t.memoizedState.cache), ll();
            break;
          case 27:
          case 5:
            Xe(e);
            break;
          case 4:
            pt(
              e,
              e.stateNode.containerInfo
            );
            break;
          case 10:
            sl(
              e,
              e.type,
              e.memoizedProps.value
            );
            break;
          case 13:
            var a = e.memoizedState;
            if (a !== null)
              return a.dehydrated !== null ? (cl(e), e.flags |= 128, null) : (l & e.child.childLanes) !== 0 ? Sf(
                t,
                e,
                l
              ) : (cl(e), t = xe(
                t,
                e,
                l
              ), t !== null ? t.sibling : null);
            cl(e);
            break;
          case 19:
            var n = (t.flags & 128) !== 0;
            if (a = (l & e.childLanes) !== 0, a || (Za(
              t,
              e,
              l,
              !1
            ), a = (l & e.childLanes) !== 0), n) {
              if (a)
                return zf(
                  t,
                  e,
                  l
                );
              e.flags |= 128;
            }
            if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), z(Yt, Yt.current), a) break;
            return null;
          case 22:
          case 23:
            return e.lanes = 0, df(t, e, l);
          case 24:
            sl(e, _t, t.memoizedState.cache);
        }
        return xe(t, e, l);
      }
      function Tf(t, e, l) {
        if (t !== null)
          if (t.memoizedProps !== e.pendingProps)
            Bt = !0;
          else {
            if (!Ku(t, l) && (e.flags & 128) === 0)
              return Bt = !1, wo(
                t,
                e,
                l
              );
            Bt = (t.flags & 131072) !== 0;
          }
        else
          Bt = !1, dt && (e.flags & 1048576) !== 0 && nt(e, Vn, e.index);
        switch (e.lanes = 0, e.tag) {
          case 16:
            t: {
              t = e.pendingProps;
              var a = e.elementType, n = a._init;
              if (a = n(a._payload), e.type = a, typeof a == "function")
                vi(a) ? (t = jl(a, t), e.tag = 1, e = yf(
                  null,
                  e,
                  a,
                  t,
                  l
                )) : (e.tag = 0, e = Yu(
                  null,
                  e,
                  a,
                  t,
                  l
                ));
              else {
                if (a != null) {
                  if (n = a.$$typeof, n === Ei) {
                    e.tag = 11, e = mf(
                      null,
                      e,
                      a,
                      t,
                      l
                    );
                    break t;
                  } else if (n === zi) {
                    e.tag = 14, e = vf(
                      null,
                      e,
                      a,
                      t,
                      l
                    );
                    break t;
                  }
                }
                throw e = R(a) || a, Error(m(306, e, ""));
              }
            }
            return e;
          case 0:
            return Yu(
              t,
              e,
              e.type,
              e.pendingProps,
              l
            );
          case 1:
            return a = e.type, n = jl(
              a,
              e.pendingProps
            ), yf(
              t,
              e,
              a,
              n,
              l
            );
          case 3:
            t: {
              if (pt(
                e,
                e.stateNode.containerInfo
              ), t === null) throw Error(m(387));
              var u = e.pendingProps;
              n = e.memoizedState, a = n.element, qa(t, e), J(e, u, null, l);
              var s = e.memoizedState;
              if (u = s.cache, sl(e, _t, u), u !== n.cache && Ju(
                e,
                [_t],
                l,
                !0
              ), D(), u = s.element, ye && n.isDehydrated)
                if (n = {
                  element: u,
                  isDehydrated: !1,
                  cache: s.cache
                }, e.updateQueue.baseState = n, e.memoizedState = n, e.flags & 256) {
                  e = Ef(
                    t,
                    e,
                    u,
                    l
                  );
                  break t;
                } else if (u !== a) {
                  a = w(
                    Error(m(424)),
                    e
                  ), al(a), e = Ef(
                    t,
                    e,
                    u,
                    l
                  );
                  break t;
                } else
                  for (ye && (Lt = fv(
                    e.stateNode.containerInfo
                  ), wt = e, dt = !0, He = null, qe = !0), l = Ls(
                    e,
                    null,
                    u,
                    l
                  ), e.child = l; l; )
                    l.flags = l.flags & -3 | 4096, l = l.sibling;
              else {
                if (ll(), u === a) {
                  e = xe(
                    t,
                    e,
                    l
                  );
                  break t;
                }
                Zt(t, e, u, l);
              }
              e = e.child;
            }
            return e;
          case 26:
            if (Ee)
              return Va(t, e), t === null ? (l = Ys(
                e.type,
                null,
                e.pendingProps,
                null
              )) ? e.memoizedState = l : dt || (e.stateNode = gv(
                e.type,
                e.pendingProps,
                yl.current,
                e
              )) : e.memoizedState = Ys(
                e.type,
                t.memoizedProps,
                e.pendingProps,
                t.memoizedState
              ), null;
          case 27:
            if (Jt)
              return Xe(e), t === null && Jt && dt && (a = e.stateNode = Gs(
                e.type,
                e.pendingProps,
                yl.current,
                Gt.current,
                !1
              ), wt = e, qe = !0, Lt = Rs(a)), a = e.pendingProps.children, t !== null || dt ? Zt(
                t,
                e,
                a,
                l
              ) : e.child = Xl(
                e,
                null,
                a,
                l
              ), Va(t, e), e.child;
          case 5:
            return t === null && dt && (zv(
              e.type,
              e.pendingProps,
              Gt.current
            ), (n = a = Lt) && (a = ov(
              a,
              e.type,
              e.pendingProps,
              qe
            ), a !== null ? (e.stateNode = a, wt = e, Lt = Rs(a), qe = !1, n = !0) : n = !1), n || Ve(e)), Xe(e), n = e.type, u = e.pendingProps, s = t !== null ? t.memoizedProps : null, a = u.children, qn(n, u) ? a = null : s !== null && qn(n, s) && (e.flags |= 32), e.memoizedState !== null && (n = bu(
              t,
              e,
              xo,
              null,
              null,
              l
            ), Pe ? Bl._currentValue = n : Bl._currentValue2 = n), Va(t, e), Zt(t, e, a, l), e.child;
          case 6:
            return t === null && dt && (Tv(
              e.pendingProps,
              Gt.current
            ), (t = l = Lt) && (l = mv(
              l,
              e.pendingProps,
              qe
            ), l !== null ? (e.stateNode = l, wt = e, Lt = null, t = !0) : t = !1), t || Ve(e)), null;
          case 13:
            return Sf(t, e, l);
          case 4:
            return pt(
              e,
              e.stateNode.containerInfo
            ), a = e.pendingProps, t === null ? e.child = Xl(
              e,
              null,
              a,
              l
            ) : Zt(
              t,
              e,
              a,
              l
            ), e.child;
          case 11:
            return mf(
              t,
              e,
              e.type,
              e.pendingProps,
              l
            );
          case 7:
            return Zt(
              t,
              e,
              e.pendingProps,
              l
            ), e.child;
          case 8:
            return Zt(
              t,
              e,
              e.pendingProps.children,
              l
            ), e.child;
          case 12:
            return Zt(
              t,
              e,
              e.pendingProps.children,
              l
            ), e.child;
          case 10:
            return a = e.pendingProps, sl(
              e,
              e.type,
              a.value
            ), Zt(
              t,
              e,
              a.children,
              l
            ), e.child;
          case 9:
            return n = e.type._context, a = e.pendingProps.children, Hl(e), n = Kt(n), a = a(n), e.flags |= 1, Zt(
              t,
              e,
              a,
              l
            ), e.child;
          case 14:
            return vf(
              t,
              e,
              e.type,
              e.pendingProps,
              l
            );
          case 15:
            return pf(
              t,
              e,
              e.type,
              e.pendingProps,
              l
            );
          case 19:
            return zf(
              t,
              e,
              l
            );
          case 22:
            return df(t, e, l);
          case 24:
            return Hl(e), a = Kt(_t), t === null ? (n = Wu(), n === null && (n = zt, u = Lu(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = {
              parent: a,
              cache: n
            }, kl(e), sl(e, _t, n)) : ((t.lanes & l) !== 0 && (qa(t, e), J(e, null, null, l), D()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), sl(e, _t, a)) : (a = u.cache, sl(e, _t, a), a !== n.cache && Ju(
              e,
              [_t],
              l,
              !0
            ))), Zt(
              t,
              e,
              e.pendingProps.children,
              l
            ), e.child;
          case 29:
            throw e.pendingProps;
        }
        throw Error(m(156, e.tag));
      }
      function sl(t, e, l) {
        Pe ? (z(Pn, e._currentValue), e._currentValue = l) : (z(Pn, e._currentValue2), e._currentValue2 = l);
      }
      function Je(t) {
        var e = Pn.current;
        Pe ? t._currentValue = e : t._currentValue2 = e, M(Pn);
      }
      function xu(t, e, l) {
        for (; t !== null; ) {
          var a = t.alternate;
          if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === l) break;
          t = t.return;
        }
      }
      function Ju(t, e, l, a) {
        var n = t.child;
        for (n !== null && (n.return = t); n !== null; ) {
          var u = n.dependencies;
          if (u !== null) {
            var s = n.child;
            u = u.firstContext;
            t: for (; u !== null; ) {
              var v = u;
              u = n;
              for (var r = 0; r < e.length; r++)
                if (v.context === e[r]) {
                  u.lanes |= l, v = u.alternate, v !== null && (v.lanes |= l), xu(
                    u.return,
                    l,
                    t
                  ), a || (s = null);
                  break t;
                }
              u = v.next;
            }
          } else if (n.tag === 18) {
            if (s = n.return, s === null) throw Error(m(341));
            s.lanes |= l, u = s.alternate, u !== null && (u.lanes |= l), xu(s, l, t), s = null;
          } else s = n.child;
          if (s !== null) s.return = n;
          else
            for (s = n; s !== null; ) {
              if (s === t) {
                s = null;
                break;
              }
              if (n = s.sibling, n !== null) {
                n.return = s.return, s = n;
                break;
              }
              s = s.return;
            }
          n = s;
        }
      }
      function Za(t, e, l, a) {
        t = null;
        for (var n = e, u = !1; n !== null; ) {
          if (!u) {
            if ((n.flags & 524288) !== 0) u = !0;
            else if ((n.flags & 262144) !== 0) break;
          }
          if (n.tag === 10) {
            var s = n.alternate;
            if (s === null) throw Error(m(387));
            if (s = s.memoizedProps, s !== null) {
              var v = n.type;
              me(n.pendingProps.value, s.value) || (t !== null ? t.push(v) : t = [v]);
            }
          } else if (n === Zn.current) {
            if (s = n.alternate, s === null) throw Error(m(387));
            s.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(Bl) : t = [Bl]);
          }
          n = n.return;
        }
        t !== null && Ju(
          e,
          t,
          l,
          a
        ), e.flags |= 262144;
      }
      function Mn(t) {
        for (t = t.firstContext; t !== null; ) {
          var e = t.context;
          if (!me(
            Pe ? e._currentValue : e._currentValue2,
            t.memoizedValue
          ))
            return !0;
          t = t.next;
        }
        return !1;
      }
      function Hl(t) {
        Kl = t, Ie = null, t = t.dependencies, t !== null && (t.firstContext = null);
      }
      function Kt(t) {
        return Nf(Kl, t);
      }
      function On(t, e) {
        return Kl === null && Hl(t), Nf(t, e);
      }
      function Nf(t, e) {
        var l = Pe ? e._currentValue : e._currentValue2;
        if (e = { context: e, memoizedValue: l, next: null }, Ie === null) {
          if (t === null) throw Error(m(308));
          Ie = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
        } else Ie = Ie.next = e;
        return l;
      }
      function Lu() {
        return {
          controller: new Zv(),
          data: /* @__PURE__ */ new Map(),
          refCount: 0
        };
      }
      function Ga(t) {
        t.refCount--, t.refCount === 0 && Gv(Kv, function() {
          t.controller.abort();
        });
      }
      function Wu() {
        var t = xl.current;
        return t !== null ? t : zt.pooledCache;
      }
      function _n(t, e) {
        e === null ? z(xl, xl.current) : z(xl, e.pool);
      }
      function gf() {
        var t = Wu();
        return t === null ? null : {
          parent: Pe ? _t._currentValue : _t._currentValue2,
          pool: t
        };
      }
      function ne(t) {
        t.flags |= 4;
      }
      function Mf(t, e) {
        if (t !== null && t.child === e.child) return !1;
        if ((e.flags & 16) !== 0) return !0;
        for (t = e.child; t !== null; ) {
          if ((t.flags & 13878) !== 0 || (t.subtreeFlags & 13878) !== 0)
            return !0;
          t = t.sibling;
        }
        return !1;
      }
      function Pu(t, e, l, a) {
        if (xt)
          for (l = e.child; l !== null; ) {
            if (l.tag === 5 || l.tag === 6)
              gi(t, l.stateNode);
            else if (!(l.tag === 4 || Jt && l.tag === 27) && l.child !== null) {
              l.child.return = l, l = l.child;
              continue;
            }
            if (l === e) break;
            for (; l.sibling === null; ) {
              if (l.return === null || l.return === e)
                return;
              l = l.return;
            }
            l.sibling.return = l.return, l = l.sibling;
          }
        else if (hl)
          for (var n = e.child; n !== null; ) {
            if (n.tag === 5) {
              var u = n.stateNode;
              l && a && (u = js(
                u,
                n.type,
                n.memoizedProps
              )), gi(t, u);
            } else if (n.tag === 6)
              u = n.stateNode, l && a && (u = Hs(
                u,
                n.memoizedProps
              )), gi(t, u);
            else if (n.tag !== 4) {
              if (n.tag === 22 && n.memoizedState !== null)
                u = n.child, u !== null && (u.return = n), Pu(t, n, !0, !0);
              else if (n.child !== null) {
                n.child.return = n, n = n.child;
                continue;
              }
            }
            if (n === e) break;
            for (; n.sibling === null; ) {
              if (n.return === null || n.return === e)
                return;
              n = n.return;
            }
            n.sibling.return = n.return, n = n.sibling;
          }
      }
      function Of(t, e, l, a) {
        if (hl)
          for (var n = e.child; n !== null; ) {
            if (n.tag === 5) {
              var u = n.stateNode;
              l && a && (u = js(
                u,
                n.type,
                n.memoizedProps
              )), As(t, u);
            } else if (n.tag === 6)
              u = n.stateNode, l && a && (u = Hs(
                u,
                n.memoizedProps
              )), As(t, u);
            else if (n.tag !== 4) {
              if (n.tag === 22 && n.memoizedState !== null)
                u = n.child, u !== null && (u.return = n), Of(
                  t,
                  n,
                  !(n.memoizedProps !== null && n.memoizedProps.mode === "manual"),
                  !0
                );
              else if (n.child !== null) {
                n.child.return = n, n = n.child;
                continue;
              }
            }
            if (n === e) break;
            for (; n.sibling === null; ) {
              if (n.return === null || n.return === e) return;
              n = n.return;
            }
            n.sibling.return = n.return, n = n.sibling;
          }
      }
      function _f(t, e) {
        if (hl && Mf(t, e)) {
          t = e.stateNode;
          var l = t.containerInfo, a = _s();
          Of(a, e, !1, !1), t.pendingChildren = a, ne(e), av(l, a);
        }
      }
      function Fu(t, e, l, a) {
        if (xt)
          t.memoizedProps !== a && ne(e);
        else if (hl) {
          var n = t.stateNode, u = t.memoizedProps;
          if ((t = Mf(t, e)) || u !== a) {
            var s = Gt.current;
            u = lv(
              n,
              l,
              u,
              a,
              !t,
              null
            ), u === n ? e.stateNode = n : (zs(
              u,
              l,
              a,
              s
            ) && ne(e), e.stateNode = u, t ? Pu(u, e, !1, !1) : ne(e));
          } else e.stateNode = n;
        }
      }
      function wu(t, e, l) {
        if (jm(e, l)) {
          if (t.flags |= 16777216, !gs(e, l))
            if ($f()) t.flags |= 8192;
            else
              throw ya = xn, Qi;
        } else t.flags &= -16777217;
      }
      function Af(t, e) {
        if (Ov(e)) {
          if (t.flags |= 16777216, !Zs(e))
            if ($f()) t.flags |= 8192;
            else
              throw ya = xn, Qi;
        } else t.flags &= -16777217;
      }
      function An(t, e) {
        e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? $() : 536870912, t.lanes |= e, ga |= e);
      }
      function Ka(t, e) {
        if (!dt)
          switch (t.tailMode) {
            case "hidden":
              e = t.tail;
              for (var l = null; e !== null; )
                e.alternate !== null && (l = e), e = e.sibling;
              l === null ? t.tail = null : l.sibling = null;
              break;
            case "collapsed":
              l = t.tail;
              for (var a = null; l !== null; )
                l.alternate !== null && (a = l), l = l.sibling;
              a === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : a.sibling = null;
          }
      }
      function Mt(t) {
        var e = t.alternate !== null && t.alternate.child === t.child, l = 0, a = 0;
        if (e)
          for (var n = t.child; n !== null; )
            l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 31457280, a |= n.flags & 31457280, n.return = t, n = n.sibling;
        else
          for (n = t.child; n !== null; )
            l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = t, n = n.sibling;
        return t.subtreeFlags |= a, t.childLanes = l, e;
      }
      function Io(t, e, l) {
        var a = e.pendingProps;
        switch (gt(e), e.tag) {
          case 16:
          case 15:
          case 0:
          case 11:
          case 7:
          case 8:
          case 12:
          case 9:
          case 14:
            return Mt(e), null;
          case 1:
            return Mt(e), null;
          case 3:
            return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), Je(_t), Vt(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Ol(e) ? ne(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, He !== null && (ci(He), He = null))), _f(t, e), Mt(e), null;
          case 26:
            if (Ee) {
              l = e.type;
              var n = e.memoizedState;
              return t === null ? (ne(e), n !== null ? (Mt(e), Af(
                e,
                n
              )) : (Mt(e), wu(
                e,
                l,
                a
              ))) : n ? n !== t.memoizedState ? (ne(e), Mt(e), Af(
                e,
                n
              )) : (Mt(e), e.flags &= -16777217) : (xt ? t.memoizedProps !== a && ne(e) : Fu(
                t,
                e,
                l,
                a
              ), Mt(e), wu(
                e,
                l,
                a
              )), null;
            }
          case 27:
            if (Jt) {
              if (Fl(e), l = yl.current, n = e.type, t !== null && e.stateNode != null)
                xt ? t.memoizedProps !== a && ne(e) : Fu(
                  t,
                  e,
                  n,
                  a
                );
              else {
                if (!a) {
                  if (e.stateNode === null)
                    throw Error(m(166));
                  return Mt(e), null;
                }
                t = Gt.current, Ol(e) ? pn(e, t) : (t = Gs(
                  n,
                  a,
                  l,
                  t,
                  !0
                ), e.stateNode = t, ne(e));
              }
              return Mt(e), null;
            }
          case 5:
            if (Fl(e), l = e.type, t !== null && e.stateNode != null)
              Fu(t, e, l, a);
            else {
              if (!a) {
                if (e.stateNode === null)
                  throw Error(m(166));
                return Mt(e), null;
              }
              t = Gt.current, Ol(e) ? pn(e, t) : (n = Nm(
                l,
                a,
                yl.current,
                t,
                e
              ), Pu(n, e, !1, !1), e.stateNode = n, zs(
                n,
                l,
                a,
                t
              ) && ne(e));
            }
            return Mt(e), wu(
              e,
              e.type,
              e.pendingProps
            ), null;
          case 6:
            if (t && e.stateNode != null)
              l = t.memoizedProps, xt ? l !== a && ne(e) : hl && (l !== a ? (e.stateNode = Ts(
                a,
                yl.current,
                Gt.current,
                e
              ), ne(e)) : e.stateNode = t.stateNode);
            else {
              if (typeof a != "string" && e.stateNode === null)
                throw Error(m(166));
              if (t = yl.current, l = Gt.current, Ol(e)) {
                if (!ye) throw Error(m(176));
                if (t = e.stateNode, l = e.memoizedProps, a = null, n = wt, n !== null)
                  switch (n.tag) {
                    case 27:
                    case 5:
                      a = n.memoizedProps;
                  }
                dv(
                  t,
                  l,
                  e,
                  a
                ) || Ve(e);
              } else
                e.stateNode = Ts(
                  a,
                  t,
                  l,
                  e
                );
            }
            return Mt(e), null;
          case 13:
            if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
              if (n = Ol(e), a !== null && a.dehydrated !== null) {
                if (t === null) {
                  if (!n) throw Error(m(318));
                  if (!ye) throw Error(m(344));
                  if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(m(317));
                  rv(n, e);
                } else
                  ll(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
                Mt(e), n = !1;
              } else
                He !== null && (ci(He), He = null), n = !0;
              if (!n)
                return e.flags & 256 ? (Ge(e), e) : (Ge(e), null);
            }
            if (Ge(e), (e.flags & 128) !== 0)
              return e.lanes = l, e;
            if (l = a !== null, t = t !== null && t.memoizedState !== null, l) {
              a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool);
              var u = null;
              a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048);
            }
            return l !== t && l && (e.child.flags |= 8192), An(e, e.updateQueue), Mt(e), null;
          case 4:
            return Vt(), _f(t, e), t === null && Om(e.stateNode.containerInfo), Mt(e), null;
          case 10:
            return Je(e.type), Mt(e), null;
          case 19:
            if (M(Yt), n = e.memoizedState, n === null)
              return Mt(e), null;
            if (a = (e.flags & 128) !== 0, u = n.rendering, u === null)
              if (a) Ka(n, !1);
              else {
                if (Dt !== 0 || t !== null && (t.flags & 128) !== 0)
                  for (t = e.child; t !== null; ) {
                    if (u = En(t), u !== null) {
                      for (e.flags |= 128, Ka(n, !1), t = u.updateQueue, e.updateQueue = t, An(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                        fs(l, t), l = l.sibling;
                      return z(
                        Yt,
                        Yt.current & 1 | 2
                      ), e.child;
                    }
                    t = t.sibling;
                  }
                n.tail !== null && je() > nn && (e.flags |= 128, a = !0, Ka(n, !1), e.lanes = 4194304);
              }
            else {
              if (!a)
                if (t = En(u), t !== null) {
                  if (e.flags |= 128, a = !0, t = t.updateQueue, e.updateQueue = t, An(e, t), Ka(n, !0), n.tail === null && n.tailMode === "hidden" && !u.alternate && !dt)
                    return Mt(e), null;
                } else
                  2 * je() - n.renderingStartTime > nn && l !== 536870912 && (e.flags |= 128, a = !0, Ka(n, !1), e.lanes = 4194304);
              n.isBackwards ? (u.sibling = e.child, e.child = u) : (t = n.last, t !== null ? t.sibling = u : e.child = u, n.last = u);
            }
            return n.tail !== null ? (e = n.tail, n.rendering = e, n.tail = e.sibling, n.renderingStartTime = je(), e.sibling = null, t = Yt.current, z(
              Yt,
              a ? t & 1 | 2 : t & 1
            ), e) : (Mt(e), null);
          case 22:
          case 23:
            return Ge(e), Eu(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Mt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Mt(e), l = e.updateQueue, l !== null && An(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && M(xl), null;
          case 24:
            return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), Je(_t), Mt(e), null;
          case 25:
            return null;
        }
        throw Error(m(156, e.tag));
      }
      function $o(t, e) {
        switch (gt(e), e.tag) {
          case 1:
            return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
          case 3:
            return Je(_t), Vt(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
          case 26:
          case 27:
          case 5:
            return Fl(e), null;
          case 13:
            if (Ge(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
              if (e.alternate === null)
                throw Error(m(340));
              ll();
            }
            return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
          case 19:
            return M(Yt), null;
          case 4:
            return Vt(), null;
          case 10:
            return Je(e.type), null;
          case 22:
          case 23:
            return Ge(e), Eu(), t !== null && M(xl), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
          case 24:
            return Je(_t), null;
          case 25:
            return null;
          default:
            return null;
        }
      }
      function Df(t, e) {
        switch (gt(e), e.tag) {
          case 3:
            Je(_t), Vt();
            break;
          case 26:
          case 27:
          case 5:
            Fl(e);
            break;
          case 4:
            Vt();
            break;
          case 13:
            Ge(e);
            break;
          case 19:
            M(Yt);
            break;
          case 10:
            Je(e.type);
            break;
          case 22:
          case 23:
            Ge(e), Eu(), t !== null && M(xl);
            break;
          case 24:
            Je(_t);
        }
      }
      function xa(t, e) {
        try {
          var l = e.updateQueue, a = l !== null ? l.lastEffect : null;
          if (a !== null) {
            var n = a.next;
            l = n;
            do {
              if ((l.tag & t) === t) {
                a = void 0;
                var u = l.create, s = l.inst;
                a = u(), s.destroy = a;
              }
              l = l.next;
            } while (l !== n);
          }
        } catch (v) {
          Et(e, e.return, v);
        }
      }
      function ol(t, e, l) {
        try {
          var a = e.updateQueue, n = a !== null ? a.lastEffect : null;
          if (n !== null) {
            var u = n.next;
            a = u;
            do {
              if ((a.tag & t) === t) {
                var s = a.inst, v = s.destroy;
                if (v !== void 0) {
                  s.destroy = void 0, n = e;
                  var r = l;
                  try {
                    v();
                  } catch (b) {
                    Et(
                      n,
                      r,
                      b
                    );
                  }
                }
              }
              a = a.next;
            } while (a !== u);
          }
        } catch (b) {
          Et(e, e.return, b);
        }
      }
      function jf(t) {
        var e = t.updateQueue;
        if (e !== null) {
          var l = t.stateNode;
          try {
            Ht(e, l);
          } catch (a) {
            Et(t, t.return, a);
          }
        }
      }
      function Hf(t, e, l) {
        l.props = jl(
          t.type,
          t.memoizedProps
        ), l.state = t.memoizedState;
        try {
          l.componentWillUnmount();
        } catch (a) {
          Et(t, e, a);
        }
      }
      function Ul(t, e) {
        try {
          var l = t.ref;
          if (l !== null) {
            var a = t.stateNode;
            switch (t.tag) {
              case 26:
              case 27:
              case 5:
                var n = Wa(a);
                break;
              default:
                n = a;
            }
            typeof l == "function" ? t.refCleanup = l(n) : l.current = n;
          }
        } catch (u) {
          Et(t, e, u);
        }
      }
      function ue(t, e) {
        var l = t.ref, a = t.refCleanup;
        if (l !== null)
          if (typeof a == "function")
            try {
              a();
            } catch (n) {
              Et(t, e, n);
            } finally {
              t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
            }
          else if (typeof l == "function")
            try {
              l(null);
            } catch (n) {
              Et(t, e, n);
            }
          else l.current = null;
      }
      function Uf(t) {
        var e = t.type, l = t.memoizedProps, a = t.stateNode;
        try {
          Jm(a, e, l, t);
        } catch (n) {
          Et(t, t.return, n);
        }
      }
      function Rf(t, e, l) {
        try {
          Lm(
            t.stateNode,
            t.type,
            l,
            e,
            t
          );
        } catch (a) {
          Et(t, t.return, a);
        }
      }
      function Cf(t) {
        return t.tag === 5 || t.tag === 3 || (Ee ? t.tag === 26 : !1) || (Jt ? t.tag === 27 : !1) || t.tag === 4;
      }
      function Iu(t) {
        t: for (; ; ) {
          for (; t.sibling === null; ) {
            if (t.return === null || Cf(t.return)) return null;
            t = t.return;
          }
          for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && (!Jt || t.tag !== 27) && t.tag !== 18; ) {
            if (t.flags & 2 || t.child === null || t.tag === 4) continue t;
            t.child.return = t, t = t.child;
          }
          if (!(t.flags & 2)) return t.stateNode;
        }
      }
      function $u(t, e, l) {
        var a = t.tag;
        if (a === 5 || a === 6)
          t = t.stateNode, e ? Pm(l, t, e) : Km(l, t);
        else if (!(a === 4 || Jt && a === 27) && (t = t.child, t !== null))
          for ($u(t, e, l), t = t.sibling; t !== null; )
            $u(t, e, l), t = t.sibling;
      }
      function Dn(t, e, l) {
        var a = t.tag;
        if (a === 5 || a === 6)
          t = t.stateNode, e ? Wm(l, t, e) : Gm(l, t);
        else if (!(a === 4 || Jt && a === 27) && (t = t.child, t !== null))
          for (Dn(t, e, l), t = t.sibling; t !== null; )
            Dn(t, e, l), t = t.sibling;
      }
      function qf(t, e, l) {
        t = t.containerInfo;
        try {
          Ds(t, l);
        } catch (a) {
          Et(e, e.return, a);
        }
      }
      function ko(t, e) {
        for (zm(t.containerInfo), Qt = e; Qt !== null; )
          if (t = Qt, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
            e.return = t, Qt = e;
          else
            for (; Qt !== null; ) {
              t = Qt;
              var l = t.alternate;
              switch (e = t.flags, t.tag) {
                case 0:
                  break;
                case 11:
                case 15:
                  break;
                case 1:
                  if ((e & 1024) !== 0 && l !== null) {
                    e = void 0;
                    var a = t, n = l.memoizedProps;
                    l = l.memoizedState;
                    var u = a.stateNode;
                    try {
                      var s = jl(
                        a.type,
                        n,
                        a.elementType === a.type
                      );
                      e = u.getSnapshotBeforeUpdate(
                        s,
                        l
                      ), u.__reactInternalSnapshotBeforeUpdate = e;
                    } catch (v) {
                      Et(
                        a,
                        a.return,
                        v
                      );
                    }
                  }
                  break;
                case 3:
                  (e & 1024) !== 0 && xt && ev(t.stateNode.containerInfo);
                  break;
                case 5:
                case 26:
                case 27:
                case 6:
                case 4:
                case 17:
                  break;
                default:
                  if ((e & 1024) !== 0)
                    throw Error(m(163));
              }
              if (e = t.sibling, e !== null) {
                e.return = t.return, Qt = e;
                break;
              }
              Qt = t.return;
            }
        return s = Is, Is = !1, s;
      }
      function Yf(t, e, l) {
        var a = l.flags;
        switch (l.tag) {
          case 0:
          case 11:
          case 15:
            Le(t, l), a & 4 && xa(5, l);
            break;
          case 1:
            if (Le(t, l), a & 4)
              if (t = l.stateNode, e === null)
                try {
                  t.componentDidMount();
                } catch (v) {
                  Et(l, l.return, v);
                }
              else {
                var n = jl(
                  l.type,
                  e.memoizedProps
                );
                e = e.memoizedState;
                try {
                  t.componentDidUpdate(
                    n,
                    e,
                    t.__reactInternalSnapshotBeforeUpdate
                  );
                } catch (v) {
                  Et(
                    l,
                    l.return,
                    v
                  );
                }
              }
            a & 64 && jf(l), a & 512 && Ul(l, l.return);
            break;
          case 3:
            if (Le(t, l), a & 64 && (a = l.updateQueue, a !== null)) {
              if (t = null, l.child !== null)
                switch (l.child.tag) {
                  case 27:
                  case 5:
                    t = Wa(l.child.stateNode);
                    break;
                  case 1:
                    t = l.child.stateNode;
                }
              try {
                Ht(a, t);
              } catch (v) {
                Et(l, l.return, v);
              }
            }
            break;
          case 26:
            if (Ee) {
              Le(t, l), a & 512 && Ul(l, l.return);
              break;
            }
          case 27:
          case 5:
            Le(t, l), e === null && a & 4 && Uf(l), a & 512 && Ul(l, l.return);
            break;
          case 12:
            Le(t, l);
            break;
          case 13:
            Le(t, l), a & 4 && Qf(t, l);
            break;
          case 22:
            if (n = l.memoizedState !== null || $e, !n) {
              e = e !== null && e.memoizedState !== null || At;
              var u = $e, s = At;
              $e = n, (At = e) && !s ? ml(
                t,
                l,
                (l.subtreeFlags & 8772) !== 0
              ) : Le(t, l), $e = u, At = s;
            }
            a & 512 && (l.memoizedProps.mode === "manual" ? Ul(l, l.return) : ue(l, l.return));
            break;
          default:
            Le(t, l);
        }
      }
      function Bf(t) {
        var e = t.alternate;
        e !== null && (t.alternate = null, Bf(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Dm(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
      }
      function De(t, e, l) {
        for (l = l.child; l !== null; )
          ku(
            t,
            e,
            l
          ), l = l.sibling;
      }
      function ku(t, e, l) {
        if (oe && typeof oe.onCommitFiberUnmount == "function")
          try {
            oe.onCommitFiberUnmount(wa, l);
          } catch {
          }
        switch (l.tag) {
          case 26:
            if (Ee) {
              At || ue(l, e), De(
                t,
                e,
                l
              ), l.memoizedState ? Qs(l.memoizedState) : l.stateNode && Vs(l.stateNode);
              break;
            }
          case 27:
            if (Jt) {
              At || ue(l, e);
              var a = qt, n = ve;
              qt = l.stateNode, De(
                t,
                e,
                l
              ), jv(l.stateNode), qt = a, ve = n;
              break;
            }
          case 5:
            At || ue(l, e);
          case 6:
            if (xt) {
              if (a = qt, n = ve, qt = null, De(
                t,
                e,
                l
              ), qt = a, ve = n, qt !== null)
                if (ve)
                  try {
                    wm(qt, l.stateNode);
                  } catch (u) {
                    Et(
                      l,
                      e,
                      u
                    );
                  }
                else
                  try {
                    Fm(qt, l.stateNode);
                  } catch (u) {
                    Et(
                      l,
                      e,
                      u
                    );
                  }
            } else
              De(
                t,
                e,
                l
              );
            break;
          case 18:
            xt && qt !== null && (ve ? bv(
              qt,
              l.stateNode
            ) : Sv(qt, l.stateNode));
            break;
          case 4:
            xt ? (a = qt, n = ve, qt = l.stateNode.containerInfo, ve = !0, De(
              t,
              e,
              l
            ), qt = a, ve = n) : (hl && qf(
              l.stateNode,
              l,
              _s()
            ), De(
              t,
              e,
              l
            ));
            break;
          case 0:
          case 11:
          case 14:
          case 15:
            At || ol(2, l, e), At || ol(4, l, e), De(
              t,
              e,
              l
            );
            break;
          case 1:
            At || (ue(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && Hf(
              l,
              e,
              a
            )), De(
              t,
              e,
              l
            );
            break;
          case 21:
            De(
              t,
              e,
              l
            );
            break;
          case 22:
            At || ue(l, e), At = (a = At) || l.memoizedState !== null, De(
              t,
              e,
              l
            ), At = a;
            break;
          default:
            De(
              t,
              e,
              l
            );
        }
      }
      function Qf(t, e) {
        if (ye && e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
          try {
            Ev(t);
          } catch (l) {
            Et(e, e.return, l);
          }
      }
      function tm(t) {
        switch (t.tag) {
          case 13:
          case 19:
            var e = t.stateNode;
            return e === null && (e = t.stateNode = new ws()), e;
          case 22:
            return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new ws()), e;
          default:
            throw Error(m(435, t.tag));
        }
      }
      function ti(t, e) {
        var l = tm(t);
        e.forEach(function(a) {
          var n = fm.bind(null, t, a);
          l.has(a) || (l.add(a), a.then(n, n));
        });
      }
      function ee(t, e) {
        var l = e.deletions;
        if (l !== null)
          for (var a = 0; a < l.length; a++) {
            var n = l[a], u = t, s = e;
            if (xt) {
              var v = s;
              t: for (; v !== null; ) {
                switch (v.tag) {
                  case 27:
                  case 5:
                    qt = v.stateNode, ve = !1;
                    break t;
                  case 3:
                    qt = v.stateNode.containerInfo, ve = !0;
                    break t;
                  case 4:
                    qt = v.stateNode.containerInfo, ve = !0;
                    break t;
                }
                v = v.return;
              }
              if (qt === null) throw Error(m(160));
              ku(u, s, n), qt = null, ve = !1;
            } else ku(u, s, n);
            u = n.alternate, u !== null && (u.return = null), n.return = null;
          }
        if (e.subtreeFlags & 13878)
          for (e = e.child; e !== null; )
            Xf(e, t), e = e.sibling;
      }
      function Xf(t, e) {
        var l = t.alternate, a = t.flags;
        switch (t.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            ee(e, t), ie(t), a & 4 && (ol(3, t, t.return), xa(3, t), ol(5, t, t.return));
            break;
          case 1:
            ee(e, t), ie(t), a & 512 && (At || l === null || ue(l, l.return)), a & 64 && $e && (t = t.updateQueue, t !== null && (a = t.callbacks, a !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? a : l.concat(a))));
            break;
          case 26:
            if (Ee) {
              var n = Ue;
              ee(e, t), ie(t), a & 512 && (At || l === null || ue(l, l.return)), a & 4 && (a = l !== null ? l.memoizedState : null, e = t.memoizedState, l === null ? e === null ? t.stateNode === null ? t.stateNode = Nv(
                n,
                t.type,
                t.memoizedProps,
                t
              ) : Xs(
                n,
                t.type,
                t.stateNode
              ) : t.stateNode = Bs(
                n,
                e,
                t.memoizedProps
              ) : a !== e ? (a === null ? l.stateNode !== null && Vs(l.stateNode) : Qs(a), e === null ? Xs(
                n,
                t.type,
                t.stateNode
              ) : Bs(
                n,
                e,
                t.memoizedProps
              )) : e === null && t.stateNode !== null && Rf(
                t,
                t.memoizedProps,
                l.memoizedProps
              ));
              break;
            }
          case 27:
            if (Jt && a & 4 && t.alternate === null) {
              n = t.stateNode;
              var u = t.memoizedProps;
              try {
                Av(n), Dv(
                  t.type,
                  u,
                  n,
                  t
                );
              } catch (A) {
                Et(t, t.return, A);
              }
            }
          case 5:
            if (ee(e, t), ie(t), a & 512 && (At || l === null || ue(l, l.return)), xt) {
              if (t.flags & 32) {
                e = t.stateNode;
                try {
                  Os(e);
                } catch (A) {
                  Et(t, t.return, A);
                }
              }
              a & 4 && t.stateNode != null && (e = t.memoizedProps, Rf(
                t,
                e,
                l !== null ? l.memoizedProps : e
              )), a & 1024 && (Gi = !0);
            }
            break;
          case 6:
            if (ee(e, t), ie(t), a & 4 && xt) {
              if (t.stateNode === null)
                throw Error(m(162));
              a = t.memoizedProps, l = l !== null ? l.memoizedProps : a, e = t.stateNode;
              try {
                xm(e, l, a);
              } catch (A) {
                Et(t, t.return, A);
              }
            }
            break;
          case 3:
            if (Ee ? (Mv(), n = Ue, Ue = Ai(e.containerInfo), ee(e, t), Ue = n) : ee(e, t), ie(t), a & 4) {
              if (xt && ye && l !== null && l.memoizedState.isDehydrated)
                try {
                  yv(e.containerInfo);
                } catch (A) {
                  Et(t, t.return, A);
                }
              if (hl) {
                a = e.containerInfo, l = e.pendingChildren;
                try {
                  Ds(a, l);
                } catch (A) {
                  Et(t, t.return, A);
                }
              }
            }
            Gi && (Gi = !1, Vf(t));
            break;
          case 4:
            Ee ? (l = Ue, Ue = Ai(
              t.stateNode.containerInfo
            ), ee(e, t), ie(t), Ue = l) : (ee(e, t), ie(t)), a & 4 && hl && qf(
              t.stateNode,
              t,
              t.stateNode.pendingChildren
            );
            break;
          case 12:
            ee(e, t), ie(t);
            break;
          case 13:
            ee(e, t), ie(t), t.child.flags & 8192 && t.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Li = je()), a & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, ti(t, a)));
            break;
          case 22:
            a & 512 && (At || l === null || ue(l, l.return)), n = t.memoizedState !== null;
            var s = l !== null && l.memoizedState !== null, v = $e, r = At;
            if ($e = v || n, At = r || s, ee(e, t), At = r, $e = v, ie(t), e = t.stateNode, e._current = t, e._visibility &= -3, e._visibility |= e._pendingVisibility & 2, a & 8192 && (e._visibility = n ? e._visibility & -2 : e._visibility | 1, n && (e = $e || At, l === null || s || e || ea(t)), xt && (t.memoizedProps === null || t.memoizedProps.mode !== "manual"))) {
              t: if (l = null, xt)
                for (e = t; ; ) {
                  if (e.tag === 5 || Ee && e.tag === 26 || Jt && e.tag === 27) {
                    if (l === null) {
                      s = l = e;
                      try {
                        u = s.stateNode, n ? Im(u) : km(
                          s.stateNode,
                          s.memoizedProps
                        );
                      } catch (A) {
                        Et(s, s.return, A);
                      }
                    }
                  } else if (e.tag === 6) {
                    if (l === null) {
                      s = e;
                      try {
                        var b = s.stateNode;
                        n ? $m(b) : tv(b, s.memoizedProps);
                      } catch (A) {
                        Et(s, s.return, A);
                      }
                    }
                  } else if ((e.tag !== 22 && e.tag !== 23 || e.memoizedState === null || e === t) && e.child !== null) {
                    e.child.return = e, e = e.child;
                    continue;
                  }
                  if (e === t) break t;
                  for (; e.sibling === null; ) {
                    if (e.return === null || e.return === t)
                      break t;
                    l === e && (l = null), e = e.return;
                  }
                  l === e && (l = null), e.sibling.return = e.return, e = e.sibling;
                }
            }
            a & 4 && (a = t.updateQueue, a !== null && (l = a.retryQueue, l !== null && (a.retryQueue = null, ti(t, l))));
            break;
          case 19:
            ee(e, t), ie(t), a & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, ti(t, a)));
            break;
          case 21:
            break;
          default:
            ee(e, t), ie(t);
        }
      }
      function ie(t) {
        var e = t.flags;
        if (e & 2) {
          try {
            if (xt && (!Jt || t.tag !== 27)) {
              t: {
                for (var l = t.return; l !== null; ) {
                  if (Cf(l)) {
                    var a = l;
                    break t;
                  }
                  l = l.return;
                }
                throw Error(m(160));
              }
              switch (a.tag) {
                case 27:
                  if (Jt) {
                    var n = a.stateNode, u = Iu(t);
                    Dn(
                      t,
                      u,
                      n
                    );
                    break;
                  }
                case 5:
                  var s = a.stateNode;
                  a.flags & 32 && (Os(s), a.flags &= -33);
                  var v = Iu(t);
                  Dn(t, v, s);
                  break;
                case 3:
                case 4:
                  var r = a.stateNode.containerInfo, b = Iu(t);
                  $u(
                    t,
                    b,
                    r
                  );
                  break;
                default:
                  throw Error(m(161));
              }
            }
          } catch (A) {
            Et(t, t.return, A);
          }
          t.flags &= -3;
        }
        e & 4096 && (t.flags &= -4097);
      }
      function Vf(t) {
        if (t.subtreeFlags & 1024)
          for (t = t.child; t !== null; ) {
            var e = t;
            Vf(e), e.tag === 5 && e.flags & 1024 && Rm(e.stateNode), t = t.sibling;
          }
      }
      function Le(t, e) {
        if (e.subtreeFlags & 8772)
          for (e = e.child; e !== null; )
            Yf(t, e.alternate, e), e = e.sibling;
      }
      function ea(t) {
        for (t = t.child; t !== null; ) {
          var e = t;
          switch (e.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
              ol(4, e, e.return), ea(e);
              break;
            case 1:
              ue(e, e.return);
              var l = e.stateNode;
              typeof l.componentWillUnmount == "function" && Hf(
                e,
                e.return,
                l
              ), ea(e);
              break;
            case 26:
            case 27:
            case 5:
              ue(e, e.return), ea(e);
              break;
            case 22:
              ue(e, e.return), e.memoizedState === null && ea(e);
              break;
            default:
              ea(e);
          }
          t = t.sibling;
        }
      }
      function ml(t, e, l) {
        for (l = l && (e.subtreeFlags & 8772) !== 0, e = e.child; e !== null; ) {
          var a = e.alternate, n = t, u = e, s = u.flags;
          switch (u.tag) {
            case 0:
            case 11:
            case 15:
              ml(
                n,
                u,
                l
              ), xa(4, u);
              break;
            case 1:
              if (ml(
                n,
                u,
                l
              ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
                try {
                  n.componentDidMount();
                } catch (b) {
                  Et(a, a.return, b);
                }
              if (a = u, n = a.updateQueue, n !== null) {
                var v = a.stateNode;
                try {
                  var r = n.shared.hiddenCallbacks;
                  if (r !== null)
                    for (n.shared.hiddenCallbacks = null, n = 0; n < r.length; n++)
                      ot(r[n], v);
                } catch (b) {
                  Et(a, a.return, b);
                }
              }
              l && s & 64 && jf(u), Ul(u, u.return);
              break;
            case 26:
            case 27:
            case 5:
              ml(
                n,
                u,
                l
              ), l && a === null && s & 4 && Uf(u), Ul(u, u.return);
              break;
            case 12:
              ml(
                n,
                u,
                l
              );
              break;
            case 13:
              ml(
                n,
                u,
                l
              ), l && s & 4 && Qf(n, u);
              break;
            case 22:
              u.memoizedState === null && ml(
                n,
                u,
                l
              ), Ul(u, u.return);
              break;
            default:
              ml(
                n,
                u,
                l
              );
          }
          e = e.sibling;
        }
      }
      function ei(t, e) {
        var l = null;
        t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Ga(l));
      }
      function li(t, e) {
        t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Ga(t));
      }
      function vl(t, e, l, a) {
        if (e.subtreeFlags & 10256)
          for (e = e.child; e !== null; )
            Zf(
              t,
              e,
              l,
              a
            ), e = e.sibling;
      }
      function Zf(t, e, l, a) {
        var n = e.flags;
        switch (e.tag) {
          case 0:
          case 11:
          case 15:
            vl(
              t,
              e,
              l,
              a
            ), n & 2048 && xa(9, e);
            break;
          case 3:
            vl(
              t,
              e,
              l,
              a
            ), n & 2048 && (t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Ga(t)));
            break;
          case 12:
            if (n & 2048) {
              vl(
                t,
                e,
                l,
                a
              ), t = e.stateNode;
              try {
                var u = e.memoizedProps, s = u.id, v = u.onPostCommit;
                typeof v == "function" && v(
                  s,
                  e.alternate === null ? "mount" : "update",
                  t.passiveEffectDuration,
                  -0
                );
              } catch (r) {
                Et(e, e.return, r);
              }
            } else
              vl(
                t,
                e,
                l,
                a
              );
            break;
          case 23:
            break;
          case 22:
            u = e.stateNode, e.memoizedState !== null ? u._visibility & 4 ? vl(
              t,
              e,
              l,
              a
            ) : Ja(
              t,
              e
            ) : u._visibility & 4 ? vl(
              t,
              e,
              l,
              a
            ) : (u._visibility |= 4, la(
              t,
              e,
              l,
              a,
              (e.subtreeFlags & 10256) !== 0
            )), n & 2048 && ei(
              e.alternate,
              e
            );
            break;
          case 24:
            vl(
              t,
              e,
              l,
              a
            ), n & 2048 && li(e.alternate, e);
            break;
          default:
            vl(
              t,
              e,
              l,
              a
            );
        }
      }
      function la(t, e, l, a, n) {
        for (n = n && (e.subtreeFlags & 10256) !== 0, e = e.child; e !== null; ) {
          var u = t, s = e, v = l, r = a, b = s.flags;
          switch (s.tag) {
            case 0:
            case 11:
            case 15:
              la(
                u,
                s,
                v,
                r,
                n
              ), xa(8, s);
              break;
            case 23:
              break;
            case 22:
              var A = s.stateNode;
              s.memoizedState !== null ? A._visibility & 4 ? la(
                u,
                s,
                v,
                r,
                n
              ) : Ja(
                u,
                s
              ) : (A._visibility |= 4, la(
                u,
                s,
                v,
                r,
                n
              )), n && b & 2048 && ei(
                s.alternate,
                s
              );
              break;
            case 24:
              la(
                u,
                s,
                v,
                r,
                n
              ), n && b & 2048 && li(s.alternate, s);
              break;
            default:
              la(
                u,
                s,
                v,
                r,
                n
              );
          }
          e = e.sibling;
        }
      }
      function Ja(t, e) {
        if (e.subtreeFlags & 10256)
          for (e = e.child; e !== null; ) {
            var l = t, a = e, n = a.flags;
            switch (a.tag) {
              case 22:
                Ja(l, a), n & 2048 && ei(
                  a.alternate,
                  a
                );
                break;
              case 24:
                Ja(l, a), n & 2048 && li(
                  a.alternate,
                  a
                );
                break;
              default:
                Ja(l, a);
            }
            e = e.sibling;
          }
      }
      function Rl(t) {
        if (t.subtreeFlags & Ta)
          for (t = t.child; t !== null; )
            Gf(t), t = t.sibling;
      }
      function Gf(t) {
        switch (t.tag) {
          case 26:
            Rl(t), t.flags & Ta && (t.memoizedState !== null ? _v(
              Ue,
              t.memoizedState,
              t.memoizedProps
            ) : Ms(t.type, t.memoizedProps));
            break;
          case 5:
            Rl(t), t.flags & Ta && Ms(t.type, t.memoizedProps);
            break;
          case 3:
          case 4:
            if (Ee) {
              var e = Ue;
              Ue = Ai(
                t.stateNode.containerInfo
              ), Rl(t), Ue = e;
            } else Rl(t);
            break;
          case 22:
            t.memoizedState === null && (e = t.alternate, e !== null && e.memoizedState !== null ? (e = Ta, Ta = 16777216, Rl(t), Ta = e) : Rl(t));
            break;
          default:
            Rl(t);
        }
      }
      function Kf(t) {
        var e = t.alternate;
        if (e !== null && (t = e.child, t !== null)) {
          e.child = null;
          do
            e = t.sibling, t.sibling = null, t = e;
          while (t !== null);
        }
      }
      function La(t) {
        var e = t.deletions;
        if ((t.flags & 16) !== 0) {
          if (e !== null)
            for (var l = 0; l < e.length; l++) {
              var a = e[l];
              Qt = a, Jf(
                a,
                t
              );
            }
          Kf(t);
        }
        if (t.subtreeFlags & 10256)
          for (t = t.child; t !== null; )
            xf(t), t = t.sibling;
      }
      function xf(t) {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            La(t), t.flags & 2048 && ol(9, t, t.return);
            break;
          case 3:
            La(t);
            break;
          case 12:
            La(t);
            break;
          case 22:
            var e = t.stateNode;
            t.memoizedState !== null && e._visibility & 4 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -5, jn(t)) : La(t);
            break;
          default:
            La(t);
        }
      }
      function jn(t) {
        var e = t.deletions;
        if ((t.flags & 16) !== 0) {
          if (e !== null)
            for (var l = 0; l < e.length; l++) {
              var a = e[l];
              Qt = a, Jf(
                a,
                t
              );
            }
          Kf(t);
        }
        for (t = t.child; t !== null; ) {
          switch (e = t, e.tag) {
            case 0:
            case 11:
            case 15:
              ol(8, e, e.return), jn(e);
              break;
            case 22:
              l = e.stateNode, l._visibility & 4 && (l._visibility &= -5, jn(e));
              break;
            default:
              jn(e);
          }
          t = t.sibling;
        }
      }
      function Jf(t, e) {
        for (; Qt !== null; ) {
          var l = Qt;
          switch (l.tag) {
            case 0:
            case 11:
            case 15:
              ol(8, l, e);
              break;
            case 23:
            case 22:
              if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
                var a = l.memoizedState.cachePool.pool;
                a != null && a.refCount++;
              }
              break;
            case 24:
              Ga(l.memoizedState.cache);
          }
          if (a = l.child, a !== null) a.return = l, Qt = a;
          else
            t: for (l = t; Qt !== null; ) {
              a = Qt;
              var n = a.sibling, u = a.return;
              if (Bf(a), a === l) {
                Qt = null;
                break t;
              }
              if (n !== null) {
                n.return = u, Qt = n;
                break t;
              }
              Qt = u;
            }
        }
      }
      function ai(t) {
        var e = Ns(t);
        if (e != null) {
          if (typeof e.memoizedProps["data-testname"] != "string")
            throw Error(m(364));
          return e;
        }
        if (t = Ym(t), t === null) throw Error(m(362));
        return t.stateNode.current;
      }
      function ni(t, e) {
        var l = t.tag;
        switch (e.$$typeof) {
          case Fn:
            if (t.type === e.value) return !0;
            break;
          case wn:
            t: {
              for (e = e.value, t = [t, 0], l = 0; l < t.length; ) {
                var a = t[l++], n = a.tag, u = t[l++], s = e[u];
                if (n !== 5 && n !== 26 && n !== 27 || !Fa(a)) {
                  for (; s != null && ni(a, s); )
                    u++, s = e[u];
                  if (u === e.length) {
                    e = !0;
                    break t;
                  } else
                    for (a = a.child; a !== null; )
                      t.push(a, u), a = a.sibling;
                }
              }
              e = !1;
            }
            return e;
          case In:
            if ((l === 5 || l === 26 || l === 27) && Xm(t.stateNode, e.value))
              return !0;
            break;
          case kn:
            if ((l === 5 || l === 6 || l === 26 || l === 27) && (t = Qm(t), t !== null && 0 <= t.indexOf(e.value)))
              return !0;
            break;
          case $n:
            if ((l === 5 || l === 26 || l === 27) && (t = t.memoizedProps["data-testname"], typeof t == "string" && t.toLowerCase() === e.value.toLowerCase()))
              return !0;
            break;
          default:
            throw Error(m(365));
        }
        return !1;
      }
      function ui(t) {
        switch (t.$$typeof) {
          case Fn:
            return "<" + (R(t.value) || "Unknown") + ">";
          case wn:
            return ":has(" + (ui(t) || "") + ")";
          case In:
            return '[role="' + t.value + '"]';
          case kn:
            return '"' + t.value + '"';
          case $n:
            return '[data-testname="' + t.value + '"]';
          default:
            throw Error(m(365));
        }
      }
      function Lf(t, e) {
        var l = [];
        t = [t, 0];
        for (var a = 0; a < t.length; ) {
          var n = t[a++], u = n.tag, s = t[a++], v = e[s];
          if (u !== 5 && u !== 26 && u !== 27 || !Fa(n)) {
            for (; v != null && ni(n, v); )
              s++, v = e[s];
            if (s === e.length) l.push(n);
            else
              for (n = n.child; n !== null; )
                t.push(n, s), n = n.sibling;
          }
        }
        return l;
      }
      function ii(t, e) {
        if (!Pa) throw Error(m(363));
        t = ai(t), t = Lf(t, e), e = [], t = Array.from(t);
        for (var l = 0; l < t.length; ) {
          var a = t[l++], n = a.tag;
          if (n === 5 || n === 26 || n === 27)
            Fa(a) || e.push(a.stateNode);
          else
            for (a = a.child; a !== null; )
              t.push(a), a = a.sibling;
        }
        return e;
      }
      function ce() {
        if ((bt & 2) !== 0 && mt !== 0)
          return mt & -mt;
        if (k.T !== null) {
          var t = ra;
          return t !== 0 ? t : $l();
        }
        return _m();
      }
      function Wf() {
        Ne === 0 && (Ne = (mt & 536870912) === 0 || dt ? lt() : 536870912);
        var t = Te.current;
        return t !== null && (t.flags |= 32), Ne;
      }
      function Ft(t, e, l) {
        (t === zt && Tt === 2 || t.cancelPendingCommit !== null) && (aa(t, 0), We(
          t,
          mt,
          Ne,
          !1
        )), at(t, l), ((bt & 2) === 0 || t !== zt) && (t === zt && ((bt & 2) === 0 && (Jl |= l), Dt === 4 && We(
          t,
          mt,
          Ne,
          !1
        )), re(t));
      }
      function Pf(t, e, l) {
        if ((bt & 6) !== 0) throw Error(m(327));
        var a = !l && (e & 60) === 0 && (e & t.expiredLanes) === 0 || H(t, e), n = a ? am(t, e) : oi(t, e, !0), u = a;
        do {
          if (n === 0) {
            Na && !a && We(t, e, 0, !1);
            break;
          } else if (n === 6)
            We(
              t,
              e,
              0,
              !ke
            );
          else {
            if (l = t.current.alternate, u && !em(l)) {
              n = oi(t, e, !1), u = !1;
              continue;
            }
            if (n === 2) {
              if (u = e, t.errorRecoveryDisabledLanes & u)
                var s = 0;
              else
                s = t.pendingLanes & -536870913, s = s !== 0 ? s : s & 536870912 ? 536870912 : 0;
              if (s !== 0) {
                e = s;
                t: {
                  var v = t;
                  n = an;
                  var r = ye && v.current.memoizedState.isDehydrated;
                  if (r && (aa(v, s).flags |= 256), s = oi(
                    v,
                    s,
                    !1
                  ), s !== 2) {
                    if (Ki && !r) {
                      v.errorRecoveryDisabledLanes |= u, Jl |= u, n = 4;
                      break t;
                    }
                    u = Qe, Qe = n, u !== null && ci(u);
                  }
                  n = s;
                }
                if (u = !1, n !== 2) continue;
              }
            }
            if (n === 1) {
              aa(t, 0), We(t, e, 0, !0);
              break;
            }
            t: {
              switch (a = t, n) {
                case 0:
                case 1:
                  throw Error(m(345));
                case 4:
                  if ((e & 4194176) === e) {
                    We(
                      a,
                      e,
                      Ne,
                      !ke
                    );
                    break t;
                  }
                  break;
                case 2:
                  Qe = null;
                  break;
                case 3:
                case 5:
                  break;
                default:
                  throw Error(m(329));
              }
              if (a.finishedWork = l, a.finishedLanes = e, (e & 62914560) === e && (u = Li + 300 - je(), 10 < u)) {
                if (We(
                  a,
                  e,
                  Ne,
                  !ke
                ), Q(a, 0) !== 0) break t;
                a.timeoutHandle = gm(
                  Ff.bind(
                    null,
                    a,
                    l,
                    Qe,
                    tu,
                    Ji,
                    e,
                    Ne,
                    Jl,
                    ga,
                    ke,
                    2,
                    -0,
                    0
                  ),
                  u
                );
                break t;
              }
              Ff(
                a,
                l,
                Qe,
                tu,
                Ji,
                e,
                Ne,
                Jl,
                ga,
                ke,
                0,
                -0,
                0
              );
            }
          }
          break;
        } while (!0);
        re(t);
      }
      function ci(t) {
        Qe === null ? Qe = t : Qe.push.apply(
          Qe,
          t
        );
      }
      function Ff(t, e, l, a, n, u, s, v, r, b, A, q, Y) {
        var tt = e.subtreeFlags;
        if ((tt & 8192 || (tt & 16785408) === 16785408) && (Hm(), Gf(e), e = Um(), e !== null)) {
          t.cancelPendingCommit = e(
            ns.bind(
              null,
              t,
              l,
              a,
              n,
              s,
              v,
              r,
              1,
              q,
              Y
            )
          ), We(t, u, s, !b);
          return;
        }
        ns(
          t,
          l,
          a,
          n,
          s,
          v,
          r,
          A,
          q,
          Y
        );
      }
      function em(t) {
        for (var e = t; ; ) {
          var l = e.tag;
          if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
            for (var a = 0; a < l.length; a++) {
              var n = l[a], u = n.getSnapshot;
              n = n.value;
              try {
                if (!me(u(), n)) return !1;
              } catch {
                return !1;
              }
            }
          if (l = e.child, e.subtreeFlags & 16384 && l !== null)
            l.return = e, e = l;
          else {
            if (e === t) break;
            for (; e.sibling === null; ) {
              if (e.return === null || e.return === t) return !0;
              e = e.return;
            }
            e.sibling.return = e.return, e = e.sibling;
          }
        }
        return !0;
      }
      function We(t, e, l, a) {
        e &= ~xi, e &= ~Jl, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
        for (var n = e; 0 < n; ) {
          var u = 31 - se(n), s = 1 << u;
          a[u] = -1, n &= ~s;
        }
        l !== 0 && F(t, l, e);
      }
      function wf() {
        return (bt & 6) === 0 ? (nl(0), !1) : !0;
      }
      function fi() {
        if (ft !== null) {
          if (Tt === 0)
            var t = ft.return;
          else
            t = ft, Ie = Kl = null, Nu(t), Ea = null, tn = 0, t = ft;
          for (; t !== null; )
            Df(t.alternate, t), t = t.return;
          ft = null;
        }
      }
      function aa(t, e) {
        t.finishedWork = null, t.finishedLanes = 0;
        var l = t.timeoutHandle;
        l !== Mi && (t.timeoutHandle = Mi, Mm(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), fi(), zt = t, ft = l = pl(t.current, null), mt = e, Tt = 0, pe = null, ke = !1, Na = H(t, e), Ki = !1, ga = Ne = xi = Jl = zl = Dt = 0, Qe = an = null, Ji = !1, (e & 8) !== 0 && (e |= e & 32);
        var a = t.entangledLanes;
        if (a !== 0)
          for (t = t.entanglements, a &= e; 0 < a; ) {
            var n = 31 - se(a), u = 1 << n;
            e |= t[n], a &= ~u;
          }
        return tl = e, _l(), l;
      }
      function If(t, e) {
        ut = null, k.H = Be, e === ka ? (e = he(), Tt = 3) : e === Qi ? (e = he(), Tt = 4) : Tt = e === Ps ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, pe = e, ft === null && (Dt = 1, gn(
          t,
          w(e, t.current)
        ));
      }
      function $f() {
        var t = Te.current;
        return t === null ? !0 : (mt & 4194176) === mt ? Ye === null : (mt & 62914560) === mt || (mt & 536870912) !== 0 ? t === Ye : !1;
      }
      function kf() {
        var t = k.H;
        return k.H = Be, t === null ? Be : t;
      }
      function ts() {
        var t = k.A;
        return k.A = xv, t;
      }
      function si() {
        Dt = 4, ke || (mt & 4194176) !== mt && Te.current !== null || (Na = !0), (zl & 134217727) === 0 && (Jl & 134217727) === 0 || zt === null || We(
          zt,
          mt,
          Ne,
          !1
        );
      }
      function oi(t, e, l) {
        var a = bt;
        bt |= 2;
        var n = kf(), u = ts();
        (zt !== t || mt !== e) && (tu = null, aa(t, e)), e = !1;
        var s = Dt;
        t: do
          try {
            if (Tt !== 0 && ft !== null) {
              var v = ft, r = pe;
              switch (Tt) {
                case 8:
                  fi(), s = 6;
                  break t;
                case 3:
                case 2:
                case 6:
                  Te.current === null && (e = !0);
                  var b = Tt;
                  if (Tt = 0, pe = null, na(t, v, r, b), l && Na) {
                    s = 0;
                    break t;
                  }
                  break;
                default:
                  b = Tt, Tt = 0, pe = null, na(t, v, r, b);
              }
            }
            lm(), s = Dt;
            break;
          } catch (A) {
            If(t, A);
          }
        while (!0);
        return e && t.shellSuspendCounter++, Ie = Kl = null, bt = a, k.H = n, k.A = u, ft === null && (zt = null, mt = 0, _l()), s;
      }
      function lm() {
        for (; ft !== null; ) es(ft);
      }
      function am(t, e) {
        var l = bt;
        bt |= 2;
        var a = kf(), n = ts();
        zt !== t || mt !== e ? (tu = null, nn = je() + 500, aa(t, e)) : Na = H(
          t,
          e
        );
        t: do
          try {
            if (Tt !== 0 && ft !== null) {
              e = ft;
              var u = pe;
              e: switch (Tt) {
                case 1:
                  Tt = 0, pe = null, na(t, e, u, 1);
                  break;
                case 2:
                  if (_e(u)) {
                    Tt = 0, pe = null, ls(e);
                    break;
                  }
                  e = function() {
                    Tt === 2 && zt === t && (Tt = 7), re(t);
                  }, u.then(e, e);
                  break t;
                case 3:
                  Tt = 7;
                  break t;
                case 4:
                  Tt = 5;
                  break t;
                case 7:
                  _e(u) ? (Tt = 0, pe = null, ls(e)) : (Tt = 0, pe = null, na(t, e, u, 7));
                  break;
                case 5:
                  var s = null;
                  switch (ft.tag) {
                    case 26:
                      s = ft.memoizedState;
                    case 5:
                    case 27:
                      var v = ft, r = v.type, b = v.pendingProps;
                      if (s ? Zs(s) : gs(r, b)) {
                        Tt = 0, pe = null;
                        var A = v.sibling;
                        if (A !== null) ft = A;
                        else {
                          var q = v.return;
                          q !== null ? (ft = q, Hn(q)) : ft = null;
                        }
                        break e;
                      }
                  }
                  Tt = 0, pe = null, na(t, e, u, 5);
                  break;
                case 6:
                  Tt = 0, pe = null, na(t, e, u, 6);
                  break;
                case 8:
                  fi(), Dt = 6;
                  break t;
                default:
                  throw Error(m(462));
              }
            }
            nm();
            break;
          } catch (Y) {
            If(t, Y);
          }
        while (!0);
        return Ie = Kl = null, k.H = a, k.A = n, bt = l, ft !== null ? 0 : (zt = null, mt = 0, _l(), Dt);
      }
      function nm() {
        for (; ft !== null && !Rv(); )
          es(ft);
      }
      function es(t) {
        var e = Tf(
          t.alternate,
          t,
          tl
        );
        t.memoizedProps = t.pendingProps, e === null ? Hn(t) : ft = e;
      }
      function ls(t) {
        var e = t, l = e.alternate;
        switch (e.tag) {
          case 15:
          case 0:
            e = hf(
              l,
              e,
              e.pendingProps,
              e.type,
              void 0,
              mt
            );
            break;
          case 11:
            e = hf(
              l,
              e,
              e.pendingProps,
              e.type.render,
              e.ref,
              mt
            );
            break;
          case 5:
            Nu(e);
          default:
            Df(l, e), e = ft = fs(e, tl), e = Tf(l, e, tl);
        }
        t.memoizedProps = t.pendingProps, e === null ? Hn(t) : ft = e;
      }
      function na(t, e, l, a) {
        Ie = Kl = null, Nu(e), Ea = null, tn = 0;
        var n = e.return;
        try {
          if (Fo(
            t,
            n,
            e,
            l,
            mt
          )) {
            Dt = 1, gn(
              t,
              w(l, t.current)
            ), ft = null;
            return;
          }
        } catch (u) {
          if (n !== null) throw ft = n, u;
          Dt = 1, gn(
            t,
            w(l, t.current)
          ), ft = null;
          return;
        }
        e.flags & 32768 ? (dt || a === 1 ? t = !0 : Na || (mt & 536870912) !== 0 ? t = !1 : (ke = t = !0, (a === 2 || a === 3 || a === 6) && (a = Te.current, a !== null && a.tag === 13 && (a.flags |= 16384))), as(e, t)) : Hn(e);
      }
      function Hn(t) {
        var e = t;
        do {
          if ((e.flags & 32768) !== 0) {
            as(
              e,
              ke
            );
            return;
          }
          t = e.return;
          var l = Io(
            e.alternate,
            e,
            tl
          );
          if (l !== null) {
            ft = l;
            return;
          }
          if (e = e.sibling, e !== null) {
            ft = e;
            return;
          }
          ft = e = t;
        } while (e !== null);
        Dt === 0 && (Dt = 5);
      }
      function as(t, e) {
        do {
          var l = $o(t.alternate, t);
          if (l !== null) {
            l.flags &= 32767, ft = l;
            return;
          }
          if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
            ft = t;
            return;
          }
          ft = t = l;
        } while (t !== null);
        Dt = 6, ft = null;
      }
      function ns(t, e, l, a, n, u, s, v, r, b) {
        var A = k.T, q = Yl();
        try {
          le(2), k.T = null, um(
            t,
            e,
            l,
            a,
            q,
            n,
            u,
            s,
            v,
            r,
            b
          );
        } finally {
          k.T = A, le(q);
        }
      }
      function um(t, e, l, a, n, u, s, v) {
        do
          Cl();
        while (Ll !== null);
        if ((bt & 6) !== 0) throw Error(m(327));
        var r = t.finishedWork;
        if (a = t.finishedLanes, r === null) return null;
        if (t.finishedWork = null, t.finishedLanes = 0, r === t.current) throw Error(m(177));
        t.callbackNode = null, t.callbackPriority = 0, t.cancelPendingCommit = null;
        var b = r.lanes | r.childLanes;
        if (b |= Ri, It(
          t,
          a,
          b,
          u,
          s,
          v
        ), t === zt && (ft = zt = null, mt = 0), (r.subtreeFlags & 10256) === 0 && (r.flags & 10256) === 0 || eu || (eu = !0, Wi = b, Pi = l, sm(Hi, function() {
          return Cl(), null;
        })), l = (r.flags & 15990) !== 0, (r.subtreeFlags & 15990) !== 0 || l ? (l = k.T, k.T = null, u = Yl(), le(2), s = bt, bt |= 4, ko(t, r), Xf(r, t), Tm(t.containerInfo), t.current = r, Yf(t, r.alternate, r), Cv(), bt = s, le(u), k.T = l) : t.current = r, eu ? (eu = !1, Ll = t, un = a) : us(t, b), b = t.pendingLanes, b === 0 && (Tl = null), C(r.stateNode), re(t), e !== null)
          for (n = t.onRecoverableError, r = 0; r < e.length; r++)
            b = e[r], n(b.value, {
              componentStack: b.stack
            });
        return (un & 3) !== 0 && Cl(), b = t.pendingLanes, (a & 4194218) !== 0 && (b & 42) !== 0 ? t === Fi ? cn++ : (cn = 0, Fi = t) : cn = 0, nl(0), null;
      }
      function us(t, e) {
        (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Ga(e)));
      }
      function Cl() {
        if (Ll !== null) {
          var t = Ll, e = Wi;
          Wi = 0;
          var l = jt(un), a = 32 > l ? 32 : l;
          l = k.T;
          var n = Yl();
          try {
            if (le(a), k.T = null, Ll === null)
              var u = !1;
            else {
              a = Pi, Pi = null;
              var s = Ll, v = un;
              if (Ll = null, un = 0, (bt & 6) !== 0)
                throw Error(m(331));
              var r = bt;
              if (bt |= 4, xf(s.current), Zf(
                s,
                s.current,
                v,
                a
              ), bt = r, nl(0, !1), oe && typeof oe.onPostCommitFiberRoot == "function")
                try {
                  oe.onPostCommitFiberRoot(wa, s);
                } catch {
                }
              u = !0;
            }
            return u;
          } finally {
            le(n), k.T = l, us(t, e);
          }
        }
        return !1;
      }
      function is(t, e, l) {
        e = w(l, e), e = qu(t.stateNode, e, 2), t = Oe(t, e, 2), t !== null && (at(t, 2), re(t));
      }
      function Et(t, e, l) {
        if (t.tag === 3)
          is(t, t, l);
        else
          for (; e !== null; ) {
            if (e.tag === 3) {
              is(
                e,
                t,
                l
              );
              break;
            } else if (e.tag === 1) {
              var a = e.stateNode;
              if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Tl === null || !Tl.has(a))) {
                t = w(l, t), l = sf(2), a = Oe(e, l, 2), a !== null && (of(
                  l,
                  a,
                  e,
                  t
                ), at(a, 2), re(a));
                break;
              }
            }
            e = e.return;
          }
      }
      function mi(t, e, l) {
        var a = t.pingCache;
        if (a === null) {
          a = t.pingCache = new Jv();
          var n = /* @__PURE__ */ new Set();
          a.set(e, n);
        } else
          n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
        n.has(l) || (Ki = !0, n.add(l), t = im.bind(null, t, e, l), e.then(t, t));
      }
      function im(t, e, l) {
        var a = t.pingCache;
        a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, zt === t && (mt & l) === l && (Dt === 4 || Dt === 3 && (mt & 62914560) === mt && 300 > je() - Li ? (bt & 2) === 0 && aa(t, 0) : xi |= l, ga === mt && (ga = 0)), re(t);
      }
      function cs(t, e) {
        e === 0 && (e = $()), t = Me(t, e), t !== null && (at(t, e), re(t));
      }
      function cm(t) {
        var e = t.memoizedState, l = 0;
        e !== null && (l = e.retryLane), cs(t, l);
      }
      function fm(t, e) {
        var l = 0;
        switch (t.tag) {
          case 13:
            var a = t.stateNode, n = t.memoizedState;
            n !== null && (l = n.retryLane);
            break;
          case 19:
            a = t.stateNode;
            break;
          case 22:
            a = t.stateNode._retryCache;
            break;
          default:
            throw Error(m(314));
        }
        a !== null && a.delete(e), cs(t, l);
      }
      function sm(t, e) {
        return Qn(t, e);
      }
      function om(t, e, l, a) {
        this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
      }
      function vi(t) {
        return t = t.prototype, !(!t || !t.isReactComponent);
      }
      function pl(t, e) {
        var l = t.alternate;
        return l === null ? (l = o(
          t.tag,
          e,
          t.key,
          t.mode
        ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 31457280, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : {
          lanes: e.lanes,
          firstContext: e.firstContext
        }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
      }
      function fs(t, e) {
        t.flags &= 31457282;
        var l = t.alternate;
        return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
          lanes: e.lanes,
          firstContext: e.firstContext
        }), t;
      }
      function Un(t, e, l, a, n, u) {
        var s = 0;
        if (a = t, typeof t == "function") vi(t) && (s = 1);
        else if (typeof t == "string")
          s = Ee && Jt ? qs(t, l, Gt.current) ? 26 : Ks(t) ? 27 : 5 : Ee ? qs(
            t,
            l,
            Gt.current
          ) ? 26 : 5 : Jt && Ks(t) ? 27 : 5;
        else
          t: switch (t) {
            case ia:
              return ql(
                l.children,
                n,
                u,
                e
              );
            case rs:
              s = 8, n |= 24;
              break;
            case yi:
              return t = o(12, l, e, n | 2), t.elementType = yi, t.lanes = u, t;
            case Si:
              return t = o(13, l, e, n), t.elementType = Si, t.lanes = u, t;
            case bi:
              return t = o(19, l, e, n), t.elementType = bi, t.lanes = u, t;
            case ys:
              return ss(l, n, u, e);
            default:
              if (typeof t == "object" && t !== null)
                switch (t.$$typeof) {
                  case dm:
                  case dl:
                    s = 10;
                    break t;
                  case hs:
                    s = 9;
                    break t;
                  case Ei:
                    s = 11;
                    break t;
                  case zi:
                    s = 14;
                    break t;
                  case rl:
                    s = 16, a = null;
                    break t;
                }
              s = 29, l = Error(
                m(
                  130,
                  t === null ? "null" : typeof t,
                  ""
                )
              ), a = null;
          }
        return e = o(s, l, e, n), e.elementType = t, e.type = a, e.lanes = u, e;
      }
      function ql(t, e, l, a) {
        return t = o(7, t, a, e), t.lanes = l, t;
      }
      function ss(t, e, l, a) {
        t = o(22, t, a, e), t.elementType = ys, t.lanes = l;
        var n = {
          _visibility: 1,
          _pendingVisibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
          _current: null,
          detach: function() {
            var u = n._current;
            if (u === null) throw Error(m(456));
            if ((n._pendingVisibility & 2) === 0) {
              var s = Me(u, 2);
              s !== null && (n._pendingVisibility |= 2, Ft(s, u, 2));
            }
          },
          attach: function() {
            var u = n._current;
            if (u === null) throw Error(m(456));
            if ((n._pendingVisibility & 2) !== 0) {
              var s = Me(u, 2);
              s !== null && (n._pendingVisibility &= -3, Ft(s, u, 2));
            }
          }
        };
        return t.stateNode = n, t;
      }
      function pi(t, e, l) {
        return t = o(6, t, null, e), t.lanes = l, t;
      }
      function di(t, e, l) {
        return e = o(
          4,
          t.children !== null ? t.children : [],
          t.key,
          e
        ), e.lanes = l, e.stateNode = {
          containerInfo: t.containerInfo,
          pendingChildren: null,
          implementation: t.implementation
        }, e;
      }
      function mm(t, e, l, a, n, u, s, v) {
        this.tag = 1, this.containerInfo = t, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = Mi, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = B(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.finishedLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = B(0), this.hiddenUpdates = B(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = v, this.incompleteTransitions = /* @__PURE__ */ new Map();
      }
      function os(t, e, l, a, n, u, s, v, r, b, A, q) {
        return t = new mm(
          t,
          e,
          l,
          s,
          v,
          r,
          b,
          q
        ), e = 1, u === !0 && (e |= 24), u = o(3, null, null, e), t.current = u, u.stateNode = t, e = Lu(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
          element: a,
          isDehydrated: l,
          cache: e
        }, kl(u), t;
      }
      function ms(t) {
        return t ? (t = sa, t) : sa;
      }
      function vs(t) {
        var e = t._reactInternals;
        if (e === void 0)
          throw typeof t.render == "function" ? Error(m(188)) : (t = Object.keys(t).join(","), Error(m(268, t)));
        return t = U(e), t = t !== null ? X(t) : null, t === null ? null : Wa(t.stateNode);
      }
      function ps(t, e, l, a, n, u) {
        n = ms(n), a.context === null ? a.context = n : a.pendingContext = n, a = Re(e), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = Oe(t, a, e), l !== null && (Ft(l, t, e), Ze(l, t, e));
      }
      function ds(t, e) {
        if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
          var l = t.retryLane;
          t.retryLane = l !== 0 && l < e ? l : e;
        }
      }
      function ri(t, e) {
        ds(t, e), (t = t.alternate) && ds(t, e);
      }
      var ct = {}, vm = hc, fe = _o(), hi = Object.assign, pm = Symbol.for("react.element"), Rn = Symbol.for("react.transitional.element"), ua = Symbol.for("react.portal"), ia = Symbol.for("react.fragment"), rs = Symbol.for("react.strict_mode"), yi = Symbol.for("react.profiler"), dm = Symbol.for("react.provider"), hs = Symbol.for("react.consumer"), dl = Symbol.for("react.context"), Ei = Symbol.for("react.forward_ref"), Si = Symbol.for("react.suspense"), bi = Symbol.for("react.suspense_list"), zi = Symbol.for("react.memo"), rl = Symbol.for("react.lazy"), ys = Symbol.for("react.offscreen"), rm = Symbol.for("react.memo_cache_sentinel"), Es = Symbol.iterator, hm = Symbol.for("react.client.reference"), k = vm.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ti, Ss, Ni = !1, Cn = Array.isArray, ym = i.rendererVersion, Em = i.rendererPackageName, bs = i.extraDevToolsConfig, Wa = i.getPublicInstance, Sm = i.getRootHostContext, bm = i.getChildHostContext, zm = i.prepareForCommit, Tm = i.resetAfterCommit, Nm = i.createInstance, gi = i.appendInitialChild, zs = i.finalizeInitialChildren, qn = i.shouldSetTextContent, Ts = i.createTextInstance, gm = i.scheduleTimeout, Mm = i.cancelTimeout, Mi = i.noTimeout, Pe = i.isPrimaryRenderer;
      i.warnsIfNotActing;
      var xt = i.supportsMutation, hl = i.supportsPersistence, ye = i.supportsHydration, Ns = i.getInstanceFromNode;
      i.beforeActiveInstanceBlur, i.afterActiveInstanceBlur;
      var Om = i.preparePortalMount;
      i.prepareScopeUpdate, i.getInstanceFromScope;
      var le = i.setCurrentUpdatePriority, Yl = i.getCurrentUpdatePriority, _m = i.resolveUpdatePriority;
      i.resolveEventType, i.resolveEventTimeStamp;
      var Am = i.shouldAttemptEagerTransition, Dm = i.detachDeletedInstance;
      i.requestPostPaintCallback;
      var jm = i.maySuspendCommit, gs = i.preloadInstance, Hm = i.startSuspendingCommit, Ms = i.suspendInstance, Um = i.waitForCommitToBeReady, ca = i.NotPendingTransition, Bl = i.HostTransitionContext, Rm = i.resetFormInstance;
      i.bindToConsole;
      var Cm = i.supportsMicrotasks, qm = i.scheduleMicrotask, Pa = i.supportsTestSelectors, Ym = i.findFiberRoot, Bm = i.getBoundingRect, Qm = i.getTextContent, Fa = i.isHiddenSubtree, Xm = i.matchAccessibilityRole, Vm = i.setFocusIfFocusable, Zm = i.setupIntersectionObserver, Gm = i.appendChild, Km = i.appendChildToContainer, xm = i.commitTextUpdate, Jm = i.commitMount, Lm = i.commitUpdate, Wm = i.insertBefore, Pm = i.insertInContainerBefore, Fm = i.removeChild, wm = i.removeChildFromContainer, Os = i.resetTextContent, Im = i.hideInstance, $m = i.hideTextInstance, km = i.unhideInstance, tv = i.unhideTextInstance, ev = i.clearContainer, lv = i.cloneInstance, _s = i.createContainerChildSet, As = i.appendChildToContainerChildSet, av = i.finalizeContainerChildren, Ds = i.replaceContainerChildren, js = i.cloneHiddenInstance, Hs = i.cloneHiddenTextInstance, Oi = i.isSuspenseInstancePending, _i = i.isSuspenseInstanceFallback, nv = i.getSuspenseInstanceFallbackErrorDetails, uv = i.registerSuspenseInstanceRetry, iv = i.canHydrateFormStateMarker, cv = i.isFormStateMarkerMatching, Us = i.getNextHydratableSibling, Rs = i.getFirstHydratableChild, fv = i.getFirstHydratableChildWithinContainer, sv = i.getFirstHydratableChildWithinSuspenseInstance, ov = i.canHydrateInstance, mv = i.canHydrateTextInstance, vv = i.canHydrateSuspenseInstance, pv = i.hydrateInstance, dv = i.hydrateTextInstance, rv = i.hydrateSuspenseInstance, hv = i.getNextHydratableInstanceAfterSuspenseInstance, yv = i.commitHydratedContainer, Ev = i.commitHydratedSuspenseInstance, Sv = i.clearSuspenseBoundary, bv = i.clearSuspenseBoundaryFromContainer, Cs = i.shouldDeleteUnhydratedTailInstances;
      i.diffHydratedPropsForDevWarnings, i.diffHydratedTextForDevWarnings, i.describeHydratableInstanceForDevWarnings;
      var zv = i.validateHydratableInstance, Tv = i.validateHydratableTextInstance, Ee = i.supportsResources, qs = i.isHostHoistableType, Ai = i.getHoistableRoot, Ys = i.getResource, Bs = i.acquireResource, Qs = i.releaseResource, Nv = i.hydrateHoistable, Xs = i.mountHoistable, Vs = i.unmountHoistable, gv = i.createHoistableInstance, Mv = i.prepareToCommitHoistables, Ov = i.mayResourceSuspendCommit, Zs = i.preloadResource, _v = i.suspendResource, Jt = i.supportsSingletons, Gs = i.resolveSingletonInstance, Av = i.clearSingleton, Dv = i.acquireSingletonInstance, jv = i.releaseSingletonInstance, Ks = i.isHostSingletonType, Di = [], fa = -1, sa = {}, se = Math.clz32 ? Math.clz32 : Z, Hv = Math.log, Uv = Math.LN2, Yn = 128, Bn = 4194304, Qn = fe.unstable_scheduleCallback, ji = fe.unstable_cancelCallback, Rv = fe.unstable_shouldYield, Cv = fe.unstable_requestPaint, je = fe.unstable_now, xs = fe.unstable_ImmediatePriority, qv = fe.unstable_UserBlockingPriority, Hi = fe.unstable_NormalPriority, Yv = fe.unstable_IdlePriority, Bv = fe.log, Qv = fe.unstable_setDisableYieldValue, wa = null, oe = null, me = typeof Object.is == "function" ? Object.is : x, Js = /* @__PURE__ */ new WeakMap(), oa = [], ma = 0, Xn = null, Vn = 0, Se = [], be = 0, Ql = null, Fe = 1, we = "", Gt = P(null), Ia = P(null), yl = P(null), Zn = P(null), wt = null, Lt = null, dt = !1, He = null, qe = !1, Ui = Error(m(519)), ze = [], va = 0, Ri = 0, Gn = null, pa = null, Ci = !1, Kn = !1, qi = !1, da = 0, $a = null, Yi = 0, ra = 0, ha = null, El = !1, Bi = !1, Xv = Object.prototype.hasOwnProperty, ka = Error(m(460)), Qi = Error(m(474)), xn = { then: function() {
      } }, ya = null, Ea = null, tn = 0, Xl = Dl(!0), Ls = Dl(!1), Sa = P(null), Jn = P(0), Te = P(null), Ye = null, Yt = P(0), Sl = 0, ut = null, St = null, Ct = null, Ln = !1, ba = !1, Vl = !1, Wn = 0, en = 0, za = null, Vv = 0, Xi = function() {
        return { lastEffect: null, events: null, stores: null, memoCache: null };
      }, Be = {
        readContext: Kt,
        use: Sn,
        useCallback: Ut,
        useContext: Ut,
        useEffect: Ut,
        useImperativeHandle: Ut,
        useLayoutEffect: Ut,
        useInsertionEffect: Ut,
        useMemo: Ut,
        useReducer: Ut,
        useRef: Ut,
        useState: Ut,
        useDebugValue: Ut,
        useDeferredValue: Ut,
        useTransition: Ut,
        useSyncExternalStore: Ut,
        useId: Ut
      };
      Be.useCacheRefresh = Ut, Be.useMemoCache = Ut, Be.useHostTransitionStatus = Ut, Be.useFormState = Ut, Be.useActionState = Ut, Be.useOptimistic = Ut;
      var Zl = {
        readContext: Kt,
        use: Sn,
        useCallback: function(t, e) {
          return te().memoizedState = [
            t,
            e === void 0 ? null : e
          ], t;
        },
        useContext: Kt,
        useEffect: xc,
        useImperativeHandle: function(t, e, l) {
          l = l != null ? l.concat([t]) : null, zn(
            4194308,
            4,
            Wc.bind(null, e, t),
            l
          );
        },
        useLayoutEffect: function(t, e) {
          return zn(4194308, 4, t, e);
        },
        useInsertionEffect: function(t, e) {
          zn(4, 2, t, e);
        },
        useMemo: function(t, e) {
          var l = te();
          e = e === void 0 ? null : e;
          var a = t();
          if (Vl) {
            G(!0);
            try {
              t();
            } finally {
              G(!1);
            }
          }
          return l.memoizedState = [a, e], a;
        },
        useReducer: function(t, e, l) {
          var a = te();
          if (l !== void 0) {
            var n = l(e);
            if (Vl) {
              G(!0);
              try {
                l(e);
              } finally {
                G(!1);
              }
            }
          } else n = e;
          return a.memoizedState = a.baseState = n, t = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: n
          }, a.queue = t, t = t.dispatch = Po.bind(
            null,
            ut,
            t
          ), [a.memoizedState, t];
        },
        useRef: function(t) {
          var e = te();
          return t = { current: t }, e.memoizedState = t;
        },
        useState: function(t) {
          t = _u(t);
          var e = t.queue, l = lf.bind(
            null,
            ut,
            e
          );
          return e.dispatch = l, [t.memoizedState, l];
        },
        useDebugValue: ju,
        useDeferredValue: function(t, e) {
          var l = te();
          return Hu(l, t, e);
        },
        useTransition: function() {
          var t = _u(!1);
          return t = $c.bind(
            null,
            ut,
            t.queue,
            !0,
            !1
          ), te().memoizedState = t, [!1, t];
        },
        useSyncExternalStore: function(t, e, l) {
          var a = ut, n = te();
          if (dt) {
            if (l === void 0)
              throw Error(m(407));
            l = l();
          } else {
            if (l = e(), zt === null)
              throw Error(m(349));
            (mt & 60) !== 0 || Ac(a, e, l);
          }
          n.memoizedState = l;
          var u = { value: l, getSnapshot: e };
          return n.queue = u, xc(jc.bind(null, a, u, t), [
            t
          ]), a.flags |= 2048, ta(
            9,
            Dc.bind(
              null,
              a,
              u,
              l,
              e
            ),
            { destroy: void 0 },
            null
          ), l;
        },
        useId: function() {
          var t = te(), e = zt.identifierPrefix;
          if (dt) {
            var l = we, a = Fe;
            l = (a & ~(1 << 32 - se(a) - 1)).toString(32) + l, e = ":" + e + "R" + l, l = Wn++, 0 < l && (e += "H" + l.toString(32)), e += ":";
          } else
            l = Vv++, e = ":" + e + "r" + l.toString(32) + ":";
          return t.memoizedState = e;
        },
        useCacheRefresh: function() {
          return te().memoizedState = Wo.bind(
            null,
            ut
          );
        }
      };
      Zl.useMemoCache = gu, Zl.useHostTransitionStatus = Uu, Zl.useFormState = Xc, Zl.useActionState = Xc, Zl.useOptimistic = function(t) {
        var e = te();
        e.memoizedState = e.baseState = t;
        var l = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null
        };
        return e.queue = l, e = Ru.bind(
          null,
          ut,
          !0,
          l
        ), l.dispatch = e, [t, e];
      };
      var bl = {
        readContext: Kt,
        use: Sn,
        useCallback: Fc,
        useContext: Kt,
        useEffect: Du,
        useImperativeHandle: Pc,
        useInsertionEffect: Jc,
        useLayoutEffect: Lc,
        useMemo: wc,
        useReducer: bn,
        useRef: Kc,
        useState: function() {
          return bn(Ke);
        },
        useDebugValue: ju,
        useDeferredValue: function(t, e) {
          var l = Rt();
          return Ic(
            l,
            St.memoizedState,
            t,
            e
          );
        },
        useTransition: function() {
          var t = bn(Ke)[0], e = Rt().memoizedState;
          return [
            typeof t == "boolean" ? t : Qa(t),
            e
          ];
        },
        useSyncExternalStore: _c,
        useId: tf
      };
      bl.useCacheRefresh = ef, bl.useMemoCache = gu, bl.useHostTransitionStatus = Uu, bl.useFormState = Vc, bl.useActionState = Vc, bl.useOptimistic = function(t, e) {
        var l = Rt();
        return Rc(l, St, t, e);
      };
      var Gl = {
        readContext: Kt,
        use: Sn,
        useCallback: Fc,
        useContext: Kt,
        useEffect: Du,
        useImperativeHandle: Pc,
        useInsertionEffect: Jc,
        useLayoutEffect: Lc,
        useMemo: wc,
        useReducer: Ou,
        useRef: Kc,
        useState: function() {
          return Ou(Ke);
        },
        useDebugValue: ju,
        useDeferredValue: function(t, e) {
          var l = Rt();
          return St === null ? Hu(l, t, e) : Ic(
            l,
            St.memoizedState,
            t,
            e
          );
        },
        useTransition: function() {
          var t = Ou(Ke)[0], e = Rt().memoizedState;
          return [
            typeof t == "boolean" ? t : Qa(t),
            e
          ];
        },
        useSyncExternalStore: _c,
        useId: tf
      };
      Gl.useCacheRefresh = ef, Gl.useMemoCache = gu, Gl.useHostTransitionStatus = Uu, Gl.useFormState = Gc, Gl.useActionState = Gc, Gl.useOptimistic = function(t, e) {
        var l = Rt();
        return St !== null ? Rc(l, St, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
      };
      var Vi = {
        isMounted: function(t) {
          return (t = t._reactInternals) ? g(t) === t : !1;
        },
        enqueueSetState: function(t, e, l) {
          t = t._reactInternals;
          var a = ce(), n = Re(a);
          n.payload = e, l != null && (n.callback = l), e = Oe(t, n, a), e !== null && (Ft(e, t, a), Ze(e, t, a));
        },
        enqueueReplaceState: function(t, e, l) {
          t = t._reactInternals;
          var a = ce(), n = Re(a);
          n.tag = 1, n.payload = e, l != null && (n.callback = l), e = Oe(t, n, a), e !== null && (Ft(e, t, a), Ze(e, t, a));
        },
        enqueueForceUpdate: function(t, e) {
          t = t._reactInternals;
          var l = ce(), a = Re(l);
          a.tag = 2, e != null && (a.callback = e), e = Oe(t, a, l), e !== null && (Ft(e, t, l), Ze(e, t, l));
        }
      }, Ws = typeof reportError == "function" ? reportError : function(t) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
          var e = new window.ErrorEvent("error", {
            bubbles: !0,
            cancelable: !0,
            message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
            error: t
          });
          if (!window.dispatchEvent(e)) return;
        } else if (typeof process == "object" && typeof process.emit == "function") {
          process.emit("uncaughtException", t);
          return;
        }
        console.error(t);
      }, Ps = Error(m(461)), Bt = !1, Zi = { dehydrated: null, treeContext: null, retryLane: 0 }, Pn = P(null), Kl = null, Ie = null, Zv = typeof AbortController < "u" ? AbortController : function() {
        var t = [], e = this.signal = {
          aborted: !1,
          addEventListener: function(l, a) {
            t.push(a);
          }
        };
        this.abort = function() {
          e.aborted = !0, t.forEach(function(l) {
            return l();
          });
        };
      }, Gv = fe.unstable_scheduleCallback, Kv = fe.unstable_NormalPriority, _t = {
        $$typeof: dl,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0
      }, Fs = k.S;
      k.S = function(t, e) {
        typeof e == "object" && e !== null && typeof e.then == "function" && Ca(t, e), Fs !== null && Fs(t, e);
      };
      var xl = P(null), $e = !1, At = !1, Gi = !1, ws = typeof WeakSet == "function" ? WeakSet : Set, Qt = null, Is = !1, qt = null, ve = !1, Ue = null, Ta = 8192, xv = {
        getCacheForType: function(t) {
          var e = Kt(_t), l = e.data.get(t);
          return l === void 0 && (l = t(), e.data.set(t, l)), l;
        }
      }, Fn = 0, wn = 1, In = 2, $n = 3, kn = 4;
      if (typeof Symbol == "function" && Symbol.for) {
        var ln = Symbol.for;
        Fn = ln("selector.component"), wn = ln("selector.has_pseudo_class"), In = ln("selector.role"), $n = ln("selector.test_id"), kn = ln("selector.text");
      }
      var Jv = typeof WeakMap == "function" ? WeakMap : Map, bt = 0, zt = null, ft = null, mt = 0, Tt = 0, pe = null, ke = !1, Na = !1, Ki = !1, tl = 0, Dt = 0, zl = 0, Jl = 0, xi = 0, Ne = 0, ga = 0, an = null, Qe = null, Ji = !1, Li = 0, nn = 1 / 0, tu = null, Tl = null, eu = !1, Ll = null, un = 0, Wi = 0, Pi = null, cn = 0, Fi = null;
      return ct.attemptContinuousHydration = function(t) {
        if (t.tag === 13) {
          var e = Me(t, 67108864);
          e !== null && Ft(e, t, 67108864), ri(t, 67108864);
        }
      }, ct.attemptHydrationAtCurrentPriority = function(t) {
        if (t.tag === 13) {
          var e = ce(), l = Me(t, e);
          l !== null && Ft(l, t, e), ri(t, e);
        }
      }, ct.attemptSynchronousHydration = function(t) {
        switch (t.tag) {
          case 3:
            if (t = t.stateNode, t.current.memoizedState.isDehydrated) {
              var e = V(t.pendingLanes);
              if (e !== 0) {
                for (t.pendingLanes |= 2, t.entangledLanes |= 2; e; ) {
                  var l = 1 << 31 - se(e);
                  t.entanglements[1] |= l, e &= ~l;
                }
                re(t), (bt & 6) === 0 && (nn = je() + 500, nl(0));
              }
            }
            break;
          case 13:
            e = Me(t, 2), e !== null && Ft(e, t, 2), wf(), ri(t, 2);
        }
      }, ct.batchedUpdates = function(t, e) {
        return t(e);
      }, ct.createComponentSelector = function(t) {
        return { $$typeof: Fn, value: t };
      }, ct.createContainer = function(t, e, l, a, n, u, s, v, r, b) {
        return os(
          t,
          e,
          !1,
          null,
          l,
          a,
          u,
          s,
          v,
          r,
          b,
          null
        );
      }, ct.createHasPseudoClassSelector = function(t) {
        return { $$typeof: wn, value: t };
      }, ct.createHydrationContainer = function(t, e, l, a, n, u, s, v, r, b, A, q, Y) {
        return t = os(
          l,
          a,
          !0,
          t,
          n,
          u,
          v,
          r,
          b,
          A,
          q,
          Y
        ), t.context = ms(null), l = t.current, a = ce(), n = Re(a), n.callback = e ?? null, Oe(l, n, a), t.current.lanes = a, at(t, a), re(t), t;
      }, ct.createPortal = function(t, e, l) {
        var a = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
          $$typeof: ua,
          key: a == null ? null : "" + a,
          children: t,
          containerInfo: e,
          implementation: l
        };
      }, ct.createRoleSelector = function(t) {
        return { $$typeof: In, value: t };
      }, ct.createTestNameSelector = function(t) {
        return { $$typeof: $n, value: t };
      }, ct.createTextSelector = function(t) {
        return { $$typeof: kn, value: t };
      }, ct.defaultOnCaughtError = function(t) {
        console.error(t);
      }, ct.defaultOnRecoverableError = function(t) {
        Ws(t);
      }, ct.defaultOnUncaughtError = function(t) {
        Ws(t);
      }, ct.deferredUpdates = function(t) {
        var e = k.T, l = Yl();
        try {
          return le(32), k.T = null, t();
        } finally {
          le(l), k.T = e;
        }
      }, ct.discreteUpdates = function(t, e, l, a, n) {
        var u = k.T, s = Yl();
        try {
          return le(2), k.T = null, t(e, l, a, n);
        } finally {
          le(s), k.T = u, bt === 0 && (nn = je() + 500);
        }
      }, ct.findAllNodes = ii, ct.findBoundingRects = function(t, e) {
        if (!Pa) throw Error(m(363));
        e = ii(t, e), t = [];
        for (var l = 0; l < e.length; l++)
          t.push(Bm(e[l]));
        for (e = t.length - 1; 0 < e; e--) {
          l = t[e];
          for (var a = l.x, n = a + l.width, u = l.y, s = u + l.height, v = e - 1; 0 <= v; v--)
            if (e !== v) {
              var r = t[v], b = r.x, A = b + r.width, q = r.y, Y = q + r.height;
              if (a >= b && u >= q && n <= A && s <= Y) {
                t.splice(e, 1);
                break;
              } else if (a !== b || l.width !== r.width || Y < u || q > s) {
                if (!(u !== q || l.height !== r.height || A < a || b > n)) {
                  b > a && (r.width += b - a, r.x = a), A < n && (r.width = n - b), t.splice(e, 1);
                  break;
                }
              } else {
                q > u && (r.height += q - u, r.y = u), Y < s && (r.height = s - q), t.splice(e, 1);
                break;
              }
            }
        }
        return t;
      }, ct.findHostInstance = vs, ct.findHostInstanceWithNoPortals = function(t) {
        return t = U(t), t = t !== null ? W(t) : null, t === null ? null : Wa(t.stateNode);
      }, ct.findHostInstanceWithWarning = function(t) {
        return vs(t);
      }, ct.flushPassiveEffects = Cl, ct.flushSyncFromReconciler = function(t) {
        var e = bt;
        bt |= 1;
        var l = k.T, a = Yl();
        try {
          if (le(2), k.T = null, t)
            return t();
        } finally {
          le(a), k.T = l, bt = e, (bt & 6) === 0 && nl(0);
        }
      }, ct.flushSyncWork = wf, ct.focusWithin = function(t, e) {
        if (!Pa) throw Error(m(363));
        for (t = ai(t), e = Lf(t, e), e = Array.from(e), t = 0; t < e.length; ) {
          var l = e[t++], a = l.tag;
          if (!Fa(l)) {
            if ((a === 5 || a === 26 || a === 27) && Vm(l.stateNode))
              return !0;
            for (l = l.child; l !== null; )
              e.push(l), l = l.sibling;
          }
        }
        return !1;
      }, ct.getFindAllNodesFailureDescription = function(t, e) {
        if (!Pa) throw Error(m(363));
        var l = 0, a = [];
        t = [ai(t), 0];
        for (var n = 0; n < t.length; ) {
          var u = t[n++], s = u.tag, v = t[n++], r = e[v];
          if ((s !== 5 && s !== 26 && s !== 27 || !Fa(u)) && (ni(u, r) && (a.push(ui(r)), v++, v > l && (l = v)), v < e.length))
            for (u = u.child; u !== null; )
              t.push(u, v), u = u.sibling;
        }
        if (l < e.length) {
          for (t = []; l < e.length; l++)
            t.push(ui(e[l]));
          return `findAllNodes was able to match part of the selector:
  ` + (a.join(" > ") + `

No matching component was found for:
  `) + t.join(" > ");
        }
        return null;
      }, ct.getPublicRootInstance = function(t) {
        if (t = t.current, !t.child) return null;
        switch (t.child.tag) {
          case 27:
          case 5:
            return Wa(t.child.stateNode);
          default:
            return t.child.stateNode;
        }
      }, ct.injectIntoDevTools = function() {
        var t = {
          bundleType: 0,
          version: ym,
          rendererPackageName: Em,
          currentDispatcherRef: k,
          findFiberByHostInstance: Ns,
          reconcilerVersion: "19.0.0"
        };
        if (bs !== null && (t.rendererConfig = bs), typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u") t = !1;
        else {
          var e = __REACT_DEVTOOLS_GLOBAL_HOOK__;
          if (e.isDisabled || !e.supportsFiber) t = !0;
          else {
            try {
              wa = e.inject(t), oe = e;
            } catch {
            }
            t = !!e.checkDCE;
          }
        }
        return t;
      }, ct.isAlreadyRendering = function() {
        return !1;
      }, ct.observeVisibleRects = function(t, e, l, a) {
        if (!Pa) throw Error(m(363));
        t = ii(t, e);
        var n = Zm(
          t,
          l,
          a
        ).disconnect;
        return {
          disconnect: function() {
            n();
          }
        };
      }, ct.shouldError = function() {
        return null;
      }, ct.shouldSuspend = function() {
        return !1;
      }, ct.startHostTransition = function(t, e, l, a) {
        if (t.tag !== 5) throw Error(m(476));
        var n = kc(t).queue;
        $c(
          t,
          n,
          e,
          ca,
          l === null ? f : function() {
            var u = kc(t).next.queue;
            return Xa(
              t,
              u,
              {},
              ce()
            ), l(a);
          }
        );
      }, ct.updateContainer = function(t, e, l, a) {
        var n = e.current, u = ce();
        return ps(
          n,
          u,
          t,
          e,
          l,
          a
        ), u;
      }, ct.updateContainerSync = function(t, e, l, a) {
        return e.tag === 0 && Cl(), ps(
          e.current,
          2,
          t,
          e,
          l,
          a
        ), 2;
      }, ct;
    }, c.exports.default = c.exports, Object.defineProperty(c.exports, "__esModule", { value: !0 });
  }(ec)), ec.exports;
}
var oo;
function Op() {
  return oo || (oo = 1, tc.exports = Mp()), tc.exports;
}
var _p = Op();
const Ap = /* @__PURE__ */ No(_p);
var mo = _o();
function yc(c, i, o) {
  if (!c) return;
  if (o(c) === !0) return c;
  let f = i ? c.return : c.child;
  for (; f; ) {
    const m = yc(f, i, o);
    if (m) return m;
    f = i ? null : f.sibling;
  }
}
function Ao(c) {
  try {
    return Object.defineProperties(c, {
      _currentRenderer: {
        get() {
          return null;
        },
        set() {
        }
      },
      _currentRenderer2: {
        get() {
          return null;
        },
        set() {
        }
      }
    });
  } catch {
    return c;
  }
}
const Ec = /* @__PURE__ */ Ao(/* @__PURE__ */ et.createContext(null));
class Do extends et.Component {
  render() {
    return /* @__PURE__ */ et.createElement(Ec.Provider, { value: this._reactInternals }, this.props.children);
  }
}
function jo() {
  const c = et.useContext(Ec);
  if (c === null) throw new Error("its-fine: useFiber must be called within a <FiberProvider />!");
  const i = et.useId();
  return et.useMemo(() => {
    for (const o of [c, c?.alternate]) {
      if (!o) continue;
      const f = yc(o, !1, (m) => {
        let N = m.memoizedState;
        for (; N; ) {
          if (N.memoizedState === i) return !0;
          N = N.next;
        }
      });
      if (f) return f;
    }
  }, [c, i]);
}
const Dp = Symbol.for("react.context"), jp = (c) => c !== null && typeof c == "object" && "$$typeof" in c && c.$$typeof === Dp;
function Hp() {
  const c = jo(), [i] = et.useState(() => /* @__PURE__ */ new Map());
  i.clear();
  let o = c;
  for (; o; ) {
    const f = o.type;
    jp(f) && f !== Ec && !i.has(f) && i.set(f, et.use(Ao(f))), o = o.return;
  }
  return i;
}
function Up() {
  const c = Hp();
  return et.useMemo(
    () => Array.from(c.keys()).reduce(
      (i, o) => (f) => /* @__PURE__ */ et.createElement(i, null, /* @__PURE__ */ et.createElement(o.Provider, { ...f, value: c.get(o) })),
      (i) => /* @__PURE__ */ et.createElement(Do, { ...i })
    ),
    [c]
  );
}
function Ho(c) {
  let i = c.root;
  for (; i.getState().previousRoot; ) i = i.getState().previousRoot;
  return i;
}
const Uo = (c) => c && c.isOrthographicCamera, Rp = (c) => c && c.hasOwnProperty("current"), Cp = (c) => c != null && (typeof c == "string" || typeof c == "number" || c.isColor), vn = /* @__PURE__ */ ((c, i) => typeof window < "u" && (((c = window.document) == null ? void 0 : c.createElement) || ((i = window.navigator) == null ? void 0 : i.product) === "ReactNative"))() ? et.useLayoutEffect : et.useEffect;
function Sc(c) {
  const i = et.useRef(c);
  return vn(() => void (i.current = c), [c]), i;
}
function qp() {
  const c = jo(), i = Up();
  return et.useMemo(() => ({
    children: o
  }) => {
    const m = !!yc(c, !0, (N) => N.type === et.StrictMode) ? et.StrictMode : et.Fragment;
    return /* @__PURE__ */ Pt(m, {
      children: /* @__PURE__ */ Pt(i, {
        children: o
      })
    });
  }, [c, i]);
}
function Yp({
  set: c
}) {
  return vn(() => (c(new Promise(() => null)), () => c(!1)), [c]), null;
}
const Bp = /* @__PURE__ */ ((c) => (c = class extends et.Component {
  constructor(...o) {
    super(...o), this.state = {
      error: !1
    };
  }
  componentDidCatch(o) {
    this.props.set(o);
  }
  render() {
    return this.state.error ? null : this.props.children;
  }
}, c.getDerivedStateFromError = () => ({
  error: !0
}), c))();
function Ro(c) {
  var i;
  const o = typeof window < "u" ? (i = window.devicePixelRatio) != null ? i : 2 : 1;
  return Array.isArray(c) ? Math.min(Math.max(c[0], o), c[1]) : c;
}
function _a(c) {
  var i;
  return (i = c.__r3f) == null ? void 0 : i.root.getState();
}
const Ot = {
  obj: (c) => c === Object(c) && !Ot.arr(c) && typeof c != "function",
  fun: (c) => typeof c == "function",
  str: (c) => typeof c == "string",
  num: (c) => typeof c == "number",
  boo: (c) => typeof c == "boolean",
  und: (c) => c === void 0,
  nul: (c) => c === null,
  arr: (c) => Array.isArray(c),
  equ(c, i, {
    arrays: o = "shallow",
    objects: f = "reference",
    strict: m = !0
  } = {}) {
    if (typeof c != typeof i || !!c != !!i) return !1;
    if (Ot.str(c) || Ot.num(c) || Ot.boo(c)) return c === i;
    const N = Ot.obj(c);
    if (N && f === "reference") return c === i;
    const R = Ot.arr(c);
    if (R && o === "reference") return c === i;
    if ((R || N) && c === i) return !0;
    let S;
    for (S in c) if (!(S in i)) return !1;
    if (N && o === "shallow" && f === "shallow") {
      for (S in m ? i : c) if (!Ot.equ(c[S], i[S], {
        strict: m,
        objects: "reference"
      })) return !1;
    } else
      for (S in m ? i : c) if (c[S] !== i[S]) return !1;
    if (Ot.und(S)) {
      if (R && c.length === 0 && i.length === 0 || N && Object.keys(c).length === 0 && Object.keys(i).length === 0) return !0;
      if (c !== i) return !1;
    }
    return !0;
  }
};
function Qp(c) {
  c.type !== "Scene" && (c.dispose == null || c.dispose());
  for (const i in c) {
    const o = c[i];
    o?.type !== "Scene" && (o == null || o.dispose == null || o.dispose());
  }
}
const Co = ["children", "key", "ref"];
function Xp(c) {
  const i = {};
  for (const o in c)
    Co.includes(o) || (i[o] = c[o]);
  return i;
}
function su(c, i, o, f) {
  const m = c;
  let N = m?.__r3f;
  return N || (N = {
    root: i,
    type: o,
    parent: null,
    children: [],
    props: Xp(f),
    object: m,
    eventCount: 0,
    handlers: {},
    isHidden: !1
  }, m && (m.__r3f = N)), N;
}
function mn(c, i) {
  if (!i.includes("-")) return {
    root: c,
    key: i,
    target: c[i]
  };
  if (i in c)
    return {
      root: c,
      key: i,
      target: c[i]
    };
  let o = c;
  const f = i.split("-");
  for (const m of f) {
    if (typeof o != "object" || o === null) {
      if (o !== void 0) {
        const N = f.slice(f.indexOf(m)).join("-");
        return {
          root: o,
          key: N,
          target: void 0
        };
      }
      return {
        root: c,
        key: i,
        target: void 0
      };
    }
    i = m, c = o, o = o[i];
  }
  return {
    root: c,
    key: i,
    target: o
  };
}
const vo = /-\d+$/;
function ou(c, i) {
  if (Ot.str(i.props.attach)) {
    if (vo.test(i.props.attach)) {
      const m = i.props.attach.replace(vo, ""), {
        root: N,
        key: R
      } = mn(c.object, m);
      Array.isArray(N[R]) || (N[R] = []);
    }
    const {
      root: o,
      key: f
    } = mn(c.object, i.props.attach);
    i.previousAttach = o[f], o[f] = i.object;
  } else Ot.fun(i.props.attach) && (i.previousAttach = i.props.attach(c.object, i.object));
}
function mu(c, i) {
  if (Ot.str(i.props.attach)) {
    const {
      root: o,
      key: f
    } = mn(c.object, i.props.attach), m = i.previousAttach;
    m === void 0 ? delete o[f] : o[f] = m;
  } else
    i.previousAttach == null || i.previousAttach(c.object, i.object);
  delete i.previousAttach;
}
const mc = [
  ...Co,
  // Instance props
  "args",
  "dispose",
  "attach",
  "object",
  "onUpdate",
  // Behavior flags
  "dispose"
], po = /* @__PURE__ */ new Map();
function Vp(c) {
  let i = po.get(c.constructor);
  try {
    i || (i = new c.constructor(), po.set(c.constructor, i));
  } catch {
  }
  return i;
}
function Zp(c, i) {
  const o = {};
  for (const f in i)
    if (!mc.includes(f) && !Ot.equ(i[f], c.props[f])) {
      o[f] = i[f];
      for (const m in i)
        m.startsWith(`${f}-`) && (o[m] = i[m]);
    }
  for (const f in c.props) {
    if (mc.includes(f) || i.hasOwnProperty(f)) continue;
    const {
      root: m,
      key: N
    } = mn(c.object, f);
    if (m.constructor && m.constructor.length === 0) {
      const R = Vp(m);
      Ot.und(R) || (o[N] = R[N]);
    } else
      o[N] = 0;
  }
  return o;
}
const Gp = ["map", "emissiveMap", "sheenColorMap", "specularColorMap", "envMap"], Kp = /^on(Pointer|Click|DoubleClick|ContextMenu|Wheel)/;
function Ml(c, i) {
  var o;
  const f = c.__r3f, m = f && Ho(f).getState(), N = f?.eventCount;
  for (const S in i) {
    let y = i[S];
    if (mc.includes(S)) continue;
    if (f && Kp.test(S)) {
      typeof y == "function" ? f.handlers[S] = y : delete f.handlers[S], f.eventCount = Object.keys(f.handlers).length;
      continue;
    }
    if (y === void 0) continue;
    let {
      root: j,
      key: T,
      target: g
    } = mn(c, S);
    if (g === void 0 && (typeof j != "object" || j === null))
      throw Error(`R3F: Cannot set "${S}". Ensure it is an object before setting "${T}".`);
    if (g instanceof ks && y instanceof ks)
      g.mask = y.mask;
    else if (g instanceof up && Cp(y))
      g.set(y);
    else if (g !== null && typeof g == "object" && typeof g.set == "function" && typeof g.copy == "function" && y != null && y.constructor && g.constructor === y.constructor)
      g.copy(y);
    else if (g !== null && typeof g == "object" && typeof g.set == "function" && Array.isArray(y))
      typeof g.fromArray == "function" ? g.fromArray(y) : g.set(...y);
    else if (g !== null && typeof g == "object" && typeof g.set == "function" && typeof y == "number")
      typeof g.setScalar == "function" ? g.setScalar(y) : g.set(y);
    else {
      var R;
      j[T] = y, m && !m.linear && Gp.includes(T) && (R = j[T]) != null && R.isTexture && // sRGB textures must be RGBA8 since r137 https://github.com/mrdoob/three.js/pull/23129
      j[T].format === ip && j[T].type === cp && (j[T].colorSpace = Mo);
    }
  }
  if (f != null && f.parent && m != null && m.internal && (o = f.object) != null && o.isObject3D && N !== f.eventCount) {
    const S = f.object, y = m.internal.interaction.indexOf(S);
    y > -1 && m.internal.interaction.splice(y, 1), f.eventCount && S.raycast !== null && m.internal.interaction.push(S);
  }
  return f && f.props.attach === void 0 && (f.object.isBufferGeometry ? f.props.attach = "geometry" : f.object.isMaterial && (f.props.attach = "material")), f && Ha(f), c;
}
function Ha(c) {
  var i;
  if (!c.parent) return;
  c.props.onUpdate == null || c.props.onUpdate(c.object);
  const o = (i = c.root) == null || i.getState == null ? void 0 : i.getState();
  o && o.internal.frames === 0 && o.invalidate();
}
function qo(c, i) {
  c.manual || (Uo(c) ? (c.left = i.width / -2, c.right = i.width / 2, c.top = i.height / 2, c.bottom = i.height / -2) : c.aspect = i.width / i.height, c.updateProjectionMatrix());
}
const ae = (c) => c?.isObject3D;
function lu(c) {
  return (c.eventObject || c.object).uuid + "/" + c.index + c.instanceId;
}
function Yo(c, i, o, f) {
  const m = o.get(i);
  m && (o.delete(i), o.size === 0 && (c.delete(f), m.target.releasePointerCapture(f)));
}
function xp(c, i) {
  const {
    internal: o
  } = c.getState();
  o.interaction = o.interaction.filter((f) => f !== i), o.initialHits = o.initialHits.filter((f) => f !== i), o.hovered.forEach((f, m) => {
    (f.eventObject === i || f.object === i) && o.hovered.delete(m);
  }), o.capturedMap.forEach((f, m) => {
    Yo(o.capturedMap, i, f, m);
  });
}
function Jp(c) {
  function i(y) {
    const {
      internal: j
    } = c.getState(), T = y.offsetX - j.initialClick[0], g = y.offsetY - j.initialClick[1];
    return Math.round(Math.sqrt(T * T + g * g));
  }
  function o(y) {
    return y.filter((j) => ["Move", "Over", "Enter", "Out", "Leave"].some((T) => {
      var g;
      return (g = j.__r3f) == null ? void 0 : g.handlers["onPointer" + T];
    }));
  }
  function f(y, j) {
    const T = c.getState(), g = /* @__PURE__ */ new Set(), _ = [], U = j ? j(T.internal.interaction) : T.internal.interaction;
    for (let M = 0; M < U.length; M++) {
      const z = _a(U[M]);
      z && (z.raycaster.camera = void 0);
    }
    T.previousRoot || T.events.compute == null || T.events.compute(y, T);
    function X(M) {
      const z = _a(M);
      if (!z || !z.events.enabled || z.raycaster.camera === null) return [];
      if (z.raycaster.camera === void 0) {
        var Z;
        z.events.compute == null || z.events.compute(y, z, (Z = z.previousRoot) == null ? void 0 : Z.getState()), z.raycaster.camera === void 0 && (z.raycaster.camera = null);
      }
      return z.raycaster.camera ? z.raycaster.intersectObject(M, !0) : [];
    }
    let W = U.flatMap(X).sort((M, z) => {
      const Z = _a(M.object), V = _a(z.object);
      return !Z || !V ? M.distance - z.distance : V.events.priority - Z.events.priority || M.distance - z.distance;
    }).filter((M) => {
      const z = lu(M);
      return g.has(z) ? !1 : (g.add(z), !0);
    });
    T.events.filter && (W = T.events.filter(W, T));
    for (const M of W) {
      let z = M.object;
      for (; z; ) {
        var P;
        (P = z.__r3f) != null && P.eventCount && _.push({
          ...M,
          eventObject: z
        }), z = z.parent;
      }
    }
    if ("pointerId" in y && T.internal.capturedMap.has(y.pointerId))
      for (let M of T.internal.capturedMap.get(y.pointerId).values())
        g.has(lu(M.intersection)) || _.push(M.intersection);
    return _;
  }
  function m(y, j, T, g) {
    if (y.length) {
      const _ = {
        stopped: !1
      };
      for (const U of y) {
        let X = _a(U.object);
        if (X || U.object.traverseAncestors((W) => {
          const P = _a(W);
          if (P)
            return X = P, !1;
        }), X) {
          const {
            raycaster: W,
            pointer: P,
            camera: M,
            internal: z
          } = X, Z = new Wt(P.x, P.y, 0).unproject(M), V = ($) => {
            var B, at;
            return (B = (at = z.capturedMap.get($)) == null ? void 0 : at.has(U.eventObject)) != null ? B : !1;
          }, Q = ($) => {
            const B = {
              intersection: U,
              target: j.target
            };
            z.capturedMap.has($) ? z.capturedMap.get($).set(U.eventObject, B) : z.capturedMap.set($, /* @__PURE__ */ new Map([[U.eventObject, B]])), j.target.setPointerCapture($);
          }, H = ($) => {
            const B = z.capturedMap.get($);
            B && Yo(z.capturedMap, U.eventObject, B, $);
          };
          let it = {};
          for (let $ in j) {
            let B = j[$];
            typeof B != "function" && (it[$] = B);
          }
          let lt = {
            ...U,
            ...it,
            pointer: P,
            intersections: y,
            stopped: _.stopped,
            delta: T,
            unprojectedPoint: Z,
            ray: W.ray,
            camera: M,
            // Hijack stopPropagation, which just sets a flag
            stopPropagation() {
              const $ = "pointerId" in j && z.capturedMap.get(j.pointerId);
              if (
                // ...if this pointer hasn't been captured
                (!$ || // ... or if the hit object is capturing the pointer
                $.has(U.eventObject)) && (lt.stopped = _.stopped = !0, z.hovered.size && Array.from(z.hovered.values()).find((B) => B.eventObject === U.eventObject))
              ) {
                const B = y.slice(0, y.indexOf(U));
                N([...B, U]);
              }
            },
            // there should be a distinction between target and currentTarget
            target: {
              hasPointerCapture: V,
              setPointerCapture: Q,
              releasePointerCapture: H
            },
            currentTarget: {
              hasPointerCapture: V,
              setPointerCapture: Q,
              releasePointerCapture: H
            },
            nativeEvent: j
          };
          if (g(lt), _.stopped === !0) break;
        }
      }
    }
    return y;
  }
  function N(y) {
    const {
      internal: j
    } = c.getState();
    for (const T of j.hovered.values())
      if (!y.length || !y.find((g) => g.object === T.object && g.index === T.index && g.instanceId === T.instanceId)) {
        const _ = T.eventObject.__r3f;
        if (j.hovered.delete(lu(T)), _ != null && _.eventCount) {
          const U = _.handlers, X = {
            ...T,
            intersections: y
          };
          U.onPointerOut == null || U.onPointerOut(X), U.onPointerLeave == null || U.onPointerLeave(X);
        }
      }
  }
  function R(y, j) {
    for (let T = 0; T < j.length; T++) {
      const g = j[T].__r3f;
      g == null || g.handlers.onPointerMissed == null || g.handlers.onPointerMissed(y);
    }
  }
  function S(y) {
    switch (y) {
      case "onPointerLeave":
      case "onPointerCancel":
        return () => N([]);
      case "onLostPointerCapture":
        return (j) => {
          const {
            internal: T
          } = c.getState();
          "pointerId" in j && T.capturedMap.has(j.pointerId) && requestAnimationFrame(() => {
            T.capturedMap.has(j.pointerId) && (T.capturedMap.delete(j.pointerId), N([]));
          });
        };
    }
    return function(T) {
      const {
        onPointerMissed: g,
        internal: _
      } = c.getState();
      _.lastEvent.current = T;
      const U = y === "onPointerMove", X = y === "onClick" || y === "onContextMenu" || y === "onDoubleClick", P = f(T, U ? o : void 0), M = X ? i(T) : 0;
      y === "onPointerDown" && (_.initialClick = [T.offsetX, T.offsetY], _.initialHits = P.map((Z) => Z.eventObject)), X && !P.length && M <= 2 && (R(T, _.interaction), g && g(T)), U && N(P);
      function z(Z) {
        const V = Z.eventObject, Q = V.__r3f;
        if (!(Q != null && Q.eventCount)) return;
        const H = Q.handlers;
        if (U) {
          if (H.onPointerOver || H.onPointerEnter || H.onPointerOut || H.onPointerLeave) {
            const it = lu(Z), lt = _.hovered.get(it);
            lt ? lt.stopped && Z.stopPropagation() : (_.hovered.set(it, Z), H.onPointerOver == null || H.onPointerOver(Z), H.onPointerEnter == null || H.onPointerEnter(Z));
          }
          H.onPointerMove == null || H.onPointerMove(Z);
        } else {
          const it = H[y];
          it ? (!X || _.initialHits.includes(V)) && (R(T, _.interaction.filter((lt) => !_.initialHits.includes(lt))), it(Z)) : X && _.initialHits.includes(V) && R(T, _.interaction.filter((lt) => !_.initialHits.includes(lt)));
        }
      }
      m(P, T, M, z);
    };
  }
  return {
    handlePointer: S
  };
}
const ro = (c) => !!(c != null && c.render), bc = /* @__PURE__ */ et.createContext(null), Lp = (c, i) => {
  const o = Oo((S, y) => {
    const j = new Wt(), T = new Wt(), g = new Wt();
    function _(M = y().camera, z = T, Z = y().size) {
      const {
        width: V,
        height: Q,
        top: H,
        left: it
      } = Z, lt = V / Q;
      z.isVector3 ? g.copy(z) : g.set(...z);
      const $ = M.getWorldPosition(j).distanceTo(g);
      if (Uo(M))
        return {
          width: V / M.zoom,
          height: Q / M.zoom,
          top: H,
          left: it,
          factor: 1,
          distance: $,
          aspect: lt
        };
      {
        const B = M.fov * Math.PI / 180, at = 2 * Math.tan(B / 2) * $, It = at * (V / Q);
        return {
          width: It,
          height: at,
          top: H,
          left: it,
          factor: V / It,
          distance: $,
          aspect: lt
        };
      }
    }
    let U;
    const X = (M) => S((z) => ({
      performance: {
        ...z.performance,
        current: M
      }
    })), W = new de();
    return {
      set: S,
      get: y,
      // Mock objects that have to be configured
      gl: null,
      camera: null,
      raycaster: null,
      events: {
        priority: 1,
        enabled: !0,
        connected: !1
      },
      scene: null,
      xr: null,
      invalidate: (M = 1) => c(y(), M),
      advance: (M, z) => i(M, z, y()),
      legacy: !1,
      linear: !1,
      flat: !1,
      controls: null,
      clock: new fp(),
      pointer: W,
      mouse: W,
      frameloop: "always",
      onPointerMissed: void 0,
      performance: {
        current: 1,
        min: 0.5,
        max: 1,
        debounce: 200,
        regress: () => {
          const M = y();
          U && clearTimeout(U), M.performance.current !== M.performance.min && X(M.performance.min), U = setTimeout(() => X(y().performance.max), M.performance.debounce);
        }
      },
      size: {
        width: 0,
        height: 0,
        top: 0,
        left: 0
      },
      viewport: {
        initialDpr: 0,
        dpr: 0,
        width: 0,
        height: 0,
        top: 0,
        left: 0,
        aspect: 0,
        distance: 0,
        factor: 0,
        getCurrentViewport: _
      },
      setEvents: (M) => S((z) => ({
        ...z,
        events: {
          ...z.events,
          ...M
        }
      })),
      setSize: (M, z, Z = 0, V = 0) => {
        const Q = y().camera, H = {
          width: M,
          height: z,
          top: Z,
          left: V
        };
        S((it) => ({
          size: H,
          viewport: {
            ...it.viewport,
            ..._(Q, T, H)
          }
        }));
      },
      setDpr: (M) => S((z) => {
        const Z = Ro(M);
        return {
          viewport: {
            ...z.viewport,
            dpr: Z,
            initialDpr: z.viewport.initialDpr || Z
          }
        };
      }),
      setFrameloop: (M = "always") => {
        const z = y().clock;
        z.stop(), z.elapsedTime = 0, M !== "never" && (z.start(), z.elapsedTime = 0), S(() => ({
          frameloop: M
        }));
      },
      previousRoot: void 0,
      internal: {
        // Events
        interaction: [],
        hovered: /* @__PURE__ */ new Map(),
        subscribers: [],
        initialClick: [0, 0],
        initialHits: [],
        capturedMap: /* @__PURE__ */ new Map(),
        lastEvent: /* @__PURE__ */ et.createRef(),
        // Updates
        active: !1,
        frames: 0,
        priority: 0,
        subscribe: (M, z, Z) => {
          const V = y().internal;
          return V.priority = V.priority + (z > 0 ? 1 : 0), V.subscribers.push({
            ref: M,
            priority: z,
            store: Z
          }), V.subscribers = V.subscribers.sort((Q, H) => Q.priority - H.priority), () => {
            const Q = y().internal;
            Q != null && Q.subscribers && (Q.priority = Q.priority - (z > 0 ? 1 : 0), Q.subscribers = Q.subscribers.filter((H) => H.ref !== M));
          };
        }
      }
    };
  }), f = o.getState();
  let m = f.size, N = f.viewport.dpr, R = f.camera;
  return o.subscribe(() => {
    const {
      camera: S,
      size: y,
      viewport: j,
      gl: T,
      set: g
    } = o.getState();
    if (y.width !== m.width || y.height !== m.height || j.dpr !== N) {
      m = y, N = j.dpr, qo(S, y), j.dpr > 0 && T.setPixelRatio(j.dpr);
      const _ = typeof HTMLCanvasElement < "u" && T.domElement instanceof HTMLCanvasElement;
      T.setSize(y.width, y.height, _);
    }
    S !== R && (R = S, g((_) => ({
      viewport: {
        ..._.viewport,
        ..._.viewport.getCurrentViewport(S)
      }
    })));
  }), o.subscribe((S) => c(S)), o;
};
function zc() {
  const c = et.useContext(bc);
  if (!c) throw new Error("R3F: Hooks can only be used within the Canvas component!");
  return c;
}
function gl(c = (o) => o, i) {
  return zc()(c, i);
}
function Wp(c, i = 0) {
  const o = zc(), f = o.getState().internal.subscribe, m = Sc(c);
  return vn(() => f(m, i, o), [i, f, o]), null;
}
var Pp = {
  version: "9.4.2"
};
function Fp(c) {
  const i = Ap(c);
  return i.injectIntoDevTools(), i;
}
const Bo = 0, ja = {}, wp = /^three(?=[A-Z])/, du = (c) => `${c[0].toUpperCase()}${c.slice(1)}`;
let Ip = 0;
const $p = (c) => typeof c == "function";
function kp(c) {
  if ($p(c)) {
    const i = `${Ip++}`;
    return ja[i] = c, i;
  } else
    Object.assign(ja, c);
}
function Qo(c, i) {
  const o = du(c), f = ja[o];
  if (c !== "primitive" && !f) throw new Error(`R3F: ${o} is not part of the THREE namespace! Did you forget to extend? See: https://docs.pmnd.rs/react-three-fiber/api/objects#using-3rd-party-objects-declaratively`);
  if (c === "primitive" && !i.object) throw new Error("R3F: Primitives without 'object' are invalid!");
  if (i.args !== void 0 && !Array.isArray(i.args)) throw new Error("R3F: The args prop must be an array!");
}
function td(c, i, o) {
  var f;
  return c = du(c) in ja ? c : c.replace(wp, ""), Qo(c, i), c === "primitive" && (f = i.object) != null && f.__r3f && delete i.object.__r3f, su(i.object, o, c, i);
}
function ed(c) {
  if (!c.isHidden) {
    var i;
    c.props.attach && (i = c.parent) != null && i.object ? mu(c.parent, c) : ae(c.object) && (c.object.visible = !1), c.isHidden = !0, Ha(c);
  }
}
function Xo(c) {
  if (c.isHidden) {
    var i;
    c.props.attach && (i = c.parent) != null && i.object ? ou(c.parent, c) : ae(c.object) && c.props.visible !== !1 && (c.object.visible = !0), c.isHidden = !1, Ha(c);
  }
}
function Tc(c, i, o) {
  const f = i.root.getState();
  if (!(!c.parent && c.object !== f.scene)) {
    if (!i.object) {
      var m, N;
      const R = ja[du(i.type)];
      i.object = (m = i.props.object) != null ? m : new R(...(N = i.props.args) != null ? N : []), i.object.__r3f = i;
    }
    if (Ml(i.object, i.props), i.props.attach)
      ou(c, i);
    else if (ae(i.object) && ae(c.object)) {
      const R = c.object.children.indexOf(o?.object);
      if (o && R !== -1) {
        const S = c.object.children.indexOf(i.object);
        if (S !== -1) {
          c.object.children.splice(S, 1);
          const y = S < R ? R - 1 : R;
          c.object.children.splice(y, 0, i.object);
        } else
          i.object.parent = c.object, c.object.children.splice(R, 0, i.object), i.object.dispatchEvent({
            type: "added"
          }), c.object.dispatchEvent({
            type: "childadded",
            child: i.object
          });
      } else
        c.object.add(i.object);
    }
    for (const R of i.children) Tc(i, R);
    Ha(i);
  }
}
function nc(c, i) {
  i && (i.parent = c, c.children.push(i), Tc(c, i));
}
function ho(c, i, o) {
  if (!i || !o) return;
  i.parent = c;
  const f = c.children.indexOf(o);
  f !== -1 ? c.children.splice(f, 0, i) : c.children.push(i), Tc(c, i, o);
}
function Vo(c) {
  if (typeof c.dispose == "function") {
    const i = () => {
      try {
        c.dispose();
      } catch {
      }
    };
    typeof IS_REACT_ACT_ENVIRONMENT < "u" ? i() : mo.unstable_scheduleCallback(mo.unstable_IdlePriority, i);
  }
}
function vc(c, i, o) {
  if (!i) return;
  i.parent = null;
  const f = c.children.indexOf(i);
  f !== -1 && c.children.splice(f, 1), i.props.attach ? mu(c, i) : ae(i.object) && ae(c.object) && (c.object.remove(i.object), xp(Ho(i), i.object));
  const m = i.props.dispose !== null && o !== !1;
  for (let N = i.children.length - 1; N >= 0; N--) {
    const R = i.children[N];
    vc(i, R, m);
  }
  i.children.length = 0, delete i.object.__r3f, m && i.type !== "primitive" && i.object.type !== "Scene" && Vo(i.object), o === void 0 && Ha(i);
}
function ld(c, i) {
  for (const o of [c, c.alternate])
    if (o !== null)
      if (typeof o.ref == "function") {
        o.refCleanup == null || o.refCleanup();
        const f = o.ref(i);
        typeof f == "function" && (o.refCleanup = f);
      } else o.ref && (o.ref.current = i);
}
const fu = [];
function ad() {
  for (const [o] of fu) {
    const f = o.parent;
    if (f) {
      o.props.attach ? mu(f, o) : ae(o.object) && ae(f.object) && f.object.remove(o.object);
      for (const m of o.children)
        m.props.attach ? mu(o, m) : ae(m.object) && ae(o.object) && o.object.remove(m.object);
    }
    o.isHidden && Xo(o), o.object.__r3f && delete o.object.__r3f, o.type !== "primitive" && Vo(o.object);
  }
  for (const [o, f, m] of fu) {
    o.props = f;
    const N = o.parent;
    if (N) {
      var c, i;
      const R = ja[du(o.type)];
      o.object = (c = o.props.object) != null ? c : new R(...(i = o.props.args) != null ? i : []), o.object.__r3f = o, ld(m, o.object), Ml(o.object, o.props), o.props.attach ? ou(N, o) : ae(o.object) && ae(N.object) && N.object.add(o.object);
      for (const S of o.children)
        S.props.attach ? ou(o, S) : ae(S.object) && ae(o.object) && o.object.add(S.object);
      Ha(o);
    }
  }
  fu.length = 0;
}
const uc = () => {
}, yo = {};
let au = Bo;
const nd = 0, ud = 4, vu = /* @__PURE__ */ Fp({
  isPrimaryRenderer: !1,
  warnsIfNotActing: !1,
  supportsMutation: !0,
  supportsPersistence: !1,
  supportsHydration: !1,
  createInstance: td,
  removeChild: vc,
  appendChild: nc,
  appendInitialChild: nc,
  insertBefore: ho,
  appendChildToContainer(c, i) {
    const o = c.getState().scene.__r3f;
    !i || !o || nc(o, i);
  },
  removeChildFromContainer(c, i) {
    const o = c.getState().scene.__r3f;
    !i || !o || vc(o, i);
  },
  insertInContainerBefore(c, i, o) {
    const f = c.getState().scene.__r3f;
    !i || !o || !f || ho(f, i, o);
  },
  getRootHostContext: () => yo,
  getChildHostContext: () => yo,
  commitUpdate(c, i, o, f, m) {
    var N, R, S;
    Qo(i, f);
    let y = !1;
    if ((c.type === "primitive" && o.object !== f.object || ((N = f.args) == null ? void 0 : N.length) !== ((R = o.args) == null ? void 0 : R.length) || (S = f.args) != null && S.some((T, g) => {
      var _;
      return T !== ((_ = o.args) == null ? void 0 : _[g]);
    })) && (y = !0), y)
      fu.push([c, {
        ...f
      }, m]);
    else {
      const T = Zp(c, f);
      Object.keys(T).length && (Object.assign(c.props, T), Ml(c.object, T));
    }
    (m.sibling === null || (m.flags & ud) === nd) && ad();
  },
  finalizeInitialChildren: () => !1,
  commitMount() {
  },
  getPublicInstance: (c) => c?.object,
  prepareForCommit: () => null,
  preparePortalMount: (c) => su(c.getState().scene, c, "", {}),
  resetAfterCommit: () => {
  },
  shouldSetTextContent: () => !1,
  clearContainer: () => !1,
  hideInstance: ed,
  unhideInstance: Xo,
  createTextInstance: uc,
  hideTextInstance: uc,
  unhideTextInstance: uc,
  scheduleTimeout: typeof setTimeout == "function" ? setTimeout : void 0,
  cancelTimeout: typeof clearTimeout == "function" ? clearTimeout : void 0,
  noTimeout: -1,
  getInstanceFromNode: () => null,
  beforeActiveInstanceBlur() {
  },
  afterActiveInstanceBlur() {
  },
  detachDeletedInstance() {
  },
  prepareScopeUpdate() {
  },
  getInstanceFromScope: () => null,
  shouldAttemptEagerTransition: () => !1,
  trackSchedulerEvent: () => {
  },
  resolveEventType: () => null,
  resolveEventTimeStamp: () => -1.1,
  requestPostPaintCallback() {
  },
  maySuspendCommit: () => !1,
  preloadInstance: () => !0,
  // true indicates already loaded
  startSuspendingCommit() {
  },
  suspendInstance() {
  },
  waitForCommitToBeReady: () => null,
  NotPendingTransition: null,
  // The reconciler types use the internal ReactContext with all the hidden properties
  // so we have to cast from the public React.Context type
  HostTransitionContext: /* @__PURE__ */ et.createContext(null),
  setCurrentUpdatePriority(c) {
    au = c;
  },
  getCurrentUpdatePriority() {
    return au;
  },
  resolveUpdatePriority() {
    var c;
    if (au !== Bo) return au;
    switch (typeof window < "u" && ((c = window.event) == null ? void 0 : c.type)) {
      case "click":
      case "contextmenu":
      case "dblclick":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
        return cu.DiscreteEventPriority;
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "pointerenter":
      case "pointerleave":
      case "wheel":
        return cu.ContinuousEventPriority;
      default:
        return cu.DefaultEventPriority;
    }
  },
  resetFormInstance() {
  },
  // @ts-ignore DefinitelyTyped is not up to date
  rendererPackageName: "@react-three/fiber",
  rendererVersion: Pp.version
}), Pl = /* @__PURE__ */ new Map(), Aa = {
  objects: "shallow",
  strict: !1
};
function id(c, i) {
  if (!i && typeof HTMLCanvasElement < "u" && c instanceof HTMLCanvasElement && c.parentElement) {
    const {
      width: o,
      height: f,
      top: m,
      left: N
    } = c.parentElement.getBoundingClientRect();
    return {
      width: o,
      height: f,
      top: m,
      left: N
    };
  } else if (!i && typeof OffscreenCanvas < "u" && c instanceof OffscreenCanvas)
    return {
      width: c.width,
      height: c.height,
      top: 0,
      left: 0
    };
  return {
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    ...i
  };
}
function cd(c) {
  const i = Pl.get(c), o = i?.fiber, f = i?.store;
  i && console.warn("R3F.createRoot should only be called once!");
  const m = typeof reportError == "function" ? (
    // In modern browsers, reportError will dispatch an error event,
    // emulating an uncaught JavaScript error.
    reportError
  ) : (
    // In older browsers and test environments, fallback to console.error.
    console.error
  ), N = f || Lp(rc, So), R = o || vu.createContainer(
    N,
    // container
    cu.ConcurrentRoot,
    // tag
    null,
    // hydration callbacks
    !1,
    // isStrictMode
    null,
    // concurrentUpdatesByDefaultOverride
    "",
    // identifierPrefix
    m,
    // onUncaughtError
    m,
    // onCaughtError
    m,
    // onRecoverableError
    null
    // transitionCallbacks
  );
  i || Pl.set(c, {
    fiber: R,
    store: N
  });
  let S, y, j = !1, T = null;
  return {
    async configure(g = {}) {
      let _;
      T = new Promise((nt) => _ = nt);
      let {
        gl: U,
        size: X,
        scene: W,
        events: P,
        onCreated: M,
        shadows: z = !1,
        linear: Z = !1,
        flat: V = !1,
        legacy: Q = !1,
        orthographic: H = !1,
        frameloop: it = "always",
        dpr: lt = [1, 2],
        performance: $,
        raycaster: B,
        camera: at,
        onPointerMissed: It
      } = g, F = N.getState(), yt = F.gl;
      if (!F.gl) {
        const nt = {
          canvas: c,
          powerPreference: "high-performance",
          antialias: !0,
          alpha: !0
        }, vt = typeof U == "function" ? await U(nt) : U;
        ro(vt) ? yt = vt : yt = new Iv({
          ...nt,
          ...U
        }), F.set({
          gl: yt
        });
      }
      let jt = F.raycaster;
      jt || F.set({
        raycaster: jt = new go()
      });
      const {
        params: C,
        ...G
      } = B || {};
      if (Ot.equ(G, jt, Aa) || Ml(jt, {
        ...G
      }), Ot.equ(C, jt.params, Aa) || Ml(jt, {
        params: {
          ...jt.params,
          ...C
        }
      }), !F.camera || F.camera === y && !Ot.equ(y, at, Aa)) {
        y = at;
        const nt = at?.isCamera, vt = nt ? at : H ? new uu(0, 0, 0, 0, 0.1, 1e3) : new iu(75, 0, 0.1, 1e3);
        nt || (vt.position.z = 5, at && (Ml(vt, at), vt.manual || ("aspect" in at || "left" in at || "right" in at || "bottom" in at || "top" in at) && (vt.manual = !0, vt.updateProjectionMatrix())), !F.camera && !(at != null && at.rotation) && vt.lookAt(0, 0, 0)), F.set({
          camera: vt
        }), jt.camera = vt;
      }
      if (!F.scene) {
        let nt;
        W != null && W.isScene ? (nt = W, su(nt, N, "", {})) : (nt = new $v(), su(nt, N, "", {}), W && Ml(nt, W)), F.set({
          scene: nt
        });
      }
      P && !F.events.handlers && F.set({
        events: P(N)
      });
      const x = id(c, X);
      if (Ot.equ(x, F.size, Aa) || F.setSize(x.width, x.height, x.top, x.left), lt && F.viewport.dpr !== Ro(lt) && F.setDpr(lt), F.frameloop !== it && F.setFrameloop(it), F.onPointerMissed || F.set({
        onPointerMissed: It
      }), $ && !Ot.equ($, F.performance, Aa) && F.set((nt) => ({
        performance: {
          ...nt.performance,
          ...$
        }
      })), !F.xr) {
        var w;
        const nt = (pt, Vt) => {
          const Xe = N.getState();
          Xe.frameloop !== "never" && So(pt, !0, Xe, Vt);
        }, vt = () => {
          const pt = N.getState();
          pt.gl.xr.enabled = pt.gl.xr.isPresenting, pt.gl.xr.setAnimationLoop(pt.gl.xr.isPresenting ? nt : null), pt.gl.xr.isPresenting || rc(pt);
        }, gt = {
          connect() {
            const pt = N.getState().gl;
            pt.xr.addEventListener("sessionstart", vt), pt.xr.addEventListener("sessionend", vt);
          },
          disconnect() {
            const pt = N.getState().gl;
            pt.xr.removeEventListener("sessionstart", vt), pt.xr.removeEventListener("sessionend", vt);
          }
        };
        typeof ((w = yt.xr) == null ? void 0 : w.addEventListener) == "function" && gt.connect(), F.set({
          xr: gt
        });
      }
      if (yt.shadowMap) {
        const nt = yt.shadowMap.enabled, vt = yt.shadowMap.type;
        if (yt.shadowMap.enabled = !!z, Ot.boo(z))
          yt.shadowMap.type = wi;
        else if (Ot.str(z)) {
          var st;
          const gt = {
            basic: ep,
            percentage: tp,
            soft: wi,
            variance: kv
          };
          yt.shadowMap.type = (st = gt[z]) != null ? st : wi;
        } else Ot.obj(z) && Object.assign(yt.shadowMap, z);
        (nt !== yt.shadowMap.enabled || vt !== yt.shadowMap.type) && (yt.shadowMap.needsUpdate = !0);
      }
      return sp.enabled = !Q, j || (yt.outputColorSpace = Z ? lp : Mo, yt.toneMapping = V ? ap : np), F.legacy !== Q && F.set(() => ({
        legacy: Q
      })), F.linear !== Z && F.set(() => ({
        linear: Z
      })), F.flat !== V && F.set(() => ({
        flat: V
      })), U && !Ot.fun(U) && !ro(U) && !Ot.equ(U, yt, Aa) && Ml(yt, U), S = M, j = !0, _(), this;
    },
    render(g) {
      return !j && !T && this.configure(), T.then(() => {
        vu.updateContainer(/* @__PURE__ */ Pt(fd, {
          store: N,
          children: g,
          onCreated: S,
          rootElement: c
        }), R, null, () => {
        });
      }), N;
    },
    unmount() {
      Zo(c);
    }
  };
}
function fd({
  store: c,
  children: i,
  onCreated: o,
  rootElement: f
}) {
  return vn(() => {
    const m = c.getState();
    m.set((N) => ({
      internal: {
        ...N.internal,
        active: !0
      }
    })), o && o(m), c.getState().events.connected || m.events.connect == null || m.events.connect(f);
  }, []), /* @__PURE__ */ Pt(bc.Provider, {
    value: c,
    children: i
  });
}
function Zo(c, i) {
  const o = Pl.get(c), f = o?.fiber;
  if (f) {
    const m = o?.store.getState();
    m && (m.internal.active = !1), vu.updateContainer(null, f, null, () => {
      m && setTimeout(() => {
        try {
          var N, R, S, y;
          m.events.disconnect == null || m.events.disconnect(), (N = m.gl) == null || (R = N.renderLists) == null || R.dispose == null || R.dispose(), (S = m.gl) == null || S.forceContextLoss == null || S.forceContextLoss(), (y = m.gl) != null && y.xr && m.xr.disconnect(), Qp(m.scene), Pl.delete(c);
        } catch {
        }
      }, 500);
    });
  }
}
function Ud(c, i, o) {
  return /* @__PURE__ */ Pt(sd, {
    children: c,
    container: i,
    state: o
  });
}
function sd({
  state: c = {},
  children: i,
  container: o
}) {
  const {
    events: f,
    size: m,
    ...N
  } = c, R = zc(), [S] = et.useState(() => new go()), [y] = et.useState(() => new de()), j = Sc((g, _) => {
    let U;
    if (_.camera && m) {
      const X = _.camera;
      U = g.viewport.getCurrentViewport(X, new Wt(), m), X !== g.camera && qo(X, m);
    }
    return {
      // The intersect consists of the previous root state
      ...g,
      ..._,
      // Portals have their own scene, which forms the root, a raycaster and a pointer
      scene: o,
      raycaster: S,
      pointer: y,
      mouse: y,
      // Their previous root is the layer before it
      previousRoot: R,
      // Events, size and viewport can be overridden by the inject layer
      events: {
        ...g.events,
        ..._.events,
        ...f
      },
      size: {
        ...g.size,
        ...m
      },
      viewport: {
        ...g.viewport,
        ...U
      },
      // Layers are allowed to override events
      setEvents: (X) => _.set((W) => ({
        ...W,
        events: {
          ...W.events,
          ...X
        }
      }))
    };
  }), T = et.useMemo(() => {
    const g = Oo((U, X) => ({
      ...N,
      set: U,
      get: X
    })), _ = (U) => g.setState((X) => j.current(U, X));
    return _(R.getState()), R.subscribe(_), g;
  }, [R, o]);
  return (
    // @ts-ignore, reconciler types are not maintained
    /* @__PURE__ */ Pt(dp, {
      children: vu.createPortal(/* @__PURE__ */ Pt(bc.Provider, {
        value: T,
        children: i
      }), T, null)
    })
  );
}
const od = /* @__PURE__ */ new Set(), md = /* @__PURE__ */ new Set(), vd = /* @__PURE__ */ new Set();
function ic(c, i) {
  if (c.size)
    for (const {
      callback: o
    } of c.values())
      o(i);
}
function on(c, i) {
  switch (c) {
    case "before":
      return ic(od, i);
    case "after":
      return ic(md, i);
    case "tail":
      return ic(vd, i);
  }
}
let cc, fc;
function pc(c, i, o) {
  let f = i.clock.getDelta();
  i.frameloop === "never" && typeof c == "number" && (f = c - i.clock.elapsedTime, i.clock.oldTime = i.clock.elapsedTime, i.clock.elapsedTime = c), cc = i.internal.subscribers;
  for (let m = 0; m < cc.length; m++)
    fc = cc[m], fc.ref.current(fc.store.getState(), f, o);
  return !i.internal.priority && i.gl.render && i.gl.render(i.scene, i.camera), i.internal.frames = Math.max(0, i.internal.frames - 1), i.frameloop === "always" ? 1 : i.internal.frames;
}
let pu = !1, dc = !1, sc, Eo, Da;
function Go(c) {
  Eo = requestAnimationFrame(Go), pu = !0, sc = 0, on("before", c), dc = !0;
  for (const o of Pl.values()) {
    var i;
    Da = o.store.getState(), Da.internal.active && (Da.frameloop === "always" || Da.internal.frames > 0) && !((i = Da.gl.xr) != null && i.isPresenting) && (sc += pc(c, Da));
  }
  if (dc = !1, on("after", c), sc === 0)
    return on("tail", c), pu = !1, cancelAnimationFrame(Eo);
}
function rc(c, i = 1) {
  var o;
  if (!c) return Pl.forEach((f) => rc(f.store.getState(), i));
  (o = c.gl.xr) != null && o.isPresenting || !c.internal.active || c.frameloop === "never" || (i > 1 ? c.internal.frames = Math.min(60, c.internal.frames + i) : dc ? c.internal.frames = 2 : c.internal.frames = 1, pu || (pu = !0, requestAnimationFrame(Go)));
}
function So(c, i = !0, o, f) {
  if (i && on("before", c), o) pc(c, o, f);
  else for (const m of Pl.values()) pc(c, m.store.getState());
  i && on("after", c);
}
const oc = {
  onClick: ["click", !1],
  onContextMenu: ["contextmenu", !1],
  onDoubleClick: ["dblclick", !1],
  onWheel: ["wheel", !0],
  onPointerDown: ["pointerdown", !0],
  onPointerUp: ["pointerup", !0],
  onPointerLeave: ["pointerleave", !0],
  onPointerMove: ["pointermove", !0],
  onPointerCancel: ["pointercancel", !0],
  onLostPointerCapture: ["lostpointercapture", !0]
};
function pd(c) {
  const {
    handlePointer: i
  } = Jp(c);
  return {
    priority: 1,
    enabled: !0,
    compute(o, f, m) {
      f.pointer.set(o.offsetX / f.size.width * 2 - 1, -(o.offsetY / f.size.height) * 2 + 1), f.raycaster.setFromCamera(f.pointer, f.camera);
    },
    connected: void 0,
    handlers: Object.keys(oc).reduce((o, f) => ({
      ...o,
      [f]: i(f)
    }), {}),
    update: () => {
      var o;
      const {
        events: f,
        internal: m
      } = c.getState();
      (o = m.lastEvent) != null && o.current && f.handlers && f.handlers.onPointerMove(m.lastEvent.current);
    },
    connect: (o) => {
      const {
        set: f,
        events: m
      } = c.getState();
      if (m.disconnect == null || m.disconnect(), f((N) => ({
        events: {
          ...N.events,
          connected: o
        }
      })), m.handlers)
        for (const N in m.handlers) {
          const R = m.handlers[N], [S, y] = oc[N];
          o.addEventListener(S, R, {
            passive: y
          });
        }
    },
    disconnect: () => {
      const {
        set: o,
        events: f
      } = c.getState();
      if (f.connected) {
        if (f.handlers)
          for (const m in f.handlers) {
            const N = f.handlers[m], [R] = oc[m];
            f.connected.removeEventListener(R, N);
          }
        o((m) => ({
          events: {
            ...m.events,
            connected: void 0
          }
        }));
      }
    }
  };
}
function bo(c, i) {
  let o;
  return (...f) => {
    window.clearTimeout(o), o = window.setTimeout(() => c(...f), i);
  };
}
function dd({ debounce: c, scroll: i, polyfill: o, offsetSize: f } = { debounce: 0, scroll: !1, offsetSize: !1 }) {
  const m = o || (typeof window > "u" ? class {
  } : window.ResizeObserver);
  if (!m) throw new Error("This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills");
  const [N, R] = Wv({ left: 0, top: 0, width: 0, height: 0, bottom: 0, right: 0, x: 0, y: 0 }), S = $s({ element: null, scrollContainers: null, resizeObserver: null, lastBounds: N, orientationHandler: null }), y = c ? typeof c == "number" ? c : c.scroll : null, j = c ? typeof c == "number" ? c : c.resize : null, T = $s(!1);
  sn(() => (T.current = !0, () => void (T.current = !1)));
  const [g, _, U] = Pv(() => {
    const M = () => {
      if (!S.current.element) return;
      const { left: z, top: Z, width: V, height: Q, bottom: H, right: it, x: lt, y: $ } = S.current.element.getBoundingClientRect(), B = { left: z, top: Z, width: V, height: Q, bottom: H, right: it, x: lt, y: $ };
      S.current.element instanceof HTMLElement && f && (B.height = S.current.element.offsetHeight, B.width = S.current.element.offsetWidth), Object.freeze(B), T.current && !Ed(S.current.lastBounds, B) && R(S.current.lastBounds = B);
    };
    return [M, j ? bo(M, j) : M, y ? bo(M, y) : M];
  }, [R, f, y, j]);
  function X() {
    S.current.scrollContainers && (S.current.scrollContainers.forEach((M) => M.removeEventListener("scroll", U, !0)), S.current.scrollContainers = null), S.current.resizeObserver && (S.current.resizeObserver.disconnect(), S.current.resizeObserver = null), S.current.orientationHandler && ("orientation" in screen && "removeEventListener" in screen.orientation ? screen.orientation.removeEventListener("change", S.current.orientationHandler) : "onorientationchange" in window && window.removeEventListener("orientationchange", S.current.orientationHandler));
  }
  function W() {
    S.current.element && (S.current.resizeObserver = new m(U), S.current.resizeObserver.observe(S.current.element), i && S.current.scrollContainers && S.current.scrollContainers.forEach((M) => M.addEventListener("scroll", U, { capture: !0, passive: !0 })), S.current.orientationHandler = () => {
      U();
    }, "orientation" in screen && "addEventListener" in screen.orientation ? screen.orientation.addEventListener("change", S.current.orientationHandler) : "onorientationchange" in window && window.addEventListener("orientationchange", S.current.orientationHandler));
  }
  const P = (M) => {
    !M || M === S.current.element || (X(), S.current.element = M, S.current.scrollContainers = Ko(M), W());
  };
  return hd(U, !!i), rd(_), sn(() => {
    X(), W();
  }, [i, U, _]), sn(() => X, []), [P, N, g];
}
function rd(c) {
  sn(() => {
    const i = c;
    return window.addEventListener("resize", i), () => void window.removeEventListener("resize", i);
  }, [c]);
}
function hd(c, i) {
  sn(() => {
    if (i) {
      const o = c;
      return window.addEventListener("scroll", o, { capture: !0, passive: !0 }), () => void window.removeEventListener("scroll", o, !0);
    }
  }, [c, i]);
}
function Ko(c) {
  const i = [];
  if (!c || c === document.body) return i;
  const { overflow: o, overflowX: f, overflowY: m } = window.getComputedStyle(c);
  return [o, f, m].some((N) => N === "auto" || N === "scroll") && i.push(c), [...i, ...Ko(c.parentElement)];
}
const yd = ["x", "y", "top", "bottom", "left", "right", "width", "height"], Ed = (c, i) => yd.every((o) => c[o] === i[o]);
function Sd({
  ref: c,
  children: i,
  fallback: o,
  resize: f,
  style: m,
  gl: N,
  events: R = pd,
  eventSource: S,
  eventPrefix: y,
  shadows: j,
  linear: T,
  flat: g,
  legacy: _,
  orthographic: U,
  frameloop: X,
  dpr: W,
  performance: P,
  raycaster: M,
  camera: z,
  scene: Z,
  onPointerMissed: V,
  onCreated: Q,
  ...H
}) {
  et.useMemo(() => kp(op), []);
  const it = qp(), [lt, $] = dd({
    scroll: !0,
    debounce: {
      scroll: 50,
      resize: 0
    },
    ...f
  }), B = et.useRef(null), at = et.useRef(null);
  et.useImperativeHandle(c, () => B.current);
  const It = Sc(V), [F, yt] = et.useState(!1), [jt, C] = et.useState(!1);
  if (F) throw F;
  if (jt) throw jt;
  const G = et.useRef(null);
  return vn(() => {
    const w = B.current;
    if ($.width > 0 && $.height > 0 && w) {
      G.current || (G.current = cd(w));
      async function st() {
        await G.current.configure({
          gl: N,
          scene: Z,
          events: R,
          shadows: j,
          linear: T,
          flat: g,
          legacy: _,
          orthographic: U,
          frameloop: X,
          dpr: W,
          performance: P,
          raycaster: M,
          camera: z,
          size: $,
          // Pass mutable reference to onPointerMissed so it's free to update
          onPointerMissed: (...nt) => It.current == null ? void 0 : It.current(...nt),
          onCreated: (nt) => {
            nt.events.connect == null || nt.events.connect(S ? Rp(S) ? S.current : S : at.current), y && nt.setEvents({
              compute: (vt, gt) => {
                const pt = vt[y + "X"], Vt = vt[y + "Y"];
                gt.pointer.set(pt / gt.size.width * 2 - 1, -(Vt / gt.size.height) * 2 + 1), gt.raycaster.setFromCamera(gt.pointer, gt.camera);
              }
            }), Q?.(nt);
          }
        }), G.current.render(/* @__PURE__ */ Pt(it, {
          children: /* @__PURE__ */ Pt(Bp, {
            set: C,
            children: /* @__PURE__ */ Pt(et.Suspense, {
              fallback: /* @__PURE__ */ Pt(Yp, {
                set: yt
              }),
              children: i ?? null
            })
          })
        }));
      }
      st();
    }
  }), et.useEffect(() => {
    const w = B.current;
    if (w) return () => Zo(w);
  }, []), /* @__PURE__ */ Pt("div", {
    ref: at,
    style: {
      position: "relative",
      width: "100%",
      height: "100%",
      overflow: "hidden",
      pointerEvents: S ? "none" : "auto",
      ...m
    },
    ...H,
    children: /* @__PURE__ */ Pt("div", {
      ref: lt,
      style: {
        width: "100%",
        height: "100%"
      },
      children: /* @__PURE__ */ Pt("canvas", {
        ref: B,
        style: {
          display: "block"
        },
        children: o
      })
    })
  });
}
function Rd(c) {
  return /* @__PURE__ */ Pt(Do, {
    children: /* @__PURE__ */ Pt(Sd, {
      ...c
    })
  });
}
var bd = Object.defineProperty, zd = (c, i, o) => i in c ? bd(c, i, { enumerable: !0, configurable: !0, writable: !0, value: o }) : c[i] = o, Td = (c, i, o) => (zd(c, i + "", o), o);
class Nd {
  constructor() {
    Td(this, "_listeners");
  }
  /**
   * Adds a listener to an event type.
   * @param type The type of event to listen to.
   * @param listener The function that gets called when the event is fired.
   */
  addEventListener(i, o) {
    this._listeners === void 0 && (this._listeners = {});
    const f = this._listeners;
    f[i] === void 0 && (f[i] = []), f[i].indexOf(o) === -1 && f[i].push(o);
  }
  /**
      * Checks if listener is added to an event type.
      * @param type The type of event to listen to.
      * @param listener The function that gets called when the event is fired.
      */
  hasEventListener(i, o) {
    if (this._listeners === void 0)
      return !1;
    const f = this._listeners;
    return f[i] !== void 0 && f[i].indexOf(o) !== -1;
  }
  /**
      * Removes a listener from an event type.
      * @param type The type of the listener that gets removed.
      * @param listener The listener function that gets removed.
      */
  removeEventListener(i, o) {
    if (this._listeners === void 0)
      return;
    const m = this._listeners[i];
    if (m !== void 0) {
      const N = m.indexOf(o);
      N !== -1 && m.splice(N, 1);
    }
  }
  /**
      * Fire an event type.
      * @param event The event that gets fired.
      */
  dispatchEvent(i) {
    if (this._listeners === void 0)
      return;
    const f = this._listeners[i.type];
    if (f !== void 0) {
      i.target = this;
      const m = f.slice(0);
      for (let N = 0, R = m.length; N < R; N++)
        m[N].call(this, i);
      i.target = null;
    }
  }
}
var gd = Object.defineProperty, Md = (c, i, o) => i in c ? gd(c, i, { enumerable: !0, configurable: !0, writable: !0, value: o }) : c[i] = o, L = (c, i, o) => (Md(c, typeof i != "symbol" ? i + "" : i, o), o);
const nu = /* @__PURE__ */ new mp(), zo = /* @__PURE__ */ new vp(), Od = Math.cos(70 * (Math.PI / 180)), To = (c, i) => (c % i + i) % i;
let _d = class extends Nd {
  constructor(i, o) {
    super(), L(this, "object"), L(this, "domElement"), L(this, "enabled", !0), L(this, "target", new Wt()), L(this, "minDistance", 0), L(this, "maxDistance", 1 / 0), L(this, "minZoom", 0), L(this, "maxZoom", 1 / 0), L(this, "minPolarAngle", 0), L(this, "maxPolarAngle", Math.PI), L(this, "minAzimuthAngle", -1 / 0), L(this, "maxAzimuthAngle", 1 / 0), L(this, "enableDamping", !1), L(this, "dampingFactor", 0.05), L(this, "enableZoom", !0), L(this, "zoomSpeed", 1), L(this, "enableRotate", !0), L(this, "rotateSpeed", 1), L(this, "enablePan", !0), L(this, "panSpeed", 1), L(this, "screenSpacePanning", !0), L(this, "keyPanSpeed", 7), L(this, "zoomToCursor", !1), L(this, "autoRotate", !1), L(this, "autoRotateSpeed", 2), L(this, "reverseOrbit", !1), L(this, "reverseHorizontalOrbit", !1), L(this, "reverseVerticalOrbit", !1), L(this, "keys", { LEFT: "ArrowLeft", UP: "ArrowUp", RIGHT: "ArrowRight", BOTTOM: "ArrowDown" }), L(this, "mouseButtons", {
      LEFT: Ma.ROTATE,
      MIDDLE: Ma.DOLLY,
      RIGHT: Ma.PAN
    }), L(this, "touches", { ONE: Oa.ROTATE, TWO: Oa.DOLLY_PAN }), L(this, "target0"), L(this, "position0"), L(this, "zoom0"), L(this, "_domElementKeyEvents", null), L(this, "getPolarAngle"), L(this, "getAzimuthalAngle"), L(this, "setPolarAngle"), L(this, "setAzimuthalAngle"), L(this, "getDistance"), L(this, "getZoomScale"), L(this, "listenToKeyEvents"), L(this, "stopListenToKeyEvents"), L(this, "saveState"), L(this, "reset"), L(this, "update"), L(this, "connect"), L(this, "dispose"), L(this, "dollyIn"), L(this, "dollyOut"), L(this, "getScale"), L(this, "setScale"), this.object = i, this.domElement = o, this.target0 = this.target.clone(), this.position0 = this.object.position.clone(), this.zoom0 = this.object.zoom, this.getPolarAngle = () => T.phi, this.getAzimuthalAngle = () => T.theta, this.setPolarAngle = (d) => {
      let D = To(d, 2 * Math.PI), J = T.phi;
      J < 0 && (J += 2 * Math.PI), D < 0 && (D += 2 * Math.PI);
      let ot = Math.abs(D - J);
      2 * Math.PI - ot < ot && (D < J ? D += 2 * Math.PI : J += 2 * Math.PI), g.phi = D - J, f.update();
    }, this.setAzimuthalAngle = (d) => {
      let D = To(d, 2 * Math.PI), J = T.theta;
      J < 0 && (J += 2 * Math.PI), D < 0 && (D += 2 * Math.PI);
      let ot = Math.abs(D - J);
      2 * Math.PI - ot < ot && (D < J ? D += 2 * Math.PI : J += 2 * Math.PI), g.theta = D - J, f.update();
    }, this.getDistance = () => f.object.position.distanceTo(f.target), this.listenToKeyEvents = (d) => {
      d.addEventListener("keydown", Ca), this._domElementKeyEvents = d;
    }, this.stopListenToKeyEvents = () => {
      this._domElementKeyEvents.removeEventListener("keydown", Ca), this._domElementKeyEvents = null;
    }, this.saveState = () => {
      f.target0.copy(f.target), f.position0.copy(f.object.position), f.zoom0 = f.object.zoom;
    }, this.reset = () => {
      f.target.copy(f.target0), f.object.position.copy(f.position0), f.object.zoom = f.zoom0, f.object.updateProjectionMatrix(), f.dispatchEvent(m), f.update(), y = S.NONE;
    }, this.update = (() => {
      const d = new Wt(), D = new Wt(0, 1, 0), J = new eo().setFromUnitVectors(i.up, D), ot = J.clone().invert(), Ht = new Wt(), $t = new eo(), _e = 2 * Math.PI;
      return function() {
        const Ba = f.object.position;
        J.setFromUnitVectors(i.up, D), ot.copy(J).invert(), d.copy(Ba).sub(f.target), d.applyQuaternion(J), T.setFromVector3(d), f.autoRotate && y === S.NONE && yt(It()), f.enableDamping ? (T.theta += g.theta * f.dampingFactor, T.phi += g.phi * f.dampingFactor) : (T.theta += g.theta, T.phi += g.phi);
        let he = f.minAzimuthAngle, kt = f.maxAzimuthAngle;
        isFinite(he) && isFinite(kt) && (he < -Math.PI ? he += _e : he > Math.PI && (he -= _e), kt < -Math.PI ? kt += _e : kt > Math.PI && (kt -= _e), he <= kt ? T.theta = Math.max(he, Math.min(kt, T.theta)) : T.theta = T.theta > (he + kt) / 2 ? Math.max(he, T.theta) : Math.min(kt, T.theta)), T.phi = Math.max(f.minPolarAngle, Math.min(f.maxPolarAngle, T.phi)), T.makeSafe(), f.enableDamping === !0 ? f.target.addScaledVector(U, f.dampingFactor) : f.target.add(U), f.zoomToCursor && $ || f.object.isOrthographicCamera ? T.radius = gt(T.radius) : T.radius = gt(T.radius * _), d.setFromSpherical(T), d.applyQuaternion(ot), Ba.copy(f.target).add(d), f.object.matrixAutoUpdate || f.object.updateMatrix(), f.object.lookAt(f.target), f.enableDamping === !0 ? (g.theta *= 1 - f.dampingFactor, g.phi *= 1 - f.dampingFactor, U.multiplyScalar(1 - f.dampingFactor)) : (g.set(0, 0, 0), U.set(0, 0, 0));
        let Ae = !1;
        if (f.zoomToCursor && $) {
          let Ce = null;
          if (f.object instanceof iu && f.object.isPerspectiveCamera) {
            const il = d.length();
            Ce = gt(il * _);
            const Dl = il - Ce;
            f.object.position.addScaledVector(it, Dl), f.object.updateMatrixWorld();
          } else if (f.object.isOrthographicCamera) {
            const il = new Wt(lt.x, lt.y, 0);
            il.unproject(f.object), f.object.zoom = Math.max(f.minZoom, Math.min(f.maxZoom, f.object.zoom / _)), f.object.updateProjectionMatrix(), Ae = !0;
            const Dl = new Wt(lt.x, lt.y, 0);
            Dl.unproject(f.object), f.object.position.sub(Dl).add(il), f.object.updateMatrixWorld(), Ce = d.length();
          } else
            console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."), f.zoomToCursor = !1;
          Ce !== null && (f.screenSpacePanning ? f.target.set(0, 0, -1).transformDirection(f.object.matrix).multiplyScalar(Ce).add(f.object.position) : (nu.origin.copy(f.object.position), nu.direction.set(0, 0, -1).transformDirection(f.object.matrix), Math.abs(f.object.up.dot(nu.direction)) < Od ? i.lookAt(f.target) : (zo.setFromNormalAndCoplanarPoint(f.object.up, f.target), nu.intersectPlane(zo, f.target))));
        } else f.object instanceof uu && f.object.isOrthographicCamera && (Ae = _ !== 1, Ae && (f.object.zoom = Math.max(f.minZoom, Math.min(f.maxZoom, f.object.zoom / _)), f.object.updateProjectionMatrix()));
        return _ = 1, $ = !1, Ae || Ht.distanceToSquared(f.object.position) > j || 8 * (1 - $t.dot(f.object.quaternion)) > j ? (f.dispatchEvent(m), Ht.copy(f.object.position), $t.copy(f.object.quaternion), Ae = !1, !0) : !1;
      };
    })(), this.connect = (d) => {
      f.domElement = d, f.domElement.style.touchAction = "none", f.domElement.addEventListener("contextmenu", kl), f.domElement.addEventListener("pointerdown", rn), f.domElement.addEventListener("pointercancel", ul), f.domElement.addEventListener("wheel", $l);
    }, this.dispose = () => {
      var d, D, J, ot, Ht, $t;
      f.domElement && (f.domElement.style.touchAction = "auto"), (d = f.domElement) == null || d.removeEventListener("contextmenu", kl), (D = f.domElement) == null || D.removeEventListener("pointerdown", rn), (J = f.domElement) == null || J.removeEventListener("pointercancel", ul), (ot = f.domElement) == null || ot.removeEventListener("wheel", $l), (Ht = f.domElement) == null || Ht.ownerDocument.removeEventListener("pointermove", Il), ($t = f.domElement) == null || $t.ownerDocument.removeEventListener("pointerup", ul), f._domElementKeyEvents !== null && f._domElementKeyEvents.removeEventListener("keydown", Ca);
    };
    const f = this, m = { type: "change" }, N = { type: "start" }, R = { type: "end" }, S = {
      NONE: -1,
      ROTATE: 0,
      DOLLY: 1,
      PAN: 2,
      TOUCH_ROTATE: 3,
      TOUCH_PAN: 4,
      TOUCH_DOLLY_PAN: 5,
      TOUCH_DOLLY_ROTATE: 6
    };
    let y = S.NONE;
    const j = 1e-6, T = new to(), g = new to();
    let _ = 1;
    const U = new Wt(), X = new de(), W = new de(), P = new de(), M = new de(), z = new de(), Z = new de(), V = new de(), Q = new de(), H = new de(), it = new Wt(), lt = new de();
    let $ = !1;
    const B = [], at = {};
    function It() {
      return 2 * Math.PI / 60 / 60 * f.autoRotateSpeed;
    }
    function F() {
      return Math.pow(0.95, f.zoomSpeed);
    }
    function yt(d) {
      f.reverseOrbit || f.reverseHorizontalOrbit ? g.theta += d : g.theta -= d;
    }
    function jt(d) {
      f.reverseOrbit || f.reverseVerticalOrbit ? g.phi += d : g.phi -= d;
    }
    const C = (() => {
      const d = new Wt();
      return function(J, ot) {
        d.setFromMatrixColumn(ot, 0), d.multiplyScalar(-J), U.add(d);
      };
    })(), G = (() => {
      const d = new Wt();
      return function(J, ot) {
        f.screenSpacePanning === !0 ? d.setFromMatrixColumn(ot, 1) : (d.setFromMatrixColumn(ot, 0), d.crossVectors(f.object.up, d)), d.multiplyScalar(J), U.add(d);
      };
    })(), x = (() => {
      const d = new Wt();
      return function(J, ot) {
        const Ht = f.domElement;
        if (Ht && f.object instanceof iu && f.object.isPerspectiveCamera) {
          const $t = f.object.position;
          d.copy($t).sub(f.target);
          let _e = d.length();
          _e *= Math.tan(f.object.fov / 2 * Math.PI / 180), C(2 * J * _e / Ht.clientHeight, f.object.matrix), G(2 * ot * _e / Ht.clientHeight, f.object.matrix);
        } else Ht && f.object instanceof uu && f.object.isOrthographicCamera ? (C(
          J * (f.object.right - f.object.left) / f.object.zoom / Ht.clientWidth,
          f.object.matrix
        ), G(
          ot * (f.object.top - f.object.bottom) / f.object.zoom / Ht.clientHeight,
          f.object.matrix
        )) : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."), f.enablePan = !1);
      };
    })();
    function w(d) {
      f.object instanceof iu && f.object.isPerspectiveCamera || f.object instanceof uu && f.object.isOrthographicCamera ? _ = d : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), f.enableZoom = !1);
    }
    function st(d) {
      w(_ / d);
    }
    function nt(d) {
      w(_ * d);
    }
    function vt(d) {
      if (!f.zoomToCursor || !f.domElement)
        return;
      $ = !0;
      const D = f.domElement.getBoundingClientRect(), J = d.clientX - D.left, ot = d.clientY - D.top, Ht = D.width, $t = D.height;
      lt.x = J / Ht * 2 - 1, lt.y = -(ot / $t) * 2 + 1, it.set(lt.x, lt.y, 1).unproject(f.object).sub(f.object.position).normalize();
    }
    function gt(d) {
      return Math.max(f.minDistance, Math.min(f.maxDistance, d));
    }
    function pt(d) {
      X.set(d.clientX, d.clientY);
    }
    function Vt(d) {
      vt(d), V.set(d.clientX, d.clientY);
    }
    function Xe(d) {
      M.set(d.clientX, d.clientY);
    }
    function Fl(d) {
      W.set(d.clientX, d.clientY), P.subVectors(W, X).multiplyScalar(f.rotateSpeed);
      const D = f.domElement;
      D && (yt(2 * Math.PI * P.x / D.clientHeight), jt(2 * Math.PI * P.y / D.clientHeight)), X.copy(W), f.update();
    }
    function Ve(d) {
      Q.set(d.clientX, d.clientY), H.subVectors(Q, V), H.y > 0 ? st(F()) : H.y < 0 && nt(F()), V.copy(Q), f.update();
    }
    function pn(d) {
      z.set(d.clientX, d.clientY), Z.subVectors(z, M).multiplyScalar(f.panSpeed), x(Z.x, Z.y), M.copy(z), f.update();
    }
    function dn(d) {
      vt(d), d.deltaY < 0 ? nt(F()) : d.deltaY > 0 && st(F()), f.update();
    }
    function Ol(d) {
      let D = !1;
      switch (d.code) {
        case f.keys.UP:
          x(0, f.keyPanSpeed), D = !0;
          break;
        case f.keys.BOTTOM:
          x(0, -f.keyPanSpeed), D = !0;
          break;
        case f.keys.LEFT:
          x(f.keyPanSpeed, 0), D = !0;
          break;
        case f.keys.RIGHT:
          x(-f.keyPanSpeed, 0), D = !0;
          break;
      }
      D && (d.preventDefault(), f.update());
    }
    function ll() {
      if (B.length == 1)
        X.set(B[0].pageX, B[0].pageY);
      else {
        const d = 0.5 * (B[0].pageX + B[1].pageX), D = 0.5 * (B[0].pageY + B[1].pageY);
        X.set(d, D);
      }
    }
    function al() {
      if (B.length == 1)
        M.set(B[0].pageX, B[0].pageY);
      else {
        const d = 0.5 * (B[0].pageX + B[1].pageX), D = 0.5 * (B[0].pageY + B[1].pageY);
        M.set(d, D);
      }
    }
    function _l() {
      const d = B[0].pageX - B[1].pageX, D = B[0].pageY - B[1].pageY, J = Math.sqrt(d * d + D * D);
      V.set(0, J);
    }
    function wl() {
      f.enableZoom && _l(), f.enablePan && al();
    }
    function Ua() {
      f.enableZoom && _l(), f.enableRotate && ll();
    }
    function Me(d) {
      if (B.length == 1)
        W.set(d.pageX, d.pageY);
      else {
        const J = Ze(d), ot = 0.5 * (d.pageX + J.x), Ht = 0.5 * (d.pageY + J.y);
        W.set(ot, Ht);
      }
      P.subVectors(W, X).multiplyScalar(f.rotateSpeed);
      const D = f.domElement;
      D && (yt(2 * Math.PI * P.x / D.clientHeight), jt(2 * Math.PI * P.y / D.clientHeight)), X.copy(W);
    }
    function Ra(d) {
      if (B.length == 1)
        z.set(d.pageX, d.pageY);
      else {
        const D = Ze(d), J = 0.5 * (d.pageX + D.x), ot = 0.5 * (d.pageY + D.y);
        z.set(J, ot);
      }
      Z.subVectors(z, M).multiplyScalar(f.panSpeed), x(Z.x, Z.y), M.copy(z);
    }
    function Al(d) {
      const D = Ze(d), J = d.pageX - D.x, ot = d.pageY - D.y, Ht = Math.sqrt(J * J + ot * ot);
      Q.set(0, Ht), H.set(0, Math.pow(Q.y / V.y, f.zoomSpeed)), st(H.y), V.copy(Q);
    }
    function re(d) {
      f.enableZoom && Al(d), f.enablePan && Ra(d);
    }
    function nl(d) {
      f.enableZoom && Al(d), f.enableRotate && Me(d);
    }
    function rn(d) {
      var D, J;
      f.enabled !== !1 && (B.length === 0 && ((D = f.domElement) == null || D.ownerDocument.addEventListener("pointermove", Il), (J = f.domElement) == null || J.ownerDocument.addEventListener("pointerup", ul)), qa(d), d.pointerType === "touch" ? yn(d) : hn(d));
    }
    function Il(d) {
      f.enabled !== !1 && (d.pointerType === "touch" ? hu(d) : ru(d));
    }
    function ul(d) {
      var D, J, ot;
      Re(d), B.length === 0 && ((D = f.domElement) == null || D.releasePointerCapture(d.pointerId), (J = f.domElement) == null || J.ownerDocument.removeEventListener("pointermove", Il), (ot = f.domElement) == null || ot.ownerDocument.removeEventListener("pointerup", ul)), f.dispatchEvent(R), y = S.NONE;
    }
    function hn(d) {
      let D;
      switch (d.button) {
        case 0:
          D = f.mouseButtons.LEFT;
          break;
        case 1:
          D = f.mouseButtons.MIDDLE;
          break;
        case 2:
          D = f.mouseButtons.RIGHT;
          break;
        default:
          D = -1;
      }
      switch (D) {
        case Ma.DOLLY:
          if (f.enableZoom === !1)
            return;
          Vt(d), y = S.DOLLY;
          break;
        case Ma.ROTATE:
          if (d.ctrlKey || d.metaKey || d.shiftKey) {
            if (f.enablePan === !1)
              return;
            Xe(d), y = S.PAN;
          } else {
            if (f.enableRotate === !1)
              return;
            pt(d), y = S.ROTATE;
          }
          break;
        case Ma.PAN:
          if (d.ctrlKey || d.metaKey || d.shiftKey) {
            if (f.enableRotate === !1)
              return;
            pt(d), y = S.ROTATE;
          } else {
            if (f.enablePan === !1)
              return;
            Xe(d), y = S.PAN;
          }
          break;
        default:
          y = S.NONE;
      }
      y !== S.NONE && f.dispatchEvent(N);
    }
    function ru(d) {
      if (f.enabled !== !1)
        switch (y) {
          case S.ROTATE:
            if (f.enableRotate === !1)
              return;
            Fl(d);
            break;
          case S.DOLLY:
            if (f.enableZoom === !1)
              return;
            Ve(d);
            break;
          case S.PAN:
            if (f.enablePan === !1)
              return;
            pn(d);
            break;
        }
    }
    function $l(d) {
      f.enabled === !1 || f.enableZoom === !1 || y !== S.NONE && y !== S.ROTATE || (d.preventDefault(), f.dispatchEvent(N), dn(d), f.dispatchEvent(R));
    }
    function Ca(d) {
      f.enabled === !1 || f.enablePan === !1 || Ol(d);
    }
    function yn(d) {
      switch (Oe(d), B.length) {
        case 1:
          switch (f.touches.ONE) {
            case Oa.ROTATE:
              if (f.enableRotate === !1)
                return;
              ll(), y = S.TOUCH_ROTATE;
              break;
            case Oa.PAN:
              if (f.enablePan === !1)
                return;
              al(), y = S.TOUCH_PAN;
              break;
            default:
              y = S.NONE;
          }
          break;
        case 2:
          switch (f.touches.TWO) {
            case Oa.DOLLY_PAN:
              if (f.enableZoom === !1 && f.enablePan === !1)
                return;
              wl(), y = S.TOUCH_DOLLY_PAN;
              break;
            case Oa.DOLLY_ROTATE:
              if (f.enableZoom === !1 && f.enableRotate === !1)
                return;
              Ua(), y = S.TOUCH_DOLLY_ROTATE;
              break;
            default:
              y = S.NONE;
          }
          break;
        default:
          y = S.NONE;
      }
      y !== S.NONE && f.dispatchEvent(N);
    }
    function hu(d) {
      switch (Oe(d), y) {
        case S.TOUCH_ROTATE:
          if (f.enableRotate === !1)
            return;
          Me(d), f.update();
          break;
        case S.TOUCH_PAN:
          if (f.enablePan === !1)
            return;
          Ra(d), f.update();
          break;
        case S.TOUCH_DOLLY_PAN:
          if (f.enableZoom === !1 && f.enablePan === !1)
            return;
          re(d), f.update();
          break;
        case S.TOUCH_DOLLY_ROTATE:
          if (f.enableZoom === !1 && f.enableRotate === !1)
            return;
          nl(d), f.update();
          break;
        default:
          y = S.NONE;
      }
    }
    function kl(d) {
      f.enabled !== !1 && d.preventDefault();
    }
    function qa(d) {
      B.push(d);
    }
    function Re(d) {
      delete at[d.pointerId];
      for (let D = 0; D < B.length; D++)
        if (B[D].pointerId == d.pointerId) {
          B.splice(D, 1);
          return;
        }
    }
    function Oe(d) {
      let D = at[d.pointerId];
      D === void 0 && (D = new de(), at[d.pointerId] = D), D.set(d.pageX, d.pageY);
    }
    function Ze(d) {
      const D = d.pointerId === B[0].pointerId ? B[1] : B[0];
      return at[D.pointerId];
    }
    this.dollyIn = (d = F()) => {
      nt(d), f.update();
    }, this.dollyOut = (d = F()) => {
      st(d), f.update();
    }, this.getScale = () => _, this.setScale = (d) => {
      w(d), f.update();
    }, this.getZoomScale = () => F(), o !== void 0 && this.connect(o), this.update();
  }
};
const qd = /* @__PURE__ */ et.forwardRef(({
  makeDefault: c,
  camera: i,
  regress: o,
  domElement: f,
  enableDamping: m = !0,
  keyEvents: N = !1,
  onChange: R,
  onStart: S,
  onEnd: y,
  ...j
}, T) => {
  const g = gl((H) => H.invalidate), _ = gl((H) => H.camera), U = gl((H) => H.gl), X = gl((H) => H.events), W = gl((H) => H.setEvents), P = gl((H) => H.set), M = gl((H) => H.get), z = gl((H) => H.performance), Z = i || _, V = f || X.connected || U.domElement, Q = et.useMemo(() => new _d(Z), [Z]);
  return Wp(() => {
    Q.enabled && Q.update();
  }, -1), et.useEffect(() => (N && Q.connect(N === !0 ? V : N), Q.connect(V), () => void Q.dispose()), [N, V, o, Q, g]), et.useEffect(() => {
    const H = ($) => {
      g(), o && z.regress(), R && R($);
    }, it = ($) => {
      S && S($);
    }, lt = ($) => {
      y && y($);
    };
    return Q.addEventListener("change", H), Q.addEventListener("start", it), Q.addEventListener("end", lt), () => {
      Q.removeEventListener("start", it), Q.removeEventListener("end", lt), Q.removeEventListener("change", H);
    };
  }, [R, S, y, Q, g, W]), et.useEffect(() => {
    if (c) {
      const H = M().controls;
      return P({
        controls: Q
      }), () => P({
        controls: H
      });
    }
  }, [c, Q]), /* @__PURE__ */ et.createElement("primitive", pp({
    ref: T,
    object: Q,
    enableDamping: m
  }, j));
});
export {
  Rd as C,
  qd as O,
  Wp as a,
  Ud as c,
  kp as e,
  gl as u
};
