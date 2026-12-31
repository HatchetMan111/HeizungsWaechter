function Ff(k) {
  return k && k.__esModule && Object.prototype.hasOwnProperty.call(k, "default") ? k.default : k;
}
var Mu = { exports: {} }, H = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Pa;
function If() {
  if (Pa) return H;
  Pa = 1;
  var k = Symbol.for("react.element"), E = Symbol.for("react.portal"), h = Symbol.for("react.fragment"), $ = Symbol.for("react.strict_mode"), se = Symbol.for("react.profiler"), me = Symbol.for("react.provider"), K = Symbol.for("react.context"), ee = Symbol.for("react.forward_ref"), Q = Symbol.for("react.suspense"), ve = Symbol.for("react.memo"), fe = Symbol.for("react.lazy"), B = Symbol.iterator;
  function Y(c) {
    return c === null || typeof c != "object" ? null : (c = B && c[B] || c["@@iterator"], typeof c == "function" ? c : null);
  }
  var Te = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, Me = Object.assign, F = {};
  function Z(c, m, I) {
    this.props = c, this.context = m, this.refs = F, this.updater = I || Te;
  }
  Z.prototype.isReactComponent = {}, Z.prototype.setState = function(c, m) {
    if (typeof c != "object" && typeof c != "function" && c != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, c, m, "setState");
  }, Z.prototype.forceUpdate = function(c) {
    this.updater.enqueueForceUpdate(this, c, "forceUpdate");
  };
  function D() {
  }
  D.prototype = Z.prototype;
  function lt(c, m, I) {
    this.props = c, this.context = m, this.refs = F, this.updater = I || Te;
  }
  var q = lt.prototype = new D();
  q.constructor = lt, Me(q, Z.prototype), q.isPureReactComponent = !0;
  var _e = Array.isArray, Ve = Object.prototype.hasOwnProperty, Re = { current: null }, ge = { key: !0, ref: !0, __self: !0, __source: !0 };
  function He(c, m, I) {
    var U, V = {}, W = null, te = null;
    if (m != null) for (U in m.ref !== void 0 && (te = m.ref), m.key !== void 0 && (W = "" + m.key), m) Ve.call(m, U) && !ge.hasOwnProperty(U) && (V[U] = m[U]);
    var G = arguments.length - 2;
    if (G === 1) V.children = I;
    else if (1 < G) {
      for (var ne = Array(G), De = 0; De < G; De++) ne[De] = arguments[De + 2];
      V.children = ne;
    }
    if (c && c.defaultProps) for (U in G = c.defaultProps, G) V[U] === void 0 && (V[U] = G[U]);
    return { $$typeof: k, type: c, key: W, ref: te, props: V, _owner: Re.current };
  }
  function Ee(c, m) {
    return { $$typeof: k, type: c.type, key: m, ref: c.ref, props: c.props, _owner: c._owner };
  }
  function it(c) {
    return typeof c == "object" && c !== null && c.$$typeof === k;
  }
  function dt(c) {
    var m = { "=": "=0", ":": "=2" };
    return "$" + c.replace(/[=:]/g, function(I) {
      return m[I];
    });
  }
  var qe = /\/+/g;
  function ke(c, m) {
    return typeof c == "object" && c !== null && c.key != null ? dt("" + c.key) : m.toString(36);
  }
  function Ce(c, m, I, U, V) {
    var W = typeof c;
    (W === "undefined" || W === "boolean") && (c = null);
    var te = !1;
    if (c === null) te = !0;
    else switch (W) {
      case "string":
      case "number":
        te = !0;
        break;
      case "object":
        switch (c.$$typeof) {
          case k:
          case E:
            te = !0;
        }
    }
    if (te) return te = c, V = V(te), c = U === "" ? "." + ke(te, 0) : U, _e(V) ? (I = "", c != null && (I = c.replace(qe, "$&/") + "/"), Ce(V, m, I, "", function(De) {
      return De;
    })) : V != null && (it(V) && (V = Ee(V, I + (!V.key || te && te.key === V.key ? "" : ("" + V.key).replace(qe, "$&/") + "/") + c)), m.push(V)), 1;
    if (te = 0, U = U === "" ? "." : U + ":", _e(c)) for (var G = 0; G < c.length; G++) {
      W = c[G];
      var ne = U + ke(W, G);
      te += Ce(W, m, I, ne, V);
    }
    else if (ne = Y(c), typeof ne == "function") for (c = ne.call(c), G = 0; !(W = c.next()).done; ) W = W.value, ne = U + ke(W, G++), te += Ce(W, m, I, ne, V);
    else if (W === "object") throw m = String(c), Error("Objects are not valid as a React child (found: " + (m === "[object Object]" ? "object with keys {" + Object.keys(c).join(", ") + "}" : m) + "). If you meant to render a collection of children, use an array instead.");
    return te;
  }
  function be(c, m, I) {
    if (c == null) return c;
    var U = [], V = 0;
    return Ce(c, U, "", "", function(W) {
      return m.call(I, W, V++);
    }), U;
  }
  function Oe(c) {
    if (c._status === -1) {
      var m = c._result;
      m = m(), m.then(function(I) {
        (c._status === 0 || c._status === -1) && (c._status = 1, c._result = I);
      }, function(I) {
        (c._status === 0 || c._status === -1) && (c._status = 2, c._result = I);
      }), c._status === -1 && (c._status = 0, c._result = m);
    }
    if (c._status === 1) return c._result.default;
    throw c._result;
  }
  var re = { current: null }, S = { transition: null }, R = { ReactCurrentDispatcher: re, ReactCurrentBatchConfig: S, ReactCurrentOwner: Re };
  function x() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return H.Children = { map: be, forEach: function(c, m, I) {
    be(c, function() {
      m.apply(this, arguments);
    }, I);
  }, count: function(c) {
    var m = 0;
    return be(c, function() {
      m++;
    }), m;
  }, toArray: function(c) {
    return be(c, function(m) {
      return m;
    }) || [];
  }, only: function(c) {
    if (!it(c)) throw Error("React.Children.only expected to receive a single React element child.");
    return c;
  } }, H.Component = Z, H.Fragment = h, H.Profiler = se, H.PureComponent = lt, H.StrictMode = $, H.Suspense = Q, H.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = R, H.act = x, H.cloneElement = function(c, m, I) {
    if (c == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + c + ".");
    var U = Me({}, c.props), V = c.key, W = c.ref, te = c._owner;
    if (m != null) {
      if (m.ref !== void 0 && (W = m.ref, te = Re.current), m.key !== void 0 && (V = "" + m.key), c.type && c.type.defaultProps) var G = c.type.defaultProps;
      for (ne in m) Ve.call(m, ne) && !ge.hasOwnProperty(ne) && (U[ne] = m[ne] === void 0 && G !== void 0 ? G[ne] : m[ne]);
    }
    var ne = arguments.length - 2;
    if (ne === 1) U.children = I;
    else if (1 < ne) {
      G = Array(ne);
      for (var De = 0; De < ne; De++) G[De] = arguments[De + 2];
      U.children = G;
    }
    return { $$typeof: k, type: c.type, key: V, ref: W, props: U, _owner: te };
  }, H.createContext = function(c) {
    return c = { $$typeof: K, _currentValue: c, _currentValue2: c, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, c.Provider = { $$typeof: me, _context: c }, c.Consumer = c;
  }, H.createElement = He, H.createFactory = function(c) {
    var m = He.bind(null, c);
    return m.type = c, m;
  }, H.createRef = function() {
    return { current: null };
  }, H.forwardRef = function(c) {
    return { $$typeof: ee, render: c };
  }, H.isValidElement = it, H.lazy = function(c) {
    return { $$typeof: fe, _payload: { _status: -1, _result: c }, _init: Oe };
  }, H.memo = function(c, m) {
    return { $$typeof: ve, type: c, compare: m === void 0 ? null : m };
  }, H.startTransition = function(c) {
    var m = S.transition;
    S.transition = {};
    try {
      c();
    } finally {
      S.transition = m;
    }
  }, H.unstable_act = x, H.useCallback = function(c, m) {
    return re.current.useCallback(c, m);
  }, H.useContext = function(c) {
    return re.current.useContext(c);
  }, H.useDebugValue = function() {
  }, H.useDeferredValue = function(c) {
    return re.current.useDeferredValue(c);
  }, H.useEffect = function(c, m) {
    return re.current.useEffect(c, m);
  }, H.useId = function() {
    return re.current.useId();
  }, H.useImperativeHandle = function(c, m, I) {
    return re.current.useImperativeHandle(c, m, I);
  }, H.useInsertionEffect = function(c, m) {
    return re.current.useInsertionEffect(c, m);
  }, H.useLayoutEffect = function(c, m) {
    return re.current.useLayoutEffect(c, m);
  }, H.useMemo = function(c, m) {
    return re.current.useMemo(c, m);
  }, H.useReducer = function(c, m, I) {
    return re.current.useReducer(c, m, I);
  }, H.useRef = function(c) {
    return re.current.useRef(c);
  }, H.useState = function(c) {
    return re.current.useState(c);
  }, H.useSyncExternalStore = function(c, m, I) {
    return re.current.useSyncExternalStore(c, m, I);
  }, H.useTransition = function() {
    return re.current.useTransition();
  }, H.version = "18.3.1", H;
}
var Ta;
function Hu() {
  return Ta || (Ta = 1, Mu.exports = If()), Mu.exports;
}
var Je = Hu();
const Uf = /* @__PURE__ */ Ff(Je);
var Vl = {}, Ou = { exports: {} }, Ze = {}, Du = { exports: {} }, Fu = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ra;
function Af() {
  return Ra || (Ra = 1, (function(k) {
    function E(S, R) {
      var x = S.length;
      S.push(R);
      e: for (; 0 < x; ) {
        var c = x - 1 >>> 1, m = S[c];
        if (0 < se(m, R)) S[c] = R, S[x] = m, x = c;
        else break e;
      }
    }
    function h(S) {
      return S.length === 0 ? null : S[0];
    }
    function $(S) {
      if (S.length === 0) return null;
      var R = S[0], x = S.pop();
      if (x !== R) {
        S[0] = x;
        e: for (var c = 0, m = S.length, I = m >>> 1; c < I; ) {
          var U = 2 * (c + 1) - 1, V = S[U], W = U + 1, te = S[W];
          if (0 > se(V, x)) W < m && 0 > se(te, V) ? (S[c] = te, S[W] = x, c = W) : (S[c] = V, S[U] = x, c = U);
          else if (W < m && 0 > se(te, x)) S[c] = te, S[W] = x, c = W;
          else break e;
        }
      }
      return R;
    }
    function se(S, R) {
      var x = S.sortIndex - R.sortIndex;
      return x !== 0 ? x : S.id - R.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var me = performance;
      k.unstable_now = function() {
        return me.now();
      };
    } else {
      var K = Date, ee = K.now();
      k.unstable_now = function() {
        return K.now() - ee;
      };
    }
    var Q = [], ve = [], fe = 1, B = null, Y = 3, Te = !1, Me = !1, F = !1, Z = typeof setTimeout == "function" ? setTimeout : null, D = typeof clearTimeout == "function" ? clearTimeout : null, lt = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function q(S) {
      for (var R = h(ve); R !== null; ) {
        if (R.callback === null) $(ve);
        else if (R.startTime <= S) $(ve), R.sortIndex = R.expirationTime, E(Q, R);
        else break;
        R = h(ve);
      }
    }
    function _e(S) {
      if (F = !1, q(S), !Me) if (h(Q) !== null) Me = !0, Oe(Ve);
      else {
        var R = h(ve);
        R !== null && re(_e, R.startTime - S);
      }
    }
    function Ve(S, R) {
      Me = !1, F && (F = !1, D(He), He = -1), Te = !0;
      var x = Y;
      try {
        for (q(R), B = h(Q); B !== null && (!(B.expirationTime > R) || S && !dt()); ) {
          var c = B.callback;
          if (typeof c == "function") {
            B.callback = null, Y = B.priorityLevel;
            var m = c(B.expirationTime <= R);
            R = k.unstable_now(), typeof m == "function" ? B.callback = m : B === h(Q) && $(Q), q(R);
          } else $(Q);
          B = h(Q);
        }
        if (B !== null) var I = !0;
        else {
          var U = h(ve);
          U !== null && re(_e, U.startTime - R), I = !1;
        }
        return I;
      } finally {
        B = null, Y = x, Te = !1;
      }
    }
    var Re = !1, ge = null, He = -1, Ee = 5, it = -1;
    function dt() {
      return !(k.unstable_now() - it < Ee);
    }
    function qe() {
      if (ge !== null) {
        var S = k.unstable_now();
        it = S;
        var R = !0;
        try {
          R = ge(!0, S);
        } finally {
          R ? ke() : (Re = !1, ge = null);
        }
      } else Re = !1;
    }
    var ke;
    if (typeof lt == "function") ke = function() {
      lt(qe);
    };
    else if (typeof MessageChannel < "u") {
      var Ce = new MessageChannel(), be = Ce.port2;
      Ce.port1.onmessage = qe, ke = function() {
        be.postMessage(null);
      };
    } else ke = function() {
      Z(qe, 0);
    };
    function Oe(S) {
      ge = S, Re || (Re = !0, ke());
    }
    function re(S, R) {
      He = Z(function() {
        S(k.unstable_now());
      }, R);
    }
    k.unstable_IdlePriority = 5, k.unstable_ImmediatePriority = 1, k.unstable_LowPriority = 4, k.unstable_NormalPriority = 3, k.unstable_Profiling = null, k.unstable_UserBlockingPriority = 2, k.unstable_cancelCallback = function(S) {
      S.callback = null;
    }, k.unstable_continueExecution = function() {
      Me || Te || (Me = !0, Oe(Ve));
    }, k.unstable_forceFrameRate = function(S) {
      0 > S || 125 < S ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Ee = 0 < S ? Math.floor(1e3 / S) : 5;
    }, k.unstable_getCurrentPriorityLevel = function() {
      return Y;
    }, k.unstable_getFirstCallbackNode = function() {
      return h(Q);
    }, k.unstable_next = function(S) {
      switch (Y) {
        case 1:
        case 2:
        case 3:
          var R = 3;
          break;
        default:
          R = Y;
      }
      var x = Y;
      Y = R;
      try {
        return S();
      } finally {
        Y = x;
      }
    }, k.unstable_pauseExecution = function() {
    }, k.unstable_requestPaint = function() {
    }, k.unstable_runWithPriority = function(S, R) {
      switch (S) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          S = 3;
      }
      var x = Y;
      Y = S;
      try {
        return R();
      } finally {
        Y = x;
      }
    }, k.unstable_scheduleCallback = function(S, R, x) {
      var c = k.unstable_now();
      switch (typeof x == "object" && x !== null ? (x = x.delay, x = typeof x == "number" && 0 < x ? c + x : c) : x = c, S) {
        case 1:
          var m = -1;
          break;
        case 2:
          m = 250;
          break;
        case 5:
          m = 1073741823;
          break;
        case 4:
          m = 1e4;
          break;
        default:
          m = 5e3;
      }
      return m = x + m, S = { id: fe++, callback: R, priorityLevel: S, startTime: x, expirationTime: m, sortIndex: -1 }, x > c ? (S.sortIndex = x, E(ve, S), h(Q) === null && S === h(ve) && (F ? (D(He), He = -1) : F = !0, re(_e, x - c))) : (S.sortIndex = m, E(Q, S), Me || Te || (Me = !0, Oe(Ve))), S;
    }, k.unstable_shouldYield = dt, k.unstable_wrapCallback = function(S) {
      var R = Y;
      return function() {
        var x = Y;
        Y = R;
        try {
          return S.apply(this, arguments);
        } finally {
          Y = x;
        }
      };
    };
  })(Fu)), Fu;
}
var La;
function Hf() {
  return La || (La = 1, Du.exports = Af()), Du.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ja;
function $f() {
  if (ja) return Ze;
  ja = 1;
  var k = Hu(), E = Hf();
  function h(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var $ = /* @__PURE__ */ new Set(), se = {};
  function me(e, t) {
    K(e, t), K(e + "Capture", t);
  }
  function K(e, t) {
    for (se[e] = t, e = 0; e < t.length; e++) $.add(t[e]);
  }
  var ee = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Q = Object.prototype.hasOwnProperty, ve = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, fe = {}, B = {};
  function Y(e) {
    return Q.call(B, e) ? !0 : Q.call(fe, e) ? !1 : ve.test(e) ? B[e] = !0 : (fe[e] = !0, !1);
  }
  function Te(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function Me(e, t, n, r) {
    if (t === null || typeof t > "u" || Te(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null) switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
    return !1;
  }
  function F(e, t, n, r, l, i, u) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = u;
  }
  var Z = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    Z[e] = new F(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    Z[t] = new F(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    Z[e] = new F(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    Z[e] = new F(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    Z[e] = new F(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    Z[e] = new F(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    Z[e] = new F(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    Z[e] = new F(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    Z[e] = new F(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var D = /[\-:]([a-z])/g;
  function lt(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      D,
      lt
    );
    Z[t] = new F(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(D, lt);
    Z[t] = new F(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(D, lt);
    Z[t] = new F(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    Z[e] = new F(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), Z.xlinkHref = new F("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    Z[e] = new F(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function q(e, t, n, r) {
    var l = Z.hasOwnProperty(t) ? Z[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Me(t, n, l, r) && (n = null), r || l === null ? Y(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var _e = k.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Ve = Symbol.for("react.element"), Re = Symbol.for("react.portal"), ge = Symbol.for("react.fragment"), He = Symbol.for("react.strict_mode"), Ee = Symbol.for("react.profiler"), it = Symbol.for("react.provider"), dt = Symbol.for("react.context"), qe = Symbol.for("react.forward_ref"), ke = Symbol.for("react.suspense"), Ce = Symbol.for("react.suspense_list"), be = Symbol.for("react.memo"), Oe = Symbol.for("react.lazy"), re = Symbol.for("react.offscreen"), S = Symbol.iterator;
  function R(e) {
    return e === null || typeof e != "object" ? null : (e = S && e[S] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var x = Object.assign, c;
  function m(e) {
    if (c === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      c = t && t[1] || "";
    }
    return `
` + c + e;
  }
  var I = !1;
  function U(e, t) {
    if (!e || I) return "";
    I = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t) if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (p) {
          var r = p;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (p) {
          r = p;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (p) {
          r = p;
        }
        e();
      }
    } catch (p) {
      if (p && r && typeof p.stack == "string") {
        for (var l = p.stack.split(`
`), i = r.stack.split(`
`), u = l.length - 1, o = i.length - 1; 1 <= u && 0 <= o && l[u] !== i[o]; ) o--;
        for (; 1 <= u && 0 <= o; u--, o--) if (l[u] !== i[o]) {
          if (u !== 1 || o !== 1)
            do
              if (u--, o--, 0 > o || l[u] !== i[o]) {
                var s = `
` + l[u].replace(" at new ", " at ");
                return e.displayName && s.includes("<anonymous>") && (s = s.replace("<anonymous>", e.displayName)), s;
              }
            while (1 <= u && 0 <= o);
          break;
        }
      }
    } finally {
      I = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? m(e) : "";
  }
  function V(e) {
    switch (e.tag) {
      case 5:
        return m(e.type);
      case 16:
        return m("Lazy");
      case 13:
        return m("Suspense");
      case 19:
        return m("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = U(e.type, !1), e;
      case 11:
        return e = U(e.type.render, !1), e;
      case 1:
        return e = U(e.type, !0), e;
      default:
        return "";
    }
  }
  function W(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ge:
        return "Fragment";
      case Re:
        return "Portal";
      case Ee:
        return "Profiler";
      case He:
        return "StrictMode";
      case ke:
        return "Suspense";
      case Ce:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case dt:
        return (e.displayName || "Context") + ".Consumer";
      case it:
        return (e._context.displayName || "Context") + ".Provider";
      case qe:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case be:
        return t = e.displayName || null, t !== null ? t : W(e.type) || "Memo";
      case Oe:
        t = e._payload, e = e._init;
        try {
          return W(e(t));
        } catch {
        }
    }
    return null;
  }
  function te(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return W(t);
      case 8:
        return t === He ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function G(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function ne(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function De(e) {
    var t = ne(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get, i = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(u) {
        r = "" + u, i.call(this, u);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(u) {
        r = "" + u;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function vn(e) {
    e._valueTracker || (e._valueTracker = De(e));
  }
  function gn(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = ne(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function Ot(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function yn(e, t) {
    var n = t.checked;
    return x({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function Lr(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = G(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function jr(e, t) {
    t = t.checked, t != null && q(e, "checked", t, !1);
  }
  function Wn(e, t) {
    jr(e, t);
    var n = G(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Qn(e, t.type, n) : t.hasOwnProperty("defaultValue") && Qn(e, t.type, G(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Mr(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Qn(e, t, n) {
    (t !== "number" || Ot(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var tn = Array.isArray;
  function Dt(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + G(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, r && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Kn(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(h(91));
    return x({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function wn(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(h(92));
        if (tn(n)) {
          if (1 < n.length) throw Error(h(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: G(n) };
  }
  function Or(e, t) {
    var n = G(t.value), r = G(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function Dr(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function O(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function A(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? O(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var ye, We = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (ye = ye || document.createElement("div"), ye.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = ye.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function pt(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Yn = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  }, Aa = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Yn).forEach(function(e) {
    Aa.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Yn[t] = Yn[e];
    });
  });
  function Bu(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Yn.hasOwnProperty(e) && Yn[e] ? ("" + t).trim() : t + "px";
  }
  function Vu(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = Bu(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var Ha = x({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Ql(e, t) {
    if (t) {
      if (Ha[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(h(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(h(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(h(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(h(62));
    }
  }
  function Kl(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Yl = null;
  function Gl(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Xl = null, kn = null, Sn = null;
  function Wu(e) {
    if (e = mr(e)) {
      if (typeof Xl != "function") throw Error(h(280));
      var t = e.stateNode;
      t && (t = ll(t), Xl(e.stateNode, e.type, t));
    }
  }
  function Qu(e) {
    kn ? Sn ? Sn.push(e) : Sn = [e] : kn = e;
  }
  function Ku() {
    if (kn) {
      var e = kn, t = Sn;
      if (Sn = kn = null, Wu(e), t) for (e = 0; e < t.length; e++) Wu(t[e]);
    }
  }
  function Yu(e, t) {
    return e(t);
  }
  function Gu() {
  }
  var Zl = !1;
  function Xu(e, t, n) {
    if (Zl) return e(t, n);
    Zl = !0;
    try {
      return Yu(e, t, n);
    } finally {
      Zl = !1, (kn !== null || Sn !== null) && (Gu(), Ku());
    }
  }
  function Gn(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = ll(n);
    if (r === null) return null;
    n = r[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(h(231, t, typeof n));
    return n;
  }
  var Jl = !1;
  if (ee) try {
    var Xn = {};
    Object.defineProperty(Xn, "passive", { get: function() {
      Jl = !0;
    } }), window.addEventListener("test", Xn, Xn), window.removeEventListener("test", Xn, Xn);
  } catch {
    Jl = !1;
  }
  function $a(e, t, n, r, l, i, u, o, s) {
    var p = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, p);
    } catch (g) {
      this.onError(g);
    }
  }
  var Zn = !1, Fr = null, Ir = !1, ql = null, Ba = { onError: function(e) {
    Zn = !0, Fr = e;
  } };
  function Va(e, t, n, r, l, i, u, o, s) {
    Zn = !1, Fr = null, $a.apply(Ba, arguments);
  }
  function Wa(e, t, n, r, l, i, u, o, s) {
    if (Va.apply(this, arguments), Zn) {
      if (Zn) {
        var p = Fr;
        Zn = !1, Fr = null;
      } else throw Error(h(198));
      Ir || (Ir = !0, ql = p);
    }
  }
  function nn(e) {
    var t = e, n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (n = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function Zu(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Ju(e) {
    if (nn(e) !== e) throw Error(h(188));
  }
  function Qa(e) {
    var t = e.alternate;
    if (!t) {
      if (t = nn(e), t === null) throw Error(h(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var i = l.alternate;
      if (i === null) {
        if (r = l.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (l.child === i.child) {
        for (i = l.child; i; ) {
          if (i === n) return Ju(l), e;
          if (i === r) return Ju(l), t;
          i = i.sibling;
        }
        throw Error(h(188));
      }
      if (n.return !== r.return) n = l, r = i;
      else {
        for (var u = !1, o = l.child; o; ) {
          if (o === n) {
            u = !0, n = l, r = i;
            break;
          }
          if (o === r) {
            u = !0, r = l, n = i;
            break;
          }
          o = o.sibling;
        }
        if (!u) {
          for (o = i.child; o; ) {
            if (o === n) {
              u = !0, n = i, r = l;
              break;
            }
            if (o === r) {
              u = !0, r = i, n = l;
              break;
            }
            o = o.sibling;
          }
          if (!u) throw Error(h(189));
        }
      }
      if (n.alternate !== r) throw Error(h(190));
    }
    if (n.tag !== 3) throw Error(h(188));
    return n.stateNode.current === n ? e : t;
  }
  function qu(e) {
    return e = Qa(e), e !== null ? bu(e) : null;
  }
  function bu(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = bu(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var eo = E.unstable_scheduleCallback, to = E.unstable_cancelCallback, Ka = E.unstable_shouldYield, Ya = E.unstable_requestPaint, pe = E.unstable_now, Ga = E.unstable_getCurrentPriorityLevel, bl = E.unstable_ImmediatePriority, no = E.unstable_UserBlockingPriority, Ur = E.unstable_NormalPriority, Xa = E.unstable_LowPriority, ro = E.unstable_IdlePriority, Ar = null, St = null;
  function Za(e) {
    if (St && typeof St.onCommitFiberRoot == "function") try {
      St.onCommitFiberRoot(Ar, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var ht = Math.clz32 ? Math.clz32 : ba, Ja = Math.log, qa = Math.LN2;
  function ba(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Ja(e) / qa | 0) | 0;
  }
  var Hr = 64, $r = 4194304;
  function Jn(e) {
    switch (e & -e) {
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
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function Br(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, i = e.pingedLanes, u = n & 268435455;
    if (u !== 0) {
      var o = u & ~l;
      o !== 0 ? r = Jn(o) : (i &= u, i !== 0 && (r = Jn(i)));
    } else u = n & ~l, u !== 0 ? r = Jn(u) : i !== 0 && (r = Jn(i));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, i = t & -t, l >= i || l === 16 && (i & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - ht(t), l = 1 << n, r |= e[n], t &= ~l;
    return r;
  }
  function ec(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
      case 8:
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
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function tc(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
      var u = 31 - ht(i), o = 1 << u, s = l[u];
      s === -1 ? ((o & n) === 0 || (o & r) !== 0) && (l[u] = ec(o, t)) : s <= t && (e.expiredLanes |= o), i &= ~o;
    }
  }
  function ei(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function lo() {
    var e = Hr;
    return Hr <<= 1, (Hr & 4194240) === 0 && (Hr = 64), e;
  }
  function ti(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function qn(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - ht(t), e[t] = n;
  }
  function nc(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - ht(n), i = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~i;
    }
  }
  function ni(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - ht(n), l = 1 << r;
      l & t | e[r] & t && (e[r] |= t), n &= ~l;
    }
  }
  var b = 0;
  function io(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var uo, ri, oo, so, ao, li = !1, Vr = [], Ft = null, It = null, Ut = null, bn = /* @__PURE__ */ new Map(), er = /* @__PURE__ */ new Map(), At = [], rc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function co(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ft = null;
        break;
      case "dragenter":
      case "dragleave":
        It = null;
        break;
      case "mouseover":
      case "mouseout":
        Ut = null;
        break;
      case "pointerover":
      case "pointerout":
        bn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        er.delete(t.pointerId);
    }
  }
  function tr(e, t, n, r, l, i) {
    return e === null || e.nativeEvent !== i ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: i, targetContainers: [l] }, t !== null && (t = mr(t), t !== null && ri(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function lc(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return Ft = tr(Ft, e, t, n, r, l), !0;
      case "dragenter":
        return It = tr(It, e, t, n, r, l), !0;
      case "mouseover":
        return Ut = tr(Ut, e, t, n, r, l), !0;
      case "pointerover":
        var i = l.pointerId;
        return bn.set(i, tr(bn.get(i) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return i = l.pointerId, er.set(i, tr(er.get(i) || null, e, t, n, r, l)), !0;
    }
    return !1;
  }
  function fo(e) {
    var t = rn(e.target);
    if (t !== null) {
      var n = nn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Zu(n), t !== null) {
            e.blockedOn = t, ao(e.priority, function() {
              oo(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Wr(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = ui(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        Yl = r, n.target.dispatchEvent(r), Yl = null;
      } else return t = mr(n), t !== null && ri(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function po(e, t, n) {
    Wr(e) && n.delete(t);
  }
  function ic() {
    li = !1, Ft !== null && Wr(Ft) && (Ft = null), It !== null && Wr(It) && (It = null), Ut !== null && Wr(Ut) && (Ut = null), bn.forEach(po), er.forEach(po);
  }
  function nr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, li || (li = !0, E.unstable_scheduleCallback(E.unstable_NormalPriority, ic)));
  }
  function rr(e) {
    function t(l) {
      return nr(l, e);
    }
    if (0 < Vr.length) {
      nr(Vr[0], e);
      for (var n = 1; n < Vr.length; n++) {
        var r = Vr[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (Ft !== null && nr(Ft, e), It !== null && nr(It, e), Ut !== null && nr(Ut, e), bn.forEach(t), er.forEach(t), n = 0; n < At.length; n++) r = At[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < At.length && (n = At[0], n.blockedOn === null); ) fo(n), n.blockedOn === null && At.shift();
  }
  var xn = _e.ReactCurrentBatchConfig, Qr = !0;
  function uc(e, t, n, r) {
    var l = b, i = xn.transition;
    xn.transition = null;
    try {
      b = 1, ii(e, t, n, r);
    } finally {
      b = l, xn.transition = i;
    }
  }
  function oc(e, t, n, r) {
    var l = b, i = xn.transition;
    xn.transition = null;
    try {
      b = 4, ii(e, t, n, r);
    } finally {
      b = l, xn.transition = i;
    }
  }
  function ii(e, t, n, r) {
    if (Qr) {
      var l = ui(e, t, n, r);
      if (l === null) _i(e, t, r, Kr, n), co(e, r);
      else if (lc(l, e, t, n, r)) r.stopPropagation();
      else if (co(e, r), t & 4 && -1 < rc.indexOf(e)) {
        for (; l !== null; ) {
          var i = mr(l);
          if (i !== null && uo(i), i = ui(e, t, n, r), i === null && _i(e, t, r, Kr, n), i === l) break;
          l = i;
        }
        l !== null && r.stopPropagation();
      } else _i(e, t, r, null, n);
    }
  }
  var Kr = null;
  function ui(e, t, n, r) {
    if (Kr = null, e = Gl(r), e = rn(e), e !== null) if (t = nn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Zu(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Kr = e, null;
  }
  function ho(e) {
    switch (e) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (Ga()) {
          case bl:
            return 1;
          case no:
            return 4;
          case Ur:
          case Xa:
            return 16;
          case ro:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Ht = null, oi = null, Yr = null;
  function mo() {
    if (Yr) return Yr;
    var e, t = oi, n = t.length, r, l = "value" in Ht ? Ht.value : Ht.textContent, i = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var u = n - e;
    for (r = 1; r <= u && t[n - r] === l[i - r]; r++) ;
    return Yr = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Gr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Xr() {
    return !0;
  }
  function vo() {
    return !1;
  }
  function et(e) {
    function t(n, r, l, i, u) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = i, this.target = u, this.currentTarget = null;
      for (var o in e) e.hasOwnProperty(o) && (n = e[o], this[o] = n ? n(i) : i[o]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Xr : vo, this.isPropagationStopped = vo, this;
    }
    return x(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Xr);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Xr);
    }, persist: function() {
    }, isPersistent: Xr }), t;
  }
  var _n = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, si = et(_n), lr = x({}, _n, { view: 0, detail: 0 }), sc = et(lr), ai, ci, ir, Zr = x({}, lr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: di, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== ir && (ir && e.type === "mousemove" ? (ai = e.screenX - ir.screenX, ci = e.screenY - ir.screenY) : ci = ai = 0, ir = e), ai);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : ci;
  } }), go = et(Zr), ac = x({}, Zr, { dataTransfer: 0 }), cc = et(ac), fc = x({}, lr, { relatedTarget: 0 }), fi = et(fc), dc = x({}, _n, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), pc = et(dc), hc = x({}, _n, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), mc = et(hc), vc = x({}, _n, { data: 0 }), yo = et(vc), gc = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, yc = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, wc = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function kc(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = wc[e]) ? !!t[e] : !1;
  }
  function di() {
    return kc;
  }
  var Sc = x({}, lr, { key: function(e) {
    if (e.key) {
      var t = gc[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Gr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? yc[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: di, charCode: function(e) {
    return e.type === "keypress" ? Gr(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Gr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), xc = et(Sc), _c = x({}, Zr, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), wo = et(_c), Ec = x({}, lr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: di }), Cc = et(Ec), Nc = x({}, _n, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), zc = et(Nc), Pc = x({}, Zr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Tc = et(Pc), Rc = [9, 13, 27, 32], pi = ee && "CompositionEvent" in window, ur = null;
  ee && "documentMode" in document && (ur = document.documentMode);
  var Lc = ee && "TextEvent" in window && !ur, ko = ee && (!pi || ur && 8 < ur && 11 >= ur), So = " ", xo = !1;
  function _o(e, t) {
    switch (e) {
      case "keyup":
        return Rc.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Eo(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var En = !1;
  function jc(e, t) {
    switch (e) {
      case "compositionend":
        return Eo(t);
      case "keypress":
        return t.which !== 32 ? null : (xo = !0, So);
      case "textInput":
        return e = t.data, e === So && xo ? null : e;
      default:
        return null;
    }
  }
  function Mc(e, t) {
    if (En) return e === "compositionend" || !pi && _o(e, t) ? (e = mo(), Yr = oi = Ht = null, En = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return ko && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Oc = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Co(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Oc[e.type] : t === "textarea";
  }
  function No(e, t, n, r) {
    Qu(r), t = tl(t, "onChange"), 0 < t.length && (n = new si("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var or = null, sr = null;
  function Dc(e) {
    Wo(e, 0);
  }
  function Jr(e) {
    var t = Tn(e);
    if (gn(t)) return e;
  }
  function Fc(e, t) {
    if (e === "change") return t;
  }
  var zo = !1;
  if (ee) {
    var hi;
    if (ee) {
      var mi = "oninput" in document;
      if (!mi) {
        var Po = document.createElement("div");
        Po.setAttribute("oninput", "return;"), mi = typeof Po.oninput == "function";
      }
      hi = mi;
    } else hi = !1;
    zo = hi && (!document.documentMode || 9 < document.documentMode);
  }
  function To() {
    or && (or.detachEvent("onpropertychange", Ro), sr = or = null);
  }
  function Ro(e) {
    if (e.propertyName === "value" && Jr(sr)) {
      var t = [];
      No(t, sr, e, Gl(e)), Xu(Dc, t);
    }
  }
  function Ic(e, t, n) {
    e === "focusin" ? (To(), or = t, sr = n, or.attachEvent("onpropertychange", Ro)) : e === "focusout" && To();
  }
  function Uc(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Jr(sr);
  }
  function Ac(e, t) {
    if (e === "click") return Jr(t);
  }
  function Hc(e, t) {
    if (e === "input" || e === "change") return Jr(t);
  }
  function $c(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var mt = typeof Object.is == "function" ? Object.is : $c;
  function ar(e, t) {
    if (mt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!Q.call(t, l) || !mt(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Lo(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function jo(e, t) {
    var n = Lo(e);
    e = 0;
    for (var r; n; ) {
      if (n.nodeType === 3) {
        if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
        e = r;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = Lo(n);
    }
  }
  function Mo(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Mo(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Oo() {
    for (var e = window, t = Ot(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Ot(e.document);
    }
    return t;
  }
  function vi(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Bc(e) {
    var t = Oo(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Mo(n.ownerDocument.documentElement, n)) {
      if (r !== null && vi(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, i = Math.min(r.start, l);
          r = r.end === void 0 ? i : Math.min(r.end, l), !e.extend && i > r && (l = r, r = i, i = l), l = jo(n, i);
          var u = jo(
            n,
            r
          );
          l && u && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== u.node || e.focusOffset !== u.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), i > r ? (e.addRange(t), e.extend(u.node, u.offset)) : (t.setEnd(u.node, u.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Vc = ee && "documentMode" in document && 11 >= document.documentMode, Cn = null, gi = null, cr = null, yi = !1;
  function Do(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    yi || Cn == null || Cn !== Ot(r) || (r = Cn, "selectionStart" in r && vi(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), cr && ar(cr, r) || (cr = r, r = tl(gi, "onSelect"), 0 < r.length && (t = new si("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Cn)));
  }
  function qr(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Nn = { animationend: qr("Animation", "AnimationEnd"), animationiteration: qr("Animation", "AnimationIteration"), animationstart: qr("Animation", "AnimationStart"), transitionend: qr("Transition", "TransitionEnd") }, wi = {}, Fo = {};
  ee && (Fo = document.createElement("div").style, "AnimationEvent" in window || (delete Nn.animationend.animation, delete Nn.animationiteration.animation, delete Nn.animationstart.animation), "TransitionEvent" in window || delete Nn.transitionend.transition);
  function br(e) {
    if (wi[e]) return wi[e];
    if (!Nn[e]) return e;
    var t = Nn[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Fo) return wi[e] = t[n];
    return e;
  }
  var Io = br("animationend"), Uo = br("animationiteration"), Ao = br("animationstart"), Ho = br("transitionend"), $o = /* @__PURE__ */ new Map(), Bo = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function $t(e, t) {
    $o.set(e, t), me(t, [e]);
  }
  for (var ki = 0; ki < Bo.length; ki++) {
    var Si = Bo[ki], Wc = Si.toLowerCase(), Qc = Si[0].toUpperCase() + Si.slice(1);
    $t(Wc, "on" + Qc);
  }
  $t(Io, "onAnimationEnd"), $t(Uo, "onAnimationIteration"), $t(Ao, "onAnimationStart"), $t("dblclick", "onDoubleClick"), $t("focusin", "onFocus"), $t("focusout", "onBlur"), $t(Ho, "onTransitionEnd"), K("onMouseEnter", ["mouseout", "mouseover"]), K("onMouseLeave", ["mouseout", "mouseover"]), K("onPointerEnter", ["pointerout", "pointerover"]), K("onPointerLeave", ["pointerout", "pointerover"]), me("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), me("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), me("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), me("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), me("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), me("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var fr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Kc = new Set("cancel close invalid load scroll toggle".split(" ").concat(fr));
  function Vo(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Wa(r, t, void 0, e), e.currentTarget = null;
  }
  function Wo(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var i = void 0;
        if (t) for (var u = r.length - 1; 0 <= u; u--) {
          var o = r[u], s = o.instance, p = o.currentTarget;
          if (o = o.listener, s !== i && l.isPropagationStopped()) break e;
          Vo(l, o, p), i = s;
        }
        else for (u = 0; u < r.length; u++) {
          if (o = r[u], s = o.instance, p = o.currentTarget, o = o.listener, s !== i && l.isPropagationStopped()) break e;
          Vo(l, o, p), i = s;
        }
      }
    }
    if (Ir) throw e = ql, Ir = !1, ql = null, e;
  }
  function ie(e, t) {
    var n = t[Ti];
    n === void 0 && (n = t[Ti] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (Qo(t, e, 2, !1), n.add(r));
  }
  function xi(e, t, n) {
    var r = 0;
    t && (r |= 4), Qo(n, e, r, t);
  }
  var el = "_reactListening" + Math.random().toString(36).slice(2);
  function dr(e) {
    if (!e[el]) {
      e[el] = !0, $.forEach(function(n) {
        n !== "selectionchange" && (Kc.has(n) || xi(n, !1, e), xi(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[el] || (t[el] = !0, xi("selectionchange", !1, t));
    }
  }
  function Qo(e, t, n, r) {
    switch (ho(t)) {
      case 1:
        var l = uc;
        break;
      case 4:
        l = oc;
        break;
      default:
        l = ii;
    }
    n = l.bind(null, t, n, e), l = void 0, !Jl || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function _i(e, t, n, r, l) {
    var i = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var u = r.tag;
      if (u === 3 || u === 4) {
        var o = r.stateNode.containerInfo;
        if (o === l || o.nodeType === 8 && o.parentNode === l) break;
        if (u === 4) for (u = r.return; u !== null; ) {
          var s = u.tag;
          if ((s === 3 || s === 4) && (s = u.stateNode.containerInfo, s === l || s.nodeType === 8 && s.parentNode === l)) return;
          u = u.return;
        }
        for (; o !== null; ) {
          if (u = rn(o), u === null) return;
          if (s = u.tag, s === 5 || s === 6) {
            r = i = u;
            continue e;
          }
          o = o.parentNode;
        }
      }
      r = r.return;
    }
    Xu(function() {
      var p = i, g = Gl(n), y = [];
      e: {
        var v = $o.get(e);
        if (v !== void 0) {
          var _ = si, N = e;
          switch (e) {
            case "keypress":
              if (Gr(n) === 0) break e;
            case "keydown":
            case "keyup":
              _ = xc;
              break;
            case "focusin":
              N = "focus", _ = fi;
              break;
            case "focusout":
              N = "blur", _ = fi;
              break;
            case "beforeblur":
            case "afterblur":
              _ = fi;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              _ = go;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              _ = cc;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              _ = Cc;
              break;
            case Io:
            case Uo:
            case Ao:
              _ = pc;
              break;
            case Ho:
              _ = zc;
              break;
            case "scroll":
              _ = sc;
              break;
            case "wheel":
              _ = Tc;
              break;
            case "copy":
            case "cut":
            case "paste":
              _ = mc;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              _ = wo;
          }
          var z = (t & 4) !== 0, he = !z && e === "scroll", f = z ? v !== null ? v + "Capture" : null : v;
          z = [];
          for (var a = p, d; a !== null; ) {
            d = a;
            var w = d.stateNode;
            if (d.tag === 5 && w !== null && (d = w, f !== null && (w = Gn(a, f), w != null && z.push(pr(a, w, d)))), he) break;
            a = a.return;
          }
          0 < z.length && (v = new _(v, N, null, n, g), y.push({ event: v, listeners: z }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (v = e === "mouseover" || e === "pointerover", _ = e === "mouseout" || e === "pointerout", v && n !== Yl && (N = n.relatedTarget || n.fromElement) && (rn(N) || N[Nt])) break e;
          if ((_ || v) && (v = g.window === g ? g : (v = g.ownerDocument) ? v.defaultView || v.parentWindow : window, _ ? (N = n.relatedTarget || n.toElement, _ = p, N = N ? rn(N) : null, N !== null && (he = nn(N), N !== he || N.tag !== 5 && N.tag !== 6) && (N = null)) : (_ = null, N = p), _ !== N)) {
            if (z = go, w = "onMouseLeave", f = "onMouseEnter", a = "mouse", (e === "pointerout" || e === "pointerover") && (z = wo, w = "onPointerLeave", f = "onPointerEnter", a = "pointer"), he = _ == null ? v : Tn(_), d = N == null ? v : Tn(N), v = new z(w, a + "leave", _, n, g), v.target = he, v.relatedTarget = d, w = null, rn(g) === p && (z = new z(f, a + "enter", N, n, g), z.target = d, z.relatedTarget = he, w = z), he = w, _ && N) t: {
              for (z = _, f = N, a = 0, d = z; d; d = zn(d)) a++;
              for (d = 0, w = f; w; w = zn(w)) d++;
              for (; 0 < a - d; ) z = zn(z), a--;
              for (; 0 < d - a; ) f = zn(f), d--;
              for (; a--; ) {
                if (z === f || f !== null && z === f.alternate) break t;
                z = zn(z), f = zn(f);
              }
              z = null;
            }
            else z = null;
            _ !== null && Ko(y, v, _, z, !1), N !== null && he !== null && Ko(y, he, N, z, !0);
          }
        }
        e: {
          if (v = p ? Tn(p) : window, _ = v.nodeName && v.nodeName.toLowerCase(), _ === "select" || _ === "input" && v.type === "file") var P = Fc;
          else if (Co(v)) if (zo) P = Hc;
          else {
            P = Uc;
            var L = Ic;
          }
          else (_ = v.nodeName) && _.toLowerCase() === "input" && (v.type === "checkbox" || v.type === "radio") && (P = Ac);
          if (P && (P = P(e, p))) {
            No(y, P, n, g);
            break e;
          }
          L && L(e, v, p), e === "focusout" && (L = v._wrapperState) && L.controlled && v.type === "number" && Qn(v, "number", v.value);
        }
        switch (L = p ? Tn(p) : window, e) {
          case "focusin":
            (Co(L) || L.contentEditable === "true") && (Cn = L, gi = p, cr = null);
            break;
          case "focusout":
            cr = gi = Cn = null;
            break;
          case "mousedown":
            yi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            yi = !1, Do(y, n, g);
            break;
          case "selectionchange":
            if (Vc) break;
          case "keydown":
          case "keyup":
            Do(y, n, g);
        }
        var j;
        if (pi) e: {
          switch (e) {
            case "compositionstart":
              var M = "onCompositionStart";
              break e;
            case "compositionend":
              M = "onCompositionEnd";
              break e;
            case "compositionupdate":
              M = "onCompositionUpdate";
              break e;
          }
          M = void 0;
        }
        else En ? _o(e, n) && (M = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (M = "onCompositionStart");
        M && (ko && n.locale !== "ko" && (En || M !== "onCompositionStart" ? M === "onCompositionEnd" && En && (j = mo()) : (Ht = g, oi = "value" in Ht ? Ht.value : Ht.textContent, En = !0)), L = tl(p, M), 0 < L.length && (M = new yo(M, e, null, n, g), y.push({ event: M, listeners: L }), j ? M.data = j : (j = Eo(n), j !== null && (M.data = j)))), (j = Lc ? jc(e, n) : Mc(e, n)) && (p = tl(p, "onBeforeInput"), 0 < p.length && (g = new yo("onBeforeInput", "beforeinput", null, n, g), y.push({ event: g, listeners: p }), g.data = j));
      }
      Wo(y, t);
    });
  }
  function pr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function tl(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, i = l.stateNode;
      l.tag === 5 && i !== null && (l = i, i = Gn(e, n), i != null && r.unshift(pr(e, i, l)), i = Gn(e, t), i != null && r.push(pr(e, i, l))), e = e.return;
    }
    return r;
  }
  function zn(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Ko(e, t, n, r, l) {
    for (var i = t._reactName, u = []; n !== null && n !== r; ) {
      var o = n, s = o.alternate, p = o.stateNode;
      if (s !== null && s === r) break;
      o.tag === 5 && p !== null && (o = p, l ? (s = Gn(n, i), s != null && u.unshift(pr(n, s, o))) : l || (s = Gn(n, i), s != null && u.push(pr(n, s, o)))), n = n.return;
    }
    u.length !== 0 && e.push({ event: t, listeners: u });
  }
  var Yc = /\r\n?/g, Gc = /\u0000|\uFFFD/g;
  function Yo(e) {
    return (typeof e == "string" ? e : "" + e).replace(Yc, `
`).replace(Gc, "");
  }
  function nl(e, t, n) {
    if (t = Yo(t), Yo(e) !== t && n) throw Error(h(425));
  }
  function rl() {
  }
  var Ei = null, Ci = null;
  function Ni(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var zi = typeof setTimeout == "function" ? setTimeout : void 0, Xc = typeof clearTimeout == "function" ? clearTimeout : void 0, Go = typeof Promise == "function" ? Promise : void 0, Zc = typeof queueMicrotask == "function" ? queueMicrotask : typeof Go < "u" ? function(e) {
    return Go.resolve(null).then(e).catch(Jc);
  } : zi;
  function Jc(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Pi(e, t) {
    var n = t, r = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (r === 0) {
          e.removeChild(l), rr(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = l;
    } while (n);
    rr(t);
  }
  function Bt(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function Xo(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var Pn = Math.random().toString(36).slice(2), xt = "__reactFiber$" + Pn, hr = "__reactProps$" + Pn, Nt = "__reactContainer$" + Pn, Ti = "__reactEvents$" + Pn, qc = "__reactListeners$" + Pn, bc = "__reactHandles$" + Pn;
  function rn(e) {
    var t = e[xt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Nt] || n[xt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Xo(e); e !== null; ) {
          if (n = e[xt]) return n;
          e = Xo(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function mr(e) {
    return e = e[xt] || e[Nt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Tn(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(h(33));
  }
  function ll(e) {
    return e[hr] || null;
  }
  var Ri = [], Rn = -1;
  function Vt(e) {
    return { current: e };
  }
  function ue(e) {
    0 > Rn || (e.current = Ri[Rn], Ri[Rn] = null, Rn--);
  }
  function le(e, t) {
    Rn++, Ri[Rn] = e.current, e.current = t;
  }
  var Wt = {}, Fe = Vt(Wt), Qe = Vt(!1), ln = Wt;
  function Ln(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Wt;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, i;
    for (i in n) l[i] = t[i];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function Ke(e) {
    return e = e.childContextTypes, e != null;
  }
  function il() {
    ue(Qe), ue(Fe);
  }
  function Zo(e, t, n) {
    if (Fe.current !== Wt) throw Error(h(168));
    le(Fe, t), le(Qe, n);
  }
  function Jo(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(h(108, te(e) || "Unknown", l));
    return x({}, n, r);
  }
  function ul(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Wt, ln = Fe.current, le(Fe, e), le(Qe, Qe.current), !0;
  }
  function qo(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(h(169));
    n ? (e = Jo(e, t, ln), r.__reactInternalMemoizedMergedChildContext = e, ue(Qe), ue(Fe), le(Fe, e)) : ue(Qe), le(Qe, n);
  }
  var zt = null, ol = !1, Li = !1;
  function bo(e) {
    zt === null ? zt = [e] : zt.push(e);
  }
  function ef(e) {
    ol = !0, bo(e);
  }
  function Qt() {
    if (!Li && zt !== null) {
      Li = !0;
      var e = 0, t = b;
      try {
        var n = zt;
        for (b = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        zt = null, ol = !1;
      } catch (l) {
        throw zt !== null && (zt = zt.slice(e + 1)), eo(bl, Qt), l;
      } finally {
        b = t, Li = !1;
      }
    }
    return null;
  }
  var jn = [], Mn = 0, sl = null, al = 0, ut = [], ot = 0, un = null, Pt = 1, Tt = "";
  function on(e, t) {
    jn[Mn++] = al, jn[Mn++] = sl, sl = e, al = t;
  }
  function es(e, t, n) {
    ut[ot++] = Pt, ut[ot++] = Tt, ut[ot++] = un, un = e;
    var r = Pt;
    e = Tt;
    var l = 32 - ht(r) - 1;
    r &= ~(1 << l), n += 1;
    var i = 32 - ht(t) + l;
    if (30 < i) {
      var u = l - l % 5;
      i = (r & (1 << u) - 1).toString(32), r >>= u, l -= u, Pt = 1 << 32 - ht(t) + l | n << l | r, Tt = i + e;
    } else Pt = 1 << i | n << l | r, Tt = e;
  }
  function ji(e) {
    e.return !== null && (on(e, 1), es(e, 1, 0));
  }
  function Mi(e) {
    for (; e === sl; ) sl = jn[--Mn], jn[Mn] = null, al = jn[--Mn], jn[Mn] = null;
    for (; e === un; ) un = ut[--ot], ut[ot] = null, Tt = ut[--ot], ut[ot] = null, Pt = ut[--ot], ut[ot] = null;
  }
  var tt = null, nt = null, oe = !1, vt = null;
  function ts(e, t) {
    var n = ft(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function ns(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, tt = e, nt = Bt(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, tt = e, nt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = un !== null ? { id: Pt, overflow: Tt } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = ft(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, tt = e, nt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Oi(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Di(e) {
    if (oe) {
      var t = nt;
      if (t) {
        var n = t;
        if (!ns(e, t)) {
          if (Oi(e)) throw Error(h(418));
          t = Bt(n.nextSibling);
          var r = tt;
          t && ns(e, t) ? ts(r, n) : (e.flags = e.flags & -4097 | 2, oe = !1, tt = e);
        }
      } else {
        if (Oi(e)) throw Error(h(418));
        e.flags = e.flags & -4097 | 2, oe = !1, tt = e;
      }
    }
  }
  function rs(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    tt = e;
  }
  function cl(e) {
    if (e !== tt) return !1;
    if (!oe) return rs(e), oe = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Ni(e.type, e.memoizedProps)), t && (t = nt)) {
      if (Oi(e)) throw ls(), Error(h(418));
      for (; t; ) ts(e, t), t = Bt(t.nextSibling);
    }
    if (rs(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(h(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                nt = Bt(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        nt = null;
      }
    } else nt = tt ? Bt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ls() {
    for (var e = nt; e; ) e = Bt(e.nextSibling);
  }
  function On() {
    nt = tt = null, oe = !1;
  }
  function Fi(e) {
    vt === null ? vt = [e] : vt.push(e);
  }
  var tf = _e.ReactCurrentBatchConfig;
  function vr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(h(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(h(147, e));
        var l = r, i = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(u) {
          var o = l.refs;
          u === null ? delete o[i] : o[i] = u;
        }, t._stringRef = i, t);
      }
      if (typeof e != "string") throw Error(h(284));
      if (!n._owner) throw Error(h(290, e));
    }
    return e;
  }
  function fl(e, t) {
    throw e = Object.prototype.toString.call(t), Error(h(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function is(e) {
    var t = e._init;
    return t(e._payload);
  }
  function us(e) {
    function t(f, a) {
      if (e) {
        var d = f.deletions;
        d === null ? (f.deletions = [a], f.flags |= 16) : d.push(a);
      }
    }
    function n(f, a) {
      if (!e) return null;
      for (; a !== null; ) t(f, a), a = a.sibling;
      return null;
    }
    function r(f, a) {
      for (f = /* @__PURE__ */ new Map(); a !== null; ) a.key !== null ? f.set(a.key, a) : f.set(a.index, a), a = a.sibling;
      return f;
    }
    function l(f, a) {
      return f = bt(f, a), f.index = 0, f.sibling = null, f;
    }
    function i(f, a, d) {
      return f.index = d, e ? (d = f.alternate, d !== null ? (d = d.index, d < a ? (f.flags |= 2, a) : d) : (f.flags |= 2, a)) : (f.flags |= 1048576, a);
    }
    function u(f) {
      return e && f.alternate === null && (f.flags |= 2), f;
    }
    function o(f, a, d, w) {
      return a === null || a.tag !== 6 ? (a = zu(d, f.mode, w), a.return = f, a) : (a = l(a, d), a.return = f, a);
    }
    function s(f, a, d, w) {
      var P = d.type;
      return P === ge ? g(f, a, d.props.children, w, d.key) : a !== null && (a.elementType === P || typeof P == "object" && P !== null && P.$$typeof === Oe && is(P) === a.type) ? (w = l(a, d.props), w.ref = vr(f, a, d), w.return = f, w) : (w = Dl(d.type, d.key, d.props, null, f.mode, w), w.ref = vr(f, a, d), w.return = f, w);
    }
    function p(f, a, d, w) {
      return a === null || a.tag !== 4 || a.stateNode.containerInfo !== d.containerInfo || a.stateNode.implementation !== d.implementation ? (a = Pu(d, f.mode, w), a.return = f, a) : (a = l(a, d.children || []), a.return = f, a);
    }
    function g(f, a, d, w, P) {
      return a === null || a.tag !== 7 ? (a = mn(d, f.mode, w, P), a.return = f, a) : (a = l(a, d), a.return = f, a);
    }
    function y(f, a, d) {
      if (typeof a == "string" && a !== "" || typeof a == "number") return a = zu("" + a, f.mode, d), a.return = f, a;
      if (typeof a == "object" && a !== null) {
        switch (a.$$typeof) {
          case Ve:
            return d = Dl(a.type, a.key, a.props, null, f.mode, d), d.ref = vr(f, null, a), d.return = f, d;
          case Re:
            return a = Pu(a, f.mode, d), a.return = f, a;
          case Oe:
            var w = a._init;
            return y(f, w(a._payload), d);
        }
        if (tn(a) || R(a)) return a = mn(a, f.mode, d, null), a.return = f, a;
        fl(f, a);
      }
      return null;
    }
    function v(f, a, d, w) {
      var P = a !== null ? a.key : null;
      if (typeof d == "string" && d !== "" || typeof d == "number") return P !== null ? null : o(f, a, "" + d, w);
      if (typeof d == "object" && d !== null) {
        switch (d.$$typeof) {
          case Ve:
            return d.key === P ? s(f, a, d, w) : null;
          case Re:
            return d.key === P ? p(f, a, d, w) : null;
          case Oe:
            return P = d._init, v(
              f,
              a,
              P(d._payload),
              w
            );
        }
        if (tn(d) || R(d)) return P !== null ? null : g(f, a, d, w, null);
        fl(f, d);
      }
      return null;
    }
    function _(f, a, d, w, P) {
      if (typeof w == "string" && w !== "" || typeof w == "number") return f = f.get(d) || null, o(a, f, "" + w, P);
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case Ve:
            return f = f.get(w.key === null ? d : w.key) || null, s(a, f, w, P);
          case Re:
            return f = f.get(w.key === null ? d : w.key) || null, p(a, f, w, P);
          case Oe:
            var L = w._init;
            return _(f, a, d, L(w._payload), P);
        }
        if (tn(w) || R(w)) return f = f.get(d) || null, g(a, f, w, P, null);
        fl(a, w);
      }
      return null;
    }
    function N(f, a, d, w) {
      for (var P = null, L = null, j = a, M = a = 0, Pe = null; j !== null && M < d.length; M++) {
        j.index > M ? (Pe = j, j = null) : Pe = j.sibling;
        var J = v(f, j, d[M], w);
        if (J === null) {
          j === null && (j = Pe);
          break;
        }
        e && j && J.alternate === null && t(f, j), a = i(J, a, M), L === null ? P = J : L.sibling = J, L = J, j = Pe;
      }
      if (M === d.length) return n(f, j), oe && on(f, M), P;
      if (j === null) {
        for (; M < d.length; M++) j = y(f, d[M], w), j !== null && (a = i(j, a, M), L === null ? P = j : L.sibling = j, L = j);
        return oe && on(f, M), P;
      }
      for (j = r(f, j); M < d.length; M++) Pe = _(j, f, M, d[M], w), Pe !== null && (e && Pe.alternate !== null && j.delete(Pe.key === null ? M : Pe.key), a = i(Pe, a, M), L === null ? P = Pe : L.sibling = Pe, L = Pe);
      return e && j.forEach(function(en) {
        return t(f, en);
      }), oe && on(f, M), P;
    }
    function z(f, a, d, w) {
      var P = R(d);
      if (typeof P != "function") throw Error(h(150));
      if (d = P.call(d), d == null) throw Error(h(151));
      for (var L = P = null, j = a, M = a = 0, Pe = null, J = d.next(); j !== null && !J.done; M++, J = d.next()) {
        j.index > M ? (Pe = j, j = null) : Pe = j.sibling;
        var en = v(f, j, J.value, w);
        if (en === null) {
          j === null && (j = Pe);
          break;
        }
        e && j && en.alternate === null && t(f, j), a = i(en, a, M), L === null ? P = en : L.sibling = en, L = en, j = Pe;
      }
      if (J.done) return n(
        f,
        j
      ), oe && on(f, M), P;
      if (j === null) {
        for (; !J.done; M++, J = d.next()) J = y(f, J.value, w), J !== null && (a = i(J, a, M), L === null ? P = J : L.sibling = J, L = J);
        return oe && on(f, M), P;
      }
      for (j = r(f, j); !J.done; M++, J = d.next()) J = _(j, f, M, J.value, w), J !== null && (e && J.alternate !== null && j.delete(J.key === null ? M : J.key), a = i(J, a, M), L === null ? P = J : L.sibling = J, L = J);
      return e && j.forEach(function(Df) {
        return t(f, Df);
      }), oe && on(f, M), P;
    }
    function he(f, a, d, w) {
      if (typeof d == "object" && d !== null && d.type === ge && d.key === null && (d = d.props.children), typeof d == "object" && d !== null) {
        switch (d.$$typeof) {
          case Ve:
            e: {
              for (var P = d.key, L = a; L !== null; ) {
                if (L.key === P) {
                  if (P = d.type, P === ge) {
                    if (L.tag === 7) {
                      n(f, L.sibling), a = l(L, d.props.children), a.return = f, f = a;
                      break e;
                    }
                  } else if (L.elementType === P || typeof P == "object" && P !== null && P.$$typeof === Oe && is(P) === L.type) {
                    n(f, L.sibling), a = l(L, d.props), a.ref = vr(f, L, d), a.return = f, f = a;
                    break e;
                  }
                  n(f, L);
                  break;
                } else t(f, L);
                L = L.sibling;
              }
              d.type === ge ? (a = mn(d.props.children, f.mode, w, d.key), a.return = f, f = a) : (w = Dl(d.type, d.key, d.props, null, f.mode, w), w.ref = vr(f, a, d), w.return = f, f = w);
            }
            return u(f);
          case Re:
            e: {
              for (L = d.key; a !== null; ) {
                if (a.key === L) if (a.tag === 4 && a.stateNode.containerInfo === d.containerInfo && a.stateNode.implementation === d.implementation) {
                  n(f, a.sibling), a = l(a, d.children || []), a.return = f, f = a;
                  break e;
                } else {
                  n(f, a);
                  break;
                }
                else t(f, a);
                a = a.sibling;
              }
              a = Pu(d, f.mode, w), a.return = f, f = a;
            }
            return u(f);
          case Oe:
            return L = d._init, he(f, a, L(d._payload), w);
        }
        if (tn(d)) return N(f, a, d, w);
        if (R(d)) return z(f, a, d, w);
        fl(f, d);
      }
      return typeof d == "string" && d !== "" || typeof d == "number" ? (d = "" + d, a !== null && a.tag === 6 ? (n(f, a.sibling), a = l(a, d), a.return = f, f = a) : (n(f, a), a = zu(d, f.mode, w), a.return = f, f = a), u(f)) : n(f, a);
    }
    return he;
  }
  var Dn = us(!0), os = us(!1), dl = Vt(null), pl = null, Fn = null, Ii = null;
  function Ui() {
    Ii = Fn = pl = null;
  }
  function Ai(e) {
    var t = dl.current;
    ue(dl), e._currentValue = t;
  }
  function Hi(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function In(e, t) {
    pl = e, Ii = Fn = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Ye = !0), e.firstContext = null);
  }
  function st(e) {
    var t = e._currentValue;
    if (Ii !== e) if (e = { context: e, memoizedValue: t, next: null }, Fn === null) {
      if (pl === null) throw Error(h(308));
      Fn = e, pl.dependencies = { lanes: 0, firstContext: e };
    } else Fn = Fn.next = e;
    return t;
  }
  var sn = null;
  function $i(e) {
    sn === null ? sn = [e] : sn.push(e);
  }
  function ss(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, $i(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Rt(e, r);
  }
  function Rt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Kt = !1;
  function Bi(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function as(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Lt(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Yt(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (X & 2) !== 0) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Rt(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, $i(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Rt(e, n);
  }
  function hl(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, ni(e, n);
    }
  }
  function cs(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var l = null, i = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var u = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          i === null ? l = i = u : i = i.next = u, n = n.next;
        } while (n !== null);
        i === null ? l = i = t : i = i.next = t;
      } else l = i = t;
      n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: i, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function ml(e, t, n, r) {
    var l = e.updateQueue;
    Kt = !1;
    var i = l.firstBaseUpdate, u = l.lastBaseUpdate, o = l.shared.pending;
    if (o !== null) {
      l.shared.pending = null;
      var s = o, p = s.next;
      s.next = null, u === null ? i = p : u.next = p, u = s;
      var g = e.alternate;
      g !== null && (g = g.updateQueue, o = g.lastBaseUpdate, o !== u && (o === null ? g.firstBaseUpdate = p : o.next = p, g.lastBaseUpdate = s));
    }
    if (i !== null) {
      var y = l.baseState;
      u = 0, g = p = s = null, o = i;
      do {
        var v = o.lane, _ = o.eventTime;
        if ((r & v) === v) {
          g !== null && (g = g.next = {
            eventTime: _,
            lane: 0,
            tag: o.tag,
            payload: o.payload,
            callback: o.callback,
            next: null
          });
          e: {
            var N = e, z = o;
            switch (v = t, _ = n, z.tag) {
              case 1:
                if (N = z.payload, typeof N == "function") {
                  y = N.call(_, y, v);
                  break e;
                }
                y = N;
                break e;
              case 3:
                N.flags = N.flags & -65537 | 128;
              case 0:
                if (N = z.payload, v = typeof N == "function" ? N.call(_, y, v) : N, v == null) break e;
                y = x({}, y, v);
                break e;
              case 2:
                Kt = !0;
            }
          }
          o.callback !== null && o.lane !== 0 && (e.flags |= 64, v = l.effects, v === null ? l.effects = [o] : v.push(o));
        } else _ = { eventTime: _, lane: v, tag: o.tag, payload: o.payload, callback: o.callback, next: null }, g === null ? (p = g = _, s = y) : g = g.next = _, u |= v;
        if (o = o.next, o === null) {
          if (o = l.shared.pending, o === null) break;
          v = o, o = v.next, v.next = null, l.lastBaseUpdate = v, l.shared.pending = null;
        }
      } while (!0);
      if (g === null && (s = y), l.baseState = s, l.firstBaseUpdate = p, l.lastBaseUpdate = g, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          u |= l.lane, l = l.next;
        while (l !== t);
      } else i === null && (l.shared.lanes = 0);
      fn |= u, e.lanes = u, e.memoizedState = y;
    }
  }
  function fs(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(h(191, l));
        l.call(r);
      }
    }
  }
  var gr = {}, _t = Vt(gr), yr = Vt(gr), wr = Vt(gr);
  function an(e) {
    if (e === gr) throw Error(h(174));
    return e;
  }
  function Vi(e, t) {
    switch (le(wr, t), le(yr, e), le(_t, gr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : A(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = A(t, e);
    }
    ue(_t), le(_t, t);
  }
  function Un() {
    ue(_t), ue(yr), ue(wr);
  }
  function ds(e) {
    an(wr.current);
    var t = an(_t.current), n = A(t, e.type);
    t !== n && (le(yr, e), le(_t, n));
  }
  function Wi(e) {
    yr.current === e && (ue(_t), ue(yr));
  }
  var ae = Vt(0);
  function vl(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Qi = [];
  function Ki() {
    for (var e = 0; e < Qi.length; e++) Qi[e]._workInProgressVersionPrimary = null;
    Qi.length = 0;
  }
  var gl = _e.ReactCurrentDispatcher, Yi = _e.ReactCurrentBatchConfig, cn = 0, ce = null, Se = null, Ne = null, yl = !1, kr = !1, Sr = 0, nf = 0;
  function Ie() {
    throw Error(h(321));
  }
  function Gi(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!mt(e[n], t[n])) return !1;
    return !0;
  }
  function Xi(e, t, n, r, l, i) {
    if (cn = i, ce = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, gl.current = e === null || e.memoizedState === null ? of : sf, e = n(r, l), kr) {
      i = 0;
      do {
        if (kr = !1, Sr = 0, 25 <= i) throw Error(h(301));
        i += 1, Ne = Se = null, t.updateQueue = null, gl.current = af, e = n(r, l);
      } while (kr);
    }
    if (gl.current = Sl, t = Se !== null && Se.next !== null, cn = 0, Ne = Se = ce = null, yl = !1, t) throw Error(h(300));
    return e;
  }
  function Zi() {
    var e = Sr !== 0;
    return Sr = 0, e;
  }
  function Et() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Ne === null ? ce.memoizedState = Ne = e : Ne = Ne.next = e, Ne;
  }
  function at() {
    if (Se === null) {
      var e = ce.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Se.next;
    var t = Ne === null ? ce.memoizedState : Ne.next;
    if (t !== null) Ne = t, Se = e;
    else {
      if (e === null) throw Error(h(310));
      Se = e, e = { memoizedState: Se.memoizedState, baseState: Se.baseState, baseQueue: Se.baseQueue, queue: Se.queue, next: null }, Ne === null ? ce.memoizedState = Ne = e : Ne = Ne.next = e;
    }
    return Ne;
  }
  function xr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Ji(e) {
    var t = at(), n = t.queue;
    if (n === null) throw Error(h(311));
    n.lastRenderedReducer = e;
    var r = Se, l = r.baseQueue, i = n.pending;
    if (i !== null) {
      if (l !== null) {
        var u = l.next;
        l.next = i.next, i.next = u;
      }
      r.baseQueue = l = i, n.pending = null;
    }
    if (l !== null) {
      i = l.next, r = r.baseState;
      var o = u = null, s = null, p = i;
      do {
        var g = p.lane;
        if ((cn & g) === g) s !== null && (s = s.next = { lane: 0, action: p.action, hasEagerState: p.hasEagerState, eagerState: p.eagerState, next: null }), r = p.hasEagerState ? p.eagerState : e(r, p.action);
        else {
          var y = {
            lane: g,
            action: p.action,
            hasEagerState: p.hasEagerState,
            eagerState: p.eagerState,
            next: null
          };
          s === null ? (o = s = y, u = r) : s = s.next = y, ce.lanes |= g, fn |= g;
        }
        p = p.next;
      } while (p !== null && p !== i);
      s === null ? u = r : s.next = o, mt(r, t.memoizedState) || (Ye = !0), t.memoizedState = r, t.baseState = u, t.baseQueue = s, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        i = l.lane, ce.lanes |= i, fn |= i, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function qi(e) {
    var t = at(), n = t.queue;
    if (n === null) throw Error(h(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, l = n.pending, i = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var u = l = l.next;
      do
        i = e(i, u.action), u = u.next;
      while (u !== l);
      mt(i, t.memoizedState) || (Ye = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i;
    }
    return [i, r];
  }
  function ps() {
  }
  function hs(e, t) {
    var n = ce, r = at(), l = t(), i = !mt(r.memoizedState, l);
    if (i && (r.memoizedState = l, Ye = !0), r = r.queue, bi(gs.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || Ne !== null && Ne.memoizedState.tag & 1) {
      if (n.flags |= 2048, _r(9, vs.bind(null, n, r, l, t), void 0, null), ze === null) throw Error(h(349));
      (cn & 30) !== 0 || ms(n, t, l);
    }
    return l;
  }
  function ms(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = ce.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ce.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function vs(e, t, n, r) {
    t.value = n, t.getSnapshot = r, ys(t) && ws(e);
  }
  function gs(e, t, n) {
    return n(function() {
      ys(t) && ws(e);
    });
  }
  function ys(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !mt(e, n);
    } catch {
      return !0;
    }
  }
  function ws(e) {
    var t = Rt(e, 1);
    t !== null && kt(t, e, 1, -1);
  }
  function ks(e) {
    var t = Et();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: xr, lastRenderedState: e }, t.queue = e, e = e.dispatch = uf.bind(null, ce, e), [t.memoizedState, e];
  }
  function _r(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = ce.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ce.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function Ss() {
    return at().memoizedState;
  }
  function wl(e, t, n, r) {
    var l = Et();
    ce.flags |= e, l.memoizedState = _r(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function kl(e, t, n, r) {
    var l = at();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (Se !== null) {
      var u = Se.memoizedState;
      if (i = u.destroy, r !== null && Gi(r, u.deps)) {
        l.memoizedState = _r(t, n, i, r);
        return;
      }
    }
    ce.flags |= e, l.memoizedState = _r(1 | t, n, i, r);
  }
  function xs(e, t) {
    return wl(8390656, 8, e, t);
  }
  function bi(e, t) {
    return kl(2048, 8, e, t);
  }
  function _s(e, t) {
    return kl(4, 2, e, t);
  }
  function Es(e, t) {
    return kl(4, 4, e, t);
  }
  function Cs(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Ns(e, t, n) {
    return n = n != null ? n.concat([e]) : null, kl(4, 4, Cs.bind(null, t, e), n);
  }
  function eu() {
  }
  function zs(e, t) {
    var n = at();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Gi(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function Ps(e, t) {
    var n = at();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Gi(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Ts(e, t, n) {
    return (cn & 21) === 0 ? (e.baseState && (e.baseState = !1, Ye = !0), e.memoizedState = n) : (mt(n, t) || (n = lo(), ce.lanes |= n, fn |= n, e.baseState = !0), t);
  }
  function rf(e, t) {
    var n = b;
    b = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Yi.transition;
    Yi.transition = {};
    try {
      e(!1), t();
    } finally {
      b = n, Yi.transition = r;
    }
  }
  function Rs() {
    return at().memoizedState;
  }
  function lf(e, t, n) {
    var r = Jt(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Ls(e)) js(t, n);
    else if (n = ss(e, t, n, r), n !== null) {
      var l = Be();
      kt(n, e, r, l), Ms(n, t, r);
    }
  }
  function uf(e, t, n) {
    var r = Jt(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Ls(e)) js(t, l);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
        var u = t.lastRenderedState, o = i(u, n);
        if (l.hasEagerState = !0, l.eagerState = o, mt(o, u)) {
          var s = t.interleaved;
          s === null ? (l.next = l, $i(t)) : (l.next = s.next, s.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      n = ss(e, t, l, r), n !== null && (l = Be(), kt(n, e, r, l), Ms(n, t, r));
    }
  }
  function Ls(e) {
    var t = e.alternate;
    return e === ce || t !== null && t === ce;
  }
  function js(e, t) {
    kr = yl = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Ms(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, ni(e, n);
    }
  }
  var Sl = { readContext: st, useCallback: Ie, useContext: Ie, useEffect: Ie, useImperativeHandle: Ie, useInsertionEffect: Ie, useLayoutEffect: Ie, useMemo: Ie, useReducer: Ie, useRef: Ie, useState: Ie, useDebugValue: Ie, useDeferredValue: Ie, useTransition: Ie, useMutableSource: Ie, useSyncExternalStore: Ie, useId: Ie, unstable_isNewReconciler: !1 }, of = { readContext: st, useCallback: function(e, t) {
    return Et().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: st, useEffect: xs, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, wl(
      4194308,
      4,
      Cs.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return wl(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return wl(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Et();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = Et();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = lf.bind(null, ce, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Et();
    return e = { current: e }, t.memoizedState = e;
  }, useState: ks, useDebugValue: eu, useDeferredValue: function(e) {
    return Et().memoizedState = e;
  }, useTransition: function() {
    var e = ks(!1), t = e[0];
    return e = rf.bind(null, e[1]), Et().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = ce, l = Et();
    if (oe) {
      if (n === void 0) throw Error(h(407));
      n = n();
    } else {
      if (n = t(), ze === null) throw Error(h(349));
      (cn & 30) !== 0 || ms(r, t, n);
    }
    l.memoizedState = n;
    var i = { value: n, getSnapshot: t };
    return l.queue = i, xs(gs.bind(
      null,
      r,
      i,
      e
    ), [e]), r.flags |= 2048, _r(9, vs.bind(null, r, i, n, t), void 0, null), n;
  }, useId: function() {
    var e = Et(), t = ze.identifierPrefix;
    if (oe) {
      var n = Tt, r = Pt;
      n = (r & ~(1 << 32 - ht(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Sr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = nf++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, sf = {
    readContext: st,
    useCallback: zs,
    useContext: st,
    useEffect: bi,
    useImperativeHandle: Ns,
    useInsertionEffect: _s,
    useLayoutEffect: Es,
    useMemo: Ps,
    useReducer: Ji,
    useRef: Ss,
    useState: function() {
      return Ji(xr);
    },
    useDebugValue: eu,
    useDeferredValue: function(e) {
      var t = at();
      return Ts(t, Se.memoizedState, e);
    },
    useTransition: function() {
      var e = Ji(xr)[0], t = at().memoizedState;
      return [e, t];
    },
    useMutableSource: ps,
    useSyncExternalStore: hs,
    useId: Rs,
    unstable_isNewReconciler: !1
  }, af = { readContext: st, useCallback: zs, useContext: st, useEffect: bi, useImperativeHandle: Ns, useInsertionEffect: _s, useLayoutEffect: Es, useMemo: Ps, useReducer: qi, useRef: Ss, useState: function() {
    return qi(xr);
  }, useDebugValue: eu, useDeferredValue: function(e) {
    var t = at();
    return Se === null ? t.memoizedState = e : Ts(t, Se.memoizedState, e);
  }, useTransition: function() {
    var e = qi(xr)[0], t = at().memoizedState;
    return [e, t];
  }, useMutableSource: ps, useSyncExternalStore: hs, useId: Rs, unstable_isNewReconciler: !1 };
  function gt(e, t) {
    if (e && e.defaultProps) {
      t = x({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function tu(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : x({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var xl = { isMounted: function(e) {
    return (e = e._reactInternals) ? nn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = Be(), l = Jt(e), i = Lt(r, l);
    i.payload = t, n != null && (i.callback = n), t = Yt(e, i, l), t !== null && (kt(t, e, l, r), hl(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = Be(), l = Jt(e), i = Lt(r, l);
    i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Yt(e, i, l), t !== null && (kt(t, e, l, r), hl(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Be(), r = Jt(e), l = Lt(n, r);
    l.tag = 2, t != null && (l.callback = t), t = Yt(e, l, r), t !== null && (kt(t, e, r, n), hl(t, e, r));
  } };
  function Os(e, t, n, r, l, i, u) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, u) : t.prototype && t.prototype.isPureReactComponent ? !ar(n, r) || !ar(l, i) : !0;
  }
  function Ds(e, t, n) {
    var r = !1, l = Wt, i = t.contextType;
    return typeof i == "object" && i !== null ? i = st(i) : (l = Ke(t) ? ln : Fe.current, r = t.contextTypes, i = (r = r != null) ? Ln(e, l) : Wt), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = xl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = i), t;
  }
  function Fs(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && xl.enqueueReplaceState(t, t.state, null);
  }
  function nu(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Bi(e);
    var i = t.contextType;
    typeof i == "object" && i !== null ? l.context = st(i) : (i = Ke(t) ? ln : Fe.current, l.context = Ln(e, i)), l.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (tu(e, t, i, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && xl.enqueueReplaceState(l, l.state, null), ml(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function An(e, t) {
    try {
      var n = "", r = t;
      do
        n += V(r), r = r.return;
      while (r);
      var l = n;
    } catch (i) {
      l = `
Error generating stack: ` + i.message + `
` + i.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function ru(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function lu(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var cf = typeof WeakMap == "function" ? WeakMap : Map;
  function Is(e, t, n) {
    n = Lt(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      Tl || (Tl = !0, wu = r), lu(e, t);
    }, n;
  }
  function Us(e, t, n) {
    n = Lt(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      n.payload = function() {
        return r(l);
      }, n.callback = function() {
        lu(e, t);
      };
    }
    var i = e.stateNode;
    return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
      lu(e, t), typeof r != "function" && (Xt === null ? Xt = /* @__PURE__ */ new Set([this]) : Xt.add(this));
      var u = t.stack;
      this.componentDidCatch(t.value, { componentStack: u !== null ? u : "" });
    }), n;
  }
  function As(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new cf();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = Ef.bind(null, e, t, n), t.then(e, e));
  }
  function Hs(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function $s(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Lt(-1, 1), t.tag = 2, Yt(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var ff = _e.ReactCurrentOwner, Ye = !1;
  function $e(e, t, n, r) {
    t.child = e === null ? os(t, null, n, r) : Dn(t, e.child, n, r);
  }
  function Bs(e, t, n, r, l) {
    n = n.render;
    var i = t.ref;
    return In(t, l), r = Xi(e, t, n, r, i, l), n = Zi(), e !== null && !Ye ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, jt(e, t, l)) : (oe && n && ji(t), t.flags |= 1, $e(e, t, r, l), t.child);
  }
  function Vs(e, t, n, r, l) {
    if (e === null) {
      var i = n.type;
      return typeof i == "function" && !Nu(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, Ws(e, t, i, r, l)) : (e = Dl(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, (e.lanes & l) === 0) {
      var u = i.memoizedProps;
      if (n = n.compare, n = n !== null ? n : ar, n(u, r) && e.ref === t.ref) return jt(e, t, l);
    }
    return t.flags |= 1, e = bt(i, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Ws(e, t, n, r, l) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (ar(i, r) && e.ref === t.ref) if (Ye = !1, t.pendingProps = r = i, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (Ye = !0);
      else return t.lanes = e.lanes, jt(e, t, l);
    }
    return iu(e, t, n, r, l);
  }
  function Qs(e, t, n) {
    var r = t.pendingProps, l = r.children, i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, le($n, rt), rt |= n;
    else {
      if ((n & 1073741824) === 0) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, le($n, rt), rt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = i !== null ? i.baseLanes : n, le($n, rt), rt |= r;
    }
    else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, le($n, rt), rt |= r;
    return $e(e, t, l, n), t.child;
  }
  function Ks(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function iu(e, t, n, r, l) {
    var i = Ke(n) ? ln : Fe.current;
    return i = Ln(t, i), In(t, l), n = Xi(e, t, n, r, i, l), r = Zi(), e !== null && !Ye ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, jt(e, t, l)) : (oe && r && ji(t), t.flags |= 1, $e(e, t, n, l), t.child);
  }
  function Ys(e, t, n, r, l) {
    if (Ke(n)) {
      var i = !0;
      ul(t);
    } else i = !1;
    if (In(t, l), t.stateNode === null) El(e, t), Ds(t, n, r), nu(t, n, r, l), r = !0;
    else if (e === null) {
      var u = t.stateNode, o = t.memoizedProps;
      u.props = o;
      var s = u.context, p = n.contextType;
      typeof p == "object" && p !== null ? p = st(p) : (p = Ke(n) ? ln : Fe.current, p = Ln(t, p));
      var g = n.getDerivedStateFromProps, y = typeof g == "function" || typeof u.getSnapshotBeforeUpdate == "function";
      y || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (o !== r || s !== p) && Fs(t, u, r, p), Kt = !1;
      var v = t.memoizedState;
      u.state = v, ml(t, r, u, l), s = t.memoizedState, o !== r || v !== s || Qe.current || Kt ? (typeof g == "function" && (tu(t, n, g, r), s = t.memoizedState), (o = Kt || Os(t, n, o, r, v, s, p)) ? (y || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = s), u.props = r, u.state = s, u.context = p, r = o) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      u = t.stateNode, as(e, t), o = t.memoizedProps, p = t.type === t.elementType ? o : gt(t.type, o), u.props = p, y = t.pendingProps, v = u.context, s = n.contextType, typeof s == "object" && s !== null ? s = st(s) : (s = Ke(n) ? ln : Fe.current, s = Ln(t, s));
      var _ = n.getDerivedStateFromProps;
      (g = typeof _ == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (o !== y || v !== s) && Fs(t, u, r, s), Kt = !1, v = t.memoizedState, u.state = v, ml(t, r, u, l);
      var N = t.memoizedState;
      o !== y || v !== N || Qe.current || Kt ? (typeof _ == "function" && (tu(t, n, _, r), N = t.memoizedState), (p = Kt || Os(t, n, p, r, v, N, s) || !1) ? (g || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(r, N, s), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(r, N, s)), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || o === e.memoizedProps && v === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && v === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = N), u.props = r, u.state = N, u.context = s, r = p) : (typeof u.componentDidUpdate != "function" || o === e.memoizedProps && v === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && v === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return uu(e, t, n, r, i, l);
  }
  function uu(e, t, n, r, l, i) {
    Ks(e, t);
    var u = (t.flags & 128) !== 0;
    if (!r && !u) return l && qo(t, n, !1), jt(e, t, i);
    r = t.stateNode, ff.current = t;
    var o = u && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && u ? (t.child = Dn(t, e.child, null, i), t.child = Dn(t, null, o, i)) : $e(e, t, o, i), t.memoizedState = r.state, l && qo(t, n, !0), t.child;
  }
  function Gs(e) {
    var t = e.stateNode;
    t.pendingContext ? Zo(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Zo(e, t.context, !1), Vi(e, t.containerInfo);
  }
  function Xs(e, t, n, r, l) {
    return On(), Fi(l), t.flags |= 256, $e(e, t, n, r), t.child;
  }
  var ou = { dehydrated: null, treeContext: null, retryLane: 0 };
  function su(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Zs(e, t, n) {
    var r = t.pendingProps, l = ae.current, i = !1, u = (t.flags & 128) !== 0, o;
    if ((o = u) || (o = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), o ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), le(ae, l & 1), e === null)
      return Di(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (u = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, u = { mode: "hidden", children: u }, (r & 1) === 0 && i !== null ? (i.childLanes = 0, i.pendingProps = u) : i = Fl(u, r, 0, null), e = mn(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = su(n), t.memoizedState = ou, e) : au(t, u));
    if (l = e.memoizedState, l !== null && (o = l.dehydrated, o !== null)) return df(e, t, u, r, o, l, n);
    if (i) {
      i = r.fallback, u = t.mode, l = e.child, o = l.sibling;
      var s = { mode: "hidden", children: r.children };
      return (u & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = s, t.deletions = null) : (r = bt(l, s), r.subtreeFlags = l.subtreeFlags & 14680064), o !== null ? i = bt(o, i) : (i = mn(i, u, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, u = e.child.memoizedState, u = u === null ? su(n) : { baseLanes: u.baseLanes | n, cachePool: null, transitions: u.transitions }, i.memoizedState = u, i.childLanes = e.childLanes & ~n, t.memoizedState = ou, r;
    }
    return i = e.child, e = i.sibling, r = bt(i, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function au(e, t) {
    return t = Fl({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function _l(e, t, n, r) {
    return r !== null && Fi(r), Dn(t, e.child, null, n), e = au(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function df(e, t, n, r, l, i, u) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = ru(Error(h(422))), _l(e, t, u, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, l = t.mode, r = Fl({ mode: "visible", children: r.children }, l, 0, null), i = mn(i, l, u, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, (t.mode & 1) !== 0 && Dn(t, e.child, null, u), t.child.memoizedState = su(u), t.memoizedState = ou, i);
    if ((t.mode & 1) === 0) return _l(e, t, u, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var o = r.dgst;
      return r = o, i = Error(h(419)), r = ru(i, r, void 0), _l(e, t, u, r);
    }
    if (o = (u & e.childLanes) !== 0, Ye || o) {
      if (r = ze, r !== null) {
        switch (u & -u) {
          case 4:
            l = 2;
            break;
          case 16:
            l = 8;
            break;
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
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            l = 32;
            break;
          case 536870912:
            l = 268435456;
            break;
          default:
            l = 0;
        }
        l = (l & (r.suspendedLanes | u)) !== 0 ? 0 : l, l !== 0 && l !== i.retryLane && (i.retryLane = l, Rt(e, l), kt(r, e, l, -1));
      }
      return Cu(), r = ru(Error(h(421))), _l(e, t, u, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Cf.bind(null, e), l._reactRetry = t, null) : (e = i.treeContext, nt = Bt(l.nextSibling), tt = t, oe = !0, vt = null, e !== null && (ut[ot++] = Pt, ut[ot++] = Tt, ut[ot++] = un, Pt = e.id, Tt = e.overflow, un = t), t = au(t, r.children), t.flags |= 4096, t);
  }
  function Js(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Hi(e.return, t, n);
  }
  function cu(e, t, n, r, l) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = l);
  }
  function qs(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, i = r.tail;
    if ($e(e, t, r.children, n), r = ae.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Js(e, n, t);
        else if (e.tag === 19) Js(e, n, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      r &= 1;
    }
    if (le(ae, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && vl(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), cu(t, !1, l, n, i);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && vl(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        cu(t, !0, n, null, i);
        break;
      case "together":
        cu(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function El(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function jt(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), fn |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(h(153));
    if (t.child !== null) {
      for (e = t.child, n = bt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = bt(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function pf(e, t, n) {
    switch (t.tag) {
      case 3:
        Gs(t), On();
        break;
      case 5:
        ds(t);
        break;
      case 1:
        Ke(t.type) && ul(t);
        break;
      case 4:
        Vi(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        le(dl, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (le(ae, ae.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Zs(e, t, n) : (le(ae, ae.current & 1), e = jt(e, t, n), e !== null ? e.sibling : null);
        le(ae, ae.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return qs(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), le(ae, ae.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Qs(e, t, n);
    }
    return jt(e, t, n);
  }
  var bs, fu, ea, ta;
  bs = function(e, t) {
    for (var n = t.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
  }, fu = function() {
  }, ea = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, an(_t.current);
      var i = null;
      switch (n) {
        case "input":
          l = yn(e, l), r = yn(e, r), i = [];
          break;
        case "select":
          l = x({}, l, { value: void 0 }), r = x({}, r, { value: void 0 }), i = [];
          break;
        case "textarea":
          l = Kn(e, l), r = Kn(e, r), i = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = rl);
      }
      Ql(n, r);
      var u;
      n = null;
      for (p in l) if (!r.hasOwnProperty(p) && l.hasOwnProperty(p) && l[p] != null) if (p === "style") {
        var o = l[p];
        for (u in o) o.hasOwnProperty(u) && (n || (n = {}), n[u] = "");
      } else p !== "dangerouslySetInnerHTML" && p !== "children" && p !== "suppressContentEditableWarning" && p !== "suppressHydrationWarning" && p !== "autoFocus" && (se.hasOwnProperty(p) ? i || (i = []) : (i = i || []).push(p, null));
      for (p in r) {
        var s = r[p];
        if (o = l?.[p], r.hasOwnProperty(p) && s !== o && (s != null || o != null)) if (p === "style") if (o) {
          for (u in o) !o.hasOwnProperty(u) || s && s.hasOwnProperty(u) || (n || (n = {}), n[u] = "");
          for (u in s) s.hasOwnProperty(u) && o[u] !== s[u] && (n || (n = {}), n[u] = s[u]);
        } else n || (i || (i = []), i.push(
          p,
          n
        )), n = s;
        else p === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, o = o ? o.__html : void 0, s != null && o !== s && (i = i || []).push(p, s)) : p === "children" ? typeof s != "string" && typeof s != "number" || (i = i || []).push(p, "" + s) : p !== "suppressContentEditableWarning" && p !== "suppressHydrationWarning" && (se.hasOwnProperty(p) ? (s != null && p === "onScroll" && ie("scroll", e), i || o === s || (i = [])) : (i = i || []).push(p, s));
      }
      n && (i = i || []).push("style", n);
      var p = i;
      (t.updateQueue = p) && (t.flags |= 4);
    }
  }, ta = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function Er(e, t) {
    if (!oe) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
        r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
    }
  }
  function Ue(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function hf(e, t, n) {
    var r = t.pendingProps;
    switch (Mi(t), t.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ue(t), null;
      case 1:
        return Ke(t.type) && il(), Ue(t), null;
      case 3:
        return r = t.stateNode, Un(), ue(Qe), ue(Fe), Ki(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (cl(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, vt !== null && (xu(vt), vt = null))), fu(e, t), Ue(t), null;
      case 5:
        Wi(t);
        var l = an(wr.current);
        if (n = t.type, e !== null && t.stateNode != null) ea(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(h(166));
            return Ue(t), null;
          }
          if (e = an(_t.current), cl(t)) {
            r = t.stateNode, n = t.type;
            var i = t.memoizedProps;
            switch (r[xt] = t, r[hr] = i, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                ie("cancel", r), ie("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                ie("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < fr.length; l++) ie(fr[l], r);
                break;
              case "source":
                ie("error", r);
                break;
              case "img":
              case "image":
              case "link":
                ie(
                  "error",
                  r
                ), ie("load", r);
                break;
              case "details":
                ie("toggle", r);
                break;
              case "input":
                Lr(r, i), ie("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!i.multiple }, ie("invalid", r);
                break;
              case "textarea":
                wn(r, i), ie("invalid", r);
            }
            Ql(n, i), l = null;
            for (var u in i) if (i.hasOwnProperty(u)) {
              var o = i[u];
              u === "children" ? typeof o == "string" ? r.textContent !== o && (i.suppressHydrationWarning !== !0 && nl(r.textContent, o, e), l = ["children", o]) : typeof o == "number" && r.textContent !== "" + o && (i.suppressHydrationWarning !== !0 && nl(
                r.textContent,
                o,
                e
              ), l = ["children", "" + o]) : se.hasOwnProperty(u) && o != null && u === "onScroll" && ie("scroll", r);
            }
            switch (n) {
              case "input":
                vn(r), Mr(r, i, !0);
                break;
              case "textarea":
                vn(r), Dr(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof i.onClick == "function" && (r.onclick = rl);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            u = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = O(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = u.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = u.createElement(n, { is: r.is }) : (e = u.createElement(n), n === "select" && (u = e, r.multiple ? u.multiple = !0 : r.size && (u.size = r.size))) : e = u.createElementNS(e, n), e[xt] = t, e[hr] = r, bs(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (u = Kl(n, r), n) {
                case "dialog":
                  ie("cancel", e), ie("close", e), l = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  ie("load", e), l = r;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < fr.length; l++) ie(fr[l], e);
                  l = r;
                  break;
                case "source":
                  ie("error", e), l = r;
                  break;
                case "img":
                case "image":
                case "link":
                  ie(
                    "error",
                    e
                  ), ie("load", e), l = r;
                  break;
                case "details":
                  ie("toggle", e), l = r;
                  break;
                case "input":
                  Lr(e, r), l = yn(e, r), ie("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = x({}, r, { value: void 0 }), ie("invalid", e);
                  break;
                case "textarea":
                  wn(e, r), l = Kn(e, r), ie("invalid", e);
                  break;
                default:
                  l = r;
              }
              Ql(n, l), o = l;
              for (i in o) if (o.hasOwnProperty(i)) {
                var s = o[i];
                i === "style" ? Vu(e, s) : i === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && We(e, s)) : i === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && pt(e, s) : typeof s == "number" && pt(e, "" + s) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (se.hasOwnProperty(i) ? s != null && i === "onScroll" && ie("scroll", e) : s != null && q(e, i, s, u));
              }
              switch (n) {
                case "input":
                  vn(e), Mr(e, r, !1);
                  break;
                case "textarea":
                  vn(e), Dr(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + G(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, i = r.value, i != null ? Dt(e, !!r.multiple, i, !1) : r.defaultValue != null && Dt(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = rl);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = !0;
                  break e;
                default:
                  r = !1;
              }
            }
            r && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return Ue(t), null;
      case 6:
        if (e && t.stateNode != null) ta(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(h(166));
          if (n = an(wr.current), an(_t.current), cl(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[xt] = t, (i = r.nodeValue !== n) && (e = tt, e !== null)) switch (e.tag) {
              case 3:
                nl(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && nl(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            i && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[xt] = t, t.stateNode = r;
        }
        return Ue(t), null;
      case 13:
        if (ue(ae), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (oe && nt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) ls(), On(), t.flags |= 98560, i = !1;
          else if (i = cl(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(h(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(h(317));
              i[xt] = t;
            } else On(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ue(t), i = !1;
          } else vt !== null && (xu(vt), vt = null), i = !0;
          if (!i) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ae.current & 1) !== 0 ? xe === 0 && (xe = 3) : Cu())), t.updateQueue !== null && (t.flags |= 4), Ue(t), null);
      case 4:
        return Un(), fu(e, t), e === null && dr(t.stateNode.containerInfo), Ue(t), null;
      case 10:
        return Ai(t.type._context), Ue(t), null;
      case 17:
        return Ke(t.type) && il(), Ue(t), null;
      case 19:
        if (ue(ae), i = t.memoizedState, i === null) return Ue(t), null;
        if (r = (t.flags & 128) !== 0, u = i.rendering, u === null) if (r) Er(i, !1);
        else {
          if (xe !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (u = vl(e), u !== null) {
              for (t.flags |= 128, Er(i, !1), r = u.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) i = n, e = r, i.flags &= 14680066, u = i.alternate, u === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = u.childLanes, i.lanes = u.lanes, i.child = u.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = u.memoizedProps, i.memoizedState = u.memoizedState, i.updateQueue = u.updateQueue, i.type = u.type, e = u.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return le(ae, ae.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          i.tail !== null && pe() > Bn && (t.flags |= 128, r = !0, Er(i, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = vl(u), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Er(i, !0), i.tail === null && i.tailMode === "hidden" && !u.alternate && !oe) return Ue(t), null;
          } else 2 * pe() - i.renderingStartTime > Bn && n !== 1073741824 && (t.flags |= 128, r = !0, Er(i, !1), t.lanes = 4194304);
          i.isBackwards ? (u.sibling = t.child, t.child = u) : (n = i.last, n !== null ? n.sibling = u : t.child = u, i.last = u);
        }
        return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = pe(), t.sibling = null, n = ae.current, le(ae, r ? n & 1 | 2 : n & 1), t) : (Ue(t), null);
      case 22:
      case 23:
        return Eu(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (rt & 1073741824) !== 0 && (Ue(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ue(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(h(156, t.tag));
  }
  function mf(e, t) {
    switch (Mi(t), t.tag) {
      case 1:
        return Ke(t.type) && il(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Un(), ue(Qe), ue(Fe), Ki(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Wi(t), null;
      case 13:
        if (ue(ae), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(h(340));
          On();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ue(ae), null;
      case 4:
        return Un(), null;
      case 10:
        return Ai(t.type._context), null;
      case 22:
      case 23:
        return Eu(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Cl = !1, Ae = !1, vf = typeof WeakSet == "function" ? WeakSet : Set, C = null;
  function Hn(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      de(e, t, r);
    }
    else n.current = null;
  }
  function du(e, t, n) {
    try {
      n();
    } catch (r) {
      de(e, t, r);
    }
  }
  var na = !1;
  function gf(e, t) {
    if (Ei = Qr, e = Oo(), vi(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var l = r.anchorOffset, i = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, i.nodeType;
          } catch {
            n = null;
            break e;
          }
          var u = 0, o = -1, s = -1, p = 0, g = 0, y = e, v = null;
          t: for (; ; ) {
            for (var _; y !== n || l !== 0 && y.nodeType !== 3 || (o = u + l), y !== i || r !== 0 && y.nodeType !== 3 || (s = u + r), y.nodeType === 3 && (u += y.nodeValue.length), (_ = y.firstChild) !== null; )
              v = y, y = _;
            for (; ; ) {
              if (y === e) break t;
              if (v === n && ++p === l && (o = u), v === i && ++g === r && (s = u), (_ = y.nextSibling) !== null) break;
              y = v, v = y.parentNode;
            }
            y = _;
          }
          n = o === -1 || s === -1 ? null : { start: o, end: s };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Ci = { focusedElem: e, selectionRange: n }, Qr = !1, C = t; C !== null; ) if (t = C, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, C = e;
    else for (; C !== null; ) {
      t = C;
      try {
        var N = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (N !== null) {
              var z = N.memoizedProps, he = N.memoizedState, f = t.stateNode, a = f.getSnapshotBeforeUpdate(t.elementType === t.type ? z : gt(t.type, z), he);
              f.__reactInternalSnapshotBeforeUpdate = a;
            }
            break;
          case 3:
            var d = t.stateNode.containerInfo;
            d.nodeType === 1 ? d.textContent = "" : d.nodeType === 9 && d.documentElement && d.removeChild(d.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(h(163));
        }
      } catch (w) {
        de(t, t.return, w);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, C = e;
        break;
      }
      C = t.return;
    }
    return N = na, na = !1, N;
  }
  function Cr(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & e) === e) {
          var i = l.destroy;
          l.destroy = void 0, i !== void 0 && du(t, n, i);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function Nl(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var n = t = t.next;
      do {
        if ((n.tag & e) === e) {
          var r = n.create;
          n.destroy = r();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function pu(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      switch (e.tag) {
        case 5:
          e = n;
          break;
        default:
          e = n;
      }
      typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function ra(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, ra(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[xt], delete t[hr], delete t[Ti], delete t[qc], delete t[bc])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function la(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function ia(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || la(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function hu(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = rl));
    else if (r !== 4 && (e = e.child, e !== null)) for (hu(e, t, n), e = e.sibling; e !== null; ) hu(e, t, n), e = e.sibling;
  }
  function mu(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (mu(e, t, n), e = e.sibling; e !== null; ) mu(e, t, n), e = e.sibling;
  }
  var Le = null, yt = !1;
  function Gt(e, t, n) {
    for (n = n.child; n !== null; ) ua(e, t, n), n = n.sibling;
  }
  function ua(e, t, n) {
    if (St && typeof St.onCommitFiberUnmount == "function") try {
      St.onCommitFiberUnmount(Ar, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Ae || Hn(n, t);
      case 6:
        var r = Le, l = yt;
        Le = null, Gt(e, t, n), Le = r, yt = l, Le !== null && (yt ? (e = Le, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Le.removeChild(n.stateNode));
        break;
      case 18:
        Le !== null && (yt ? (e = Le, n = n.stateNode, e.nodeType === 8 ? Pi(e.parentNode, n) : e.nodeType === 1 && Pi(e, n), rr(e)) : Pi(Le, n.stateNode));
        break;
      case 4:
        r = Le, l = yt, Le = n.stateNode.containerInfo, yt = !0, Gt(e, t, n), Le = r, yt = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Ae && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var i = l, u = i.destroy;
            i = i.tag, u !== void 0 && ((i & 2) !== 0 || (i & 4) !== 0) && du(n, t, u), l = l.next;
          } while (l !== r);
        }
        Gt(e, t, n);
        break;
      case 1:
        if (!Ae && (Hn(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (o) {
          de(n, t, o);
        }
        Gt(e, t, n);
        break;
      case 21:
        Gt(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (Ae = (r = Ae) || n.memoizedState !== null, Gt(e, t, n), Ae = r) : Gt(e, t, n);
        break;
      default:
        Gt(e, t, n);
    }
  }
  function oa(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new vf()), t.forEach(function(r) {
        var l = Nf.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
    }
  }
  function wt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var i = e, u = t, o = u;
        e: for (; o !== null; ) {
          switch (o.tag) {
            case 5:
              Le = o.stateNode, yt = !1;
              break e;
            case 3:
              Le = o.stateNode.containerInfo, yt = !0;
              break e;
            case 4:
              Le = o.stateNode.containerInfo, yt = !0;
              break e;
          }
          o = o.return;
        }
        if (Le === null) throw Error(h(160));
        ua(i, u, l), Le = null, yt = !1;
        var s = l.alternate;
        s !== null && (s.return = null), l.return = null;
      } catch (p) {
        de(l, t, p);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) sa(t, e), t = t.sibling;
  }
  function sa(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (wt(t, e), Ct(e), r & 4) {
          try {
            Cr(3, e, e.return), Nl(3, e);
          } catch (z) {
            de(e, e.return, z);
          }
          try {
            Cr(5, e, e.return);
          } catch (z) {
            de(e, e.return, z);
          }
        }
        break;
      case 1:
        wt(t, e), Ct(e), r & 512 && n !== null && Hn(n, n.return);
        break;
      case 5:
        if (wt(t, e), Ct(e), r & 512 && n !== null && Hn(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            pt(l, "");
          } catch (z) {
            de(e, e.return, z);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var i = e.memoizedProps, u = n !== null ? n.memoizedProps : i, o = e.type, s = e.updateQueue;
          if (e.updateQueue = null, s !== null) try {
            o === "input" && i.type === "radio" && i.name != null && jr(l, i), Kl(o, u);
            var p = Kl(o, i);
            for (u = 0; u < s.length; u += 2) {
              var g = s[u], y = s[u + 1];
              g === "style" ? Vu(l, y) : g === "dangerouslySetInnerHTML" ? We(l, y) : g === "children" ? pt(l, y) : q(l, g, y, p);
            }
            switch (o) {
              case "input":
                Wn(l, i);
                break;
              case "textarea":
                Or(l, i);
                break;
              case "select":
                var v = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!i.multiple;
                var _ = i.value;
                _ != null ? Dt(l, !!i.multiple, _, !1) : v !== !!i.multiple && (i.defaultValue != null ? Dt(
                  l,
                  !!i.multiple,
                  i.defaultValue,
                  !0
                ) : Dt(l, !!i.multiple, i.multiple ? [] : "", !1));
            }
            l[hr] = i;
          } catch (z) {
            de(e, e.return, z);
          }
        }
        break;
      case 6:
        if (wt(t, e), Ct(e), r & 4) {
          if (e.stateNode === null) throw Error(h(162));
          l = e.stateNode, i = e.memoizedProps;
          try {
            l.nodeValue = i;
          } catch (z) {
            de(e, e.return, z);
          }
        }
        break;
      case 3:
        if (wt(t, e), Ct(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          rr(t.containerInfo);
        } catch (z) {
          de(e, e.return, z);
        }
        break;
      case 4:
        wt(t, e), Ct(e);
        break;
      case 13:
        wt(t, e), Ct(e), l = e.child, l.flags & 8192 && (i = l.memoizedState !== null, l.stateNode.isHidden = i, !i || l.alternate !== null && l.alternate.memoizedState !== null || (yu = pe())), r & 4 && oa(e);
        break;
      case 22:
        if (g = n !== null && n.memoizedState !== null, e.mode & 1 ? (Ae = (p = Ae) || g, wt(t, e), Ae = p) : wt(t, e), Ct(e), r & 8192) {
          if (p = e.memoizedState !== null, (e.stateNode.isHidden = p) && !g && (e.mode & 1) !== 0) for (C = e, g = e.child; g !== null; ) {
            for (y = C = g; C !== null; ) {
              switch (v = C, _ = v.child, v.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Cr(4, v, v.return);
                  break;
                case 1:
                  Hn(v, v.return);
                  var N = v.stateNode;
                  if (typeof N.componentWillUnmount == "function") {
                    r = v, n = v.return;
                    try {
                      t = r, N.props = t.memoizedProps, N.state = t.memoizedState, N.componentWillUnmount();
                    } catch (z) {
                      de(r, n, z);
                    }
                  }
                  break;
                case 5:
                  Hn(v, v.return);
                  break;
                case 22:
                  if (v.memoizedState !== null) {
                    fa(y);
                    continue;
                  }
              }
              _ !== null ? (_.return = v, C = _) : fa(y);
            }
            g = g.sibling;
          }
          e: for (g = null, y = e; ; ) {
            if (y.tag === 5) {
              if (g === null) {
                g = y;
                try {
                  l = y.stateNode, p ? (i = l.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (o = y.stateNode, s = y.memoizedProps.style, u = s != null && s.hasOwnProperty("display") ? s.display : null, o.style.display = Bu("display", u));
                } catch (z) {
                  de(e, e.return, z);
                }
              }
            } else if (y.tag === 6) {
              if (g === null) try {
                y.stateNode.nodeValue = p ? "" : y.memoizedProps;
              } catch (z) {
                de(e, e.return, z);
              }
            } else if ((y.tag !== 22 && y.tag !== 23 || y.memoizedState === null || y === e) && y.child !== null) {
              y.child.return = y, y = y.child;
              continue;
            }
            if (y === e) break e;
            for (; y.sibling === null; ) {
              if (y.return === null || y.return === e) break e;
              g === y && (g = null), y = y.return;
            }
            g === y && (g = null), y.sibling.return = y.return, y = y.sibling;
          }
        }
        break;
      case 19:
        wt(t, e), Ct(e), r & 4 && oa(e);
        break;
      case 21:
        break;
      default:
        wt(
          t,
          e
        ), Ct(e);
    }
  }
  function Ct(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (la(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(h(160));
        }
        switch (r.tag) {
          case 5:
            var l = r.stateNode;
            r.flags & 32 && (pt(l, ""), r.flags &= -33);
            var i = ia(e);
            mu(e, i, l);
            break;
          case 3:
          case 4:
            var u = r.stateNode.containerInfo, o = ia(e);
            hu(e, o, u);
            break;
          default:
            throw Error(h(161));
        }
      } catch (s) {
        de(e, e.return, s);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function yf(e, t, n) {
    C = e, aa(e);
  }
  function aa(e, t, n) {
    for (var r = (e.mode & 1) !== 0; C !== null; ) {
      var l = C, i = l.child;
      if (l.tag === 22 && r) {
        var u = l.memoizedState !== null || Cl;
        if (!u) {
          var o = l.alternate, s = o !== null && o.memoizedState !== null || Ae;
          o = Cl;
          var p = Ae;
          if (Cl = u, (Ae = s) && !p) for (C = l; C !== null; ) u = C, s = u.child, u.tag === 22 && u.memoizedState !== null ? da(l) : s !== null ? (s.return = u, C = s) : da(l);
          for (; i !== null; ) C = i, aa(i), i = i.sibling;
          C = l, Cl = o, Ae = p;
        }
        ca(e);
      } else (l.subtreeFlags & 8772) !== 0 && i !== null ? (i.return = l, C = i) : ca(e);
    }
  }
  function ca(e) {
    for (; C !== null; ) {
      var t = C;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Ae || Nl(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !Ae) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : gt(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var i = t.updateQueue;
              i !== null && fs(t, i, r);
              break;
            case 3:
              var u = t.updateQueue;
              if (u !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                fs(t, u, n);
              }
              break;
            case 5:
              var o = t.stateNode;
              if (n === null && t.flags & 4) {
                n = o;
                var s = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    s.autoFocus && n.focus();
                    break;
                  case "img":
                    s.src && (n.src = s.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var p = t.alternate;
                if (p !== null) {
                  var g = p.memoizedState;
                  if (g !== null) {
                    var y = g.dehydrated;
                    y !== null && rr(y);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(h(163));
          }
          Ae || t.flags & 512 && pu(t);
        } catch (v) {
          de(t, t.return, v);
        }
      }
      if (t === e) {
        C = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, C = n;
        break;
      }
      C = t.return;
    }
  }
  function fa(e) {
    for (; C !== null; ) {
      var t = C;
      if (t === e) {
        C = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, C = n;
        break;
      }
      C = t.return;
    }
  }
  function da(e) {
    for (; C !== null; ) {
      var t = C;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Nl(4, t);
            } catch (s) {
              de(t, n, s);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (s) {
                de(t, l, s);
              }
            }
            var i = t.return;
            try {
              pu(t);
            } catch (s) {
              de(t, i, s);
            }
            break;
          case 5:
            var u = t.return;
            try {
              pu(t);
            } catch (s) {
              de(t, u, s);
            }
        }
      } catch (s) {
        de(t, t.return, s);
      }
      if (t === e) {
        C = null;
        break;
      }
      var o = t.sibling;
      if (o !== null) {
        o.return = t.return, C = o;
        break;
      }
      C = t.return;
    }
  }
  var wf = Math.ceil, zl = _e.ReactCurrentDispatcher, vu = _e.ReactCurrentOwner, ct = _e.ReactCurrentBatchConfig, X = 0, ze = null, we = null, je = 0, rt = 0, $n = Vt(0), xe = 0, Nr = null, fn = 0, Pl = 0, gu = 0, zr = null, Ge = null, yu = 0, Bn = 1 / 0, Mt = null, Tl = !1, wu = null, Xt = null, Rl = !1, Zt = null, Ll = 0, Pr = 0, ku = null, jl = -1, Ml = 0;
  function Be() {
    return (X & 6) !== 0 ? pe() : jl !== -1 ? jl : jl = pe();
  }
  function Jt(e) {
    return (e.mode & 1) === 0 ? 1 : (X & 2) !== 0 && je !== 0 ? je & -je : tf.transition !== null ? (Ml === 0 && (Ml = lo()), Ml) : (e = b, e !== 0 || (e = window.event, e = e === void 0 ? 16 : ho(e.type)), e);
  }
  function kt(e, t, n, r) {
    if (50 < Pr) throw Pr = 0, ku = null, Error(h(185));
    qn(e, n, r), ((X & 2) === 0 || e !== ze) && (e === ze && ((X & 2) === 0 && (Pl |= n), xe === 4 && qt(e, je)), Xe(e, r), n === 1 && X === 0 && (t.mode & 1) === 0 && (Bn = pe() + 500, ol && Qt()));
  }
  function Xe(e, t) {
    var n = e.callbackNode;
    tc(e, t);
    var r = Br(e, e === ze ? je : 0);
    if (r === 0) n !== null && to(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && to(n), t === 1) e.tag === 0 ? ef(ha.bind(null, e)) : bo(ha.bind(null, e)), Zc(function() {
        (X & 6) === 0 && Qt();
      }), n = null;
      else {
        switch (io(r)) {
          case 1:
            n = bl;
            break;
          case 4:
            n = no;
            break;
          case 16:
            n = Ur;
            break;
          case 536870912:
            n = ro;
            break;
          default:
            n = Ur;
        }
        n = xa(n, pa.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function pa(e, t) {
    if (jl = -1, Ml = 0, (X & 6) !== 0) throw Error(h(327));
    var n = e.callbackNode;
    if (Vn() && e.callbackNode !== n) return null;
    var r = Br(e, e === ze ? je : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Ol(e, r);
    else {
      t = r;
      var l = X;
      X |= 2;
      var i = va();
      (ze !== e || je !== t) && (Mt = null, Bn = pe() + 500, pn(e, t));
      do
        try {
          xf();
          break;
        } catch (o) {
          ma(e, o);
        }
      while (!0);
      Ui(), zl.current = i, X = l, we !== null ? t = 0 : (ze = null, je = 0, t = xe);
    }
    if (t !== 0) {
      if (t === 2 && (l = ei(e), l !== 0 && (r = l, t = Su(e, l))), t === 1) throw n = Nr, pn(e, 0), qt(e, r), Xe(e, pe()), n;
      if (t === 6) qt(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !kf(l) && (t = Ol(e, r), t === 2 && (i = ei(e), i !== 0 && (r = i, t = Su(e, i))), t === 1)) throw n = Nr, pn(e, 0), qt(e, r), Xe(e, pe()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(h(345));
          case 2:
            hn(e, Ge, Mt);
            break;
          case 3:
            if (qt(e, r), (r & 130023424) === r && (t = yu + 500 - pe(), 10 < t)) {
              if (Br(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                Be(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = zi(hn.bind(null, e, Ge, Mt), t);
              break;
            }
            hn(e, Ge, Mt);
            break;
          case 4:
            if (qt(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var u = 31 - ht(r);
              i = 1 << u, u = t[u], u > l && (l = u), r &= ~i;
            }
            if (r = l, r = pe() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * wf(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = zi(hn.bind(null, e, Ge, Mt), r);
              break;
            }
            hn(e, Ge, Mt);
            break;
          case 5:
            hn(e, Ge, Mt);
            break;
          default:
            throw Error(h(329));
        }
      }
    }
    return Xe(e, pe()), e.callbackNode === n ? pa.bind(null, e) : null;
  }
  function Su(e, t) {
    var n = zr;
    return e.current.memoizedState.isDehydrated && (pn(e, t).flags |= 256), e = Ol(e, t), e !== 2 && (t = Ge, Ge = n, t !== null && xu(t)), e;
  }
  function xu(e) {
    Ge === null ? Ge = e : Ge.push.apply(Ge, e);
  }
  function kf(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var l = n[r], i = l.getSnapshot;
          l = l.value;
          try {
            if (!mt(i(), l)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function qt(e, t) {
    for (t &= ~gu, t &= ~Pl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - ht(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function ha(e) {
    if ((X & 6) !== 0) throw Error(h(327));
    Vn();
    var t = Br(e, 0);
    if ((t & 1) === 0) return Xe(e, pe()), null;
    var n = Ol(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = ei(e);
      r !== 0 && (t = r, n = Su(e, r));
    }
    if (n === 1) throw n = Nr, pn(e, 0), qt(e, t), Xe(e, pe()), n;
    if (n === 6) throw Error(h(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, hn(e, Ge, Mt), Xe(e, pe()), null;
  }
  function _u(e, t) {
    var n = X;
    X |= 1;
    try {
      return e(t);
    } finally {
      X = n, X === 0 && (Bn = pe() + 500, ol && Qt());
    }
  }
  function dn(e) {
    Zt !== null && Zt.tag === 0 && (X & 6) === 0 && Vn();
    var t = X;
    X |= 1;
    var n = ct.transition, r = b;
    try {
      if (ct.transition = null, b = 1, e) return e();
    } finally {
      b = r, ct.transition = n, X = t, (X & 6) === 0 && Qt();
    }
  }
  function Eu() {
    rt = $n.current, ue($n);
  }
  function pn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Xc(n)), we !== null) for (n = we.return; n !== null; ) {
      var r = n;
      switch (Mi(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && il();
          break;
        case 3:
          Un(), ue(Qe), ue(Fe), Ki();
          break;
        case 5:
          Wi(r);
          break;
        case 4:
          Un();
          break;
        case 13:
          ue(ae);
          break;
        case 19:
          ue(ae);
          break;
        case 10:
          Ai(r.type._context);
          break;
        case 22:
        case 23:
          Eu();
      }
      n = n.return;
    }
    if (ze = e, we = e = bt(e.current, null), je = rt = t, xe = 0, Nr = null, gu = Pl = fn = 0, Ge = zr = null, sn !== null) {
      for (t = 0; t < sn.length; t++) if (n = sn[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, i = n.pending;
        if (i !== null) {
          var u = i.next;
          i.next = l, r.next = u;
        }
        n.pending = r;
      }
      sn = null;
    }
    return e;
  }
  function ma(e, t) {
    do {
      var n = we;
      try {
        if (Ui(), gl.current = Sl, yl) {
          for (var r = ce.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          yl = !1;
        }
        if (cn = 0, Ne = Se = ce = null, kr = !1, Sr = 0, vu.current = null, n === null || n.return === null) {
          xe = 1, Nr = t, we = null;
          break;
        }
        e: {
          var i = e, u = n.return, o = n, s = t;
          if (t = je, o.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
            var p = s, g = o, y = g.tag;
            if ((g.mode & 1) === 0 && (y === 0 || y === 11 || y === 15)) {
              var v = g.alternate;
              v ? (g.updateQueue = v.updateQueue, g.memoizedState = v.memoizedState, g.lanes = v.lanes) : (g.updateQueue = null, g.memoizedState = null);
            }
            var _ = Hs(u);
            if (_ !== null) {
              _.flags &= -257, $s(_, u, o, i, t), _.mode & 1 && As(i, p, t), t = _, s = p;
              var N = t.updateQueue;
              if (N === null) {
                var z = /* @__PURE__ */ new Set();
                z.add(s), t.updateQueue = z;
              } else N.add(s);
              break e;
            } else {
              if ((t & 1) === 0) {
                As(i, p, t), Cu();
                break e;
              }
              s = Error(h(426));
            }
          } else if (oe && o.mode & 1) {
            var he = Hs(u);
            if (he !== null) {
              (he.flags & 65536) === 0 && (he.flags |= 256), $s(he, u, o, i, t), Fi(An(s, o));
              break e;
            }
          }
          i = s = An(s, o), xe !== 4 && (xe = 2), zr === null ? zr = [i] : zr.push(i), i = u;
          do {
            switch (i.tag) {
              case 3:
                i.flags |= 65536, t &= -t, i.lanes |= t;
                var f = Is(i, s, t);
                cs(i, f);
                break e;
              case 1:
                o = s;
                var a = i.type, d = i.stateNode;
                if ((i.flags & 128) === 0 && (typeof a.getDerivedStateFromError == "function" || d !== null && typeof d.componentDidCatch == "function" && (Xt === null || !Xt.has(d)))) {
                  i.flags |= 65536, t &= -t, i.lanes |= t;
                  var w = Us(i, o, t);
                  cs(i, w);
                  break e;
                }
            }
            i = i.return;
          } while (i !== null);
        }
        ya(n);
      } catch (P) {
        t = P, we === n && n !== null && (we = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function va() {
    var e = zl.current;
    return zl.current = Sl, e === null ? Sl : e;
  }
  function Cu() {
    (xe === 0 || xe === 3 || xe === 2) && (xe = 4), ze === null || (fn & 268435455) === 0 && (Pl & 268435455) === 0 || qt(ze, je);
  }
  function Ol(e, t) {
    var n = X;
    X |= 2;
    var r = va();
    (ze !== e || je !== t) && (Mt = null, pn(e, t));
    do
      try {
        Sf();
        break;
      } catch (l) {
        ma(e, l);
      }
    while (!0);
    if (Ui(), X = n, zl.current = r, we !== null) throw Error(h(261));
    return ze = null, je = 0, xe;
  }
  function Sf() {
    for (; we !== null; ) ga(we);
  }
  function xf() {
    for (; we !== null && !Ka(); ) ga(we);
  }
  function ga(e) {
    var t = Sa(e.alternate, e, rt);
    e.memoizedProps = e.pendingProps, t === null ? ya(e) : we = t, vu.current = null;
  }
  function ya(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = hf(n, t, rt), n !== null) {
          we = n;
          return;
        }
      } else {
        if (n = mf(n, t), n !== null) {
          n.flags &= 32767, we = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          xe = 6, we = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        we = t;
        return;
      }
      we = t = e;
    } while (t !== null);
    xe === 0 && (xe = 5);
  }
  function hn(e, t, n) {
    var r = b, l = ct.transition;
    try {
      ct.transition = null, b = 1, _f(e, t, n, r);
    } finally {
      ct.transition = l, b = r;
    }
    return null;
  }
  function _f(e, t, n, r) {
    do
      Vn();
    while (Zt !== null);
    if ((X & 6) !== 0) throw Error(h(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(h(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var i = n.lanes | n.childLanes;
    if (nc(e, i), e === ze && (we = ze = null, je = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Rl || (Rl = !0, xa(Ur, function() {
      return Vn(), null;
    })), i = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || i) {
      i = ct.transition, ct.transition = null;
      var u = b;
      b = 1;
      var o = X;
      X |= 4, vu.current = null, gf(e, n), sa(n, e), Bc(Ci), Qr = !!Ei, Ci = Ei = null, e.current = n, yf(n), Ya(), X = o, b = u, ct.transition = i;
    } else e.current = n;
    if (Rl && (Rl = !1, Zt = e, Ll = l), i = e.pendingLanes, i === 0 && (Xt = null), Za(n.stateNode), Xe(e, pe()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (Tl) throw Tl = !1, e = wu, wu = null, e;
    return (Ll & 1) !== 0 && e.tag !== 0 && Vn(), i = e.pendingLanes, (i & 1) !== 0 ? e === ku ? Pr++ : (Pr = 0, ku = e) : Pr = 0, Qt(), null;
  }
  function Vn() {
    if (Zt !== null) {
      var e = io(Ll), t = ct.transition, n = b;
      try {
        if (ct.transition = null, b = 16 > e ? 16 : e, Zt === null) var r = !1;
        else {
          if (e = Zt, Zt = null, Ll = 0, (X & 6) !== 0) throw Error(h(331));
          var l = X;
          for (X |= 4, C = e.current; C !== null; ) {
            var i = C, u = i.child;
            if ((C.flags & 16) !== 0) {
              var o = i.deletions;
              if (o !== null) {
                for (var s = 0; s < o.length; s++) {
                  var p = o[s];
                  for (C = p; C !== null; ) {
                    var g = C;
                    switch (g.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Cr(8, g, i);
                    }
                    var y = g.child;
                    if (y !== null) y.return = g, C = y;
                    else for (; C !== null; ) {
                      g = C;
                      var v = g.sibling, _ = g.return;
                      if (ra(g), g === p) {
                        C = null;
                        break;
                      }
                      if (v !== null) {
                        v.return = _, C = v;
                        break;
                      }
                      C = _;
                    }
                  }
                }
                var N = i.alternate;
                if (N !== null) {
                  var z = N.child;
                  if (z !== null) {
                    N.child = null;
                    do {
                      var he = z.sibling;
                      z.sibling = null, z = he;
                    } while (z !== null);
                  }
                }
                C = i;
              }
            }
            if ((i.subtreeFlags & 2064) !== 0 && u !== null) u.return = i, C = u;
            else e: for (; C !== null; ) {
              if (i = C, (i.flags & 2048) !== 0) switch (i.tag) {
                case 0:
                case 11:
                case 15:
                  Cr(9, i, i.return);
              }
              var f = i.sibling;
              if (f !== null) {
                f.return = i.return, C = f;
                break e;
              }
              C = i.return;
            }
          }
          var a = e.current;
          for (C = a; C !== null; ) {
            u = C;
            var d = u.child;
            if ((u.subtreeFlags & 2064) !== 0 && d !== null) d.return = u, C = d;
            else e: for (u = a; C !== null; ) {
              if (o = C, (o.flags & 2048) !== 0) try {
                switch (o.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Nl(9, o);
                }
              } catch (P) {
                de(o, o.return, P);
              }
              if (o === u) {
                C = null;
                break e;
              }
              var w = o.sibling;
              if (w !== null) {
                w.return = o.return, C = w;
                break e;
              }
              C = o.return;
            }
          }
          if (X = l, Qt(), St && typeof St.onPostCommitFiberRoot == "function") try {
            St.onPostCommitFiberRoot(Ar, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        b = n, ct.transition = t;
      }
    }
    return !1;
  }
  function wa(e, t, n) {
    t = An(n, t), t = Is(e, t, 1), e = Yt(e, t, 1), t = Be(), e !== null && (qn(e, 1, t), Xe(e, t));
  }
  function de(e, t, n) {
    if (e.tag === 3) wa(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        wa(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Xt === null || !Xt.has(r))) {
          e = An(n, e), e = Us(t, e, 1), t = Yt(t, e, 1), e = Be(), t !== null && (qn(t, 1, e), Xe(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Ef(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Be(), e.pingedLanes |= e.suspendedLanes & n, ze === e && (je & n) === n && (xe === 4 || xe === 3 && (je & 130023424) === je && 500 > pe() - yu ? pn(e, 0) : gu |= n), Xe(e, t);
  }
  function ka(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = $r, $r <<= 1, ($r & 130023424) === 0 && ($r = 4194304)));
    var n = Be();
    e = Rt(e, t), e !== null && (qn(e, t, n), Xe(e, n));
  }
  function Cf(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), ka(e, n);
  }
  function Nf(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode, l = e.memoizedState;
        l !== null && (n = l.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(h(314));
    }
    r !== null && r.delete(t), ka(e, n);
  }
  var Sa;
  Sa = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || Qe.current) Ye = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Ye = !1, pf(e, t, n);
      Ye = (e.flags & 131072) !== 0;
    }
    else Ye = !1, oe && (t.flags & 1048576) !== 0 && es(t, al, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        El(e, t), e = t.pendingProps;
        var l = Ln(t, Fe.current);
        In(t, n), l = Xi(null, t, r, e, l, n);
        var i = Zi();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ke(r) ? (i = !0, ul(t)) : i = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Bi(t), l.updater = xl, t.stateNode = l, l._reactInternals = t, nu(t, r, e, n), t = uu(null, t, r, !0, i, n)) : (t.tag = 0, oe && i && ji(t), $e(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (El(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Pf(r), e = gt(r, e), l) {
            case 0:
              t = iu(null, t, r, e, n);
              break e;
            case 1:
              t = Ys(null, t, r, e, n);
              break e;
            case 11:
              t = Bs(null, t, r, e, n);
              break e;
            case 14:
              t = Vs(null, t, r, gt(r.type, e), n);
              break e;
          }
          throw Error(h(
            306,
            r,
            ""
          ));
        }
        return t;
      case 0:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : gt(r, l), iu(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : gt(r, l), Ys(e, t, r, l, n);
      case 3:
        e: {
          if (Gs(t), e === null) throw Error(h(387));
          r = t.pendingProps, i = t.memoizedState, l = i.element, as(e, t), ml(t, r, null, n);
          var u = t.memoizedState;
          if (r = u.element, i.isDehydrated) if (i = { element: r, isDehydrated: !1, cache: u.cache, pendingSuspenseBoundaries: u.pendingSuspenseBoundaries, transitions: u.transitions }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
            l = An(Error(h(423)), t), t = Xs(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = An(Error(h(424)), t), t = Xs(e, t, r, n, l);
            break e;
          } else for (nt = Bt(t.stateNode.containerInfo.firstChild), tt = t, oe = !0, vt = null, n = os(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (On(), r === l) {
              t = jt(e, t, n);
              break e;
            }
            $e(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return ds(t), e === null && Di(t), r = t.type, l = t.pendingProps, i = e !== null ? e.memoizedProps : null, u = l.children, Ni(r, l) ? u = null : i !== null && Ni(r, i) && (t.flags |= 32), Ks(e, t), $e(e, t, u, n), t.child;
      case 6:
        return e === null && Di(t), null;
      case 13:
        return Zs(e, t, n);
      case 4:
        return Vi(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Dn(t, null, r, n) : $e(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : gt(r, l), Bs(e, t, r, l, n);
      case 7:
        return $e(e, t, t.pendingProps, n), t.child;
      case 8:
        return $e(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return $e(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, i = t.memoizedProps, u = l.value, le(dl, r._currentValue), r._currentValue = u, i !== null) if (mt(i.value, u)) {
            if (i.children === l.children && !Qe.current) {
              t = jt(e, t, n);
              break e;
            }
          } else for (i = t.child, i !== null && (i.return = t); i !== null; ) {
            var o = i.dependencies;
            if (o !== null) {
              u = i.child;
              for (var s = o.firstContext; s !== null; ) {
                if (s.context === r) {
                  if (i.tag === 1) {
                    s = Lt(-1, n & -n), s.tag = 2;
                    var p = i.updateQueue;
                    if (p !== null) {
                      p = p.shared;
                      var g = p.pending;
                      g === null ? s.next = s : (s.next = g.next, g.next = s), p.pending = s;
                    }
                  }
                  i.lanes |= n, s = i.alternate, s !== null && (s.lanes |= n), Hi(
                    i.return,
                    n,
                    t
                  ), o.lanes |= n;
                  break;
                }
                s = s.next;
              }
            } else if (i.tag === 10) u = i.type === t.type ? null : i.child;
            else if (i.tag === 18) {
              if (u = i.return, u === null) throw Error(h(341));
              u.lanes |= n, o = u.alternate, o !== null && (o.lanes |= n), Hi(u, n, t), u = i.sibling;
            } else u = i.child;
            if (u !== null) u.return = i;
            else for (u = i; u !== null; ) {
              if (u === t) {
                u = null;
                break;
              }
              if (i = u.sibling, i !== null) {
                i.return = u.return, u = i;
                break;
              }
              u = u.return;
            }
            i = u;
          }
          $e(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, r = t.pendingProps.children, In(t, n), l = st(l), r = r(l), t.flags |= 1, $e(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = gt(r, t.pendingProps), l = gt(r.type, l), Vs(e, t, r, l, n);
      case 15:
        return Ws(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : gt(r, l), El(e, t), t.tag = 1, Ke(r) ? (e = !0, ul(t)) : e = !1, In(t, n), Ds(t, r, l), nu(t, r, l, n), uu(null, t, r, !0, e, n);
      case 19:
        return qs(e, t, n);
      case 22:
        return Qs(e, t, n);
    }
    throw Error(h(156, t.tag));
  };
  function xa(e, t) {
    return eo(e, t);
  }
  function zf(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ft(e, t, n, r) {
    return new zf(e, t, n, r);
  }
  function Nu(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Pf(e) {
    if (typeof e == "function") return Nu(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === qe) return 11;
      if (e === be) return 14;
    }
    return 2;
  }
  function bt(e, t) {
    var n = e.alternate;
    return n === null ? (n = ft(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Dl(e, t, n, r, l, i) {
    var u = 2;
    if (r = e, typeof e == "function") Nu(e) && (u = 1);
    else if (typeof e == "string") u = 5;
    else e: switch (e) {
      case ge:
        return mn(n.children, l, i, t);
      case He:
        u = 8, l |= 8;
        break;
      case Ee:
        return e = ft(12, n, t, l | 2), e.elementType = Ee, e.lanes = i, e;
      case ke:
        return e = ft(13, n, t, l), e.elementType = ke, e.lanes = i, e;
      case Ce:
        return e = ft(19, n, t, l), e.elementType = Ce, e.lanes = i, e;
      case re:
        return Fl(n, l, i, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case it:
            u = 10;
            break e;
          case dt:
            u = 9;
            break e;
          case qe:
            u = 11;
            break e;
          case be:
            u = 14;
            break e;
          case Oe:
            u = 16, r = null;
            break e;
        }
        throw Error(h(130, e == null ? e : typeof e, ""));
    }
    return t = ft(u, n, t, l), t.elementType = e, t.type = r, t.lanes = i, t;
  }
  function mn(e, t, n, r) {
    return e = ft(7, e, r, t), e.lanes = n, e;
  }
  function Fl(e, t, n, r) {
    return e = ft(22, e, r, t), e.elementType = re, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function zu(e, t, n) {
    return e = ft(6, e, null, t), e.lanes = n, e;
  }
  function Pu(e, t, n) {
    return t = ft(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Tf(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = ti(0), this.expirationTimes = ti(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ti(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function Tu(e, t, n, r, l, i, u, o, s) {
    return e = new Tf(e, t, n, o, s), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = ft(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Bi(i), e;
  }
  function Rf(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Re, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function _a(e) {
    if (!e) return Wt;
    e = e._reactInternals;
    e: {
      if (nn(e) !== e || e.tag !== 1) throw Error(h(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (Ke(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(h(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (Ke(n)) return Jo(e, n, t);
    }
    return t;
  }
  function Ea(e, t, n, r, l, i, u, o, s) {
    return e = Tu(n, r, !0, e, l, i, u, o, s), e.context = _a(null), n = e.current, r = Be(), l = Jt(n), i = Lt(r, l), i.callback = t ?? null, Yt(n, i, l), e.current.lanes = l, qn(e, l, r), Xe(e, r), e;
  }
  function Il(e, t, n, r) {
    var l = t.current, i = Be(), u = Jt(l);
    return n = _a(n), t.context === null ? t.context = n : t.pendingContext = n, t = Lt(i, u), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Yt(l, t, u), e !== null && (kt(e, l, u, i), hl(e, l, u)), u;
  }
  function Ul(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Ca(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Ru(e, t) {
    Ca(e, t), (e = e.alternate) && Ca(e, t);
  }
  function Lf() {
    return null;
  }
  var Na = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Lu(e) {
    this._internalRoot = e;
  }
  Al.prototype.render = Lu.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(h(409));
    Il(e, t, null, null);
  }, Al.prototype.unmount = Lu.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      dn(function() {
        Il(null, e, null, null);
      }), t[Nt] = null;
    }
  };
  function Al(e) {
    this._internalRoot = e;
  }
  Al.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = so();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < At.length && t !== 0 && t < At[n].priority; n++) ;
      At.splice(n, 0, e), n === 0 && fo(e);
    }
  };
  function ju(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Hl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function za() {
  }
  function jf(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var i = r;
        r = function() {
          var p = Ul(u);
          i.call(p);
        };
      }
      var u = Ea(t, r, e, 0, null, !1, !1, "", za);
      return e._reactRootContainer = u, e[Nt] = u.current, dr(e.nodeType === 8 ? e.parentNode : e), dn(), u;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var p = Ul(s);
        o.call(p);
      };
    }
    var s = Tu(e, 0, !1, null, null, !1, !1, "", za);
    return e._reactRootContainer = s, e[Nt] = s.current, dr(e.nodeType === 8 ? e.parentNode : e), dn(function() {
      Il(t, s, n, r);
    }), s;
  }
  function $l(e, t, n, r, l) {
    var i = n._reactRootContainer;
    if (i) {
      var u = i;
      if (typeof l == "function") {
        var o = l;
        l = function() {
          var s = Ul(u);
          o.call(s);
        };
      }
      Il(t, u, e, l);
    } else u = jf(n, t, e, l, r);
    return Ul(u);
  }
  uo = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Jn(t.pendingLanes);
          n !== 0 && (ni(t, n | 1), Xe(t, pe()), (X & 6) === 0 && (Bn = pe() + 500, Qt()));
        }
        break;
      case 13:
        dn(function() {
          var r = Rt(e, 1);
          if (r !== null) {
            var l = Be();
            kt(r, e, 1, l);
          }
        }), Ru(e, 1);
    }
  }, ri = function(e) {
    if (e.tag === 13) {
      var t = Rt(e, 134217728);
      if (t !== null) {
        var n = Be();
        kt(t, e, 134217728, n);
      }
      Ru(e, 134217728);
    }
  }, oo = function(e) {
    if (e.tag === 13) {
      var t = Jt(e), n = Rt(e, t);
      if (n !== null) {
        var r = Be();
        kt(n, e, t, r);
      }
      Ru(e, t);
    }
  }, so = function() {
    return b;
  }, ao = function(e, t) {
    var n = b;
    try {
      return b = e, t();
    } finally {
      b = n;
    }
  }, Xl = function(e, t, n) {
    switch (t) {
      case "input":
        if (Wn(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = ll(r);
              if (!l) throw Error(h(90));
              gn(r), Wn(r, l);
            }
          }
        }
        break;
      case "textarea":
        Or(e, n);
        break;
      case "select":
        t = n.value, t != null && Dt(e, !!n.multiple, t, !1);
    }
  }, Yu = _u, Gu = dn;
  var Mf = { usingClientEntryPoint: !1, Events: [mr, Tn, ll, Qu, Ku, _u] }, Tr = { findFiberByHostInstance: rn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Of = { bundleType: Tr.bundleType, version: Tr.version, rendererPackageName: Tr.rendererPackageName, rendererConfig: Tr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: _e.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = qu(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Tr.findFiberByHostInstance || Lf, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Bl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Bl.isDisabled && Bl.supportsFiber) try {
      Ar = Bl.inject(Of), St = Bl;
    } catch {
    }
  }
  return Ze.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Mf, Ze.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!ju(t)) throw Error(h(200));
    return Rf(e, t, null, n);
  }, Ze.createRoot = function(e, t) {
    if (!ju(e)) throw Error(h(299));
    var n = !1, r = "", l = Na;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Tu(e, 1, !1, null, null, n, !1, r, l), e[Nt] = t.current, dr(e.nodeType === 8 ? e.parentNode : e), new Lu(t);
  }, Ze.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(h(188)) : (e = Object.keys(e).join(","), Error(h(268, e)));
    return e = qu(t), e = e === null ? null : e.stateNode, e;
  }, Ze.flushSync = function(e) {
    return dn(e);
  }, Ze.hydrate = function(e, t, n) {
    if (!Hl(t)) throw Error(h(200));
    return $l(null, e, t, !0, n);
  }, Ze.hydrateRoot = function(e, t, n) {
    if (!ju(e)) throw Error(h(405));
    var r = n != null && n.hydratedSources || null, l = !1, i = "", u = Na;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (u = n.onRecoverableError)), t = Ea(t, null, e, 1, n ?? null, l, !1, i, u), e[Nt] = t.current, dr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new Al(t);
  }, Ze.render = function(e, t, n) {
    if (!Hl(t)) throw Error(h(200));
    return $l(null, e, t, !1, n);
  }, Ze.unmountComponentAtNode = function(e) {
    if (!Hl(e)) throw Error(h(40));
    return e._reactRootContainer ? (dn(function() {
      $l(null, null, e, !1, function() {
        e._reactRootContainer = null, e[Nt] = null;
      });
    }), !0) : !1;
  }, Ze.unstable_batchedUpdates = _u, Ze.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Hl(n)) throw Error(h(200));
    if (e == null || e._reactInternals === void 0) throw Error(h(38));
    return $l(e, t, n, !1, r);
  }, Ze.version = "18.3.1-next-f1338f8080-20240426", Ze;
}
var Ma;
function Bf() {
  if (Ma) return Ou.exports;
  Ma = 1;
  function k() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(k);
      } catch (E) {
        console.error(E);
      }
  }
  return k(), Ou.exports = $f(), Ou.exports;
}
var Oa;
function Vf() {
  if (Oa) return Vl;
  Oa = 1;
  var k = Bf();
  return Vl.createRoot = k.createRoot, Vl.hydrateRoot = k.hydrateRoot, Vl;
}
var Wf = Vf(), Iu = { exports: {} }, Rr = {};
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Da;
function Qf() {
  if (Da) return Rr;
  Da = 1;
  var k = Hu(), E = Symbol.for("react.element"), h = Symbol.for("react.fragment"), $ = Object.prototype.hasOwnProperty, se = k.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, me = { key: !0, ref: !0, __self: !0, __source: !0 };
  function K(ee, Q, ve) {
    var fe, B = {}, Y = null, Te = null;
    ve !== void 0 && (Y = "" + ve), Q.key !== void 0 && (Y = "" + Q.key), Q.ref !== void 0 && (Te = Q.ref);
    for (fe in Q) $.call(Q, fe) && !me.hasOwnProperty(fe) && (B[fe] = Q[fe]);
    if (ee && ee.defaultProps) for (fe in Q = ee.defaultProps, Q) B[fe] === void 0 && (B[fe] = Q[fe]);
    return { $$typeof: E, type: ee, key: Y, ref: Te, props: B, _owner: se.current };
  }
  return Rr.Fragment = h, Rr.jsx = K, Rr.jsxs = K, Rr;
}
var Fa;
function Kf() {
  return Fa || (Fa = 1, Iu.exports = Qf()), Iu.exports;
}
var T = Kf();
const Yf = "heizungswaechter", Ua = [
  "status",
  "temperatur",
  "laufzeit_aktuell",
  "laufzeit_heute",
  "laufzeit_monat",
  "laufzeit_gesamt",
  "kwh_heute",
  "kwh_monat",
  "kwh_gesamt",
  "kosten_heute",
  "kosten_monat",
  "kosten_gesamt",
  "taktungen_heute",
  "taktungen_monat",
  "taktungen_gesamt",
  "volumen_heute",
  "volumen_monat",
  "volumen_gesamt"
], Gf = {}, Xf = {
  de: {
    loading: "HeizungsWächter wird geladen…",
    noDevice: "Kein HeizungsWächter-Gerät gefunden.",
    noDeviceHint: "Integration unter Einstellungen → Geräte & Dienste einrichten.",
    loadError: "HeizungsWächter-Card konnte die Entities nicht laden.",
    loadErrorHint: "Alternativ Entities manuell setzen:",
    sensorOffline: "Sensor offline",
    burning: "Brennt",
    off: "Aus",
    noStatus: "Kein Status",
    flue: "Ofenrohr",
    threshold: "Schwelle",
    burnerPower: "Brennerleistung",
    burningFor: "Brennt seit",
    today: "Heute",
    month: "Monat",
    total: "Gesamt",
    runtime: "Laufzeit",
    energy: "Energie",
    cost: "Kosten",
    starts: "Starts",
    fuelToday: "Brennstoff heute",
    fuelMonth: "Brennstoff Monat",
    fuelTotal: "Brennstoff Gesamt",
    gaugeAria: "Ofenrohr-Temperatur im Verhältnis zum Schwellwert",
    devicePicker: "Heizungsanlage wählen"
  },
  en: {
    loading: "Loading HeizungsWächter…",
    noDevice: "No HeizungsWächter device found.",
    noDeviceHint: "Set up the integration under Settings → Devices & Services.",
    loadError: "HeizungsWächter card could not load its entities.",
    loadErrorHint: "Alternatively, configure entities manually:",
    sensorOffline: "Sensor offline",
    burning: "Burning",
    off: "Off",
    noStatus: "No status",
    flue: "Flue pipe",
    threshold: "Threshold",
    burnerPower: "Burner power",
    burningFor: "Burning for",
    today: "Today",
    month: "Month",
    total: "Total",
    runtime: "Runtime",
    energy: "Energy",
    cost: "Cost",
    starts: "Starts",
    fuelToday: "Fuel today",
    fuelMonth: "Fuel month",
    fuelTotal: "Fuel total",
    gaugeAria: "Flue pipe temperature relative to threshold",
    devicePicker: "Select heating system"
  }
};
function Zf(k) {
  const E = String(k && k.language || "de").toLowerCase();
  return Xf[E.startsWith("de") ? "de" : "en"];
}
async function Jf(k) {
  const [E, h] = await Promise.all([
    k.callWS({ type: "config/entity_registry/list" }),
    k.callWS({ type: "config/device_registry/list" })
  ]), $ = (E || []).filter(
    (K) => K && K.platform === Yf && !K.disabled_by
  ), se = /* @__PURE__ */ new Map();
  for (const K of $) {
    const ee = K.device_id || "_";
    se.has(ee) || se.set(ee, {});
    const Q = se.get(ee), ve = K.unique_id || "", fe = Ua.find((B) => ve === B || ve.endsWith(`_${B}`));
    fe && (Q[fe] = K.entity_id);
  }
  const me = new Map((h || []).map((K) => [K.id, K]));
  return Array.from(se.entries()).filter(([, K]) => Object.keys(K).length > 0).map(([K, ee]) => {
    const Q = me.get(K);
    return {
      id: K,
      map: ee,
      name: Q?.name_by_user || Q?.name || "HeizungsWächter"
    };
  });
}
function qf({ on: k }) {
  return /* @__PURE__ */ T.jsx(
    "svg",
    {
      className: `hw-flame${k ? " on" : ""}`,
      viewBox: "0 0 24 24",
      "aria-hidden": "true",
      focusable: "false",
      children: /* @__PURE__ */ T.jsx("path", { d: "M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z" })
    }
  );
}
function Uu({ title: k, tiles: E }) {
  return /* @__PURE__ */ T.jsxs("div", { className: "hw-section", children: [
    /* @__PURE__ */ T.jsx("div", { className: "hw-section-title", children: k }),
    /* @__PURE__ */ T.jsx("div", { className: "hw-grid", children: E.map((h) => {
      const $ = h.unit ? `${h.value} ${h.unit}` : h.value;
      return /* @__PURE__ */ T.jsxs("div", { className: "hw-tile", children: [
        /* @__PURE__ */ T.jsx("div", { className: "hw-tile-label", children: h.label }),
        /* @__PURE__ */ T.jsxs("div", { className: "hw-tile-value", title: $, "aria-label": $, children: [
          /* @__PURE__ */ T.jsx("span", { className: "hw-tile-num", "aria-hidden": "true", children: h.value }),
          h.unit && /* @__PURE__ */ T.jsx("span", { className: "hw-tile-unit", "aria-hidden": "true", children: h.unit })
        ] })
      ] }, h.label);
    }) })
  ] });
}
const Ia = /* @__PURE__ */ new Map();
function bf(k, E) {
  const h = `${k}|${E}`;
  let $ = Ia.get(h);
  return $ || ($ = new Intl.NumberFormat(k, {
    minimumFractionDigits: E,
    maximumFractionDigits: E
  }), Ia.set(h, $)), $;
}
function Au(k) {
  if (k == null || k === "") return null;
  const E = parseFloat(k);
  return Number.isFinite(E) ? E : null;
}
function ed(k, E) {
  if (k == null) return null;
  const h = String(E).toUpperCase();
  return h.includes("F") ? (k - 32) * 5 / 9 : h === "K" ? k - 273.15 : k;
}
function td({ hass: k, config: E, onEntities: h }) {
  const [$, se] = Je.useState(null), [me, K] = Je.useState(!1), [ee, Q] = Je.useState(null), [, ve] = Je.useState(0), fe = Je.useRef(null), B = Je.useMemo(() => {
    const O = E && typeof E == "object" ? E.entities : null;
    if (!O || typeof O != "object" || Array.isArray(O)) return null;
    const A = {};
    for (const [ye, We] of Object.entries(O))
      Ua.includes(ye) && typeof We == "string" && We.trim() && (A[ye] = We.trim());
    return Object.keys(A).length > 0 ? A : null;
  }, [E]);
  Je.useEffect(() => {
    if (B) return;
    let O = !0, A, ye = 0;
    const We = () => {
      Jf(k).then((pt) => {
        O && (fe.current = pt, se(pt), K(!1));
      }).catch(() => {
        !O || fe.current !== null || (ye += 1, ye >= 3 ? K(!0) : A = setTimeout(We, 4e3));
      });
    };
    return We(), () => {
      O = !1, clearTimeout(A);
    };
  }, [k.connected, B]);
  const Y = Je.useMemo(() => {
    if (B || !$ || $.length === 0) return null;
    if (E.device) {
      const O = $.find(
        (A) => A.id === E.device || A.name === E.device
      );
      if (O) return O;
    }
    if (ee) {
      const O = $.find((A) => A.id === ee);
      if (O) return O;
    }
    return $[0];
  }, [$, E.device, ee, B]), Te = B || Y && Y.map || Gf;
  Je.useEffect(() => {
    h && h(Object.values(Te));
  }, [Te, h]);
  const Me = (O) => {
    const A = Te[O];
    if (!A || !k.states) return null;
    const ye = k.states[A];
    return !ye || ye.state === "unknown" || ye.state === "unavailable" ? null : ye;
  }, F = (O) => {
    const A = Me(O);
    return A ? Au(A.state) : null;
  }, Z = (O) => {
    const A = Me(O);
    return A && A.attributes && A.attributes.unit_of_measurement || "";
  }, D = Zf(k), lt = k.language || "de", q = (O, A) => bf(lt, A).format(O), _e = (O) => {
    if (O == null) return "–";
    const A = Math.round(O);
    if (A < 60) return `${q(A, 0)} min`;
    const ye = Math.floor(A / 60), We = A % 60;
    return `${q(ye, 0)} h ${q(We, 0)} min`;
  }, Ve = (O) => O == null ? "–" : O < 10 ? `${q(O, 1)} h` : `${q(O, 0)} h`, Re = (O) => {
    const A = Math.max(0, Math.floor(O)), ye = Math.floor(A / 3600), We = Math.floor(A % 3600 / 60), pt = A % 60;
    return ye > 0 ? `${ye}:${String(We).padStart(2, "0")}:${String(pt).padStart(2, "0")}` : `${We}:${String(pt).padStart(2, "0")} min`;
  }, ge = Me("status"), He = !!Te.status, Ee = !!(ge && ge.state === "AN"), it = He && !ge;
  Je.useEffect(() => {
    if (!Ee) return;
    const O = setInterval(() => ve((A) => A + 1), 1e3);
    return () => clearInterval(O);
  }, [Ee]);
  const dt = F("temperatur"), qe = Z("temperatur") || "°C", ke = ge && ge.attributes || {}, Ce = Au(ke.schwellwert_c ?? ke["schwellwert_°C"]), be = Au(
    ke.brennerleistung_kw ?? ke.brennerleistung_kW
  ), Oe = ke.brennstoff_einheit || "", re = ed(dt, qe), S = re != null && Ce != null && Ce > 0 ? Math.min(100, Math.max(0, re / Ce * 100)) : null, R = F("laufzeit_aktuell"), x = Je.useRef(null), [c, m] = Je.useState({ base: 0, at: Date.now() });
  Je.useEffect(() => {
    if (!Ee) {
      x.current = null, m({ base: 0, at: Date.now() });
      return;
    }
    R !== null && R !== x.current ? (x.current = R, m({ base: R * 60, at: Date.now() })) : x.current === null && (x.current = R ?? 0, m({ base: (R ?? 0) * 60, at: Date.now() }));
  }, [Ee, R]);
  const I = Ee ? Math.max(0, c.base + (Date.now() - c.at) / 1e3) : 0, U = F("kwh_heute"), V = F("kosten_heute"), W = F("taktungen_heute"), te = F("laufzeit_heute"), G = F("kwh_monat"), ne = F("kosten_monat"), De = F("taktungen_monat"), vn = F("laufzeit_monat"), gn = F("kwh_gesamt"), Ot = F("kosten_gesamt"), yn = F("taktungen_gesamt"), Lr = F("laufzeit_gesamt"), jr = F("volumen_heute"), Wn = F("volumen_monat"), Mr = F("volumen_gesamt"), Qn = Z("volumen_heute") || Z("volumen_monat") || Z("volumen_gesamt") || Oe, tn = [
    { label: D.runtime, value: _e(te) },
    {
      label: D.energy,
      value: U == null ? "–" : q(U, 2),
      unit: U == null ? "" : "kWh"
    },
    {
      label: D.cost,
      value: V == null ? "–" : q(V, 2),
      unit: V == null ? "" : "€"
    },
    {
      label: D.starts,
      value: W == null ? "–" : q(W, 0)
    }
  ], Dt = [
    { label: D.runtime, value: Ve(vn) },
    {
      label: D.energy,
      value: G == null ? "–" : q(G, 2),
      unit: G == null ? "" : "kWh"
    },
    {
      label: D.cost,
      value: ne == null ? "–" : q(ne, 2),
      unit: ne == null ? "" : "€"
    },
    {
      label: D.starts,
      value: De == null ? "–" : q(De, 0)
    }
  ], Kn = [
    { label: D.runtime, value: Ve(Lr) },
    {
      label: D.energy,
      value: gn == null ? "–" : q(gn, 2),
      unit: gn == null ? "" : "kWh"
    },
    {
      label: D.cost,
      value: Ot == null ? "–" : q(Ot, 2),
      unit: Ot == null ? "" : "€"
    },
    {
      label: D.starts,
      value: yn == null ? "–" : q(yn, 0)
    }
  ], wn = (O) => O == null ? "–" : `${q(O, 1)} ${Qn}`.trim();
  if (me && !B)
    return /* @__PURE__ */ T.jsx("ha-card", { children: /* @__PURE__ */ T.jsxs("div", { className: "hw-error", children: [
      /* @__PURE__ */ T.jsx("div", { children: D.loadError }),
      /* @__PURE__ */ T.jsx("div", { className: "hw-hint", children: D.loadErrorHint }),
      /* @__PURE__ */ T.jsxs("code", { children: [
        "entities: ",
        "{ status: sensor.…, temperatur: sensor.… }"
      ] })
    ] }) });
  if (!$ && !B)
    return /* @__PURE__ */ T.jsx("ha-card", { children: /* @__PURE__ */ T.jsx("div", { className: "hw-placeholder", children: D.loading }) });
  if ($ && $.length === 0 && !B)
    return /* @__PURE__ */ T.jsx("ha-card", { children: /* @__PURE__ */ T.jsxs("div", { className: "hw-placeholder", children: [
      /* @__PURE__ */ T.jsx("div", { children: D.noDevice }),
      /* @__PURE__ */ T.jsx("div", { className: "hw-hint", children: D.noDeviceHint })
    ] }) });
  const Or = E.title || Y && Y.name || "HeizungsWächter", Dr = it ? D.sensorOffline : Ee ? D.burning : He ? D.off : D.noStatus;
  return /* @__PURE__ */ T.jsx("ha-card", { children: /* @__PURE__ */ T.jsxs("div", { className: "hw-body", children: [
    /* @__PURE__ */ T.jsxs("div", { className: "hw-header", children: [
      /* @__PURE__ */ T.jsxs("div", { className: "hw-title", children: [
        /* @__PURE__ */ T.jsx(qf, { on: Ee }),
        /* @__PURE__ */ T.jsx("span", { children: Or })
      ] }),
      /* @__PURE__ */ T.jsxs(
        "div",
        {
          className: `hw-chip${Ee ? " on" : ""}${it ? " offline" : ""}`,
          role: "status",
          "aria-live": "polite",
          children: [
            /* @__PURE__ */ T.jsx("span", { className: "hw-dot", "aria-hidden": "true" }),
            /* @__PURE__ */ T.jsx("span", { children: Dr })
          ]
        }
      )
    ] }),
    !B && !E.device && $ && $.length > 1 && /* @__PURE__ */ T.jsx(
      "div",
      {
        className: "hw-device-picker",
        role: "group",
        "aria-label": D.devicePicker,
        children: $.map((O) => /* @__PURE__ */ T.jsx(
          "button",
          {
            type: "button",
            className: `hw-device${Y && O.id === Y.id ? " active" : ""}`,
            "aria-pressed": !!(Y && O.id === Y.id),
            onClick: () => Q(O.id),
            children: O.name
          },
          O.id
        ))
      }
    ),
    /* @__PURE__ */ T.jsxs("div", { className: "hw-hero", children: [
      /* @__PURE__ */ T.jsxs("div", { className: "hw-temp-block", children: [
        /* @__PURE__ */ T.jsx("div", { className: "hw-temp-label", children: D.flue }),
        /* @__PURE__ */ T.jsxs("div", { className: "hw-temp", children: [
          /* @__PURE__ */ T.jsx("span", { className: "hw-temp-value", children: dt == null ? "–" : q(dt, 1) }),
          /* @__PURE__ */ T.jsx("span", { className: "hw-temp-unit", children: qe })
        ] })
      ] }),
      /* @__PURE__ */ T.jsxs("div", { className: "hw-meta", children: [
        Ce != null && /* @__PURE__ */ T.jsxs("div", { className: "hw-sub", children: [
          D.threshold,
          " ",
          /* @__PURE__ */ T.jsxs("strong", { children: [
            q(Ce, 0),
            " °C"
          ] })
        ] }),
        be != null && /* @__PURE__ */ T.jsxs("div", { className: "hw-sub", children: [
          D.burnerPower,
          " ",
          /* @__PURE__ */ T.jsxs("strong", { children: [
            q(be, 1),
            " kW"
          ] })
        ] }),
        Ee && /* @__PURE__ */ T.jsxs("div", { className: "hw-session", children: [
          D.burningFor,
          " ",
          /* @__PURE__ */ T.jsx("strong", { children: Re(I) })
        ] })
      ] })
    ] }),
    S != null && /* @__PURE__ */ T.jsx(
      "div",
      {
        className: "hw-gauge",
        role: "progressbar",
        "aria-label": D.gaugeAria,
        "aria-valuemin": 0,
        "aria-valuemax": Ce,
        "aria-valuenow": re == null ? void 0 : Math.round(re * 10) / 10,
        children: /* @__PURE__ */ T.jsx(
          "div",
          {
            className: `hw-gauge-fill${S >= 85 ? " hot" : ""}`,
            style: { width: `${Math.round(S)}%` }
          }
        )
      }
    ),
    /* @__PURE__ */ T.jsx(Uu, { title: D.today, tiles: tn }),
    /* @__PURE__ */ T.jsx(Uu, { title: D.month, tiles: Dt }),
    /* @__PURE__ */ T.jsx(Uu, { title: D.total, tiles: Kn }),
    /* @__PURE__ */ T.jsxs("div", { className: "hw-footer", children: [
      /* @__PURE__ */ T.jsxs("div", { className: "hw-fuel", children: [
        /* @__PURE__ */ T.jsx("span", { children: D.fuelToday }),
        /* @__PURE__ */ T.jsx("strong", { children: wn(jr) })
      ] }),
      /* @__PURE__ */ T.jsxs("div", { className: "hw-fuel", children: [
        /* @__PURE__ */ T.jsx("span", { children: D.fuelMonth }),
        /* @__PURE__ */ T.jsx("strong", { children: wn(Wn) })
      ] }),
      /* @__PURE__ */ T.jsxs("div", { className: "hw-fuel", children: [
        /* @__PURE__ */ T.jsx("span", { children: D.fuelTotal }),
        /* @__PURE__ */ T.jsx("strong", { children: wn(Mr) })
      ] })
    ] })
  ] }) });
}
const nd = `
:host {
  display: block;
}

ha-card {
  padding: 16px;
  color: var(--primary-text-color);
  --hw-accent: #ff7a3d;
  --hw-accent-soft: #ffb15c;
  --hw-accent-dim: rgba(255, 122, 61, 0.14);
  --hw-muted: var(--secondary-text-color, #8b949e);
  --hw-divider: var(--divider-color, rgba(127, 127, 127, 0.22));
  --hw-tile-bg: var(--secondary-background-color, rgba(127, 127, 127, 0.08));
}

.hw-body {
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* ── Kopfzeile ─────────────────────────────────────────────── */
.hw-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.hw-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1.05em;
  font-weight: 600;
  letter-spacing: 0.01em;
  min-width: 0;
}

.hw-title span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hw-flame {
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  fill: var(--hw-muted);
  transition: fill 0.4s ease, filter 0.4s ease;
}

.hw-flame.on {
  fill: var(--hw-accent);
  filter: drop-shadow(0 0 6px rgba(255, 122, 61, 0.45));
  animation: hw-flicker 1.6s ease-in-out infinite;
}

@keyframes hw-flicker {
  0%, 100% { transform: scale(1); opacity: 0.95; }
  30%      { transform: scale(1.07); opacity: 1; }
  60%      { transform: scale(0.97); opacity: 0.88; }
}

.hw-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  padding: 4px 11px;
  border-radius: 999px;
  font-size: 0.78em;
  font-weight: 600;
  line-height: 1.2;
  background: var(--hw-tile-bg);
  color: var(--hw-muted);
  white-space: nowrap;
  transition: background 0.25s ease, color 0.25s ease;
}

.hw-chip .hw-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
}

.hw-chip.on {
  background: var(--hw-accent-dim);
  color: var(--hw-accent);
}

.hw-chip.on .hw-dot {
  animation: hw-pulse 1.6s ease-in-out infinite;
}

.hw-chip.offline {
  background: var(--error-color, #f44336);
  color: #fff;
}

@keyframes hw-pulse {
  0%, 100% { opacity: 1; }
  50%      { opacity: 0.35; }
}

/* ── Geräte-Umschalter ─────────────────────────────────────── */
.hw-device-picker {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.hw-device {
  font: inherit;
  font-size: 0.8em;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 999px;
  border: 1px solid var(--hw-divider);
  background: transparent;
  color: var(--hw-muted);
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.hw-device:hover {
  color: var(--primary-text-color);
}

.hw-device:focus-visible {
  outline: 2px solid var(--hw-accent);
  outline-offset: 2px;
}

.hw-device.active {
  background: var(--hw-accent-dim);
  border-color: transparent;
  color: var(--hw-accent);
}

/* ── Temperatur-Hero ───────────────────────────────────────── */
.hw-hero {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
}

.hw-temp-block {
  min-width: 0;
}

.hw-temp-label {
  font-size: 0.72em;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--hw-muted);
}

.hw-temp {
  display: flex;
  align-items: baseline;
  gap: 5px;
  margin-top: 2px;
}

.hw-temp-value {
  font-size: 2.4em;
  font-size: clamp(1.9rem, 11cqi, 2.7rem);
  font-weight: 700;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.hw-temp-unit {
  font-size: 1.05em;
  font-weight: 600;
  color: var(--hw-muted);
}

.hw-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
  min-width: 0;
  text-align: right;
}

.hw-sub {
  font-size: 0.78em;
  color: var(--hw-muted);
  white-space: nowrap;
}

.hw-sub strong {
  color: var(--primary-text-color);
  font-weight: 600;
}

.hw-session {
  margin-top: 2px;
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--hw-accent-dim);
  color: var(--hw-accent);
  font-size: 0.78em;
  font-weight: 600;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.hw-session strong {
  font-weight: 700;
}

/* ── Temperatur-Gauge ──────────────────────────────────────── */
.hw-gauge {
  height: 8px;
  border-radius: 999px;
  background: var(--hw-tile-bg);
  overflow: hidden;
}

.hw-gauge-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--hw-accent), var(--hw-accent-soft));
  transition: width 0.6s ease;
}

.hw-gauge-fill.hot {
  background: linear-gradient(
    90deg,
    var(--hw-accent-soft),
    var(--error-color, #f44336)
  );
}

/* ── Sektionen / Kacheln ───────────────────────────────────── */
.hw-section {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.hw-section-title {
  font-size: 0.7em;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  color: var(--hw-muted);
}

.hw-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
}

.hw-tile {
  background: var(--hw-tile-bg);
  border-radius: 12px;
  padding: 9px 10px;
  min-width: 0;
  transition: background 0.2s ease;
}

.hw-tile-label {
  font-size: 0.7em;
  font-weight: 600;
  color: var(--hw-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hw-tile-value {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  column-gap: 3px;
  margin-top: 2px;
  font-size: 1.04em;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
}

.hw-tile-num {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.hw-tile-unit {
  font-size: 0.7em;
  font-weight: 600;
  color: var(--hw-muted);
  white-space: nowrap;
}

/* ── Fußzeile (Brennstoff) ─────────────────────────────────── */
.hw-footer {
  display: flex;
  align-items: stretch;
  justify-content: space-between;
  gap: 8px;
  padding-top: 10px;
  border-top: 1px solid var(--hw-divider);
  flex-wrap: wrap;
}

.hw-fuel {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
  font-size: 0.74em;
  color: var(--hw-muted);
}

.hw-fuel strong {
  color: var(--primary-text-color);
  font-weight: 600;
  font-size: 1.08em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

/* ── Zustände: Laden / Fehler / leer ───────────────────────── */
.hw-placeholder {
  padding: 20px 4px;
  text-align: center;
  color: var(--hw-muted);
  font-size: 0.9em;
  line-height: 1.5;
}

.hw-hint {
  margin-top: 4px;
  font-size: 0.9em;
  opacity: 0.85;
}

.hw-error {
  padding: 14px 4px;
  text-align: center;
  color: var(--error-color, #f44336);
  font-size: 0.9em;
  line-height: 1.5;
}

.hw-error code {
  display: inline-block;
  margin-top: 6px;
  padding: 4px 8px;
  border-radius: 6px;
  background: var(--hw-tile-bg);
  color: var(--primary-text-color);
  font-size: 0.9em;
  white-space: normal;
  word-break: break-word;
}

/* ── Responsiv (Container-Query) ───────────────────────────── */
@container (max-width: 360px) {
  .hw-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@container (max-width: 280px) {
  .hw-hero {
    flex-direction: column;
    align-items: flex-start;
  }

  .hw-meta {
    align-items: flex-start;
    text-align: left;
  }

  .hw-footer {
    flex-direction: column;
    gap: 4px;
  }

  .hw-fuel {
    flex-direction: row;
    justify-content: space-between;
    gap: 8px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hw-flame.on,
  .hw-chip.on .hw-dot {
    animation: none;
  }

  .hw-flame,
  .hw-chip,
  .hw-device,
  .hw-tile,
  .hw-gauge-fill {
    transition: none;
  }
}
`, Wl = "heizungswaechter-card";
window.customCards = window.customCards || [];
window.customCards.some((k) => k.type === Wl) || window.customCards.push({
  type: Wl,
  name: "HeizungsWächter",
  description: "Heizungs-Monitor: Brenner-Status, Ofenrohr-Temperatur, Laufzeit, Verbrauch, Kosten und Taktungen",
  preview: !0
});
class $u extends HTMLElement {
  constructor() {
    super(), this._hass = null, this._config = {}, this._shadow = null, this._reactRoot = null, this._entityIds = /* @__PURE__ */ new Set(), this._frame = null, this._onEntities = this._onEntities.bind(this);
  }
  set hass(E) {
    const h = this._hass;
    if (this._hass = E, !!this._reactRoot) {
      if (!h) {
        this._renderNow();
        return;
      }
      (h.connected !== E.connected || h.language !== E.language || this._statesChanged(h, E)) && this._scheduleRender();
    }
  }
  get hass() {
    return this._hass;
  }
  _statesChanged(E, h) {
    if (this._entityIds.size === 0) return !1;
    const $ = E.states || {}, se = h.states || {};
    for (const me of this._entityIds)
      if ($[me] !== se[me]) return !0;
    return !1;
  }
  _onEntities(E) {
    this._entityIds = new Set(E || []), this._hass && this._scheduleRender();
  }
  setConfig(E) {
    const h = typeof E == "string" ? JSON.parse(E) : E;
    this._config = h && typeof h == "object" ? h : {}, this._mount(), this._renderNow();
  }
  connectedCallback() {
    this._reactRoot || this._mount(), this._hass && this._renderNow();
  }
  disconnectedCallback() {
    this._frame !== null && (typeof cancelAnimationFrame == "function" ? cancelAnimationFrame(this._frame) : clearTimeout(this._frame), this._frame = null);
  }
  _mount() {
    if (this._reactRoot) return;
    this._shadow = this.attachShadow({ mode: "open" });
    const E = document.createElement("style");
    E.textContent = nd, this._shadow.appendChild(E);
    const h = document.createElement("div");
    this._shadow.appendChild(h), this._reactRoot = Wf.createRoot(h);
  }
  _scheduleRender() {
    if (this._frame !== null) return;
    const E = () => {
      this._frame = null, this._renderNow();
    };
    typeof requestAnimationFrame == "function" ? this._frame = requestAnimationFrame(E) : this._frame = setTimeout(E, 0);
  }
  _renderNow() {
    !this._reactRoot || !this._hass || this._reactRoot.render(
      Uf.createElement(td, {
        hass: this._hass,
        config: this._config,
        onEntities: this._onEntities
      })
    );
  }
  getCardSize() {
    return 7;
  }
  // Sowohl statisch als auch am Objekt: je nach HA-Version fragt der
  // Sections-Editor die Klassen- oder Objektmethode ab.
  static getGridOptions() {
    return { columns: 6, min_columns: 4, rows: 8, min_rows: 7 };
  }
  getGridOptions() {
    return $u.getGridOptions();
  }
  static getStubConfig() {
    return {};
  }
}
customElements.get(Wl) || customElements.define(Wl, $u);
