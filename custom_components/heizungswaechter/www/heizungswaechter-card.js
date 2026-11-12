function Of(C) {
  return C && C.__esModule && Object.prototype.hasOwnProperty.call(C, "default") ? C.default : C;
}
var zi = { exports: {} }, I = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Na;
function Df() {
  if (Na) return I;
  Na = 1;
  var C = Symbol.for("react.element"), L = Symbol.for("react.portal"), h = Symbol.for("react.fragment"), ge = Symbol.for("react.strict_mode"), pe = Symbol.for("react.profiler"), xe = Symbol.for("react.provider"), K = Symbol.for("react.context"), te = Symbol.for("react.forward_ref"), A = Symbol.for("react.suspense"), fe = Symbol.for("react.memo"), le = Symbol.for("react.lazy"), U = Symbol.iterator;
  function b(c) {
    return c === null || typeof c != "object" ? null : (c = U && c[U] || c["@@iterator"], typeof c == "function" ? c : null);
  }
  var je = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, Y = Object.assign, q = {};
  function G(c, m, D) {
    this.props = c, this.context = m, this.refs = q, this.updater = D || je;
  }
  G.prototype.isReactComponent = {}, G.prototype.setState = function(c, m) {
    if (typeof c != "object" && typeof c != "function" && c != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, c, m, "setState");
  }, G.prototype.forceUpdate = function(c) {
    this.updater.enqueueForceUpdate(this, c, "forceUpdate");
  };
  function X() {
  }
  X.prototype = G.prototype;
  function rt(c, m, D) {
    this.props = c, this.context = m, this.refs = q, this.updater = D || je;
  }
  var Ve = rt.prototype = new X();
  Ve.constructor = rt, Y(Ve, G.prototype), Ve.isPureReactComponent = !0;
  var _e = Array.isArray, he = Object.prototype.hasOwnProperty, Ee = { current: null }, ne = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Ue(c, m, D) {
    var F, $ = {}, B = null, Z = null;
    if (m != null) for (F in m.ref !== void 0 && (Z = m.ref), m.key !== void 0 && (B = "" + m.key), m) he.call(m, F) && !ne.hasOwnProperty(F) && ($[F] = m[F]);
    var W = arguments.length - 2;
    if (W === 1) $.children = D;
    else if (1 < W) {
      for (var ee = Array(W), $e = 0; $e < W; $e++) ee[$e] = arguments[$e + 2];
      $.children = ee;
    }
    if (c && c.defaultProps) for (F in W = c.defaultProps, W) $[F] === void 0 && ($[F] = W[F]);
    return { $$typeof: C, type: c, key: B, ref: Z, props: $, _owner: Ee.current };
  }
  function Ze(c, m) {
    return { $$typeof: C, type: c.type, key: m, ref: c.ref, props: c.props, _owner: c._owner };
  }
  function ft(c) {
    return typeof c == "object" && c !== null && c.$$typeof === C;
  }
  function Je(c) {
    var m = { "=": "=0", ":": "=2" };
    return "$" + c.replace(/[=:]/g, function(D) {
      return m[D];
    });
  }
  var qe = /\/+/g;
  function Pe(c, m) {
    return typeof c == "object" && c !== null && c.key != null ? Je("" + c.key) : m.toString(36);
  }
  function Te(c, m, D, F, $) {
    var B = typeof c;
    (B === "undefined" || B === "boolean") && (c = null);
    var Z = !1;
    if (c === null) Z = !0;
    else switch (B) {
      case "string":
      case "number":
        Z = !0;
        break;
      case "object":
        switch (c.$$typeof) {
          case C:
          case L:
            Z = !0;
        }
    }
    if (Z) return Z = c, $ = $(Z), c = F === "" ? "." + Pe(Z, 0) : F, _e($) ? (D = "", c != null && (D = c.replace(qe, "$&/") + "/"), Te($, m, D, "", function($e) {
      return $e;
    })) : $ != null && (ft($) && ($ = Ze($, D + (!$.key || Z && Z.key === $.key ? "" : ("" + $.key).replace(qe, "$&/") + "/") + c)), m.push($)), 1;
    if (Z = 0, F = F === "" ? "." : F + ":", _e(c)) for (var W = 0; W < c.length; W++) {
      B = c[W];
      var ee = F + Pe(B, W);
      Z += Te(B, m, D, ee, $);
    }
    else if (ee = b(c), typeof ee == "function") for (c = ee.call(c), W = 0; !(B = c.next()).done; ) B = B.value, ee = F + Pe(B, W++), Z += Te(B, m, D, ee, $);
    else if (B === "object") throw m = String(c), Error("Objects are not valid as a React child (found: " + (m === "[object Object]" ? "object with keys {" + Object.keys(c).join(", ") + "}" : m) + "). If you meant to render a collection of children, use an array instead.");
    return Z;
  }
  function He(c, m, D) {
    if (c == null) return c;
    var F = [], $ = 0;
    return Te(c, F, "", "", function(B) {
      return m.call(D, B, $++);
    }), F;
  }
  function Re(c) {
    if (c._status === -1) {
      var m = c._result;
      m = m(), m.then(function(D) {
        (c._status === 0 || c._status === -1) && (c._status = 1, c._result = D);
      }, function(D) {
        (c._status === 0 || c._status === -1) && (c._status = 2, c._result = D);
      }), c._status === -1 && (c._status = 0, c._result = m);
    }
    if (c._status === 1) return c._result.default;
    throw c._result;
  }
  var ue = { current: null }, k = { transition: null }, P = { ReactCurrentDispatcher: ue, ReactCurrentBatchConfig: k, ReactCurrentOwner: Ee };
  function x() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return I.Children = { map: He, forEach: function(c, m, D) {
    He(c, function() {
      m.apply(this, arguments);
    }, D);
  }, count: function(c) {
    var m = 0;
    return He(c, function() {
      m++;
    }), m;
  }, toArray: function(c) {
    return He(c, function(m) {
      return m;
    }) || [];
  }, only: function(c) {
    if (!ft(c)) throw Error("React.Children.only expected to receive a single React element child.");
    return c;
  } }, I.Component = G, I.Fragment = h, I.Profiler = pe, I.PureComponent = rt, I.StrictMode = ge, I.Suspense = A, I.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = P, I.act = x, I.cloneElement = function(c, m, D) {
    if (c == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + c + ".");
    var F = Y({}, c.props), $ = c.key, B = c.ref, Z = c._owner;
    if (m != null) {
      if (m.ref !== void 0 && (B = m.ref, Z = Ee.current), m.key !== void 0 && ($ = "" + m.key), c.type && c.type.defaultProps) var W = c.type.defaultProps;
      for (ee in m) he.call(m, ee) && !ne.hasOwnProperty(ee) && (F[ee] = m[ee] === void 0 && W !== void 0 ? W[ee] : m[ee]);
    }
    var ee = arguments.length - 2;
    if (ee === 1) F.children = D;
    else if (1 < ee) {
      W = Array(ee);
      for (var $e = 0; $e < ee; $e++) W[$e] = arguments[$e + 2];
      F.children = W;
    }
    return { $$typeof: C, type: c.type, key: $, ref: B, props: F, _owner: Z };
  }, I.createContext = function(c) {
    return c = { $$typeof: K, _currentValue: c, _currentValue2: c, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, c.Provider = { $$typeof: xe, _context: c }, c.Consumer = c;
  }, I.createElement = Ue, I.createFactory = function(c) {
    var m = Ue.bind(null, c);
    return m.type = c, m;
  }, I.createRef = function() {
    return { current: null };
  }, I.forwardRef = function(c) {
    return { $$typeof: te, render: c };
  }, I.isValidElement = ft, I.lazy = function(c) {
    return { $$typeof: le, _payload: { _status: -1, _result: c }, _init: Re };
  }, I.memo = function(c, m) {
    return { $$typeof: fe, type: c, compare: m === void 0 ? null : m };
  }, I.startTransition = function(c) {
    var m = k.transition;
    k.transition = {};
    try {
      c();
    } finally {
      k.transition = m;
    }
  }, I.unstable_act = x, I.useCallback = function(c, m) {
    return ue.current.useCallback(c, m);
  }, I.useContext = function(c) {
    return ue.current.useContext(c);
  }, I.useDebugValue = function() {
  }, I.useDeferredValue = function(c) {
    return ue.current.useDeferredValue(c);
  }, I.useEffect = function(c, m) {
    return ue.current.useEffect(c, m);
  }, I.useId = function() {
    return ue.current.useId();
  }, I.useImperativeHandle = function(c, m, D) {
    return ue.current.useImperativeHandle(c, m, D);
  }, I.useInsertionEffect = function(c, m) {
    return ue.current.useInsertionEffect(c, m);
  }, I.useLayoutEffect = function(c, m) {
    return ue.current.useLayoutEffect(c, m);
  }, I.useMemo = function(c, m) {
    return ue.current.useMemo(c, m);
  }, I.useReducer = function(c, m, D) {
    return ue.current.useReducer(c, m, D);
  }, I.useRef = function(c) {
    return ue.current.useRef(c);
  }, I.useState = function(c) {
    return ue.current.useState(c);
  }, I.useSyncExternalStore = function(c, m, D) {
    return ue.current.useSyncExternalStore(c, m, D);
  }, I.useTransition = function() {
    return ue.current.useTransition();
  }, I.version = "18.3.1", I;
}
var za;
function ji() {
  return za || (za = 1, zi.exports = Df()), zi.exports;
}
var ct = ji();
const Ff = /* @__PURE__ */ Of(ct);
var Il = {}, Pi = { exports: {} }, Xe = {}, Ti = { exports: {} }, Ri = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Pa;
function If() {
  return Pa || (Pa = 1, (function(C) {
    function L(k, P) {
      var x = k.length;
      k.push(P);
      e: for (; 0 < x; ) {
        var c = x - 1 >>> 1, m = k[c];
        if (0 < pe(m, P)) k[c] = P, k[x] = m, x = c;
        else break e;
      }
    }
    function h(k) {
      return k.length === 0 ? null : k[0];
    }
    function ge(k) {
      if (k.length === 0) return null;
      var P = k[0], x = k.pop();
      if (x !== P) {
        k[0] = x;
        e: for (var c = 0, m = k.length, D = m >>> 1; c < D; ) {
          var F = 2 * (c + 1) - 1, $ = k[F], B = F + 1, Z = k[B];
          if (0 > pe($, x)) B < m && 0 > pe(Z, $) ? (k[c] = Z, k[B] = x, c = B) : (k[c] = $, k[F] = x, c = F);
          else if (B < m && 0 > pe(Z, x)) k[c] = Z, k[B] = x, c = B;
          else break e;
        }
      }
      return P;
    }
    function pe(k, P) {
      var x = k.sortIndex - P.sortIndex;
      return x !== 0 ? x : k.id - P.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var xe = performance;
      C.unstable_now = function() {
        return xe.now();
      };
    } else {
      var K = Date, te = K.now();
      C.unstable_now = function() {
        return K.now() - te;
      };
    }
    var A = [], fe = [], le = 1, U = null, b = 3, je = !1, Y = !1, q = !1, G = typeof setTimeout == "function" ? setTimeout : null, X = typeof clearTimeout == "function" ? clearTimeout : null, rt = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function Ve(k) {
      for (var P = h(fe); P !== null; ) {
        if (P.callback === null) ge(fe);
        else if (P.startTime <= k) ge(fe), P.sortIndex = P.expirationTime, L(A, P);
        else break;
        P = h(fe);
      }
    }
    function _e(k) {
      if (q = !1, Ve(k), !Y) if (h(A) !== null) Y = !0, Re(he);
      else {
        var P = h(fe);
        P !== null && ue(_e, P.startTime - k);
      }
    }
    function he(k, P) {
      Y = !1, q && (q = !1, X(Ue), Ue = -1), je = !0;
      var x = b;
      try {
        for (Ve(P), U = h(A); U !== null && (!(U.expirationTime > P) || k && !Je()); ) {
          var c = U.callback;
          if (typeof c == "function") {
            U.callback = null, b = U.priorityLevel;
            var m = c(U.expirationTime <= P);
            P = C.unstable_now(), typeof m == "function" ? U.callback = m : U === h(A) && ge(A), Ve(P);
          } else ge(A);
          U = h(A);
        }
        if (U !== null) var D = !0;
        else {
          var F = h(fe);
          F !== null && ue(_e, F.startTime - P), D = !1;
        }
        return D;
      } finally {
        U = null, b = x, je = !1;
      }
    }
    var Ee = !1, ne = null, Ue = -1, Ze = 5, ft = -1;
    function Je() {
      return !(C.unstable_now() - ft < Ze);
    }
    function qe() {
      if (ne !== null) {
        var k = C.unstable_now();
        ft = k;
        var P = !0;
        try {
          P = ne(!0, k);
        } finally {
          P ? Pe() : (Ee = !1, ne = null);
        }
      } else Ee = !1;
    }
    var Pe;
    if (typeof rt == "function") Pe = function() {
      rt(qe);
    };
    else if (typeof MessageChannel < "u") {
      var Te = new MessageChannel(), He = Te.port2;
      Te.port1.onmessage = qe, Pe = function() {
        He.postMessage(null);
      };
    } else Pe = function() {
      G(qe, 0);
    };
    function Re(k) {
      ne = k, Ee || (Ee = !0, Pe());
    }
    function ue(k, P) {
      Ue = G(function() {
        k(C.unstable_now());
      }, P);
    }
    C.unstable_IdlePriority = 5, C.unstable_ImmediatePriority = 1, C.unstable_LowPriority = 4, C.unstable_NormalPriority = 3, C.unstable_Profiling = null, C.unstable_UserBlockingPriority = 2, C.unstable_cancelCallback = function(k) {
      k.callback = null;
    }, C.unstable_continueExecution = function() {
      Y || je || (Y = !0, Re(he));
    }, C.unstable_forceFrameRate = function(k) {
      0 > k || 125 < k ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Ze = 0 < k ? Math.floor(1e3 / k) : 5;
    }, C.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, C.unstable_getFirstCallbackNode = function() {
      return h(A);
    }, C.unstable_next = function(k) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var P = 3;
          break;
        default:
          P = b;
      }
      var x = b;
      b = P;
      try {
        return k();
      } finally {
        b = x;
      }
    }, C.unstable_pauseExecution = function() {
    }, C.unstable_requestPaint = function() {
    }, C.unstable_runWithPriority = function(k, P) {
      switch (k) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          k = 3;
      }
      var x = b;
      b = k;
      try {
        return P();
      } finally {
        b = x;
      }
    }, C.unstable_scheduleCallback = function(k, P, x) {
      var c = C.unstable_now();
      switch (typeof x == "object" && x !== null ? (x = x.delay, x = typeof x == "number" && 0 < x ? c + x : c) : x = c, k) {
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
      return m = x + m, k = { id: le++, callback: P, priorityLevel: k, startTime: x, expirationTime: m, sortIndex: -1 }, x > c ? (k.sortIndex = x, L(fe, k), h(A) === null && k === h(fe) && (q ? (X(Ue), Ue = -1) : q = !0, ue(_e, x - c))) : (k.sortIndex = m, L(A, k), Y || je || (Y = !0, Re(he))), k;
    }, C.unstable_shouldYield = Je, C.unstable_wrapCallback = function(k) {
      var P = b;
      return function() {
        var x = b;
        b = P;
        try {
          return k.apply(this, arguments);
        } finally {
          b = x;
        }
      };
    };
  })(Ri)), Ri;
}
var Ta;
function Uf() {
  return Ta || (Ta = 1, Ti.exports = If()), Ti.exports;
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
var Ra;
function $f() {
  if (Ra) return Xe;
  Ra = 1;
  var C = ji(), L = Uf();
  function h(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var ge = /* @__PURE__ */ new Set(), pe = {};
  function xe(e, t) {
    K(e, t), K(e + "Capture", t);
  }
  function K(e, t) {
    for (pe[e] = t, e = 0; e < t.length; e++) ge.add(t[e]);
  }
  var te = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), A = Object.prototype.hasOwnProperty, fe = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, le = {}, U = {};
  function b(e) {
    return A.call(U, e) ? !0 : A.call(le, e) ? !1 : fe.test(e) ? U[e] = !0 : (le[e] = !0, !1);
  }
  function je(e, t, n, r) {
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
  function Y(e, t, n, r) {
    if (t === null || typeof t > "u" || je(e, t, n, r)) return !0;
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
  function q(e, t, n, r, l, u, i) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = u, this.removeEmptyString = i;
  }
  var G = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    G[e] = new q(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    G[t] = new q(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    G[e] = new q(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    G[e] = new q(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    G[e] = new q(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    G[e] = new q(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    G[e] = new q(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    G[e] = new q(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    G[e] = new q(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var X = /[\-:]([a-z])/g;
  function rt(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      X,
      rt
    );
    G[t] = new q(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(X, rt);
    G[t] = new q(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(X, rt);
    G[t] = new q(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    G[e] = new q(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), G.xlinkHref = new q("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    G[e] = new q(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function Ve(e, t, n, r) {
    var l = G.hasOwnProperty(t) ? G[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Y(t, n, l, r) && (n = null), r || l === null ? b(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var _e = C.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, he = Symbol.for("react.element"), Ee = Symbol.for("react.portal"), ne = Symbol.for("react.fragment"), Ue = Symbol.for("react.strict_mode"), Ze = Symbol.for("react.profiler"), ft = Symbol.for("react.provider"), Je = Symbol.for("react.context"), qe = Symbol.for("react.forward_ref"), Pe = Symbol.for("react.suspense"), Te = Symbol.for("react.suspense_list"), He = Symbol.for("react.memo"), Re = Symbol.for("react.lazy"), ue = Symbol.for("react.offscreen"), k = Symbol.iterator;
  function P(e) {
    return e === null || typeof e != "object" ? null : (e = k && e[k] || e["@@iterator"], typeof e == "function" ? e : null);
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
  var D = !1;
  function F(e, t) {
    if (!e || D) return "";
    D = !0;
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
`), u = r.stack.split(`
`), i = l.length - 1, o = u.length - 1; 1 <= i && 0 <= o && l[i] !== u[o]; ) o--;
        for (; 1 <= i && 0 <= o; i--, o--) if (l[i] !== u[o]) {
          if (i !== 1 || o !== 1)
            do
              if (i--, o--, 0 > o || l[i] !== u[o]) {
                var s = `
` + l[i].replace(" at new ", " at ");
                return e.displayName && s.includes("<anonymous>") && (s = s.replace("<anonymous>", e.displayName)), s;
              }
            while (1 <= i && 0 <= o);
          break;
        }
      }
    } finally {
      D = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? m(e) : "";
  }
  function $(e) {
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
        return e = F(e.type, !1), e;
      case 11:
        return e = F(e.type.render, !1), e;
      case 1:
        return e = F(e.type, !0), e;
      default:
        return "";
    }
  }
  function B(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ne:
        return "Fragment";
      case Ee:
        return "Portal";
      case Ze:
        return "Profiler";
      case Ue:
        return "StrictMode";
      case Pe:
        return "Suspense";
      case Te:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case Je:
        return (e.displayName || "Context") + ".Consumer";
      case ft:
        return (e._context.displayName || "Context") + ".Provider";
      case qe:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case He:
        return t = e.displayName || null, t !== null ? t : B(e.type) || "Memo";
      case Re:
        t = e._payload, e = e._init;
        try {
          return B(e(t));
        } catch {
        }
    }
    return null;
  }
  function Z(e) {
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
        return B(t);
      case 8:
        return t === Ue ? "StrictMode" : "Mode";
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
  function W(e) {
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
  function ee(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function $e(e) {
    var t = ee(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get, u = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(i) {
        r = "" + i, u.call(this, i);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(i) {
        r = "" + i;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function qt(e) {
    e._valueTracker || (e._valueTracker = $e(e));
  }
  function Un(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = ee(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function bt(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function $n(e, t) {
    var n = t.checked;
    return x({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function Nr(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = W(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function zr(e, t) {
    t = t.checked, t != null && Ve(e, "checked", t, !1);
  }
  function An(e, t) {
    zr(e, t);
    var n = W(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? O(e, t.type, n) : t.hasOwnProperty("defaultValue") && O(e, t.type, W(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Pr(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function O(e, t, n) {
    (t !== "number" || bt(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var V = Array.isArray;
  function me(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + W(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, r && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function dt(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(h(91));
    return x({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Di(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(h(92));
        if (V(n)) {
          if (1 < n.length) throw Error(h(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: W(n) };
  }
  function Fi(e, t) {
    var n = W(t.value), r = W(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function Ii(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Ui(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Ul(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Ui(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Tr, $i = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (Tr = Tr || document.createElement("div"), Tr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Tr.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Bn(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Vn = {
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
  }, Ia = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Vn).forEach(function(e) {
    Ia.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Vn[t] = Vn[e];
    });
  });
  function Ai(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Vn.hasOwnProperty(e) && Vn[e] ? ("" + t).trim() : t + "px";
  }
  function Bi(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = Ai(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var Ua = x({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function $l(e, t) {
    if (t) {
      if (Ua[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(h(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(h(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(h(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(h(62));
    }
  }
  function Al(e, t) {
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
  var Bl = null;
  function Vl(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Hl = null, hn = null, mn = null;
  function Vi(e) {
    if (e = cr(e)) {
      if (typeof Hl != "function") throw Error(h(280));
      var t = e.stateNode;
      t && (t = qr(t), Hl(e.stateNode, e.type, t));
    }
  }
  function Hi(e) {
    hn ? mn ? mn.push(e) : mn = [e] : hn = e;
  }
  function Wi() {
    if (hn) {
      var e = hn, t = mn;
      if (mn = hn = null, Vi(e), t) for (e = 0; e < t.length; e++) Vi(t[e]);
    }
  }
  function Qi(e, t) {
    return e(t);
  }
  function Ki() {
  }
  var Wl = !1;
  function Yi(e, t, n) {
    if (Wl) return e(t, n);
    Wl = !0;
    try {
      return Qi(e, t, n);
    } finally {
      Wl = !1, (hn !== null || mn !== null) && (Ki(), Wi());
    }
  }
  function Hn(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = qr(n);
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
  var Ql = !1;
  if (te) try {
    var Wn = {};
    Object.defineProperty(Wn, "passive", { get: function() {
      Ql = !0;
    } }), window.addEventListener("test", Wn, Wn), window.removeEventListener("test", Wn, Wn);
  } catch {
    Ql = !1;
  }
  function $a(e, t, n, r, l, u, i, o, s) {
    var p = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, p);
    } catch (y) {
      this.onError(y);
    }
  }
  var Qn = !1, Rr = null, Lr = !1, Kl = null, Aa = { onError: function(e) {
    Qn = !0, Rr = e;
  } };
  function Ba(e, t, n, r, l, u, i, o, s) {
    Qn = !1, Rr = null, $a.apply(Aa, arguments);
  }
  function Va(e, t, n, r, l, u, i, o, s) {
    if (Ba.apply(this, arguments), Qn) {
      if (Qn) {
        var p = Rr;
        Qn = !1, Rr = null;
      } else throw Error(h(198));
      Lr || (Lr = !0, Kl = p);
    }
  }
  function en(e) {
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
  function Gi(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Xi(e) {
    if (en(e) !== e) throw Error(h(188));
  }
  function Ha(e) {
    var t = e.alternate;
    if (!t) {
      if (t = en(e), t === null) throw Error(h(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var u = l.alternate;
      if (u === null) {
        if (r = l.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (l.child === u.child) {
        for (u = l.child; u; ) {
          if (u === n) return Xi(l), e;
          if (u === r) return Xi(l), t;
          u = u.sibling;
        }
        throw Error(h(188));
      }
      if (n.return !== r.return) n = l, r = u;
      else {
        for (var i = !1, o = l.child; o; ) {
          if (o === n) {
            i = !0, n = l, r = u;
            break;
          }
          if (o === r) {
            i = !0, r = l, n = u;
            break;
          }
          o = o.sibling;
        }
        if (!i) {
          for (o = u.child; o; ) {
            if (o === n) {
              i = !0, n = u, r = l;
              break;
            }
            if (o === r) {
              i = !0, r = u, n = l;
              break;
            }
            o = o.sibling;
          }
          if (!i) throw Error(h(189));
        }
      }
      if (n.alternate !== r) throw Error(h(190));
    }
    if (n.tag !== 3) throw Error(h(188));
    return n.stateNode.current === n ? e : t;
  }
  function Zi(e) {
    return e = Ha(e), e !== null ? Ji(e) : null;
  }
  function Ji(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Ji(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var qi = L.unstable_scheduleCallback, bi = L.unstable_cancelCallback, Wa = L.unstable_shouldYield, Qa = L.unstable_requestPaint, ve = L.unstable_now, Ka = L.unstable_getCurrentPriorityLevel, Yl = L.unstable_ImmediatePriority, eo = L.unstable_UserBlockingPriority, Mr = L.unstable_NormalPriority, Ya = L.unstable_LowPriority, to = L.unstable_IdlePriority, jr = null, kt = null;
  function Ga(e) {
    if (kt && typeof kt.onCommitFiberRoot == "function") try {
      kt.onCommitFiberRoot(jr, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var pt = Math.clz32 ? Math.clz32 : Ja, Xa = Math.log, Za = Math.LN2;
  function Ja(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Xa(e) / Za | 0) | 0;
  }
  var Or = 64, Dr = 4194304;
  function Kn(e) {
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
  function Fr(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, u = e.pingedLanes, i = n & 268435455;
    if (i !== 0) {
      var o = i & ~l;
      o !== 0 ? r = Kn(o) : (u &= i, u !== 0 && (r = Kn(u)));
    } else i = n & ~l, i !== 0 ? r = Kn(i) : u !== 0 && (r = Kn(u));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, u = t & -t, l >= u || l === 16 && (u & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - pt(t), l = 1 << n, r |= e[n], t &= ~l;
    return r;
  }
  function qa(e, t) {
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
  function ba(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, u = e.pendingLanes; 0 < u; ) {
      var i = 31 - pt(u), o = 1 << i, s = l[i];
      s === -1 ? ((o & n) === 0 || (o & r) !== 0) && (l[i] = qa(o, t)) : s <= t && (e.expiredLanes |= o), u &= ~o;
    }
  }
  function Gl(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function no() {
    var e = Or;
    return Or <<= 1, (Or & 4194240) === 0 && (Or = 64), e;
  }
  function Xl(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Yn(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - pt(t), e[t] = n;
  }
  function ec(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - pt(n), u = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~u;
    }
  }
  function Zl(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - pt(n), l = 1 << r;
      l & t | e[r] & t && (e[r] |= t), n &= ~l;
    }
  }
  var J = 0;
  function ro(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var lo, Jl, uo, io, oo, ql = !1, Ir = [], jt = null, Ot = null, Dt = null, Gn = /* @__PURE__ */ new Map(), Xn = /* @__PURE__ */ new Map(), Ft = [], tc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function so(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        jt = null;
        break;
      case "dragenter":
      case "dragleave":
        Ot = null;
        break;
      case "mouseover":
      case "mouseout":
        Dt = null;
        break;
      case "pointerover":
      case "pointerout":
        Gn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Xn.delete(t.pointerId);
    }
  }
  function Zn(e, t, n, r, l, u) {
    return e === null || e.nativeEvent !== u ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: u, targetContainers: [l] }, t !== null && (t = cr(t), t !== null && Jl(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function nc(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return jt = Zn(jt, e, t, n, r, l), !0;
      case "dragenter":
        return Ot = Zn(Ot, e, t, n, r, l), !0;
      case "mouseover":
        return Dt = Zn(Dt, e, t, n, r, l), !0;
      case "pointerover":
        var u = l.pointerId;
        return Gn.set(u, Zn(Gn.get(u) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return u = l.pointerId, Xn.set(u, Zn(Xn.get(u) || null, e, t, n, r, l)), !0;
    }
    return !1;
  }
  function ao(e) {
    var t = tn(e.target);
    if (t !== null) {
      var n = en(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Gi(n), t !== null) {
            e.blockedOn = t, oo(e.priority, function() {
              uo(n);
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
  function Ur(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = eu(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        Bl = r, n.target.dispatchEvent(r), Bl = null;
      } else return t = cr(n), t !== null && Jl(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function co(e, t, n) {
    Ur(e) && n.delete(t);
  }
  function rc() {
    ql = !1, jt !== null && Ur(jt) && (jt = null), Ot !== null && Ur(Ot) && (Ot = null), Dt !== null && Ur(Dt) && (Dt = null), Gn.forEach(co), Xn.forEach(co);
  }
  function Jn(e, t) {
    e.blockedOn === t && (e.blockedOn = null, ql || (ql = !0, L.unstable_scheduleCallback(L.unstable_NormalPriority, rc)));
  }
  function qn(e) {
    function t(l) {
      return Jn(l, e);
    }
    if (0 < Ir.length) {
      Jn(Ir[0], e);
      for (var n = 1; n < Ir.length; n++) {
        var r = Ir[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (jt !== null && Jn(jt, e), Ot !== null && Jn(Ot, e), Dt !== null && Jn(Dt, e), Gn.forEach(t), Xn.forEach(t), n = 0; n < Ft.length; n++) r = Ft[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Ft.length && (n = Ft[0], n.blockedOn === null); ) ao(n), n.blockedOn === null && Ft.shift();
  }
  var vn = _e.ReactCurrentBatchConfig, $r = !0;
  function lc(e, t, n, r) {
    var l = J, u = vn.transition;
    vn.transition = null;
    try {
      J = 1, bl(e, t, n, r);
    } finally {
      J = l, vn.transition = u;
    }
  }
  function uc(e, t, n, r) {
    var l = J, u = vn.transition;
    vn.transition = null;
    try {
      J = 4, bl(e, t, n, r);
    } finally {
      J = l, vn.transition = u;
    }
  }
  function bl(e, t, n, r) {
    if ($r) {
      var l = eu(e, t, n, r);
      if (l === null) yu(e, t, r, Ar, n), so(e, r);
      else if (nc(l, e, t, n, r)) r.stopPropagation();
      else if (so(e, r), t & 4 && -1 < tc.indexOf(e)) {
        for (; l !== null; ) {
          var u = cr(l);
          if (u !== null && lo(u), u = eu(e, t, n, r), u === null && yu(e, t, r, Ar, n), u === l) break;
          l = u;
        }
        l !== null && r.stopPropagation();
      } else yu(e, t, r, null, n);
    }
  }
  var Ar = null;
  function eu(e, t, n, r) {
    if (Ar = null, e = Vl(r), e = tn(e), e !== null) if (t = en(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Gi(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Ar = e, null;
  }
  function fo(e) {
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
        switch (Ka()) {
          case Yl:
            return 1;
          case eo:
            return 4;
          case Mr:
          case Ya:
            return 16;
          case to:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var It = null, tu = null, Br = null;
  function po() {
    if (Br) return Br;
    var e, t = tu, n = t.length, r, l = "value" in It ? It.value : It.textContent, u = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var i = n - e;
    for (r = 1; r <= i && t[n - r] === l[u - r]; r++) ;
    return Br = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Vr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Hr() {
    return !0;
  }
  function ho() {
    return !1;
  }
  function be(e) {
    function t(n, r, l, u, i) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var o in e) e.hasOwnProperty(o) && (n = e[o], this[o] = n ? n(u) : u[o]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Hr : ho, this.isPropagationStopped = ho, this;
    }
    return x(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Hr);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Hr);
    }, persist: function() {
    }, isPersistent: Hr }), t;
  }
  var yn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, nu = be(yn), bn = x({}, yn, { view: 0, detail: 0 }), ic = be(bn), ru, lu, er, Wr = x({}, bn, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: iu, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== er && (er && e.type === "mousemove" ? (ru = e.screenX - er.screenX, lu = e.screenY - er.screenY) : lu = ru = 0, er = e), ru);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : lu;
  } }), mo = be(Wr), oc = x({}, Wr, { dataTransfer: 0 }), sc = be(oc), ac = x({}, bn, { relatedTarget: 0 }), uu = be(ac), cc = x({}, yn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), fc = be(cc), dc = x({}, yn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), pc = be(dc), hc = x({}, yn, { data: 0 }), vo = be(hc), mc = {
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
  }, vc = {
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
  }, yc = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function gc(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = yc[e]) ? !!t[e] : !1;
  }
  function iu() {
    return gc;
  }
  var wc = x({}, bn, { key: function(e) {
    if (e.key) {
      var t = mc[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Vr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? vc[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: iu, charCode: function(e) {
    return e.type === "keypress" ? Vr(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Vr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), kc = be(wc), Sc = x({}, Wr, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), yo = be(Sc), xc = x({}, bn, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: iu }), _c = be(xc), Ec = x({}, yn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Cc = be(Ec), Nc = x({}, Wr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), zc = be(Nc), Pc = [9, 13, 27, 32], ou = te && "CompositionEvent" in window, tr = null;
  te && "documentMode" in document && (tr = document.documentMode);
  var Tc = te && "TextEvent" in window && !tr, go = te && (!ou || tr && 8 < tr && 11 >= tr), wo = " ", ko = !1;
  function So(e, t) {
    switch (e) {
      case "keyup":
        return Pc.indexOf(t.keyCode) !== -1;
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
  function xo(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var gn = !1;
  function Rc(e, t) {
    switch (e) {
      case "compositionend":
        return xo(t);
      case "keypress":
        return t.which !== 32 ? null : (ko = !0, wo);
      case "textInput":
        return e = t.data, e === wo && ko ? null : e;
      default:
        return null;
    }
  }
  function Lc(e, t) {
    if (gn) return e === "compositionend" || !ou && So(e, t) ? (e = po(), Br = tu = It = null, gn = !1, e) : null;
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
        return go && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Mc = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function _o(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Mc[e.type] : t === "textarea";
  }
  function Eo(e, t, n, r) {
    Hi(r), t = Xr(t, "onChange"), 0 < t.length && (n = new nu("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var nr = null, rr = null;
  function jc(e) {
    Vo(e, 0);
  }
  function Qr(e) {
    var t = _n(e);
    if (Un(t)) return e;
  }
  function Oc(e, t) {
    if (e === "change") return t;
  }
  var Co = !1;
  if (te) {
    var su;
    if (te) {
      var au = "oninput" in document;
      if (!au) {
        var No = document.createElement("div");
        No.setAttribute("oninput", "return;"), au = typeof No.oninput == "function";
      }
      su = au;
    } else su = !1;
    Co = su && (!document.documentMode || 9 < document.documentMode);
  }
  function zo() {
    nr && (nr.detachEvent("onpropertychange", Po), rr = nr = null);
  }
  function Po(e) {
    if (e.propertyName === "value" && Qr(rr)) {
      var t = [];
      Eo(t, rr, e, Vl(e)), Yi(jc, t);
    }
  }
  function Dc(e, t, n) {
    e === "focusin" ? (zo(), nr = t, rr = n, nr.attachEvent("onpropertychange", Po)) : e === "focusout" && zo();
  }
  function Fc(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Qr(rr);
  }
  function Ic(e, t) {
    if (e === "click") return Qr(t);
  }
  function Uc(e, t) {
    if (e === "input" || e === "change") return Qr(t);
  }
  function $c(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var ht = typeof Object.is == "function" ? Object.is : $c;
  function lr(e, t) {
    if (ht(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!A.call(t, l) || !ht(e[l], t[l])) return !1;
    }
    return !0;
  }
  function To(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Ro(e, t) {
    var n = To(e);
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
      n = To(n);
    }
  }
  function Lo(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Lo(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Mo() {
    for (var e = window, t = bt(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = bt(e.document);
    }
    return t;
  }
  function cu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Ac(e) {
    var t = Mo(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Lo(n.ownerDocument.documentElement, n)) {
      if (r !== null && cu(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, u = Math.min(r.start, l);
          r = r.end === void 0 ? u : Math.min(r.end, l), !e.extend && u > r && (l = r, r = u, u = l), l = Ro(n, u);
          var i = Ro(
            n,
            r
          );
          l && i && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== i.node || e.focusOffset !== i.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), u > r ? (e.addRange(t), e.extend(i.node, i.offset)) : (t.setEnd(i.node, i.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Bc = te && "documentMode" in document && 11 >= document.documentMode, wn = null, fu = null, ur = null, du = !1;
  function jo(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    du || wn == null || wn !== bt(r) || (r = wn, "selectionStart" in r && cu(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), ur && lr(ur, r) || (ur = r, r = Xr(fu, "onSelect"), 0 < r.length && (t = new nu("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = wn)));
  }
  function Kr(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var kn = { animationend: Kr("Animation", "AnimationEnd"), animationiteration: Kr("Animation", "AnimationIteration"), animationstart: Kr("Animation", "AnimationStart"), transitionend: Kr("Transition", "TransitionEnd") }, pu = {}, Oo = {};
  te && (Oo = document.createElement("div").style, "AnimationEvent" in window || (delete kn.animationend.animation, delete kn.animationiteration.animation, delete kn.animationstart.animation), "TransitionEvent" in window || delete kn.transitionend.transition);
  function Yr(e) {
    if (pu[e]) return pu[e];
    if (!kn[e]) return e;
    var t = kn[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Oo) return pu[e] = t[n];
    return e;
  }
  var Do = Yr("animationend"), Fo = Yr("animationiteration"), Io = Yr("animationstart"), Uo = Yr("transitionend"), $o = /* @__PURE__ */ new Map(), Ao = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Ut(e, t) {
    $o.set(e, t), xe(t, [e]);
  }
  for (var hu = 0; hu < Ao.length; hu++) {
    var mu = Ao[hu], Vc = mu.toLowerCase(), Hc = mu[0].toUpperCase() + mu.slice(1);
    Ut(Vc, "on" + Hc);
  }
  Ut(Do, "onAnimationEnd"), Ut(Fo, "onAnimationIteration"), Ut(Io, "onAnimationStart"), Ut("dblclick", "onDoubleClick"), Ut("focusin", "onFocus"), Ut("focusout", "onBlur"), Ut(Uo, "onTransitionEnd"), K("onMouseEnter", ["mouseout", "mouseover"]), K("onMouseLeave", ["mouseout", "mouseover"]), K("onPointerEnter", ["pointerout", "pointerover"]), K("onPointerLeave", ["pointerout", "pointerover"]), xe("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), xe("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), xe("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), xe("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), xe("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), xe("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var ir = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Wc = new Set("cancel close invalid load scroll toggle".split(" ").concat(ir));
  function Bo(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Va(r, t, void 0, e), e.currentTarget = null;
  }
  function Vo(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var u = void 0;
        if (t) for (var i = r.length - 1; 0 <= i; i--) {
          var o = r[i], s = o.instance, p = o.currentTarget;
          if (o = o.listener, s !== u && l.isPropagationStopped()) break e;
          Bo(l, o, p), u = s;
        }
        else for (i = 0; i < r.length; i++) {
          if (o = r[i], s = o.instance, p = o.currentTarget, o = o.listener, s !== u && l.isPropagationStopped()) break e;
          Bo(l, o, p), u = s;
        }
      }
    }
    if (Lr) throw e = Kl, Lr = !1, Kl = null, e;
  }
  function ie(e, t) {
    var n = t[_u];
    n === void 0 && (n = t[_u] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (Ho(t, e, 2, !1), n.add(r));
  }
  function vu(e, t, n) {
    var r = 0;
    t && (r |= 4), Ho(n, e, r, t);
  }
  var Gr = "_reactListening" + Math.random().toString(36).slice(2);
  function or(e) {
    if (!e[Gr]) {
      e[Gr] = !0, ge.forEach(function(n) {
        n !== "selectionchange" && (Wc.has(n) || vu(n, !1, e), vu(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Gr] || (t[Gr] = !0, vu("selectionchange", !1, t));
    }
  }
  function Ho(e, t, n, r) {
    switch (fo(t)) {
      case 1:
        var l = lc;
        break;
      case 4:
        l = uc;
        break;
      default:
        l = bl;
    }
    n = l.bind(null, t, n, e), l = void 0, !Ql || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function yu(e, t, n, r, l) {
    var u = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var i = r.tag;
      if (i === 3 || i === 4) {
        var o = r.stateNode.containerInfo;
        if (o === l || o.nodeType === 8 && o.parentNode === l) break;
        if (i === 4) for (i = r.return; i !== null; ) {
          var s = i.tag;
          if ((s === 3 || s === 4) && (s = i.stateNode.containerInfo, s === l || s.nodeType === 8 && s.parentNode === l)) return;
          i = i.return;
        }
        for (; o !== null; ) {
          if (i = tn(o), i === null) return;
          if (s = i.tag, s === 5 || s === 6) {
            r = u = i;
            continue e;
          }
          o = o.parentNode;
        }
      }
      r = r.return;
    }
    Yi(function() {
      var p = u, y = Vl(n), g = [];
      e: {
        var v = $o.get(e);
        if (v !== void 0) {
          var S = nu, E = e;
          switch (e) {
            case "keypress":
              if (Vr(n) === 0) break e;
            case "keydown":
            case "keyup":
              S = kc;
              break;
            case "focusin":
              E = "focus", S = uu;
              break;
            case "focusout":
              E = "blur", S = uu;
              break;
            case "beforeblur":
            case "afterblur":
              S = uu;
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
              S = mo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              S = sc;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              S = _c;
              break;
            case Do:
            case Fo:
            case Io:
              S = fc;
              break;
            case Uo:
              S = Cc;
              break;
            case "scroll":
              S = ic;
              break;
            case "wheel":
              S = zc;
              break;
            case "copy":
            case "cut":
            case "paste":
              S = pc;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              S = yo;
          }
          var N = (t & 4) !== 0, ye = !N && e === "scroll", f = N ? v !== null ? v + "Capture" : null : v;
          N = [];
          for (var a = p, d; a !== null; ) {
            d = a;
            var w = d.stateNode;
            if (d.tag === 5 && w !== null && (d = w, f !== null && (w = Hn(a, f), w != null && N.push(sr(a, w, d)))), ye) break;
            a = a.return;
          }
          0 < N.length && (v = new S(v, E, null, n, y), g.push({ event: v, listeners: N }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (v = e === "mouseover" || e === "pointerover", S = e === "mouseout" || e === "pointerout", v && n !== Bl && (E = n.relatedTarget || n.fromElement) && (tn(E) || E[Ct])) break e;
          if ((S || v) && (v = y.window === y ? y : (v = y.ownerDocument) ? v.defaultView || v.parentWindow : window, S ? (E = n.relatedTarget || n.toElement, S = p, E = E ? tn(E) : null, E !== null && (ye = en(E), E !== ye || E.tag !== 5 && E.tag !== 6) && (E = null)) : (S = null, E = p), S !== E)) {
            if (N = mo, w = "onMouseLeave", f = "onMouseEnter", a = "mouse", (e === "pointerout" || e === "pointerover") && (N = yo, w = "onPointerLeave", f = "onPointerEnter", a = "pointer"), ye = S == null ? v : _n(S), d = E == null ? v : _n(E), v = new N(w, a + "leave", S, n, y), v.target = ye, v.relatedTarget = d, w = null, tn(y) === p && (N = new N(f, a + "enter", E, n, y), N.target = d, N.relatedTarget = ye, w = N), ye = w, S && E) t: {
              for (N = S, f = E, a = 0, d = N; d; d = Sn(d)) a++;
              for (d = 0, w = f; w; w = Sn(w)) d++;
              for (; 0 < a - d; ) N = Sn(N), a--;
              for (; 0 < d - a; ) f = Sn(f), d--;
              for (; a--; ) {
                if (N === f || f !== null && N === f.alternate) break t;
                N = Sn(N), f = Sn(f);
              }
              N = null;
            }
            else N = null;
            S !== null && Wo(g, v, S, N, !1), E !== null && ye !== null && Wo(g, ye, E, N, !0);
          }
        }
        e: {
          if (v = p ? _n(p) : window, S = v.nodeName && v.nodeName.toLowerCase(), S === "select" || S === "input" && v.type === "file") var z = Oc;
          else if (_o(v)) if (Co) z = Uc;
          else {
            z = Fc;
            var T = Dc;
          }
          else (S = v.nodeName) && S.toLowerCase() === "input" && (v.type === "checkbox" || v.type === "radio") && (z = Ic);
          if (z && (z = z(e, p))) {
            Eo(g, z, n, y);
            break e;
          }
          T && T(e, v, p), e === "focusout" && (T = v._wrapperState) && T.controlled && v.type === "number" && O(v, "number", v.value);
        }
        switch (T = p ? _n(p) : window, e) {
          case "focusin":
            (_o(T) || T.contentEditable === "true") && (wn = T, fu = p, ur = null);
            break;
          case "focusout":
            ur = fu = wn = null;
            break;
          case "mousedown":
            du = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            du = !1, jo(g, n, y);
            break;
          case "selectionchange":
            if (Bc) break;
          case "keydown":
          case "keyup":
            jo(g, n, y);
        }
        var R;
        if (ou) e: {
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
        else gn ? So(e, n) && (M = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (M = "onCompositionStart");
        M && (go && n.locale !== "ko" && (gn || M !== "onCompositionStart" ? M === "onCompositionEnd" && gn && (R = po()) : (It = y, tu = "value" in It ? It.value : It.textContent, gn = !0)), T = Xr(p, M), 0 < T.length && (M = new vo(M, e, null, n, y), g.push({ event: M, listeners: T }), R ? M.data = R : (R = xo(n), R !== null && (M.data = R)))), (R = Tc ? Rc(e, n) : Lc(e, n)) && (p = Xr(p, "onBeforeInput"), 0 < p.length && (y = new vo("onBeforeInput", "beforeinput", null, n, y), g.push({ event: y, listeners: p }), y.data = R));
      }
      Vo(g, t);
    });
  }
  function sr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Xr(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, u = l.stateNode;
      l.tag === 5 && u !== null && (l = u, u = Hn(e, n), u != null && r.unshift(sr(e, u, l)), u = Hn(e, t), u != null && r.push(sr(e, u, l))), e = e.return;
    }
    return r;
  }
  function Sn(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Wo(e, t, n, r, l) {
    for (var u = t._reactName, i = []; n !== null && n !== r; ) {
      var o = n, s = o.alternate, p = o.stateNode;
      if (s !== null && s === r) break;
      o.tag === 5 && p !== null && (o = p, l ? (s = Hn(n, u), s != null && i.unshift(sr(n, s, o))) : l || (s = Hn(n, u), s != null && i.push(sr(n, s, o)))), n = n.return;
    }
    i.length !== 0 && e.push({ event: t, listeners: i });
  }
  var Qc = /\r\n?/g, Kc = /\u0000|\uFFFD/g;
  function Qo(e) {
    return (typeof e == "string" ? e : "" + e).replace(Qc, `
`).replace(Kc, "");
  }
  function Zr(e, t, n) {
    if (t = Qo(t), Qo(e) !== t && n) throw Error(h(425));
  }
  function Jr() {
  }
  var gu = null, wu = null;
  function ku(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Su = typeof setTimeout == "function" ? setTimeout : void 0, Yc = typeof clearTimeout == "function" ? clearTimeout : void 0, Ko = typeof Promise == "function" ? Promise : void 0, Gc = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ko < "u" ? function(e) {
    return Ko.resolve(null).then(e).catch(Xc);
  } : Su;
  function Xc(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function xu(e, t) {
    var n = t, r = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (r === 0) {
          e.removeChild(l), qn(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = l;
    } while (n);
    qn(t);
  }
  function $t(e) {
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
  function Yo(e) {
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
  var xn = Math.random().toString(36).slice(2), St = "__reactFiber$" + xn, ar = "__reactProps$" + xn, Ct = "__reactContainer$" + xn, _u = "__reactEvents$" + xn, Zc = "__reactListeners$" + xn, Jc = "__reactHandles$" + xn;
  function tn(e) {
    var t = e[St];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Ct] || n[St]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Yo(e); e !== null; ) {
          if (n = e[St]) return n;
          e = Yo(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function cr(e) {
    return e = e[St] || e[Ct], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function _n(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(h(33));
  }
  function qr(e) {
    return e[ar] || null;
  }
  var Eu = [], En = -1;
  function At(e) {
    return { current: e };
  }
  function oe(e) {
    0 > En || (e.current = Eu[En], Eu[En] = null, En--);
  }
  function re(e, t) {
    En++, Eu[En] = e.current, e.current = t;
  }
  var Bt = {}, Oe = At(Bt), We = At(!1), nn = Bt;
  function Cn(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Bt;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, u;
    for (u in n) l[u] = t[u];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function Qe(e) {
    return e = e.childContextTypes, e != null;
  }
  function br() {
    oe(We), oe(Oe);
  }
  function Go(e, t, n) {
    if (Oe.current !== Bt) throw Error(h(168));
    re(Oe, t), re(We, n);
  }
  function Xo(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(h(108, Z(e) || "Unknown", l));
    return x({}, n, r);
  }
  function el(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Bt, nn = Oe.current, re(Oe, e), re(We, We.current), !0;
  }
  function Zo(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(h(169));
    n ? (e = Xo(e, t, nn), r.__reactInternalMemoizedMergedChildContext = e, oe(We), oe(Oe), re(Oe, e)) : oe(We), re(We, n);
  }
  var Nt = null, tl = !1, Cu = !1;
  function Jo(e) {
    Nt === null ? Nt = [e] : Nt.push(e);
  }
  function qc(e) {
    tl = !0, Jo(e);
  }
  function Vt() {
    if (!Cu && Nt !== null) {
      Cu = !0;
      var e = 0, t = J;
      try {
        var n = Nt;
        for (J = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        Nt = null, tl = !1;
      } catch (l) {
        throw Nt !== null && (Nt = Nt.slice(e + 1)), qi(Yl, Vt), l;
      } finally {
        J = t, Cu = !1;
      }
    }
    return null;
  }
  var Nn = [], zn = 0, nl = null, rl = 0, lt = [], ut = 0, rn = null, zt = 1, Pt = "";
  function ln(e, t) {
    Nn[zn++] = rl, Nn[zn++] = nl, nl = e, rl = t;
  }
  function qo(e, t, n) {
    lt[ut++] = zt, lt[ut++] = Pt, lt[ut++] = rn, rn = e;
    var r = zt;
    e = Pt;
    var l = 32 - pt(r) - 1;
    r &= ~(1 << l), n += 1;
    var u = 32 - pt(t) + l;
    if (30 < u) {
      var i = l - l % 5;
      u = (r & (1 << i) - 1).toString(32), r >>= i, l -= i, zt = 1 << 32 - pt(t) + l | n << l | r, Pt = u + e;
    } else zt = 1 << u | n << l | r, Pt = e;
  }
  function Nu(e) {
    e.return !== null && (ln(e, 1), qo(e, 1, 0));
  }
  function zu(e) {
    for (; e === nl; ) nl = Nn[--zn], Nn[zn] = null, rl = Nn[--zn], Nn[zn] = null;
    for (; e === rn; ) rn = lt[--ut], lt[ut] = null, Pt = lt[--ut], lt[ut] = null, zt = lt[--ut], lt[ut] = null;
  }
  var et = null, tt = null, se = !1, mt = null;
  function bo(e, t) {
    var n = at(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function es(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, et = e, tt = $t(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, et = e, tt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = rn !== null ? { id: zt, overflow: Pt } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = at(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, et = e, tt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Pu(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Tu(e) {
    if (se) {
      var t = tt;
      if (t) {
        var n = t;
        if (!es(e, t)) {
          if (Pu(e)) throw Error(h(418));
          t = $t(n.nextSibling);
          var r = et;
          t && es(e, t) ? bo(r, n) : (e.flags = e.flags & -4097 | 2, se = !1, et = e);
        }
      } else {
        if (Pu(e)) throw Error(h(418));
        e.flags = e.flags & -4097 | 2, se = !1, et = e;
      }
    }
  }
  function ts(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    et = e;
  }
  function ll(e) {
    if (e !== et) return !1;
    if (!se) return ts(e), se = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !ku(e.type, e.memoizedProps)), t && (t = tt)) {
      if (Pu(e)) throw ns(), Error(h(418));
      for (; t; ) bo(e, t), t = $t(t.nextSibling);
    }
    if (ts(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(h(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                tt = $t(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        tt = null;
      }
    } else tt = et ? $t(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ns() {
    for (var e = tt; e; ) e = $t(e.nextSibling);
  }
  function Pn() {
    tt = et = null, se = !1;
  }
  function Ru(e) {
    mt === null ? mt = [e] : mt.push(e);
  }
  var bc = _e.ReactCurrentBatchConfig;
  function fr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(h(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(h(147, e));
        var l = r, u = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === u ? t.ref : (t = function(i) {
          var o = l.refs;
          i === null ? delete o[u] : o[u] = i;
        }, t._stringRef = u, t);
      }
      if (typeof e != "string") throw Error(h(284));
      if (!n._owner) throw Error(h(290, e));
    }
    return e;
  }
  function ul(e, t) {
    throw e = Object.prototype.toString.call(t), Error(h(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function rs(e) {
    var t = e._init;
    return t(e._payload);
  }
  function ls(e) {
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
      return f = Zt(f, a), f.index = 0, f.sibling = null, f;
    }
    function u(f, a, d) {
      return f.index = d, e ? (d = f.alternate, d !== null ? (d = d.index, d < a ? (f.flags |= 2, a) : d) : (f.flags |= 2, a)) : (f.flags |= 1048576, a);
    }
    function i(f) {
      return e && f.alternate === null && (f.flags |= 2), f;
    }
    function o(f, a, d, w) {
      return a === null || a.tag !== 6 ? (a = Si(d, f.mode, w), a.return = f, a) : (a = l(a, d), a.return = f, a);
    }
    function s(f, a, d, w) {
      var z = d.type;
      return z === ne ? y(f, a, d.props.children, w, d.key) : a !== null && (a.elementType === z || typeof z == "object" && z !== null && z.$$typeof === Re && rs(z) === a.type) ? (w = l(a, d.props), w.ref = fr(f, a, d), w.return = f, w) : (w = Tl(d.type, d.key, d.props, null, f.mode, w), w.ref = fr(f, a, d), w.return = f, w);
    }
    function p(f, a, d, w) {
      return a === null || a.tag !== 4 || a.stateNode.containerInfo !== d.containerInfo || a.stateNode.implementation !== d.implementation ? (a = xi(d, f.mode, w), a.return = f, a) : (a = l(a, d.children || []), a.return = f, a);
    }
    function y(f, a, d, w, z) {
      return a === null || a.tag !== 7 ? (a = pn(d, f.mode, w, z), a.return = f, a) : (a = l(a, d), a.return = f, a);
    }
    function g(f, a, d) {
      if (typeof a == "string" && a !== "" || typeof a == "number") return a = Si("" + a, f.mode, d), a.return = f, a;
      if (typeof a == "object" && a !== null) {
        switch (a.$$typeof) {
          case he:
            return d = Tl(a.type, a.key, a.props, null, f.mode, d), d.ref = fr(f, null, a), d.return = f, d;
          case Ee:
            return a = xi(a, f.mode, d), a.return = f, a;
          case Re:
            var w = a._init;
            return g(f, w(a._payload), d);
        }
        if (V(a) || P(a)) return a = pn(a, f.mode, d, null), a.return = f, a;
        ul(f, a);
      }
      return null;
    }
    function v(f, a, d, w) {
      var z = a !== null ? a.key : null;
      if (typeof d == "string" && d !== "" || typeof d == "number") return z !== null ? null : o(f, a, "" + d, w);
      if (typeof d == "object" && d !== null) {
        switch (d.$$typeof) {
          case he:
            return d.key === z ? s(f, a, d, w) : null;
          case Ee:
            return d.key === z ? p(f, a, d, w) : null;
          case Re:
            return z = d._init, v(
              f,
              a,
              z(d._payload),
              w
            );
        }
        if (V(d) || P(d)) return z !== null ? null : y(f, a, d, w, null);
        ul(f, d);
      }
      return null;
    }
    function S(f, a, d, w, z) {
      if (typeof w == "string" && w !== "" || typeof w == "number") return f = f.get(d) || null, o(a, f, "" + w, z);
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case he:
            return f = f.get(w.key === null ? d : w.key) || null, s(a, f, w, z);
          case Ee:
            return f = f.get(w.key === null ? d : w.key) || null, p(a, f, w, z);
          case Re:
            var T = w._init;
            return S(f, a, d, T(w._payload), z);
        }
        if (V(w) || P(w)) return f = f.get(d) || null, y(a, f, w, z, null);
        ul(a, w);
      }
      return null;
    }
    function E(f, a, d, w) {
      for (var z = null, T = null, R = a, M = a = 0, ze = null; R !== null && M < d.length; M++) {
        R.index > M ? (ze = R, R = null) : ze = R.sibling;
        var Q = v(f, R, d[M], w);
        if (Q === null) {
          R === null && (R = ze);
          break;
        }
        e && R && Q.alternate === null && t(f, R), a = u(Q, a, M), T === null ? z = Q : T.sibling = Q, T = Q, R = ze;
      }
      if (M === d.length) return n(f, R), se && ln(f, M), z;
      if (R === null) {
        for (; M < d.length; M++) R = g(f, d[M], w), R !== null && (a = u(R, a, M), T === null ? z = R : T.sibling = R, T = R);
        return se && ln(f, M), z;
      }
      for (R = r(f, R); M < d.length; M++) ze = S(R, f, M, d[M], w), ze !== null && (e && ze.alternate !== null && R.delete(ze.key === null ? M : ze.key), a = u(ze, a, M), T === null ? z = ze : T.sibling = ze, T = ze);
      return e && R.forEach(function(Jt) {
        return t(f, Jt);
      }), se && ln(f, M), z;
    }
    function N(f, a, d, w) {
      var z = P(d);
      if (typeof z != "function") throw Error(h(150));
      if (d = z.call(d), d == null) throw Error(h(151));
      for (var T = z = null, R = a, M = a = 0, ze = null, Q = d.next(); R !== null && !Q.done; M++, Q = d.next()) {
        R.index > M ? (ze = R, R = null) : ze = R.sibling;
        var Jt = v(f, R, Q.value, w);
        if (Jt === null) {
          R === null && (R = ze);
          break;
        }
        e && R && Jt.alternate === null && t(f, R), a = u(Jt, a, M), T === null ? z = Jt : T.sibling = Jt, T = Jt, R = ze;
      }
      if (Q.done) return n(
        f,
        R
      ), se && ln(f, M), z;
      if (R === null) {
        for (; !Q.done; M++, Q = d.next()) Q = g(f, Q.value, w), Q !== null && (a = u(Q, a, M), T === null ? z = Q : T.sibling = Q, T = Q);
        return se && ln(f, M), z;
      }
      for (R = r(f, R); !Q.done; M++, Q = d.next()) Q = S(R, f, M, Q.value, w), Q !== null && (e && Q.alternate !== null && R.delete(Q.key === null ? M : Q.key), a = u(Q, a, M), T === null ? z = Q : T.sibling = Q, T = Q);
      return e && R.forEach(function(jf) {
        return t(f, jf);
      }), se && ln(f, M), z;
    }
    function ye(f, a, d, w) {
      if (typeof d == "object" && d !== null && d.type === ne && d.key === null && (d = d.props.children), typeof d == "object" && d !== null) {
        switch (d.$$typeof) {
          case he:
            e: {
              for (var z = d.key, T = a; T !== null; ) {
                if (T.key === z) {
                  if (z = d.type, z === ne) {
                    if (T.tag === 7) {
                      n(f, T.sibling), a = l(T, d.props.children), a.return = f, f = a;
                      break e;
                    }
                  } else if (T.elementType === z || typeof z == "object" && z !== null && z.$$typeof === Re && rs(z) === T.type) {
                    n(f, T.sibling), a = l(T, d.props), a.ref = fr(f, T, d), a.return = f, f = a;
                    break e;
                  }
                  n(f, T);
                  break;
                } else t(f, T);
                T = T.sibling;
              }
              d.type === ne ? (a = pn(d.props.children, f.mode, w, d.key), a.return = f, f = a) : (w = Tl(d.type, d.key, d.props, null, f.mode, w), w.ref = fr(f, a, d), w.return = f, f = w);
            }
            return i(f);
          case Ee:
            e: {
              for (T = d.key; a !== null; ) {
                if (a.key === T) if (a.tag === 4 && a.stateNode.containerInfo === d.containerInfo && a.stateNode.implementation === d.implementation) {
                  n(f, a.sibling), a = l(a, d.children || []), a.return = f, f = a;
                  break e;
                } else {
                  n(f, a);
                  break;
                }
                else t(f, a);
                a = a.sibling;
              }
              a = xi(d, f.mode, w), a.return = f, f = a;
            }
            return i(f);
          case Re:
            return T = d._init, ye(f, a, T(d._payload), w);
        }
        if (V(d)) return E(f, a, d, w);
        if (P(d)) return N(f, a, d, w);
        ul(f, d);
      }
      return typeof d == "string" && d !== "" || typeof d == "number" ? (d = "" + d, a !== null && a.tag === 6 ? (n(f, a.sibling), a = l(a, d), a.return = f, f = a) : (n(f, a), a = Si(d, f.mode, w), a.return = f, f = a), i(f)) : n(f, a);
    }
    return ye;
  }
  var Tn = ls(!0), us = ls(!1), il = At(null), ol = null, Rn = null, Lu = null;
  function Mu() {
    Lu = Rn = ol = null;
  }
  function ju(e) {
    var t = il.current;
    oe(il), e._currentValue = t;
  }
  function Ou(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Ln(e, t) {
    ol = e, Lu = Rn = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Ke = !0), e.firstContext = null);
  }
  function it(e) {
    var t = e._currentValue;
    if (Lu !== e) if (e = { context: e, memoizedValue: t, next: null }, Rn === null) {
      if (ol === null) throw Error(h(308));
      Rn = e, ol.dependencies = { lanes: 0, firstContext: e };
    } else Rn = Rn.next = e;
    return t;
  }
  var un = null;
  function Du(e) {
    un === null ? un = [e] : un.push(e);
  }
  function is(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Du(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Tt(e, r);
  }
  function Tt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Ht = !1;
  function Fu(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function os(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Rt(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Wt(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (H & 2) !== 0) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Tt(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, Du(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Tt(e, n);
  }
  function sl(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Zl(e, n);
    }
  }
  function ss(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var l = null, u = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var i = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          u === null ? l = u = i : u = u.next = i, n = n.next;
        } while (n !== null);
        u === null ? l = u = t : u = u.next = t;
      } else l = u = t;
      n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: u, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function al(e, t, n, r) {
    var l = e.updateQueue;
    Ht = !1;
    var u = l.firstBaseUpdate, i = l.lastBaseUpdate, o = l.shared.pending;
    if (o !== null) {
      l.shared.pending = null;
      var s = o, p = s.next;
      s.next = null, i === null ? u = p : i.next = p, i = s;
      var y = e.alternate;
      y !== null && (y = y.updateQueue, o = y.lastBaseUpdate, o !== i && (o === null ? y.firstBaseUpdate = p : o.next = p, y.lastBaseUpdate = s));
    }
    if (u !== null) {
      var g = l.baseState;
      i = 0, y = p = s = null, o = u;
      do {
        var v = o.lane, S = o.eventTime;
        if ((r & v) === v) {
          y !== null && (y = y.next = {
            eventTime: S,
            lane: 0,
            tag: o.tag,
            payload: o.payload,
            callback: o.callback,
            next: null
          });
          e: {
            var E = e, N = o;
            switch (v = t, S = n, N.tag) {
              case 1:
                if (E = N.payload, typeof E == "function") {
                  g = E.call(S, g, v);
                  break e;
                }
                g = E;
                break e;
              case 3:
                E.flags = E.flags & -65537 | 128;
              case 0:
                if (E = N.payload, v = typeof E == "function" ? E.call(S, g, v) : E, v == null) break e;
                g = x({}, g, v);
                break e;
              case 2:
                Ht = !0;
            }
          }
          o.callback !== null && o.lane !== 0 && (e.flags |= 64, v = l.effects, v === null ? l.effects = [o] : v.push(o));
        } else S = { eventTime: S, lane: v, tag: o.tag, payload: o.payload, callback: o.callback, next: null }, y === null ? (p = y = S, s = g) : y = y.next = S, i |= v;
        if (o = o.next, o === null) {
          if (o = l.shared.pending, o === null) break;
          v = o, o = v.next, v.next = null, l.lastBaseUpdate = v, l.shared.pending = null;
        }
      } while (!0);
      if (y === null && (s = g), l.baseState = s, l.firstBaseUpdate = p, l.lastBaseUpdate = y, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          i |= l.lane, l = l.next;
        while (l !== t);
      } else u === null && (l.shared.lanes = 0);
      an |= i, e.lanes = i, e.memoizedState = g;
    }
  }
  function as(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(h(191, l));
        l.call(r);
      }
    }
  }
  var dr = {}, xt = At(dr), pr = At(dr), hr = At(dr);
  function on(e) {
    if (e === dr) throw Error(h(174));
    return e;
  }
  function Iu(e, t) {
    switch (re(hr, t), re(pr, e), re(xt, dr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Ul(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Ul(t, e);
    }
    oe(xt), re(xt, t);
  }
  function Mn() {
    oe(xt), oe(pr), oe(hr);
  }
  function cs(e) {
    on(hr.current);
    var t = on(xt.current), n = Ul(t, e.type);
    t !== n && (re(pr, e), re(xt, n));
  }
  function Uu(e) {
    pr.current === e && (oe(xt), oe(pr));
  }
  var ae = At(0);
  function cl(e) {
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
  var $u = [];
  function Au() {
    for (var e = 0; e < $u.length; e++) $u[e]._workInProgressVersionPrimary = null;
    $u.length = 0;
  }
  var fl = _e.ReactCurrentDispatcher, Bu = _e.ReactCurrentBatchConfig, sn = 0, ce = null, ke = null, Ce = null, dl = !1, mr = !1, vr = 0, ef = 0;
  function De() {
    throw Error(h(321));
  }
  function Vu(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!ht(e[n], t[n])) return !1;
    return !0;
  }
  function Hu(e, t, n, r, l, u) {
    if (sn = u, ce = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, fl.current = e === null || e.memoizedState === null ? lf : uf, e = n(r, l), mr) {
      u = 0;
      do {
        if (mr = !1, vr = 0, 25 <= u) throw Error(h(301));
        u += 1, Ce = ke = null, t.updateQueue = null, fl.current = of, e = n(r, l);
      } while (mr);
    }
    if (fl.current = ml, t = ke !== null && ke.next !== null, sn = 0, Ce = ke = ce = null, dl = !1, t) throw Error(h(300));
    return e;
  }
  function Wu() {
    var e = vr !== 0;
    return vr = 0, e;
  }
  function _t() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Ce === null ? ce.memoizedState = Ce = e : Ce = Ce.next = e, Ce;
  }
  function ot() {
    if (ke === null) {
      var e = ce.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = ke.next;
    var t = Ce === null ? ce.memoizedState : Ce.next;
    if (t !== null) Ce = t, ke = e;
    else {
      if (e === null) throw Error(h(310));
      ke = e, e = { memoizedState: ke.memoizedState, baseState: ke.baseState, baseQueue: ke.baseQueue, queue: ke.queue, next: null }, Ce === null ? ce.memoizedState = Ce = e : Ce = Ce.next = e;
    }
    return Ce;
  }
  function yr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Qu(e) {
    var t = ot(), n = t.queue;
    if (n === null) throw Error(h(311));
    n.lastRenderedReducer = e;
    var r = ke, l = r.baseQueue, u = n.pending;
    if (u !== null) {
      if (l !== null) {
        var i = l.next;
        l.next = u.next, u.next = i;
      }
      r.baseQueue = l = u, n.pending = null;
    }
    if (l !== null) {
      u = l.next, r = r.baseState;
      var o = i = null, s = null, p = u;
      do {
        var y = p.lane;
        if ((sn & y) === y) s !== null && (s = s.next = { lane: 0, action: p.action, hasEagerState: p.hasEagerState, eagerState: p.eagerState, next: null }), r = p.hasEagerState ? p.eagerState : e(r, p.action);
        else {
          var g = {
            lane: y,
            action: p.action,
            hasEagerState: p.hasEagerState,
            eagerState: p.eagerState,
            next: null
          };
          s === null ? (o = s = g, i = r) : s = s.next = g, ce.lanes |= y, an |= y;
        }
        p = p.next;
      } while (p !== null && p !== u);
      s === null ? i = r : s.next = o, ht(r, t.memoizedState) || (Ke = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = s, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        u = l.lane, ce.lanes |= u, an |= u, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Ku(e) {
    var t = ot(), n = t.queue;
    if (n === null) throw Error(h(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, l = n.pending, u = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var i = l = l.next;
      do
        u = e(u, i.action), i = i.next;
      while (i !== l);
      ht(u, t.memoizedState) || (Ke = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), n.lastRenderedState = u;
    }
    return [u, r];
  }
  function fs() {
  }
  function ds(e, t) {
    var n = ce, r = ot(), l = t(), u = !ht(r.memoizedState, l);
    if (u && (r.memoizedState = l, Ke = !0), r = r.queue, Yu(ms.bind(null, n, r, e), [e]), r.getSnapshot !== t || u || Ce !== null && Ce.memoizedState.tag & 1) {
      if (n.flags |= 2048, gr(9, hs.bind(null, n, r, l, t), void 0, null), Ne === null) throw Error(h(349));
      (sn & 30) !== 0 || ps(n, t, l);
    }
    return l;
  }
  function ps(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = ce.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ce.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function hs(e, t, n, r) {
    t.value = n, t.getSnapshot = r, vs(t) && ys(e);
  }
  function ms(e, t, n) {
    return n(function() {
      vs(t) && ys(e);
    });
  }
  function vs(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !ht(e, n);
    } catch {
      return !0;
    }
  }
  function ys(e) {
    var t = Tt(e, 1);
    t !== null && wt(t, e, 1, -1);
  }
  function gs(e) {
    var t = _t();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: yr, lastRenderedState: e }, t.queue = e, e = e.dispatch = rf.bind(null, ce, e), [t.memoizedState, e];
  }
  function gr(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = ce.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ce.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function ws() {
    return ot().memoizedState;
  }
  function pl(e, t, n, r) {
    var l = _t();
    ce.flags |= e, l.memoizedState = gr(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function hl(e, t, n, r) {
    var l = ot();
    r = r === void 0 ? null : r;
    var u = void 0;
    if (ke !== null) {
      var i = ke.memoizedState;
      if (u = i.destroy, r !== null && Vu(r, i.deps)) {
        l.memoizedState = gr(t, n, u, r);
        return;
      }
    }
    ce.flags |= e, l.memoizedState = gr(1 | t, n, u, r);
  }
  function ks(e, t) {
    return pl(8390656, 8, e, t);
  }
  function Yu(e, t) {
    return hl(2048, 8, e, t);
  }
  function Ss(e, t) {
    return hl(4, 2, e, t);
  }
  function xs(e, t) {
    return hl(4, 4, e, t);
  }
  function _s(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Es(e, t, n) {
    return n = n != null ? n.concat([e]) : null, hl(4, 4, _s.bind(null, t, e), n);
  }
  function Gu() {
  }
  function Cs(e, t) {
    var n = ot();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Vu(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function Ns(e, t) {
    var n = ot();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Vu(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function zs(e, t, n) {
    return (sn & 21) === 0 ? (e.baseState && (e.baseState = !1, Ke = !0), e.memoizedState = n) : (ht(n, t) || (n = no(), ce.lanes |= n, an |= n, e.baseState = !0), t);
  }
  function tf(e, t) {
    var n = J;
    J = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Bu.transition;
    Bu.transition = {};
    try {
      e(!1), t();
    } finally {
      J = n, Bu.transition = r;
    }
  }
  function Ps() {
    return ot().memoizedState;
  }
  function nf(e, t, n) {
    var r = Gt(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Ts(e)) Rs(t, n);
    else if (n = is(e, t, n, r), n !== null) {
      var l = Be();
      wt(n, e, r, l), Ls(n, t, r);
    }
  }
  function rf(e, t, n) {
    var r = Gt(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Ts(e)) Rs(t, l);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null)) try {
        var i = t.lastRenderedState, o = u(i, n);
        if (l.hasEagerState = !0, l.eagerState = o, ht(o, i)) {
          var s = t.interleaved;
          s === null ? (l.next = l, Du(t)) : (l.next = s.next, s.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      n = is(e, t, l, r), n !== null && (l = Be(), wt(n, e, r, l), Ls(n, t, r));
    }
  }
  function Ts(e) {
    var t = e.alternate;
    return e === ce || t !== null && t === ce;
  }
  function Rs(e, t) {
    mr = dl = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Ls(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Zl(e, n);
    }
  }
  var ml = { readContext: it, useCallback: De, useContext: De, useEffect: De, useImperativeHandle: De, useInsertionEffect: De, useLayoutEffect: De, useMemo: De, useReducer: De, useRef: De, useState: De, useDebugValue: De, useDeferredValue: De, useTransition: De, useMutableSource: De, useSyncExternalStore: De, useId: De, unstable_isNewReconciler: !1 }, lf = { readContext: it, useCallback: function(e, t) {
    return _t().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: it, useEffect: ks, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, pl(
      4194308,
      4,
      _s.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return pl(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return pl(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = _t();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = _t();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = nf.bind(null, ce, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = _t();
    return e = { current: e }, t.memoizedState = e;
  }, useState: gs, useDebugValue: Gu, useDeferredValue: function(e) {
    return _t().memoizedState = e;
  }, useTransition: function() {
    var e = gs(!1), t = e[0];
    return e = tf.bind(null, e[1]), _t().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = ce, l = _t();
    if (se) {
      if (n === void 0) throw Error(h(407));
      n = n();
    } else {
      if (n = t(), Ne === null) throw Error(h(349));
      (sn & 30) !== 0 || ps(r, t, n);
    }
    l.memoizedState = n;
    var u = { value: n, getSnapshot: t };
    return l.queue = u, ks(ms.bind(
      null,
      r,
      u,
      e
    ), [e]), r.flags |= 2048, gr(9, hs.bind(null, r, u, n, t), void 0, null), n;
  }, useId: function() {
    var e = _t(), t = Ne.identifierPrefix;
    if (se) {
      var n = Pt, r = zt;
      n = (r & ~(1 << 32 - pt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = vr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = ef++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, uf = {
    readContext: it,
    useCallback: Cs,
    useContext: it,
    useEffect: Yu,
    useImperativeHandle: Es,
    useInsertionEffect: Ss,
    useLayoutEffect: xs,
    useMemo: Ns,
    useReducer: Qu,
    useRef: ws,
    useState: function() {
      return Qu(yr);
    },
    useDebugValue: Gu,
    useDeferredValue: function(e) {
      var t = ot();
      return zs(t, ke.memoizedState, e);
    },
    useTransition: function() {
      var e = Qu(yr)[0], t = ot().memoizedState;
      return [e, t];
    },
    useMutableSource: fs,
    useSyncExternalStore: ds,
    useId: Ps,
    unstable_isNewReconciler: !1
  }, of = { readContext: it, useCallback: Cs, useContext: it, useEffect: Yu, useImperativeHandle: Es, useInsertionEffect: Ss, useLayoutEffect: xs, useMemo: Ns, useReducer: Ku, useRef: ws, useState: function() {
    return Ku(yr);
  }, useDebugValue: Gu, useDeferredValue: function(e) {
    var t = ot();
    return ke === null ? t.memoizedState = e : zs(t, ke.memoizedState, e);
  }, useTransition: function() {
    var e = Ku(yr)[0], t = ot().memoizedState;
    return [e, t];
  }, useMutableSource: fs, useSyncExternalStore: ds, useId: Ps, unstable_isNewReconciler: !1 };
  function vt(e, t) {
    if (e && e.defaultProps) {
      t = x({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Xu(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : x({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var vl = { isMounted: function(e) {
    return (e = e._reactInternals) ? en(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = Be(), l = Gt(e), u = Rt(r, l);
    u.payload = t, n != null && (u.callback = n), t = Wt(e, u, l), t !== null && (wt(t, e, l, r), sl(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = Be(), l = Gt(e), u = Rt(r, l);
    u.tag = 1, u.payload = t, n != null && (u.callback = n), t = Wt(e, u, l), t !== null && (wt(t, e, l, r), sl(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Be(), r = Gt(e), l = Rt(n, r);
    l.tag = 2, t != null && (l.callback = t), t = Wt(e, l, r), t !== null && (wt(t, e, r, n), sl(t, e, r));
  } };
  function Ms(e, t, n, r, l, u, i) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, u, i) : t.prototype && t.prototype.isPureReactComponent ? !lr(n, r) || !lr(l, u) : !0;
  }
  function js(e, t, n) {
    var r = !1, l = Bt, u = t.contextType;
    return typeof u == "object" && u !== null ? u = it(u) : (l = Qe(t) ? nn : Oe.current, r = t.contextTypes, u = (r = r != null) ? Cn(e, l) : Bt), t = new t(n, u), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = vl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = u), t;
  }
  function Os(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && vl.enqueueReplaceState(t, t.state, null);
  }
  function Zu(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Fu(e);
    var u = t.contextType;
    typeof u == "object" && u !== null ? l.context = it(u) : (u = Qe(t) ? nn : Oe.current, l.context = Cn(e, u)), l.state = e.memoizedState, u = t.getDerivedStateFromProps, typeof u == "function" && (Xu(e, t, u, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && vl.enqueueReplaceState(l, l.state, null), al(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function jn(e, t) {
    try {
      var n = "", r = t;
      do
        n += $(r), r = r.return;
      while (r);
      var l = n;
    } catch (u) {
      l = `
Error generating stack: ` + u.message + `
` + u.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function Ju(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function qu(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var sf = typeof WeakMap == "function" ? WeakMap : Map;
  function Ds(e, t, n) {
    n = Rt(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      _l || (_l = !0, pi = r), qu(e, t);
    }, n;
  }
  function Fs(e, t, n) {
    n = Rt(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      n.payload = function() {
        return r(l);
      }, n.callback = function() {
        qu(e, t);
      };
    }
    var u = e.stateNode;
    return u !== null && typeof u.componentDidCatch == "function" && (n.callback = function() {
      qu(e, t), typeof r != "function" && (Kt === null ? Kt = /* @__PURE__ */ new Set([this]) : Kt.add(this));
      var i = t.stack;
      this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
    }), n;
  }
  function Is(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new sf();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = xf.bind(null, e, t, n), t.then(e, e));
  }
  function Us(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function $s(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Rt(-1, 1), t.tag = 2, Wt(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var af = _e.ReactCurrentOwner, Ke = !1;
  function Ae(e, t, n, r) {
    t.child = e === null ? us(t, null, n, r) : Tn(t, e.child, n, r);
  }
  function As(e, t, n, r, l) {
    n = n.render;
    var u = t.ref;
    return Ln(t, l), r = Hu(e, t, n, r, u, l), n = Wu(), e !== null && !Ke ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Lt(e, t, l)) : (se && n && Nu(t), t.flags |= 1, Ae(e, t, r, l), t.child);
  }
  function Bs(e, t, n, r, l) {
    if (e === null) {
      var u = n.type;
      return typeof u == "function" && !ki(u) && u.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = u, Vs(e, t, u, r, l)) : (e = Tl(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, (e.lanes & l) === 0) {
      var i = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : lr, n(i, r) && e.ref === t.ref) return Lt(e, t, l);
    }
    return t.flags |= 1, e = Zt(u, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Vs(e, t, n, r, l) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (lr(u, r) && e.ref === t.ref) if (Ke = !1, t.pendingProps = r = u, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (Ke = !0);
      else return t.lanes = e.lanes, Lt(e, t, l);
    }
    return bu(e, t, n, r, l);
  }
  function Hs(e, t, n) {
    var r = t.pendingProps, l = r.children, u = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, re(Dn, nt), nt |= n;
    else {
      if ((n & 1073741824) === 0) return e = u !== null ? u.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, re(Dn, nt), nt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = u !== null ? u.baseLanes : n, re(Dn, nt), nt |= r;
    }
    else u !== null ? (r = u.baseLanes | n, t.memoizedState = null) : r = n, re(Dn, nt), nt |= r;
    return Ae(e, t, l, n), t.child;
  }
  function Ws(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function bu(e, t, n, r, l) {
    var u = Qe(n) ? nn : Oe.current;
    return u = Cn(t, u), Ln(t, l), n = Hu(e, t, n, r, u, l), r = Wu(), e !== null && !Ke ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Lt(e, t, l)) : (se && r && Nu(t), t.flags |= 1, Ae(e, t, n, l), t.child);
  }
  function Qs(e, t, n, r, l) {
    if (Qe(n)) {
      var u = !0;
      el(t);
    } else u = !1;
    if (Ln(t, l), t.stateNode === null) gl(e, t), js(t, n, r), Zu(t, n, r, l), r = !0;
    else if (e === null) {
      var i = t.stateNode, o = t.memoizedProps;
      i.props = o;
      var s = i.context, p = n.contextType;
      typeof p == "object" && p !== null ? p = it(p) : (p = Qe(n) ? nn : Oe.current, p = Cn(t, p));
      var y = n.getDerivedStateFromProps, g = typeof y == "function" || typeof i.getSnapshotBeforeUpdate == "function";
      g || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (o !== r || s !== p) && Os(t, i, r, p), Ht = !1;
      var v = t.memoizedState;
      i.state = v, al(t, r, i, l), s = t.memoizedState, o !== r || v !== s || We.current || Ht ? (typeof y == "function" && (Xu(t, n, y, r), s = t.memoizedState), (o = Ht || Ms(t, n, o, r, v, s, p)) ? (g || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = s), i.props = r, i.state = s, i.context = p, r = o) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      i = t.stateNode, os(e, t), o = t.memoizedProps, p = t.type === t.elementType ? o : vt(t.type, o), i.props = p, g = t.pendingProps, v = i.context, s = n.contextType, typeof s == "object" && s !== null ? s = it(s) : (s = Qe(n) ? nn : Oe.current, s = Cn(t, s));
      var S = n.getDerivedStateFromProps;
      (y = typeof S == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (o !== g || v !== s) && Os(t, i, r, s), Ht = !1, v = t.memoizedState, i.state = v, al(t, r, i, l);
      var E = t.memoizedState;
      o !== g || v !== E || We.current || Ht ? (typeof S == "function" && (Xu(t, n, S, r), E = t.memoizedState), (p = Ht || Ms(t, n, p, r, v, E, s) || !1) ? (y || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, E, s), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, E, s)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || o === e.memoizedProps && v === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && v === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = E), i.props = r, i.state = E, i.context = s, r = p) : (typeof i.componentDidUpdate != "function" || o === e.memoizedProps && v === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && v === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return ei(e, t, n, r, u, l);
  }
  function ei(e, t, n, r, l, u) {
    Ws(e, t);
    var i = (t.flags & 128) !== 0;
    if (!r && !i) return l && Zo(t, n, !1), Lt(e, t, u);
    r = t.stateNode, af.current = t;
    var o = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && i ? (t.child = Tn(t, e.child, null, u), t.child = Tn(t, null, o, u)) : Ae(e, t, o, u), t.memoizedState = r.state, l && Zo(t, n, !0), t.child;
  }
  function Ks(e) {
    var t = e.stateNode;
    t.pendingContext ? Go(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Go(e, t.context, !1), Iu(e, t.containerInfo);
  }
  function Ys(e, t, n, r, l) {
    return Pn(), Ru(l), t.flags |= 256, Ae(e, t, n, r), t.child;
  }
  var ti = { dehydrated: null, treeContext: null, retryLane: 0 };
  function ni(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Gs(e, t, n) {
    var r = t.pendingProps, l = ae.current, u = !1, i = (t.flags & 128) !== 0, o;
    if ((o = i) || (o = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), o ? (u = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), re(ae, l & 1), e === null)
      return Tu(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (i = r.children, e = r.fallback, u ? (r = t.mode, u = t.child, i = { mode: "hidden", children: i }, (r & 1) === 0 && u !== null ? (u.childLanes = 0, u.pendingProps = i) : u = Rl(i, r, 0, null), e = pn(e, r, n, null), u.return = t, e.return = t, u.sibling = e, t.child = u, t.child.memoizedState = ni(n), t.memoizedState = ti, e) : ri(t, i));
    if (l = e.memoizedState, l !== null && (o = l.dehydrated, o !== null)) return cf(e, t, i, r, o, l, n);
    if (u) {
      u = r.fallback, i = t.mode, l = e.child, o = l.sibling;
      var s = { mode: "hidden", children: r.children };
      return (i & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = s, t.deletions = null) : (r = Zt(l, s), r.subtreeFlags = l.subtreeFlags & 14680064), o !== null ? u = Zt(o, u) : (u = pn(u, i, n, null), u.flags |= 2), u.return = t, r.return = t, r.sibling = u, t.child = r, r = u, u = t.child, i = e.child.memoizedState, i = i === null ? ni(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, u.memoizedState = i, u.childLanes = e.childLanes & ~n, t.memoizedState = ti, r;
    }
    return u = e.child, e = u.sibling, r = Zt(u, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function ri(e, t) {
    return t = Rl({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function yl(e, t, n, r) {
    return r !== null && Ru(r), Tn(t, e.child, null, n), e = ri(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function cf(e, t, n, r, l, u, i) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = Ju(Error(h(422))), yl(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (u = r.fallback, l = t.mode, r = Rl({ mode: "visible", children: r.children }, l, 0, null), u = pn(u, l, i, null), u.flags |= 2, r.return = t, u.return = t, r.sibling = u, t.child = r, (t.mode & 1) !== 0 && Tn(t, e.child, null, i), t.child.memoizedState = ni(i), t.memoizedState = ti, u);
    if ((t.mode & 1) === 0) return yl(e, t, i, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var o = r.dgst;
      return r = o, u = Error(h(419)), r = Ju(u, r, void 0), yl(e, t, i, r);
    }
    if (o = (i & e.childLanes) !== 0, Ke || o) {
      if (r = Ne, r !== null) {
        switch (i & -i) {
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
        l = (l & (r.suspendedLanes | i)) !== 0 ? 0 : l, l !== 0 && l !== u.retryLane && (u.retryLane = l, Tt(e, l), wt(r, e, l, -1));
      }
      return wi(), r = Ju(Error(h(421))), yl(e, t, i, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = _f.bind(null, e), l._reactRetry = t, null) : (e = u.treeContext, tt = $t(l.nextSibling), et = t, se = !0, mt = null, e !== null && (lt[ut++] = zt, lt[ut++] = Pt, lt[ut++] = rn, zt = e.id, Pt = e.overflow, rn = t), t = ri(t, r.children), t.flags |= 4096, t);
  }
  function Xs(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Ou(e.return, t, n);
  }
  function li(e, t, n, r, l) {
    var u = e.memoizedState;
    u === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (u.isBackwards = t, u.rendering = null, u.renderingStartTime = 0, u.last = r, u.tail = n, u.tailMode = l);
  }
  function Zs(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, u = r.tail;
    if (Ae(e, t, r.children, n), r = ae.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Xs(e, n, t);
        else if (e.tag === 19) Xs(e, n, t);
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
    if (re(ae, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && cl(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), li(t, !1, l, n, u);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && cl(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        li(t, !0, n, null, u);
        break;
      case "together":
        li(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function gl(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function Lt(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), an |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(h(153));
    if (t.child !== null) {
      for (e = t.child, n = Zt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Zt(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function ff(e, t, n) {
    switch (t.tag) {
      case 3:
        Ks(t), Pn();
        break;
      case 5:
        cs(t);
        break;
      case 1:
        Qe(t.type) && el(t);
        break;
      case 4:
        Iu(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        re(il, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (re(ae, ae.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Gs(e, t, n) : (re(ae, ae.current & 1), e = Lt(e, t, n), e !== null ? e.sibling : null);
        re(ae, ae.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return Zs(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), re(ae, ae.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Hs(e, t, n);
    }
    return Lt(e, t, n);
  }
  var Js, ui, qs, bs;
  Js = function(e, t) {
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
  }, ui = function() {
  }, qs = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, on(xt.current);
      var u = null;
      switch (n) {
        case "input":
          l = $n(e, l), r = $n(e, r), u = [];
          break;
        case "select":
          l = x({}, l, { value: void 0 }), r = x({}, r, { value: void 0 }), u = [];
          break;
        case "textarea":
          l = dt(e, l), r = dt(e, r), u = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Jr);
      }
      $l(n, r);
      var i;
      n = null;
      for (p in l) if (!r.hasOwnProperty(p) && l.hasOwnProperty(p) && l[p] != null) if (p === "style") {
        var o = l[p];
        for (i in o) o.hasOwnProperty(i) && (n || (n = {}), n[i] = "");
      } else p !== "dangerouslySetInnerHTML" && p !== "children" && p !== "suppressContentEditableWarning" && p !== "suppressHydrationWarning" && p !== "autoFocus" && (pe.hasOwnProperty(p) ? u || (u = []) : (u = u || []).push(p, null));
      for (p in r) {
        var s = r[p];
        if (o = l?.[p], r.hasOwnProperty(p) && s !== o && (s != null || o != null)) if (p === "style") if (o) {
          for (i in o) !o.hasOwnProperty(i) || s && s.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
          for (i in s) s.hasOwnProperty(i) && o[i] !== s[i] && (n || (n = {}), n[i] = s[i]);
        } else n || (u || (u = []), u.push(
          p,
          n
        )), n = s;
        else p === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, o = o ? o.__html : void 0, s != null && o !== s && (u = u || []).push(p, s)) : p === "children" ? typeof s != "string" && typeof s != "number" || (u = u || []).push(p, "" + s) : p !== "suppressContentEditableWarning" && p !== "suppressHydrationWarning" && (pe.hasOwnProperty(p) ? (s != null && p === "onScroll" && ie("scroll", e), u || o === s || (u = [])) : (u = u || []).push(p, s));
      }
      n && (u = u || []).push("style", n);
      var p = u;
      (t.updateQueue = p) && (t.flags |= 4);
    }
  }, bs = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function wr(e, t) {
    if (!se) switch (e.tailMode) {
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
  function Fe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function df(e, t, n) {
    var r = t.pendingProps;
    switch (zu(t), t.tag) {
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
        return Fe(t), null;
      case 1:
        return Qe(t.type) && br(), Fe(t), null;
      case 3:
        return r = t.stateNode, Mn(), oe(We), oe(Oe), Au(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (ll(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, mt !== null && (vi(mt), mt = null))), ui(e, t), Fe(t), null;
      case 5:
        Uu(t);
        var l = on(hr.current);
        if (n = t.type, e !== null && t.stateNode != null) qs(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(h(166));
            return Fe(t), null;
          }
          if (e = on(xt.current), ll(t)) {
            r = t.stateNode, n = t.type;
            var u = t.memoizedProps;
            switch (r[St] = t, r[ar] = u, e = (t.mode & 1) !== 0, n) {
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
                for (l = 0; l < ir.length; l++) ie(ir[l], r);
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
                Nr(r, u), ie("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!u.multiple }, ie("invalid", r);
                break;
              case "textarea":
                Di(r, u), ie("invalid", r);
            }
            $l(n, u), l = null;
            for (var i in u) if (u.hasOwnProperty(i)) {
              var o = u[i];
              i === "children" ? typeof o == "string" ? r.textContent !== o && (u.suppressHydrationWarning !== !0 && Zr(r.textContent, o, e), l = ["children", o]) : typeof o == "number" && r.textContent !== "" + o && (u.suppressHydrationWarning !== !0 && Zr(
                r.textContent,
                o,
                e
              ), l = ["children", "" + o]) : pe.hasOwnProperty(i) && o != null && i === "onScroll" && ie("scroll", r);
            }
            switch (n) {
              case "input":
                qt(r), Pr(r, u, !0);
                break;
              case "textarea":
                qt(r), Ii(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof u.onClick == "function" && (r.onclick = Jr);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            i = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Ui(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[St] = t, e[ar] = r, Js(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (i = Al(n, r), n) {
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
                  for (l = 0; l < ir.length; l++) ie(ir[l], e);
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
                  Nr(e, r), l = $n(e, r), ie("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = x({}, r, { value: void 0 }), ie("invalid", e);
                  break;
                case "textarea":
                  Di(e, r), l = dt(e, r), ie("invalid", e);
                  break;
                default:
                  l = r;
              }
              $l(n, l), o = l;
              for (u in o) if (o.hasOwnProperty(u)) {
                var s = o[u];
                u === "style" ? Bi(e, s) : u === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && $i(e, s)) : u === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && Bn(e, s) : typeof s == "number" && Bn(e, "" + s) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (pe.hasOwnProperty(u) ? s != null && u === "onScroll" && ie("scroll", e) : s != null && Ve(e, u, s, i));
              }
              switch (n) {
                case "input":
                  qt(e), Pr(e, r, !1);
                  break;
                case "textarea":
                  qt(e), Ii(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + W(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, u = r.value, u != null ? me(e, !!r.multiple, u, !1) : r.defaultValue != null && me(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Jr);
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
        return Fe(t), null;
      case 6:
        if (e && t.stateNode != null) bs(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(h(166));
          if (n = on(hr.current), on(xt.current), ll(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[St] = t, (u = r.nodeValue !== n) && (e = et, e !== null)) switch (e.tag) {
              case 3:
                Zr(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Zr(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            u && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[St] = t, t.stateNode = r;
        }
        return Fe(t), null;
      case 13:
        if (oe(ae), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (se && tt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) ns(), Pn(), t.flags |= 98560, u = !1;
          else if (u = ll(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(h(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(h(317));
              u[St] = t;
            } else Pn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Fe(t), u = !1;
          } else mt !== null && (vi(mt), mt = null), u = !0;
          if (!u) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ae.current & 1) !== 0 ? Se === 0 && (Se = 3) : wi())), t.updateQueue !== null && (t.flags |= 4), Fe(t), null);
      case 4:
        return Mn(), ui(e, t), e === null && or(t.stateNode.containerInfo), Fe(t), null;
      case 10:
        return ju(t.type._context), Fe(t), null;
      case 17:
        return Qe(t.type) && br(), Fe(t), null;
      case 19:
        if (oe(ae), u = t.memoizedState, u === null) return Fe(t), null;
        if (r = (t.flags & 128) !== 0, i = u.rendering, i === null) if (r) wr(u, !1);
        else {
          if (Se !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (i = cl(e), i !== null) {
              for (t.flags |= 128, wr(u, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) u = n, e = r, u.flags &= 14680066, i = u.alternate, i === null ? (u.childLanes = 0, u.lanes = e, u.child = null, u.subtreeFlags = 0, u.memoizedProps = null, u.memoizedState = null, u.updateQueue = null, u.dependencies = null, u.stateNode = null) : (u.childLanes = i.childLanes, u.lanes = i.lanes, u.child = i.child, u.subtreeFlags = 0, u.deletions = null, u.memoizedProps = i.memoizedProps, u.memoizedState = i.memoizedState, u.updateQueue = i.updateQueue, u.type = i.type, e = i.dependencies, u.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return re(ae, ae.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          u.tail !== null && ve() > Fn && (t.flags |= 128, r = !0, wr(u, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = cl(i), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), wr(u, !0), u.tail === null && u.tailMode === "hidden" && !i.alternate && !se) return Fe(t), null;
          } else 2 * ve() - u.renderingStartTime > Fn && n !== 1073741824 && (t.flags |= 128, r = !0, wr(u, !1), t.lanes = 4194304);
          u.isBackwards ? (i.sibling = t.child, t.child = i) : (n = u.last, n !== null ? n.sibling = i : t.child = i, u.last = i);
        }
        return u.tail !== null ? (t = u.tail, u.rendering = t, u.tail = t.sibling, u.renderingStartTime = ve(), t.sibling = null, n = ae.current, re(ae, r ? n & 1 | 2 : n & 1), t) : (Fe(t), null);
      case 22:
      case 23:
        return gi(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (nt & 1073741824) !== 0 && (Fe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Fe(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(h(156, t.tag));
  }
  function pf(e, t) {
    switch (zu(t), t.tag) {
      case 1:
        return Qe(t.type) && br(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Mn(), oe(We), oe(Oe), Au(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Uu(t), null;
      case 13:
        if (oe(ae), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(h(340));
          Pn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return oe(ae), null;
      case 4:
        return Mn(), null;
      case 10:
        return ju(t.type._context), null;
      case 22:
      case 23:
        return gi(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var wl = !1, Ie = !1, hf = typeof WeakSet == "function" ? WeakSet : Set, _ = null;
  function On(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      de(e, t, r);
    }
    else n.current = null;
  }
  function ii(e, t, n) {
    try {
      n();
    } catch (r) {
      de(e, t, r);
    }
  }
  var ea = !1;
  function mf(e, t) {
    if (gu = $r, e = Mo(), cu(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var l = r.anchorOffset, u = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, u.nodeType;
          } catch {
            n = null;
            break e;
          }
          var i = 0, o = -1, s = -1, p = 0, y = 0, g = e, v = null;
          t: for (; ; ) {
            for (var S; g !== n || l !== 0 && g.nodeType !== 3 || (o = i + l), g !== u || r !== 0 && g.nodeType !== 3 || (s = i + r), g.nodeType === 3 && (i += g.nodeValue.length), (S = g.firstChild) !== null; )
              v = g, g = S;
            for (; ; ) {
              if (g === e) break t;
              if (v === n && ++p === l && (o = i), v === u && ++y === r && (s = i), (S = g.nextSibling) !== null) break;
              g = v, v = g.parentNode;
            }
            g = S;
          }
          n = o === -1 || s === -1 ? null : { start: o, end: s };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (wu = { focusedElem: e, selectionRange: n }, $r = !1, _ = t; _ !== null; ) if (t = _, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, _ = e;
    else for (; _ !== null; ) {
      t = _;
      try {
        var E = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (E !== null) {
              var N = E.memoizedProps, ye = E.memoizedState, f = t.stateNode, a = f.getSnapshotBeforeUpdate(t.elementType === t.type ? N : vt(t.type, N), ye);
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
        e.return = t.return, _ = e;
        break;
      }
      _ = t.return;
    }
    return E = ea, ea = !1, E;
  }
  function kr(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & e) === e) {
          var u = l.destroy;
          l.destroy = void 0, u !== void 0 && ii(t, n, u);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function kl(e, t) {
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
  function oi(e) {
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
  function ta(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, ta(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[St], delete t[ar], delete t[_u], delete t[Zc], delete t[Jc])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function na(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function ra(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || na(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function si(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Jr));
    else if (r !== 4 && (e = e.child, e !== null)) for (si(e, t, n), e = e.sibling; e !== null; ) si(e, t, n), e = e.sibling;
  }
  function ai(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (ai(e, t, n), e = e.sibling; e !== null; ) ai(e, t, n), e = e.sibling;
  }
  var Le = null, yt = !1;
  function Qt(e, t, n) {
    for (n = n.child; n !== null; ) la(e, t, n), n = n.sibling;
  }
  function la(e, t, n) {
    if (kt && typeof kt.onCommitFiberUnmount == "function") try {
      kt.onCommitFiberUnmount(jr, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Ie || On(n, t);
      case 6:
        var r = Le, l = yt;
        Le = null, Qt(e, t, n), Le = r, yt = l, Le !== null && (yt ? (e = Le, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Le.removeChild(n.stateNode));
        break;
      case 18:
        Le !== null && (yt ? (e = Le, n = n.stateNode, e.nodeType === 8 ? xu(e.parentNode, n) : e.nodeType === 1 && xu(e, n), qn(e)) : xu(Le, n.stateNode));
        break;
      case 4:
        r = Le, l = yt, Le = n.stateNode.containerInfo, yt = !0, Qt(e, t, n), Le = r, yt = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Ie && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var u = l, i = u.destroy;
            u = u.tag, i !== void 0 && ((u & 2) !== 0 || (u & 4) !== 0) && ii(n, t, i), l = l.next;
          } while (l !== r);
        }
        Qt(e, t, n);
        break;
      case 1:
        if (!Ie && (On(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (o) {
          de(n, t, o);
        }
        Qt(e, t, n);
        break;
      case 21:
        Qt(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (Ie = (r = Ie) || n.memoizedState !== null, Qt(e, t, n), Ie = r) : Qt(e, t, n);
        break;
      default:
        Qt(e, t, n);
    }
  }
  function ua(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new hf()), t.forEach(function(r) {
        var l = Ef.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
    }
  }
  function gt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var u = e, i = t, o = i;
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
        la(u, i, l), Le = null, yt = !1;
        var s = l.alternate;
        s !== null && (s.return = null), l.return = null;
      } catch (p) {
        de(l, t, p);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) ia(t, e), t = t.sibling;
  }
  function ia(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (gt(t, e), Et(e), r & 4) {
          try {
            kr(3, e, e.return), kl(3, e);
          } catch (N) {
            de(e, e.return, N);
          }
          try {
            kr(5, e, e.return);
          } catch (N) {
            de(e, e.return, N);
          }
        }
        break;
      case 1:
        gt(t, e), Et(e), r & 512 && n !== null && On(n, n.return);
        break;
      case 5:
        if (gt(t, e), Et(e), r & 512 && n !== null && On(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Bn(l, "");
          } catch (N) {
            de(e, e.return, N);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var u = e.memoizedProps, i = n !== null ? n.memoizedProps : u, o = e.type, s = e.updateQueue;
          if (e.updateQueue = null, s !== null) try {
            o === "input" && u.type === "radio" && u.name != null && zr(l, u), Al(o, i);
            var p = Al(o, u);
            for (i = 0; i < s.length; i += 2) {
              var y = s[i], g = s[i + 1];
              y === "style" ? Bi(l, g) : y === "dangerouslySetInnerHTML" ? $i(l, g) : y === "children" ? Bn(l, g) : Ve(l, y, g, p);
            }
            switch (o) {
              case "input":
                An(l, u);
                break;
              case "textarea":
                Fi(l, u);
                break;
              case "select":
                var v = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!u.multiple;
                var S = u.value;
                S != null ? me(l, !!u.multiple, S, !1) : v !== !!u.multiple && (u.defaultValue != null ? me(
                  l,
                  !!u.multiple,
                  u.defaultValue,
                  !0
                ) : me(l, !!u.multiple, u.multiple ? [] : "", !1));
            }
            l[ar] = u;
          } catch (N) {
            de(e, e.return, N);
          }
        }
        break;
      case 6:
        if (gt(t, e), Et(e), r & 4) {
          if (e.stateNode === null) throw Error(h(162));
          l = e.stateNode, u = e.memoizedProps;
          try {
            l.nodeValue = u;
          } catch (N) {
            de(e, e.return, N);
          }
        }
        break;
      case 3:
        if (gt(t, e), Et(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          qn(t.containerInfo);
        } catch (N) {
          de(e, e.return, N);
        }
        break;
      case 4:
        gt(t, e), Et(e);
        break;
      case 13:
        gt(t, e), Et(e), l = e.child, l.flags & 8192 && (u = l.memoizedState !== null, l.stateNode.isHidden = u, !u || l.alternate !== null && l.alternate.memoizedState !== null || (di = ve())), r & 4 && ua(e);
        break;
      case 22:
        if (y = n !== null && n.memoizedState !== null, e.mode & 1 ? (Ie = (p = Ie) || y, gt(t, e), Ie = p) : gt(t, e), Et(e), r & 8192) {
          if (p = e.memoizedState !== null, (e.stateNode.isHidden = p) && !y && (e.mode & 1) !== 0) for (_ = e, y = e.child; y !== null; ) {
            for (g = _ = y; _ !== null; ) {
              switch (v = _, S = v.child, v.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  kr(4, v, v.return);
                  break;
                case 1:
                  On(v, v.return);
                  var E = v.stateNode;
                  if (typeof E.componentWillUnmount == "function") {
                    r = v, n = v.return;
                    try {
                      t = r, E.props = t.memoizedProps, E.state = t.memoizedState, E.componentWillUnmount();
                    } catch (N) {
                      de(r, n, N);
                    }
                  }
                  break;
                case 5:
                  On(v, v.return);
                  break;
                case 22:
                  if (v.memoizedState !== null) {
                    aa(g);
                    continue;
                  }
              }
              S !== null ? (S.return = v, _ = S) : aa(g);
            }
            y = y.sibling;
          }
          e: for (y = null, g = e; ; ) {
            if (g.tag === 5) {
              if (y === null) {
                y = g;
                try {
                  l = g.stateNode, p ? (u = l.style, typeof u.setProperty == "function" ? u.setProperty("display", "none", "important") : u.display = "none") : (o = g.stateNode, s = g.memoizedProps.style, i = s != null && s.hasOwnProperty("display") ? s.display : null, o.style.display = Ai("display", i));
                } catch (N) {
                  de(e, e.return, N);
                }
              }
            } else if (g.tag === 6) {
              if (y === null) try {
                g.stateNode.nodeValue = p ? "" : g.memoizedProps;
              } catch (N) {
                de(e, e.return, N);
              }
            } else if ((g.tag !== 22 && g.tag !== 23 || g.memoizedState === null || g === e) && g.child !== null) {
              g.child.return = g, g = g.child;
              continue;
            }
            if (g === e) break e;
            for (; g.sibling === null; ) {
              if (g.return === null || g.return === e) break e;
              y === g && (y = null), g = g.return;
            }
            y === g && (y = null), g.sibling.return = g.return, g = g.sibling;
          }
        }
        break;
      case 19:
        gt(t, e), Et(e), r & 4 && ua(e);
        break;
      case 21:
        break;
      default:
        gt(
          t,
          e
        ), Et(e);
    }
  }
  function Et(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (na(n)) {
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
            r.flags & 32 && (Bn(l, ""), r.flags &= -33);
            var u = ra(e);
            ai(e, u, l);
            break;
          case 3:
          case 4:
            var i = r.stateNode.containerInfo, o = ra(e);
            si(e, o, i);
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
  function vf(e, t, n) {
    _ = e, oa(e);
  }
  function oa(e, t, n) {
    for (var r = (e.mode & 1) !== 0; _ !== null; ) {
      var l = _, u = l.child;
      if (l.tag === 22 && r) {
        var i = l.memoizedState !== null || wl;
        if (!i) {
          var o = l.alternate, s = o !== null && o.memoizedState !== null || Ie;
          o = wl;
          var p = Ie;
          if (wl = i, (Ie = s) && !p) for (_ = l; _ !== null; ) i = _, s = i.child, i.tag === 22 && i.memoizedState !== null ? ca(l) : s !== null ? (s.return = i, _ = s) : ca(l);
          for (; u !== null; ) _ = u, oa(u), u = u.sibling;
          _ = l, wl = o, Ie = p;
        }
        sa(e);
      } else (l.subtreeFlags & 8772) !== 0 && u !== null ? (u.return = l, _ = u) : sa(e);
    }
  }
  function sa(e) {
    for (; _ !== null; ) {
      var t = _;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Ie || kl(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !Ie) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : vt(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var u = t.updateQueue;
              u !== null && as(t, u, r);
              break;
            case 3:
              var i = t.updateQueue;
              if (i !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                as(t, i, n);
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
                  var y = p.memoizedState;
                  if (y !== null) {
                    var g = y.dehydrated;
                    g !== null && qn(g);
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
          Ie || t.flags & 512 && oi(t);
        } catch (v) {
          de(t, t.return, v);
        }
      }
      if (t === e) {
        _ = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, _ = n;
        break;
      }
      _ = t.return;
    }
  }
  function aa(e) {
    for (; _ !== null; ) {
      var t = _;
      if (t === e) {
        _ = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, _ = n;
        break;
      }
      _ = t.return;
    }
  }
  function ca(e) {
    for (; _ !== null; ) {
      var t = _;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              kl(4, t);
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
            var u = t.return;
            try {
              oi(t);
            } catch (s) {
              de(t, u, s);
            }
            break;
          case 5:
            var i = t.return;
            try {
              oi(t);
            } catch (s) {
              de(t, i, s);
            }
        }
      } catch (s) {
        de(t, t.return, s);
      }
      if (t === e) {
        _ = null;
        break;
      }
      var o = t.sibling;
      if (o !== null) {
        o.return = t.return, _ = o;
        break;
      }
      _ = t.return;
    }
  }
  var yf = Math.ceil, Sl = _e.ReactCurrentDispatcher, ci = _e.ReactCurrentOwner, st = _e.ReactCurrentBatchConfig, H = 0, Ne = null, we = null, Me = 0, nt = 0, Dn = At(0), Se = 0, Sr = null, an = 0, xl = 0, fi = 0, xr = null, Ye = null, di = 0, Fn = 1 / 0, Mt = null, _l = !1, pi = null, Kt = null, El = !1, Yt = null, Cl = 0, _r = 0, hi = null, Nl = -1, zl = 0;
  function Be() {
    return (H & 6) !== 0 ? ve() : Nl !== -1 ? Nl : Nl = ve();
  }
  function Gt(e) {
    return (e.mode & 1) === 0 ? 1 : (H & 2) !== 0 && Me !== 0 ? Me & -Me : bc.transition !== null ? (zl === 0 && (zl = no()), zl) : (e = J, e !== 0 || (e = window.event, e = e === void 0 ? 16 : fo(e.type)), e);
  }
  function wt(e, t, n, r) {
    if (50 < _r) throw _r = 0, hi = null, Error(h(185));
    Yn(e, n, r), ((H & 2) === 0 || e !== Ne) && (e === Ne && ((H & 2) === 0 && (xl |= n), Se === 4 && Xt(e, Me)), Ge(e, r), n === 1 && H === 0 && (t.mode & 1) === 0 && (Fn = ve() + 500, tl && Vt()));
  }
  function Ge(e, t) {
    var n = e.callbackNode;
    ba(e, t);
    var r = Fr(e, e === Ne ? Me : 0);
    if (r === 0) n !== null && bi(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && bi(n), t === 1) e.tag === 0 ? qc(da.bind(null, e)) : Jo(da.bind(null, e)), Gc(function() {
        (H & 6) === 0 && Vt();
      }), n = null;
      else {
        switch (ro(r)) {
          case 1:
            n = Yl;
            break;
          case 4:
            n = eo;
            break;
          case 16:
            n = Mr;
            break;
          case 536870912:
            n = to;
            break;
          default:
            n = Mr;
        }
        n = ka(n, fa.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function fa(e, t) {
    if (Nl = -1, zl = 0, (H & 6) !== 0) throw Error(h(327));
    var n = e.callbackNode;
    if (In() && e.callbackNode !== n) return null;
    var r = Fr(e, e === Ne ? Me : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Pl(e, r);
    else {
      t = r;
      var l = H;
      H |= 2;
      var u = ha();
      (Ne !== e || Me !== t) && (Mt = null, Fn = ve() + 500, fn(e, t));
      do
        try {
          kf();
          break;
        } catch (o) {
          pa(e, o);
        }
      while (!0);
      Mu(), Sl.current = u, H = l, we !== null ? t = 0 : (Ne = null, Me = 0, t = Se);
    }
    if (t !== 0) {
      if (t === 2 && (l = Gl(e), l !== 0 && (r = l, t = mi(e, l))), t === 1) throw n = Sr, fn(e, 0), Xt(e, r), Ge(e, ve()), n;
      if (t === 6) Xt(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !gf(l) && (t = Pl(e, r), t === 2 && (u = Gl(e), u !== 0 && (r = u, t = mi(e, u))), t === 1)) throw n = Sr, fn(e, 0), Xt(e, r), Ge(e, ve()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(h(345));
          case 2:
            dn(e, Ye, Mt);
            break;
          case 3:
            if (Xt(e, r), (r & 130023424) === r && (t = di + 500 - ve(), 10 < t)) {
              if (Fr(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                Be(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = Su(dn.bind(null, e, Ye, Mt), t);
              break;
            }
            dn(e, Ye, Mt);
            break;
          case 4:
            if (Xt(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var i = 31 - pt(r);
              u = 1 << i, i = t[i], i > l && (l = i), r &= ~u;
            }
            if (r = l, r = ve() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * yf(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = Su(dn.bind(null, e, Ye, Mt), r);
              break;
            }
            dn(e, Ye, Mt);
            break;
          case 5:
            dn(e, Ye, Mt);
            break;
          default:
            throw Error(h(329));
        }
      }
    }
    return Ge(e, ve()), e.callbackNode === n ? fa.bind(null, e) : null;
  }
  function mi(e, t) {
    var n = xr;
    return e.current.memoizedState.isDehydrated && (fn(e, t).flags |= 256), e = Pl(e, t), e !== 2 && (t = Ye, Ye = n, t !== null && vi(t)), e;
  }
  function vi(e) {
    Ye === null ? Ye = e : Ye.push.apply(Ye, e);
  }
  function gf(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var l = n[r], u = l.getSnapshot;
          l = l.value;
          try {
            if (!ht(u(), l)) return !1;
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
  function Xt(e, t) {
    for (t &= ~fi, t &= ~xl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - pt(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function da(e) {
    if ((H & 6) !== 0) throw Error(h(327));
    In();
    var t = Fr(e, 0);
    if ((t & 1) === 0) return Ge(e, ve()), null;
    var n = Pl(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Gl(e);
      r !== 0 && (t = r, n = mi(e, r));
    }
    if (n === 1) throw n = Sr, fn(e, 0), Xt(e, t), Ge(e, ve()), n;
    if (n === 6) throw Error(h(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, dn(e, Ye, Mt), Ge(e, ve()), null;
  }
  function yi(e, t) {
    var n = H;
    H |= 1;
    try {
      return e(t);
    } finally {
      H = n, H === 0 && (Fn = ve() + 500, tl && Vt());
    }
  }
  function cn(e) {
    Yt !== null && Yt.tag === 0 && (H & 6) === 0 && In();
    var t = H;
    H |= 1;
    var n = st.transition, r = J;
    try {
      if (st.transition = null, J = 1, e) return e();
    } finally {
      J = r, st.transition = n, H = t, (H & 6) === 0 && Vt();
    }
  }
  function gi() {
    nt = Dn.current, oe(Dn);
  }
  function fn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Yc(n)), we !== null) for (n = we.return; n !== null; ) {
      var r = n;
      switch (zu(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && br();
          break;
        case 3:
          Mn(), oe(We), oe(Oe), Au();
          break;
        case 5:
          Uu(r);
          break;
        case 4:
          Mn();
          break;
        case 13:
          oe(ae);
          break;
        case 19:
          oe(ae);
          break;
        case 10:
          ju(r.type._context);
          break;
        case 22:
        case 23:
          gi();
      }
      n = n.return;
    }
    if (Ne = e, we = e = Zt(e.current, null), Me = nt = t, Se = 0, Sr = null, fi = xl = an = 0, Ye = xr = null, un !== null) {
      for (t = 0; t < un.length; t++) if (n = un[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, u = n.pending;
        if (u !== null) {
          var i = u.next;
          u.next = l, r.next = i;
        }
        n.pending = r;
      }
      un = null;
    }
    return e;
  }
  function pa(e, t) {
    do {
      var n = we;
      try {
        if (Mu(), fl.current = ml, dl) {
          for (var r = ce.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          dl = !1;
        }
        if (sn = 0, Ce = ke = ce = null, mr = !1, vr = 0, ci.current = null, n === null || n.return === null) {
          Se = 1, Sr = t, we = null;
          break;
        }
        e: {
          var u = e, i = n.return, o = n, s = t;
          if (t = Me, o.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
            var p = s, y = o, g = y.tag;
            if ((y.mode & 1) === 0 && (g === 0 || g === 11 || g === 15)) {
              var v = y.alternate;
              v ? (y.updateQueue = v.updateQueue, y.memoizedState = v.memoizedState, y.lanes = v.lanes) : (y.updateQueue = null, y.memoizedState = null);
            }
            var S = Us(i);
            if (S !== null) {
              S.flags &= -257, $s(S, i, o, u, t), S.mode & 1 && Is(u, p, t), t = S, s = p;
              var E = t.updateQueue;
              if (E === null) {
                var N = /* @__PURE__ */ new Set();
                N.add(s), t.updateQueue = N;
              } else E.add(s);
              break e;
            } else {
              if ((t & 1) === 0) {
                Is(u, p, t), wi();
                break e;
              }
              s = Error(h(426));
            }
          } else if (se && o.mode & 1) {
            var ye = Us(i);
            if (ye !== null) {
              (ye.flags & 65536) === 0 && (ye.flags |= 256), $s(ye, i, o, u, t), Ru(jn(s, o));
              break e;
            }
          }
          u = s = jn(s, o), Se !== 4 && (Se = 2), xr === null ? xr = [u] : xr.push(u), u = i;
          do {
            switch (u.tag) {
              case 3:
                u.flags |= 65536, t &= -t, u.lanes |= t;
                var f = Ds(u, s, t);
                ss(u, f);
                break e;
              case 1:
                o = s;
                var a = u.type, d = u.stateNode;
                if ((u.flags & 128) === 0 && (typeof a.getDerivedStateFromError == "function" || d !== null && typeof d.componentDidCatch == "function" && (Kt === null || !Kt.has(d)))) {
                  u.flags |= 65536, t &= -t, u.lanes |= t;
                  var w = Fs(u, o, t);
                  ss(u, w);
                  break e;
                }
            }
            u = u.return;
          } while (u !== null);
        }
        va(n);
      } catch (z) {
        t = z, we === n && n !== null && (we = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function ha() {
    var e = Sl.current;
    return Sl.current = ml, e === null ? ml : e;
  }
  function wi() {
    (Se === 0 || Se === 3 || Se === 2) && (Se = 4), Ne === null || (an & 268435455) === 0 && (xl & 268435455) === 0 || Xt(Ne, Me);
  }
  function Pl(e, t) {
    var n = H;
    H |= 2;
    var r = ha();
    (Ne !== e || Me !== t) && (Mt = null, fn(e, t));
    do
      try {
        wf();
        break;
      } catch (l) {
        pa(e, l);
      }
    while (!0);
    if (Mu(), H = n, Sl.current = r, we !== null) throw Error(h(261));
    return Ne = null, Me = 0, Se;
  }
  function wf() {
    for (; we !== null; ) ma(we);
  }
  function kf() {
    for (; we !== null && !Wa(); ) ma(we);
  }
  function ma(e) {
    var t = wa(e.alternate, e, nt);
    e.memoizedProps = e.pendingProps, t === null ? va(e) : we = t, ci.current = null;
  }
  function va(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = df(n, t, nt), n !== null) {
          we = n;
          return;
        }
      } else {
        if (n = pf(n, t), n !== null) {
          n.flags &= 32767, we = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Se = 6, we = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        we = t;
        return;
      }
      we = t = e;
    } while (t !== null);
    Se === 0 && (Se = 5);
  }
  function dn(e, t, n) {
    var r = J, l = st.transition;
    try {
      st.transition = null, J = 1, Sf(e, t, n, r);
    } finally {
      st.transition = l, J = r;
    }
    return null;
  }
  function Sf(e, t, n, r) {
    do
      In();
    while (Yt !== null);
    if ((H & 6) !== 0) throw Error(h(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(h(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var u = n.lanes | n.childLanes;
    if (ec(e, u), e === Ne && (we = Ne = null, Me = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || El || (El = !0, ka(Mr, function() {
      return In(), null;
    })), u = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || u) {
      u = st.transition, st.transition = null;
      var i = J;
      J = 1;
      var o = H;
      H |= 4, ci.current = null, mf(e, n), ia(n, e), Ac(wu), $r = !!gu, wu = gu = null, e.current = n, vf(n), Qa(), H = o, J = i, st.transition = u;
    } else e.current = n;
    if (El && (El = !1, Yt = e, Cl = l), u = e.pendingLanes, u === 0 && (Kt = null), Ga(n.stateNode), Ge(e, ve()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (_l) throw _l = !1, e = pi, pi = null, e;
    return (Cl & 1) !== 0 && e.tag !== 0 && In(), u = e.pendingLanes, (u & 1) !== 0 ? e === hi ? _r++ : (_r = 0, hi = e) : _r = 0, Vt(), null;
  }
  function In() {
    if (Yt !== null) {
      var e = ro(Cl), t = st.transition, n = J;
      try {
        if (st.transition = null, J = 16 > e ? 16 : e, Yt === null) var r = !1;
        else {
          if (e = Yt, Yt = null, Cl = 0, (H & 6) !== 0) throw Error(h(331));
          var l = H;
          for (H |= 4, _ = e.current; _ !== null; ) {
            var u = _, i = u.child;
            if ((_.flags & 16) !== 0) {
              var o = u.deletions;
              if (o !== null) {
                for (var s = 0; s < o.length; s++) {
                  var p = o[s];
                  for (_ = p; _ !== null; ) {
                    var y = _;
                    switch (y.tag) {
                      case 0:
                      case 11:
                      case 15:
                        kr(8, y, u);
                    }
                    var g = y.child;
                    if (g !== null) g.return = y, _ = g;
                    else for (; _ !== null; ) {
                      y = _;
                      var v = y.sibling, S = y.return;
                      if (ta(y), y === p) {
                        _ = null;
                        break;
                      }
                      if (v !== null) {
                        v.return = S, _ = v;
                        break;
                      }
                      _ = S;
                    }
                  }
                }
                var E = u.alternate;
                if (E !== null) {
                  var N = E.child;
                  if (N !== null) {
                    E.child = null;
                    do {
                      var ye = N.sibling;
                      N.sibling = null, N = ye;
                    } while (N !== null);
                  }
                }
                _ = u;
              }
            }
            if ((u.subtreeFlags & 2064) !== 0 && i !== null) i.return = u, _ = i;
            else e: for (; _ !== null; ) {
              if (u = _, (u.flags & 2048) !== 0) switch (u.tag) {
                case 0:
                case 11:
                case 15:
                  kr(9, u, u.return);
              }
              var f = u.sibling;
              if (f !== null) {
                f.return = u.return, _ = f;
                break e;
              }
              _ = u.return;
            }
          }
          var a = e.current;
          for (_ = a; _ !== null; ) {
            i = _;
            var d = i.child;
            if ((i.subtreeFlags & 2064) !== 0 && d !== null) d.return = i, _ = d;
            else e: for (i = a; _ !== null; ) {
              if (o = _, (o.flags & 2048) !== 0) try {
                switch (o.tag) {
                  case 0:
                  case 11:
                  case 15:
                    kl(9, o);
                }
              } catch (z) {
                de(o, o.return, z);
              }
              if (o === i) {
                _ = null;
                break e;
              }
              var w = o.sibling;
              if (w !== null) {
                w.return = o.return, _ = w;
                break e;
              }
              _ = o.return;
            }
          }
          if (H = l, Vt(), kt && typeof kt.onPostCommitFiberRoot == "function") try {
            kt.onPostCommitFiberRoot(jr, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        J = n, st.transition = t;
      }
    }
    return !1;
  }
  function ya(e, t, n) {
    t = jn(n, t), t = Ds(e, t, 1), e = Wt(e, t, 1), t = Be(), e !== null && (Yn(e, 1, t), Ge(e, t));
  }
  function de(e, t, n) {
    if (e.tag === 3) ya(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        ya(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Kt === null || !Kt.has(r))) {
          e = jn(n, e), e = Fs(t, e, 1), t = Wt(t, e, 1), e = Be(), t !== null && (Yn(t, 1, e), Ge(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function xf(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Be(), e.pingedLanes |= e.suspendedLanes & n, Ne === e && (Me & n) === n && (Se === 4 || Se === 3 && (Me & 130023424) === Me && 500 > ve() - di ? fn(e, 0) : fi |= n), Ge(e, t);
  }
  function ga(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Dr, Dr <<= 1, (Dr & 130023424) === 0 && (Dr = 4194304)));
    var n = Be();
    e = Tt(e, t), e !== null && (Yn(e, t, n), Ge(e, n));
  }
  function _f(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), ga(e, n);
  }
  function Ef(e, t) {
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
    r !== null && r.delete(t), ga(e, n);
  }
  var wa;
  wa = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || We.current) Ke = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Ke = !1, ff(e, t, n);
      Ke = (e.flags & 131072) !== 0;
    }
    else Ke = !1, se && (t.flags & 1048576) !== 0 && qo(t, rl, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        gl(e, t), e = t.pendingProps;
        var l = Cn(t, Oe.current);
        Ln(t, n), l = Hu(null, t, r, e, l, n);
        var u = Wu();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Qe(r) ? (u = !0, el(t)) : u = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Fu(t), l.updater = vl, t.stateNode = l, l._reactInternals = t, Zu(t, r, e, n), t = ei(null, t, r, !0, u, n)) : (t.tag = 0, se && u && Nu(t), Ae(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (gl(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Nf(r), e = vt(r, e), l) {
            case 0:
              t = bu(null, t, r, e, n);
              break e;
            case 1:
              t = Qs(null, t, r, e, n);
              break e;
            case 11:
              t = As(null, t, r, e, n);
              break e;
            case 14:
              t = Bs(null, t, r, vt(r.type, e), n);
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
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : vt(r, l), bu(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : vt(r, l), Qs(e, t, r, l, n);
      case 3:
        e: {
          if (Ks(t), e === null) throw Error(h(387));
          r = t.pendingProps, u = t.memoizedState, l = u.element, os(e, t), al(t, r, null, n);
          var i = t.memoizedState;
          if (r = i.element, u.isDehydrated) if (u = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
            l = jn(Error(h(423)), t), t = Ys(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = jn(Error(h(424)), t), t = Ys(e, t, r, n, l);
            break e;
          } else for (tt = $t(t.stateNode.containerInfo.firstChild), et = t, se = !0, mt = null, n = us(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Pn(), r === l) {
              t = Lt(e, t, n);
              break e;
            }
            Ae(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return cs(t), e === null && Tu(t), r = t.type, l = t.pendingProps, u = e !== null ? e.memoizedProps : null, i = l.children, ku(r, l) ? i = null : u !== null && ku(r, u) && (t.flags |= 32), Ws(e, t), Ae(e, t, i, n), t.child;
      case 6:
        return e === null && Tu(t), null;
      case 13:
        return Gs(e, t, n);
      case 4:
        return Iu(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Tn(t, null, r, n) : Ae(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : vt(r, l), As(e, t, r, l, n);
      case 7:
        return Ae(e, t, t.pendingProps, n), t.child;
      case 8:
        return Ae(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return Ae(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, u = t.memoizedProps, i = l.value, re(il, r._currentValue), r._currentValue = i, u !== null) if (ht(u.value, i)) {
            if (u.children === l.children && !We.current) {
              t = Lt(e, t, n);
              break e;
            }
          } else for (u = t.child, u !== null && (u.return = t); u !== null; ) {
            var o = u.dependencies;
            if (o !== null) {
              i = u.child;
              for (var s = o.firstContext; s !== null; ) {
                if (s.context === r) {
                  if (u.tag === 1) {
                    s = Rt(-1, n & -n), s.tag = 2;
                    var p = u.updateQueue;
                    if (p !== null) {
                      p = p.shared;
                      var y = p.pending;
                      y === null ? s.next = s : (s.next = y.next, y.next = s), p.pending = s;
                    }
                  }
                  u.lanes |= n, s = u.alternate, s !== null && (s.lanes |= n), Ou(
                    u.return,
                    n,
                    t
                  ), o.lanes |= n;
                  break;
                }
                s = s.next;
              }
            } else if (u.tag === 10) i = u.type === t.type ? null : u.child;
            else if (u.tag === 18) {
              if (i = u.return, i === null) throw Error(h(341));
              i.lanes |= n, o = i.alternate, o !== null && (o.lanes |= n), Ou(i, n, t), i = u.sibling;
            } else i = u.child;
            if (i !== null) i.return = u;
            else for (i = u; i !== null; ) {
              if (i === t) {
                i = null;
                break;
              }
              if (u = i.sibling, u !== null) {
                u.return = i.return, i = u;
                break;
              }
              i = i.return;
            }
            u = i;
          }
          Ae(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, r = t.pendingProps.children, Ln(t, n), l = it(l), r = r(l), t.flags |= 1, Ae(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = vt(r, t.pendingProps), l = vt(r.type, l), Bs(e, t, r, l, n);
      case 15:
        return Vs(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : vt(r, l), gl(e, t), t.tag = 1, Qe(r) ? (e = !0, el(t)) : e = !1, Ln(t, n), js(t, r, l), Zu(t, r, l, n), ei(null, t, r, !0, e, n);
      case 19:
        return Zs(e, t, n);
      case 22:
        return Hs(e, t, n);
    }
    throw Error(h(156, t.tag));
  };
  function ka(e, t) {
    return qi(e, t);
  }
  function Cf(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function at(e, t, n, r) {
    return new Cf(e, t, n, r);
  }
  function ki(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Nf(e) {
    if (typeof e == "function") return ki(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === qe) return 11;
      if (e === He) return 14;
    }
    return 2;
  }
  function Zt(e, t) {
    var n = e.alternate;
    return n === null ? (n = at(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Tl(e, t, n, r, l, u) {
    var i = 2;
    if (r = e, typeof e == "function") ki(e) && (i = 1);
    else if (typeof e == "string") i = 5;
    else e: switch (e) {
      case ne:
        return pn(n.children, l, u, t);
      case Ue:
        i = 8, l |= 8;
        break;
      case Ze:
        return e = at(12, n, t, l | 2), e.elementType = Ze, e.lanes = u, e;
      case Pe:
        return e = at(13, n, t, l), e.elementType = Pe, e.lanes = u, e;
      case Te:
        return e = at(19, n, t, l), e.elementType = Te, e.lanes = u, e;
      case ue:
        return Rl(n, l, u, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case ft:
            i = 10;
            break e;
          case Je:
            i = 9;
            break e;
          case qe:
            i = 11;
            break e;
          case He:
            i = 14;
            break e;
          case Re:
            i = 16, r = null;
            break e;
        }
        throw Error(h(130, e == null ? e : typeof e, ""));
    }
    return t = at(i, n, t, l), t.elementType = e, t.type = r, t.lanes = u, t;
  }
  function pn(e, t, n, r) {
    return e = at(7, e, r, t), e.lanes = n, e;
  }
  function Rl(e, t, n, r) {
    return e = at(22, e, r, t), e.elementType = ue, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Si(e, t, n) {
    return e = at(6, e, null, t), e.lanes = n, e;
  }
  function xi(e, t, n) {
    return t = at(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function zf(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Xl(0), this.expirationTimes = Xl(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Xl(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function _i(e, t, n, r, l, u, i, o, s) {
    return e = new zf(e, t, n, o, s), t === 1 ? (t = 1, u === !0 && (t |= 8)) : t = 0, u = at(3, null, null, t), e.current = u, u.stateNode = e, u.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Fu(u), e;
  }
  function Pf(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Ee, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function Sa(e) {
    if (!e) return Bt;
    e = e._reactInternals;
    e: {
      if (en(e) !== e || e.tag !== 1) throw Error(h(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (Qe(t.type)) {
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
      if (Qe(n)) return Xo(e, n, t);
    }
    return t;
  }
  function xa(e, t, n, r, l, u, i, o, s) {
    return e = _i(n, r, !0, e, l, u, i, o, s), e.context = Sa(null), n = e.current, r = Be(), l = Gt(n), u = Rt(r, l), u.callback = t ?? null, Wt(n, u, l), e.current.lanes = l, Yn(e, l, r), Ge(e, r), e;
  }
  function Ll(e, t, n, r) {
    var l = t.current, u = Be(), i = Gt(l);
    return n = Sa(n), t.context === null ? t.context = n : t.pendingContext = n, t = Rt(u, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Wt(l, t, i), e !== null && (wt(e, l, i, u), sl(e, l, i)), i;
  }
  function Ml(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function _a(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Ei(e, t) {
    _a(e, t), (e = e.alternate) && _a(e, t);
  }
  function Tf() {
    return null;
  }
  var Ea = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Ci(e) {
    this._internalRoot = e;
  }
  jl.prototype.render = Ci.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(h(409));
    Ll(e, t, null, null);
  }, jl.prototype.unmount = Ci.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      cn(function() {
        Ll(null, e, null, null);
      }), t[Ct] = null;
    }
  };
  function jl(e) {
    this._internalRoot = e;
  }
  jl.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = io();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Ft.length && t !== 0 && t < Ft[n].priority; n++) ;
      Ft.splice(n, 0, e), n === 0 && ao(e);
    }
  };
  function Ni(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Ol(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Ca() {
  }
  function Rf(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var u = r;
        r = function() {
          var p = Ml(i);
          u.call(p);
        };
      }
      var i = xa(t, r, e, 0, null, !1, !1, "", Ca);
      return e._reactRootContainer = i, e[Ct] = i.current, or(e.nodeType === 8 ? e.parentNode : e), cn(), i;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var p = Ml(s);
        o.call(p);
      };
    }
    var s = _i(e, 0, !1, null, null, !1, !1, "", Ca);
    return e._reactRootContainer = s, e[Ct] = s.current, or(e.nodeType === 8 ? e.parentNode : e), cn(function() {
      Ll(t, s, n, r);
    }), s;
  }
  function Dl(e, t, n, r, l) {
    var u = n._reactRootContainer;
    if (u) {
      var i = u;
      if (typeof l == "function") {
        var o = l;
        l = function() {
          var s = Ml(i);
          o.call(s);
        };
      }
      Ll(t, i, e, l);
    } else i = Rf(n, t, e, l, r);
    return Ml(i);
  }
  lo = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Kn(t.pendingLanes);
          n !== 0 && (Zl(t, n | 1), Ge(t, ve()), (H & 6) === 0 && (Fn = ve() + 500, Vt()));
        }
        break;
      case 13:
        cn(function() {
          var r = Tt(e, 1);
          if (r !== null) {
            var l = Be();
            wt(r, e, 1, l);
          }
        }), Ei(e, 1);
    }
  }, Jl = function(e) {
    if (e.tag === 13) {
      var t = Tt(e, 134217728);
      if (t !== null) {
        var n = Be();
        wt(t, e, 134217728, n);
      }
      Ei(e, 134217728);
    }
  }, uo = function(e) {
    if (e.tag === 13) {
      var t = Gt(e), n = Tt(e, t);
      if (n !== null) {
        var r = Be();
        wt(n, e, t, r);
      }
      Ei(e, t);
    }
  }, io = function() {
    return J;
  }, oo = function(e, t) {
    var n = J;
    try {
      return J = e, t();
    } finally {
      J = n;
    }
  }, Hl = function(e, t, n) {
    switch (t) {
      case "input":
        if (An(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = qr(r);
              if (!l) throw Error(h(90));
              Un(r), An(r, l);
            }
          }
        }
        break;
      case "textarea":
        Fi(e, n);
        break;
      case "select":
        t = n.value, t != null && me(e, !!n.multiple, t, !1);
    }
  }, Qi = yi, Ki = cn;
  var Lf = { usingClientEntryPoint: !1, Events: [cr, _n, qr, Hi, Wi, yi] }, Er = { findFiberByHostInstance: tn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Mf = { bundleType: Er.bundleType, version: Er.version, rendererPackageName: Er.rendererPackageName, rendererConfig: Er.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: _e.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Zi(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Er.findFiberByHostInstance || Tf, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Fl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Fl.isDisabled && Fl.supportsFiber) try {
      jr = Fl.inject(Mf), kt = Fl;
    } catch {
    }
  }
  return Xe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Lf, Xe.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Ni(t)) throw Error(h(200));
    return Pf(e, t, null, n);
  }, Xe.createRoot = function(e, t) {
    if (!Ni(e)) throw Error(h(299));
    var n = !1, r = "", l = Ea;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = _i(e, 1, !1, null, null, n, !1, r, l), e[Ct] = t.current, or(e.nodeType === 8 ? e.parentNode : e), new Ci(t);
  }, Xe.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(h(188)) : (e = Object.keys(e).join(","), Error(h(268, e)));
    return e = Zi(t), e = e === null ? null : e.stateNode, e;
  }, Xe.flushSync = function(e) {
    return cn(e);
  }, Xe.hydrate = function(e, t, n) {
    if (!Ol(t)) throw Error(h(200));
    return Dl(null, e, t, !0, n);
  }, Xe.hydrateRoot = function(e, t, n) {
    if (!Ni(e)) throw Error(h(405));
    var r = n != null && n.hydratedSources || null, l = !1, u = "", i = Ea;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (u = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = xa(t, null, e, 1, n ?? null, l, !1, u, i), e[Ct] = t.current, or(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new jl(t);
  }, Xe.render = function(e, t, n) {
    if (!Ol(t)) throw Error(h(200));
    return Dl(null, e, t, !1, n);
  }, Xe.unmountComponentAtNode = function(e) {
    if (!Ol(e)) throw Error(h(40));
    return e._reactRootContainer ? (cn(function() {
      Dl(null, null, e, !1, function() {
        e._reactRootContainer = null, e[Ct] = null;
      });
    }), !0) : !1;
  }, Xe.unstable_batchedUpdates = yi, Xe.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Ol(n)) throw Error(h(200));
    if (e == null || e._reactInternals === void 0) throw Error(h(38));
    return Dl(e, t, n, !1, r);
  }, Xe.version = "18.3.1-next-f1338f8080-20240426", Xe;
}
var La;
function Af() {
  if (La) return Pi.exports;
  La = 1;
  function C() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(C);
      } catch (L) {
        console.error(L);
      }
  }
  return C(), Pi.exports = $f(), Pi.exports;
}
var Ma;
function Bf() {
  if (Ma) return Il;
  Ma = 1;
  var C = Af();
  return Il.createRoot = C.createRoot, Il.hydrateRoot = C.hydrateRoot, Il;
}
var Vf = Bf(), Li = { exports: {} }, Cr = {};
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ja;
function Hf() {
  if (ja) return Cr;
  ja = 1;
  var C = ji(), L = Symbol.for("react.element"), h = Symbol.for("react.fragment"), ge = Object.prototype.hasOwnProperty, pe = C.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, xe = { key: !0, ref: !0, __self: !0, __source: !0 };
  function K(te, A, fe) {
    var le, U = {}, b = null, je = null;
    fe !== void 0 && (b = "" + fe), A.key !== void 0 && (b = "" + A.key), A.ref !== void 0 && (je = A.ref);
    for (le in A) ge.call(A, le) && !xe.hasOwnProperty(le) && (U[le] = A[le]);
    if (te && te.defaultProps) for (le in A = te.defaultProps, A) U[le] === void 0 && (U[le] = A[le]);
    return { $$typeof: L, type: te, key: b, ref: je, props: U, _owner: pe.current };
  }
  return Cr.Fragment = h, Cr.jsx = K, Cr.jsxs = K, Cr;
}
var Oa;
function Wf() {
  return Oa || (Oa = 1, Li.exports = Hf()), Li.exports;
}
var j = Wf();
const Qf = [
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
];
async function Kf(C) {
  const [L, h] = await Promise.all([
    C.callWS({ type: "config/entities/get" }),
    C.callWS({ type: "config/device_registry/list" })
  ]), ge = L.filter((K) => K.platform === "heizungswaechter"), pe = /* @__PURE__ */ new Map();
  for (const K of ge) {
    const te = K.device_id || "_";
    pe.has(te) || pe.set(te, {});
    const A = pe.get(te), fe = K.unique_id || "", le = fe.indexOf("_"), U = le >= 0 ? fe.slice(le + 1) : fe;
    Qf.includes(U) && (A[U] = K.entity_id);
  }
  const xe = new Map(h.map((K) => [K.id, K]));
  return Array.from(pe.entries()).map(([K, te]) => {
    const A = xe.get(K);
    return {
      id: K,
      map: te,
      name: A?.name_by_user || A?.name || "HeizungsWächter"
    };
  });
}
function Yf({ on: C }) {
  return /* @__PURE__ */ j.jsx(
    "svg",
    {
      className: `hw-flame${C ? " on" : ""}`,
      viewBox: "0 0 24 24",
      "aria-hidden": "true",
      children: /* @__PURE__ */ j.jsx("path", { d: "M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z" })
    }
  );
}
function Mi({ title: C, tiles: L }) {
  return /* @__PURE__ */ j.jsxs("div", { className: "hw-section", children: [
    /* @__PURE__ */ j.jsx("div", { className: "hw-section-title", children: C }),
    /* @__PURE__ */ j.jsx("div", { className: "hw-grid", children: L.map((h) => /* @__PURE__ */ j.jsxs("div", { className: "hw-tile", children: [
      /* @__PURE__ */ j.jsx("div", { className: "hw-tile-label", children: h.label }),
      /* @__PURE__ */ j.jsx("div", { className: "hw-tile-value", children: h.value })
    ] }, h.label)) })
  ] });
}
const Da = /* @__PURE__ */ new Map();
function Gf(C, L) {
  const h = `${C}|${L}`;
  let ge = Da.get(h);
  return ge || (ge = new Intl.NumberFormat(C, {
    minimumFractionDigits: L,
    maximumFractionDigits: L
  }), Da.set(h, ge)), ge;
}
function Xf({ hass: C, config: L }) {
  const [h, ge] = ct.useState(null), [pe, xe] = ct.useState(!1), [K, te] = ct.useState(null), [, A] = ct.useState(0), fe = ct.useRef(null);
  ct.useEffect(() => {
    let O = !0;
    const V = () => Kf(C).then((dt) => {
      O && (fe.current = dt, ge(dt), xe(!1));
    }).catch(() => {
      O && fe.current === null && xe(!0);
    });
    V();
    const me = setTimeout(V, 5e3);
    return () => {
      O = !1, clearTimeout(me);
    };
  }, [C.connected]);
  const le = L.entities && typeof L.entities == "object" ? L.entities : null, U = ct.useMemo(() => {
    if (!h || h.length === 0) return null;
    if (L.device) {
      const O = h.find(
        (V) => V.name === L.device || V.id === L.device
      );
      if (O) return O;
    }
    if (K) {
      const O = h.find((V) => V.id === K);
      if (O) return O;
    }
    return h[0];
  }, [h, L.device, K]), b = le || U && U.map || {}, je = (O) => {
    const V = b[O];
    if (!V || !C.states) return null;
    const me = C.states[V];
    return !me || me.state === "unknown" || me.state === "unavailable" ? null : me;
  }, Y = (O) => {
    const V = je(O);
    if (!V) return null;
    const me = parseFloat(V.state);
    return Number.isFinite(me) ? me : null;
  }, q = (O) => {
    const V = je(O);
    return V && V.attributes && V.attributes.unit_of_measurement || "";
  }, G = C.language || "de", X = (O, V) => Gf(G, V).format(O), rt = (O) => {
    if (O == null) return "–";
    if (O < 60) return `${X(O, 0)} min`;
    const V = Math.round(O), me = Math.floor(V / 60), dt = V % 60;
    return `${X(me, 0)} h ${X(dt, 0)} min`;
  }, Ve = (O) => O == null ? "–" : O < 10 ? `${X(O, 1)} h` : `${X(O, 0)} h`, _e = (O) => {
    const V = Math.floor(O / 3600), me = Math.floor(O % 3600 / 60), dt = Math.floor(O % 60);
    return V > 0 ? `${V}:${String(me).padStart(2, "0")}:${String(dt).padStart(2, "0")}` : `${me}:${String(dt).padStart(2, "0")} min`;
  }, he = je("status"), Ee = !!b.status, ne = !!(he && he.state === "AN"), Ue = Ee && !he;
  ct.useEffect(() => {
    if (!ne) return;
    const O = setInterval(() => A((V) => V + 1), 1e3);
    return () => clearInterval(O);
  }, [ne]);
  const Ze = Y("temperatur"), ft = q("temperatur") || "°C", Je = he && he.attributes ? he.attributes["schwellwert_°C"] : null, qe = he && he.attributes ? he.attributes.brennerleistung_kW : null, Pe = Ze != null && Je != null && Je > 0 ? Math.min(100, Math.max(0, Ze / Je * 100)) : null, Te = Y("laufzeit_aktuell"), He = ct.useRef(null), [Re, ue] = ct.useState({ base: 0, at: Date.now() });
  ct.useEffect(() => {
    ne && Te !== null ? Te !== He.current && (He.current = Te, ue({ base: Te * 60, at: Date.now() })) : ne || (He.current = null, ue({ base: 0, at: Date.now() }));
  }, [ne, Te]);
  const k = ne ? Math.max(
    0,
    Re.base + (Date.now() - Re.at) / 1e3
  ) : 0, P = Y("kwh_heute"), x = Y("kosten_heute"), c = Y("taktungen_heute"), m = Y("laufzeit_heute"), D = Y("kwh_monat"), F = Y("kosten_monat"), $ = Y("taktungen_monat"), B = Y("laufzeit_monat"), Z = Y("kwh_gesamt"), W = Y("kosten_gesamt"), ee = Y("taktungen_gesamt"), $e = Y("laufzeit_gesamt"), qt = Y("volumen_heute"), Un = Y("volumen_monat"), bt = q("volumen_heute") || q("volumen_monat"), $n = [
    { label: "Laufzeit", value: rt(m) },
    { label: "Energie", value: P == null ? "–" : `${X(P, 2)} kWh` },
    { label: "Kosten", value: x == null ? "–" : `${X(x, 2)} €` },
    { label: "Starts", value: c == null ? "–" : X(c, 0) }
  ], Nr = [
    { label: "Laufzeit", value: Ve(B) },
    { label: "Energie", value: D == null ? "–" : `${X(D, 2)} kWh` },
    { label: "Kosten", value: F == null ? "–" : `${X(F, 2)} €` },
    { label: "Starts", value: $ == null ? "–" : X($, 0) }
  ], zr = [
    { label: "Laufzeit", value: Ve($e) },
    { label: "Energie", value: Z == null ? "–" : `${X(Z, 2)} kWh` },
    { label: "Kosten", value: W == null ? "–" : `${X(W, 2)} €` },
    { label: "Starts", value: ee == null ? "–" : X(ee, 0) }
  ];
  if (pe && !le)
    return /* @__PURE__ */ j.jsx("ha-card", { children: /* @__PURE__ */ j.jsxs("div", { className: "hw-error", children: [
      "HeizungsWächter-Card konnte die Entities nicht laden.",
      /* @__PURE__ */ j.jsx("br", {}),
      "Alternativ manuell setzen:",
      /* @__PURE__ */ j.jsx("br", {}),
      /* @__PURE__ */ j.jsxs("code", { children: [
        "entities: ",
        "{ status: sensor.…, … }"
      ] })
    ] }) });
  if (!h && !le)
    return /* @__PURE__ */ j.jsx("ha-card", { children: /* @__PURE__ */ j.jsx("div", { className: "hw-placeholder", children: "Lade HeizungsWächter-Konfiguration…" }) });
  if (h && h.length === 0 && !le)
    return /* @__PURE__ */ j.jsx("ha-card", { children: /* @__PURE__ */ j.jsxs("div", { className: "hw-placeholder", children: [
      "Kein HeizungsWächter-Gerät gefunden.",
      /* @__PURE__ */ j.jsx("br", {}),
      "Integration unter Einstellungen → Geräte & Dienste einrichten."
    ] }) });
  const An = L.title || U && U.name || "HeizungsWächter", Pr = Ue ? "Sensor offline" : ne ? "Brennt" : Ee ? "Aus" : "Kein Status";
  return /* @__PURE__ */ j.jsx("ha-card", { children: /* @__PURE__ */ j.jsxs("div", { className: "hw-body", children: [
    /* @__PURE__ */ j.jsxs("div", { className: "hw-header", children: [
      /* @__PURE__ */ j.jsxs("div", { className: "hw-title", children: [
        /* @__PURE__ */ j.jsx(Yf, { on: ne }),
        /* @__PURE__ */ j.jsx("span", { children: An })
      ] }),
      /* @__PURE__ */ j.jsxs(
        "div",
        {
          className: `hw-chip${ne ? " on" : ""}${Ue ? " offline" : ""}`,
          children: [
            /* @__PURE__ */ j.jsx("span", { className: "hw-dot" }),
            Pr
          ]
        }
      )
    ] }),
    !le && !L.device && h && h.length > 1 && /* @__PURE__ */ j.jsx("div", { className: "hw-device-picker", children: h.map((O) => /* @__PURE__ */ j.jsx(
      "button",
      {
        type: "button",
        className: `hw-device${U && O.id === U.id ? " active" : ""}`,
        "aria-pressed": !!(U && O.id === U.id),
        onClick: () => te(O.id),
        children: O.name
      },
      O.id
    )) }),
    /* @__PURE__ */ j.jsxs("div", { className: "hw-temp-row", children: [
      /* @__PURE__ */ j.jsxs("div", { className: "hw-temp", children: [
        /* @__PURE__ */ j.jsx("span", { className: "hw-temp-value", children: Ze == null ? "–" : X(Ze, 1) }),
        /* @__PURE__ */ j.jsx("span", { className: "hw-temp-unit", children: ft })
      ] }),
      /* @__PURE__ */ j.jsxs("div", { className: "hw-temp-info", children: [
        /* @__PURE__ */ j.jsx("div", { className: "hw-temp-label", children: "Ofenrohr" }),
        Je != null && /* @__PURE__ */ j.jsxs("div", { className: "hw-sub", children: [
          "Schwellwert ",
          X(Je, 0),
          " °C"
        ] }),
        ne && qe != null && /* @__PURE__ */ j.jsxs("div", { className: "hw-sub", children: [
          "Brennerleistung ",
          X(qe, 1),
          " kW"
        ] }),
        ne && /* @__PURE__ */ j.jsxs("div", { className: "hw-session", children: [
          "Brennt seit ",
          _e(k)
        ] })
      ] })
    ] }),
    Pe != null && /* @__PURE__ */ j.jsx("div", { className: "hw-gauge", role: "presentation", children: /* @__PURE__ */ j.jsx(
      "div",
      {
        className: `hw-gauge-fill${Pe >= 85 ? " hot" : ""}`,
        style: { width: `${Math.round(Pe)}%` }
      }
    ) }),
    /* @__PURE__ */ j.jsx(Mi, { title: "Heute", tiles: $n }),
    /* @__PURE__ */ j.jsx(Mi, { title: "Monat", tiles: Nr }),
    /* @__PURE__ */ j.jsx(Mi, { title: "Gesamt", tiles: zr }),
    /* @__PURE__ */ j.jsxs("div", { className: "hw-footer", children: [
      /* @__PURE__ */ j.jsxs("span", { children: [
        "Brennstoff heute:",
        " ",
        /* @__PURE__ */ j.jsx("strong", { children: qt == null ? "–" : `${X(qt, 1)} ${bt}`.trim() })
      ] }),
      /* @__PURE__ */ j.jsxs("span", { children: [
        "Monat:",
        " ",
        /* @__PURE__ */ j.jsx("strong", { children: Un == null ? "–" : `${X(Un, 1)} ${bt}`.trim() })
      ] })
    ] })
  ] }) });
}
const Zf = `
:host {
  display: block;
}

ha-card {
  padding: 14px 16px 12px;
  color: var(--primary-text-color);
  --hw-accent: #ff7a3d;
  --hw-accent-dim: rgba(255, 122, 61, 0.16);
  --hw-good: var(--state-icon-color, #4caf50);
  --hw-muted: var(--secondary-text-color, #8b949e);
}

.hw-body {
  container-type: inline-size;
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
  width: 26px;
  height: 26px;
  flex-shrink: 0;
  fill: var(--hw-muted);
  transition: fill 0.4s ease;
}

.hw-flame.on {
  fill: var(--hw-accent);
  animation: hw-flicker 1.6s ease-in-out infinite;
}

@keyframes hw-flicker {
  0%, 100% { transform: scale(1); opacity: 0.95; }
  30%      { transform: scale(1.07); opacity: 1; }
  60%      { transform: scale(0.97); opacity: 0.88; }
}

@media (prefers-reduced-motion: reduce) {
  .hw-flame.on { animation: none; }
}

.hw-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 0.78em;
  font-weight: 600;
  background: var(--secondary-background-color, #eceff1);
  color: var(--hw-muted);
  white-space: nowrap;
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

/* ── Temperatur ────────────────────────────────────────────── */
.hw-temp-row {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 10px 2px 12px;
}

.hw-temp {
  display: flex;
  align-items: baseline;
  gap: 4px;
}

.hw-temp-value {
  font-size: 2.2em;
  font-weight: 700;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.hw-temp-unit {
  font-size: 1em;
  font-weight: 600;
  color: var(--hw-muted);
}

.hw-temp-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.hw-temp-label {
  font-size: 0.85em;
  color: var(--hw-muted);
}

.hw-sub {
  font-size: 0.8em;
  color: var(--hw-muted);
}

.hw-session {
  font-size: 0.85em;
  font-weight: 600;
  color: var(--hw-accent);
  font-variant-numeric: tabular-nums;
}

/* ── Geräte-Umschalter ─────────────────────────────────────── */
.hw-device-picker {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding-bottom: 8px;
}

.hw-device {
  font: inherit;
  font-size: 0.8em;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 999px;
  border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
  background: transparent;
  color: var(--hw-muted);
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
}

.hw-device:hover {
  color: var(--primary-text-color);
}

.hw-device.active {
  background: var(--hw-accent-dim);
  border-color: transparent;
  color: var(--hw-accent);
}

/* ── Temperatur-Gauge ──────────────────────────────────────── */
.hw-gauge {
  height: 6px;
  border-radius: 999px;
  background: var(--secondary-background-color, rgba(0, 0, 0, 0.08));
  overflow: hidden;
  margin: 0 2px 4px;
}

.hw-gauge-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--hw-accent);
  transition: width 0.6s ease;
}

.hw-gauge-fill.hot {
  background: linear-gradient(
    90deg,
    var(--hw-accent),
    var(--error-color, #f44336)
  );
}

/* ── Sektionen / Kacheln ───────────────────────────────────── */
.hw-section {
  padding-top: 8px;
}

.hw-section-title {
  font-size: 0.72em;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--hw-muted);
  margin-bottom: 6px;
}

.hw-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
}

.hw-tile {
  background: var(--secondary-background-color, rgba(0, 0, 0, 0.05));
  border-radius: 10px;
  padding: 8px 10px;
  min-width: 0;
  transition: background 0.2s ease;
}

.hw-tile-label {
  font-size: 0.72em;
  color: var(--hw-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hw-tile-value {
  font-size: 1.02em;
  font-weight: 700;
  margin-top: 2px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@container (max-width: 360px) {
  .hw-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* ── Fußzeile ──────────────────────────────────────────────── */
.hw-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 10px;
  padding-top: 8px;
  border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
  font-size: 0.78em;
  color: var(--hw-muted);
  flex-wrap: wrap;
}

.hw-footer strong {
  color: var(--primary-text-color);
  font-weight: 600;
}

/* ── Zustände: Laden / Fehler / leer ───────────────────────── */
.hw-placeholder {
  padding: 20px 4px;
  text-align: center;
  color: var(--hw-muted);
  font-size: 0.9em;
}

.hw-error {
  padding: 16px 4px;
  text-align: center;
  color: var(--error-color, #f44336);
  font-size: 0.9em;
}
`, Fa = "heizungswaechter-card";
window.customCards = window.customCards || [];
window.customCards.push({
  type: Fa,
  name: "HeizungsWächter",
  description: "Heizungs-Monitor: Brenner-Status, Ofenrohr-Temperatur, Laufzeit, Verbrauch, Kosten und Taktungen",
  preview: !0
});
class Oi extends HTMLElement {
  constructor() {
    super(), this._hass = null, this._config = {}, this._shadow = null, this._reactRoot = null;
  }
  set hass(L) {
    this._hass = L, this._render();
  }
  get hass() {
    return this._hass;
  }
  setConfig(L) {
    this._config = typeof L == "string" ? JSON.parse(L) : L || {}, this._mount(), this._render();
  }
  connectedCallback() {
    this._reactRoot || (this._mount(), this._render());
  }
  _mount() {
    if (this._reactRoot) return;
    this._shadow = this.attachShadow({ mode: "open" });
    const L = document.createElement("style");
    L.textContent = Zf, this._shadow.appendChild(L);
    const h = document.createElement("div");
    this._shadow.appendChild(h), this._reactRoot = Vf.createRoot(h);
  }
  _render() {
    !this._reactRoot || !this._hass || this._reactRoot.render(
      Ff.createElement(Xf, {
        hass: this._hass,
        config: this._config
      })
    );
  }
  getCardSize() {
    return 6;
  }
  // Sowohl statisch als auch am Objekt: je nach HA-Version fragt der
  // Sections-Editor die Klassen- oder Objektmethode ab.
  static getGridOptions() {
    return { columns: 6, min_columns: 4, rows: 7, min_rows: 6 };
  }
  getGridOptions() {
    return Oi.getGridOptions();
  }
  static getStubConfig() {
    return {};
  }
}
customElements.define(Fa, Oi);
