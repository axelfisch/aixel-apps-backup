var e = Object.create,
  t = Object.defineProperty,
  n = Object.getOwnPropertyDescriptor,
  r = Object.getOwnPropertyNames,
  i = Object.getPrototypeOf,
  a = Object.prototype.hasOwnProperty,
  o = (e, t) => () => (e && (t = e(e = 0)), t),
  s = (e, t) => () => (t || e((t = {
    exports: {}
  }).exports, t), t.exports),
  c = (e, n) => {
    let r = {};
    for (var i in e) t(r, i, {
      get: e[i],
      enumerable: !0
    });
    return n || t(r, Symbol.toStringTag, {
      value: `Module`
    }), r
  },
  l = (e, i, o, s) => {
    if (i && typeof i == `object` || typeof i == `function`)
      for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
        get: (e => i[e]).bind(null, d),
        enumerable: !(s = n(i, d)) || s.enumerable
      });
    return e
  },
  u = (n, r, a) => (a = n == null ? {} : e(i(n)), l(r || !n || !n.__esModule ? t(a, `default`, {
    value: n,
    enumerable: !0
  }) : a, n)),
  d = e => a.call(e, `module.exports`) ? e[`module.exports`] : l(t({}, `__esModule`, {
    value: !0
  }), e);
(function() {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) return;
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
  new MutationObserver(e => {
    for (let t of e)
      if (t.type === `childList`)
        for (let e of t.addedNodes) e.tagName === `LINK` && e.rel === `modulepreload` && n(e)
  }).observe(document, {
    childList: !0,
    subtree: !0
  });

  function t(e) {
    let t = {};
    return e.integrity && (t.integrity = e.integrity), e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy), e.crossOrigin === `use-credentials` ? t.credentials = `include` : e.crossOrigin === `anonymous` ? t.credentials = `omit` : t.credentials = `same-origin`, t
  }

  function n(e) {
    if (e.ep) return;
    e.ep = !0;
    let n = t(e);
    fetch(e.href, n)
  }
})();
var f = s((e => {
    var t = Symbol.for(`react.element`),
      n = Symbol.for(`react.portal`),
      r = Symbol.for(`react.fragment`),
      i = Symbol.for(`react.strict_mode`),
      a = Symbol.for(`react.profiler`),
      o = Symbol.for(`react.provider`),
      s = Symbol.for(`react.context`),
      c = Symbol.for(`react.forward_ref`),
      l = Symbol.for(`react.suspense`),
      u = Symbol.for(`react.memo`),
      d = Symbol.for(`react.lazy`),
      f = Symbol.iterator;

    function p(e) {
      return typeof e != `object` || !e ? null : (e = f && e[f] || e[`@@iterator`], typeof e == `function` ? e : null)
    }
    var m = {
        isMounted: function() {
          return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
      },
      h = Object.assign,
      g = {};

    function _(e, t, n) {
      this.props = e, this.context = t, this.refs = g, this.updater = n || m
    }
    _.prototype.isReactComponent = {}, _.prototype.setState = function(e, t) {
      if (typeof e != `object` && typeof e != `function` && e != null) throw Error(`setState(...): takes an object of state variables to update or a function which returns an object of state variables.`);
      this.updater.enqueueSetState(this, e, t, `setState`)
    }, _.prototype.forceUpdate = function(e) {
      this.updater.enqueueForceUpdate(this, e, `forceUpdate`)
    };

    function v() {}
    v.prototype = _.prototype;

    function y(e, t, n) {
      this.props = e, this.context = t, this.refs = g, this.updater = n || m
    }
    var b = y.prototype = new v;
    b.constructor = y, h(b, _.prototype), b.isPureReactComponent = !0;
    var x = Array.isArray,
      S = Object.prototype.hasOwnProperty,
      C = {
        current: null
      },
      w = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
      };

    function T(e, n, r) {
      var i, a = {},
        o = null,
        s = null;
      if (n != null)
        for (i in n.ref !== void 0 && (s = n.ref), n.key !== void 0 && (o = `` + n.key), n) S.call(n, i) && !w.hasOwnProperty(i) && (a[i] = n[i]);
      var c = arguments.length - 2;
      if (c === 1) a.children = r;
      else if (1 < c) {
        for (var l = Array(c), u = 0; u < c; u++) l[u] = arguments[u + 2];
        a.children = l
      }
      if (e && e.defaultProps)
        for (i in c = e.defaultProps, c) a[i] === void 0 && (a[i] = c[i]);
      return {
        $$typeof: t,
        type: e,
        key: o,
        ref: s,
        props: a,
        _owner: C.current
      }
    }

    function E(e, n) {
      return {
        $$typeof: t,
        type: e.type,
        key: n,
        ref: e.ref,
        props: e.props,
        _owner: e._owner
      }
    }

    function D(e) {
      return typeof e == `object` && !!e && e.$$typeof === t
    }

    function O(e) {
      var t = {
        "=": `=0`,
        ":": `=2`
      };
      return `$` + e.replace(/[=:]/g, function(e) {
        return t[e]
      })
    }
    var ee = /\/+/g;

    function te(e, t) {
      return typeof e == `object` && e && e.key != null ? O(`` + e.key) : t.toString(36)
    }

    function ne(e, r, i, a, o) {
      var s = typeof e;
      (s === `undefined` || s === `boolean`) && (e = null);
      var c = !1;
      if (e === null) c = !0;
      else switch (s) {
        case `string`:
        case `number`:
          c = !0;
          break;
        case `object`:
          switch (e.$$typeof) {
            case t:
            case n:
              c = !0
          }
      }
      if (c) return c = e, o = o(c), e = a === `` ? `.` + te(c, 0) : a, x(o) ? (i = ``, e != null && (i = e.replace(ee, `$&/`) + `/`), ne(o, r, i, ``, function(e) {
        return e
      })) : o != null && (D(o) && (o = E(o, i + (!o.key || c && c.key === o.key ? `` : (`` + o.key).replace(ee, `$&/`) + `/`) + e)), r.push(o)), 1;
      if (c = 0, a = a === `` ? `.` : a + `:`, x(e))
        for (var l = 0; l < e.length; l++) {
          s = e[l];
          var u = a + te(s, l);
          c += ne(s, r, i, u, o)
        } else if (u = p(e), typeof u == `function`)
          for (e = u.call(e), l = 0; !(s = e.next()).done;) s = s.value, u = a + te(s, l++), c += ne(s, r, i, u, o);
        else if (s === `object`) throw r = String(e), Error(`Objects are not valid as a React child (found: ` + (r === `[object Object]` ? `object with keys {` + Object.keys(e).join(`, `) + `}` : r) + `). If you meant to render a collection of children, use an array instead.`);
      return c
    }

    function re(e, t, n) {
      if (e == null) return e;
      var r = [],
        i = 0;
      return ne(e, r, ``, ``, function(e) {
        return t.call(n, e, i++)
      }), r
    }

    function ie(e) {
      if (e._status === -1) {
        var t = e._result;
        t = t(), t.then(function(t) {
          (e._status === 0 || e._status === -1) && (e._status = 1, e._result = t)
        }, function(t) {
          (e._status === 0 || e._status === -1) && (e._status = 2, e._result = t)
        }), e._status === -1 && (e._status = 0, e._result = t)
      }
      if (e._status === 1) return e._result.default;
      throw e._result
    }
    var k = {
        current: null
      },
      ae = {
        transition: null
      },
      oe = {
        ReactCurrentDispatcher: k,
        ReactCurrentBatchConfig: ae,
        ReactCurrentOwner: C
      };

    function se() {
      throw Error(`act(...) is not supported in production builds of React.`)
    }
    e.Children = {
      map: re,
      forEach: function(e, t, n) {
        re(e, function() {
          t.apply(this, arguments)
        }, n)
      },
      count: function(e) {
        var t = 0;
        return re(e, function() {
          t++
        }), t
      },
      toArray: function(e) {
        return re(e, function(e) {
          return e
        }) || []
      },
      only: function(e) {
        if (!D(e)) throw Error(`React.Children.only expected to receive a single React element child.`);
        return e
      }
    }, e.Component = _, e.Fragment = r, e.Profiler = a, e.PureComponent = y, e.StrictMode = i, e.Suspense = l, e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = oe, e.act = se, e.cloneElement = function(e, n, r) {
      if (e == null) throw Error(`React.cloneElement(...): The argument must be a React element, but you passed ` + e + `.`);
      var i = h({}, e.props),
        a = e.key,
        o = e.ref,
        s = e._owner;
      if (n != null) {
        if (n.ref !== void 0 && (o = n.ref, s = C.current), n.key !== void 0 && (a = `` + n.key), e.type && e.type.defaultProps) var c = e.type.defaultProps;
        for (l in n) S.call(n, l) && !w.hasOwnProperty(l) && (i[l] = n[l] === void 0 && c !== void 0 ? c[l] : n[l])
      }
      var l = arguments.length - 2;
      if (l === 1) i.children = r;
      else if (1 < l) {
        c = Array(l);
        for (var u = 0; u < l; u++) c[u] = arguments[u + 2];
        i.children = c
      }
      return {
        $$typeof: t,
        type: e.type,
        key: a,
        ref: o,
        props: i,
        _owner: s
      }
    }, e.createContext = function(e) {
      return e = {
        $$typeof: s,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null
      }, e.Provider = {
        $$typeof: o,
        _context: e
      }, e.Consumer = e
    }, e.createElement = T, e.createFactory = function(e) {
      var t = T.bind(null, e);
      return t.type = e, t
    }, e.createRef = function() {
      return {
        current: null
      }
    }, e.forwardRef = function(e) {
      return {
        $$typeof: c,
        render: e
      }
    }, e.isValidElement = D, e.lazy = function(e) {
      return {
        $$typeof: d,
        _payload: {
          _status: -1,
          _result: e
        },
        _init: ie
      }
    }, e.memo = function(e, t) {
      return {
        $$typeof: u,
        type: e,
        compare: t === void 0 ? null : t
      }
    }, e.startTransition = function(e) {
      var t = ae.transition;
      ae.transition = {};
      try {
        e()
      } finally {
        ae.transition = t
      }
    }, e.unstable_act = se, e.useCallback = function(e, t) {
      return k.current.useCallback(e, t)
    }, e.useContext = function(e) {
      return k.current.useContext(e)
    }, e.useDebugValue = function() {}, e.useDeferredValue = function(e) {
      return k.current.useDeferredValue(e)
    }, e.useEffect = function(e, t) {
      return k.current.useEffect(e, t)
    }, e.useId = function() {
      return k.current.useId()
    }, e.useImperativeHandle = function(e, t, n) {
      return k.current.useImperativeHandle(e, t, n)
    }, e.useInsertionEffect = function(e, t) {
      return k.current.useInsertionEffect(e, t)
    }, e.useLayoutEffect = function(e, t) {
      return k.current.useLayoutEffect(e, t)
    }, e.useMemo = function(e, t) {
      return k.current.useMemo(e, t)
    }, e.useReducer = function(e, t, n) {
      return k.current.useReducer(e, t, n)
    }, e.useRef = function(e) {
      return k.current.useRef(e)
    }, e.useState = function(e) {
      return k.current.useState(e)
    }, e.useSyncExternalStore = function(e, t, n) {
      return k.current.useSyncExternalStore(e, t, n)
    }, e.useTransition = function() {
      return k.current.useTransition()
    }, e.version = `18.3.1`
  })),
  p = s(((e, t) => {
    t.exports = f()
  })),
  m = s((e => {
    function t(e, t) {
      var n = e.length;
      e.push(t);
      a: for (; 0 < n;) {
        var r = n - 1 >>> 1,
          a = e[r];
        if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
        else break a
      }
    }

    function n(e) {
      return e.length === 0 ? null : e[0]
    }

    function r(e) {
      if (e.length === 0) return null;
      var t = e[0],
        n = e.pop();
      if (n !== t) {
        e[0] = n;
        a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
          var s = 2 * (r + 1) - 1,
            c = e[s],
            l = s + 1,
            u = e[l];
          if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
          else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
          else break a
        }
      }
      return t
    }

    function i(e, t) {
      var n = e.sortIndex - t.sortIndex;
      return n === 0 ? e.id - t.id : n
    }
    if (typeof performance == `object` && typeof performance.now == `function`) {
      var a = performance;
      e.unstable_now = function() {
        return a.now()
      }
    } else {
      var o = Date,
        s = o.now();
      e.unstable_now = function() {
        return o.now() - s
      }
    }
    var c = [],
      l = [],
      u = 1,
      d = null,
      f = 3,
      p = !1,
      m = !1,
      h = !1,
      g = typeof setTimeout == `function` ? setTimeout : null,
      _ = typeof clearTimeout == `function` ? clearTimeout : null,
      v = typeof setImmediate < `u` ? setImmediate : null;
    typeof navigator < `u` && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);

    function y(e) {
      for (var i = n(l); i !== null;) {
        if (i.callback === null) r(l);
        else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
        else break;
        i = n(l)
      }
    }

    function b(e) {
      if (h = !1, y(e), !m)
        if (n(c) !== null) m = !0, re(x);
        else {
          var t = n(l);
          t !== null && ie(b, t.startTime - e)
        }
    }

    function x(t, i) {
      m = !1, h && (h = !1, _(w), w = -1), p = !0;
      var a = f;
      try {
        for (y(i), d = n(c); d !== null && (!(d.expirationTime > i) || t && !D());) {
          var o = d.callback;
          if (typeof o == `function`) {
            d.callback = null, f = d.priorityLevel;
            var s = o(d.expirationTime <= i);
            i = e.unstable_now(), typeof s == `function` ? d.callback = s : d === n(c) && r(c), y(i)
          } else r(c);
          d = n(c)
        }
        if (d !== null) var u = !0;
        else {
          var g = n(l);
          g !== null && ie(b, g.startTime - i), u = !1
        }
        return u
      } finally {
        d = null, f = a, p = !1
      }
    }
    var S = !1,
      C = null,
      w = -1,
      T = 5,
      E = -1;

    function D() {
      return !(e.unstable_now() - E < T)
    }

    function O() {
      if (C !== null) {
        var t = e.unstable_now();
        E = t;
        var n = !0;
        try {
          n = C(!0, t)
        } finally {
          n ? ee() : (S = !1, C = null)
        }
      } else S = !1
    }
    var ee;
    if (typeof v == `function`) ee = function() {
      v(O)
    };
    else if (typeof MessageChannel < `u`) {
      var te = new MessageChannel,
        ne = te.port2;
      te.port1.onmessage = O, ee = function() {
        ne.postMessage(null)
      }
    } else ee = function() {
      g(O, 0)
    };

    function re(e) {
      C = e, S || (S = !0, ee())
    }

    function ie(t, n) {
      w = g(function() {
        t(e.unstable_now())
      }, n)
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
      e.callback = null
    }, e.unstable_continueExecution = function() {
      m || p || (m = !0, re(x))
    }, e.unstable_forceFrameRate = function(e) {
      0 > e || 125 < e ? console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`) : T = 0 < e ? Math.floor(1e3 / e) : 5
    }, e.unstable_getCurrentPriorityLevel = function() {
      return f
    }, e.unstable_getFirstCallbackNode = function() {
      return n(c)
    }, e.unstable_next = function(e) {
      switch (f) {
        case 1:
        case 2:
        case 3:
          var t = 3;
          break;
        default:
          t = f
      }
      var n = f;
      f = t;
      try {
        return e()
      } finally {
        f = n
      }
    }, e.unstable_pauseExecution = function() {}, e.unstable_requestPaint = function() {}, e.unstable_runWithPriority = function(e, t) {
      switch (e) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          e = 3
      }
      var n = f;
      f = e;
      try {
        return t()
      } finally {
        f = n
      }
    }, e.unstable_scheduleCallback = function(r, i, a) {
      var o = e.unstable_now();
      switch (typeof a == `object` && a ? (a = a.delay, a = typeof a == `number` && 0 < a ? o + a : o) : a = o, r) {
        case 1:
          var s = -1;
          break;
        case 2:
          s = 250;
          break;
        case 5:
          s = 1073741823;
          break;
        case 4:
          s = 1e4;
          break;
        default:
          s = 5e3
      }
      return s = a + s, r = {
        id: u++,
        callback: i,
        priorityLevel: r,
        startTime: a,
        expirationTime: s,
        sortIndex: -1
      }, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (_(w), w = -1) : h = !0, ie(b, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, re(x))), r
    }, e.unstable_shouldYield = D, e.unstable_wrapCallback = function(e) {
      var t = f;
      return function() {
        var n = f;
        f = t;
        try {
          return e.apply(this, arguments)
        } finally {
          f = n
        }
      }
    }
  })),
  h = s(((e, t) => {
    t.exports = m()
  })),
  g = s((e => {
    var t = p(),
      n = h();

    function r(e) {
      for (var t = `https://reactjs.org/docs/error-decoder.html?invariant=` + e, n = 1; n < arguments.length; n++) t += `&args[]=` + encodeURIComponent(arguments[n]);
      return `Minified React error #` + e + `; visit ` + t + ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
    }
    var i = new Set,
      a = {};

    function o(e, t) {
      s(e, t), s(e + `Capture`, t)
    }

    function s(e, t) {
      for (a[e] = t, e = 0; e < t.length; e++) i.add(t[e])
    }
    var c = !(typeof window > `u` || window.document === void 0 || window.document.createElement === void 0),
      l = Object.prototype.hasOwnProperty,
      u = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
      d = {},
      f = {};

    function m(e) {
      return l.call(f, e) ? !0 : l.call(d, e) ? !1 : u.test(e) ? f[e] = !0 : (d[e] = !0, !1)
    }

    function g(e, t, n, r) {
      if (n !== null && n.type === 0) return !1;
      switch (typeof t) {
        case `function`:
        case `symbol`:
          return !0;
        case `boolean`:
          return r ? !1 : n === null ? (e = e.toLowerCase().slice(0, 5), e !== `data-` && e !== `aria-`) : !n.acceptsBooleans;
        default:
          return !1
      }
    }

    function _(e, t, n, r) {
      if (t == null || g(e, t, n, r)) return !0;
      if (r) return !1;
      if (n !== null) switch (n.type) {
        case 3:
          return !t;
        case 4:
          return !1 === t;
        case 5:
          return isNaN(t);
        case 6:
          return isNaN(t) || 1 > t
      }
      return !1
    }

    function v(e, t, n, r, i, a, o) {
      this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = i, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = a, this.removeEmptyString = o
    }
    var y = {};
    `children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style`.split(` `).forEach(function(e) {
      y[e] = new v(e, 0, !1, e, null, !1, !1)
    }), [
      [`acceptCharset`, `accept-charset`],
      [`className`, `class`],
      [`htmlFor`, `for`],
      [`httpEquiv`, `http-equiv`]
    ].forEach(function(e) {
      var t = e[0];
      y[t] = new v(t, 1, !1, e[1], null, !1, !1)
    }), [`contentEditable`, `draggable`, `spellCheck`, `value`].forEach(function(e) {
      y[e] = new v(e, 2, !1, e.toLowerCase(), null, !1, !1)
    }), [`autoReverse`, `externalResourcesRequired`, `focusable`, `preserveAlpha`].forEach(function(e) {
      y[e] = new v(e, 2, !1, e, null, !1, !1)
    }), `allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope`.split(` `).forEach(function(e) {
      y[e] = new v(e, 3, !1, e.toLowerCase(), null, !1, !1)
    }), [`checked`, `multiple`, `muted`, `selected`].forEach(function(e) {
      y[e] = new v(e, 3, !0, e, null, !1, !1)
    }), [`capture`, `download`].forEach(function(e) {
      y[e] = new v(e, 4, !1, e, null, !1, !1)
    }), [`cols`, `rows`, `size`, `span`].forEach(function(e) {
      y[e] = new v(e, 6, !1, e, null, !1, !1)
    }), [`rowSpan`, `start`].forEach(function(e) {
      y[e] = new v(e, 5, !1, e.toLowerCase(), null, !1, !1)
    });
    var b = /[\-:]([a-z])/g;

    function x(e) {
      return e[1].toUpperCase()
    }
    `accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height`.split(` `).forEach(function(e) {
      var t = e.replace(b, x);
      y[t] = new v(t, 1, !1, e, null, !1, !1)
    }), `xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type`.split(` `).forEach(function(e) {
      var t = e.replace(b, x);
      y[t] = new v(t, 1, !1, e, `http://www.w3.org/1999/xlink`, !1, !1)
    }), [`xml:base`, `xml:lang`, `xml:space`].forEach(function(e) {
      var t = e.replace(b, x);
      y[t] = new v(t, 1, !1, e, `http://www.w3.org/XML/1998/namespace`, !1, !1)
    }), [`tabIndex`, `crossOrigin`].forEach(function(e) {
      y[e] = new v(e, 1, !1, e.toLowerCase(), null, !1, !1)
    }), y.xlinkHref = new v(`xlinkHref`, 1, !1, `xlink:href`, `http://www.w3.org/1999/xlink`, !0, !1), [`src`, `href`, `action`, `formAction`].forEach(function(e) {
      y[e] = new v(e, 1, !1, e.toLowerCase(), null, !0, !0)
    });

    function S(e, t, n, r) {
      var i = y.hasOwnProperty(t) ? y[t] : null;
      (i === null ? r || !(2 < t.length) || t[0] !== `o` && t[0] !== `O` || t[1] !== `n` && t[1] !== `N` : i.type !== 0) && (_(t, n, i, r) && (n = null), r || i === null ? m(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, `` + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : `` : n : (t = i.attributeName, r = i.attributeNamespace, n === null ? e.removeAttribute(t) : (i = i.type, n = i === 3 || i === 4 && !0 === n ? `` : `` + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
    }
    var C = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
      w = Symbol.for(`react.element`),
      T = Symbol.for(`react.portal`),
      E = Symbol.for(`react.fragment`),
      D = Symbol.for(`react.strict_mode`),
      O = Symbol.for(`react.profiler`),
      ee = Symbol.for(`react.provider`),
      te = Symbol.for(`react.context`),
      ne = Symbol.for(`react.forward_ref`),
      re = Symbol.for(`react.suspense`),
      ie = Symbol.for(`react.suspense_list`),
      k = Symbol.for(`react.memo`),
      ae = Symbol.for(`react.lazy`),
      oe = Symbol.for(`react.offscreen`),
      se = Symbol.iterator;

    function ce(e) {
      return typeof e != `object` || !e ? null : (e = se && e[se] || e[`@@iterator`], typeof e == `function` ? e : null)
    }
    var A = Object.assign,
      le;

    function j(e) {
      if (le === void 0) try {
        throw Error()
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        le = t && t[1] || ``
      }
      return `
` + le + e
    }
    var ue = !1;

    function de(e, t) {
      if (!e || ue) return ``;
      ue = !0;
      var n = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        if (t)
          if (t = function() {
              throw Error()
            }, Object.defineProperty(t.prototype, `props`, {
              set: function() {
                throw Error()
              }
            }), typeof Reflect == `object` && Reflect.construct) {
            try {
              Reflect.construct(t, [])
            } catch (e) {
              var r = e
            }
            Reflect.construct(e, [], t)
          } else {
            try {
              t.call()
            } catch (e) {
              r = e
            }
            e.call(t.prototype)
          }
        else {
          try {
            throw Error()
          } catch (e) {
            r = e
          }
          e()
        }
      } catch (t) {
        if (t && r && typeof t.stack == `string`) {
          for (var i = t.stack.split(`
`), a = r.stack.split(`
`), o = i.length - 1, s = a.length - 1; 1 <= o && 0 <= s && i[o] !== a[s];) s--;
          for (; 1 <= o && 0 <= s; o--, s--)
            if (i[o] !== a[s]) {
              if (o !== 1 || s !== 1)
                do
                  if (o--, s--, 0 > s || i[o] !== a[s]) {
                    var c = `
` + i[o].replace(` at new `, ` at `);
                    return e.displayName && c.includes(`<anonymous>`) && (c = c.replace(`<anonymous>`, e.displayName)), c
                  } while (1 <= o && 0 <= s);
              break
            }
        }
      } finally {
        ue = !1, Error.prepareStackTrace = n
      }
      return (e = e ? e.displayName || e.name : ``) ? j(e) : ``
    }

    function fe(e) {
      switch (e.tag) {
        case 5:
          return j(e.type);
        case 16:
          return j(`Lazy`);
        case 13:
          return j(`Suspense`);
        case 19:
          return j(`SuspenseList`);
        case 0:
        case 2:
        case 15:
          return e = de(e.type, !1), e;
        case 11:
          return e = de(e.type.render, !1), e;
        case 1:
          return e = de(e.type, !0), e;
        default:
          return ``
      }
    }

    function pe(e) {
      if (e == null) return null;
      if (typeof e == `function`) return e.displayName || e.name || null;
      if (typeof e == `string`) return e;
      switch (e) {
        case E:
          return `Fragment`;
        case T:
          return `Portal`;
        case O:
          return `Profiler`;
        case D:
          return `StrictMode`;
        case re:
          return `Suspense`;
        case ie:
          return `SuspenseList`
      }
      if (typeof e == `object`) switch (e.$$typeof) {
        case te:
          return (e.displayName || `Context`) + `.Consumer`;
        case ee:
          return (e._context.displayName || `Context`) + `.Provider`;
        case ne:
          var t = e.render;
          return e = e.displayName, e ||= (e = t.displayName || t.name || ``, e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`), e;
        case k:
          return t = e.displayName || null, t === null ? pe(e.type) || `Memo` : t;
        case ae:
          t = e._payload, e = e._init;
          try {
            return pe(e(t))
          } catch {}
      }
      return null
    }

    function me(e) {
      var t = e.type;
      switch (e.tag) {
        case 24:
          return `Cache`;
        case 9:
          return (t.displayName || `Context`) + `.Consumer`;
        case 10:
          return (t._context.displayName || `Context`) + `.Provider`;
        case 18:
          return `DehydratedFragment`;
        case 11:
          return e = t.render, e = e.displayName || e.name || ``, t.displayName || (e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`);
        case 7:
          return `Fragment`;
        case 5:
          return t;
        case 4:
          return `Portal`;
        case 3:
          return `Root`;
        case 6:
          return `Text`;
        case 16:
          return pe(t);
        case 8:
          return t === D ? `StrictMode` : `Mode`;
        case 22:
          return `Offscreen`;
        case 12:
          return `Profiler`;
        case 21:
          return `Scope`;
        case 13:
          return `Suspense`;
        case 19:
          return `SuspenseList`;
        case 25:
          return `TracingMarker`;
        case 1:
        case 0:
        case 17:
        case 2:
        case 14:
        case 15:
          if (typeof t == `function`) return t.displayName || t.name || null;
          if (typeof t == `string`) return t
      }
      return null
    }

    function he(e) {
      switch (typeof e) {
        case `boolean`:
        case `number`:
        case `string`:
        case `undefined`:
          return e;
        case `object`:
          return e;
        default:
          return ``
      }
    }

    function ge(e) {
      var t = e.type;
      return (e = e.nodeName) && e.toLowerCase() === `input` && (t === `checkbox` || t === `radio`)
    }

    function _e(e) {
      var t = ge(e) ? `checked` : `value`,
        n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
        r = `` + e[t];
      if (!e.hasOwnProperty(t) && n !== void 0 && typeof n.get == `function` && typeof n.set == `function`) {
        var i = n.get,
          a = n.set;
        return Object.defineProperty(e, t, {
          configurable: !0,
          get: function() {
            return i.call(this)
          },
          set: function(e) {
            r = `` + e, a.call(this, e)
          }
        }), Object.defineProperty(e, t, {
          enumerable: n.enumerable
        }), {
          getValue: function() {
            return r
          },
          setValue: function(e) {
            r = `` + e
          },
          stopTracking: function() {
            e._valueTracker = null, delete e[t]
          }
        }
      }
    }

    function ve(e) {
      e._valueTracker ||= _e(e)
    }

    function ye(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var n = t.getValue(),
        r = ``;
      return e && (r = ge(e) ? e.checked ? `true` : `false` : e.value), e = r, e === n ? !1 : (t.setValue(e), !0)
    }

    function be(e) {
      if (e ||= typeof document < `u` ? document : void 0, e === void 0) return null;
      try {
        return e.activeElement || e.body
      } catch {
        return e.body
      }
    }

    function xe(e, t) {
      var n = t.checked;
      return A({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: n ?? e._wrapperState.initialChecked
      })
    }

    function Se(e, t) {
      var n = t.defaultValue == null ? `` : t.defaultValue,
        r = t.checked == null ? t.defaultChecked : t.checked;
      n = he(t.value == null ? n : t.value), e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled: t.type === `checkbox` || t.type === `radio` ? t.checked != null : t.value != null
      }
    }

    function Ce(e, t) {
      t = t.checked, t != null && S(e, `checked`, t, !1)
    }

    function we(e, t) {
      Ce(e, t);
      var n = he(t.value),
        r = t.type;
      if (n != null) r === `number` ? (n === 0 && e.value === `` || e.value != n) && (e.value = `` + n) : e.value !== `` + n && (e.value = `` + n);
      else if (r === `submit` || r === `reset`) {
        e.removeAttribute(`value`);
        return
      }
      t.hasOwnProperty(`value`) ? Ee(e, t.type, n) : t.hasOwnProperty(`defaultValue`) && Ee(e, t.type, he(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
    }

    function Te(e, t, n) {
      if (t.hasOwnProperty(`value`) || t.hasOwnProperty(`defaultValue`)) {
        var r = t.type;
        if (!(r !== `submit` && r !== `reset` || t.value !== void 0 && t.value !== null)) return;
        t = `` + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t
      }
      n = e.name, n !== `` && (e.name = ``), e.defaultChecked = !!e._wrapperState.initialChecked, n !== `` && (e.name = n)
    }

    function Ee(e, t, n) {
      (t !== `number` || be(e.ownerDocument) !== e) && (n == null ? e.defaultValue = `` + e._wrapperState.initialValue : e.defaultValue !== `` + n && (e.defaultValue = `` + n))
    }
    var De = Array.isArray;

    function Oe(e, t, n, r) {
      if (e = e.options, t) {
        t = {};
        for (var i = 0; i < n.length; i++) t[`$` + n[i]] = !0;
        for (n = 0; n < e.length; n++) i = t.hasOwnProperty(`$` + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0)
      } else {
        for (n = `` + he(n), t = null, i = 0; i < e.length; i++) {
          if (e[i].value === n) {
            e[i].selected = !0, r && (e[i].defaultSelected = !0);
            return
          }
          t !== null || e[i].disabled || (t = e[i])
        }
        t !== null && (t.selected = !0)
      }
    }

    function ke(e, t) {
      if (t.dangerouslySetInnerHTML != null) throw Error(r(91));
      return A({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: `` + e._wrapperState.initialValue
      })
    }

    function Ae(e, t) {
      var n = t.value;
      if (n == null) {
        if (n = t.children, t = t.defaultValue, n != null) {
          if (t != null) throw Error(r(92));
          if (De(n)) {
            if (1 < n.length) throw Error(r(93));
            n = n[0]
          }
          t = n
        }
        t ??= ``, n = t
      }
      e._wrapperState = {
        initialValue: he(n)
      }
    }

    function je(e, t) {
      var n = he(t.value),
        r = he(t.defaultValue);
      n != null && (n = `` + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = `` + r)
    }

    function Me(e) {
      var t = e.textContent;
      t === e._wrapperState.initialValue && t !== `` && t !== null && (e.value = t)
    }

    function Ne(e) {
      switch (e) {
        case `svg`:
          return `http://www.w3.org/2000/svg`;
        case `math`:
          return `http://www.w3.org/1998/Math/MathML`;
        default:
          return `http://www.w3.org/1999/xhtml`
      }
    }

    function Pe(e, t) {
      return e == null || e === `http://www.w3.org/1999/xhtml` ? Ne(t) : e === `http://www.w3.org/2000/svg` && t === `foreignObject` ? `http://www.w3.org/1999/xhtml` : e
    }
    var Fe, Ie = function(e) {
      return typeof MSApp < `u` && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
        MSApp.execUnsafeLocalFunction(function() {
          return e(t, n, r, i)
        })
      } : e
    }(function(e, t) {
      if (e.namespaceURI !== `http://www.w3.org/2000/svg` || `innerHTML` in e) e.innerHTML = t;
      else {
        for (Fe ||= document.createElement(`div`), Fe.innerHTML = `<svg>` + t.valueOf().toString() + `</svg>`, t = Fe.firstChild; e.firstChild;) e.removeChild(e.firstChild);
        for (; t.firstChild;) e.appendChild(t.firstChild)
      }
    });

    function Le(e, t) {
      if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
          n.nodeValue = t;
          return
        }
      }
      e.textContent = t
    }
    var Re = {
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
      },
      ze = [`Webkit`, `ms`, `Moz`, `O`];
    Object.keys(Re).forEach(function(e) {
      ze.forEach(function(t) {
        t = t + e.charAt(0).toUpperCase() + e.substring(1), Re[t] = Re[e]
      })
    });

    function Be(e, t, n) {
      return t == null || typeof t == `boolean` || t === `` ? `` : n || typeof t != `number` || t === 0 || Re.hasOwnProperty(e) && Re[e] ? (`` + t).trim() : t + `px`
    }

    function Ve(e, t) {
      for (var n in e = e.style, t)
        if (t.hasOwnProperty(n)) {
          var r = n.indexOf(`--`) === 0,
            i = Be(n, t[n], r);
          n === `float` && (n = `cssFloat`), r ? e.setProperty(n, i) : e[n] = i
        }
    }
    var He = A({
      menuitem: !0
    }, {
      area: !0,
      base: !0,
      br: !0,
      col: !0,
      embed: !0,
      hr: !0,
      img: !0,
      input: !0,
      keygen: !0,
      link: !0,
      meta: !0,
      param: !0,
      source: !0,
      track: !0,
      wbr: !0
    });

    function Ue(e, t) {
      if (t) {
        if (He[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(r(137, e));
        if (t.dangerouslySetInnerHTML != null) {
          if (t.children != null) throw Error(r(60));
          if (typeof t.dangerouslySetInnerHTML != `object` || !(`__html` in t.dangerouslySetInnerHTML)) throw Error(r(61))
        }
        if (t.style != null && typeof t.style != `object`) throw Error(r(62))
      }
    }

    function We(e, t) {
      if (e.indexOf(`-`) === -1) return typeof t.is == `string`;
      switch (e) {
        case `annotation-xml`:
        case `color-profile`:
        case `font-face`:
        case `font-face-src`:
        case `font-face-uri`:
        case `font-face-format`:
        case `font-face-name`:
        case `missing-glyph`:
          return !1;
        default:
          return !0
      }
    }
    var Ge = null;

    function Ke(e) {
      return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e
    }
    var qe = null,
      Je = null,
      Ye = null;

    function Xe(e) {
      if (e = Ki(e)) {
        if (typeof qe != `function`) throw Error(r(280));
        var t = e.stateNode;
        t && (t = Ji(t), qe(e.stateNode, e.type, t))
      }
    }

    function Ze(e) {
      Je ? Ye ? Ye.push(e) : Ye = [e] : Je = e
    }

    function Qe() {
      if (Je) {
        var e = Je,
          t = Ye;
        if (Ye = Je = null, Xe(e), t)
          for (e = 0; e < t.length; e++) Xe(t[e])
      }
    }

    function $e(e, t) {
      return e(t)
    }

    function et() {}
    var tt = !1;

    function nt(e, t, n) {
      if (tt) return e(t, n);
      tt = !0;
      try {
        return $e(e, t, n)
      } finally {
        tt = !1, (Je !== null || Ye !== null) && (et(), Qe())
      }
    }

    function rt(e, t) {
      var n = e.stateNode;
      if (n === null) return null;
      var i = Ji(n);
      if (i === null) return null;
      n = i[t];
      a: switch (t) {
        case `onClick`:
        case `onClickCapture`:
        case `onDoubleClick`:
        case `onDoubleClickCapture`:
        case `onMouseDown`:
        case `onMouseDownCapture`:
        case `onMouseMove`:
        case `onMouseMoveCapture`:
        case `onMouseUp`:
        case `onMouseUpCapture`:
        case `onMouseEnter`:
          (i = !i.disabled) || (e = e.type, i = !(e === `button` || e === `input` || e === `select` || e === `textarea`)), e = !i;
          break a;
        default:
          e = !1
      }
      if (e) return null;
      if (n && typeof n != `function`) throw Error(r(231, t, typeof n));
      return n
    }
    var it = !1;
    if (c) try {
      var at = {};
      Object.defineProperty(at, `passive`, {
        get: function() {
          it = !0
        }
      }), window.addEventListener(`test`, at, at), window.removeEventListener(`test`, at, at)
    } catch {
      it = !1
    }

    function ot(e, t, n, r, i, a, o, s, c) {
      var l = Array.prototype.slice.call(arguments, 3);
      try {
        t.apply(n, l)
      } catch (e) {
        this.onError(e)
      }
    }
    var st = !1,
      ct = null,
      lt = !1,
      ut = null,
      dt = {
        onError: function(e) {
          st = !0, ct = e
        }
      };

    function ft(e, t, n, r, i, a, o, s, c) {
      st = !1, ct = null, ot.apply(dt, arguments)
    }

    function pt(e, t, n, i, a, o, s, c, l) {
      if (ft.apply(this, arguments), st) {
        if (st) {
          var u = ct;
          st = !1, ct = null
        } else throw Error(r(198));
        lt || (lt = !0, ut = u)
      }
    }

    function mt(e) {
      var t = e,
        n = e;
      if (e.alternate)
        for (; t.return;) t = t.return;
      else {
        e = t;
        do t = e, t.flags & 4098 && (n = t.return), e = t.return; while (e)
      }
      return t.tag === 3 ? n : null
    }

    function ht(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated
      }
      return null
    }

    function gt(e) {
      if (mt(e) !== e) throw Error(r(188))
    }

    function _t(e) {
      var t = e.alternate;
      if (!t) {
        if (t = mt(e), t === null) throw Error(r(188));
        return t === e ? e : null
      }
      for (var n = e, i = t;;) {
        var a = n.return;
        if (a === null) break;
        var o = a.alternate;
        if (o === null) {
          if (i = a.return, i !== null) {
            n = i;
            continue
          }
          break
        }
        if (a.child === o.child) {
          for (o = a.child; o;) {
            if (o === n) return gt(a), e;
            if (o === i) return gt(a), t;
            o = o.sibling
          }
          throw Error(r(188))
        }
        if (n.return !== i.return) n = a, i = o;
        else {
          for (var s = !1, c = a.child; c;) {
            if (c === n) {
              s = !0, n = a, i = o;
              break
            }
            if (c === i) {
              s = !0, i = a, n = o;
              break
            }
            c = c.sibling
          }
          if (!s) {
            for (c = o.child; c;) {
              if (c === n) {
                s = !0, n = o, i = a;
                break
              }
              if (c === i) {
                s = !0, i = o, n = a;
                break
              }
              c = c.sibling
            }
            if (!s) throw Error(r(189))
          }
        }
        if (n.alternate !== i) throw Error(r(190))
      }
      if (n.tag !== 3) throw Error(r(188));
      return n.stateNode.current === n ? e : t
    }

    function vt(e) {
      return e = _t(e), e === null ? null : yt(e)
    }

    function yt(e) {
      if (e.tag === 5 || e.tag === 6) return e;
      for (e = e.child; e !== null;) {
        var t = yt(e);
        if (t !== null) return t;
        e = e.sibling
      }
      return null
    }
    var bt = n.unstable_scheduleCallback,
      xt = n.unstable_cancelCallback,
      St = n.unstable_shouldYield,
      Ct = n.unstable_requestPaint,
      wt = n.unstable_now,
      Tt = n.unstable_getCurrentPriorityLevel,
      Et = n.unstable_ImmediatePriority,
      Dt = n.unstable_UserBlockingPriority,
      Ot = n.unstable_NormalPriority,
      kt = n.unstable_LowPriority,
      At = n.unstable_IdlePriority,
      jt = null,
      Mt = null;

    function Nt(e) {
      if (Mt && typeof Mt.onCommitFiberRoot == `function`) try {
        Mt.onCommitFiberRoot(jt, e, void 0, (e.current.flags & 128) == 128)
      } catch {}
    }
    var Pt = Math.clz32 ? Math.clz32 : Lt,
      Ft = Math.log,
      It = Math.LN2;

    function Lt(e) {
      return e >>>= 0, e === 0 ? 32 : 31 - (Ft(e) / It | 0) | 0
    }
    var Rt = 64,
      zt = 4194304;

    function Bt(e) {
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
          return e
      }
    }

    function Vt(e, t) {
      var n = e.pendingLanes;
      if (n === 0) return 0;
      var r = 0,
        i = e.suspendedLanes,
        a = e.pingedLanes,
        o = n & 268435455;
      if (o !== 0) {
        var s = o & ~i;
        s === 0 ? (a &= o, a !== 0 && (r = Bt(a))) : r = Bt(s)
      } else o = n & ~i, o === 0 ? a !== 0 && (r = Bt(a)) : r = Bt(o);
      if (r === 0) return 0;
      if (t !== 0 && t !== r && (t & i) === 0 && (i = r & -r, a = t & -t, i >= a || i === 16 && a & 4194240)) return t;
      if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0)
        for (e = e.entanglements, t &= r; 0 < t;) n = 31 - Pt(t), i = 1 << n, r |= e[n], t &= ~i;
      return r
    }

    function Ht(e, t) {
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
          return -1
      }
    }

    function Ut(e, t) {
      for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes; 0 < a;) {
        var o = 31 - Pt(a),
          s = 1 << o,
          c = i[o];
        c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = Ht(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s
      }
    }

    function Wt(e) {
      return e = e.pendingLanes & -1073741825, e === 0 ? e & 1073741824 ? 1073741824 : 0 : e
    }

    function Gt() {
      var e = Rt;
      return Rt <<= 1, !(Rt & 4194240) && (Rt = 64), e
    }

    function Kt(e) {
      for (var t = [], n = 0; 31 > n; n++) t.push(e);
      return t
    }

    function qt(e, t, n) {
      e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Pt(t), e[t] = n
    }

    function Jt(e, t) {
      var n = e.pendingLanes & ~t;
      e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
      var r = e.eventTimes;
      for (e = e.expirationTimes; 0 < n;) {
        var i = 31 - Pt(n),
          a = 1 << i;
        t[i] = 0, r[i] = -1, e[i] = -1, n &= ~a
      }
    }

    function Yt(e, t) {
      var n = e.entangledLanes |= t;
      for (e = e.entanglements; n;) {
        var r = 31 - Pt(n),
          i = 1 << r;
        i & t | e[r] & t && (e[r] |= t), n &= ~i
      }
    }
    var M = 0;

    function Xt(e) {
      return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
    }
    var Zt, Qt, $t, en, tn, nn = !1,
      rn = [],
      an = null,
      on = null,
      sn = null,
      cn = new Map,
      ln = new Map,
      un = [],
      dn = `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit`.split(` `);

    function fn(e, t) {
      switch (e) {
        case `focusin`:
        case `focusout`:
          an = null;
          break;
        case `dragenter`:
        case `dragleave`:
          on = null;
          break;
        case `mouseover`:
        case `mouseout`:
          sn = null;
          break;
        case `pointerover`:
        case `pointerout`:
          cn.delete(t.pointerId);
          break;
        case `gotpointercapture`:
        case `lostpointercapture`:
          ln.delete(t.pointerId)
      }
    }

    function pn(e, t, n, r, i, a) {
      return e === null || e.nativeEvent !== a ? (e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: a,
        targetContainers: [i]
      }, t !== null && (t = Ki(t), t !== null && Qt(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e)
    }

    function mn(e, t, n, r, i) {
      switch (t) {
        case `focusin`:
          return an = pn(an, e, t, n, r, i), !0;
        case `dragenter`:
          return on = pn(on, e, t, n, r, i), !0;
        case `mouseover`:
          return sn = pn(sn, e, t, n, r, i), !0;
        case `pointerover`:
          var a = i.pointerId;
          return cn.set(a, pn(cn.get(a) || null, e, t, n, r, i)), !0;
        case `gotpointercapture`:
          return a = i.pointerId, ln.set(a, pn(ln.get(a) || null, e, t, n, r, i)), !0
      }
      return !1
    }

    function hn(e) {
      var t = Gi(e.target);
      if (t !== null) {
        var n = mt(t);
        if (n !== null) {
          if (t = n.tag, t === 13) {
            if (t = ht(n), t !== null) {
              e.blockedOn = t, tn(e.priority, function() {
                $t(n)
              });
              return
            }
          } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
            e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
            return
          }
        }
      }
      e.blockedOn = null
    }

    function gn(e) {
      if (e.blockedOn !== null) return !1;
      for (var t = e.targetContainers; 0 < t.length;) {
        var n = En(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (n === null) {
          n = e.nativeEvent;
          var r = new n.constructor(n.type, n);
          Ge = r, n.target.dispatchEvent(r), Ge = null
        } else return t = Ki(n), t !== null && Qt(t), e.blockedOn = n, !1;
        t.shift()
      }
      return !0
    }

    function _n(e, t, n) {
      gn(e) && n.delete(t)
    }

    function vn() {
      nn = !1, an !== null && gn(an) && (an = null), on !== null && gn(on) && (on = null), sn !== null && gn(sn) && (sn = null), cn.forEach(_n), ln.forEach(_n)
    }

    function yn(e, t) {
      e.blockedOn === t && (e.blockedOn = null, nn || (nn = !0, n.unstable_scheduleCallback(n.unstable_NormalPriority, vn)))
    }

    function bn(e) {
      function t(t) {
        return yn(t, e)
      }
      if (0 < rn.length) {
        yn(rn[0], e);
        for (var n = 1; n < rn.length; n++) {
          var r = rn[n];
          r.blockedOn === e && (r.blockedOn = null)
        }
      }
      for (an !== null && yn(an, e), on !== null && yn(on, e), sn !== null && yn(sn, e), cn.forEach(t), ln.forEach(t), n = 0; n < un.length; n++) r = un[n], r.blockedOn === e && (r.blockedOn = null);
      for (; 0 < un.length && (n = un[0], n.blockedOn === null);) hn(n), n.blockedOn === null && un.shift()
    }
    var xn = C.ReactCurrentBatchConfig,
      Sn = !0;

    function N(e, t, n, r) {
      var i = M,
        a = xn.transition;
      xn.transition = null;
      try {
        M = 1, wn(e, t, n, r)
      } finally {
        M = i, xn.transition = a
      }
    }

    function Cn(e, t, n, r) {
      var i = M,
        a = xn.transition;
      xn.transition = null;
      try {
        M = 4, wn(e, t, n, r)
      } finally {
        M = i, xn.transition = a
      }
    }

    function wn(e, t, n, r) {
      if (Sn) {
        var i = En(e, t, n, r);
        if (i === null) yi(e, t, r, Tn, n), fn(e, r);
        else if (mn(i, e, t, n, r)) r.stopPropagation();
        else if (fn(e, r), t & 4 && -1 < dn.indexOf(e)) {
          for (; i !== null;) {
            var a = Ki(i);
            if (a !== null && Zt(a), a = En(e, t, n, r), a === null && yi(e, t, r, Tn, n), a === i) break;
            i = a
          }
          i !== null && r.stopPropagation()
        } else yi(e, t, r, null, n)
      }
    }
    var Tn = null;

    function En(e, t, n, r) {
      if (Tn = null, e = Ke(r), e = Gi(e), e !== null)
        if (t = mt(e), t === null) e = null;
        else if (n = t.tag, n === 13) {
        if (e = ht(t), e !== null) return e;
        e = null
      } else if (n === 3) {
        if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
        e = null
      } else t !== e && (e = null);
      return Tn = e, null
    }

    function Dn(e) {
      switch (e) {
        case `cancel`:
        case `click`:
        case `close`:
        case `contextmenu`:
        case `copy`:
        case `cut`:
        case `auxclick`:
        case `dblclick`:
        case `dragend`:
        case `dragstart`:
        case `drop`:
        case `focusin`:
        case `focusout`:
        case `input`:
        case `invalid`:
        case `keydown`:
        case `keypress`:
        case `keyup`:
        case `mousedown`:
        case `mouseup`:
        case `paste`:
        case `pause`:
        case `play`:
        case `pointercancel`:
        case `pointerdown`:
        case `pointerup`:
        case `ratechange`:
        case `reset`:
        case `resize`:
        case `seeked`:
        case `submit`:
        case `touchcancel`:
        case `touchend`:
        case `touchstart`:
        case `volumechange`:
        case `change`:
        case `selectionchange`:
        case `textInput`:
        case `compositionstart`:
        case `compositionend`:
        case `compositionupdate`:
        case `beforeblur`:
        case `afterblur`:
        case `beforeinput`:
        case `blur`:
        case `fullscreenchange`:
        case `focus`:
        case `hashchange`:
        case `popstate`:
        case `select`:
        case `selectstart`:
          return 1;
        case `drag`:
        case `dragenter`:
        case `dragexit`:
        case `dragleave`:
        case `dragover`:
        case `mousemove`:
        case `mouseout`:
        case `mouseover`:
        case `pointermove`:
        case `pointerout`:
        case `pointerover`:
        case `scroll`:
        case `toggle`:
        case `touchmove`:
        case `wheel`:
        case `mouseenter`:
        case `mouseleave`:
        case `pointerenter`:
        case `pointerleave`:
          return 4;
        case `message`:
          switch (Tt()) {
            case Et:
              return 1;
            case Dt:
              return 4;
            case Ot:
            case kt:
              return 16;
            case At:
              return 536870912;
            default:
              return 16
          }
        default:
          return 16
      }
    }
    var On = null,
      kn = null,
      An = null;

    function jn() {
      if (An) return An;
      var e, t = kn,
        n = t.length,
        r, i = `value` in On ? On.value : On.textContent,
        a = i.length;
      for (e = 0; e < n && t[e] === i[e]; e++);
      var o = n - e;
      for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
      return An = i.slice(e, 1 < r ? 1 - r : void 0)
    }

    function Mn(e) {
      var t = e.keyCode;
      return `charCode` in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0
    }

    function Nn() {
      return !0
    }

    function Pn() {
      return !1
    }

    function Fn(e) {
      function t(t, n, r, i, a) {
        for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
        return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Nn : Pn, this.isPropagationStopped = Pn, this
      }
      return A(t.prototype, {
        preventDefault: function() {
          this.defaultPrevented = !0;
          var e = this.nativeEvent;
          e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != `unknown` && (e.returnValue = !1), this.isDefaultPrevented = Nn)
        },
        stopPropagation: function() {
          var e = this.nativeEvent;
          e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != `unknown` && (e.cancelBubble = !0), this.isPropagationStopped = Nn)
        },
        persist: function() {},
        isPersistent: Nn
      }), t
    }
    var In = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(e) {
          return e.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
      },
      Ln = Fn(In),
      Rn = A({}, In, {
        view: 0,
        detail: 0
      }),
      zn = Fn(Rn),
      Bn, Vn, Hn, Un = A({}, Rn, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: er,
        button: 0,
        buttons: 0,
        relatedTarget: function(e) {
          return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
        },
        movementX: function(e) {
          return `movementX` in e ? e.movementX : (e !== Hn && (Hn && e.type === `mousemove` ? (Bn = e.screenX - Hn.screenX, Vn = e.screenY - Hn.screenY) : Vn = Bn = 0, Hn = e), Bn)
        },
        movementY: function(e) {
          return `movementY` in e ? e.movementY : Vn
        }
      }),
      Wn = Fn(Un),
      Gn = Fn(A({}, Un, {
        dataTransfer: 0
      })),
      Kn = Fn(A({}, Rn, {
        relatedTarget: 0
      })),
      qn = Fn(A({}, In, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
      })),
      Jn = Fn(A({}, In, {
        clipboardData: function(e) {
          return `clipboardData` in e ? e.clipboardData : window.clipboardData
        }
      })),
      Yn = Fn(A({}, In, {
        data: 0
      })),
      Xn = {
        Esc: `Escape`,
        Spacebar: ` `,
        Left: `ArrowLeft`,
        Up: `ArrowUp`,
        Right: `ArrowRight`,
        Down: `ArrowDown`,
        Del: `Delete`,
        Win: `OS`,
        Menu: `ContextMenu`,
        Apps: `ContextMenu`,
        Scroll: `ScrollLock`,
        MozPrintableKey: `Unidentified`
      },
      Zn = {
        8: `Backspace`,
        9: `Tab`,
        12: `Clear`,
        13: `Enter`,
        16: `Shift`,
        17: `Control`,
        18: `Alt`,
        19: `Pause`,
        20: `CapsLock`,
        27: `Escape`,
        32: ` `,
        33: `PageUp`,
        34: `PageDown`,
        35: `End`,
        36: `Home`,
        37: `ArrowLeft`,
        38: `ArrowUp`,
        39: `ArrowRight`,
        40: `ArrowDown`,
        45: `Insert`,
        46: `Delete`,
        112: `F1`,
        113: `F2`,
        114: `F3`,
        115: `F4`,
        116: `F5`,
        117: `F6`,
        118: `F7`,
        119: `F8`,
        120: `F9`,
        121: `F10`,
        122: `F11`,
        123: `F12`,
        144: `NumLock`,
        145: `ScrollLock`,
        224: `Meta`
      },
      Qn = {
        Alt: `altKey`,
        Control: `ctrlKey`,
        Meta: `metaKey`,
        Shift: `shiftKey`
      };

    function $n(e) {
      var t = this.nativeEvent;
      return t.getModifierState ? t.getModifierState(e) : (e = Qn[e]) ? !!t[e] : !1
    }

    function er() {
      return $n
    }
    var tr = Fn(A({}, Rn, {
        key: function(e) {
          if (e.key) {
            var t = Xn[e.key] || e.key;
            if (t !== `Unidentified`) return t
          }
          return e.type === `keypress` ? (e = Mn(e), e === 13 ? `Enter` : String.fromCharCode(e)) : e.type === `keydown` || e.type === `keyup` ? Zn[e.keyCode] || `Unidentified` : ``
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: er,
        charCode: function(e) {
          return e.type === `keypress` ? Mn(e) : 0
        },
        keyCode: function(e) {
          return e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0
        },
        which: function(e) {
          return e.type === `keypress` ? Mn(e) : e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0
        }
      })),
      nr = Fn(A({}, Un, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
      })),
      rr = Fn(A({}, Rn, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: er
      })),
      ir = Fn(A({}, In, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
      })),
      ar = Fn(A({}, Un, {
        deltaX: function(e) {
          return `deltaX` in e ? e.deltaX : `wheelDeltaX` in e ? -e.wheelDeltaX : 0
        },
        deltaY: function(e) {
          return `deltaY` in e ? e.deltaY : `wheelDeltaY` in e ? -e.wheelDeltaY : `wheelDelta` in e ? -e.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
      })),
      or = [9, 13, 27, 32],
      sr = c && `CompositionEvent` in window,
      cr = null;
    c && `documentMode` in document && (cr = document.documentMode);
    var lr = c && `TextEvent` in window && !cr,
      ur = c && (!sr || cr && 8 < cr && 11 >= cr),
      dr = ` `,
      fr = !1;

    function pr(e, t) {
      switch (e) {
        case `keyup`:
          return or.indexOf(t.keyCode) !== -1;
        case `keydown`:
          return t.keyCode !== 229;
        case `keypress`:
        case `mousedown`:
        case `focusout`:
          return !0;
        default:
          return !1
      }
    }

    function mr(e) {
      return e = e.detail, typeof e == `object` && `data` in e ? e.data : null
    }
    var hr = !1;

    function gr(e, t) {
      switch (e) {
        case `compositionend`:
          return mr(t);
        case `keypress`:
          return t.which === 32 ? (fr = !0, dr) : null;
        case `textInput`:
          return e = t.data, e === dr && fr ? null : e;
        default:
          return null
      }
    }

    function _r(e, t) {
      if (hr) return e === `compositionend` || !sr && pr(e, t) ? (e = jn(), An = kn = On = null, hr = !1, e) : null;
      switch (e) {
        case `paste`:
          return null;
        case `keypress`:
          if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which)
          }
          return null;
        case `compositionend`:
          return ur && t.locale !== `ko` ? null : t.data;
        default:
          return null
      }
    }
    var vr = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0
    };

    function yr(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === `input` ? !!vr[e.type] : t === `textarea`
    }

    function br(e, t, n, r) {
      Ze(r), t = xi(t, `onChange`), 0 < t.length && (n = new Ln(`onChange`, `change`, null, n, r), e.push({
        event: n,
        listeners: t
      }))
    }
    var xr = null,
      Sr = null;

    function Cr(e) {
      mi(e, 0)
    }

    function wr(e) {
      if (ye(qi(e))) return e
    }

    function Tr(e, t) {
      if (e === `change`) return t
    }
    var Er = !1;
    if (c) {
      var Dr;
      if (c) {
        var Or = `oninput` in document;
        if (!Or) {
          var kr = document.createElement(`div`);
          kr.setAttribute(`oninput`, `return;`), Or = typeof kr.oninput == `function`
        }
        Dr = Or
      } else Dr = !1;
      Er = Dr && (!document.documentMode || 9 < document.documentMode)
    }

    function Ar() {
      xr && (xr.detachEvent(`onpropertychange`, jr), Sr = xr = null)
    }

    function jr(e) {
      if (e.propertyName === `value` && wr(Sr)) {
        var t = [];
        br(t, Sr, e, Ke(e)), nt(Cr, t)
      }
    }

    function Mr(e, t, n) {
      e === `focusin` ? (Ar(), xr = t, Sr = n, xr.attachEvent(`onpropertychange`, jr)) : e === `focusout` && Ar()
    }

    function Nr(e) {
      if (e === `selectionchange` || e === `keyup` || e === `keydown`) return wr(Sr)
    }

    function Pr(e, t) {
      if (e === `click`) return wr(t)
    }

    function Fr(e, t) {
      if (e === `input` || e === `change`) return wr(t)
    }

    function Ir(e, t) {
      return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t
    }
    var Lr = typeof Object.is == `function` ? Object.is : Ir;

    function Rr(e, t) {
      if (Lr(e, t)) return !0;
      if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
      var n = Object.keys(e),
        r = Object.keys(t);
      if (n.length !== r.length) return !1;
      for (r = 0; r < n.length; r++) {
        var i = n[r];
        if (!l.call(t, i) || !Lr(e[i], t[i])) return !1
      }
      return !0
    }

    function zr(e) {
      for (; e && e.firstChild;) e = e.firstChild;
      return e
    }

    function Br(e, t) {
      var n = zr(e);
      e = 0;
      for (var r; n;) {
        if (n.nodeType === 3) {
          if (r = e + n.textContent.length, e <= t && r >= t) return {
            node: n,
            offset: t - e
          };
          e = r
        }
        a: {
          for (; n;) {
            if (n.nextSibling) {
              n = n.nextSibling;
              break a
            }
            n = n.parentNode
          }
          n = void 0
        }
        n = zr(n)
      }
    }

    function Vr(e, t) {
      return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Vr(e, t.parentNode) : `contains` in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
    }

    function Hr() {
      for (var e = window, t = be(); t instanceof e.HTMLIFrameElement;) {
        try {
          var n = typeof t.contentWindow.location.href == `string`
        } catch {
          n = !1
        }
        if (n) e = t.contentWindow;
        else break;
        t = be(e.document)
      }
      return t
    }

    function Ur(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t && (t === `input` && (e.type === `text` || e.type === `search` || e.type === `tel` || e.type === `url` || e.type === `password`) || t === `textarea` || e.contentEditable === `true`)
    }

    function Wr(e) {
      var t = Hr(),
        n = e.focusedElem,
        r = e.selectionRange;
      if (t !== n && n && n.ownerDocument && Vr(n.ownerDocument.documentElement, n)) {
        if (r !== null && Ur(n)) {
          if (t = r.start, e = r.end, e === void 0 && (e = t), `selectionStart` in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
          else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
            e = e.getSelection();
            var i = n.textContent.length,
              a = Math.min(r.start, i);
            r = r.end === void 0 ? a : Math.min(r.end, i), !e.extend && a > r && (i = r, r = a, a = i), i = Br(n, a);
            var o = Br(n, r);
            i && o && (e.rangeCount !== 1 || e.anchorNode !== i.node || e.anchorOffset !== i.offset || e.focusNode !== o.node || e.focusOffset !== o.offset) && (t = t.createRange(), t.setStart(i.node, i.offset), e.removeAllRanges(), a > r ? (e.addRange(t), e.extend(o.node, o.offset)) : (t.setEnd(o.node, o.offset), e.addRange(t)))
          }
        }
        for (t = [], e = n; e = e.parentNode;) e.nodeType === 1 && t.push({
          element: e,
          left: e.scrollLeft,
          top: e.scrollTop
        });
        for (typeof n.focus == `function` && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top
      }
    }
    var Gr = c && `documentMode` in document && 11 >= document.documentMode,
      Kr = null,
      qr = null,
      Jr = null,
      Yr = !1;

    function Xr(e, t, n) {
      var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
      Yr || Kr == null || Kr !== be(r) || (r = Kr, `selectionStart` in r && Ur(r) ? r = {
        start: r.selectionStart,
        end: r.selectionEnd
      } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
        anchorNode: r.anchorNode,
        anchorOffset: r.anchorOffset,
        focusNode: r.focusNode,
        focusOffset: r.focusOffset
      }), Jr && Rr(Jr, r) || (Jr = r, r = xi(qr, `onSelect`), 0 < r.length && (t = new Ln(`onSelect`, `select`, null, t, n), e.push({
        event: t,
        listeners: r
      }), t.target = Kr)))
    }

    function Zr(e, t) {
      var n = {};
      return n[e.toLowerCase()] = t.toLowerCase(), n[`Webkit` + e] = `webkit` + t, n[`Moz` + e] = `moz` + t, n
    }
    var Qr = {
        animationend: Zr(`Animation`, `AnimationEnd`),
        animationiteration: Zr(`Animation`, `AnimationIteration`),
        animationstart: Zr(`Animation`, `AnimationStart`),
        transitionend: Zr(`Transition`, `TransitionEnd`)
      },
      $r = {},
      ei = {};
    c && (ei = document.createElement(`div`).style, `AnimationEvent` in window || (delete Qr.animationend.animation, delete Qr.animationiteration.animation, delete Qr.animationstart.animation), `TransitionEvent` in window || delete Qr.transitionend.transition);

    function ti(e) {
      if ($r[e]) return $r[e];
      if (!Qr[e]) return e;
      var t = Qr[e],
        n;
      for (n in t)
        if (t.hasOwnProperty(n) && n in ei) return $r[e] = t[n];
      return e
    }
    var ni = ti(`animationend`),
      ri = ti(`animationiteration`),
      ii = ti(`animationstart`),
      ai = ti(`transitionend`),
      oi = new Map,
      si = `abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);

    function ci(e, t) {
      oi.set(e, t), o(t, [e])
    }
    for (var li = 0; li < si.length; li++) {
      var ui = si[li];
      ci(ui.toLowerCase(), `on` + (ui[0].toUpperCase() + ui.slice(1)))
    }
    ci(ni, `onAnimationEnd`), ci(ri, `onAnimationIteration`), ci(ii, `onAnimationStart`), ci(`dblclick`, `onDoubleClick`), ci(`focusin`, `onFocus`), ci(`focusout`, `onBlur`), ci(ai, `onTransitionEnd`), s(`onMouseEnter`, [`mouseout`, `mouseover`]), s(`onMouseLeave`, [`mouseout`, `mouseover`]), s(`onPointerEnter`, [`pointerout`, `pointerover`]), s(`onPointerLeave`, [`pointerout`, `pointerover`]), o(`onChange`, `change click focusin focusout input keydown keyup selectionchange`.split(` `)), o(`onSelect`, `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)), o(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]), o(`onCompositionEnd`, `compositionend focusout keydown keypress keyup mousedown`.split(` `)), o(`onCompositionStart`, `compositionstart focusout keydown keypress keyup mousedown`.split(` `)), o(`onCompositionUpdate`, `compositionupdate focusout keydown keypress keyup mousedown`.split(` `));
    var di = `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),
      fi = new Set(`cancel close invalid load scroll toggle`.split(` `).concat(di));

    function pi(e, t, n) {
      var r = e.type || `unknown-event`;
      e.currentTarget = n, pt(r, t, void 0, e), e.currentTarget = null
    }

    function mi(e, t) {
      t = (t & 4) != 0;
      for (var n = 0; n < e.length; n++) {
        var r = e[n],
          i = r.event;
        r = r.listeners;
        a: {
          var a = void 0;
          if (t)
            for (var o = r.length - 1; 0 <= o; o--) {
              var s = r[o],
                c = s.instance,
                l = s.currentTarget;
              if (s = s.listener, c !== a && i.isPropagationStopped()) break a;
              pi(i, s, l), a = c
            } else
              for (o = 0; o < r.length; o++) {
                if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
                pi(i, s, l), a = c
              }
        }
      }
      if (lt) throw e = ut, lt = !1, ut = null, e
    }

    function P(e, t) {
      var n = t[Hi];
      n === void 0 && (n = t[Hi] = new Set);
      var r = e + `__bubble`;
      n.has(r) || (vi(t, e, 2, !1), n.add(r))
    }

    function hi(e, t, n) {
      var r = 0;
      t && (r |= 4), vi(n, e, r, t)
    }
    var gi = `_reactListening` + Math.random().toString(36).slice(2);

    function _i(e) {
      if (!e[gi]) {
        e[gi] = !0, i.forEach(function(t) {
          t !== `selectionchange` && (fi.has(t) || hi(t, !1, e), hi(t, !0, e))
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[gi] || (t[gi] = !0, hi(`selectionchange`, !1, t))
      }
    }

    function vi(e, t, n, r) {
      switch (Dn(t)) {
        case 1:
          var i = N;
          break;
        case 4:
          i = Cn;
          break;
        default:
          i = wn
      }
      n = i.bind(null, t, n, e), i = void 0, !it || t !== `touchstart` && t !== `touchmove` && t !== `wheel` || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
        capture: !0,
        passive: i
      }) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, {
        passive: i
      })
    }

    function yi(e, t, n, r, i) {
      var a = r;
      if (!(t & 1) && !(t & 2) && r !== null) a: for (;;) {
        if (r === null) return;
        var o = r.tag;
        if (o === 3 || o === 4) {
          var s = r.stateNode.containerInfo;
          if (s === i || s.nodeType === 8 && s.parentNode === i) break;
          if (o === 4)
            for (o = r.return; o !== null;) {
              var c = o.tag;
              if ((c === 3 || c === 4) && (c = o.stateNode.containerInfo, c === i || c.nodeType === 8 && c.parentNode === i)) return;
              o = o.return
            }
          for (; s !== null;) {
            if (o = Gi(s), o === null) return;
            if (c = o.tag, c === 5 || c === 6) {
              r = a = o;
              continue a
            }
            s = s.parentNode
          }
        }
        r = r.return
      }
      nt(function() {
        var r = a,
          i = Ke(n),
          o = [];
        a: {
          var s = oi.get(e);
          if (s !== void 0) {
            var c = Ln,
              l = e;
            switch (e) {
              case `keypress`:
                if (Mn(n) === 0) break a;
              case `keydown`:
              case `keyup`:
                c = tr;
                break;
              case `focusin`:
                l = `focus`, c = Kn;
                break;
              case `focusout`:
                l = `blur`, c = Kn;
                break;
              case `beforeblur`:
              case `afterblur`:
                c = Kn;
                break;
              case `click`:
                if (n.button === 2) break a;
              case `auxclick`:
              case `dblclick`:
              case `mousedown`:
              case `mousemove`:
              case `mouseup`:
              case `mouseout`:
              case `mouseover`:
              case `contextmenu`:
                c = Wn;
                break;
              case `drag`:
              case `dragend`:
              case `dragenter`:
              case `dragexit`:
              case `dragleave`:
              case `dragover`:
              case `dragstart`:
              case `drop`:
                c = Gn;
                break;
              case `touchcancel`:
              case `touchend`:
              case `touchmove`:
              case `touchstart`:
                c = rr;
                break;
              case ni:
              case ri:
              case ii:
                c = qn;
                break;
              case ai:
                c = ir;
                break;
              case `scroll`:
                c = zn;
                break;
              case `wheel`:
                c = ar;
                break;
              case `copy`:
              case `cut`:
              case `paste`:
                c = Jn;
                break;
              case `gotpointercapture`:
              case `lostpointercapture`:
              case `pointercancel`:
              case `pointerdown`:
              case `pointermove`:
              case `pointerout`:
              case `pointerover`:
              case `pointerup`:
                c = nr
            }
            var u = (t & 4) != 0,
              d = !u && e === `scroll`,
              f = u ? s === null ? null : s + `Capture` : s;
            u = [];
            for (var p = r, m; p !== null;) {
              m = p;
              var h = m.stateNode;
              if (m.tag === 5 && h !== null && (m = h, f !== null && (h = rt(p, f), h != null && u.push(bi(p, h, m)))), d) break;
              p = p.return
            }
            0 < u.length && (s = new c(s, l, null, n, i), o.push({
              event: s,
              listeners: u
            }))
          }
        }
        if (!(t & 7)) {
          a: {
            if (s = e === `mouseover` || e === `pointerover`, c = e === `mouseout` || e === `pointerout`, s && n !== Ge && (l = n.relatedTarget || n.fromElement) && (Gi(l) || l[Vi])) break a;
            if ((c || s) && (s = i.window === i ? i : (s = i.ownerDocument) ? s.defaultView || s.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, l = l ? Gi(l) : null, l !== null && (d = mt(l), l !== d || l.tag !== 5 && l.tag !== 6) && (l = null)) : (c = null, l = r), c !== l)) {
              if (u = Wn, h = `onMouseLeave`, f = `onMouseEnter`, p = `mouse`, (e === `pointerout` || e === `pointerover`) && (u = nr, h = `onPointerLeave`, f = `onPointerEnter`, p = `pointer`), d = c == null ? s : qi(c), m = l == null ? s : qi(l), s = new u(h, p + `leave`, c, n, i), s.target = d, s.relatedTarget = m, h = null, Gi(i) === r && (u = new u(f, p + `enter`, l, n, i), u.target = m, u.relatedTarget = d, h = u), d = h, c && l) b: {
                for (u = c, f = l, p = 0, m = u; m; m = F(m)) p++;
                for (m = 0, h = f; h; h = F(h)) m++;
                for (; 0 < p - m;) u = F(u),
                p--;
                for (; 0 < m - p;) f = F(f),
                m--;
                for (; p--;) {
                  if (u === f || f !== null && u === f.alternate) break b;
                  u = F(u), f = F(f)
                }
                u = null
              }
              else u = null;
              c !== null && Si(o, s, c, u, !1), l !== null && d !== null && Si(o, d, l, u, !0)
            }
          }
          a: {
            if (s = r ? qi(r) : window, c = s.nodeName && s.nodeName.toLowerCase(), c === `select` || c === `input` && s.type === `file`) var g = Tr;
            else if (yr(s))
              if (Er) g = Fr;
              else {
                g = Nr;
                var _ = Mr
              }
            else(c = s.nodeName) && c.toLowerCase() === `input` && (s.type === `checkbox` || s.type === `radio`) && (g = Pr);
            if (g &&= g(e, r)) {
              br(o, g, n, i);
              break a
            }
            _ && _(e, s, r),
            e === `focusout` && (_ = s._wrapperState) && _.controlled && s.type === `number` && Ee(s, `number`, s.value)
          }
          switch (_ = r ? qi(r) : window, e) {
            case `focusin`:
              (yr(_) || _.contentEditable === `true`) && (Kr = _, qr = r, Jr = null);
              break;
            case `focusout`:
              Jr = qr = Kr = null;
              break;
            case `mousedown`:
              Yr = !0;
              break;
            case `contextmenu`:
            case `mouseup`:
            case `dragend`:
              Yr = !1, Xr(o, n, i);
              break;
            case `selectionchange`:
              if (Gr) break;
            case `keydown`:
            case `keyup`:
              Xr(o, n, i)
          }
          var v;
          if (sr) b: {
            switch (e) {
              case `compositionstart`:
                var y = `onCompositionStart`;
                break b;
              case `compositionend`:
                y = `onCompositionEnd`;
                break b;
              case `compositionupdate`:
                y = `onCompositionUpdate`;
                break b
            }
            y = void 0
          }
          else hr ? pr(e, n) && (y = `onCompositionEnd`) : e === `keydown` && n.keyCode === 229 && (y = `onCompositionStart`);y && (ur && n.locale !== `ko` && (hr || y !== `onCompositionStart` ? y === `onCompositionEnd` && hr && (v = jn()) : (On = i, kn = `value` in On ? On.value : On.textContent, hr = !0)), _ = xi(r, y), 0 < _.length && (y = new Yn(y, e, null, n, i), o.push({
            event: y,
            listeners: _
          }), v ? y.data = v : (v = mr(n), v !== null && (y.data = v)))),
          (v = lr ? gr(e, n) : _r(e, n)) && (r = xi(r, `onBeforeInput`), 0 < r.length && (i = new Yn(`onBeforeInput`, `beforeinput`, null, n, i), o.push({
            event: i,
            listeners: r
          }), i.data = v))
        }
        mi(o, t)
      })
    }

    function bi(e, t, n) {
      return {
        instance: e,
        listener: t,
        currentTarget: n
      }
    }

    function xi(e, t) {
      for (var n = t + `Capture`, r = []; e !== null;) {
        var i = e,
          a = i.stateNode;
        i.tag === 5 && a !== null && (i = a, a = rt(e, n), a != null && r.unshift(bi(e, a, i)), a = rt(e, t), a != null && r.push(bi(e, a, i))), e = e.return
      }
      return r
    }

    function F(e) {
      if (e === null) return null;
      do e = e.return; while (e && e.tag !== 5);
      return e || null
    }

    function Si(e, t, n, r, i) {
      for (var a = t._reactName, o = []; n !== null && n !== r;) {
        var s = n,
          c = s.alternate,
          l = s.stateNode;
        if (c !== null && c === r) break;
        s.tag === 5 && l !== null && (s = l, i ? (c = rt(n, a), c != null && o.unshift(bi(n, c, s))) : i || (c = rt(n, a), c != null && o.push(bi(n, c, s)))), n = n.return
      }
      o.length !== 0 && e.push({
        event: t,
        listeners: o
      })
    }
    var Ci = /\r\n?/g,
      wi = /\u0000|\uFFFD/g;

    function Ti(e) {
      return (typeof e == `string` ? e : `` + e).replace(Ci, `
`).replace(wi, ``)
    }

    function Ei(e, t, n) {
      if (t = Ti(t), Ti(e) !== t && n) throw Error(r(425))
    }

    function I() {}
    var Di = null,
      Oi = null;

    function ki(e, t) {
      return e === `textarea` || e === `noscript` || typeof t.children == `string` || typeof t.children == `number` || typeof t.dangerouslySetInnerHTML == `object` && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
    }
    var Ai = typeof setTimeout == `function` ? setTimeout : void 0,
      ji = typeof clearTimeout == `function` ? clearTimeout : void 0,
      Mi = typeof Promise == `function` ? Promise : void 0,
      Ni = typeof queueMicrotask == `function` ? queueMicrotask : Mi === void 0 ? Ai : function(e) {
        return Mi.resolve(null).then(e).catch(Pi)
      };

    function Pi(e) {
      setTimeout(function() {
        throw e
      })
    }

    function Fi(e, t) {
      var n = t,
        r = 0;
      do {
        var i = n.nextSibling;
        if (e.removeChild(n), i && i.nodeType === 8)
          if (n = i.data, n === `/$`) {
            if (r === 0) {
              e.removeChild(i), bn(t);
              return
            }
            r--
          } else n !== `$` && n !== `$?` && n !== `$!` || r++;
        n = i
      } while (n);
      bn(t)
    }

    function Ii(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (t = e.data, t === `$` || t === `$!` || t === `$?`) break;
          if (t === `/$`) return null
        }
      }
      return e
    }

    function Li(e) {
      e = e.previousSibling;
      for (var t = 0; e;) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === `$` || n === `$!` || n === `$?`) {
            if (t === 0) return e;
            t--
          } else n === `/$` && t++
        }
        e = e.previousSibling
      }
      return null
    }
    var Ri = Math.random().toString(36).slice(2),
      zi = `__reactFiber$` + Ri,
      Bi = `__reactProps$` + Ri,
      Vi = `__reactContainer$` + Ri,
      Hi = `__reactEvents$` + Ri,
      Ui = `__reactListeners$` + Ri,
      Wi = `__reactHandles$` + Ri;

    function Gi(e) {
      var t = e[zi];
      if (t) return t;
      for (var n = e.parentNode; n;) {
        if (t = n[Vi] || n[zi]) {
          if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
            for (e = Li(e); e !== null;) {
              if (n = e[zi]) return n;
              e = Li(e)
            }
          return t
        }
        e = n, n = e.parentNode
      }
      return null
    }

    function Ki(e) {
      return e = e[zi] || e[Vi], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
    }

    function qi(e) {
      if (e.tag === 5 || e.tag === 6) return e.stateNode;
      throw Error(r(33))
    }

    function Ji(e) {
      return e[Bi] || null
    }
    var Yi = [],
      Xi = -1;

    function Zi(e) {
      return {
        current: e
      }
    }

    function L(e) {
      0 > Xi || (e.current = Yi[Xi], Yi[Xi] = null, Xi--)
    }

    function R(e, t) {
      Xi++, Yi[Xi] = e.current, e.current = t
    }
    var Qi = {},
      $i = Zi(Qi),
      ea = Zi(!1),
      ta = Qi;

    function na(e, t) {
      var n = e.type.contextTypes;
      if (!n) return Qi;
      var r = e.stateNode;
      if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
      var i = {},
        a;
      for (a in n) i[a] = t[a];
      return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = i), i
    }

    function ra(e) {
      return e = e.childContextTypes, e != null
    }

    function ia() {
      L(ea), L($i)
    }

    function aa(e, t, n) {
      if ($i.current !== Qi) throw Error(r(168));
      R($i, t), R(ea, n)
    }

    function oa(e, t, n) {
      var i = e.stateNode;
      if (t = t.childContextTypes, typeof i.getChildContext != `function`) return n;
      for (var a in i = i.getChildContext(), i)
        if (!(a in t)) throw Error(r(108, me(e) || `Unknown`, a));
      return A({}, n, i)
    }

    function sa(e) {
      return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Qi, ta = $i.current, R($i, e), R(ea, ea.current), !0
    }

    function ca(e, t, n) {
      var i = e.stateNode;
      if (!i) throw Error(r(169));
      n ? (e = oa(e, t, ta), i.__reactInternalMemoizedMergedChildContext = e, L(ea), L($i), R($i, e)) : L(ea), R(ea, n)
    }
    var la = null,
      ua = !1,
      da = !1;

    function fa(e) {
      la === null ? la = [e] : la.push(e)
    }

    function pa(e) {
      ua = !0, fa(e)
    }

    function ma() {
      if (!da && la !== null) {
        da = !0;
        var e = 0,
          t = M;
        try {
          var n = la;
          for (M = 1; e < n.length; e++) {
            var r = n[e];
            do r = r(!0); while (r !== null)
          }
          la = null, ua = !1
        } catch (t) {
          throw la !== null && (la = la.slice(e + 1)), bt(Et, ma), t
        } finally {
          M = t, da = !1
        }
      }
      return null
    }
    var ha = [],
      ga = 0,
      _a = null,
      va = 0,
      ya = [],
      ba = 0,
      xa = null,
      Sa = 1,
      Ca = ``;

    function wa(e, t) {
      ha[ga++] = va, ha[ga++] = _a, _a = e, va = t
    }

    function Ta(e, t, n) {
      ya[ba++] = Sa, ya[ba++] = Ca, ya[ba++] = xa, xa = e;
      var r = Sa;
      e = Ca;
      var i = 32 - Pt(r) - 1;
      r &= ~(1 << i), n += 1;
      var a = 32 - Pt(t) + i;
      if (30 < a) {
        var o = i - i % 5;
        a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Sa = 1 << 32 - Pt(t) + i | n << i | r, Ca = a + e
      } else Sa = 1 << a | n << i | r, Ca = e
    }

    function Ea(e) {
      e.return !== null && (wa(e, 1), Ta(e, 1, 0))
    }

    function Da(e) {
      for (; e === _a;) _a = ha[--ga], ha[ga] = null, va = ha[--ga], ha[ga] = null;
      for (; e === xa;) xa = ya[--ba], ya[ba] = null, Ca = ya[--ba], ya[ba] = null, Sa = ya[--ba], ya[ba] = null
    }
    var Oa = null,
      ka = null,
      z = !1,
      Aa = null;

    function ja(e, t) {
      var n = ql(5, null, null, 0);
      n.elementType = `DELETED`, n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n)
    }

    function Ma(e, t) {
      switch (e.tag) {
        case 5:
          var n = e.type;
          return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t === null ? !1 : (e.stateNode = t, Oa = e, ka = Ii(t.firstChild), !0);
        case 6:
          return t = e.pendingProps === `` || t.nodeType !== 3 ? null : t, t === null ? !1 : (e.stateNode = t, Oa = e, ka = null, !0);
        case 13:
          return t = t.nodeType === 8 ? t : null, t === null ? !1 : (n = xa === null ? null : {
            id: Sa,
            overflow: Ca
          }, e.memoizedState = {
            dehydrated: t,
            treeContext: n,
            retryLane: 1073741824
          }, n = ql(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Oa = e, ka = null, !0);
        default:
          return !1
      }
    }

    function Na(e) {
      return (e.mode & 1) != 0 && (e.flags & 128) == 0
    }

    function Pa(e) {
      if (z) {
        var t = ka;
        if (t) {
          var n = t;
          if (!Ma(e, t)) {
            if (Na(e)) throw Error(r(418));
            t = Ii(n.nextSibling);
            var i = Oa;
            t && Ma(e, t) ? ja(i, n) : (e.flags = e.flags & -4097 | 2, z = !1, Oa = e)
          }
        } else {
          if (Na(e)) throw Error(r(418));
          e.flags = e.flags & -4097 | 2, z = !1, Oa = e
        }
      }
    }

    function Fa(e) {
      for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;) e = e.return;
      Oa = e
    }

    function Ia(e) {
      if (e !== Oa) return !1;
      if (!z) return Fa(e), z = !0, !1;
      var t;
      if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== `head` && t !== `body` && !ki(e.type, e.memoizedProps)), t &&= ka) {
        if (Na(e)) throw La(), Error(r(418));
        for (; t;) ja(e, t), t = Ii(t.nextSibling)
      }
      if (Fa(e), e.tag === 13) {
        if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(r(317));
        a: {
          for (e = e.nextSibling, t = 0; e;) {
            if (e.nodeType === 8) {
              var n = e.data;
              if (n === `/$`) {
                if (t === 0) {
                  ka = Ii(e.nextSibling);
                  break a
                }
                t--
              } else n !== `$` && n !== `$!` && n !== `$?` || t++
            }
            e = e.nextSibling
          }
          ka = null
        }
      } else ka = Oa ? Ii(e.stateNode.nextSibling) : null;
      return !0
    }

    function La() {
      for (var e = ka; e;) e = Ii(e.nextSibling)
    }

    function Ra() {
      ka = Oa = null, z = !1
    }

    function za(e) {
      Aa === null ? Aa = [e] : Aa.push(e)
    }
    var Ba = C.ReactCurrentBatchConfig;

    function Va(e, t, n) {
      if (e = n.ref, e !== null && typeof e != `function` && typeof e != `object`) {
        if (n._owner) {
          if (n = n._owner, n) {
            if (n.tag !== 1) throw Error(r(309));
            var i = n.stateNode
          }
          if (!i) throw Error(r(147, e));
          var a = i,
            o = `` + e;
          return t !== null && t.ref !== null && typeof t.ref == `function` && t.ref._stringRef === o ? t.ref : (t = function(e) {
            var t = a.refs;
            e === null ? delete t[o] : t[o] = e
          }, t._stringRef = o, t)
        }
        if (typeof e != `string`) throw Error(r(284));
        if (!n._owner) throw Error(r(290, e))
      }
      return e
    }

    function Ha(e, t) {
      throw e = Object.prototype.toString.call(t), Error(r(31, e === `[object Object]` ? `object with keys {` + Object.keys(t).join(`, `) + `}` : e))
    }

    function Ua(e) {
      var t = e._init;
      return t(e._payload)
    }

    function Wa(e) {
      function t(t, n) {
        if (e) {
          var r = t.deletions;
          r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n)
        }
      }

      function n(n, r) {
        if (!e) return null;
        for (; r !== null;) t(n, r), r = r.sibling;
        return null
      }

      function i(e, t) {
        for (e = new Map; t !== null;) t.key === null ? e.set(t.index, t) : e.set(t.key, t), t = t.sibling;
        return e
      }

      function a(e, t) {
        return e = Xl(e, t), e.index = 0, e.sibling = null, e
      }

      function o(t, n, r) {
        return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 2, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n)
      }

      function s(t) {
        return e && t.alternate === null && (t.flags |= 2), t
      }

      function c(e, t, n, r) {
        return t === null || t.tag !== 6 ? (t = eu(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t)
      }

      function l(e, t, n, r) {
        var i = n.type;
        return i === E ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === i || typeof i == `object` && i && i.$$typeof === ae && Ua(i) === t.type) ? (r = a(t, n.props), r.ref = Va(e, t, n), r.return = e, r) : (r = Zl(n.type, n.key, n.props, null, e.mode, r), r.ref = Va(e, t, n), r.return = e, r)
      }

      function u(e, t, n, r) {
        return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = tu(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t)
      }

      function d(e, t, n, r, i) {
        return t === null || t.tag !== 7 ? (t = Ql(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t)
      }

      function f(e, t, n) {
        if (typeof t == `string` && t !== `` || typeof t == `number`) return t = eu(`` + t, e.mode, n), t.return = e, t;
        if (typeof t == `object` && t) {
          switch (t.$$typeof) {
            case w:
              return n = Zl(t.type, t.key, t.props, null, e.mode, n), n.ref = Va(e, null, t), n.return = e, n;
            case T:
              return t = tu(t, e.mode, n), t.return = e, t;
            case ae:
              var r = t._init;
              return f(e, r(t._payload), n)
          }
          if (De(t) || ce(t)) return t = Ql(t, e.mode, n, null), t.return = e, t;
          Ha(e, t)
        }
        return null
      }

      function p(e, t, n, r) {
        var i = t === null ? null : t.key;
        if (typeof n == `string` && n !== `` || typeof n == `number`) return i === null ? c(e, t, `` + n, r) : null;
        if (typeof n == `object` && n) {
          switch (n.$$typeof) {
            case w:
              return n.key === i ? l(e, t, n, r) : null;
            case T:
              return n.key === i ? u(e, t, n, r) : null;
            case ae:
              return i = n._init, p(e, t, i(n._payload), r)
          }
          if (De(n) || ce(n)) return i === null ? d(e, t, n, r, null) : null;
          Ha(e, n)
        }
        return null
      }

      function m(e, t, n, r, i) {
        if (typeof r == `string` && r !== `` || typeof r == `number`) return e = e.get(n) || null, c(t, e, `` + r, i);
        if (typeof r == `object` && r) {
          switch (r.$$typeof) {
            case w:
              return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
            case T:
              return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
            case ae:
              var a = r._init;
              return m(e, t, n, a(r._payload), i)
          }
          if (De(r) || ce(r)) return e = e.get(n) || null, d(t, e, r, i, null);
          Ha(t, r)
        }
        return null
      }

      function h(r, a, s, c) {
        for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
          d.index > h ? (g = d, d = null) : g = d.sibling;
          var _ = p(r, d, s[h], c);
          if (_ === null) {
            d === null && (d = g);
            break
          }
          e && d && _.alternate === null && t(r, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g
        }
        if (h === s.length) return n(r, d), z && wa(r, h), l;
        if (d === null) {
          for (; h < s.length; h++) d = f(r, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
          return z && wa(r, h), l
        }
        for (d = i(r, d); h < s.length; h++) g = m(d, r, h, s[h], c), g !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
        return e && d.forEach(function(e) {
          return t(r, e)
        }), z && wa(r, h), l
      }

      function g(a, s, c, l) {
        var u = ce(c);
        if (typeof u != `function`) throw Error(r(150));
        if (c = u.call(c), c == null) throw Error(r(151));
        for (var d = u = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
          h.index > g ? (_ = h, h = null) : _ = h.sibling;
          var y = p(a, h, v.value, l);
          if (y === null) {
            h === null && (h = _);
            break
          }
          e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _
        }
        if (v.done) return n(a, h), z && wa(a, g), u;
        if (h === null) {
          for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
          return z && wa(a, g), u
        }
        for (h = i(a, h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
        return e && h.forEach(function(e) {
          return t(a, e)
        }), z && wa(a, g), u
      }

      function _(e, r, i, o) {
        if (typeof i == `object` && i && i.type === E && i.key === null && (i = i.props.children), typeof i == `object` && i) {
          switch (i.$$typeof) {
            case w:
              a: {
                for (var c = i.key, l = r; l !== null;) {
                  if (l.key === c) {
                    if (c = i.type, c === E) {
                      if (l.tag === 7) {
                        n(e, l.sibling), r = a(l, i.props.children), r.return = e, e = r;
                        break a
                      }
                    } else if (l.elementType === c || typeof c == `object` && c && c.$$typeof === ae && Ua(c) === l.type) {
                      n(e, l.sibling), r = a(l, i.props), r.ref = Va(e, l, i), r.return = e, e = r;
                      break a
                    }
                    n(e, l);
                    break
                  } else t(e, l);
                  l = l.sibling
                }
                i.type === E ? (r = Ql(i.props.children, e.mode, o, i.key), r.return = e, e = r) : (o = Zl(i.type, i.key, i.props, null, e.mode, o), o.ref = Va(e, r, i), o.return = e, e = o)
              }
              return s(e);
            case T:
              a: {
                for (l = i.key; r !== null;) {
                  if (r.key === l)
                    if (r.tag === 4 && r.stateNode.containerInfo === i.containerInfo && r.stateNode.implementation === i.implementation) {
                      n(e, r.sibling), r = a(r, i.children || []), r.return = e, e = r;
                      break a
                    } else {
                      n(e, r);
                      break
                    }
                  else t(e, r);
                  r = r.sibling
                }
                r = tu(i, e.mode, o),
                r.return = e,
                e = r
              }
              return s(e);
            case ae:
              return l = i._init, _(e, r, l(i._payload), o)
          }
          if (De(i)) return h(e, r, i, o);
          if (ce(i)) return g(e, r, i, o);
          Ha(e, i)
        }
        return typeof i == `string` && i !== `` || typeof i == `number` ? (i = `` + i, r !== null && r.tag === 6 ? (n(e, r.sibling), r = a(r, i), r.return = e, e = r) : (n(e, r), r = eu(i, e.mode, o), r.return = e, e = r), s(e)) : n(e, r)
      }
      return _
    }
    var Ga = Wa(!0),
      Ka = Wa(!1),
      qa = Zi(null),
      Ja = null,
      Ya = null,
      Xa = null;

    function Za() {
      Xa = Ya = Ja = null
    }

    function Qa(e) {
      var t = qa.current;
      L(qa), e._currentValue = t
    }

    function $a(e, t, n) {
      for (; e !== null;) {
        var r = e.alternate;
        if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
        e = e.return
      }
    }

    function eo(e, t) {
      Ja = e, Xa = Ya = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Vs = !0), e.firstContext = null)
    }

    function to(e) {
      var t = e._currentValue;
      if (Xa !== e)
        if (e = {
            context: e,
            memoizedValue: t,
            next: null
          }, Ya === null) {
          if (Ja === null) throw Error(r(308));
          Ya = e, Ja.dependencies = {
            lanes: 0,
            firstContext: e
          }
        } else Ya = Ya.next = e;
      return t
    }
    var no = null;

    function ro(e) {
      no === null ? no = [e] : no.push(e)
    }

    function io(e, t, n, r) {
      var i = t.interleaved;
      return i === null ? (n.next = n, ro(t)) : (n.next = i.next, i.next = n), t.interleaved = n, ao(e, r)
    }

    function ao(e, t) {
      e.lanes |= t;
      var n = e.alternate;
      for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null;) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
      return n.tag === 3 ? n.stateNode : null
    }
    var oo = !1;

    function so(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
          pending: null,
          interleaved: null,
          lanes: 0
        },
        effects: null
      }
    }

    function co(e, t) {
      e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects
      })
    }

    function lo(e, t) {
      return {
        eventTime: e,
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null
      }
    }

    function uo(e, t, n) {
      var r = e.updateQueue;
      if (r === null) return null;
      if (r = r.shared, J & 2) {
        var i = r.pending;
        return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, ao(e, n)
      }
      return i = r.interleaved, i === null ? (t.next = t, ro(r)) : (t.next = i.next, i.next = t), r.interleaved = t, ao(e, n)
    }

    function fo(e, t, n) {
      if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194240)) {
        var r = t.lanes;
        r &= e.pendingLanes, n |= r, t.lanes = n, Yt(e, n)
      }
    }

    function po(e, t) {
      var n = e.updateQueue,
        r = e.alternate;
      if (r !== null && (r = r.updateQueue, n === r)) {
        var i = null,
          a = null;
        if (n = n.firstBaseUpdate, n !== null) {
          do {
            var o = {
              eventTime: n.eventTime,
              lane: n.lane,
              tag: n.tag,
              payload: n.payload,
              callback: n.callback,
              next: null
            };
            a === null ? i = a = o : a = a.next = o, n = n.next
          } while (n !== null);
          a === null ? i = a = t : a = a.next = t
        } else i = a = t;
        n = {
          baseState: r.baseState,
          firstBaseUpdate: i,
          lastBaseUpdate: a,
          shared: r.shared,
          effects: r.effects
        }, e.updateQueue = n;
        return
      }
      e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t
    }

    function mo(e, t, n, r) {
      var i = e.updateQueue;
      oo = !1;
      var a = i.firstBaseUpdate,
        o = i.lastBaseUpdate,
        s = i.shared.pending;
      if (s !== null) {
        i.shared.pending = null;
        var c = s,
          l = c.next;
        c.next = null, o === null ? a = l : o.next = l, o = c;
        var u = e.alternate;
        u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c))
      }
      if (a !== null) {
        var d = i.baseState;
        o = 0, u = l = c = null, s = a;
        do {
          var f = s.lane,
            p = s.eventTime;
          if ((r & f) === f) {
            u !== null && (u = u.next = {
              eventTime: p,
              lane: 0,
              tag: s.tag,
              payload: s.payload,
              callback: s.callback,
              next: null
            });
            a: {
              var m = e,
                h = s;
              switch (f = t, p = n, h.tag) {
                case 1:
                  if (m = h.payload, typeof m == `function`) {
                    d = m.call(p, d, f);
                    break a
                  }
                  d = m;
                  break a;
                case 3:
                  m.flags = m.flags & -65537 | 128;
                case 0:
                  if (m = h.payload, f = typeof m == `function` ? m.call(p, d, f) : m, f == null) break a;
                  d = A({}, d, f);
                  break a;
                case 2:
                  oo = !0
              }
            }
            s.callback !== null && s.lane !== 0 && (e.flags |= 64, f = i.effects, f === null ? i.effects = [s] : f.push(s))
          } else p = {
            eventTime: p,
            lane: f,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null
          }, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
          if (s = s.next, s === null) {
            if (s = i.shared.pending, s === null) break;
            f = s, s = f.next, f.next = null, i.lastBaseUpdate = f, i.shared.pending = null
          }
        } while (1);
        if (u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, t = i.shared.interleaved, t !== null) {
          i = t;
          do o |= i.lane, i = i.next; while (i !== t)
        } else a === null && (i.shared.lanes = 0);
        Zc |= o, e.lanes = o, e.memoizedState = d
      }
    }

    function ho(e, t, n) {
      if (e = t.effects, t.effects = null, e !== null)
        for (t = 0; t < e.length; t++) {
          var i = e[t],
            a = i.callback;
          if (a !== null) {
            if (i.callback = null, i = n, typeof a != `function`) throw Error(r(191, a));
            a.call(i)
          }
        }
    }
    var go = {},
      _o = Zi(go),
      vo = Zi(go),
      yo = Zi(go);

    function bo(e) {
      if (e === go) throw Error(r(174));
      return e
    }

    function xo(e, t) {
      switch (R(yo, t), R(vo, e), R(_o, go), e = t.nodeType, e) {
        case 9:
        case 11:
          t = (t = t.documentElement) ? t.namespaceURI : Pe(null, ``);
          break;
        default:
          e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Pe(t, e)
      }
      L(_o), R(_o, t)
    }

    function B() {
      L(_o), L(vo), L(yo)
    }

    function So(e) {
      bo(yo.current);
      var t = bo(_o.current),
        n = Pe(t, e.type);
      t !== n && (R(vo, e), R(_o, n))
    }

    function V(e) {
      vo.current === e && (L(_o), L(vo))
    }
    var Co = Zi(0);

    function wo(e) {
      for (var t = e; t !== null;) {
        if (t.tag === 13) {
          var n = t.memoizedState;
          if (n !== null && (n = n.dehydrated, n === null || n.data === `$?` || n.data === `$!`)) return t
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
          if (t.flags & 128) return t
        } else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue
        }
        if (t === e) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) return null;
          t = t.return
        }
        t.sibling.return = t.return, t = t.sibling
      }
      return null
    }
    var To = [];

    function Eo() {
      for (var e = 0; e < To.length; e++) To[e]._workInProgressVersionPrimary = null;
      To.length = 0
    }
    var Do = C.ReactCurrentDispatcher,
      Oo = C.ReactCurrentBatchConfig,
      ko = 0,
      H = null,
      Ao = null,
      jo = null,
      Mo = !1,
      No = !1,
      Po = 0,
      Fo = 0;

    function Io() {
      throw Error(r(321))
    }

    function Lo(e, t) {
      if (t === null) return !1;
      for (var n = 0; n < t.length && n < e.length; n++)
        if (!Lr(e[n], t[n])) return !1;
      return !0
    }

    function Ro(e, t, n, i, a, o) {
      if (ko = o, H = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Do.current = e === null || e.memoizedState === null ? xs : Ss, e = n(i, a), No) {
        o = 0;
        do {
          if (No = !1, Po = 0, 25 <= o) throw Error(r(301));
          o += 1, jo = Ao = null, t.updateQueue = null, Do.current = Cs, e = n(i, a)
        } while (No)
      }
      if (Do.current = bs, t = Ao !== null && Ao.next !== null, ko = 0, jo = Ao = H = null, Mo = !1, t) throw Error(r(300));
      return e
    }

    function zo() {
      var e = Po !== 0;
      return Po = 0, e
    }

    function Bo() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
      };
      return jo === null ? H.memoizedState = jo = e : jo = jo.next = e, jo
    }

    function Vo() {
      if (Ao === null) {
        var e = H.alternate;
        e = e === null ? null : e.memoizedState
      } else e = Ao.next;
      var t = jo === null ? H.memoizedState : jo.next;
      if (t !== null) jo = t, Ao = e;
      else {
        if (e === null) throw Error(r(310));
        Ao = e, e = {
          memoizedState: Ao.memoizedState,
          baseState: Ao.baseState,
          baseQueue: Ao.baseQueue,
          queue: Ao.queue,
          next: null
        }, jo === null ? H.memoizedState = jo = e : jo = jo.next = e
      }
      return jo
    }

    function Ho(e, t) {
      return typeof t == `function` ? t(e) : t
    }

    function Uo(e) {
      var t = Vo(),
        n = t.queue;
      if (n === null) throw Error(r(311));
      n.lastRenderedReducer = e;
      var i = Ao,
        a = i.baseQueue,
        o = n.pending;
      if (o !== null) {
        if (a !== null) {
          var s = a.next;
          a.next = o.next, o.next = s
        }
        i.baseQueue = a = o, n.pending = null
      }
      if (a !== null) {
        o = a.next, i = i.baseState;
        var c = s = null,
          l = null,
          u = o;
        do {
          var d = u.lane;
          if ((ko & d) === d) l !== null && (l = l.next = {
            lane: 0,
            action: u.action,
            hasEagerState: u.hasEagerState,
            eagerState: u.eagerState,
            next: null
          }), i = u.hasEagerState ? u.eagerState : e(i, u.action);
          else {
            var f = {
              lane: d,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null
            };
            l === null ? (c = l = f, s = i) : l = l.next = f, H.lanes |= d, Zc |= d
          }
          u = u.next
        } while (u !== null && u !== o);
        l === null ? s = i : l.next = c, Lr(i, t.memoizedState) || (Vs = !0), t.memoizedState = i, t.baseState = s, t.baseQueue = l, n.lastRenderedState = i
      }
      if (e = n.interleaved, e !== null) {
        a = e;
        do o = a.lane, H.lanes |= o, Zc |= o, a = a.next; while (a !== e)
      } else a === null && (n.lanes = 0);
      return [t.memoizedState, n.dispatch]
    }

    function Wo(e) {
      var t = Vo(),
        n = t.queue;
      if (n === null) throw Error(r(311));
      n.lastRenderedReducer = e;
      var i = n.dispatch,
        a = n.pending,
        o = t.memoizedState;
      if (a !== null) {
        n.pending = null;
        var s = a = a.next;
        do o = e(o, s.action), s = s.next; while (s !== a);
        Lr(o, t.memoizedState) || (Vs = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o
      }
      return [o, i]
    }

    function Go() {}

    function Ko(e, t) {
      var n = H,
        i = Vo(),
        a = t(),
        o = !Lr(i.memoizedState, a);
      if (o && (i.memoizedState = a, Vs = !0), i = i.queue, is(Yo.bind(null, n, i, e), [e]), i.getSnapshot !== t || o || jo !== null && jo.memoizedState.tag & 1) {
        if (n.flags |= 2048, $o(9, Jo.bind(null, n, i, a, t), void 0, null), Kc === null) throw Error(r(349));
        ko & 30 || qo(n, t, a)
      }
      return a
    }

    function qo(e, t, n) {
      e.flags |= 16384, e = {
        getSnapshot: t,
        value: n
      }, t = H.updateQueue, t === null ? (t = {
        lastEffect: null,
        stores: null
      }, H.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e))
    }

    function Jo(e, t, n, r) {
      t.value = n, t.getSnapshot = r, Xo(t) && Zo(e)
    }

    function Yo(e, t, n) {
      return n(function() {
        Xo(t) && Zo(e)
      })
    }

    function Xo(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !Lr(e, n)
      } catch {
        return !0
      }
    }

    function Zo(e) {
      var t = ao(e, 1);
      t !== null && Z(t, e, 1, -1)
    }

    function Qo(e) {
      var t = Bo();
      return typeof e == `function` && (e = e()), t.memoizedState = t.baseState = e, e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ho,
        lastRenderedState: e
      }, t.queue = e, e = e.dispatch = gs.bind(null, H, e), [t.memoizedState, e]
    }

    function $o(e, t, n, r) {
      return e = {
        tag: e,
        create: t,
        destroy: n,
        deps: r,
        next: null
      }, t = H.updateQueue, t === null ? (t = {
        lastEffect: null,
        stores: null
      }, H.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e
    }

    function es() {
      return Vo().memoizedState
    }

    function ts(e, t, n, r) {
      var i = Bo();
      H.flags |= e, i.memoizedState = $o(1 | t, n, void 0, r === void 0 ? null : r)
    }

    function ns(e, t, n, r) {
      var i = Vo();
      r = r === void 0 ? null : r;
      var a = void 0;
      if (Ao !== null) {
        var o = Ao.memoizedState;
        if (a = o.destroy, r !== null && Lo(r, o.deps)) {
          i.memoizedState = $o(t, n, a, r);
          return
        }
      }
      H.flags |= e, i.memoizedState = $o(1 | t, n, a, r)
    }

    function rs(e, t) {
      return ts(8390656, 8, e, t)
    }

    function is(e, t) {
      return ns(2048, 8, e, t)
    }

    function as(e, t) {
      return ns(4, 2, e, t)
    }

    function os(e, t) {
      return ns(4, 4, e, t)
    }

    function ss(e, t) {
      if (typeof t == `function`) return e = e(), t(e),
        function() {
          t(null)
        };
      if (t != null) return e = e(), t.current = e,
        function() {
          t.current = null
        }
    }

    function cs(e, t, n) {
      return n = n == null ? null : n.concat([e]), ns(4, 4, ss.bind(null, t, e), n)
    }

    function ls() {}

    function us(e, t) {
      var n = Vo();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      return r !== null && t !== null && Lo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e)
    }

    function ds(e, t) {
      var n = Vo();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      return r !== null && t !== null && Lo(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e)
    }

    function fs(e, t, n) {
      return ko & 21 ? (Lr(n, t) || (n = Gt(), H.lanes |= n, Zc |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Vs = !0), e.memoizedState = n)
    }

    function ps(e, t) {
      var n = M;
      M = n !== 0 && 4 > n ? n : 4, e(!0);
      var r = Oo.transition;
      Oo.transition = {};
      try {
        e(!1), t()
      } finally {
        M = n, Oo.transition = r
      }
    }

    function ms() {
      return Vo().memoizedState
    }

    function hs(e, t, n) {
      var r = gl(e);
      if (n = {
          lane: r,
          action: n,
          hasEagerState: !1,
          eagerState: null,
          next: null
        }, _s(e)) vs(t, n);
      else if (n = io(e, t, n, r), n !== null) {
        var i = hl();
        Z(n, e, r, i), ys(n, t, r)
      }
    }

    function gs(e, t, n) {
      var r = gl(e),
        i = {
          lane: r,
          action: n,
          hasEagerState: !1,
          eagerState: null,
          next: null
        };
      if (_s(e)) vs(t, i);
      else {
        var a = e.alternate;
        if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
          var o = t.lastRenderedState,
            s = a(o, n);
          if (i.hasEagerState = !0, i.eagerState = s, Lr(s, o)) {
            var c = t.interleaved;
            c === null ? (i.next = i, ro(t)) : (i.next = c.next, c.next = i), t.interleaved = i;
            return
          }
        } catch {}
        n = io(e, t, i, r), n !== null && (i = hl(), Z(n, e, r, i), ys(n, t, r))
      }
    }

    function _s(e) {
      var t = e.alternate;
      return e === H || t !== null && t === H
    }

    function vs(e, t) {
      No = Mo = !0;
      var n = e.pending;
      n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t
    }

    function ys(e, t, n) {
      if (n & 4194240) {
        var r = t.lanes;
        r &= e.pendingLanes, n |= r, t.lanes = n, Yt(e, n)
      }
    }
    var bs = {
        readContext: to,
        useCallback: Io,
        useContext: Io,
        useEffect: Io,
        useImperativeHandle: Io,
        useInsertionEffect: Io,
        useLayoutEffect: Io,
        useMemo: Io,
        useReducer: Io,
        useRef: Io,
        useState: Io,
        useDebugValue: Io,
        useDeferredValue: Io,
        useTransition: Io,
        useMutableSource: Io,
        useSyncExternalStore: Io,
        useId: Io,
        unstable_isNewReconciler: !1
      },
      xs = {
        readContext: to,
        useCallback: function(e, t) {
          return Bo().memoizedState = [e, t === void 0 ? null : t], e
        },
        useContext: to,
        useEffect: rs,
        useImperativeHandle: function(e, t, n) {
          return n = n == null ? null : n.concat([e]), ts(4194308, 4, ss.bind(null, t, e), n)
        },
        useLayoutEffect: function(e, t) {
          return ts(4194308, 4, e, t)
        },
        useInsertionEffect: function(e, t) {
          return ts(4, 2, e, t)
        },
        useMemo: function(e, t) {
          var n = Bo();
          return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e
        },
        useReducer: function(e, t, n) {
          var r = Bo();
          return t = n === void 0 ? t : n(t), r.memoizedState = r.baseState = t, e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t
          }, r.queue = e, e = e.dispatch = hs.bind(null, H, e), [r.memoizedState, e]
        },
        useRef: function(e) {
          var t = Bo();
          return e = {
            current: e
          }, t.memoizedState = e
        },
        useState: Qo,
        useDebugValue: ls,
        useDeferredValue: function(e) {
          return Bo().memoizedState = e
        },
        useTransition: function() {
          var e = Qo(!1),
            t = e[0];
          return e = ps.bind(null, e[1]), Bo().memoizedState = e, [t, e]
        },
        useMutableSource: function() {},
        useSyncExternalStore: function(e, t, n) {
          var i = H,
            a = Bo();
          if (z) {
            if (n === void 0) throw Error(r(407));
            n = n()
          } else {
            if (n = t(), Kc === null) throw Error(r(349));
            ko & 30 || qo(i, t, n)
          }
          a.memoizedState = n;
          var o = {
            value: n,
            getSnapshot: t
          };
          return a.queue = o, rs(Yo.bind(null, i, o, e), [e]), i.flags |= 2048, $o(9, Jo.bind(null, i, o, n, t), void 0, null), n
        },
        useId: function() {
          var e = Bo(),
            t = Kc.identifierPrefix;
          if (z) {
            var n = Ca,
              r = Sa;
            n = (r & ~(1 << 32 - Pt(r) - 1)).toString(32) + n, t = `:` + t + `R` + n, n = Po++, 0 < n && (t += `H` + n.toString(32)), t += `:`
          } else n = Fo++, t = `:` + t + `r` + n.toString(32) + `:`;
          return e.memoizedState = t
        },
        unstable_isNewReconciler: !1
      },
      Ss = {
        readContext: to,
        useCallback: us,
        useContext: to,
        useEffect: is,
        useImperativeHandle: cs,
        useInsertionEffect: as,
        useLayoutEffect: os,
        useMemo: ds,
        useReducer: Uo,
        useRef: es,
        useState: function() {
          return Uo(Ho)
        },
        useDebugValue: ls,
        useDeferredValue: function(e) {
          return fs(Vo(), Ao.memoizedState, e)
        },
        useTransition: function() {
          return [Uo(Ho)[0], Vo().memoizedState]
        },
        useMutableSource: Go,
        useSyncExternalStore: Ko,
        useId: ms,
        unstable_isNewReconciler: !1
      },
      Cs = {
        readContext: to,
        useCallback: us,
        useContext: to,
        useEffect: is,
        useImperativeHandle: cs,
        useInsertionEffect: as,
        useLayoutEffect: os,
        useMemo: ds,
        useReducer: Wo,
        useRef: es,
        useState: function() {
          return Wo(Ho)
        },
        useDebugValue: ls,
        useDeferredValue: function(e) {
          var t = Vo();
          return Ao === null ? t.memoizedState = e : fs(t, Ao.memoizedState, e)
        },
        useTransition: function() {
          return [Wo(Ho)[0], Vo().memoizedState]
        },
        useMutableSource: Go,
        useSyncExternalStore: Ko,
        useId: ms,
        unstable_isNewReconciler: !1
      };

    function ws(e, t) {
      if (e && e.defaultProps) {
        for (var n in t = A({}, t), e = e.defaultProps, e) t[n] === void 0 && (t[n] = e[n]);
        return t
      }
      return t
    }

    function Ts(e, t, n, r) {
      t = e.memoizedState, n = n(r, t), n = n == null ? t : A({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n)
    }
    var Es = {
      isMounted: function(e) {
        return (e = e._reactInternals) ? mt(e) === e : !1
      },
      enqueueSetState: function(e, t, n) {
        e = e._reactInternals;
        var r = hl(),
          i = gl(e),
          a = lo(r, i);
        a.payload = t, n != null && (a.callback = n), t = uo(e, a, i), t !== null && (Z(t, e, i, r), fo(t, e, i))
      },
      enqueueReplaceState: function(e, t, n) {
        e = e._reactInternals;
        var r = hl(),
          i = gl(e),
          a = lo(r, i);
        a.tag = 1, a.payload = t, n != null && (a.callback = n), t = uo(e, a, i), t !== null && (Z(t, e, i, r), fo(t, e, i))
      },
      enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var n = hl(),
          r = gl(e),
          i = lo(n, r);
        i.tag = 2, t != null && (i.callback = t), t = uo(e, i, r), t !== null && (Z(t, e, r, n), fo(t, e, r))
      }
    };

    function Ds(e, t, n, r, i, a, o) {
      return e = e.stateNode, typeof e.shouldComponentUpdate == `function` ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Rr(n, r) || !Rr(i, a) : !0
    }

    function Os(e, t, n) {
      var r = !1,
        i = Qi,
        a = t.contextType;
      return typeof a == `object` && a ? a = to(a) : (i = ra(t) ? ta : $i.current, r = t.contextTypes, a = (r = r != null) ? na(e, i) : Qi), t = new t(n, a), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Es, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = a), t
    }

    function ks(e, t, n, r) {
      e = t.state, typeof t.componentWillReceiveProps == `function` && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == `function` && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Es.enqueueReplaceState(t, t.state, null)
    }

    function As(e, t, n, r) {
      var i = e.stateNode;
      i.props = n, i.state = e.memoizedState, i.refs = {}, so(e);
      var a = t.contextType;
      typeof a == `object` && a ? i.context = to(a) : (a = ra(t) ? ta : $i.current, i.context = na(e, a)), i.state = e.memoizedState, a = t.getDerivedStateFromProps, typeof a == `function` && (Ts(e, t, a, n), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == `function` || typeof i.getSnapshotBeforeUpdate == `function` || typeof i.UNSAFE_componentWillMount != `function` && typeof i.componentWillMount != `function` || (t = i.state, typeof i.componentWillMount == `function` && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == `function` && i.UNSAFE_componentWillMount(), t !== i.state && Es.enqueueReplaceState(i, i.state, null), mo(e, n, i, r), i.state = e.memoizedState), typeof i.componentDidMount == `function` && (e.flags |= 4194308)
    }

    function js(e, t) {
      try {
        var n = ``,
          r = t;
        do n += fe(r), r = r.return; while (r);
        var i = n
      } catch (e) {
        i = `
Error generating stack: ` + e.message + `
` + e.stack
      }
      return {
        value: e,
        source: t,
        stack: i,
        digest: null
      }
    }

    function Ms(e, t, n) {
      return {
        value: e,
        source: null,
        stack: n ?? null,
        digest: t ?? null
      }
    }

    function Ns(e, t) {
      try {
        console.error(t.value)
      } catch (e) {
        setTimeout(function() {
          throw e
        })
      }
    }
    var Ps = typeof WeakMap == `function` ? WeakMap : Map;

    function Fs(e, t, n) {
      n = lo(-1, n), n.tag = 3, n.payload = {
        element: null
      };
      var r = t.value;
      return n.callback = function() {
        al || (al = !0, ol = r), Ns(e, t)
      }, n
    }

    function Is(e, t, n) {
      n = lo(-1, n), n.tag = 3;
      var r = e.type.getDerivedStateFromError;
      if (typeof r == `function`) {
        var i = t.value;
        n.payload = function() {
          return r(i)
        }, n.callback = function() {
          Ns(e, t)
        }
      }
      var a = e.stateNode;
      return a !== null && typeof a.componentDidCatch == `function` && (n.callback = function() {
        Ns(e, t), typeof r != `function` && (sl === null ? sl = new Set([this]) : sl.add(this));
        var n = t.stack;
        this.componentDidCatch(t.value, {
          componentStack: n === null ? `` : n
        })
      }), n
    }

    function Ls(e, t, n) {
      var r = e.pingCache;
      if (r === null) {
        r = e.pingCache = new Ps;
        var i = new Set;
        r.set(t, i)
      } else i = r.get(t), i === void 0 && (i = new Set, r.set(t, i));
      i.has(n) || (i.add(n), e = Bl.bind(null, e, t, n), t.then(e, e))
    }

    function Rs(e) {
      do {
        var t;
        if ((t = e.tag === 13) && (t = e.memoizedState, t = t === null ? !0 : t.dehydrated !== null), t) return e;
        e = e.return
      } while (e !== null);
      return null
    }

    function zs(e, t, n, r, i) {
      return e.mode & 1 ? (e.flags |= 65536, e.lanes = i, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = lo(-1, 1), t.tag = 2, uo(n, t, 1))), n.lanes |= 1), e)
    }
    var Bs = C.ReactCurrentOwner,
      Vs = !1;

    function Hs(e, t, n, r) {
      t.child = e === null ? Ka(t, null, n, r) : Ga(t, e.child, n, r)
    }

    function Us(e, t, n, r, i) {
      n = n.render;
      var a = t.ref;
      return eo(t, i), r = Ro(e, t, n, r, a, i), n = zo(), e !== null && !Vs ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, sc(e, t, i)) : (z && n && Ea(t), t.flags |= 1, Hs(e, t, r, i), t.child)
    }

    function Ws(e, t, n, r, i) {
      if (e === null) {
        var a = n.type;
        return typeof a == `function` && !Jl(a) && a.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = a, Gs(e, t, a, r, i)) : (e = Zl(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e)
      }
      if (a = e.child, (e.lanes & i) === 0) {
        var o = a.memoizedProps;
        if (n = n.compare, n = n === null ? Rr : n, n(o, r) && e.ref === t.ref) return sc(e, t, i)
      }
      return t.flags |= 1, e = Xl(a, r), e.ref = t.ref, e.return = t, t.child = e
    }

    function Gs(e, t, n, r, i) {
      if (e !== null) {
        var a = e.memoizedProps;
        if (Rr(a, r) && e.ref === t.ref)
          if (Vs = !1, t.pendingProps = r = a, (e.lanes & i) !== 0) e.flags & 131072 && (Vs = !0);
          else return t.lanes = e.lanes, sc(e, t, i)
      }
      return Js(e, t, n, r, i)
    }

    function Ks(e, t, n) {
      var r = t.pendingProps,
        i = r.children,
        a = e === null ? null : e.memoizedState;
      if (r.mode === `hidden`)
        if (!(t.mode & 1)) t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null
        }, R(Jc, qc), qc |= n;
        else {
          if (!(n & 1073741824)) return e = a === null ? n : a.baseLanes | n, t.lanes = t.childLanes = 1073741824, t.memoizedState = {
            baseLanes: e,
            cachePool: null,
            transitions: null
          }, t.updateQueue = null, R(Jc, qc), qc |= e, null;
          t.memoizedState = {
            baseLanes: 0,
            cachePool: null,
            transitions: null
          }, r = a === null ? n : a.baseLanes, R(Jc, qc), qc |= r
        }
      else a === null ? r = n : (r = a.baseLanes | n, t.memoizedState = null), R(Jc, qc), qc |= r;
      return Hs(e, t, i, n), t.child
    }

    function qs(e, t) {
      var n = t.ref;
      (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152)
    }

    function Js(e, t, n, r, i) {
      var a = ra(n) ? ta : $i.current;
      return a = na(t, a), eo(t, i), n = Ro(e, t, n, r, a, i), r = zo(), e !== null && !Vs ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, sc(e, t, i)) : (z && r && Ea(t), t.flags |= 1, Hs(e, t, n, i), t.child)
    }

    function U(e, t, n, r, i) {
      if (ra(n)) {
        var a = !0;
        sa(t)
      } else a = !1;
      if (eo(t, i), t.stateNode === null) oc(e, t), Os(t, n, r), As(t, n, r, i), r = !0;
      else if (e === null) {
        var o = t.stateNode,
          s = t.memoizedProps;
        o.props = s;
        var c = o.context,
          l = n.contextType;
        typeof l == `object` && l ? l = to(l) : (l = ra(n) ? ta : $i.current, l = na(t, l));
        var u = n.getDerivedStateFromProps,
          d = typeof u == `function` || typeof o.getSnapshotBeforeUpdate == `function`;
        d || typeof o.UNSAFE_componentWillReceiveProps != `function` && typeof o.componentWillReceiveProps != `function` || (s !== r || c !== l) && ks(t, o, r, l), oo = !1;
        var f = t.memoizedState;
        o.state = f, mo(t, r, o, i), c = t.memoizedState, s !== r || f !== c || ea.current || oo ? (typeof u == `function` && (Ts(t, n, u, r), c = t.memoizedState), (s = oo || Ds(t, n, s, r, f, c, l)) ? (d || typeof o.UNSAFE_componentWillMount != `function` && typeof o.componentWillMount != `function` || (typeof o.componentWillMount == `function` && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == `function` && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == `function` && (t.flags |= 4194308)) : (typeof o.componentDidMount == `function` && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = c), o.props = r, o.state = c, o.context = l, r = s) : (typeof o.componentDidMount == `function` && (t.flags |= 4194308), r = !1)
      } else {
        o = t.stateNode, co(e, t), s = t.memoizedProps, l = t.type === t.elementType ? s : ws(t.type, s), o.props = l, d = t.pendingProps, f = o.context, c = n.contextType, typeof c == `object` && c ? c = to(c) : (c = ra(n) ? ta : $i.current, c = na(t, c));
        var p = n.getDerivedStateFromProps;
        (u = typeof p == `function` || typeof o.getSnapshotBeforeUpdate == `function`) || typeof o.UNSAFE_componentWillReceiveProps != `function` && typeof o.componentWillReceiveProps != `function` || (s !== d || f !== c) && ks(t, o, r, c), oo = !1, f = t.memoizedState, o.state = f, mo(t, r, o, i);
        var m = t.memoizedState;
        s !== d || f !== m || ea.current || oo ? (typeof p == `function` && (Ts(t, n, p, r), m = t.memoizedState), (l = oo || Ds(t, n, l, r, f, m, c) || !1) ? (u || typeof o.UNSAFE_componentWillUpdate != `function` && typeof o.componentWillUpdate != `function` || (typeof o.componentWillUpdate == `function` && o.componentWillUpdate(r, m, c), typeof o.UNSAFE_componentWillUpdate == `function` && o.UNSAFE_componentWillUpdate(r, m, c)), typeof o.componentDidUpdate == `function` && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == `function` && (t.flags |= 1024)) : (typeof o.componentDidUpdate != `function` || s === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != `function` || s === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = m), o.props = r, o.state = m, o.context = c, r = l) : (typeof o.componentDidUpdate != `function` || s === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != `function` || s === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1)
      }
      return Ys(e, t, n, r, a, i)
    }

    function Ys(e, t, n, r, i, a) {
      qs(e, t);
      var o = (t.flags & 128) != 0;
      if (!r && !o) return i && ca(t, n, !1), sc(e, t, a);
      r = t.stateNode, Bs.current = t;
      var s = o && typeof n.getDerivedStateFromError != `function` ? null : r.render();
      return t.flags |= 1, e !== null && o ? (t.child = Ga(t, e.child, null, a), t.child = Ga(t, null, s, a)) : Hs(e, t, s, a), t.memoizedState = r.state, i && ca(t, n, !0), t.child
    }

    function Xs(e) {
      var t = e.stateNode;
      t.pendingContext ? aa(e, t.pendingContext, t.pendingContext !== t.context) : t.context && aa(e, t.context, !1), xo(e, t.containerInfo)
    }

    function Zs(e, t, n, r, i) {
      return Ra(), za(i), t.flags |= 256, Hs(e, t, n, r), t.child
    }
    var Qs = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0
    };

    function $s(e) {
      return {
        baseLanes: e,
        cachePool: null,
        transitions: null
      }
    }

    function ec(e, t, n) {
      var r = t.pendingProps,
        i = Co.current,
        a = !1,
        o = (t.flags & 128) != 0,
        s;
      if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : (i & 2) != 0), s ? (a = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1), R(Co, i & 1), e === null) return Pa(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === `$!` ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (o = r.children, e = r.fallback, a ? (r = t.mode, a = t.child, o = {
        mode: `hidden`,
        children: o
      }, !(r & 1) && a !== null ? (a.childLanes = 0, a.pendingProps = o) : a = $l(o, r, 0, null), e = Ql(e, r, n, null), a.return = t, e.return = t, a.sibling = e, t.child = a, t.child.memoizedState = $s(n), t.memoizedState = Qs, e) : tc(t, o));
      if (i = e.memoizedState, i !== null && (s = i.dehydrated, s !== null)) return nc(e, t, o, r, s, i, n);
      if (a) {
        a = r.fallback, o = t.mode, i = e.child, s = i.sibling;
        var c = {
          mode: `hidden`,
          children: r.children
        };
        return !(o & 1) && t.child !== i ? (r = t.child, r.childLanes = 0, r.pendingProps = c, t.deletions = null) : (r = Xl(i, c), r.subtreeFlags = i.subtreeFlags & 14680064), s === null ? (a = Ql(a, o, n, null), a.flags |= 2) : a = Xl(s, a), a.return = t, r.return = t, r.sibling = a, t.child = r, r = a, a = t.child, o = e.child.memoizedState, o = o === null ? $s(n) : {
          baseLanes: o.baseLanes | n,
          cachePool: null,
          transitions: o.transitions
        }, a.memoizedState = o, a.childLanes = e.childLanes & ~n, t.memoizedState = Qs, r
      }
      return a = e.child, e = a.sibling, r = Xl(a, {
        mode: `visible`,
        children: r.children
      }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r
    }

    function tc(e, t) {
      return t = $l({
        mode: `visible`,
        children: t
      }, e.mode, 0, null), t.return = e, e.child = t
    }

    function W(e, t, n, r) {
      return r !== null && za(r), Ga(t, e.child, null, n), e = tc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e
    }

    function nc(e, t, n, i, a, o, s) {
      if (n) return t.flags & 256 ? (t.flags &= -257, i = Ms(Error(r(422))), W(e, t, s, i)) : t.memoizedState === null ? (o = i.fallback, a = t.mode, i = $l({
        mode: `visible`,
        children: i.children
      }, a, 0, null), o = Ql(o, a, s, null), o.flags |= 2, i.return = t, o.return = t, i.sibling = o, t.child = i, t.mode & 1 && Ga(t, e.child, null, s), t.child.memoizedState = $s(s), t.memoizedState = Qs, o) : (t.child = e.child, t.flags |= 128, null);
      if (!(t.mode & 1)) return W(e, t, s, null);
      if (a.data === `$!`) {
        if (i = a.nextSibling && a.nextSibling.dataset, i) var c = i.dgst;
        return i = c, o = Error(r(419)), i = Ms(o, i, void 0), W(e, t, s, i)
      }
      if (c = (s & e.childLanes) !== 0, Vs || c) {
        if (i = Kc, i !== null) {
          switch (s & -s) {
            case 4:
              a = 2;
              break;
            case 16:
              a = 8;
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
              a = 32;
              break;
            case 536870912:
              a = 268435456;
              break;
            default:
              a = 0
          }
          a = (a & (i.suspendedLanes | s)) === 0 ? a : 0, a !== 0 && a !== o.retryLane && (o.retryLane = a, ao(e, a), Z(i, e, a, -1))
        }
        return kl(), i = Ms(Error(r(421))), W(e, t, s, i)
      }
      return a.data === `$?` ? (t.flags |= 128, t.child = e.child, t = Hl.bind(null, e), a._reactRetry = t, null) : (e = o.treeContext, ka = Ii(a.nextSibling), Oa = t, z = !0, Aa = null, e !== null && (ya[ba++] = Sa, ya[ba++] = Ca, ya[ba++] = xa, Sa = e.id, Ca = e.overflow, xa = t), t = tc(t, i.children), t.flags |= 4096, t)
    }

    function rc(e, t, n) {
      e.lanes |= t;
      var r = e.alternate;
      r !== null && (r.lanes |= t), $a(e.return, t, n)
    }

    function ic(e, t, n, r, i) {
      var a = e.memoizedState;
      a === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: i
      } : (a.isBackwards = t, a.rendering = null, a.renderingStartTime = 0, a.last = r, a.tail = n, a.tailMode = i)
    }

    function ac(e, t, n) {
      var r = t.pendingProps,
        i = r.revealOrder,
        a = r.tail;
      if (Hs(e, t, r.children, n), r = Co.current, r & 2) r = r & 1 | 2, t.flags |= 128;
      else {
        if (e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
          if (e.tag === 13) e.memoizedState !== null && rc(e, n, t);
          else if (e.tag === 19) rc(e, n, t);
          else if (e.child !== null) {
            e.child.return = e, e = e.child;
            continue
          }
          if (e === t) break a;
          for (; e.sibling === null;) {
            if (e.return === null || e.return === t) break a;
            e = e.return
          }
          e.sibling.return = e.return, e = e.sibling
        }
        r &= 1
      }
      if (R(Co, r), !(t.mode & 1)) t.memoizedState = null;
      else switch (i) {
        case `forwards`:
          for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && wo(e) === null && (i = n), n = n.sibling;
          n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), ic(t, !1, i, n, a);
          break;
        case `backwards`:
          for (n = null, i = t.child, t.child = null; i !== null;) {
            if (e = i.alternate, e !== null && wo(e) === null) {
              t.child = i;
              break
            }
            e = i.sibling, i.sibling = n, n = i, i = e
          }
          ic(t, !0, n, null, a);
          break;
        case `together`:
          ic(t, !1, null, null, void 0);
          break;
        default:
          t.memoizedState = null
      }
      return t.child
    }

    function oc(e, t) {
      !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2)
    }

    function sc(e, t, n) {
      if (e !== null && (t.dependencies = e.dependencies), Zc |= t.lanes, (n & t.childLanes) === 0) return null;
      if (e !== null && t.child !== e.child) throw Error(r(153));
      if (t.child !== null) {
        for (e = t.child, n = Xl(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Xl(e, e.pendingProps), n.return = t;
        n.sibling = null
      }
      return t.child
    }

    function cc(e, t, n) {
      switch (t.tag) {
        case 3:
          Xs(t), Ra();
          break;
        case 5:
          So(t);
          break;
        case 1:
          ra(t.type) && sa(t);
          break;
        case 4:
          xo(t, t.stateNode.containerInfo);
          break;
        case 10:
          var r = t.type._context,
            i = t.memoizedProps.value;
          R(qa, r._currentValue), r._currentValue = i;
          break;
        case 13:
          if (r = t.memoizedState, r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (R(Co, Co.current & 1), e = sc(e, t, n), e === null ? null : e.sibling) : ec(e, t, n) : (R(Co, Co.current & 1), t.flags |= 128, null);
          R(Co, Co.current & 1);
          break;
        case 19:
          if (r = (n & t.childLanes) !== 0, e.flags & 128) {
            if (r) return ac(e, t, n);
            t.flags |= 128
          }
          if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), R(Co, Co.current), r) break;
          return null;
        case 22:
        case 23:
          return t.lanes = 0, Ks(e, t, n)
      }
      return sc(e, t, n)
    }
    var lc = function(e, t) {
        for (var n = t.child; n !== null;) {
          if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
          else if (n.tag !== 4 && n.child !== null) {
            n.child.return = n, n = n.child;
            continue
          }
          if (n === t) break;
          for (; n.sibling === null;) {
            if (n.return === null || n.return === t) return;
            n = n.return
          }
          n.sibling.return = n.return, n = n.sibling
        }
      },
      uc = function(e, t, n, r) {
        var i = e.memoizedProps;
        if (i !== r) {
          e = t.stateNode, bo(_o.current);
          var o = null;
          switch (n) {
            case `input`:
              i = xe(e, i), r = xe(e, r), o = [];
              break;
            case `select`:
              i = A({}, i, {
                value: void 0
              }), r = A({}, r, {
                value: void 0
              }), o = [];
              break;
            case `textarea`:
              i = ke(e, i), r = ke(e, r), o = [];
              break;
            default:
              typeof i.onClick != `function` && typeof r.onClick == `function` && (e.onclick = I)
          }
          Ue(n, r);
          var s;
          for (u in n = null, i)
            if (!r.hasOwnProperty(u) && i.hasOwnProperty(u) && i[u] != null)
              if (u === `style`) {
                var c = i[u];
                for (s in c) c.hasOwnProperty(s) && (n ||= {}, n[s] = ``)
              } else u !== `dangerouslySetInnerHTML` && u !== `children` && u !== `suppressContentEditableWarning` && u !== `suppressHydrationWarning` && u !== `autoFocus` && (a.hasOwnProperty(u) ? o ||= [] : (o ||= []).push(u, null));
          for (u in r) {
            var l = r[u];
            if (c = i?.[u], r.hasOwnProperty(u) && l !== c && (l != null || c != null))
              if (u === `style`)
                if (c) {
                  for (s in c) !c.hasOwnProperty(s) || l && l.hasOwnProperty(s) || (n ||= {}, n[s] = ``);
                  for (s in l) l.hasOwnProperty(s) && c[s] !== l[s] && (n ||= {}, n[s] = l[s])
                } else n || (o ||= [], o.push(u, n)), n = l;
            else u === `dangerouslySetInnerHTML` ? (l = l ? l.__html : void 0, c = c ? c.__html : void 0, l != null && c !== l && (o ||= []).push(u, l)) : u === `children` ? typeof l != `string` && typeof l != `number` || (o ||= []).push(u, `` + l) : u !== `suppressContentEditableWarning` && u !== `suppressHydrationWarning` && (a.hasOwnProperty(u) ? (l != null && u === `onScroll` && P(`scroll`, e), o || c === l || (o = [])) : (o ||= []).push(u, l))
          }
          n && (o ||= []).push(`style`, n);
          var u = o;
          (t.updateQueue = u) && (t.flags |= 4)
        }
      },
      dc = function(e, t, n, r) {
        n !== r && (t.flags |= 4)
      };

    function fc(e, t) {
      if (!z) switch (e.tailMode) {
        case `hidden`:
          t = e.tail;
          for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
          n === null ? e.tail = null : n.sibling = null;
          break;
        case `collapsed`:
          n = e.tail;
          for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
          r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
      }
    }

    function pc(e) {
      var t = e.alternate !== null && e.alternate.child === e.child,
        n = 0,
        r = 0;
      if (t)
        for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 14680064, r |= i.flags & 14680064, i.return = e, i = i.sibling;
      else
        for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
      return e.subtreeFlags |= r, e.childLanes = n, t
    }

    function mc(e, t, n) {
      var i = t.pendingProps;
      switch (Da(t), t.tag) {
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
          return pc(t), null;
        case 1:
          return ra(t.type) && ia(), pc(t), null;
        case 3:
          return i = t.stateNode, B(), L(ea), L($i), Eo(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (e === null || e.child === null) && (Ia(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Aa !== null && (yl(Aa), Aa = null))), pc(t), null;
        case 5:
          V(t);
          var o = bo(yo.current);
          if (n = t.type, e !== null && t.stateNode != null) uc(e, t, n, i, o), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
          else {
            if (!i) {
              if (t.stateNode === null) throw Error(r(166));
              return pc(t), null
            }
            if (e = bo(_o.current), Ia(t)) {
              i = t.stateNode, n = t.type;
              var s = t.memoizedProps;
              switch (i[zi] = t, i[Bi] = s, e = (t.mode & 1) != 0, n) {
                case `dialog`:
                  P(`cancel`, i), P(`close`, i);
                  break;
                case `iframe`:
                case `object`:
                case `embed`:
                  P(`load`, i);
                  break;
                case `video`:
                case `audio`:
                  for (o = 0; o < di.length; o++) P(di[o], i);
                  break;
                case `source`:
                  P(`error`, i);
                  break;
                case `img`:
                case `image`:
                case `link`:
                  P(`error`, i), P(`load`, i);
                  break;
                case `details`:
                  P(`toggle`, i);
                  break;
                case `input`:
                  Se(i, s), P(`invalid`, i);
                  break;
                case `select`:
                  i._wrapperState = {
                    wasMultiple: !!s.multiple
                  }, P(`invalid`, i);
                  break;
                case `textarea`:
                  Ae(i, s), P(`invalid`, i)
              }
              for (var c in Ue(n, s), o = null, s)
                if (s.hasOwnProperty(c)) {
                  var l = s[c];
                  c === `children` ? typeof l == `string` ? i.textContent !== l && (!0 !== s.suppressHydrationWarning && Ei(i.textContent, l, e), o = [`children`, l]) : typeof l == `number` && i.textContent !== `` + l && (!0 !== s.suppressHydrationWarning && Ei(i.textContent, l, e), o = [`children`, `` + l]) : a.hasOwnProperty(c) && l != null && c === `onScroll` && P(`scroll`, i)
                } switch (n) {
                case `input`:
                  ve(i), Te(i, s, !0);
                  break;
                case `textarea`:
                  ve(i), Me(i);
                  break;
                case `select`:
                case `option`:
                  break;
                default:
                  typeof s.onClick == `function` && (i.onclick = I)
              }
              i = o, t.updateQueue = i, i !== null && (t.flags |= 4)
            } else {
              c = o.nodeType === 9 ? o : o.ownerDocument, e === `http://www.w3.org/1999/xhtml` && (e = Ne(n)), e === `http://www.w3.org/1999/xhtml` ? n === `script` ? (e = c.createElement(`div`), e.innerHTML = `<script><\/script>`, e = e.removeChild(e.firstChild)) : typeof i.is == `string` ? e = c.createElement(n, {
                is: i.is
              }) : (e = c.createElement(n), n === `select` && (c = e, i.multiple ? c.multiple = !0 : i.size && (c.size = i.size))) : e = c.createElementNS(e, n), e[zi] = t, e[Bi] = i, lc(e, t, !1, !1), t.stateNode = e;
              a: {
                switch (c = We(n, i), n) {
                  case `dialog`:
                    P(`cancel`, e), P(`close`, e), o = i;
                    break;
                  case `iframe`:
                  case `object`:
                  case `embed`:
                    P(`load`, e), o = i;
                    break;
                  case `video`:
                  case `audio`:
                    for (o = 0; o < di.length; o++) P(di[o], e);
                    o = i;
                    break;
                  case `source`:
                    P(`error`, e), o = i;
                    break;
                  case `img`:
                  case `image`:
                  case `link`:
                    P(`error`, e), P(`load`, e), o = i;
                    break;
                  case `details`:
                    P(`toggle`, e), o = i;
                    break;
                  case `input`:
                    Se(e, i), o = xe(e, i), P(`invalid`, e);
                    break;
                  case `option`:
                    o = i;
                    break;
                  case `select`:
                    e._wrapperState = {
                      wasMultiple: !!i.multiple
                    }, o = A({}, i, {
                      value: void 0
                    }), P(`invalid`, e);
                    break;
                  case `textarea`:
                    Ae(e, i), o = ke(e, i), P(`invalid`, e);
                    break;
                  default:
                    o = i
                }
                for (s in Ue(n, o), l = o, l)
                  if (l.hasOwnProperty(s)) {
                    var u = l[s];
                    s === `style` ? Ve(e, u) : s === `dangerouslySetInnerHTML` ? (u = u ? u.__html : void 0, u != null && Ie(e, u)) : s === `children` ? typeof u == `string` ? (n !== `textarea` || u !== ``) && Le(e, u) : typeof u == `number` && Le(e, `` + u) : s !== `suppressContentEditableWarning` && s !== `suppressHydrationWarning` && s !== `autoFocus` && (a.hasOwnProperty(s) ? u != null && s === `onScroll` && P(`scroll`, e) : u != null && S(e, s, u, c))
                  } switch (n) {
                  case `input`:
                    ve(e), Te(e, i, !1);
                    break;
                  case `textarea`:
                    ve(e), Me(e);
                    break;
                  case `option`:
                    i.value != null && e.setAttribute(`value`, `` + he(i.value));
                    break;
                  case `select`:
                    e.multiple = !!i.multiple, s = i.value, s == null ? i.defaultValue != null && Oe(e, !!i.multiple, i.defaultValue, !0) : Oe(e, !!i.multiple, s, !1);
                    break;
                  default:
                    typeof o.onClick == `function` && (e.onclick = I)
                }
                switch (n) {
                  case `button`:
                  case `input`:
                  case `select`:
                  case `textarea`:
                    i = !!i.autoFocus;
                    break a;
                  case `img`:
                    i = !0;
                    break a;
                  default:
                    i = !1
                }
              }
              i && (t.flags |= 4)
            }
            t.ref !== null && (t.flags |= 512, t.flags |= 2097152)
          }
          return pc(t), null;
        case 6:
          if (e && t.stateNode != null) dc(e, t, e.memoizedProps, i);
          else {
            if (typeof i != `string` && t.stateNode === null) throw Error(r(166));
            if (n = bo(yo.current), bo(_o.current), Ia(t)) {
              if (i = t.stateNode, n = t.memoizedProps, i[zi] = t, (s = i.nodeValue !== n) && (e = Oa, e !== null)) switch (e.tag) {
                case 3:
                  Ei(i.nodeValue, n, (e.mode & 1) != 0);
                  break;
                case 5:
                  !0 !== e.memoizedProps.suppressHydrationWarning && Ei(i.nodeValue, n, (e.mode & 1) != 0)
              }
              s && (t.flags |= 4)
            } else i = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(i), i[zi] = t, t.stateNode = i
          }
          return pc(t), null;
        case 13:
          if (L(Co), i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (z && ka !== null && t.mode & 1 && !(t.flags & 128)) La(), Ra(), t.flags |= 98560, s = !1;
            else if (s = Ia(t), i !== null && i.dehydrated !== null) {
              if (e === null) {
                if (!s) throw Error(r(318));
                if (s = t.memoizedState, s = s === null ? null : s.dehydrated, !s) throw Error(r(317));
                s[zi] = t
              } else Ra(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
              pc(t), s = !1
            } else Aa !== null && (yl(Aa), Aa = null), s = !0;
            if (!s) return t.flags & 65536 ? t : null
          }
          return t.flags & 128 ? (t.lanes = n, t) : (i = i !== null, i !== (e !== null && e.memoizedState !== null) && i && (t.child.flags |= 8192, t.mode & 1 && (e === null || Co.current & 1 ? Yc === 0 && (Yc = 3) : kl())), t.updateQueue !== null && (t.flags |= 4), pc(t), null);
        case 4:
          return B(), e === null && _i(t.stateNode.containerInfo), pc(t), null;
        case 10:
          return Qa(t.type._context), pc(t), null;
        case 17:
          return ra(t.type) && ia(), pc(t), null;
        case 19:
          if (L(Co), s = t.memoizedState, s === null) return pc(t), null;
          if (i = (t.flags & 128) != 0, c = s.rendering, c === null)
            if (i) fc(s, !1);
            else {
              if (Yc !== 0 || e !== null && e.flags & 128)
                for (e = t.child; e !== null;) {
                  if (c = wo(e), c !== null) {
                    for (t.flags |= 128, fc(s, !1), i = c.updateQueue, i !== null && (t.updateQueue = i, t.flags |= 4), t.subtreeFlags = 0, i = n, n = t.child; n !== null;) s = n, e = i, s.flags &= 14680066, c = s.alternate, c === null ? (s.childLanes = 0, s.lanes = e, s.child = null, s.subtreeFlags = 0, s.memoizedProps = null, s.memoizedState = null, s.updateQueue = null, s.dependencies = null, s.stateNode = null) : (s.childLanes = c.childLanes, s.lanes = c.lanes, s.child = c.child, s.subtreeFlags = 0, s.deletions = null, s.memoizedProps = c.memoizedProps, s.memoizedState = c.memoizedState, s.updateQueue = c.updateQueue, s.type = c.type, e = c.dependencies, s.dependencies = e === null ? null : {
                      lanes: e.lanes,
                      firstContext: e.firstContext
                    }), n = n.sibling;
                    return R(Co, Co.current & 1 | 2), t.child
                  }
                  e = e.sibling
                }
              s.tail !== null && wt() > rl && (t.flags |= 128, i = !0, fc(s, !1), t.lanes = 4194304)
            }
          else {
            if (!i)
              if (e = wo(c), e !== null) {
                if (t.flags |= 128, i = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), fc(s, !0), s.tail === null && s.tailMode === `hidden` && !c.alternate && !z) return pc(t), null
              } else 2 * wt() - s.renderingStartTime > rl && n !== 1073741824 && (t.flags |= 128, i = !0, fc(s, !1), t.lanes = 4194304);
            s.isBackwards ? (c.sibling = t.child, t.child = c) : (n = s.last, n === null ? t.child = c : n.sibling = c, s.last = c)
          }
          return s.tail === null ? (pc(t), null) : (t = s.tail, s.rendering = t, s.tail = t.sibling, s.renderingStartTime = wt(), t.sibling = null, n = Co.current, R(Co, i ? n & 1 | 2 : n & 1), t);
        case 22:
        case 23:
          return Tl(), i = t.memoizedState !== null, e !== null && e.memoizedState !== null !== i && (t.flags |= 8192), i && t.mode & 1 ? qc & 1073741824 && (pc(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : pc(t), null;
        case 24:
          return null;
        case 25:
          return null
      }
      throw Error(r(156, t.tag))
    }

    function hc(e, t) {
      switch (Da(t), t.tag) {
        case 1:
          return ra(t.type) && ia(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 3:
          return B(), L(ea), L($i), Eo(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
        case 5:
          return V(t), null;
        case 13:
          if (L(Co), e = t.memoizedState, e !== null && e.dehydrated !== null) {
            if (t.alternate === null) throw Error(r(340));
            Ra()
          }
          return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 19:
          return L(Co), null;
        case 4:
          return B(), null;
        case 10:
          return Qa(t.type._context), null;
        case 22:
        case 23:
          return Tl(), null;
        case 24:
          return null;
        default:
          return null
      }
    }
    var gc = !1,
      G = !1,
      _c = typeof WeakSet == `function` ? WeakSet : Set,
      K = null;

    function vc(e, t) {
      var n = e.ref;
      if (n !== null)
        if (typeof n == `function`) try {
          n(null)
        } catch (n) {
          zl(e, t, n)
        } else n.current = null
    }

    function yc(e, t, n) {
      try {
        n()
      } catch (n) {
        zl(e, t, n)
      }
    }
    var bc = !1;

    function xc(e, t) {
      if (Di = Sn, e = Hr(), Ur(e)) {
        if (`selectionStart` in e) var n = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
        else a: {
          n = (n = e.ownerDocument) && n.defaultView || window;
          var i = n.getSelection && n.getSelection();
          if (i && i.rangeCount !== 0) {
            n = i.anchorNode;
            var a = i.anchorOffset,
              o = i.focusNode;
            i = i.focusOffset;
            try {
              n.nodeType, o.nodeType
            } catch {
              n = null;
              break a
            }
            var s = 0,
              c = -1,
              l = -1,
              u = 0,
              d = 0,
              f = e,
              p = null;
            b: for (;;) {
              for (var m; f !== n || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
              for (;;) {
                if (f === e) break b;
                if (p === n && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
                f = p, p = f.parentNode
              }
              f = m
            }
            n = c === -1 || l === -1 ? null : {
              start: c,
              end: l
            }
          } else n = null
        }
        n ||= {
          start: 0,
          end: 0
        }
      } else n = null;
      for (Oi = {
          focusedElem: e,
          selectionRange: n
        }, Sn = !1, K = t; K !== null;)
        if (t = K, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, K = e;
        else
          for (; K !== null;) {
            t = K;
            try {
              var h = t.alternate;
              if (t.flags & 1024) switch (t.tag) {
                case 0:
                case 11:
                case 15:
                  break;
                case 1:
                  if (h !== null) {
                    var g = h.memoizedProps,
                      _ = h.memoizedState,
                      v = t.stateNode;
                    v.__reactInternalSnapshotBeforeUpdate = v.getSnapshotBeforeUpdate(t.elementType === t.type ? g : ws(t.type, g), _)
                  }
                  break;
                case 3:
                  var y = t.stateNode.containerInfo;
                  y.nodeType === 1 ? y.textContent = `` : y.nodeType === 9 && y.documentElement && y.removeChild(y.documentElement);
                  break;
                case 5:
                case 6:
                case 4:
                case 17:
                  break;
                default:
                  throw Error(r(163))
              }
            } catch (e) {
              zl(t, t.return, e)
            }
            if (e = t.sibling, e !== null) {
              e.return = t.return, K = e;
              break
            }
            K = t.return
          }
      return h = bc, bc = !1, h
    }

    function Sc(e, t, n) {
      var r = t.updateQueue;
      if (r = r === null ? null : r.lastEffect, r !== null) {
        var i = r = r.next;
        do {
          if ((i.tag & e) === e) {
            var a = i.destroy;
            i.destroy = void 0, a !== void 0 && yc(t, n, a)
          }
          i = i.next
        } while (i !== r)
      }
    }

    function Cc(e, t) {
      if (t = t.updateQueue, t = t === null ? null : t.lastEffect, t !== null) {
        var n = t = t.next;
        do {
          if ((n.tag & e) === e) {
            var r = n.create;
            n.destroy = r()
          }
          n = n.next
        } while (n !== t)
      }
    }

    function wc(e) {
      var t = e.ref;
      if (t !== null) {
        var n = e.stateNode;
        switch (e.tag) {
          case 5:
            e = n;
            break;
          default:
            e = n
        }
        typeof t == `function` ? t(e) : t.current = e
      }
    }

    function q(e) {
      var t = e.alternate;
      t !== null && (e.alternate = null, q(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[zi], delete t[Bi], delete t[Hi], delete t[Ui], delete t[Wi])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null
    }

    function Tc(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 4
    }

    function Ec(e) {
      a: for (;;) {
        for (; e.sibling === null;) {
          if (e.return === null || Tc(e.return)) return null;
          e = e.return
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
          if (e.flags & 2 || e.child === null || e.tag === 4) continue a;
          e.child.return = e, e = e.child
        }
        if (!(e.flags & 2)) return e.stateNode
      }
    }

    function Dc(e, t, n) {
      var r = e.tag;
      if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = I));
      else if (r !== 4 && (e = e.child, e !== null))
        for (Dc(e, t, n), e = e.sibling; e !== null;) Dc(e, t, n), e = e.sibling
    }

    function Oc(e, t, n) {
      var r = e.tag;
      if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
      else if (r !== 4 && (e = e.child, e !== null))
        for (Oc(e, t, n), e = e.sibling; e !== null;) Oc(e, t, n), e = e.sibling
    }
    var kc = null,
      Ac = !1;

    function jc(e, t, n) {
      for (n = n.child; n !== null;) Mc(e, t, n), n = n.sibling
    }

    function Mc(e, t, n) {
      if (Mt && typeof Mt.onCommitFiberUnmount == `function`) try {
        Mt.onCommitFiberUnmount(jt, n)
      } catch {}
      switch (n.tag) {
        case 5:
          G || vc(n, t);
        case 6:
          var r = kc,
            i = Ac;
          kc = null, jc(e, t, n), kc = r, Ac = i, kc !== null && (Ac ? (e = kc, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : kc.removeChild(n.stateNode));
          break;
        case 18:
          kc !== null && (Ac ? (e = kc, n = n.stateNode, e.nodeType === 8 ? Fi(e.parentNode, n) : e.nodeType === 1 && Fi(e, n), bn(e)) : Fi(kc, n.stateNode));
          break;
        case 4:
          r = kc, i = Ac, kc = n.stateNode.containerInfo, Ac = !0, jc(e, t, n), kc = r, Ac = i;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          if (!G && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
            i = r = r.next;
            do {
              var a = i,
                o = a.destroy;
              a = a.tag, o !== void 0 && (a & 2 || a & 4) && yc(n, t, o), i = i.next
            } while (i !== r)
          }
          jc(e, t, n);
          break;
        case 1:
          if (!G && (vc(n, t), r = n.stateNode, typeof r.componentWillUnmount == `function`)) try {
            r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount()
          } catch (e) {
            zl(n, t, e)
          }
          jc(e, t, n);
          break;
        case 21:
          jc(e, t, n);
          break;
        case 22:
          n.mode & 1 ? (G = (r = G) || n.memoizedState !== null, jc(e, t, n), G = r) : jc(e, t, n);
          break;
        default:
          jc(e, t, n)
      }
    }

    function Nc(e) {
      var t = e.updateQueue;
      if (t !== null) {
        e.updateQueue = null;
        var n = e.stateNode;
        n === null && (n = e.stateNode = new _c), t.forEach(function(t) {
          var r = Ul.bind(null, e, t);
          n.has(t) || (n.add(t), t.then(r, r))
        })
      }
    }

    function Pc(e, t) {
      var n = t.deletions;
      if (n !== null)
        for (var i = 0; i < n.length; i++) {
          var a = n[i];
          try {
            var o = e,
              s = t,
              c = s;
            a: for (; c !== null;) {
              switch (c.tag) {
                case 5:
                  kc = c.stateNode, Ac = !1;
                  break a;
                case 3:
                  kc = c.stateNode.containerInfo, Ac = !0;
                  break a;
                case 4:
                  kc = c.stateNode.containerInfo, Ac = !0;
                  break a
              }
              c = c.return
            }
            if (kc === null) throw Error(r(160));
            Mc(o, s, a), kc = null, Ac = !1;
            var l = a.alternate;
            l !== null && (l.return = null), a.return = null
          } catch (e) {
            zl(a, t, e)
          }
        }
      if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null;) Fc(t, e), t = t.sibling
    }

    function Fc(e, t) {
      var n = e.alternate,
        i = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          if (Pc(t, e), Ic(e), i & 4) {
            try {
              Sc(3, e, e.return), Cc(3, e)
            } catch (t) {
              zl(e, e.return, t)
            }
            try {
              Sc(5, e, e.return)
            } catch (t) {
              zl(e, e.return, t)
            }
          }
          break;
        case 1:
          Pc(t, e), Ic(e), i & 512 && n !== null && vc(n, n.return);
          break;
        case 5:
          if (Pc(t, e), Ic(e), i & 512 && n !== null && vc(n, n.return), e.flags & 32) {
            var a = e.stateNode;
            try {
              Le(a, ``)
            } catch (t) {
              zl(e, e.return, t)
            }
          }
          if (i & 4 && (a = e.stateNode, a != null)) {
            var o = e.memoizedProps,
              s = n === null ? o : n.memoizedProps,
              c = e.type,
              l = e.updateQueue;
            if (e.updateQueue = null, l !== null) try {
              c === `input` && o.type === `radio` && o.name != null && Ce(a, o), We(c, s);
              var u = We(c, o);
              for (s = 0; s < l.length; s += 2) {
                var d = l[s],
                  f = l[s + 1];
                d === `style` ? Ve(a, f) : d === `dangerouslySetInnerHTML` ? Ie(a, f) : d === `children` ? Le(a, f) : S(a, d, f, u)
              }
              switch (c) {
                case `input`:
                  we(a, o);
                  break;
                case `textarea`:
                  je(a, o);
                  break;
                case `select`:
                  var p = a._wrapperState.wasMultiple;
                  a._wrapperState.wasMultiple = !!o.multiple;
                  var m = o.value;
                  m == null ? p !== !!o.multiple && (o.defaultValue == null ? Oe(a, !!o.multiple, o.multiple ? [] : ``, !1) : Oe(a, !!o.multiple, o.defaultValue, !0)) : Oe(a, !!o.multiple, m, !1)
              }
              a[Bi] = o
            } catch (t) {
              zl(e, e.return, t)
            }
          }
          break;
        case 6:
          if (Pc(t, e), Ic(e), i & 4) {
            if (e.stateNode === null) throw Error(r(162));
            a = e.stateNode, o = e.memoizedProps;
            try {
              a.nodeValue = o
            } catch (t) {
              zl(e, e.return, t)
            }
          }
          break;
        case 3:
          if (Pc(t, e), Ic(e), i & 4 && n !== null && n.memoizedState.isDehydrated) try {
            bn(t.containerInfo)
          } catch (t) {
            zl(e, e.return, t)
          }
          break;
        case 4:
          Pc(t, e), Ic(e);
          break;
        case 13:
          Pc(t, e), Ic(e), a = e.child, a.flags & 8192 && (o = a.memoizedState !== null, a.stateNode.isHidden = o, !o || a.alternate !== null && a.alternate.memoizedState !== null || (nl = wt())), i & 4 && Nc(e);
          break;
        case 22:
          if (d = n !== null && n.memoizedState !== null, e.mode & 1 ? (G = (u = G) || d, Pc(t, e), G = u) : Pc(t, e), Ic(e), i & 8192) {
            if (u = e.memoizedState !== null, (e.stateNode.isHidden = u) && !d && e.mode & 1)
              for (K = e, d = e.child; d !== null;) {
                for (f = K = d; K !== null;) {
                  switch (p = K, m = p.child, p.tag) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                      Sc(4, p, p.return);
                      break;
                    case 1:
                      vc(p, p.return);
                      var h = p.stateNode;
                      if (typeof h.componentWillUnmount == `function`) {
                        i = p, n = p.return;
                        try {
                          t = i, h.props = t.memoizedProps, h.state = t.memoizedState, h.componentWillUnmount()
                        } catch (e) {
                          zl(i, n, e)
                        }
                      }
                      break;
                    case 5:
                      vc(p, p.return);
                      break;
                    case 22:
                      if (p.memoizedState !== null) {
                        Bc(f);
                        continue
                      }
                  }
                  m === null ? Bc(f) : (m.return = p, K = m)
                }
                d = d.sibling
              }
            a: for (d = null, f = e;;) {
              if (f.tag === 5) {
                if (d === null) {
                  d = f;
                  try {
                    a = f.stateNode, u ? (o = a.style, typeof o.setProperty == `function` ? o.setProperty(`display`, `none`, `important`) : o.display = `none`) : (c = f.stateNode, l = f.memoizedProps.style, s = l != null && l.hasOwnProperty(`display`) ? l.display : null, c.style.display = Be(`display`, s))
                  } catch (t) {
                    zl(e, e.return, t)
                  }
                }
              } else if (f.tag === 6) {
                if (d === null) try {
                  f.stateNode.nodeValue = u ? `` : f.memoizedProps
                } catch (t) {
                  zl(e, e.return, t)
                }
              } else if ((f.tag !== 22 && f.tag !== 23 || f.memoizedState === null || f === e) && f.child !== null) {
                f.child.return = f, f = f.child;
                continue
              }
              if (f === e) break a;
              for (; f.sibling === null;) {
                if (f.return === null || f.return === e) break a;
                d === f && (d = null), f = f.return
              }
              d === f && (d = null), f.sibling.return = f.return, f = f.sibling
            }
          }
          break;
        case 19:
          Pc(t, e), Ic(e), i & 4 && Nc(e);
          break;
        case 21:
          break;
        default:
          Pc(t, e), Ic(e)
      }
    }

    function Ic(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          a: {
            for (var n = e.return; n !== null;) {
              if (Tc(n)) {
                var i = n;
                break a
              }
              n = n.return
            }
            throw Error(r(160))
          }
          switch (i.tag) {
            case 5:
              var a = i.stateNode;
              i.flags & 32 && (Le(a, ``), i.flags &= -33), Oc(e, Ec(e), a);
              break;
            case 3:
            case 4:
              var o = i.stateNode.containerInfo;
              Dc(e, Ec(e), o);
              break;
            default:
              throw Error(r(161))
          }
        }
        catch (t) {
          zl(e, e.return, t)
        }
        e.flags &= -3
      }
      t & 4096 && (e.flags &= -4097)
    }

    function Lc(e, t, n) {
      K = e, Rc(e, t, n)
    }

    function Rc(e, t, n) {
      for (var r = (e.mode & 1) != 0; K !== null;) {
        var i = K,
          a = i.child;
        if (i.tag === 22 && r) {
          var o = i.memoizedState !== null || gc;
          if (!o) {
            var s = i.alternate,
              c = s !== null && s.memoizedState !== null || G;
            s = gc;
            var l = G;
            if (gc = o, (G = c) && !l)
              for (K = i; K !== null;) o = K, c = o.child, o.tag === 22 && o.memoizedState !== null || c === null ? Vc(i) : (c.return = o, K = c);
            for (; a !== null;) K = a, Rc(a, t, n), a = a.sibling;
            K = i, gc = s, G = l
          }
          zc(e, t, n)
        } else i.subtreeFlags & 8772 && a !== null ? (a.return = i, K = a) : zc(e, t, n)
      }
    }

    function zc(e) {
      for (; K !== null;) {
        var t = K;
        if (t.flags & 8772) {
          var n = t.alternate;
          try {
            if (t.flags & 8772) switch (t.tag) {
              case 0:
              case 11:
              case 15:
                G || Cc(5, t);
                break;
              case 1:
                var i = t.stateNode;
                if (t.flags & 4 && !G)
                  if (n === null) i.componentDidMount();
                  else {
                    var a = t.elementType === t.type ? n.memoizedProps : ws(t.type, n.memoizedProps);
                    i.componentDidUpdate(a, n.memoizedState, i.__reactInternalSnapshotBeforeUpdate)
                  } var o = t.updateQueue;
                o !== null && ho(t, o, i);
                break;
              case 3:
                var s = t.updateQueue;
                if (s !== null) {
                  if (n = null, t.child !== null) switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode
                  }
                  ho(t, s, n)
                }
                break;
              case 5:
                var c = t.stateNode;
                if (n === null && t.flags & 4) {
                  n = c;
                  var l = t.memoizedProps;
                  switch (t.type) {
                    case `button`:
                    case `input`:
                    case `select`:
                    case `textarea`:
                      l.autoFocus && n.focus();
                      break;
                    case `img`:
                      l.src && (n.src = l.src)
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
                  var u = t.alternate;
                  if (u !== null) {
                    var d = u.memoizedState;
                    if (d !== null) {
                      var f = d.dehydrated;
                      f !== null && bn(f)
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
                throw Error(r(163))
            }
            G || t.flags & 512 && wc(t)
          } catch (e) {
            zl(t, t.return, e)
          }
        }
        if (t === e) {
          K = null;
          break
        }
        if (n = t.sibling, n !== null) {
          n.return = t.return, K = n;
          break
        }
        K = t.return
      }
    }

    function Bc(e) {
      for (; K !== null;) {
        var t = K;
        if (t === e) {
          K = null;
          break
        }
        var n = t.sibling;
        if (n !== null) {
          n.return = t.return, K = n;
          break
        }
        K = t.return
      }
    }

    function Vc(e) {
      for (; K !== null;) {
        var t = K;
        try {
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              var n = t.return;
              try {
                Cc(4, t)
              } catch (e) {
                zl(t, n, e)
              }
              break;
            case 1:
              var r = t.stateNode;
              if (typeof r.componentDidMount == `function`) {
                var i = t.return;
                try {
                  r.componentDidMount()
                } catch (e) {
                  zl(t, i, e)
                }
              }
              var a = t.return;
              try {
                wc(t)
              } catch (e) {
                zl(t, a, e)
              }
              break;
            case 5:
              var o = t.return;
              try {
                wc(t)
              } catch (e) {
                zl(t, o, e)
              }
          }
        } catch (e) {
          zl(t, t.return, e)
        }
        if (t === e) {
          K = null;
          break
        }
        var s = t.sibling;
        if (s !== null) {
          s.return = t.return, K = s;
          break
        }
        K = t.return
      }
    }
    var Hc = Math.ceil,
      Uc = C.ReactCurrentDispatcher,
      Wc = C.ReactCurrentOwner,
      Gc = C.ReactCurrentBatchConfig,
      J = 0,
      Kc = null,
      Y = null,
      X = 0,
      qc = 0,
      Jc = Zi(0),
      Yc = 0,
      Xc = null,
      Zc = 0,
      Qc = 0,
      $c = 0,
      el = null,
      tl = null,
      nl = 0,
      rl = 1 / 0,
      il = null,
      al = !1,
      ol = null,
      sl = null,
      cl = !1,
      ll = null,
      ul = 0,
      dl = 0,
      fl = null,
      pl = -1,
      ml = 0;

    function hl() {
      return J & 6 ? wt() : pl === -1 ? pl = wt() : pl
    }

    function gl(e) {
      return e.mode & 1 ? J & 2 && X !== 0 ? X & -X : Ba.transition === null ? (e = M, e === 0 ? (e = window.event, e = e === void 0 ? 16 : Dn(e.type), e) : e) : (ml === 0 && (ml = Gt()), ml) : 1
    }

    function Z(e, t, n, i) {
      if (50 < dl) throw dl = 0, fl = null, Error(r(185));
      qt(e, n, i), (!(J & 2) || e !== Kc) && (e === Kc && (!(J & 2) && (Qc |= n), Yc === 4 && xl(e, X)), Q(e, i), n === 1 && J === 0 && !(t.mode & 1) && (rl = wt() + 500, ua && ma()))
    }

    function Q(e, t) {
      var n = e.callbackNode;
      Ut(e, t);
      var r = Vt(e, e === Kc ? X : 0);
      if (r === 0) n !== null && xt(n), e.callbackNode = null, e.callbackPriority = 0;
      else if (t = r & -r, e.callbackPriority !== t) {
        if (n != null && xt(n), t === 1) e.tag === 0 ? pa(Sl.bind(null, e)) : fa(Sl.bind(null, e)), Ni(function() {
          !(J & 6) && ma()
        }), n = null;
        else {
          switch (Xt(r)) {
            case 1:
              n = Et;
              break;
            case 4:
              n = Dt;
              break;
            case 16:
              n = Ot;
              break;
            case 536870912:
              n = At;
              break;
            default:
              n = Ot
          }
          n = Gl(n, _l.bind(null, e))
        }
        e.callbackPriority = t, e.callbackNode = n
      }
    }

    function _l(e, t) {
      if (pl = -1, ml = 0, J & 6) throw Error(r(327));
      var n = e.callbackNode;
      if (Ll() && e.callbackNode !== n) return null;
      var i = Vt(e, e === Kc ? X : 0);
      if (i === 0) return null;
      if (i & 30 || (i & e.expiredLanes) !== 0 || t) t = Al(e, i);
      else {
        t = i;
        var a = J;
        J |= 2;
        var o = Ol();
        (Kc !== e || X !== t) && (il = null, rl = wt() + 500, El(e, t));
        do try {
          Ml();
          break
        } catch (t) {
          Dl(e, t)
        }
        while (1);
        Za(), Uc.current = o, J = a, Y === null ? (Kc = null, X = 0, t = Yc) : t = 0
      }
      if (t !== 0) {
        if (t === 2 && (a = Wt(e), a !== 0 && (i = a, t = vl(e, a))), t === 1) throw n = Xc, El(e, 0), xl(e, i), Q(e, wt()), n;
        if (t === 6) xl(e, i);
        else {
          if (a = e.current.alternate, !(i & 30) && !bl(a) && (t = Al(e, i), t === 2 && (o = Wt(e), o !== 0 && (i = o, t = vl(e, o))), t === 1)) throw n = Xc, El(e, 0), xl(e, i), Q(e, wt()), n;
          switch (e.finishedWork = a, e.finishedLanes = i, t) {
            case 0:
            case 1:
              throw Error(r(345));
            case 2:
              Fl(e, tl, il);
              break;
            case 3:
              if (xl(e, i), (i & 130023424) === i && (t = nl + 500 - wt(), 10 < t)) {
                if (Vt(e, 0) !== 0) break;
                if (a = e.suspendedLanes, (a & i) !== i) {
                  hl(), e.pingedLanes |= e.suspendedLanes & a;
                  break
                }
                e.timeoutHandle = Ai(Fl.bind(null, e, tl, il), t);
                break
              }
              Fl(e, tl, il);
              break;
            case 4:
              if (xl(e, i), (i & 4194240) === i) break;
              for (t = e.eventTimes, a = -1; 0 < i;) {
                var s = 31 - Pt(i);
                o = 1 << s, s = t[s], s > a && (a = s), i &= ~o
              }
              if (i = a, i = wt() - i, i = (120 > i ? 120 : 480 > i ? 480 : 1080 > i ? 1080 : 1920 > i ? 1920 : 3e3 > i ? 3e3 : 4320 > i ? 4320 : 1960 * Hc(i / 1960)) - i, 10 < i) {
                e.timeoutHandle = Ai(Fl.bind(null, e, tl, il), i);
                break
              }
              Fl(e, tl, il);
              break;
            case 5:
              Fl(e, tl, il);
              break;
            default:
              throw Error(r(329))
          }
        }
      }
      return Q(e, wt()), e.callbackNode === n ? _l.bind(null, e) : null
    }

    function vl(e, t) {
      var n = el;
      return e.current.memoizedState.isDehydrated && (El(e, t).flags |= 256), e = Al(e, t), e !== 2 && (t = tl, tl = n, t !== null && yl(t)), e
    }

    function yl(e) {
      tl === null ? tl = e : tl.push.apply(tl, e)
    }

    function bl(e) {
      for (var t = e;;) {
        if (t.flags & 16384) {
          var n = t.updateQueue;
          if (n !== null && (n = n.stores, n !== null))
            for (var r = 0; r < n.length; r++) {
              var i = n[r],
                a = i.getSnapshot;
              i = i.value;
              try {
                if (!Lr(a(), i)) return !1
              } catch {
                return !1
              }
            }
        }
        if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
        else {
          if (t === e) break;
          for (; t.sibling === null;) {
            if (t.return === null || t.return === e) return !0;
            t = t.return
          }
          t.sibling.return = t.return, t = t.sibling
        }
      }
      return !0
    }

    function xl(e, t) {
      for (t &= ~$c, t &= ~Qc, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t;) {
        var n = 31 - Pt(t),
          r = 1 << n;
        e[n] = -1, t &= ~r
      }
    }

    function Sl(e) {
      if (J & 6) throw Error(r(327));
      Ll();
      var t = Vt(e, 0);
      if (!(t & 1)) return Q(e, wt()), null;
      var n = Al(e, t);
      if (e.tag !== 0 && n === 2) {
        var i = Wt(e);
        i !== 0 && (t = i, n = vl(e, i))
      }
      if (n === 1) throw n = Xc, El(e, 0), xl(e, t), Q(e, wt()), n;
      if (n === 6) throw Error(r(345));
      return e.finishedWork = e.current.alternate, e.finishedLanes = t, Fl(e, tl, il), Q(e, wt()), null
    }

    function Cl(e, t) {
      var n = J;
      J |= 1;
      try {
        return e(t)
      } finally {
        J = n, J === 0 && (rl = wt() + 500, ua && ma())
      }
    }

    function wl(e) {
      ll !== null && ll.tag === 0 && !(J & 6) && Ll();
      var t = J;
      J |= 1;
      var n = Gc.transition,
        r = M;
      try {
        if (Gc.transition = null, M = 1, e) return e()
      } finally {
        M = r, Gc.transition = n, J = t, !(J & 6) && ma()
      }
    }

    function Tl() {
      qc = Jc.current, L(Jc)
    }

    function El(e, t) {
      e.finishedWork = null, e.finishedLanes = 0;
      var n = e.timeoutHandle;
      if (n !== -1 && (e.timeoutHandle = -1, ji(n)), Y !== null)
        for (n = Y.return; n !== null;) {
          var r = n;
          switch (Da(r), r.tag) {
            case 1:
              r = r.type.childContextTypes, r != null && ia();
              break;
            case 3:
              B(), L(ea), L($i), Eo();
              break;
            case 5:
              V(r);
              break;
            case 4:
              B();
              break;
            case 13:
              L(Co);
              break;
            case 19:
              L(Co);
              break;
            case 10:
              Qa(r.type._context);
              break;
            case 22:
            case 23:
              Tl()
          }
          n = n.return
        }
      if (Kc = e, Y = e = Xl(e.current, null), X = qc = t, Yc = 0, Xc = null, $c = Qc = Zc = 0, tl = el = null, no !== null) {
        for (t = 0; t < no.length; t++)
          if (n = no[t], r = n.interleaved, r !== null) {
            n.interleaved = null;
            var i = r.next,
              a = n.pending;
            if (a !== null) {
              var o = a.next;
              a.next = i, r.next = o
            }
            n.pending = r
          } no = null
      }
      return e
    }

    function Dl(e, t) {
      do {
        var n = Y;
        try {
          if (Za(), Do.current = bs, Mo) {
            for (var i = H.memoizedState; i !== null;) {
              var a = i.queue;
              a !== null && (a.pending = null), i = i.next
            }
            Mo = !1
          }
          if (ko = 0, jo = Ao = H = null, No = !1, Po = 0, Wc.current = null, n === null || n.return === null) {
            Yc = 1, Xc = t, Y = null;
            break
          }
          a: {
            var o = e,
              s = n.return,
              c = n,
              l = t;
            if (t = X, c.flags |= 32768, typeof l == `object` && l && typeof l.then == `function`) {
              var u = l,
                d = c,
                f = d.tag;
              if (!(d.mode & 1) && (f === 0 || f === 11 || f === 15)) {
                var p = d.alternate;
                p ? (d.updateQueue = p.updateQueue, d.memoizedState = p.memoizedState, d.lanes = p.lanes) : (d.updateQueue = null, d.memoizedState = null)
              }
              var m = Rs(s);
              if (m !== null) {
                m.flags &= -257, zs(m, s, c, o, t), m.mode & 1 && Ls(o, u, t), t = m, l = u;
                var h = t.updateQueue;
                if (h === null) {
                  var g = new Set;
                  g.add(l), t.updateQueue = g
                } else h.add(l);
                break a
              } else {
                if (!(t & 1)) {
                  Ls(o, u, t), kl();
                  break a
                }
                l = Error(r(426))
              }
            } else if (z && c.mode & 1) {
              var _ = Rs(s);
              if (_ !== null) {
                !(_.flags & 65536) && (_.flags |= 256), zs(_, s, c, o, t), za(js(l, c));
                break a
              }
            }
            o = l = js(l, c),
            Yc !== 4 && (Yc = 2),
            el === null ? el = [o] : el.push(o),
            o = s;do {
              switch (o.tag) {
                case 3:
                  o.flags |= 65536, t &= -t, o.lanes |= t;
                  var v = Fs(o, l, t);
                  po(o, v);
                  break a;
                case 1:
                  c = l;
                  var y = o.type,
                    b = o.stateNode;
                  if (!(o.flags & 128) && (typeof y.getDerivedStateFromError == `function` || b !== null && typeof b.componentDidCatch == `function` && (sl === null || !sl.has(b)))) {
                    o.flags |= 65536, t &= -t, o.lanes |= t;
                    var x = Is(o, c, t);
                    po(o, x);
                    break a
                  }
              }
              o = o.return
            } while (o !== null)
          }
          Pl(n)
        } catch (e) {
          t = e, Y === n && n !== null && (Y = n = n.return);
          continue
        }
        break
      } while (1)
    }

    function Ol() {
      var e = Uc.current;
      return Uc.current = bs, e === null ? bs : e
    }

    function kl() {
      (Yc === 0 || Yc === 3 || Yc === 2) && (Yc = 4), Kc === null || !(Zc & 268435455) && !(Qc & 268435455) || xl(Kc, X)
    }

    function Al(e, t) {
      var n = J;
      J |= 2;
      var i = Ol();
      (Kc !== e || X !== t) && (il = null, El(e, t));
      do try {
        jl();
        break
      } catch (t) {
        Dl(e, t)
      }
      while (1);
      if (Za(), J = n, Uc.current = i, Y !== null) throw Error(r(261));
      return Kc = null, X = 0, Yc
    }

    function jl() {
      for (; Y !== null;) Nl(Y)
    }

    function Ml() {
      for (; Y !== null && !St();) Nl(Y)
    }

    function Nl(e) {
      var t = Wl(e.alternate, e, qc);
      e.memoizedProps = e.pendingProps, t === null ? Pl(e) : Y = t, Wc.current = null
    }

    function Pl(e) {
      var t = e;
      do {
        var n = t.alternate;
        if (e = t.return, t.flags & 32768) {
          if (n = hc(n, t), n !== null) {
            n.flags &= 32767, Y = n;
            return
          }
          if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
          else {
            Yc = 6, Y = null;
            return
          }
        } else if (n = mc(n, t, qc), n !== null) {
          Y = n;
          return
        }
        if (t = t.sibling, t !== null) {
          Y = t;
          return
        }
        Y = t = e
      } while (t !== null);
      Yc === 0 && (Yc = 5)
    }

    function Fl(e, t, n) {
      var r = M,
        i = Gc.transition;
      try {
        Gc.transition = null, M = 1, Il(e, t, n, r)
      } finally {
        Gc.transition = i, M = r
      }
      return null
    }

    function Il(e, t, n, i) {
      do Ll(); while (ll !== null);
      if (J & 6) throw Error(r(327));
      n = e.finishedWork;
      var a = e.finishedLanes;
      if (n === null) return null;
      if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(r(177));
      e.callbackNode = null, e.callbackPriority = 0;
      var o = n.lanes | n.childLanes;
      if (Jt(e, o), e === Kc && (Y = Kc = null, X = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || cl || (cl = !0, Gl(Ot, function() {
          return Ll(), null
        })), o = (n.flags & 15990) != 0, n.subtreeFlags & 15990 || o) {
        o = Gc.transition, Gc.transition = null;
        var s = M;
        M = 1;
        var c = J;
        J |= 4, Wc.current = null, xc(e, n), Fc(n, e), Wr(Oi), Sn = !!Di, Oi = Di = null, e.current = n, Lc(n, e, a), Ct(), J = c, M = s, Gc.transition = o
      } else e.current = n;
      if (cl && (cl = !1, ll = e, ul = a), o = e.pendingLanes, o === 0 && (sl = null), Nt(n.stateNode, i), Q(e, wt()), t !== null)
        for (i = e.onRecoverableError, n = 0; n < t.length; n++) a = t[n], i(a.value, {
          componentStack: a.stack,
          digest: a.digest
        });
      if (al) throw al = !1, e = ol, ol = null, e;
      return ul & 1 && e.tag !== 0 && Ll(), o = e.pendingLanes, o & 1 ? e === fl ? dl++ : (dl = 0, fl = e) : dl = 0, ma(), null
    }

    function Ll() {
      if (ll !== null) {
        var e = Xt(ul),
          t = Gc.transition,
          n = M;
        try {
          if (Gc.transition = null, M = 16 > e ? 16 : e, ll === null) var i = !1;
          else {
            if (e = ll, ll = null, ul = 0, J & 6) throw Error(r(331));
            var a = J;
            for (J |= 4, K = e.current; K !== null;) {
              var o = K,
                s = o.child;
              if (K.flags & 16) {
                var c = o.deletions;
                if (c !== null) {
                  for (var l = 0; l < c.length; l++) {
                    var u = c[l];
                    for (K = u; K !== null;) {
                      var d = K;
                      switch (d.tag) {
                        case 0:
                        case 11:
                        case 15:
                          Sc(8, d, o)
                      }
                      var f = d.child;
                      if (f !== null) f.return = d, K = f;
                      else
                        for (; K !== null;) {
                          d = K;
                          var p = d.sibling,
                            m = d.return;
                          if (q(d), d === u) {
                            K = null;
                            break
                          }
                          if (p !== null) {
                            p.return = m, K = p;
                            break
                          }
                          K = m
                        }
                    }
                  }
                  var h = o.alternate;
                  if (h !== null) {
                    var g = h.child;
                    if (g !== null) {
                      h.child = null;
                      do {
                        var _ = g.sibling;
                        g.sibling = null, g = _
                      } while (g !== null)
                    }
                  }
                  K = o
                }
              }
              if (o.subtreeFlags & 2064 && s !== null) s.return = o, K = s;
              else b: for (; K !== null;) {
                if (o = K, o.flags & 2048) switch (o.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Sc(9, o, o.return)
                }
                var v = o.sibling;
                if (v !== null) {
                  v.return = o.return, K = v;
                  break b
                }
                K = o.return
              }
            }
            var y = e.current;
            for (K = y; K !== null;) {
              s = K;
              var b = s.child;
              if (s.subtreeFlags & 2064 && b !== null) b.return = s, K = b;
              else b: for (s = y; K !== null;) {
                if (c = K, c.flags & 2048) try {
                  switch (c.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Cc(9, c)
                  }
                } catch (e) {
                  zl(c, c.return, e)
                }
                if (c === s) {
                  K = null;
                  break b
                }
                var x = c.sibling;
                if (x !== null) {
                  x.return = c.return, K = x;
                  break b
                }
                K = c.return
              }
            }
            if (J = a, ma(), Mt && typeof Mt.onPostCommitFiberRoot == `function`) try {
              Mt.onPostCommitFiberRoot(jt, e)
            } catch {}
            i = !0
          }
          return i
        } finally {
          M = n, Gc.transition = t
        }
      }
      return !1
    }

    function Rl(e, t, n) {
      t = js(n, t), t = Fs(e, t, 1), e = uo(e, t, 1), t = hl(), e !== null && (qt(e, 1, t), Q(e, t))
    }

    function zl(e, t, n) {
      if (e.tag === 3) Rl(e, e, n);
      else
        for (; t !== null;) {
          if (t.tag === 3) {
            Rl(t, e, n);
            break
          } else if (t.tag === 1) {
            var r = t.stateNode;
            if (typeof t.type.getDerivedStateFromError == `function` || typeof r.componentDidCatch == `function` && (sl === null || !sl.has(r))) {
              e = js(n, e), e = Is(t, e, 1), t = uo(t, e, 1), e = hl(), t !== null && (qt(t, 1, e), Q(t, e));
              break
            }
          }
          t = t.return
        }
    }

    function Bl(e, t, n) {
      var r = e.pingCache;
      r !== null && r.delete(t), t = hl(), e.pingedLanes |= e.suspendedLanes & n, Kc === e && (X & n) === n && (Yc === 4 || Yc === 3 && (X & 130023424) === X && 500 > wt() - nl ? El(e, 0) : $c |= n), Q(e, t)
    }

    function Vl(e, t) {
      t === 0 && (e.mode & 1 ? (t = zt, zt <<= 1, !(zt & 130023424) && (zt = 4194304)) : t = 1);
      var n = hl();
      e = ao(e, t), e !== null && (qt(e, t, n), Q(e, n))
    }

    function Hl(e) {
      var t = e.memoizedState,
        n = 0;
      t !== null && (n = t.retryLane), Vl(e, n)
    }

    function Ul(e, t) {
      var n = 0;
      switch (e.tag) {
        case 13:
          var i = e.stateNode,
            a = e.memoizedState;
          a !== null && (n = a.retryLane);
          break;
        case 19:
          i = e.stateNode;
          break;
        default:
          throw Error(r(314))
      }
      i !== null && i.delete(t), Vl(e, n)
    }
    var Wl = function(e, t, n) {
      if (e !== null)
        if (e.memoizedProps !== t.pendingProps || ea.current) Vs = !0;
        else {
          if ((e.lanes & n) === 0 && !(t.flags & 128)) return Vs = !1, cc(e, t, n);
          Vs = !!(e.flags & 131072)
        }
      else Vs = !1, z && t.flags & 1048576 && Ta(t, va, t.index);
      switch (t.lanes = 0, t.tag) {
        case 2:
          var i = t.type;
          oc(e, t), e = t.pendingProps;
          var a = na(t, $i.current);
          eo(t, n), a = Ro(null, t, i, e, a, n);
          var o = zo();
          return t.flags |= 1, typeof a == `object` && a && typeof a.render == `function` && a.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, ra(i) ? (o = !0, sa(t)) : o = !1, t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, so(t), a.updater = Es, t.stateNode = a, a._reactInternals = t, As(t, i, e, n), t = Ys(null, t, i, !0, o, n)) : (t.tag = 0, z && o && Ea(t), Hs(null, t, a, n), t = t.child), t;
        case 16:
          i = t.elementType;
          a: {
            switch (oc(e, t), e = t.pendingProps, a = i._init, i = a(i._payload), t.type = i, a = t.tag = Yl(i), e = ws(i, e), a) {
              case 0:
                t = Js(null, t, i, e, n);
                break a;
              case 1:
                t = U(null, t, i, e, n);
                break a;
              case 11:
                t = Us(null, t, i, e, n);
                break a;
              case 14:
                t = Ws(null, t, i, ws(i.type, e), n);
                break a
            }
            throw Error(r(306, i, ``))
          }
          return t;
        case 0:
          return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : ws(i, a), Js(e, t, i, a, n);
        case 1:
          return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : ws(i, a), U(e, t, i, a, n);
        case 3:
          a: {
            if (Xs(t), e === null) throw Error(r(387));i = t.pendingProps,
            o = t.memoizedState,
            a = o.element,
            co(e, t),
            mo(t, i, null, n);
            var s = t.memoizedState;
            if (i = s.element, o.isDehydrated)
              if (o = {
                  element: i,
                  isDehydrated: !1,
                  cache: s.cache,
                  pendingSuspenseBoundaries: s.pendingSuspenseBoundaries,
                  transitions: s.transitions
                }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
                a = js(Error(r(423)), t), t = Zs(e, t, i, n, a);
                break a
              } else if (i !== a) {
              a = js(Error(r(424)), t), t = Zs(e, t, i, n, a);
              break a
            } else
              for (ka = Ii(t.stateNode.containerInfo.firstChild), Oa = t, z = !0, Aa = null, n = Ka(t, null, i, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
            else {
              if (Ra(), i === a) {
                t = sc(e, t, n);
                break a
              }
              Hs(e, t, i, n)
            }
            t = t.child
          }
          return t;
        case 5:
          return So(t), e === null && Pa(t), i = t.type, a = t.pendingProps, o = e === null ? null : e.memoizedProps, s = a.children, ki(i, a) ? s = null : o !== null && ki(i, o) && (t.flags |= 32), qs(e, t), Hs(e, t, s, n), t.child;
        case 6:
          return e === null && Pa(t), null;
        case 13:
          return ec(e, t, n);
        case 4:
          return xo(t, t.stateNode.containerInfo), i = t.pendingProps, e === null ? t.child = Ga(t, null, i, n) : Hs(e, t, i, n), t.child;
        case 11:
          return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : ws(i, a), Us(e, t, i, a, n);
        case 7:
          return Hs(e, t, t.pendingProps, n), t.child;
        case 8:
          return Hs(e, t, t.pendingProps.children, n), t.child;
        case 12:
          return Hs(e, t, t.pendingProps.children, n), t.child;
        case 10:
          a: {
            if (i = t.type._context, a = t.pendingProps, o = t.memoizedProps, s = a.value, R(qa, i._currentValue), i._currentValue = s, o !== null)
              if (Lr(o.value, s)) {
                if (o.children === a.children && !ea.current) {
                  t = sc(e, t, n);
                  break a
                }
              } else
                for (o = t.child, o !== null && (o.return = t); o !== null;) {
                  var c = o.dependencies;
                  if (c !== null) {
                    s = o.child;
                    for (var l = c.firstContext; l !== null;) {
                      if (l.context === i) {
                        if (o.tag === 1) {
                          l = lo(-1, n & -n), l.tag = 2;
                          var u = o.updateQueue;
                          if (u !== null) {
                            u = u.shared;
                            var d = u.pending;
                            d === null ? l.next = l : (l.next = d.next, d.next = l), u.pending = l
                          }
                        }
                        o.lanes |= n, l = o.alternate, l !== null && (l.lanes |= n), $a(o.return, n, t), c.lanes |= n;
                        break
                      }
                      l = l.next
                    }
                  } else if (o.tag === 10) s = o.type === t.type ? null : o.child;
                  else if (o.tag === 18) {
                    if (s = o.return, s === null) throw Error(r(341));
                    s.lanes |= n, c = s.alternate, c !== null && (c.lanes |= n), $a(s, n, t), s = o.sibling
                  } else s = o.child;
                  if (s !== null) s.return = o;
                  else
                    for (s = o; s !== null;) {
                      if (s === t) {
                        s = null;
                        break
                      }
                      if (o = s.sibling, o !== null) {
                        o.return = s.return, s = o;
                        break
                      }
                      s = s.return
                    }
                  o = s
                }
            Hs(e, t, a.children, n),
            t = t.child
          }
          return t;
        case 9:
          return a = t.type, i = t.pendingProps.children, eo(t, n), a = to(a), i = i(a), t.flags |= 1, Hs(e, t, i, n), t.child;
        case 14:
          return i = t.type, a = ws(i, t.pendingProps), a = ws(i.type, a), Ws(e, t, i, a, n);
        case 15:
          return Gs(e, t, t.type, t.pendingProps, n);
        case 17:
          return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : ws(i, a), oc(e, t), t.tag = 1, ra(i) ? (e = !0, sa(t)) : e = !1, eo(t, n), Os(t, i, a), As(t, i, a, n), Ys(null, t, i, !0, e, n);
        case 19:
          return ac(e, t, n);
        case 22:
          return Ks(e, t, n)
      }
      throw Error(r(156, t.tag))
    };

    function Gl(e, t) {
      return bt(e, t)
    }

    function Kl(e, t, n, r) {
      this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null
    }

    function ql(e, t, n, r) {
      return new Kl(e, t, n, r)
    }

    function Jl(e) {
      return e = e.prototype, !(!e || !e.isReactComponent)
    }

    function Yl(e) {
      if (typeof e == `function`) return Jl(e) ? 1 : 0;
      if (e != null) {
        if (e = e.$$typeof, e === ne) return 11;
        if (e === k) return 14
      }
      return 2
    }

    function Xl(e, t) {
      var n = e.alternate;
      return n === null ? (n = ql(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
      }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n
    }

    function Zl(e, t, n, i, a, o) {
      var s = 2;
      if (i = e, typeof e == `function`) Jl(e) && (s = 1);
      else if (typeof e == `string`) s = 5;
      else a: switch (e) {
        case E:
          return Ql(n.children, a, o, t);
        case D:
          s = 8, a |= 8;
          break;
        case O:
          return e = ql(12, n, t, a | 2), e.elementType = O, e.lanes = o, e;
        case re:
          return e = ql(13, n, t, a), e.elementType = re, e.lanes = o, e;
        case ie:
          return e = ql(19, n, t, a), e.elementType = ie, e.lanes = o, e;
        case oe:
          return $l(n, a, o, t);
        default:
          if (typeof e == `object` && e) switch (e.$$typeof) {
            case ee:
              s = 10;
              break a;
            case te:
              s = 9;
              break a;
            case ne:
              s = 11;
              break a;
            case k:
              s = 14;
              break a;
            case ae:
              s = 16, i = null;
              break a
          }
          throw Error(r(130, e == null ? e : typeof e, ``))
      }
      return t = ql(s, n, t, a), t.elementType = e, t.type = i, t.lanes = o, t
    }

    function Ql(e, t, n, r) {
      return e = ql(7, e, r, t), e.lanes = n, e
    }

    function $l(e, t, n, r) {
      return e = ql(22, e, r, t), e.elementType = oe, e.lanes = n, e.stateNode = {
        isHidden: !1
      }, e
    }

    function eu(e, t, n) {
      return e = ql(6, e, null, t), e.lanes = n, e
    }

    function tu(e, t, n) {
      return t = ql(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
      }, t
    }

    function nu(e, t, n, r, i) {
      this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Kt(0), this.expirationTimes = Kt(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Kt(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null
    }

    function ru(e, t, n, r, i, a, o, s, c) {
      return e = new nu(e, t, n, s, c), t === 1 ? (t = 1, !0 === a && (t |= 8)) : t = 0, a = ql(3, null, null, t), e.current = a, a.stateNode = e, a.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null
      }, so(a), e
    }

    function iu(e, t, n) {
      var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: T,
        key: r == null ? null : `` + r,
        children: e,
        containerInfo: t,
        implementation: n
      }
    }

    function au(e) {
      if (!e) return Qi;
      e = e._reactInternals;
      a: {
        if (mt(e) !== e || e.tag !== 1) throw Error(r(170));
        var t = e;do {
          switch (t.tag) {
            case 3:
              t = t.stateNode.context;
              break a;
            case 1:
              if (ra(t.type)) {
                t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                break a
              }
          }
          t = t.return
        } while (t !== null);
        throw Error(r(171))
      }
      if (e.tag === 1) {
        var n = e.type;
        if (ra(n)) return oa(e, n, t)
      }
      return t
    }

    function ou(e, t, n, r, i, a, o, s, c) {
      return e = ru(n, r, !0, e, i, a, o, s, c), e.context = au(null), n = e.current, r = hl(), i = gl(n), a = lo(r, i), a.callback = t ?? null, uo(n, a, i), e.current.lanes = i, qt(e, i, r), Q(e, r), e
    }

    function su(e, t, n, r) {
      var i = t.current,
        a = hl(),
        o = gl(i);
      return n = au(n), t.context === null ? t.context = n : t.pendingContext = n, t = lo(a, o), t.payload = {
        element: e
      }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = uo(i, t, o), e !== null && (Z(e, i, o, a), fo(e, i, o)), o
    }

    function cu(e) {
      if (e = e.current, !e.child) return null;
      switch (e.child.tag) {
        case 5:
          return e.child.stateNode;
        default:
          return e.child.stateNode
      }
    }

    function lu(e, t) {
      if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t
      }
    }

    function uu(e, t) {
      lu(e, t), (e = e.alternate) && lu(e, t)
    }

    function du() {
      return null
    }
    var fu = typeof reportError == `function` ? reportError : function(e) {
      console.error(e)
    };

    function pu(e) {
      this._internalRoot = e
    }
    mu.prototype.render = pu.prototype.render = function(e) {
      var t = this._internalRoot;
      if (t === null) throw Error(r(409));
      su(e, t, null, null)
    }, mu.prototype.unmount = pu.prototype.unmount = function() {
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        wl(function() {
          su(null, e, null, null)
        }), t[Vi] = null
      }
    };

    function mu(e) {
      this._internalRoot = e
    }
    mu.prototype.unstable_scheduleHydration = function(e) {
      if (e) {
        var t = en();
        e = {
          blockedOn: null,
          target: e,
          priority: t
        };
        for (var n = 0; n < un.length && t !== 0 && t < un[n].priority; n++);
        un.splice(n, 0, e), n === 0 && hn(e)
      }
    };

    function hu(e) {
      return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
    }

    function gu(e) {
      return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== ` react-mount-point-unstable `))
    }

    function _u() {}

    function vu(e, t, n, r, i) {
      if (i) {
        if (typeof r == `function`) {
          var a = r;
          r = function() {
            var e = cu(o);
            a.call(e)
          }
        }
        var o = ou(t, r, e, 0, null, !1, !1, ``, _u);
        return e._reactRootContainer = o, e[Vi] = o.current, _i(e.nodeType === 8 ? e.parentNode : e), wl(), o
      }
      for (; i = e.lastChild;) e.removeChild(i);
      if (typeof r == `function`) {
        var s = r;
        r = function() {
          var e = cu(c);
          s.call(e)
        }
      }
      var c = ru(e, 0, !1, null, null, !1, !1, ``, _u);
      return e._reactRootContainer = c, e[Vi] = c.current, _i(e.nodeType === 8 ? e.parentNode : e), wl(function() {
        su(t, c, n, r)
      }), c
    }

    function yu(e, t, n, r, i) {
      var a = n._reactRootContainer;
      if (a) {
        var o = a;
        if (typeof i == `function`) {
          var s = i;
          i = function() {
            var e = cu(o);
            s.call(e)
          }
        }
        su(t, o, e, i)
      } else o = vu(n, t, e, i, r);
      return cu(o)
    }
    Zt = function(e) {
      switch (e.tag) {
        case 3:
          var t = e.stateNode;
          if (t.current.memoizedState.isDehydrated) {
            var n = Bt(t.pendingLanes);
            n !== 0 && (Yt(t, n | 1), Q(t, wt()), !(J & 6) && (rl = wt() + 500, ma()))
          }
          break;
        case 13:
          wl(function() {
            var t = ao(e, 1);
            t !== null && Z(t, e, 1, hl())
          }), uu(e, 1)
      }
    }, Qt = function(e) {
      if (e.tag === 13) {
        var t = ao(e, 134217728);
        t !== null && Z(t, e, 134217728, hl()), uu(e, 134217728)
      }
    }, $t = function(e) {
      if (e.tag === 13) {
        var t = gl(e),
          n = ao(e, t);
        n !== null && Z(n, e, t, hl()), uu(e, t)
      }
    }, en = function() {
      return M
    }, tn = function(e, t) {
      var n = M;
      try {
        return M = e, t()
      } finally {
        M = n
      }
    }, qe = function(e, t, n) {
      switch (t) {
        case `input`:
          if (we(e, n), t = n.name, n.type === `radio` && t != null) {
            for (n = e; n.parentNode;) n = n.parentNode;
            for (n = n.querySelectorAll(`input[name=` + JSON.stringify(`` + t) + `][type="radio"]`), t = 0; t < n.length; t++) {
              var i = n[t];
              if (i !== e && i.form === e.form) {
                var a = Ji(i);
                if (!a) throw Error(r(90));
                ye(i), we(i, a)
              }
            }
          }
          break;
        case `textarea`:
          je(e, n);
          break;
        case `select`:
          t = n.value, t != null && Oe(e, !!n.multiple, t, !1)
      }
    }, $e = Cl, et = wl;
    var bu = {
        usingClientEntryPoint: !1,
        Events: [Ki, qi, Ji, Ze, Qe, Cl]
      },
      xu = {
        findFiberByHostInstance: Gi,
        bundleType: 0,
        version: `18.3.1`,
        rendererPackageName: `react-dom`
      },
      Su = {
        bundleType: xu.bundleType,
        version: xu.version,
        rendererPackageName: xu.rendererPackageName,
        rendererConfig: xu.rendererConfig,
        overrideHookState: null,
        overrideHookStateDeletePath: null,
        overrideHookStateRenamePath: null,
        overrideProps: null,
        overridePropsDeletePath: null,
        overridePropsRenamePath: null,
        setErrorHandler: null,
        setSuspenseHandler: null,
        scheduleUpdate: null,
        currentDispatcherRef: C.ReactCurrentDispatcher,
        findHostInstanceByFiber: function(e) {
          return e = vt(e), e === null ? null : e.stateNode
        },
        findFiberByHostInstance: xu.findFiberByHostInstance || du,
        findHostInstancesForRefresh: null,
        scheduleRefresh: null,
        scheduleRoot: null,
        setRefreshHandler: null,
        getCurrentFiber: null,
        reconcilerVersion: `18.3.1-next-f1338f8080-20240426`
      };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
      var Cu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (!Cu.isDisabled && Cu.supportsFiber) try {
        jt = Cu.inject(Su), Mt = Cu
      } catch {}
    }
    e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = bu, e.createPortal = function(e, t) {
      var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!hu(t)) throw Error(r(200));
      return iu(e, t, null, n)
    }, e.createRoot = function(e, t) {
      if (!hu(e)) throw Error(r(299));
      var n = !1,
        i = ``,
        a = fu;
      return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onRecoverableError !== void 0 && (a = t.onRecoverableError)), t = ru(e, 1, !1, null, null, n, !1, i, a), e[Vi] = t.current, _i(e.nodeType === 8 ? e.parentNode : e), new pu(t)
    }, e.findDOMNode = function(e) {
      if (e == null) return null;
      if (e.nodeType === 1) return e;
      var t = e._reactInternals;
      if (t === void 0) throw typeof e.render == `function` ? Error(r(188)) : (e = Object.keys(e).join(`,`), Error(r(268, e)));
      return e = vt(t), e = e === null ? null : e.stateNode, e
    }, e.flushSync = function(e) {
      return wl(e)
    }, e.hydrate = function(e, t, n) {
      if (!gu(t)) throw Error(r(200));
      return yu(null, e, t, !0, n)
    }, e.hydrateRoot = function(e, t, n) {
      if (!hu(e)) throw Error(r(405));
      var i = n != null && n.hydratedSources || null,
        a = !1,
        o = ``,
        s = fu;
      if (n != null && (!0 === n.unstable_strictMode && (a = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (s = n.onRecoverableError)), t = ou(t, null, e, 1, n ?? null, a, !1, o, s), e[Vi] = t.current, _i(e), i)
        for (e = 0; e < i.length; e++) n = i[e], a = n._getVersion, a = a(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, a] : t.mutableSourceEagerHydrationData.push(n, a);
      return new mu(t)
    }, e.render = function(e, t, n) {
      if (!gu(t)) throw Error(r(200));
      return yu(null, e, t, !1, n)
    }, e.unmountComponentAtNode = function(e) {
      if (!gu(e)) throw Error(r(40));
      return e._reactRootContainer ? (wl(function() {
        yu(null, null, e, !1, function() {
          e._reactRootContainer = null, e[Vi] = null
        })
      }), !0) : !1
    }, e.unstable_batchedUpdates = Cl, e.unstable_renderSubtreeIntoContainer = function(e, t, n, i) {
      if (!gu(n)) throw Error(r(200));
      if (e == null || e._reactInternals === void 0) throw Error(r(38));
      return yu(e, t, n, !1, i)
    }, e.version = `18.3.1-next-f1338f8080-20240426`
  })),
  _ = s(((e, t) => {
    function n() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u` || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != `function`)) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)
      } catch (e) {
        console.error(e)
      }
    }
    n(), t.exports = g()
  })),
  v = s((e => {
    var t = _();
    e.createRoot = t.createRoot, e.hydrateRoot = t.hydrateRoot
  })),
  y = e => e.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase(),
  b = (...e) => e.filter((e, t, n) => !!e && e.trim() !== `` && n.indexOf(e) === t).join(` `).trim(),
  x = {
    xmlns: `http://www.w3.org/2000/svg`,
    width: 24,
    height: 24,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: 2,
    strokeLinecap: `round`,
    strokeLinejoin: `round`
  },
  S = u(p()),
  C = (0, S.forwardRef)(({
    color: e = `currentColor`,
    size: t = 24,
    strokeWidth: n = 2,
    absoluteStrokeWidth: r,
    className: i = ``,
    children: a,
    iconNode: o,
    ...s
  }, c) => (0, S.createElement)(`svg`, {
    ref: c,
    ...x,
    width: t,
    height: t,
    stroke: e,
    strokeWidth: r ? Number(n) * 24 / Number(t) : n,
    className: b(`lucide`, i),
    ...s
  }, [...o.map(([e, t]) => (0, S.createElement)(e, t)), ...Array.isArray(a) ? a : [a]])),
  w = (e, t) => {
    let n = (0, S.forwardRef)(({
      className: n,
      ...r
    }, i) => (0, S.createElement)(C, {
      ref: i,
      iconNode: t,
      className: b(`lucide-${y(e)}`, n),
      ...r
    }));
    return n.displayName = `${e}`, n
  },
  T = w(`ChevronDown`, [
    [`path`, {
      d: `m6 9 6 6 6-6`,
      key: `qrunsl`
    }]
  ]),
  E = w(`CircleHelp`, [
    [`circle`, {
      cx: `12`,
      cy: `12`,
      r: `10`,
      key: `1mglay`
    }],
    [`path`, {
      d: `M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3`,
      key: `1u773s`
    }],
    [`path`, {
      d: `M12 17h.01`,
      key: `p32p05`
    }]
  ]),
  D = w(`ClipboardPaste`, [
    [`path`, {
      d: `M15 2H9a1 1 0 0 0-1 1v2c0 .6.4 1 1 1h6c.6 0 1-.4 1-1V3c0-.6-.4-1-1-1Z`,
      key: `1pp7kr`
    }],
    [`path`, {
      d: `M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2M16 4h2a2 2 0 0 1 2 2v2M11 14h10`,
      key: `2ik1ml`
    }],
    [`path`, {
      d: `m17 10 4 4-4 4`,
      key: `vp2hj1`
    }]
  ]),
  O = w(`Copy`, [
    [`rect`, {
      width: `14`,
      height: `14`,
      x: `8`,
      y: `8`,
      rx: `2`,
      ry: `2`,
      key: `17jyea`
    }],
    [`path`, {
      d: `M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,
      key: `zix9uf`
    }]
  ]),
  ee = w(`Download`, [
    [`path`, {
      d: `M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,
      key: `ih7n3h`
    }],
    [`polyline`, {
      points: `7 10 12 15 17 10`,
      key: `2ggqvy`
    }],
    [`line`, {
      x1: `12`,
      x2: `12`,
      y1: `15`,
      y2: `3`,
      key: `1vk2je`
    }]
  ]),
  te = w(`FolderOpen`, [
    [`path`, {
      d: `m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2`,
      key: `usdka0`
    }]
  ]),
  ne = w(`Grid3x3`, [
    [`rect`, {
      width: `18`,
      height: `18`,
      x: `3`,
      y: `3`,
      rx: `2`,
      key: `afitv7`
    }],
    [`path`, {
      d: `M3 9h18`,
      key: `1pudct`
    }],
    [`path`, {
      d: `M3 15h18`,
      key: `5xshup`
    }],
    [`path`, {
      d: `M9 3v18`,
      key: `fh3hqa`
    }],
    [`path`, {
      d: `M15 3v18`,
      key: `14nvp0`
    }]
  ]),
  re = w(`Headphones`, [
    [`path`, {
      d: `M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3`,
      key: `1xhozi`
    }]
  ]),
  ie = w(`Library`, [
    [`path`, {
      d: `m16 6 4 14`,
      key: `ji33uf`
    }],
    [`path`, {
      d: `M12 6v14`,
      key: `1n7gus`
    }],
    [`path`, {
      d: `M8 8v12`,
      key: `1gg7y9`
    }],
    [`path`, {
      d: `M4 4v16`,
      key: `6qkkli`
    }]
  ]),
  k = w(`ListMusic`, [
    [`path`, {
      d: `M21 15V6`,
      key: `h1cx4g`
    }],
    [`path`, {
      d: `M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z`,
      key: `8saifv`
    }],
    [`path`, {
      d: `M12 12H3`,
      key: `18klou`
    }],
    [`path`, {
      d: `M16 6H3`,
      key: `1wxfjs`
    }],
    [`path`, {
      d: `M12 18H3`,
      key: `11ftsu`
    }]
  ]),
  ae = w(`Menu`, [
    [`line`, {
      x1: `4`,
      x2: `20`,
      y1: `12`,
      y2: `12`,
      key: `1e0a9i`
    }],
    [`line`, {
      x1: `4`,
      x2: `20`,
      y1: `6`,
      y2: `6`,
      key: `1owob3`
    }],
    [`line`, {
      x1: `4`,
      x2: `20`,
      y1: `18`,
      y2: `18`,
      key: `yk5zj1`
    }]
  ]),
  oe = w(`MousePointer2`, [
    [`path`, {
      d: `M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z`,
      key: `edeuup`
    }]
  ]),
  se = w(`Music2`, [
    [`circle`, {
      cx: `8`,
      cy: `18`,
      r: `4`,
      key: `1fc0mg`
    }],
    [`path`, {
      d: `M12 18V2l7 4`,
      key: `g04rme`
    }]
  ]),
  ce = w(`PanelRight`, [
    [`rect`, {
      width: `18`,
      height: `18`,
      x: `3`,
      y: `3`,
      rx: `2`,
      key: `afitv7`
    }],
    [`path`, {
      d: `M15 3v18`,
      key: `14nvp0`
    }]
  ]),
  A = w(`Pause`, [
    [`rect`, {
      x: `14`,
      y: `4`,
      width: `4`,
      height: `16`,
      rx: `1`,
      key: `zuxfzm`
    }],
    [`rect`, {
      x: `6`,
      y: `4`,
      width: `4`,
      height: `16`,
      rx: `1`,
      key: `1okwgv`
    }]
  ]),
  le = w(`Play`, [
    [`polygon`, {
      points: `6 3 20 12 6 21 6 3`,
      key: `1oa8hb`
    }]
  ]),
  j = w(`Plus`, [
    [`path`, {
      d: `M5 12h14`,
      key: `1ays0h`
    }],
    [`path`, {
      d: `M12 5v14`,
      key: `s699le`
    }]
  ]),
  ue = w(`Redo2`, [
    [`path`, {
      d: `m15 14 5-5-5-5`,
      key: `12vg1m`
    }],
    [`path`, {
      d: `M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13`,
      key: `6uklza`
    }]
  ]),
  de = w(`RotateCcw`, [
    [`path`, {
      d: `M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,
      key: `1357e3`
    }],
    [`path`, {
      d: `M3 3v5h5`,
      key: `1xhq8a`
    }]
  ]),
  fe = w(`Save`, [
    [`path`, {
      d: `M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z`,
      key: `1c8476`
    }],
    [`path`, {
      d: `M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7`,
      key: `1ydtos`
    }],
    [`path`, {
      d: `M7 3v4a1 1 0 0 0 1 1h7`,
      key: `t51u73`
    }]
  ]),
  pe = w(`Settings2`, [
    [`path`, {
      d: `M20 7h-9`,
      key: `3s1dr2`
    }],
    [`path`, {
      d: `M14 17H5`,
      key: `gfn3mx`
    }],
    [`circle`, {
      cx: `17`,
      cy: `17`,
      r: `3`,
      key: `18b49y`
    }],
    [`circle`, {
      cx: `7`,
      cy: `7`,
      r: `3`,
      key: `dfmy0x`
    }]
  ]),
  me = w(`SkipBack`, [
    [`polygon`, {
      points: `19 20 9 12 19 4 19 20`,
      key: `o2sva`
    }],
    [`line`, {
      x1: `5`,
      x2: `5`,
      y1: `19`,
      y2: `5`,
      key: `1ocqjk`
    }]
  ]),
  he = w(`SlidersHorizontal`, [
    [`line`, {
      x1: `21`,
      x2: `14`,
      y1: `4`,
      y2: `4`,
      key: `obuewd`
    }],
    [`line`, {
      x1: `10`,
      x2: `3`,
      y1: `4`,
      y2: `4`,
      key: `1q6298`
    }],
    [`line`, {
      x1: `21`,
      x2: `12`,
      y1: `12`,
      y2: `12`,
      key: `1iu8h1`
    }],
    [`line`, {
      x1: `8`,
      x2: `3`,
      y1: `12`,
      y2: `12`,
      key: `ntss68`
    }],
    [`line`, {
      x1: `21`,
      x2: `16`,
      y1: `20`,
      y2: `20`,
      key: `14d8ph`
    }],
    [`line`, {
      x1: `12`,
      x2: `3`,
      y1: `20`,
      y2: `20`,
      key: `m0wm8r`
    }],
    [`line`, {
      x1: `14`,
      x2: `14`,
      y1: `2`,
      y2: `6`,
      key: `14e1ph`
    }],
    [`line`, {
      x1: `8`,
      x2: `8`,
      y1: `10`,
      y2: `14`,
      key: `1i6ji0`
    }],
    [`line`, {
      x1: `16`,
      x2: `16`,
      y1: `18`,
      y2: `22`,
      key: `1lctlv`
    }]
  ]),
  ge = w(`Sparkles`, [
    [`path`, {
      d: `M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z`,
      key: `4pj2yx`
    }],
    [`path`, {
      d: `M20 3v4`,
      key: `1olli1`
    }],
    [`path`, {
      d: `M22 5h-4`,
      key: `1gvqau`
    }],
    [`path`, {
      d: `M4 17v2`,
      key: `vumght`
    }],
    [`path`, {
      d: `M5 18H3`,
      key: `zchphs`
    }]
  ]),
  _e = w(`Trash2`, [
    [`path`, {
      d: `M3 6h18`,
      key: `d0wm0j`
    }],
    [`path`, {
      d: `M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6`,
      key: `4alrt4`
    }],
    [`path`, {
      d: `M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2`,
      key: `v07s0e`
    }],
    [`line`, {
      x1: `10`,
      x2: `10`,
      y1: `11`,
      y2: `17`,
      key: `1uufr5`
    }],
    [`line`, {
      x1: `14`,
      x2: `14`,
      y1: `11`,
      y2: `17`,
      key: `xtxkd`
    }]
  ]),
  ve = w(`Undo2`, [
    [`path`, {
      d: `M9 14 4 9l5-5`,
      key: `102s5s`
    }],
    [`path`, {
      d: `M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11`,
      key: `f3b9sd`
    }]
  ]),
  ye = w(`Volume2`, [
    [`path`, {
      d: `M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`,
      key: `uqj9uw`
    }],
    [`path`, {
      d: `M16 9a5 5 0 0 1 0 6`,
      key: `1q6k2b`
    }],
    [`path`, {
      d: `M19.364 18.364a9 9 0 0 0 0-12.728`,
      key: `ijwkga`
    }]
  ]),
  be = v(),
  xe = [{
    id: `grand-piano-soft`,
    name: `Grand Piano Soft`,
    family: `keys`,
    color: `#d4a95c`,
    role: `Ballades & esquisses`
  }, {
    id: `electric-piano-warm`,
    name: `Electric Piano Warm`,
    family: `keys`,
    color: `#c89355`,
    role: `Soul & bossa`
  }, {
    id: `double-bass-jazz`,
    name: `Double Bass Jazz`,
    family: `bass`,
    color: `#a66d4f`,
    role: `Jazz & walking bass`
  }, {
    id: `bass-finger-round`,
    name: `Bass Finger Round`,
    family: `bass`,
    color: `#9c7850`,
    role: `Fusion & pop`
  }, {
    id: `nylon-guitar-warm`,
    name: `Nylon Guitar Warm`,
    family: `guitars`,
    color: `#d5a26f`,
    role: `Bossa & intimité`
  }, {
    id: `electric-guitar-clean`,
    name: `Electric Guitar Clean`,
    family: `guitars`,
    color: `#a9957a`,
    role: `Contre-chants`
  }, {
    id: `electric-guitar-lead`,
    name: `Electric Guitar Lead`,
    family: `guitars`,
    color: `#b66959`,
    role: `Lignes expressives`
  }, {
    id: `chamber-strings-modern`,
    name: `Chamber Strings Modern`,
    family: `orchestra`,
    color: `#9d8aaa`,
    role: `Textures & cordes`
  }, {
    id: `woodwinds-classical`,
    name: `Woodwinds Classical`,
    family: `orchestra`,
    color: `#82949e`,
    role: `Couleurs orchestrales`
  }, {
    id: `funky-brass-quartet`,
    name: `Funky Brass Quartet`,
    family: `soul-pop`,
    color: `#c88d45`,
    role: `Accents & soul`
  }, {
    id: `vocal-section-soul`,
    name: `Vocal Section Soul`,
    family: `soul-pop`,
    color: `#b17b8c`,
    role: `Nappes vocales`
  }, {
    id: `drum-kit-hybrid`,
    name: `Drum Kit Hybrid`,
    family: `rhythm`,
    color: `#737d93`,
    role: `Groove & pulsation`
  }],
  Se = [{
    id: `track-piano`,
    name: `Velvet Piano`,
    instrumentId: `grand-piano-soft`,
    volume: -5,
    pan: 0,
    mute: !1,
    solo: !1,
    reverbSend: .28,
    delaySend: .06,
    notes: [
      [60, 0, 2, .72],
      [64, 0, 2, .62],
      [67, 0, 2, .58],
      [71, 0, 2, .65],
      [62, 2, 2, .68],
      [65, 2, 2, .58],
      [69, 2, 2, .63],
      [72, 2, 2, .56],
      [59, 4, 2, .68],
      [62, 4, 2, .58],
      [65, 4, 2, .62],
      [69, 4, 2, .58],
      [60, 6, 2, .72],
      [64, 6, 2, .62],
      [67, 6, 2, .6],
      [71, 6, 2, .66]
    ].map((e, t) => ({
      id: `p${t}`,
      pitch: e[0],
      start: e[1],
      duration: e[2],
      velocity: e[3]
    }))
  }, {
    id: `track-bass`,
    name: `Round Bass`,
    instrumentId: `double-bass-jazz`,
    volume: -7,
    pan: -.08,
    mute: !1,
    solo: !1,
    reverbSend: .12,
    delaySend: 0,
    notes: [
      [36, 0, 1, .78],
      [43, 1, 1, .64],
      [38, 2, 1, .76],
      [45, 3, 1, .63],
      [35, 4, 1, .77],
      [41, 5, 1, .62],
      [36, 6, 1, .8],
      [43, 7, 1, .66]
    ].map((e, t) => ({
      id: `b${t}`,
      pitch: e[0],
      start: e[1],
      duration: e[2],
      velocity: e[3]
    }))
  }, {
    id: `track-strings`,
    name: `Chamber Air`,
    instrumentId: `chamber-strings-modern`,
    volume: -9,
    pan: .12,
    mute: !1,
    solo: !1,
    reverbSend: .42,
    delaySend: .04,
    notes: [
      [72, 0, 1.5, .48],
      [74, 2, 1.5, .5],
      [77, 4, 1, .46],
      [76, 5, 1, .48],
      [71, 6, 2, .52]
    ].map((e, t) => ({
      id: `s${t}`,
      pitch: e[0],
      start: e[1],
      duration: e[2],
      velocity: e[3]
    }))
  }],
  Ce = s(((e, t) => {
    function n(e) {
      var t = new a(e),
        n = t.readChunk();
      if (n.id != `MThd`) throw `Bad MIDI file.  Expected 'MHdr', got: '` + n.id + `'`;
      for (var o = r(n.data), s = [], c = 0; !t.eof() && c < o.numTracks; c++) {
        var l = t.readChunk();
        if (l.id != `MTrk`) throw `Bad MIDI file.  Expected 'MTrk', got: '` + l.id + `'`;
        var u = i(l.data);
        s.push(u)
      }
      return {
        header: o,
        tracks: s
      }
    }

    function r(e) {
      var t = new a(e),
        n = {
          format: t.readUInt16(),
          numTracks: t.readUInt16()
        },
        r = t.readUInt16();
      return r & 32768 ? (n.framesPerSecond = 256 - (r >> 8), n.ticksPerFrame = r & 255) : n.ticksPerBeat = r, n
    }

    function i(e) {
      for (var t = new a(e), n = []; !t.eof();) {
        var r = i();
        n.push(r)
      }
      return n;

      function i() {
        var e = {};
        e.deltaTime = t.readVarInt();
        var n = t.readUInt8();
        if ((n & 240) == 240)
          if (n === 255) {
            e.meta = !0;
            var r = t.readUInt8(),
              i = t.readVarInt();
            switch (r) {
              case 0:
                if (e.type = `sequenceNumber`, i !== 2) throw `Expected length for sequenceNumber event is 2, got ` + i;
                return e.number = t.readUInt16(), e;
              case 1:
                return e.type = `text`, e.text = t.readString(i), e;
              case 2:
                return e.type = `copyrightNotice`, e.text = t.readString(i), e;
              case 3:
                return e.type = `trackName`, e.text = t.readString(i), e;
              case 4:
                return e.type = `instrumentName`, e.text = t.readString(i), e;
              case 5:
                return e.type = `lyrics`, e.text = t.readString(i), e;
              case 6:
                return e.type = `marker`, e.text = t.readString(i), e;
              case 7:
                return e.type = `cuePoint`, e.text = t.readString(i), e;
              case 32:
                if (e.type = `channelPrefix`, i != 1) throw `Expected length for channelPrefix event is 1, got ` + i;
                return e.channel = t.readUInt8(), e;
              case 33:
                if (e.type = `portPrefix`, i != 1) throw `Expected length for portPrefix event is 1, got ` + i;
                return e.port = t.readUInt8(), e;
              case 47:
                if (e.type = `endOfTrack`, i != 0) throw `Expected length for endOfTrack event is 0, got ` + i;
                return e;
              case 81:
                if (e.type = `setTempo`, i != 3) throw `Expected length for setTempo event is 3, got ` + i;
                return e.microsecondsPerBeat = t.readUInt24(), e;
              case 84:
                if (e.type = `smpteOffset`, i != 5) throw `Expected length for smpteOffset event is 5, got ` + i;
                var a = t.readUInt8();
                return e.frameRate = {
                  0: 24,
                  32: 25,
                  64: 29,
                  96: 30
                } [a & 96], e.hour = a & 31, e.min = t.readUInt8(), e.sec = t.readUInt8(), e.frame = t.readUInt8(), e.subFrame = t.readUInt8(), e;
              case 88:
                if (e.type = `timeSignature`, i != 2 && i != 4) throw `Expected length for timeSignature event is 4 or 2, got ` + i;
                return e.numerator = t.readUInt8(), e.denominator = 1 << t.readUInt8(), i === 4 ? (e.metronome = t.readUInt8(), e.thirtyseconds = t.readUInt8()) : (e.metronome = 36, e.thirtyseconds = 8), e;
              case 89:
                if (e.type = `keySignature`, i != 2) throw `Expected length for keySignature event is 2, got ` + i;
                return e.key = t.readInt8(), e.scale = t.readUInt8(), e;
              case 127:
                return e.type = `sequencerSpecific`, e.data = t.readBytes(i), e;
              default:
                return e.type = `unknownMeta`, e.data = t.readBytes(i), e.metatypeByte = r, e
            }
          } else if (n == 240) {
          e.type = `sysEx`;
          var i = t.readVarInt();
          return e.data = t.readBytes(i), e
        } else if (n == 247) {
          e.type = `endSysEx`;
          var i = t.readVarInt();
          return e.data = t.readBytes(i), e
        } else throw `Unrecognised MIDI event type byte: ` + n;
        else {
          var s;
          if (n & 128) s = t.readUInt8(), o = n;
          else {
            if (o === null) throw `Running status byte encountered before status byte`;
            s = n, n = o, e.running = !0
          }
          var c = n >> 4;
          switch (e.channel = n & 15, c) {
            case 8:
              return e.type = `noteOff`, e.noteNumber = s, e.velocity = t.readUInt8(), e;
            case 9:
              var l = t.readUInt8();
              return e.type = l === 0 ? `noteOff` : `noteOn`, e.noteNumber = s, e.velocity = l, l === 0 && (e.byte9 = !0), e;
            case 10:
              return e.type = `noteAftertouch`, e.noteNumber = s, e.amount = t.readUInt8(), e;
            case 11:
              return e.type = `controller`, e.controllerType = s, e.value = t.readUInt8(), e;
            case 12:
              return e.type = `programChange`, e.programNumber = s, e;
            case 13:
              return e.type = `channelAftertouch`, e.amount = s, e;
            case 14:
              return e.type = `pitchBend`, e.value = s + (t.readUInt8() << 7) - 8192, e;
            default:
              throw `Unrecognised MIDI event type: ` + c
          }
        }
      }
      var o
    }

    function a(e) {
      this.buffer = e, this.bufferLen = this.buffer.length, this.pos = 0
    }
    a.prototype.eof = function() {
      return this.pos >= this.bufferLen
    }, a.prototype.readUInt8 = function() {
      var e = this.buffer[this.pos];
      return this.pos += 1, e
    }, a.prototype.readInt8 = function() {
      var e = this.readUInt8();
      return e & 128 ? e - 256 : e
    }, a.prototype.readUInt16 = function() {
      var e = this.readUInt8(),
        t = this.readUInt8();
      return (e << 8) + t
    }, a.prototype.readInt16 = function() {
      var e = this.readUInt16();
      return e & 32768 ? e - 65536 : e
    }, a.prototype.readUInt24 = function() {
      var e = this.readUInt8(),
        t = this.readUInt8(),
        n = this.readUInt8();
      return (e << 16) + (t << 8) + n
    }, a.prototype.readInt24 = function() {
      var e = this.readUInt24();
      return e & 8388608 ? e - 16777216 : e
    }, a.prototype.readUInt32 = function() {
      var e = this.readUInt8(),
        t = this.readUInt8(),
        n = this.readUInt8(),
        r = this.readUInt8();
      return (e << 24) + (t << 16) + (n << 8) + r
    }, a.prototype.readBytes = function(e) {
      var t = this.buffer.slice(this.pos, this.pos + e);
      return this.pos += e, t
    }, a.prototype.readString = function(e) {
      var t = this.readBytes(e);
      return String.fromCharCode.apply(null, t)
    }, a.prototype.readVarInt = function() {
      for (var e = 0; !this.eof();) {
        var t = this.readUInt8();
        if (t & 128) e += t & 127, e <<= 7;
        else return e + t
      }
      return e
    }, a.prototype.readChunk = function() {
      var e = this.readString(4),
        t = this.readUInt32();
      return {
        id: e,
        length: t,
        data: this.readBytes(t)
      }
    }, t.exports = n
  })),
  we = s(((e, t) => {
    function n(e, t) {
      if (typeof e != `object`) throw `Invalid MIDI data`;
      t ||= {};
      var n = e.header || {},
        a = e.tracks || [],
        s, c = a.length,
        l = new o;
      for (r(l, n, c), s = 0; s < c; s++) i(l, a[s], t);
      return l.buffer
    }

    function r(e, t, n) {
      var r = t.format == null ? 1 : t.format,
        i = 128;
      t.timeDivision ? i = t.timeDivision : t.ticksPerFrame && t.framesPerSecond ? i = -(t.framesPerSecond & 255) << 8 | t.ticksPerFrame & 255 : t.ticksPerBeat && (i = t.ticksPerBeat & 32767);
      var a = new o;
      a.writeUInt16(r), a.writeUInt16(n), a.writeUInt16(i), e.writeChunk(`MThd`, a.buffer)
    }

    function i(e, t, n) {
      var r = new o,
        i, s = t.length,
        c = null;
      for (i = 0; i < s; i++)(n.running === !1 || !n.running && !t[i].running) && (c = null), c = a(r, t[i], c, n.useByte9ForNoteOff);
      e.writeChunk(`MTrk`, r.buffer)
    }

    function a(e, t, n, r) {
      var i = t.type,
        a = t.deltaTime,
        o = t.text || ``,
        s = t.data || [],
        c = null;
      switch (e.writeVarInt(a), i) {
        case `sequenceNumber`:
          e.writeUInt8(255), e.writeUInt8(0), e.writeVarInt(2), e.writeUInt16(t.number);
          break;
        case `text`:
          e.writeUInt8(255), e.writeUInt8(1), e.writeVarInt(o.length), e.writeString(o);
          break;
        case `copyrightNotice`:
          e.writeUInt8(255), e.writeUInt8(2), e.writeVarInt(o.length), e.writeString(o);
          break;
        case `trackName`:
          e.writeUInt8(255), e.writeUInt8(3), e.writeVarInt(o.length), e.writeString(o);
          break;
        case `instrumentName`:
          e.writeUInt8(255), e.writeUInt8(4), e.writeVarInt(o.length), e.writeString(o);
          break;
        case `lyrics`:
          e.writeUInt8(255), e.writeUInt8(5), e.writeVarInt(o.length), e.writeString(o);
          break;
        case `marker`:
          e.writeUInt8(255), e.writeUInt8(6), e.writeVarInt(o.length), e.writeString(o);
          break;
        case `cuePoint`:
          e.writeUInt8(255), e.writeUInt8(7), e.writeVarInt(o.length), e.writeString(o);
          break;
        case `channelPrefix`:
          e.writeUInt8(255), e.writeUInt8(32), e.writeVarInt(1), e.writeUInt8(t.channel);
          break;
        case `portPrefix`:
          e.writeUInt8(255), e.writeUInt8(33), e.writeVarInt(1), e.writeUInt8(t.port);
          break;
        case `endOfTrack`:
          e.writeUInt8(255), e.writeUInt8(47), e.writeVarInt(0);
          break;
        case `setTempo`:
          e.writeUInt8(255), e.writeUInt8(81), e.writeVarInt(3), e.writeUInt24(t.microsecondsPerBeat);
          break;
        case `smpteOffset`:
          e.writeUInt8(255), e.writeUInt8(84), e.writeVarInt(5);
          var l = t.hour & 31 | {
            24: 0,
            25: 32,
            29: 64,
            30: 96
          } [t.frameRate];
          e.writeUInt8(l), e.writeUInt8(t.min), e.writeUInt8(t.sec), e.writeUInt8(t.frame), e.writeUInt8(t.subFrame);
          break;
        case `timeSignature`:
          e.writeUInt8(255), e.writeUInt8(88), e.writeVarInt(4), e.writeUInt8(t.numerator);
          var u = Math.floor(Math.log(t.denominator) / Math.LN2) & 255;
          e.writeUInt8(u), e.writeUInt8(t.metronome), e.writeUInt8(t.thirtyseconds || 8);
          break;
        case `keySignature`:
          e.writeUInt8(255), e.writeUInt8(89), e.writeVarInt(2), e.writeInt8(t.key), e.writeUInt8(t.scale);
          break;
        case `sequencerSpecific`:
          e.writeUInt8(255), e.writeUInt8(127), e.writeVarInt(s.length), e.writeBytes(s);
          break;
        case `unknownMeta`:
          t.metatypeByte != null && (e.writeUInt8(255), e.writeUInt8(t.metatypeByte), e.writeVarInt(s.length), e.writeBytes(s));
          break;
        case `sysEx`:
          e.writeUInt8(240), e.writeVarInt(s.length), e.writeBytes(s);
          break;
        case `endSysEx`:
          e.writeUInt8(247), e.writeVarInt(s.length), e.writeBytes(s);
          break;
        case `noteOff`:
          c = (r !== !1 && t.byte9 || r && t.velocity == 0 ? 144 : 128) | t.channel, c !== n && e.writeUInt8(c), e.writeUInt8(t.noteNumber), e.writeUInt8(t.velocity);
          break;
        case `noteOn`:
          c = 144 | t.channel, c !== n && e.writeUInt8(c), e.writeUInt8(t.noteNumber), e.writeUInt8(t.velocity);
          break;
        case `noteAftertouch`:
          c = 160 | t.channel, c !== n && e.writeUInt8(c), e.writeUInt8(t.noteNumber), e.writeUInt8(t.amount);
          break;
        case `controller`:
          c = 176 | t.channel, c !== n && e.writeUInt8(c), e.writeUInt8(t.controllerType), e.writeUInt8(t.value);
          break;
        case `programChange`:
          c = 192 | t.channel, c !== n && e.writeUInt8(c), e.writeUInt8(t.programNumber);
          break;
        case `channelAftertouch`:
          c = 208 | t.channel, c !== n && e.writeUInt8(c), e.writeUInt8(t.amount);
          break;
        case `pitchBend`:
          c = 224 | t.channel, c !== n && e.writeUInt8(c);
          var d = 8192 + t.value,
            f = d & 127,
            p = d >> 7 & 127;
          e.writeUInt8(f), e.writeUInt8(p);
          break;
        default:
          throw `Unrecognized event type: ` + i
      }
      return c
    }

    function o() {
      this.buffer = []
    }
    o.prototype.writeUInt8 = function(e) {
      this.buffer.push(e & 255)
    }, o.prototype.writeInt8 = o.prototype.writeUInt8, o.prototype.writeUInt16 = function(e) {
      var t = e >> 8 & 255,
        n = e & 255;
      this.writeUInt8(t), this.writeUInt8(n)
    }, o.prototype.writeInt16 = o.prototype.writeUInt16, o.prototype.writeUInt24 = function(e) {
      var t = e >> 16 & 255,
        n = e >> 8 & 255,
        r = e & 255;
      this.writeUInt8(t), this.writeUInt8(n), this.writeUInt8(r)
    }, o.prototype.writeInt24 = o.prototype.writeUInt24, o.prototype.writeUInt32 = function(e) {
      var t = e >> 24 & 255,
        n = e >> 16 & 255,
        r = e >> 8 & 255,
        i = e & 255;
      this.writeUInt8(t), this.writeUInt8(n), this.writeUInt8(r), this.writeUInt8(i)
    }, o.prototype.writeInt32 = o.prototype.writeUInt32, o.prototype.writeBytes = function(e) {
      this.buffer = this.buffer.concat(Array.prototype.slice.call(e, 0))
    }, o.prototype.writeString = function(e) {
      var t, n = e.length,
        r = [];
      for (t = 0; t < n; t++) r.push(e.codePointAt(t));
      this.writeBytes(r)
    }, o.prototype.writeVarInt = function(e) {
      if (e < 0) throw `Cannot write negative variable-length integer`;
      if (e <= 127) this.writeUInt8(e);
      else {
        var t = e,
          n = [];
        for (n.push(t & 127), t >>= 7; t;) {
          var r = t & 127 | 128;
          n.push(r), t >>= 7
        }
        this.writeBytes(n.reverse())
      }
    }, o.prototype.writeChunk = function(e, t) {
      this.writeString(e), this.writeUInt32(t.length), this.writeBytes(t)
    }, t.exports = n
  })),
  Te = s((e => {
    e.parseMidi = Ce(), e.writeMidi = we()
  })),
  Ee = s((e => {
    Object.defineProperty(e, `__esModule`, {
      value: !0
    }), e.insert = e.search = void 0;

    function t(e, t, n) {
      n === void 0 && (n = `ticks`);
      var r = 0,
        i = e.length,
        a = i;
      if (i > 0 && e[i - 1][n] <= t) return i - 1;
      for (; r < a;) {
        var o = Math.floor(r + (a - r) / 2),
          s = e[o],
          c = e[o + 1];
        if (s[n] === t) {
          for (var l = o; l < e.length; l++) e[l][n] === t && (o = l);
          return o
        } else if (s[n] < t && c[n] > t) return o;
        else s[n] > t ? a = o : s[n] < t && (r = o + 1)
      }
      return -1
    }
    e.search = t;

    function n(e, n, r) {
      if (r === void 0 && (r = `ticks`), e.length) {
        var i = t(e, n[r], r);
        e.splice(i + 1, 0, n)
      } else e.push(n)
    }
    e.insert = n
  })),
  De = s((e => {
    Object.defineProperty(e, `__esModule`, {
      value: !0
    }), e.Header = e.keySignatureKeys = void 0;
    var t = Ee(),
      n = new WeakMap;
    e.keySignatureKeys = [`Cb`, `Gb`, `Db`, `Ab`, `Eb`, `Bb`, `F`, `C`, `G`, `D`, `A`, `E`, `B`, `F#`, `C#`], e.Header = function() {
      function r(t) {
        var r = this;
        if (this.tempos = [], this.timeSignatures = [], this.keySignatures = [], this.meta = [], this.name = ``, n.set(this, 480), t) {
          n.set(this, t.header.ticksPerBeat), t.tracks.forEach(function(t) {
            t.forEach(function(t) {
              t.meta && (t.type === `timeSignature` ? r.timeSignatures.push({
                ticks: t.absoluteTime,
                timeSignature: [t.numerator, t.denominator]
              }) : t.type === `setTempo` ? r.tempos.push({
                bpm: 6e7 / t.microsecondsPerBeat,
                ticks: t.absoluteTime
              }) : t.type === `keySignature` && r.keySignatures.push({
                key: e.keySignatureKeys[t.key + 7],
                scale: t.scale === 0 ? `major` : `minor`,
                ticks: t.absoluteTime
              }))
            })
          });
          var i = 0;
          t.tracks[0].forEach(function(e) {
            i += e.deltaTime, e.meta && (e.type === `trackName` ? r.name = e.text : (e.type === `text` || e.type === `cuePoint` || e.type === `marker` || e.type === `lyrics`) && r.meta.push({
              text: e.text,
              ticks: i,
              type: e.type
            }))
          }), this.update()
        }
      }
      return r.prototype.update = function() {
        var e = this,
          t = 0,
          n = 0;
        this.tempos.sort(function(e, t) {
          return e.ticks - t.ticks
        }), this.tempos.forEach(function(r, i) {
          var a = i > 0 ? e.tempos[i - 1].bpm : e.tempos[0].bpm,
            o = r.ticks / e.ppq - n;
          r.time = 60 / a * o + t, t = r.time, n += o
        }), this.timeSignatures.sort(function(e, t) {
          return e.ticks - t.ticks
        }), this.timeSignatures.forEach(function(t, n) {
          var r = n > 0 ? e.timeSignatures[n - 1] : e.timeSignatures[0],
            i = (t.ticks - r.ticks) / e.ppq / r.timeSignature[0] / (r.timeSignature[1] / 4);
          r.measures = r.measures || 0, t.measures = i + r.measures
        })
      }, r.prototype.ticksToSeconds = function(e) {
        var n = (0, t.search)(this.tempos, e);
        if (n !== -1) {
          var r = this.tempos[n],
            i = r.time,
            a = (e - r.ticks) / this.ppq;
          return i + 60 / r.bpm * a
        } else return 60 / 120 * (e / this.ppq)
      }, r.prototype.ticksToMeasures = function(e) {
        var n = (0, t.search)(this.timeSignatures, e);
        if (n !== -1) {
          var r = this.timeSignatures[n],
            i = (e - r.ticks) / this.ppq;
          return r.measures + i / (r.timeSignature[0] / r.timeSignature[1]) / 4
        } else return e / this.ppq / 4
      }, Object.defineProperty(r.prototype, `ppq`, {
        get: function() {
          return n.get(this)
        },
        enumerable: !1,
        configurable: !0
      }), r.prototype.secondsToTicks = function(e) {
        var n = (0, t.search)(this.tempos, e, `time`);
        if (n !== -1) {
          var r = this.tempos[n],
            i = (e - r.time) / (60 / r.bpm);
          return Math.round(r.ticks + i * this.ppq)
        } else {
          var a = e / (60 / 120);
          return Math.round(a * this.ppq)
        }
      }, r.prototype.toJSON = function() {
        return {
          keySignatures: this.keySignatures,
          meta: this.meta,
          name: this.name,
          ppq: this.ppq,
          tempos: this.tempos.map(function(e) {
            return {
              bpm: e.bpm,
              ticks: e.ticks
            }
          }),
          timeSignatures: this.timeSignatures
        }
      }, r.prototype.fromJSON = function(e) {
        this.name = e.name, this.tempos = e.tempos.map(function(e) {
          return Object.assign({}, e)
        }), this.timeSignatures = e.timeSignatures.map(function(e) {
          return Object.assign({}, e)
        }), this.keySignatures = e.keySignatures.map(function(e) {
          return Object.assign({}, e)
        }), this.meta = e.meta.map(function(e) {
          return Object.assign({}, e)
        }), n.set(this, e.ppq), this.update()
      }, r.prototype.setTempo = function(e) {
        this.tempos = [{
          bpm: e,
          ticks: 0
        }], this.update()
      }, r
    }()
  })),
  Oe = s((e => {
    Object.defineProperty(e, `__esModule`, {
      value: !0
    }), e.ControlChange = e.controlChangeIds = e.controlChangeNames = void 0, e.controlChangeNames = {
      1: `modulationWheel`,
      2: `breath`,
      4: `footController`,
      5: `portamentoTime`,
      7: `volume`,
      8: `balance`,
      10: `pan`,
      64: `sustain`,
      65: `portamentoTime`,
      66: `sostenuto`,
      67: `softPedal`,
      68: `legatoFootswitch`,
      84: `portamentoControl`
    }, e.controlChangeIds = Object.keys(e.controlChangeNames).reduce(function(t, n) {
      return t[e.controlChangeNames[n]] = n, t
    }, {});
    var t = new WeakMap,
      n = new WeakMap;
    e.ControlChange = function() {
      function r(e, r) {
        t.set(this, r), n.set(this, e.controllerType), this.ticks = e.absoluteTime, this.value = e.value
      }
      return Object.defineProperty(r.prototype, `number`, {
        get: function() {
          return n.get(this)
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, `name`, {
        get: function() {
          return e.controlChangeNames[this.number] ? e.controlChangeNames[this.number] : null
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(r.prototype, `time`, {
        get: function() {
          return t.get(this).ticksToSeconds(this.ticks)
        },
        set: function(e) {
          this.ticks = t.get(this).secondsToTicks(e)
        },
        enumerable: !1,
        configurable: !0
      }), r.prototype.toJSON = function() {
        return {
          number: this.number,
          ticks: this.ticks,
          time: this.time,
          value: this.value
        }
      }, r
    }()
  })),
  ke = s((e => {
    Object.defineProperty(e, `__esModule`, {
      value: !0
    }), e.createControlChanges = void 0;
    var t = Oe();

    function n() {
      return new Proxy({}, {
        get: function(e, n) {
          if (e[n]) return e[n];
          if (t.controlChangeIds.hasOwnProperty(n)) return e[t.controlChangeIds[n]]
        },
        set: function(e, n, r) {
          return t.controlChangeIds.hasOwnProperty(n) ? e[t.controlChangeIds[n]] = r : e[n] = r, !0
        }
      })
    }
    e.createControlChanges = n
  })),
  Ae = s((e => {
    Object.defineProperty(e, `__esModule`, {
      value: !0
    }), e.PitchBend = void 0;
    var t = new WeakMap;
    e.PitchBend = function() {
      function e(e, n) {
        t.set(this, n), this.ticks = e.absoluteTime, this.value = e.value
      }
      return Object.defineProperty(e.prototype, `time`, {
        get: function() {
          return t.get(this).ticksToSeconds(this.ticks)
        },
        set: function(e) {
          this.ticks = t.get(this).secondsToTicks(e)
        },
        enumerable: !1,
        configurable: !0
      }), e.prototype.toJSON = function() {
        return {
          ticks: this.ticks,
          time: this.time,
          value: this.value
        }
      }, e
    }()
  })),
  je = s((e => {
    Object.defineProperty(e, `__esModule`, {
      value: !0
    }), e.DrumKitByPatchID = e.InstrumentFamilyByID = e.instrumentByPatchID = void 0, e.instrumentByPatchID = `acoustic grand piano.bright acoustic piano.electric grand piano.honky-tonk piano.electric piano 1.electric piano 2.harpsichord.clavi.celesta.glockenspiel.music box.vibraphone.marimba.xylophone.tubular bells.dulcimer.drawbar organ.percussive organ.rock organ.church organ.reed organ.accordion.harmonica.tango accordion.acoustic guitar (nylon).acoustic guitar (steel).electric guitar (jazz).electric guitar (clean).electric guitar (muted).overdriven guitar.distortion guitar.guitar harmonics.acoustic bass.electric bass (finger).electric bass (pick).fretless bass.slap bass 1.slap bass 2.synth bass 1.synth bass 2.violin.viola.cello.contrabass.tremolo strings.pizzicato strings.orchestral harp.timpani.string ensemble 1.string ensemble 2.synthstrings 1.synthstrings 2.choir aahs.voice oohs.synth voice.orchestra hit.trumpet.trombone.tuba.muted trumpet.french horn.brass section.synthbrass 1.synthbrass 2.soprano sax.alto sax.tenor sax.baritone sax.oboe.english horn.bassoon.clarinet.piccolo.flute.recorder.pan flute.blown bottle.shakuhachi.whistle.ocarina.lead 1 (square).lead 2 (sawtooth).lead 3 (calliope).lead 4 (chiff).lead 5 (charang).lead 6 (voice).lead 7 (fifths).lead 8 (bass + lead).pad 1 (new age).pad 2 (warm).pad 3 (polysynth).pad 4 (choir).pad 5 (bowed).pad 6 (metallic).pad 7 (halo).pad 8 (sweep).fx 1 (rain).fx 2 (soundtrack).fx 3 (crystal).fx 4 (atmosphere).fx 5 (brightness).fx 6 (goblins).fx 7 (echoes).fx 8 (sci-fi).sitar.banjo.shamisen.koto.kalimba.bag pipe.fiddle.shanai.tinkle bell.agogo.steel drums.woodblock.taiko drum.melodic tom.synth drum.reverse cymbal.guitar fret noise.breath noise.seashore.bird tweet.telephone ring.helicopter.applause.gunshot`.split(`.`), e.InstrumentFamilyByID = [`piano`, `chromatic percussion`, `organ`, `guitar`, `bass`, `strings`, `ensemble`, `brass`, `reed`, `pipe`, `synth lead`, `synth pad`, `synth effects`, `world`, `percussive`, `sound effects`], e.DrumKitByPatchID = {
      0: `standard kit`,
      8: `room kit`,
      16: `power kit`,
      24: `electronic kit`,
      25: `tr-808 kit`,
      32: `jazz kit`,
      40: `brush kit`,
      48: `orchestra kit`,
      56: `sound fx kit`
    }
  })),
  Me = s((e => {
    Object.defineProperty(e, `__esModule`, {
      value: !0
    }), e.Instrument = void 0;
    var t = je(),
      n = new WeakMap;
    e.Instrument = function() {
      function e(e, t) {
        if (this.number = 0, n.set(this, t), this.number = 0, e) {
          var r = e.find(function(e) {
            return e.type === `programChange`
          });
          r && (this.number = r.programNumber)
        }
      }
      return Object.defineProperty(e.prototype, `name`, {
        get: function() {
          return this.percussion ? t.DrumKitByPatchID[this.number] : t.instrumentByPatchID[this.number]
        },
        set: function(e) {
          var n = t.instrumentByPatchID.indexOf(e);
          n !== -1 && (this.number = n)
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, `family`, {
        get: function() {
          return this.percussion ? `drums` : t.InstrumentFamilyByID[Math.floor(this.number / 8)]
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, `percussion`, {
        get: function() {
          return n.get(this).channel === 9
        },
        enumerable: !1,
        configurable: !0
      }), e.prototype.toJSON = function() {
        return {
          family: this.family,
          number: this.number,
          name: this.name
        }
      }, e.prototype.fromJSON = function(e) {
        this.number = e.number
      }, e
    }()
  })),
  Ne = s((e => {
    Object.defineProperty(e, `__esModule`, {
      value: !0
    }), e.Note = void 0;

    function t(e) {
      var t = Math.floor(e / 12) - 1;
      return n(e) + t.toString()
    }

    function n(e) {
      return [`C`, `C#`, `D`, `D#`, `E`, `F`, `F#`, `G`, `G#`, `A`, `A#`, `B`][e % 12]
    }

    function r(e) {
      return [`C`, `C#`, `D`, `D#`, `E`, `F`, `F#`, `G`, `G#`, `A`, `A#`, `B`].indexOf(e)
    }
    var i = function() {
        var e = /^([a-g]{1}(?:b|#|x|bb)?)(-?[0-9]+)/i,
          t = {
            cbb: -2,
            cb: -1,
            c: 0,
            "c#": 1,
            cx: 2,
            dbb: 0,
            db: 1,
            d: 2,
            "d#": 3,
            dx: 4,
            ebb: 2,
            eb: 3,
            e: 4,
            "e#": 5,
            ex: 6,
            fbb: 3,
            fb: 4,
            f: 5,
            "f#": 6,
            fx: 7,
            gbb: 5,
            gb: 6,
            g: 7,
            "g#": 8,
            gx: 9,
            abb: 7,
            ab: 8,
            a: 9,
            "a#": 10,
            ax: 11,
            bbb: 9,
            bb: 10,
            b: 11,
            "b#": 12,
            bx: 13
          };
        return function(n) {
          var r = e.exec(n),
            i = r[1],
            a = r[2];
          return t[i.toLowerCase()] + (parseInt(a, 10) + 1) * 12
        }
      }(),
      a = new WeakMap;
    e.Note = function() {
      function e(e, t, n) {
        a.set(this, n), this.midi = e.midi, this.velocity = e.velocity, this.noteOffVelocity = t.velocity, this.ticks = e.ticks, this.durationTicks = t.ticks - e.ticks
      }
      return Object.defineProperty(e.prototype, `name`, {
        get: function() {
          return t(this.midi)
        },
        set: function(e) {
          this.midi = i(e)
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, `octave`, {
        get: function() {
          return Math.floor(this.midi / 12) - 1
        },
        set: function(e) {
          var t = e - this.octave;
          this.midi += t * 12
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, `pitch`, {
        get: function() {
          return n(this.midi)
        },
        set: function(e) {
          this.midi = 12 * (this.octave + 1) + r(e)
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, `duration`, {
        get: function() {
          var e = a.get(this);
          return e.ticksToSeconds(this.ticks + this.durationTicks) - e.ticksToSeconds(this.ticks)
        },
        set: function(e) {
          this.durationTicks = a.get(this).secondsToTicks(this.time + e) - this.ticks
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, `time`, {
        get: function() {
          return a.get(this).ticksToSeconds(this.ticks)
        },
        set: function(e) {
          this.ticks = a.get(this).secondsToTicks(e)
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, `bars`, {
        get: function() {
          return a.get(this).ticksToMeasures(this.ticks)
        },
        enumerable: !1,
        configurable: !0
      }), e.prototype.toJSON = function() {
        return {
          duration: this.duration,
          durationTicks: this.durationTicks,
          midi: this.midi,
          name: this.name,
          ticks: this.ticks,
          time: this.time,
          velocity: this.velocity
        }
      }, e
    }()
  })),
  Pe = s((e => {
    Object.defineProperty(e, `__esModule`, {
      value: !0
    }), e.Track = void 0;
    var t = Ee(),
      n = Oe(),
      r = ke(),
      i = Ae(),
      a = Me(),
      o = Ne(),
      s = new WeakMap;
    e.Track = function() {
      function e(e, t) {
        var n = this;
        if (this.name = ``, this.notes = [], this.controlChanges = (0, r.createControlChanges)(), this.pitchBends = [], s.set(this, t), e) {
          var i = e.find(function(e) {
            return e.type === `trackName`
          });
          this.name = i ? i.text : ``
        }
        if (this.instrument = new a.Instrument(e, this), this.channel = 0, e) {
          for (var o = e.filter(function(e) {
              return e.type === `noteOn`
            }), c = e.filter(function(e) {
              return e.type === `noteOff`
            }), l = function() {
              var e = o.shift();
              u.channel = e.channel;
              var t = c.findIndex(function(t) {
                return t.noteNumber === e.noteNumber && t.absoluteTime >= e.absoluteTime
              });
              if (t !== -1) {
                var n = c.splice(t, 1)[0];
                u.addNote({
                  durationTicks: n.absoluteTime - e.absoluteTime,
                  midi: e.noteNumber,
                  noteOffVelocity: n.velocity / 127,
                  ticks: e.absoluteTime,
                  velocity: e.velocity / 127
                })
              }
            }, u = this; o.length;) l();
          e.filter(function(e) {
            return e.type === `controller`
          }).forEach(function(e) {
            n.addCC({
              number: e.controllerType,
              ticks: e.absoluteTime,
              value: e.value / 127
            })
          }), e.filter(function(e) {
            return e.type === `pitchBend`
          }).forEach(function(e) {
            n.addPitchBend({
              ticks: e.absoluteTime,
              value: e.value / 2 ** 13
            })
          });
          var d = e.find(function(e) {
            return e.type === `endOfTrack`
          });
          this.endOfTrackTicks = d === void 0 ? void 0 : d.absoluteTime
        }
      }
      return e.prototype.addNote = function(e) {
        var n = s.get(this),
          r = new o.Note({
            midi: 0,
            ticks: 0,
            velocity: 1
          }, {
            ticks: 0,
            velocity: 0
          }, n);
        return Object.assign(r, e), (0, t.insert)(this.notes, r, `ticks`), this
      }, e.prototype.addCC = function(e) {
        var r = s.get(this),
          i = new n.ControlChange({
            controllerType: e.number
          }, r);
        return delete e.number, Object.assign(i, e), Array.isArray(this.controlChanges[i.number]) || (this.controlChanges[i.number] = []), (0, t.insert)(this.controlChanges[i.number], i, `ticks`), this
      }, e.prototype.addPitchBend = function(e) {
        var n = s.get(this),
          r = new i.PitchBend({}, n);
        return Object.assign(r, e), (0, t.insert)(this.pitchBends, r, `ticks`), this
      }, Object.defineProperty(e.prototype, `duration`, {
        get: function() {
          if (!this.notes.length) return 0;
          for (var e = this.notes[this.notes.length - 1].time + this.notes[this.notes.length - 1].duration, t = 0; t < this.notes.length - 1; t++) {
            var n = this.notes[t].time + this.notes[t].duration;
            e < n && (e = n)
          }
          return e
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, `durationTicks`, {
        get: function() {
          if (!this.notes.length) return 0;
          for (var e = this.notes[this.notes.length - 1].ticks + this.notes[this.notes.length - 1].durationTicks, t = 0; t < this.notes.length - 1; t++) {
            var n = this.notes[t].ticks + this.notes[t].durationTicks;
            e < n && (e = n)
          }
          return e
        },
        enumerable: !1,
        configurable: !0
      }), e.prototype.fromJSON = function(e) {
        var t = this;
        for (var n in this.name = e.name, this.channel = e.channel, this.instrument = new a.Instrument(void 0, this), this.instrument.fromJSON(e.instrument), e.endOfTrackTicks !== void 0 && (this.endOfTrackTicks = e.endOfTrackTicks), e.controlChanges) e.controlChanges[n] && e.controlChanges[n].forEach(function(e) {
          t.addCC({
            number: e.number,
            ticks: e.ticks,
            value: e.value
          })
        });
        e.notes.forEach(function(e) {
          t.addNote({
            durationTicks: e.durationTicks,
            midi: e.midi,
            ticks: e.ticks,
            velocity: e.velocity
          })
        })
      }, e.prototype.toJSON = function() {
        for (var e = {}, t = 0; t < 127; t++) this.controlChanges.hasOwnProperty(t) && (e[t] = this.controlChanges[t].map(function(e) {
          return e.toJSON()
        }));
        var n = {
          channel: this.channel,
          controlChanges: e,
          pitchBends: this.pitchBends.map(function(e) {
            return e.toJSON()
          }),
          instrument: this.instrument.toJSON(),
          name: this.name,
          notes: this.notes.map(function(e) {
            return e.toJSON()
          })
        };
        return this.endOfTrackTicks !== void 0 && (n.endOfTrackTicks = this.endOfTrackTicks), n
      }, e
    }()
  })),
  Fe = c({
    flatten: () => Ie
  });

function Ie(e) {
  var t = [];
  return Le(e, t), t
}

function Le(e, t) {
  for (var n = 0; n < e.length; n++) {
    var r = e[n];
    Array.isArray(r) ? Le(r, t) : t.push(r)
  }
}
var Re = o((() => {})),
  ze = s((e => {
    var t = e && e.__spreadArray || function(e, t, n) {
      if (n || arguments.length === 2)
        for (var r = 0, i = t.length, a; r < i; r++)(a || !(r in t)) && (a ||= Array.prototype.slice.call(t, 0, r), a[r] = t[r]);
      return e.concat(a || Array.prototype.slice.call(t))
    };
    Object.defineProperty(e, `__esModule`, {
      value: !0
    }), e.encode = void 0;
    var n = Te(),
      r = De(),
      i = (Re(), d(Fe));

    function a(e, t) {
      return [{
        absoluteTime: e.ticks,
        channel: t,
        deltaTime: 0,
        noteNumber: e.midi,
        type: `noteOn`,
        velocity: Math.floor(e.velocity * 127)
      }, {
        absoluteTime: e.ticks + e.durationTicks,
        channel: t,
        deltaTime: 0,
        noteNumber: e.midi,
        type: `noteOff`,
        velocity: Math.floor(e.noteOffVelocity * 127)
      }]
    }

    function o(e) {
      return (0, i.flatten)(e.notes.map(function(t) {
        return a(t, e.channel)
      }))
    }

    function s(e, t) {
      return {
        absoluteTime: e.ticks,
        channel: t,
        controllerType: e.number,
        deltaTime: 0,
        type: `controller`,
        value: Math.floor(e.value * 127)
      }
    }

    function c(e) {
      for (var t = [], n = 0; n < 127; n++) e.controlChanges.hasOwnProperty(n) && e.controlChanges[n].forEach(function(n) {
        t.push(s(n, e.channel))
      });
      return t
    }

    function l(e, t) {
      return {
        absoluteTime: e.ticks,
        channel: t,
        deltaTime: 0,
        type: `pitchBend`,
        value: e.value
      }
    }

    function u(e) {
      var t = [];
      return e.pitchBends.forEach(function(n) {
        t.push(l(n, e.channel))
      }), t
    }

    function f(e) {
      return {
        absoluteTime: 0,
        channel: e.channel,
        deltaTime: 0,
        programNumber: e.instrument.number,
        type: `programChange`
      }
    }

    function p(e) {
      return {
        absoluteTime: 0,
        deltaTime: 0,
        meta: !0,
        text: e,
        type: `trackName`
      }
    }

    function m(e) {
      return {
        absoluteTime: e.ticks,
        deltaTime: 0,
        meta: !0,
        microsecondsPerBeat: Math.floor(6e7 / e.bpm),
        type: `setTempo`
      }
    }

    function h(e) {
      return {
        absoluteTime: e.ticks,
        deltaTime: 0,
        denominator: e.timeSignature[1],
        meta: !0,
        metronome: 24,
        numerator: e.timeSignature[0],
        thirtyseconds: 8,
        type: `timeSignature`
      }
    }

    function g(e) {
      var t = r.keySignatureKeys.indexOf(e.key);
      return {
        absoluteTime: e.ticks,
        deltaTime: 0,
        key: t + 7,
        meta: !0,
        scale: e.scale === `major` ? 0 : 1,
        type: `keySignature`
      }
    }

    function _(e) {
      return {
        absoluteTime: e.ticks,
        deltaTime: 0,
        meta: !0,
        text: e.text,
        type: e.type
      }
    }

    function v(e) {
      var r = {
        header: {
          format: 1,
          numTracks: e.tracks.length + 1,
          ticksPerBeat: e.header.ppq
        },
        tracks: t([t(t(t(t([{
          absoluteTime: 0,
          deltaTime: 0,
          meta: !0,
          text: e.header.name,
          type: `trackName`
        }], e.header.keySignatures.map(function(e) {
          return g(e)
        }), !0), e.header.meta.map(function(e) {
          return _(e)
        }), !0), e.header.tempos.map(function(e) {
          return m(e)
        }), !0), e.header.timeSignatures.map(function(e) {
          return h(e)
        }), !0)], e.tracks.map(function(e) {
          return t(t(t([p(e.name), f(e)], o(e), !0), c(e), !0), u(e), !0)
        }), !0)
      };
      return r.tracks = r.tracks.map(function(e) {
        e = e.sort(function(e, t) {
          return e.absoluteTime - t.absoluteTime
        });
        var t = 0;
        return e.forEach(function(e) {
          e.deltaTime = e.absoluteTime - t, t = e.absoluteTime, delete e.absoluteTime
        }), e.push({
          deltaTime: 0,
          meta: !0,
          type: `endOfTrack`
        }), e
      }), new Uint8Array((0, n.writeMidi)(r))
    }
    e.encode = v
  })),
  Be = s((e => {
    var t = e && e.__awaiter || function(e, t, n, r) {
        function i(e) {
          return e instanceof n ? e : new n(function(t) {
            t(e)
          })
        }
        return new(n ||= Promise)(function(n, a) {
          function o(e) {
            try {
              c(r.next(e))
            } catch (e) {
              a(e)
            }
          }

          function s(e) {
            try {
              c(r.throw(e))
            } catch (e) {
              a(e)
            }
          }

          function c(e) {
            e.done ? n(e.value) : i(e.value).then(o, s)
          }
          c((r = r.apply(e, t || [])).next())
        })
      },
      n = e && e.__generator || function(e, t) {
        var n = {
            label: 0,
            sent: function() {
              if (a[0] & 1) throw a[1];
              return a[1]
            },
            trys: [],
            ops: []
          },
          r, i, a, o;
        return o = {
          next: s(0),
          throw: s(1),
          return: s(2)
        }, typeof Symbol == `function` && (o[Symbol.iterator] = function() {
          return this
        }), o;

        function s(e) {
          return function(t) {
            return c([e, t])
          }
        }

        function c(o) {
          if (r) throw TypeError(`Generator is already executing.`);
          for (; n;) try {
            if (r = 1, i && (a = o[0] & 2 ? i.return : o[0] ? i.throw || ((a = i.return) && a.call(i), 0) : i.next) && !(a = a.call(i, o[1])).done) return a;
            switch (i = 0, a && (o = [o[0] & 2, a.value]), o[0]) {
              case 0:
              case 1:
                a = o;
                break;
              case 4:
                return n.label++, {
                  value: o[1],
                  done: !1
                };
              case 5:
                n.label++, i = o[1], o = [0];
                continue;
              case 7:
                o = n.ops.pop(), n.trys.pop();
                continue;
              default:
                if ((a = n.trys, !(a = a.length > 0 && a[a.length - 1])) && (o[0] === 6 || o[0] === 2)) {
                  n = 0;
                  continue
                }
                if (o[0] === 3 && (!a || o[1] > a[0] && o[1] < a[3])) {
                  n.label = o[1];
                  break
                }
                if (o[0] === 6 && n.label < a[1]) {
                  n.label = a[1], a = o;
                  break
                }
                if (a && n.label < a[2]) {
                  n.label = a[2], n.ops.push(o);
                  break
                }
                a[2] && n.ops.pop(), n.trys.pop();
                continue
            }
            o = t.call(e, n)
          } catch (e) {
            o = [6, e], i = 0
          } finally {
            r = a = 0
          }
          if (o[0] & 5) throw o[1];
          return {
            value: o[0] ? o[1] : void 0,
            done: !0
          }
        }
      };
    Object.defineProperty(e, `__esModule`, {
      value: !0
    }), e.Header = e.Track = e.Midi = void 0;
    var r = Te(),
      i = De(),
      a = Pe(),
      o = ze();
    e.Midi = function() {
      function e(e) {
        var t = this,
          n = null;
        if (e) {
          var o = e instanceof ArrayBuffer ? new Uint8Array(e) : e;
          n = (0, r.parseMidi)(o), n.tracks.forEach(function(e) {
            var t = 0;
            e.forEach(function(e) {
              t += e.deltaTime, e.absoluteTime = t
            })
          }), n.tracks = l(n.tracks)
        }
        this.header = new i.Header(n), this.tracks = [], e && (this.tracks = n.tracks.map(function(e) {
          return new a.Track(e, t.header)
        }), n.header.format === 1 && this.tracks[0].duration === 0 && this.tracks.shift())
      }
      return e.fromUrl = function(r) {
        return t(this, void 0, void 0, function() {
          var t, i;
          return n(this, function(n) {
            switch (n.label) {
              case 0:
                return [4, fetch(r)];
              case 1:
                return t = n.sent(), t.ok ? [4, t.arrayBuffer()] : [3, 3];
              case 2:
                return i = n.sent(), [2, new e(i)];
              case 3:
                throw Error(`Could not load '${r}'`)
            }
          })
        })
      }, Object.defineProperty(e.prototype, `name`, {
        get: function() {
          return this.header.name
        },
        set: function(e) {
          this.header.name = e
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, `duration`, {
        get: function() {
          var e = this.tracks.map(function(e) {
            return e.duration
          });
          return Math.max.apply(Math, e)
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(e.prototype, `durationTicks`, {
        get: function() {
          var e = this.tracks.map(function(e) {
            return e.durationTicks
          });
          return Math.max.apply(Math, e)
        },
        enumerable: !1,
        configurable: !0
      }), e.prototype.addTrack = function() {
        var e = new a.Track(void 0, this.header);
        return this.tracks.push(e), e
      }, e.prototype.toArray = function() {
        return (0, o.encode)(this)
      }, e.prototype.toJSON = function() {
        return {
          header: this.header.toJSON(),
          tracks: this.tracks.map(function(e) {
            return e.toJSON()
          })
        }
      }, e.prototype.fromJSON = function(e) {
        var t = this;
        this.header = new i.Header, this.header.fromJSON(e.header), this.tracks = e.tracks.map(function(e) {
          var n = new a.Track(void 0, t.header);
          return n.fromJSON(e), n
        })
      }, e.prototype.clone = function() {
        var t = new e;
        return t.fromJSON(this.toJSON()), t
      }, e
    }();
    var s = Pe();
    Object.defineProperty(e, `Track`, {
      enumerable: !0,
      get: function() {
        return s.Track
      }
    });
    var c = De();
    Object.defineProperty(e, `Header`, {
      enumerable: !0,
      get: function() {
        return c.Header
      }
    });

    function l(e) {
      for (var t = [], n = 0; n < e.length; n++)
        for (var r = t.length, i = new Map, a = Array(16).fill(0), o = 0, s = e[n]; o < s.length; o++) {
          var c = s[o],
            l = r,
            u = c.channel;
          if (u !== void 0) {
            c.type === `programChange` && (a[u] = c.programNumber);
            var d = `${a[u]} ${u}`;
            i.has(d) ? l = i.get(d) : (l = r + i.size, i.set(d, l))
          }
          t[l] || t.push([]), t[l].push(c)
        }
      return t
    }
  }))();

function Ve(e, t) {
  let n = new Be.Midi;
  return n.header.setTempo(e), t.forEach(e => {
    let t = n.addTrack();
    t.name = e.name, e.notes.forEach(e => t.addNote({
      midi: e.pitch,
      ticks: e.start * n.header.ppq,
      durationTicks: e.duration * n.header.ppq,
      velocity: e.velocity
    }))
  }), new Uint8Array(n.toArray())
}

function He(e, t, n) {
  let r = Ve(t, n),
    i = new Blob([r], {
      type: `audio/midi`
    }),
    a = document.createElement(`a`);
  return a.href = URL.createObjectURL(i), a.download = `${e.toLowerCase().replace(/[^a-z0-9]+/g,`-`)}.mid`, a.style.display = `none`, document.body.appendChild(a), a.click(), a.remove(), window.setTimeout(() => URL.revokeObjectURL(a.href), 1e4), r
}
var Ue = `15.1.22`,
  We = s(((e, t) => {
    function n(e) {
      if (Array.isArray(e)) return e
    }
    t.exports = n, t.exports.__esModule = !0, t.exports.default = t.exports
  })),
  Ge = s(((e, t) => {
    function n(e, t) {
      var n = e == null ? null : typeof Symbol < `u` && e[Symbol.iterator] || e[`@@iterator`];
      if (n != null) {
        var r, i, a, o, s = [],
          c = !0,
          l = !1;
        try {
          if (a = (n = n.call(e)).next, t === 0) {
            if (Object(n) !== n) return;
            c = !1
          } else
            for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
        } catch (e) {
          l = !0, i = e
        } finally {
          try {
            if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return
          } finally {
            if (l) throw i
          }
        }
        return s
      }
    }
    t.exports = n, t.exports.__esModule = !0, t.exports.default = t.exports
  })),
  Ke = s(((e, t) => {
    function n(e, t) {
      (t == null || t > e.length) && (t = e.length);
      for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
      return r
    }
    t.exports = n, t.exports.__esModule = !0, t.exports.default = t.exports
  })),
  qe = s(((e, t) => {
    var n = Ke();

    function r(e, t) {
      if (e) {
        if (typeof e == `string`) return n(e, t);
        var r = {}.toString.call(e).slice(8, -1);
        return r === `Object` && e.constructor && (r = e.constructor.name), r === `Map` || r === `Set` ? Array.from(e) : r === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? n(e, t) : void 0
      }
    }
    t.exports = r, t.exports.__esModule = !0, t.exports.default = t.exports
  })),
  Je = s(((e, t) => {
    function n() {
      throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
    }
    t.exports = n, t.exports.__esModule = !0, t.exports.default = t.exports
  })),
  Ye = s(((e, t) => {
    var n = We(),
      r = Ge(),
      i = qe(),
      a = Je();

    function o(e, t) {
      return n(e) || r(e, t) || i(e, t) || a()
    }
    t.exports = o, t.exports.__esModule = !0, t.exports.default = t.exports
  })),
  Xe = s(((e, t) => {
    function n(e, t) {
      if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`)
    }
    t.exports = n, t.exports.__esModule = !0, t.exports.default = t.exports
  })),
  Ze = s(((e, t) => {
    function n(e) {
      "@babel/helpers - typeof";
      return t.exports = n = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function(e) {
        return typeof e
      } : function(e) {
        return e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype ? `symbol` : typeof e
      }, t.exports.__esModule = !0, t.exports.default = t.exports, n(e)
    }
    t.exports = n, t.exports.__esModule = !0, t.exports.default = t.exports
  })),
  Qe = s(((e, t) => {
    var n = Ze().default;

    function r(e, t) {
      if (n(e) != `object` || !e) return e;
      var r = e[Symbol.toPrimitive];
      if (r !== void 0) {
        var i = r.call(e, t || `default`);
        if (n(i) != `object`) return i;
        throw TypeError(`@@toPrimitive must return a primitive value.`)
      }
      return (t === `string` ? String : Number)(e)
    }
    t.exports = r, t.exports.__esModule = !0, t.exports.default = t.exports
  })),
  $e = s(((e, t) => {
    var n = Ze().default,
      r = Qe();

    function i(e) {
      var t = r(e, `string`);
      return n(t) == `symbol` ? t : t + ``
    }
    t.exports = i, t.exports.__esModule = !0, t.exports.default = t.exports
  })),
  et = s(((e, t) => {
    var n = $e();

    function r(e, t) {
      for (var r = 0; r < t.length; r++) {
        var i = t[r];
        i.enumerable = i.enumerable || !1, i.configurable = !0, `value` in i && (i.writable = !0), Object.defineProperty(e, n(i.key), i)
      }
    }

    function i(e, t, n) {
      return t && r(e.prototype, t), n && r(e, n), Object.defineProperty(e, `prototype`, {
        writable: !1
      }), e
    }
    t.exports = i, t.exports.__esModule = !0, t.exports.default = t.exports
  })),
  tt = s(((e, t) => {
    (function(n, r) {
      typeof e == `object` && t !== void 0 ? r(e, Ye(), Xe(), et()) : typeof define == `function` && define.amd ? define([`exports`, `@babel/runtime/helpers/slicedToArray`, `@babel/runtime/helpers/classCallCheck`, `@babel/runtime/helpers/createClass`], r) : (n = typeof globalThis < `u` ? globalThis : n || self, r(n.automationEvents = {}, n._slicedToArray, n._classCallCheck, n._createClass))
    })(e, (function(e, t, n, r) {
      var i = function(e, t, n) {
          return {
            endTime: t,
            insertTime: n,
            type: `exponentialRampToValue`,
            value: e
          }
        },
        a = function(e, t, n) {
          return {
            endTime: t,
            insertTime: n,
            type: `linearRampToValue`,
            value: e
          }
        },
        o = function(e, t) {
          return {
            startTime: t,
            type: `setValue`,
            value: e
          }
        },
        s = function(e, t, n) {
          return {
            duration: n,
            startTime: t,
            type: `setValueCurve`,
            values: e
          }
        },
        c = function(e, t, n) {
          var r = n.startTime,
            i = n.target,
            a = n.timeConstant;
          return i + (t - i) * Math.exp((r - e) / a)
        },
        l = function(e) {
          return e.type === `exponentialRampToValue`
        },
        u = function(e) {
          return e.type === `linearRampToValue`
        },
        d = function(e) {
          return l(e) || u(e)
        },
        f = function(e) {
          return e.type === `setValue`
        },
        p = function(e) {
          return e.type === `setValueCurve`
        },
        m = function(e, t, n, r) {
          var i = e[t];
          return i === void 0 ? r : d(i) || f(i) ? i.value : p(i) ? i.values[i.values.length - 1] : c(n, m(e, t - 1, i.startTime, r), i)
        },
        h = function(e, t, n, r, i) {
          return n === void 0 ? [r.insertTime, i] : d(n) ? [n.endTime, n.value] : f(n) ? [n.startTime, n.value] : p(n) ? [n.startTime + n.duration, n.values[n.values.length - 1]] : [n.startTime, m(e, t - 1, n.startTime, i)]
        },
        g = function(e) {
          return e.type === `cancelAndHold`
        },
        _ = function(e) {
          return e.type === `cancelScheduledValues`
        },
        v = function(e) {
          return g(e) || _(e) ? e.cancelTime : l(e) || u(e) ? e.endTime : e.startTime
        },
        y = function(e, t, n, r) {
          var i = r.endTime,
            a = r.value;
          return n === a ? a : 0 < n && 0 < a || n < 0 && a < 0 ? n * (a / n) ** +((e - t) / (i - t)) : e < i ? n : a
        },
        b = function(e, t, n, r) {
          var i = r.endTime,
            a = r.value;
          return n + (e - t) / (i - t) * (a - n)
        },
        x = function(e, t) {
          var n = Math.floor(t);
          if (n === t) return e[n];
          var r = Math.ceil(t);
          return (1 - (t - n)) * e[n] + (1 - (r - t)) * e[r]
        },
        S = function(e, t) {
          var n = t.duration,
            r = t.startTime,
            i = t.values;
          return x(i, (e - r) / n * (i.length - 1))
        },
        C = function(e, t, n) {
          for (var r = e.length, i = Math.max(1, Math.floor(n / t * r)) + 1, a = e instanceof Float32Array ? new Float32Array(i) : e.slice(0, i), o = 0; o < i; o += 1) a[o] = x(e, o / (i - 1) * n / t * (r - 1));
          return a
        },
        w = function(e) {
          return e.type === `setTarget`
        };
      e.AutomationEventList = function() {
        function e(t) {
          n(this, e), this._automationEvents = [], this._currenTime = 0, this._defaultValue = t
        }
        return r(e, [{
          key: Symbol.iterator,
          value: function() {
            return this._automationEvents[Symbol.iterator]()
          }
        }, {
          key: `add`,
          value: function(e) {
            var t = v(e);
            if (g(e) || _(e)) {
              var n = this._automationEvents.findIndex(function(n) {
                  return _(e) && p(n) ? n.startTime + n.duration >= t : v(n) >= t
                }),
                r = this._automationEvents[n];
              if (n !== -1 && (this._automationEvents = this._automationEvents.slice(0, n)), g(e)) {
                var c = this._automationEvents[this._automationEvents.length - 1];
                if (r !== void 0 && d(r)) {
                  if (c !== void 0 && w(c)) throw Error(`The internal list is malformed.`);
                  var f = c === void 0 ? r.insertTime : p(c) ? c.startTime + c.duration : v(c),
                    m = c === void 0 ? this._defaultValue : p(c) ? c.values[c.values.length - 1] : c.value,
                    h = l(r) ? y(t, f, m, r) : b(t, f, m, r),
                    x = l(r) ? i(h, t, this._currenTime) : a(h, t, this._currenTime);
                  this._automationEvents.push(x)
                }
                if (c !== void 0 && w(c) && this._automationEvents.push(o(this.getValue(t), t)), c !== void 0 && p(c) && c.startTime + c.duration > t) {
                  var S = t - c.startTime;
                  this._automationEvents[this._automationEvents.length - 1] = s(C(c.values, c.duration, S), c.startTime, S)
                }
              }
            } else {
              var T = this._automationEvents.findIndex(function(e) {
                  return v(e) > t
                }),
                E = T === -1 ? this._automationEvents[this._automationEvents.length - 1] : this._automationEvents[T - 1];
              if (E !== void 0 && p(E) && v(E) + E.duration > t) return !1;
              var D = l(e) ? i(e.value, e.endTime, this._currenTime) : u(e) ? a(e.value, t, this._currenTime) : e;
              if (T === -1) this._automationEvents.push(D);
              else {
                if (p(e) && t + e.duration > v(this._automationEvents[T])) return !1;
                this._automationEvents.splice(T, 0, D)
              }
            }
            return !0
          }
        }, {
          key: `flush`,
          value: function(e) {
            var t = this._automationEvents.findIndex(function(t) {
              return v(t) > e
            });
            if (t > 1) {
              var n = this._automationEvents.slice(t - 1),
                r = n[0];
              w(r) && n.unshift(o(m(this._automationEvents, t - 2, r.startTime, this._defaultValue), r.startTime)), this._automationEvents = n
            }
          }
        }, {
          key: `getValue`,
          value: function(e) {
            if (this._automationEvents.length === 0) return this._defaultValue;
            var n = this._automationEvents.findIndex(function(t) {
                return v(t) > e
              }),
              r = this._automationEvents[n],
              i = (n === -1 ? this._automationEvents.length : n) - 1,
              a = this._automationEvents[i];
            if (a !== void 0 && w(a) && (r === void 0 || !d(r) || r.insertTime > e)) return c(e, m(this._automationEvents, i - 1, a.startTime, this._defaultValue), a);
            if (a !== void 0 && f(a) && (r === void 0 || !d(r))) return a.value;
            if (a !== void 0 && p(a) && (r === void 0 || !d(r) || a.startTime + a.duration > e)) return e < a.startTime + a.duration ? S(e, a) : a.values[a.values.length - 1];
            if (a !== void 0 && d(a) && (r === void 0 || !d(r))) return a.value;
            if (r !== void 0 && l(r)) {
              var o = t(h(this._automationEvents, i, a, r, this._defaultValue), 2),
                s = o[0],
                g = o[1];
              return y(e, s, g, r)
            }
            if (r !== void 0 && u(r)) {
              var _ = t(h(this._automationEvents, i, a, r, this._defaultValue), 2),
                x = _[0],
                C = _[1];
              return b(e, x, C, r)
            }
            return this._defaultValue
          }
        }])
      }(), e.createCancelAndHoldAutomationEvent = function(e) {
        return {
          cancelTime: e,
          type: `cancelAndHold`
        }
      }, e.createCancelScheduledValuesAutomationEvent = function(e) {
        return {
          cancelTime: e,
          type: `cancelScheduledValues`
        }
      }, e.createExponentialRampToValueAutomationEvent = function(e, t) {
        return {
          endTime: t,
          type: `exponentialRampToValue`,
          value: e
        }
      }, e.createLinearRampToValueAutomationEvent = function(e, t) {
        return {
          endTime: t,
          type: `linearRampToValue`,
          value: e
        }
      }, e.createSetTargetAutomationEvent = function(e, t, n) {
        return {
          startTime: t,
          target: e,
          timeConstant: n,
          type: `setTarget`
        }
      }, e.createSetValueAutomationEvent = o, e.createSetValueCurveAutomationEvent = s
    }))
  }))(),
  nt = () => new DOMException(``, `AbortError`),
  rt = e => (t, n, [r, i, a], o) => {
    e(t[i], [n, r, a], e => e[0] === n && e[1] === r, o)
  },
  it = e => (t, n, r) => {
    let i = [];
    for (let e = 0; e < r.numberOfInputs; e += 1) i.push(new Set);
    e.set(t, {
      activeInputs: i,
      outputs: new Set,
      passiveInputs: new WeakMap,
      renderer: n
    })
  },
  at = e => (t, n) => {
    e.set(t, {
      activeInputs: new Set,
      passiveInputs: new WeakMap,
      renderer: n
    })
  },
  ot = new WeakSet,
  st = new WeakMap,
  ct = new WeakMap,
  lt = new WeakMap,
  ut = new WeakMap,
  dt = new WeakMap,
  ft = new WeakMap,
  pt = new WeakMap,
  mt = new WeakMap,
  ht = new WeakMap,
  gt = {
    construct() {
      return gt
    }
  },
  _t = e => {
    try {
      new new Proxy(e, gt)
    } catch {
      return !1
    }
    return !0
  },
  vt = /^import(?:(?:[\s]+[\w]+|(?:[\s]+[\w]+[\s]*,)?[\s]*\{[\s]*[\w]+(?:[\s]+as[\s]+[\w]+)?(?:[\s]*,[\s]*[\w]+(?:[\s]+as[\s]+[\w]+)?)*[\s]*}|(?:[\s]+[\w]+[\s]*,)?[\s]*\*[\s]+as[\s]+[\w]+)[\s]+from)?(?:[\s]*)("([^"\\]|\\.)+"|'([^'\\]|\\.)+')(?:[\s]*);?/,
  yt = (e, t) => {
    let n = [],
      r = e.replace(/^[\s]+/, ``),
      i = r.match(vt);
    for (; i !== null;) {
      let e = i[1].slice(1, -1),
        a = i[0].replace(/([\s]+)?;?$/, ``).replace(e, new URL(e, t).toString());
      n.push(a), r = r.slice(i[0].length).replace(/^[\s]+/, ``), i = r.match(vt)
    }
    return [n.join(`;`), r]
  },
  bt = e => {
    if (e !== void 0 && !Array.isArray(e)) throw TypeError(`The parameterDescriptors property of given value for processorCtor is not an array.`)
  },
  xt = e => {
    if (!_t(e)) throw TypeError(`The given value for processorCtor should be a constructor.`);
    if (e.prototype === null || typeof e.prototype != `object`) throw TypeError(`The given value for processorCtor should have a prototype.`)
  },
  St = (e, t, n, r, i, a, o, s, c, l, u, d, f) => {
    let p = 0;
    return (m, h, g = {
      credentials: `omit`
    }) => {
      let _ = u.get(m);
      if (_ !== void 0 && _.has(h)) return Promise.resolve();
      let v = l.get(m);
      if (v !== void 0) {
        let e = v.get(h);
        if (e !== void 0) return e
      }
      let y = a(m),
        b = y.audioWorklet === void 0 ? i(h).then(([e, t]) => {
          let [r, i] = yt(e, t);
          return n(`${r};((a,b)=>{(a[b]=a[b]||[]).push((AudioWorkletProcessor,global,registerProcessor,sampleRate,self,window)=>{${i}
})})(window,'_AWGS')`)
        }).then(() => {
          let e = f._AWGS.pop();
          if (e === void 0) throw SyntaxError();
          r(y.currentTime, y.sampleRate, () => e(class {}, void 0, (e, n) => {
            if (e.trim() === ``) throw t();
            let r = mt.get(y);
            if (r !== void 0) {
              if (r.has(e)) throw t();
              xt(n), bt(n.parameterDescriptors), r.set(e, n)
            } else xt(n), bt(n.parameterDescriptors), mt.set(y, new Map([
              [e, n]
            ]))
          }, y.sampleRate, void 0, void 0))
        }) : Promise.all([i(h), Promise.resolve(e(d, d))]).then(([
          [e, t], n
        ]) => {
          let r = p + 1;
          p = r;
          let [i, a] = yt(e, t), l = `${i};((AudioWorkletProcessor,registerProcessor)=>{${a}
})(${n?`AudioWorkletProcessor`:`class extends AudioWorkletProcessor {__b=new WeakSet();constructor(){super();(p=>p.postMessage=(q=>(m,t)=>q.call(p,m,t?t.filter(u=>!this.__b.has(u)):t))(p.postMessage))(this.port)}}`},(n,p)=>registerProcessor(n,class extends p{${n?``:`__c = (a) => a.forEach(e=>this.__b.add(e.buffer));`}process(i,o,p){${n?``:`i.forEach(this.__c);o.forEach(this.__c);this.__c(Object.values(p));`}return super.process(i.map(j=>j.some(k=>k.length===0)?[]:j),o,p)}}));registerProcessor('__sac${r}',class extends AudioWorkletProcessor{process(){return !1}})`, u = new Blob([l], {
            type: `application/javascript; charset=utf-8`
          }), d = URL.createObjectURL(u);
          return y.audioWorklet.addModule(d, g).then(() => {
            if (s(y)) return y;
            let e = o(y);
            return e.audioWorklet.addModule(d, g).then(() => e)
          }).then(e => {
            if (c === null) throw SyntaxError();
            try {
              new c(e, `__sac${r}`)
            } catch {
              throw SyntaxError()
            }
          }).finally(() => URL.revokeObjectURL(d))
        });
      return v === void 0 ? l.set(m, new Map([
        [h, b]
      ])) : v.set(h, b), b.then(() => {
        let e = u.get(m);
        e === void 0 ? u.set(m, new Set([h])) : e.add(h)
      }).finally(() => {
        let e = l.get(m);
        e !== void 0 && e.delete(h)
      }), b
    }
  },
  Ct = (e, t) => {
    let n = e.get(t);
    if (n === void 0) throw Error(`A value with the given key could not be found.`);
    return n
  },
  wt = (e, t) => {
    let n = Array.from(e).filter(t);
    if (n.length > 1) throw Error(`More than one element was found.`);
    if (n.length === 0) throw Error(`No element was found.`);
    let [r] = n;
    return e.delete(r), r
  },
  Tt = (e, t, n, r) => {
    let i = Ct(e, t),
      a = wt(i, e => e[0] === n && e[1] === r);
    return i.size === 0 && e.delete(t), a
  },
  Et = e => Ct(ft, e),
  Dt = e => {
    if (ot.has(e)) throw Error(`The AudioNode is already stored.`);
    ot.add(e), Et(e).forEach(e => e(!0))
  },
  Ot = e => `port` in e,
  kt = e => {
    if (!ot.has(e)) throw Error(`The AudioNode is not stored.`);
    ot.delete(e), Et(e).forEach(e => e(!1))
  },
  At = (e, t) => {
    !Ot(e) && t.every(e => e.size === 0) && kt(e)
  },
  jt = (e, t, n, r, i, a, o, s, c, l, u, d, f) => {
    let p = new WeakMap;
    return (m, h, g, _, v) => {
      let {
        activeInputs: y,
        passiveInputs: b
      } = a(h), {
        outputs: x
      } = a(m), S = s(m), C = a => {
        let s = c(h),
          l = c(m);
        if (a) e(y, m, Tt(b, m, g, _), !1), !v && !d(m) && n(l, s, g, _), f(h) && Dt(h);
        else {
          t(b, _, r(y, m, g, _), !1), !v && !d(m) && i(l, s, g, _);
          let e = o(h);
          if (e === 0) u(h) && At(h, y);
          else {
            let t = p.get(h);
            t !== void 0 && clearTimeout(t), p.set(h, setTimeout(() => {
              u(h) && At(h, y)
            }, e * 1e3))
          }
        }
      };
      return l(x, [h, g, _], e => e[0] === h && e[1] === g && e[2] === _, !0) ? (S.add(C), u(m) ? e(y, m, [g, _, C], !0) : t(b, _, [m, g, C], !0), !0) : !1
    }
  },
  Mt = e => (t, n, [r, i, a], o) => {
    let s = t.get(r);
    s === void 0 ? t.set(r, new Set([
      [i, n, a]
    ])) : e(s, [i, n, a], e => e[0] === i && e[1] === n, o)
  },
  Nt = e => (t, n) => {
    let r = e(t, {
      channelCount: 1,
      channelCountMode: `explicit`,
      channelInterpretation: `discrete`,
      gain: 0
    });
    n.connect(r).connect(t.destination);
    let i = () => {
      n.removeEventListener(`ended`, i), n.disconnect(r), r.disconnect()
    };
    n.addEventListener(`ended`, i)
  },
  Pt = e => (t, n) => {
    e(t).add(n)
  },
  Ft = {
    channelCount: 2,
    channelCountMode: `max`,
    channelInterpretation: `speakers`,
    fftSize: 2048,
    maxDecibels: -30,
    minDecibels: -100,
    smoothingTimeConstant: .8
  },
  It = (e, t, n, r, i, a) => class extends e {
    constructor(e, n) {
      let o = i(e),
        s = r(o, {
          ...Ft,
          ...n
        }),
        c = a(o) ? t() : null;
      super(e, !1, s, c), this._nativeAnalyserNode = s
    }
    get fftSize() {
      return this._nativeAnalyserNode.fftSize
    }
    set fftSize(e) {
      this._nativeAnalyserNode.fftSize = e
    }
    get frequencyBinCount() {
      return this._nativeAnalyserNode.frequencyBinCount
    }
    get maxDecibels() {
      return this._nativeAnalyserNode.maxDecibels
    }
    set maxDecibels(e) {
      let t = this._nativeAnalyserNode.maxDecibels;
      if (this._nativeAnalyserNode.maxDecibels = e, !(e > this._nativeAnalyserNode.minDecibels)) throw this._nativeAnalyserNode.maxDecibels = t, n()
    }
    get minDecibels() {
      return this._nativeAnalyserNode.minDecibels
    }
    set minDecibels(e) {
      let t = this._nativeAnalyserNode.minDecibels;
      if (this._nativeAnalyserNode.minDecibels = e, !(this._nativeAnalyserNode.maxDecibels > e)) throw this._nativeAnalyserNode.minDecibels = t, n()
    }
    get smoothingTimeConstant() {
      return this._nativeAnalyserNode.smoothingTimeConstant
    }
    set smoothingTimeConstant(e) {
      this._nativeAnalyserNode.smoothingTimeConstant = e
    }
    getByteFrequencyData(e) {
      this._nativeAnalyserNode.getByteFrequencyData(e)
    }
    getByteTimeDomainData(e) {
      this._nativeAnalyserNode.getByteTimeDomainData(e)
    }
    getFloatFrequencyData(e) {
      this._nativeAnalyserNode.getFloatFrequencyData(e)
    }
    getFloatTimeDomainData(e) {
      this._nativeAnalyserNode.getFloatTimeDomainData(e)
    }
  },
  Lt = (e, t) => e.context === t,
  Rt = (e, t, n) => () => {
    let r = new WeakMap,
      i = async (i, a) => {
        let o = t(i);
        return Lt(o, a) || (o = e(a, {
          channelCount: o.channelCount,
          channelCountMode: o.channelCountMode,
          channelInterpretation: o.channelInterpretation,
          fftSize: o.fftSize,
          maxDecibels: o.maxDecibels,
          minDecibels: o.minDecibels,
          smoothingTimeConstant: o.smoothingTimeConstant
        })), r.set(a, o), await n(i, a, o), o
      };
    return {
      render(e, t) {
        let n = r.get(t);
        return n === void 0 ? i(e, t) : Promise.resolve(n)
      }
    }
  },
  zt = e => {
    try {
      e.copyToChannel(new Float32Array(1), 0, -1)
    } catch {
      return !1
    }
    return !0
  },
  Bt = () => new DOMException(``, `IndexSizeError`),
  Vt = e => {
    e.getChannelData = (t => n => {
      try {
        return t.call(e, n)
      } catch (e) {
        throw e.code === 12 ? Bt() : e
      }
    })(e.getChannelData)
  },
  Ht = {
    numberOfChannels: 1
  },
  Ut = (e, t, n, r, i, a, o, s) => {
    let c = null;
    return class l {
      constructor(l) {
        if (i === null) throw Error(`Missing the native OfflineAudioContext constructor.`);
        let {
          length: u,
          numberOfChannels: d,
          sampleRate: f
        } = {
          ...Ht,
          ...l
        };
        c === null && (c = new i(1, 1, 44100));
        let p = r !== null && t(a, a) ? new r({
          length: u,
          numberOfChannels: d,
          sampleRate: f
        }) : c.createBuffer(d, u, f);
        if (p.numberOfChannels === 0) throw n();
        return typeof p.copyFromChannel == `function` ? t(zt, () => zt(p)) || s(p) : (o(p), Vt(p)), e.add(p), p
      }
      static[Symbol.hasInstance](t) {
        return typeof t == `object` && !!t && Object.getPrototypeOf(t) === l.prototype || e.has(t)
      }
    }
  },
  Wt = -34028234663852886e22,
  Gt = -Wt,
  Kt = e => ot.has(e),
  qt = {
    buffer: null,
    channelCount: 2,
    channelCountMode: `max`,
    channelInterpretation: `speakers`,
    loop: !1,
    loopEnd: 0,
    loopStart: 0,
    playbackRate: 1
  },
  Jt = (e, t, n, r, i, a, o, s) => class extends e {
    constructor(e, r) {
      let s = a(e),
        c = {
          ...qt,
          ...r
        },
        l = i(s, c),
        u = o(s),
        d = u ? t() : null;
      super(e, !1, l, d), this._audioBufferSourceNodeRenderer = d, this._isBufferNullified = !1, this._isBufferSet = c.buffer !== null, this._nativeAudioBufferSourceNode = l, this._onended = null, this._playbackRate = n(this, u, l.playbackRate, Gt, Wt)
    }
    get buffer() {
      return this._isBufferNullified ? null : this._nativeAudioBufferSourceNode.buffer
    }
    set buffer(e) {
      if (this._nativeAudioBufferSourceNode.buffer = e, e !== null) {
        if (this._isBufferSet) throw r();
        this._isBufferSet = !0
      }
    }
    get loop() {
      return this._nativeAudioBufferSourceNode.loop
    }
    set loop(e) {
      this._nativeAudioBufferSourceNode.loop = e
    }
    get loopEnd() {
      return this._nativeAudioBufferSourceNode.loopEnd
    }
    set loopEnd(e) {
      this._nativeAudioBufferSourceNode.loopEnd = e
    }
    get loopStart() {
      return this._nativeAudioBufferSourceNode.loopStart
    }
    set loopStart(e) {
      this._nativeAudioBufferSourceNode.loopStart = e
    }
    get onended() {
      return this._onended
    }
    set onended(e) {
      let t = typeof e == `function` ? s(this, e) : null;
      this._nativeAudioBufferSourceNode.onended = t;
      let n = this._nativeAudioBufferSourceNode.onended;
      this._onended = n !== null && n === t ? e : n
    }
    get playbackRate() {
      return this._playbackRate
    }
    start(e = 0, t = 0, n) {
      if (this._nativeAudioBufferSourceNode.start(e, t, n), this._audioBufferSourceNodeRenderer !== null && (this._audioBufferSourceNodeRenderer.start = n === void 0 ? [e, t] : [e, t, n]), this.context.state !== `closed`) {
        Dt(this);
        let e = () => {
          this._nativeAudioBufferSourceNode.removeEventListener(`ended`, e), Kt(this) && kt(this)
        };
        this._nativeAudioBufferSourceNode.addEventListener(`ended`, e)
      }
    }
    stop(e = 0) {
      this._nativeAudioBufferSourceNode.stop(e), this._audioBufferSourceNodeRenderer !== null && (this._audioBufferSourceNodeRenderer.stop = e)
    }
  },
  Yt = (e, t, n, r, i) => () => {
    let a = new WeakMap,
      o = null,
      s = null,
      c = async (c, l) => {
        let u = n(c),
          d = Lt(u, l);
        return d || (u = t(l, {
          buffer: u.buffer,
          channelCount: u.channelCount,
          channelCountMode: u.channelCountMode,
          channelInterpretation: u.channelInterpretation,
          loop: u.loop,
          loopEnd: u.loopEnd,
          loopStart: u.loopStart,
          playbackRate: u.playbackRate.value
        }), o !== null && u.start(...o), s !== null && u.stop(s)), a.set(l, u), d ? await e(l, c.playbackRate, u.playbackRate) : await r(l, c.playbackRate, u.playbackRate), await i(c, l, u), u
      };
    return {
      set start(e) {
        o = e
      },
      set stop(e) {
        s = e
      },
      render(e, t) {
        let n = a.get(t);
        return n === void 0 ? c(e, t) : Promise.resolve(n)
      }
    }
  },
  M = e => `playbackRate` in e,
  Xt = e => `frequency` in e && `gain` in e,
  Zt = e => `offset` in e,
  Qt = e => !(`frequency` in e) && `gain` in e,
  $t = e => `detune` in e && `frequency` in e && !(`gain` in e),
  en = e => `pan` in e,
  tn = e => Ct(st, e),
  nn = e => Ct(lt, e),
  rn = (e, t) => {
    let {
      activeInputs: n
    } = tn(e);
    n.forEach(n => n.forEach(([n]) => {
      t.includes(e) || rn(n, [...t, e])
    }));
    let r = M(e) ? [e.playbackRate] : Ot(e) ? Array.from(e.parameters.values()) : Xt(e) ? [e.Q, e.detune, e.frequency, e.gain] : Zt(e) ? [e.offset] : Qt(e) ? [e.gain] : $t(e) ? [e.detune, e.frequency] : en(e) ? [e.pan] : [];
    for (let e of r) {
      let n = nn(e);
      n !== void 0 && n.activeInputs.forEach(([e]) => rn(e, t))
    }
    Kt(e) && kt(e)
  },
  an = e => {
    rn(e.destination, [])
  },
  on = e => e === void 0 || typeof e == `number` || typeof e == `string` && (e === `balanced` || e === `interactive` || e === `playback`),
  sn = (e, t, n, r, i, a, o, s, c) => class extends e {
    constructor(e = {}) {
      if (c === null) throw Error(`Missing the native AudioContext constructor.`);
      let t;
      try {
        t = new c(e)
      } catch (e) {
        throw e.code === 12 && e.message === `sampleRate is not in range` ? n() : e
      }
      if (t === null) throw r();
      if (!on(e.latencyHint)) throw TypeError(`The provided value '${e.latencyHint}' is not a valid enum value of type AudioContextLatencyCategory.`);
      if (e.sampleRate !== void 0 && t.sampleRate !== e.sampleRate) throw n();
      super(t, 2);
      let {
        latencyHint: i
      } = e, {
        sampleRate: a
      } = t;
      if (this._baseLatency = typeof t.baseLatency == `number` ? t.baseLatency : i === `balanced` ? 512 / a : i === `interactive` || i === void 0 ? 256 / a : i === `playback` ? 1024 / a : Math.max(2, Math.min(128, Math.round(i * a / 128))) * 128 / a, this._nativeAudioContext = t, c.name === `webkitAudioContext` ? (this._nativeGainNode = t.createGain(), this._nativeOscillatorNode = t.createOscillator(), this._nativeGainNode.gain.value = 1e-37, this._nativeOscillatorNode.connect(this._nativeGainNode).connect(t.destination), this._nativeOscillatorNode.start()) : (this._nativeGainNode = null, this._nativeOscillatorNode = null), this._state = null, t.state === `running`) {
        this._state = `suspended`;
        let e = () => {
          this._state === `suspended` && (this._state = null), t.removeEventListener(`statechange`, e)
        };
        t.addEventListener(`statechange`, e)
      }
    }
    get baseLatency() {
      return this._baseLatency
    }
    get state() {
      return this._state === null ? this._nativeAudioContext.state : this._state
    }
    close() {
      return this.state === `closed` ? this._nativeAudioContext.close().then(() => {
        throw t()
      }) : (this._state === `suspended` && (this._state = null), this._nativeAudioContext.close().then(() => {
        this._nativeGainNode !== null && this._nativeOscillatorNode !== null && (this._nativeOscillatorNode.stop(), this._nativeGainNode.disconnect(), this._nativeOscillatorNode.disconnect()), an(this)
      }))
    }
    createMediaElementSource(e) {
      return new i(this, {
        mediaElement: e
      })
    }
    createMediaStreamDestination() {
      return new a(this)
    }
    createMediaStreamSource(e) {
      return new o(this, {
        mediaStream: e
      })
    }
    createMediaStreamTrackSource(e) {
      return new s(this, {
        mediaStreamTrack: e
      })
    }
    resume() {
      return this._state === `suspended` ? new Promise((e, t) => {
        let n = () => {
          this._nativeAudioContext.removeEventListener(`statechange`, n), this._nativeAudioContext.state === `running` ? e() : this.resume().then(e, t)
        };
        this._nativeAudioContext.addEventListener(`statechange`, n)
      }) : this._nativeAudioContext.resume().catch(e => {
        throw e === void 0 || e.code === 15 ? t() : e
      })
    }
    suspend() {
      return this._nativeAudioContext.suspend().catch(e => {
        throw e === void 0 ? t() : e
      })
    }
  },
  cn = (e, t, n, r, i, a, o, s) => class extends e {
    constructor(e, n) {
      let r = a(e),
        c = o(r),
        l = i(r, n, c),
        u = c ? t(s) : null;
      super(e, !1, l, u), this._isNodeOfNativeOfflineAudioContext = c, this._nativeAudioDestinationNode = l
    }
    get channelCount() {
      return this._nativeAudioDestinationNode.channelCount
    }
    set channelCount(e) {
      if (this._isNodeOfNativeOfflineAudioContext) throw r();
      if (e > this._nativeAudioDestinationNode.maxChannelCount) throw n();
      this._nativeAudioDestinationNode.channelCount = e
    }
    get channelCountMode() {
      return this._nativeAudioDestinationNode.channelCountMode
    }
    set channelCountMode(e) {
      if (this._isNodeOfNativeOfflineAudioContext) throw r();
      this._nativeAudioDestinationNode.channelCountMode = e
    }
    get maxChannelCount() {
      return this._nativeAudioDestinationNode.maxChannelCount
    }
  },
  ln = e => {
    let t = new WeakMap,
      n = async (n, r) => {
        let i = r.destination;
        return t.set(r, i), await e(n, r, i), i
      };
    return {
      render(e, r) {
        let i = t.get(r);
        return i === void 0 ? n(e, r) : Promise.resolve(i)
      }
    }
  },
  un = (e, t, n, r, i, a, o, s) => (c, l) => {
    let u = l.listener,
      {
        forwardX: d,
        forwardY: f,
        forwardZ: p,
        positionX: m,
        positionY: h,
        positionZ: g,
        upX: _,
        upY: v,
        upZ: y
      } = u.forwardX === void 0 ? (() => {
        let d = new Float32Array(1),
          f = t(l, {
            channelCount: 1,
            channelCountMode: `explicit`,
            channelInterpretation: `speakers`,
            numberOfInputs: 9
          }),
          p = o(l),
          m = !1,
          h = [0, 0, -1, 0, 1, 0],
          g = [0, 0, 0],
          _ = () => {
            if (m) return;
            m = !0;
            let e = r(l, 256, 9, 0);
            e.onaudioprocess = ({
              inputBuffer: e
            }) => {
              let t = [a(e, d, 0), a(e, d, 1), a(e, d, 2), a(e, d, 3), a(e, d, 4), a(e, d, 5)];
              t.some((e, t) => e !== h[t]) && (u.setOrientation(...t), h = t);
              let n = [a(e, d, 6), a(e, d, 7), a(e, d, 8)];
              n.some((e, t) => e !== g[t]) && (u.setPosition(...n), g = n)
            }, f.connect(e)
          },
          v = e => t => {
            t !== h[e] && (h[e] = t, u.setOrientation(...h))
          },
          y = e => t => {
            t !== g[e] && (g[e] = t, u.setPosition(...g))
          },
          b = (t, r, a) => {
            let o = n(l, {
              channelCount: 1,
              channelCountMode: `explicit`,
              channelInterpretation: `discrete`,
              offset: r
            });
            o.connect(f, 0, t), o.start(), Object.defineProperty(o.offset, `defaultValue`, {
              get() {
                return r
              }
            });
            let u = e({
              context: c
            }, p, o.offset, Gt, Wt);
            return s(u, `value`, e => () => e.call(u), e => t => {
              try {
                e.call(u, t)
              } catch (e) {
                if (e.code !== 9) throw e
              }
              _(), p && a(t)
            }), u.cancelAndHoldAtTime = (e => p ? () => {
              throw i()
            } : (...t) => {
              let n = e.apply(u, t);
              return _(), n
            })(u.cancelAndHoldAtTime), u.cancelScheduledValues = (e => p ? () => {
              throw i()
            } : (...t) => {
              let n = e.apply(u, t);
              return _(), n
            })(u.cancelScheduledValues), u.exponentialRampToValueAtTime = (e => p ? () => {
              throw i()
            } : (...t) => {
              let n = e.apply(u, t);
              return _(), n
            })(u.exponentialRampToValueAtTime), u.linearRampToValueAtTime = (e => p ? () => {
              throw i()
            } : (...t) => {
              let n = e.apply(u, t);
              return _(), n
            })(u.linearRampToValueAtTime), u.setTargetAtTime = (e => p ? () => {
              throw i()
            } : (...t) => {
              let n = e.apply(u, t);
              return _(), n
            })(u.setTargetAtTime), u.setValueAtTime = (e => p ? () => {
              throw i()
            } : (...t) => {
              let n = e.apply(u, t);
              return _(), n
            })(u.setValueAtTime), u.setValueCurveAtTime = (e => p ? () => {
              throw i()
            } : (...t) => {
              let n = e.apply(u, t);
              return _(), n
            })(u.setValueCurveAtTime), u
          };
        return {
          forwardX: b(0, 0, v(0)),
          forwardY: b(1, 0, v(1)),
          forwardZ: b(2, -1, v(2)),
          positionX: b(6, 0, y(0)),
          positionY: b(7, 0, y(1)),
          positionZ: b(8, 0, y(2)),
          upX: b(3, 0, v(3)),
          upY: b(4, 1, v(4)),
          upZ: b(5, 0, v(5))
        }
      })() : u;
    return {
      get forwardX() {
        return d
      },
      get forwardY() {
        return f
      },
      get forwardZ() {
        return p
      },
      get positionX() {
        return m
      },
      get positionY() {
        return h
      },
      get positionZ() {
        return g
      },
      get upX() {
        return _
      },
      get upY() {
        return v
      },
      get upZ() {
        return y
      }
    }
  },
  dn = e => `context` in e,
  fn = e => dn(e[0]),
  pn = (e, t, n, r) => {
    for (let t of e)
      if (n(t)) {
        if (r) return !1;
        throw Error(`The set contains at least one similar element.`)
      } return e.add(t), !0
  },
  mn = (e, t, [n, r], i) => {
    pn(e, [t, n, r], e => e[0] === t && e[1] === n, i)
  },
  hn = (e, [t, n, r], i) => {
    let a = e.get(t);
    a === void 0 ? e.set(t, new Set([
      [n, r]
    ])) : pn(a, [n, r], e => e[0] === n, i)
  },
  gn = e => `inputs` in e,
  _n = (e, t, n, r) => {
    if (gn(t)) {
      let i = t.inputs[r];
      return e.connect(i, n, 0), [i, n, 0]
    }
    return e.connect(t, n, r), [t, n, r]
  },
  vn = (e, t, n) => {
    for (let r of e)
      if (r[0] === t && r[1] === n) return e.delete(r), r;
    return null
  },
  yn = (e, t, n) => wt(e, e => e[0] === t && e[1] === n),
  bn = (e, t) => {
    if (!Et(e).delete(t)) throw Error(`Missing the expected event listener.`)
  },
  xn = (e, t, n) => {
    let r = Ct(e, t),
      i = wt(r, e => e[0] === n);
    return r.size === 0 && e.delete(t), i
  },
  Sn = (e, t, n, r) => {
    gn(t) ? e.disconnect(t.inputs[r], n, 0) : e.disconnect(t, n, r)
  },
  N = e => Ct(ct, e),
  Cn = e => Ct(ut, e),
  wn = e => pt.has(e),
  Tn = e => !ot.has(e),
  En = (e, t) => new Promise(n => {
    if (t !== null) n(!0);
    else {
      let t = e.createScriptProcessor(256, 1, 1),
        r = e.createGain(),
        i = e.createBuffer(1, 2, 44100),
        a = i.getChannelData(0);
      a[0] = 1, a[1] = 1;
      let o = e.createBufferSource();
      o.buffer = i, o.loop = !0, o.connect(t).connect(e.destination), o.connect(r), o.disconnect(r), t.onaudioprocess = r => {
        let i = r.inputBuffer.getChannelData(0);
        Array.prototype.some.call(i, e => e === 1) ? n(!0) : n(!1), o.stop(), t.onaudioprocess = null, o.disconnect(t), t.disconnect(e.destination)
      }, o.start()
    }
  }),
  Dn = (e, t) => {
    let n = new Map;
    for (let t of e)
      for (let e of t) {
        let t = n.get(e);
        n.set(e, t === void 0 ? 1 : t + 1)
      }
    n.forEach((e, n) => t(n, e))
  },
  On = e => `context` in e,
  kn = e => {
    let t = new Map;
    e.connect = (e => (n, r = 0, i = 0) => {
      let a = On(n) ? e(n, r, i) : e(n, r),
        o = t.get(n);
      return o === void 0 ? t.set(n, [{
        input: i,
        output: r
      }]) : o.every(e => e.input !== i || e.output !== r) && o.push({
        input: i,
        output: r
      }), a
    })(e.connect.bind(e)), e.disconnect = (n => (r, i, a) => {
      if (n.apply(e), r === void 0) t.clear();
      else if (typeof r == `number`)
        for (let [e, n] of t) {
          let i = n.filter(e => e.output !== r);
          i.length === 0 ? t.delete(e) : t.set(e, i)
        } else if (t.has(r))
          if (i === void 0) t.delete(r);
          else {
            let e = t.get(r);
            if (e !== void 0) {
              let n = e.filter(e => e.output !== i && (e.input !== a || a === void 0));
              n.length === 0 ? t.delete(r) : t.set(r, n)
            }
          } for (let [n, r] of t) r.forEach(t => {
        On(n) ? e.connect(n, t.output, t.input) : e.connect(n, t.output)
      })
    })(e.disconnect)
  },
  An = (e, t, n, r) => {
    let {
      activeInputs: i,
      passiveInputs: a
    } = nn(t), {
      outputs: o
    } = tn(e), s = Et(e), c = o => {
      let s = N(e),
        c = Cn(t);
      o ? (mn(i, e, xn(a, e, n), !1), !r && !wn(e) && s.connect(c, n)) : (hn(a, yn(i, e, n), !1), !r && !wn(e) && s.disconnect(c, n))
    };
    return pn(o, [t, n], e => e[0] === t && e[1] === n, !0) ? (s.add(c), Kt(e) ? mn(i, e, [n, c], !0) : hn(a, [e, n, c], !0), !0) : !1
  },
  jn = (e, t, n, r) => {
    let {
      activeInputs: i,
      passiveInputs: a
    } = tn(t), o = vn(i[r], e, n);
    return o === null ? [Tt(a, e, n, r)[2], !1] : [o[2], !0]
  },
  Mn = (e, t, n) => {
    let {
      activeInputs: r,
      passiveInputs: i
    } = nn(t), a = vn(r, e, n);
    return a === null ? [xn(i, e, n)[1], !1] : [a[2], !0]
  },
  Nn = (e, t, n, r, i) => {
    let [a, o] = jn(e, n, r, i);
    if (a !== null && (bn(e, a), o && !t && !wn(e) && Sn(N(e), N(n), r, i)), Kt(n)) {
      let {
        activeInputs: e
      } = tn(n);
      At(n, e)
    }
  },
  Pn = (e, t, n, r) => {
    let [i, a] = Mn(e, n, r);
    i !== null && (bn(e, i), a && !t && !wn(e) && N(e).disconnect(Cn(n), r))
  },
  Fn = (e, t) => {
    let n = tn(e),
      r = [];
    for (let i of n.outputs) fn(i) ? Nn(e, t, ...i) : Pn(e, t, ...i), r.push(i[0]);
    return n.outputs.clear(), r
  },
  In = (e, t, n) => {
    let r = tn(e),
      i = [];
    for (let a of r.outputs) a[1] === n && (fn(a) ? Nn(e, t, ...a) : Pn(e, t, ...a), i.push(a[0]), r.outputs.delete(a));
    return i
  },
  Ln = (e, t, n, r, i) => {
    let a = tn(e);
    return Array.from(a.outputs).filter(e => e[0] === n && (r === void 0 || e[1] === r) && (i === void 0 || e[2] === i)).map(n => (fn(n) ? Nn(e, t, ...n) : Pn(e, t, ...n), a.outputs.delete(n), n[0]))
  },
  Rn = (e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h) => class extends l {
    constructor(t, r, i, a) {
      super(i), this._context = t, this._nativeAudioNode = i;
      let o = u(t);
      d(o) && !0 !== n(En, () => En(o, h)) && kn(i), ct.set(this, i), ft.set(this, new Set), t.state !== `closed` && r && Dt(this), e(this, a, i)
    }
    get channelCount() {
      return this._nativeAudioNode.channelCount
    }
    set channelCount(e) {
      this._nativeAudioNode.channelCount = e
    }
    get channelCountMode() {
      return this._nativeAudioNode.channelCountMode
    }
    set channelCountMode(e) {
      this._nativeAudioNode.channelCountMode = e
    }
    get channelInterpretation() {
      return this._nativeAudioNode.channelInterpretation
    }
    set channelInterpretation(e) {
      this._nativeAudioNode.channelInterpretation = e
    }
    get context() {
      return this._context
    }
    get numberOfInputs() {
      return this._nativeAudioNode.numberOfInputs
    }
    get numberOfOutputs() {
      return this._nativeAudioNode.numberOfOutputs
    }
    connect(e, n = 0, s = 0) {
      if (n < 0 || n >= this._nativeAudioNode.numberOfOutputs) throw i();
      let l = m(u(this._context));
      if (f(e) || p(e)) throw a();
      if (dn(e)) {
        let i = N(e);
        try {
          let t = _n(this._nativeAudioNode, i, n, s),
            r = Tn(this);
          (l || r) && this._nativeAudioNode.disconnect(...t), this.context.state !== `closed` && !r && Tn(e) && Dt(e)
        } catch (e) {
          throw e.code === 12 ? a() : e
        }
        return t(this, e, n, s, l) && Dn(c([this], e), r(l)), e
      }
      let d = Cn(e);
      if (d.name === `playbackRate` && d.maxValue === 1024) throw o();
      try {
        this._nativeAudioNode.connect(d, n), (l || Tn(this)) && this._nativeAudioNode.disconnect(d, n)
      } catch (e) {
        throw e.code === 12 ? a() : e
      }
      An(this, e, n, l) && Dn(c([this], e), r(l))
    }
    disconnect(e, t, n) {
      let r, o = m(u(this._context));
      if (e === void 0) r = Fn(this, o);
      else if (typeof e == `number`) {
        if (e < 0 || e >= this.numberOfOutputs) throw i();
        r = In(this, o, e)
      } else {
        if (t !== void 0 && (t < 0 || t >= this.numberOfOutputs) || dn(e) && n !== void 0 && (n < 0 || n >= e.numberOfInputs)) throw i();
        if (r = Ln(this, o, e, t, n), r.length === 0) throw a()
      }
      for (let e of r) Dn(c([this], e), s)
    }
  },
  zn = (e, t, n, r, i, a, o, s, c, l, u, d, f) => (p, m, h, g = null, _ = null) => {
    let v = h.value,
      y = new tt.AutomationEventList(v),
      b = m ? r(y) : null,
      x = {
        get defaultValue() {
          return v
        },
        get maxValue() {
          return g === null ? h.maxValue : g
        },
        get minValue() {
          return _ === null ? h.minValue : _
        },
        get value() {
          return h.value
        },
        set value(e) {
          h.value = e, x.setValueAtTime(e, p.context.currentTime)
        },
        cancelAndHoldAtTime(e) {
          if (typeof h.cancelAndHoldAtTime == `function`) b === null && y.flush(p.context.currentTime), y.add(i(e)), h.cancelAndHoldAtTime(e);
          else {
            let t = Array.from(y).pop();
            b === null && y.flush(p.context.currentTime), y.add(i(e));
            let n = Array.from(y).pop();
            h.cancelScheduledValues(e), t !== n && n !== void 0 && (n.type === `exponentialRampToValue` ? h.exponentialRampToValueAtTime(n.value, n.endTime) : n.type === `linearRampToValue` ? h.linearRampToValueAtTime(n.value, n.endTime) : n.type === `setValue` ? h.setValueAtTime(n.value, n.startTime) : n.type === `setValueCurve` && h.setValueCurveAtTime(n.values, n.startTime, n.duration))
          }
          return x
        },
        cancelScheduledValues(e) {
          return b === null && y.flush(p.context.currentTime), y.add(a(e)), h.cancelScheduledValues(e), x
        },
        exponentialRampToValueAtTime(e, t) {
          if (e === 0 || !Number.isFinite(t) || t < 0) throw RangeError();
          let n = p.context.currentTime;
          return b === null && y.flush(n), Array.from(y).length === 0 && (y.add(l(v, n)), h.setValueAtTime(v, n)), y.add(o(e, t)), h.exponentialRampToValueAtTime(e, t), x
        },
        linearRampToValueAtTime(e, t) {
          let n = p.context.currentTime;
          return b === null && y.flush(n), Array.from(y).length === 0 && (y.add(l(v, n)), h.setValueAtTime(v, n)), y.add(s(e, t)), h.linearRampToValueAtTime(e, t), x
        },
        setTargetAtTime(e, t, n) {
          return b === null && y.flush(p.context.currentTime), y.add(c(e, t, n)), h.setTargetAtTime(e, t, n), x
        },
        setValueAtTime(e, t) {
          return b === null && y.flush(p.context.currentTime), y.add(l(e, t)), h.setValueAtTime(e, t), x
        },
        setValueCurveAtTime(e, t, n) {
          let r = e instanceof Float32Array ? e : new Float32Array(e);
          if (d !== null && d.name === `webkitAudioContext`) {
            let e = t + n,
              i = p.context.sampleRate,
              a = Math.ceil(t * i),
              o = Math.floor(e * i),
              s = o - a,
              c = new Float32Array(s);
            for (let e = 0; e < s; e += 1) {
              let o = (r.length - 1) / n * ((a + e) / i - t),
                s = Math.floor(o),
                l = Math.ceil(o);
              c[e] = s === l ? r[s] : (1 - (o - s)) * r[s] + (1 - (l - o)) * r[l]
            }
            b === null && y.flush(p.context.currentTime), y.add(u(c, t, n)), h.setValueCurveAtTime(c, t, n);
            let l = o / i;
            l < e && f(x, c[c.length - 1], l), f(x, r[r.length - 1], e)
          } else b === null && y.flush(p.context.currentTime), y.add(u(r, t, n)), h.setValueCurveAtTime(r, t, n);
          return x
        }
      };
    return n.set(x, h), t.set(x, p), e(x, b), x
  },
  Bn = e => ({
    replay(t) {
      for (let n of e)
        if (n.type === `exponentialRampToValue`) {
          let {
            endTime: e,
            value: r
          } = n;
          t.exponentialRampToValueAtTime(r, e)
        } else if (n.type === `linearRampToValue`) {
        let {
          endTime: e,
          value: r
        } = n;
        t.linearRampToValueAtTime(r, e)
      } else if (n.type === `setTarget`) {
        let {
          startTime: e,
          target: r,
          timeConstant: i
        } = n;
        t.setTargetAtTime(r, e, i)
      } else if (n.type === `setValue`) {
        let {
          startTime: e,
          value: r
        } = n;
        t.setValueAtTime(r, e)
      } else if (n.type === `setValueCurve`) {
        let {
          duration: e,
          startTime: r,
          values: i
        } = n;
        t.setValueCurveAtTime(i, r, e)
      } else throw Error(`Can't apply an unknown automation.`)
    }
  }),
  Vn = class {
    constructor(e) {
      this._map = new Map(e)
    }
    get size() {
      return this._map.size
    }
    entries() {
      return this._map.entries()
    }
    forEach(e, t = null) {
      return this._map.forEach((n, r) => e.call(t, n, r, this))
    }
    get(e) {
      return this._map.get(e)
    }
    has(e) {
      return this._map.has(e)
    }
    keys() {
      return this._map.keys()
    }
    values() {
      return this._map.values()
    }
  },
  Hn = {
    channelCount: 2,
    channelCountMode: `explicit`,
    channelInterpretation: `speakers`,
    numberOfInputs: 1,
    numberOfOutputs: 1,
    parameterData: {},
    processorOptions: {}
  },
  Un = (e, t, n, r, i, a, o, s, c, l, u, d, f, p) => class extends t {
    constructor(t, p, m) {
      let h = s(t),
        g = c(h),
        _ = u({
          ...Hn,
          ...m
        });
      f(_);
      let v = mt.get(h)?.get(p),
        y = i(g || h.state !== `closed` ? h : o(h) ?? h, g ? null : t.baseLatency, l, p, v, _),
        b = g ? r(p, _, v) : null;
      super(t, !0, y, b);
      let x = [];
      y.parameters.forEach((e, t) => {
        let r = n(this, g, e);
        x.push([t, r])
      }), this._nativeAudioWorkletNode = y, this._onprocessorerror = null, this._parameters = new Vn(x), g && e(h, this);
      let {
        activeInputs: S
      } = a(this);
      d(y, S)
    }
    get onprocessorerror() {
      return this._onprocessorerror
    }
    set onprocessorerror(e) {
      let t = typeof e == `function` ? p(this, e) : null;
      this._nativeAudioWorkletNode.onprocessorerror = t;
      let n = this._nativeAudioWorkletNode.onprocessorerror;
      this._onprocessorerror = n !== null && n === t ? e : n
    }
    get parameters() {
      return this._parameters === null ? this._nativeAudioWorkletNode.parameters : this._parameters
    }
    get port() {
      return this._nativeAudioWorkletNode.port
    }
  };

function Wn(e, t, n, r, i) {
  if (typeof e.copyFromChannel == `function`) t[n].byteLength === 0 && (t[n] = new Float32Array(128)), e.copyFromChannel(t[n], r, i);
  else {
    let a = e.getChannelData(r);
    if (t[n].byteLength === 0) t[n] = a.slice(i, i + 128);
    else {
      let e = new Float32Array(a.buffer, i * Float32Array.BYTES_PER_ELEMENT, 128);
      t[n].set(e)
    }
  }
}
var Gn = (e, t, n, r, i) => {
    typeof e.copyToChannel == `function` ? t[n].byteLength !== 0 && e.copyToChannel(t[n], r, i) : t[n].byteLength !== 0 && e.getChannelData(r).set(t[n], i)
  },
  Kn = (e, t) => {
    let n = [];
    for (let r = 0; r < e; r += 1) {
      let e = [],
        i = typeof t == `number` ? t : t[r];
      for (let t = 0; t < i; t += 1) e.push(new Float32Array(128));
      n.push(e)
    }
    return n
  },
  qn = (e, t) => Ct(Ct(ht, e), N(t)),
  Jn = async (e, t, n, r, i, a, o) => {
    let s = t === null ? Math.ceil(e.context.length / 128) * 128 : t.length,
      c = r.channelCount * r.numberOfInputs,
      l = i.reduce((e, t) => e + t, 0),
      u = l === 0 ? null : n.createBuffer(l, s, n.sampleRate);
    if (a === void 0) throw Error(`Missing the processor constructor.`);
    let d = tn(e),
      f = await qn(n, e),
      p = Kn(r.numberOfInputs, r.channelCount),
      m = Kn(r.numberOfOutputs, i),
      h = Array.from(e.parameters.keys()).reduce((e, t) => ({
        ...e,
        [t]: new Float32Array(128)
      }), {});
    for (let l = 0; l < s; l += 128) {
      if (r.numberOfInputs > 0 && t !== null)
        for (let e = 0; e < r.numberOfInputs; e += 1)
          for (let n = 0; n < r.channelCount; n += 1) Wn(t, p[e], n, n, l);
      a.parameterDescriptors !== void 0 && t !== null && a.parameterDescriptors.forEach(({
        name: e
      }, n) => {
        Wn(t, h, e, c + n, l)
      });
      for (let e = 0; e < r.numberOfInputs; e += 1)
        for (let t = 0; t < i[e]; t += 1) m[e][t].byteLength === 0 && (m[e][t] = new Float32Array(128));
      try {
        let e = p.map((e, t) => d.activeInputs[t].size === 0 ? [] : e),
          t = o(l / n.sampleRate, n.sampleRate, () => f.process(e, m, h));
        if (u !== null)
          for (let e = 0, t = 0; e < r.numberOfOutputs; e += 1) {
            for (let n = 0; n < i[e]; n += 1) Gn(u, m[e], n, t + n, l);
            t += i[e]
          }
        if (!t) break
      } catch (t) {
        e.dispatchEvent(new ErrorEvent(`processorerror`, {
          colno: t.colno,
          filename: t.filename,
          lineno: t.lineno,
          message: t.message
        }));
        break
      }
    }
    return u
  }, Yn = (e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h) => (g, _, v) => {
    let y = new WeakMap,
      b = null,
      x = async (s, x) => {
        let S = u(s),
          C = null,
          w = Lt(S, x),
          T = Array.isArray(_.outputChannelCount) ? _.outputChannelCount : Array.from(_.outputChannelCount);
        if (d === null) {
          let e = T.reduce((e, t) => e + t, 0),
            n = i(x, {
              channelCount: Math.max(1, e),
              channelCountMode: `explicit`,
              channelInterpretation: `discrete`,
              numberOfOutputs: Math.max(1, e)
            }),
            a = [];
          for (let e = 0; e < s.numberOfOutputs; e += 1) a.push(r(x, {
            channelCount: 1,
            channelCountMode: `explicit`,
            channelInterpretation: `speakers`,
            numberOfInputs: T[e]
          }));
          let l = o(x, {
            channelCount: _.channelCount,
            channelCountMode: _.channelCountMode,
            channelInterpretation: _.channelInterpretation,
            gain: 1
          });
          l.connect = t.bind(null, a), l.disconnect = c.bind(null, a), C = [n, a, l]
        } else w || (S = new d(x, g));
        if (y.set(x, C === null ? S : C[2]), C !== null) {
          if (b === null) {
            if (v === void 0) throw Error(`Missing the processor constructor.`);
            if (f === null) throw Error(`Missing the native OfflineAudioContext constructor.`);
            let e = s.channelCount * s.numberOfInputs,
              t = v.parameterDescriptors === void 0 ? 0 : v.parameterDescriptors.length,
              n = e + t;
            b = Jn(s, n === 0 ? null : await (async () => {
              let c = new f(n, Math.ceil(s.context.length / 128) * 128, x.sampleRate),
                l = [],
                u = [];
              for (let e = 0; e < _.numberOfInputs; e += 1) l.push(o(c, {
                channelCount: _.channelCount,
                channelCountMode: _.channelCountMode,
                channelInterpretation: _.channelInterpretation,
                gain: 1
              })), u.push(i(c, {
                channelCount: _.channelCount,
                channelCountMode: `explicit`,
                channelInterpretation: `discrete`,
                numberOfOutputs: _.channelCount
              }));
              let d = await Promise.all(Array.from(s.parameters.values()).map(async e => {
                  let t = a(c, {
                    channelCount: 1,
                    channelCountMode: `explicit`,
                    channelInterpretation: `discrete`,
                    offset: e.value
                  });
                  return await p(c, e, t.offset), t
                })),
                g = r(c, {
                  channelCount: 1,
                  channelCountMode: `explicit`,
                  channelInterpretation: `speakers`,
                  numberOfInputs: Math.max(1, e + t)
                });
              for (let e = 0; e < _.numberOfInputs; e += 1) {
                l[e].connect(u[e]);
                for (let t = 0; t < _.channelCount; t += 1) u[e].connect(g, t, e * _.channelCount + t)
              }
              for (let [t, n] of d.entries()) n.connect(g, 0, e + t), n.start(0);
              return g.connect(c.destination), await Promise.all(l.map(e => m(s, c, e))), h(c)
            })(), x, _, T, v, l)
          }
          let e = await b,
            t = n(x, {
              buffer: null,
              channelCount: 2,
              channelCountMode: `max`,
              channelInterpretation: `speakers`,
              loop: !1,
              loopEnd: 0,
              loopStart: 0,
              playbackRate: 1
            }),
            [c, u, d] = C;
          e !== null && (t.buffer = e, t.start(0)), t.connect(c);
          for (let e = 0, t = 0; e < s.numberOfOutputs; e += 1) {
            let n = u[e];
            for (let r = 0; r < T[e]; r += 1) c.connect(n, t + r, r);
            t += T[e]
          }
          return d
        }
        if (w)
          for (let [t, n] of s.parameters.entries()) await e(x, n, S.parameters.get(t));
        else
          for (let [e, t] of s.parameters.entries()) await p(x, t, S.parameters.get(e));
        return await m(s, x, S), S
      };
    return {
      render(e, t) {
        s(t, e);
        let n = y.get(t);
        return n === void 0 ? x(e, t) : Promise.resolve(n)
      }
    }
  }, Xn = (e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y) => class extends m {
    constructor(t, n) {
      super(t, n), this._nativeContext = t, this._audioWorklet = e === void 0 ? void 0 : {
        addModule: (t, n) => e(this, t, n)
      }
    }
    get audioWorklet() {
      return this._audioWorklet
    }
    createAnalyser() {
      return new t(this)
    }
    createBiquadFilter() {
      return new i(this)
    }
    createBuffer(e, t, r) {
      return new n({
        length: t,
        numberOfChannels: e,
        sampleRate: r
      })
    }
    createBufferSource() {
      return new r(this)
    }
    createChannelMerger(e = 6) {
      return new a(this, {
        numberOfInputs: e
      })
    }
    createChannelSplitter(e = 6) {
      return new o(this, {
        numberOfOutputs: e
      })
    }
    createConstantSource() {
      return new s(this)
    }
    createConvolver() {
      return new c(this)
    }
    createDelay(e = 1) {
      return new u(this, {
        maxDelayTime: e
      })
    }
    createDynamicsCompressor() {
      return new d(this)
    }
    createGain() {
      return new f(this)
    }
    createIIRFilter(e, t) {
      return new p(this, {
        feedback: t,
        feedforward: e
      })
    }
    createOscillator() {
      return new h(this)
    }
    createPanner() {
      return new g(this)
    }
    createPeriodicWave(e, t, n = {
      disableNormalization: !1
    }) {
      return new _(this, {
        ...n,
        imag: t,
        real: e
      })
    }
    createStereoPanner() {
      return new v(this)
    }
    createWaveShaper() {
      return new y(this)
    }
    decodeAudioData(e, t, n) {
      return l(this._nativeContext, e).then(e => (typeof t == `function` && t(e), e), e => {
        throw typeof n == `function` && n(e), e
      })
    }
  }, Zn = {
    Q: 1,
    channelCount: 2,
    channelCountMode: `max`,
    channelInterpretation: `speakers`,
    detune: 0,
    frequency: 350,
    gain: 0,
    type: `lowpass`
  }, Qn = (e, t, n, r, i, a, o, s) => class extends e {
    constructor(e, r) {
      let c = a(e),
        l = i(c, {
          ...Zn,
          ...r
        }),
        u = o(c),
        d = u ? n() : null;
      super(e, !1, l, d), this._Q = t(this, u, l.Q, Gt, Wt), this._detune = t(this, u, l.detune, 1200 * Math.log2(Gt), -1200 * Math.log2(Gt)), this._frequency = t(this, u, l.frequency, e.sampleRate / 2, 0), this._gain = t(this, u, l.gain, 40 * Math.log10(Gt), Wt), this._nativeBiquadFilterNode = l, s(this, 1)
    }
    get detune() {
      return this._detune
    }
    get frequency() {
      return this._frequency
    }
    get gain() {
      return this._gain
    }
    get Q() {
      return this._Q
    }
    get type() {
      return this._nativeBiquadFilterNode.type
    }
    set type(e) {
      this._nativeBiquadFilterNode.type = e
    }
    getFrequencyResponse(e, t, n) {
      try {
        this._nativeBiquadFilterNode.getFrequencyResponse(e, t, n)
      } catch (e) {
        throw e.code === 11 ? r() : e
      }
      if (e.length !== t.length || t.length !== n.length) throw r()
    }
  }, $n = (e, t, n, r, i) => () => {
    let a = new WeakMap,
      o = async (o, s) => {
        let c = n(o),
          l = Lt(c, s);
        return l || (c = t(s, {
          Q: c.Q.value,
          channelCount: c.channelCount,
          channelCountMode: c.channelCountMode,
          channelInterpretation: c.channelInterpretation,
          detune: c.detune.value,
          frequency: c.frequency.value,
          gain: c.gain.value,
          type: c.type
        })), a.set(s, c), l ? (await e(s, o.Q, c.Q), await e(s, o.detune, c.detune), await e(s, o.frequency, c.frequency), await e(s, o.gain, c.gain)) : (await r(s, o.Q, c.Q), await r(s, o.detune, c.detune), await r(s, o.frequency, c.frequency), await r(s, o.gain, c.gain)), await i(o, s, c), c
      };
    return {
      render(e, t) {
        let n = a.get(t);
        return n === void 0 ? o(e, t) : Promise.resolve(n)
      }
    }
  }, er = (e, t) => (n, r) => {
    let i = t.get(n);
    if (i !== void 0) return i;
    let a = e.get(n);
    if (a !== void 0) return a;
    try {
      let i = r();
      return i instanceof Promise ? (e.set(n, i), i.catch(() => !1).then(r => (e.delete(n), t.set(n, r), r))) : (t.set(n, i), i)
    } catch {
      return t.set(n, !1), !1
    }
  }, tr = {
    channelCount: 1,
    channelCountMode: `explicit`,
    channelInterpretation: `speakers`,
    numberOfInputs: 6
  }, nr = (e, t, n, r, i) => class extends e {
    constructor(e, a) {
      let o = r(e),
        s = n(o, {
          ...tr,
          ...a
        }),
        c = i(o) ? t() : null;
      super(e, !1, s, c)
    }
  }, rr = (e, t, n) => () => {
    let r = new WeakMap,
      i = async (i, a) => {
        let o = t(i);
        return Lt(o, a) || (o = e(a, {
          channelCount: o.channelCount,
          channelCountMode: o.channelCountMode,
          channelInterpretation: o.channelInterpretation,
          numberOfInputs: o.numberOfInputs
        })), r.set(a, o), await n(i, a, o), o
      };
    return {
      render(e, t) {
        let n = r.get(t);
        return n === void 0 ? i(e, t) : Promise.resolve(n)
      }
    }
  }, ir = {
    channelCount: 6,
    channelCountMode: `explicit`,
    channelInterpretation: `discrete`,
    numberOfOutputs: 6
  }, ar = (e, t, n, r, i, a) => class extends e {
    constructor(e, o) {
      let s = r(e),
        c = n(s, a({
          ...ir,
          ...o
        })),
        l = i(s) ? t() : null;
      super(e, !1, c, l)
    }
  }, or = (e, t, n) => () => {
    let r = new WeakMap,
      i = async (i, a) => {
        let o = t(i);
        return Lt(o, a) || (o = e(a, {
          channelCount: o.channelCount,
          channelCountMode: o.channelCountMode,
          channelInterpretation: o.channelInterpretation,
          numberOfOutputs: o.numberOfOutputs
        })), r.set(a, o), await n(i, a, o), o
      };
    return {
      render(e, t) {
        let n = r.get(t);
        return n === void 0 ? i(e, t) : Promise.resolve(n)
      }
    }
  }, sr = e => (t, n, r) => e(n, t, r), cr = e => (t, n, r = 0, i = 0) => {
    let a = t[r];
    if (a === void 0) throw e();
    return On(n) ? a.connect(n, 0, i) : a.connect(n, 0)
  }, lr = e => (t, n) => {
    let r = e(t, {
      buffer: null,
      channelCount: 2,
      channelCountMode: `max`,
      channelInterpretation: `speakers`,
      loop: !1,
      loopEnd: 0,
      loopStart: 0,
      playbackRate: 1
    });
    return r.buffer = t.createBuffer(1, 2, 44100), r.loop = !0, r.connect(n), r.start(), () => {
      r.stop(), r.disconnect(n)
    }
  }, ur = {
    channelCount: 2,
    channelCountMode: `max`,
    channelInterpretation: `speakers`,
    offset: 1
  }, dr = (e, t, n, r, i, a, o) => class extends e {
    constructor(e, o) {
      let s = i(e),
        c = r(s, {
          ...ur,
          ...o
        }),
        l = a(s),
        u = l ? n() : null;
      super(e, !1, c, u), this._constantSourceNodeRenderer = u, this._nativeConstantSourceNode = c, this._offset = t(this, l, c.offset, Gt, Wt), this._onended = null
    }
    get offset() {
      return this._offset
    }
    get onended() {
      return this._onended
    }
    set onended(e) {
      let t = typeof e == `function` ? o(this, e) : null;
      this._nativeConstantSourceNode.onended = t;
      let n = this._nativeConstantSourceNode.onended;
      this._onended = n !== null && n === t ? e : n
    }
    start(e = 0) {
      if (this._nativeConstantSourceNode.start(e), this._constantSourceNodeRenderer !== null && (this._constantSourceNodeRenderer.start = e), this.context.state !== `closed`) {
        Dt(this);
        let e = () => {
          this._nativeConstantSourceNode.removeEventListener(`ended`, e), Kt(this) && kt(this)
        };
        this._nativeConstantSourceNode.addEventListener(`ended`, e)
      }
    }
    stop(e = 0) {
      this._nativeConstantSourceNode.stop(e), this._constantSourceNodeRenderer !== null && (this._constantSourceNodeRenderer.stop = e)
    }
  }, fr = (e, t, n, r, i) => () => {
    let a = new WeakMap,
      o = null,
      s = null,
      c = async (c, l) => {
        let u = n(c),
          d = Lt(u, l);
        return d || (u = t(l, {
          channelCount: u.channelCount,
          channelCountMode: u.channelCountMode,
          channelInterpretation: u.channelInterpretation,
          offset: u.offset.value
        }), o !== null && u.start(o), s !== null && u.stop(s)), a.set(l, u), d ? await e(l, c.offset, u.offset) : await r(l, c.offset, u.offset), await i(c, l, u), u
      };
    return {
      set start(e) {
        o = e
      },
      set stop(e) {
        s = e
      },
      render(e, t) {
        let n = a.get(t);
        return n === void 0 ? c(e, t) : Promise.resolve(n)
      }
    }
  }, pr = e => t => (e[0] = t, e[0]), mr = {
    buffer: null,
    channelCount: 2,
    channelCountMode: `clamped-max`,
    channelInterpretation: `speakers`,
    disableNormalization: !1
  }, hr = (e, t, n, r, i, a) => class extends e {
    constructor(e, o) {
      let s = r(e),
        c = {
          ...mr,
          ...o
        },
        l = n(s, c),
        u = i(s) ? t() : null;
      super(e, !1, l, u), this._isBufferNullified = !1, this._nativeConvolverNode = l, c.buffer !== null && a(this, c.buffer.duration)
    }
    get buffer() {
      return this._isBufferNullified ? null : this._nativeConvolverNode.buffer
    }
    set buffer(e) {
      if (this._nativeConvolverNode.buffer = e, e === null && this._nativeConvolverNode.buffer !== null) {
        let e = this._nativeConvolverNode.context;
        this._nativeConvolverNode.buffer = e.createBuffer(1, 1, e.sampleRate), this._isBufferNullified = !0, a(this, 0)
      } else this._isBufferNullified = !1, a(this, this._nativeConvolverNode.buffer === null ? 0 : this._nativeConvolverNode.buffer.duration)
    }
    get normalize() {
      return this._nativeConvolverNode.normalize
    }
    set normalize(e) {
      this._nativeConvolverNode.normalize = e
    }
  }, gr = (e, t, n) => () => {
    let r = new WeakMap,
      i = async (i, a) => {
        let o = t(i);
        return Lt(o, a) || (o = e(a, {
          buffer: o.buffer,
          channelCount: o.channelCount,
          channelCountMode: o.channelCountMode,
          channelInterpretation: o.channelInterpretation,
          disableNormalization: !o.normalize
        })), r.set(a, o), gn(o) ? await n(i, a, o.inputs[0]) : await n(i, a, o), o
      };
    return {
      render(e, t) {
        let n = r.get(t);
        return n === void 0 ? i(e, t) : Promise.resolve(n)
      }
    }
  }, _r = (e, t) => (n, r, i) => {
    if (t === null) throw Error(`Missing the native OfflineAudioContext constructor.`);
    try {
      return new t(n, r, i)
    } catch (t) {
      throw t.name === `SyntaxError` ? e() : t
    }
  }, vr = () => new DOMException(``, `DataCloneError`), yr = e => {
    let {
      port1: t,
      port2: n
    } = new MessageChannel;
    return new Promise(r => {
      let i = () => {
        n.onmessage = null, t.close(), n.close(), r()
      };
      n.onmessage = () => i();
      try {
        t.postMessage(e, [e])
      } catch {} finally {
        i()
      }
    })
  }, br = (e, t, n, r, i, a, o, s, c, l, u) => (d, f) => {
    let p = o(d) ? d : a(d);
    if (i.has(f)) {
      let e = n();
      return Promise.reject(e)
    }
    try {
      i.add(f)
    } catch {}
    return t(c, () => c(p)) ? p.decodeAudioData(f).then(n => (yr(f).catch(() => {}), t(s, () => s(n)) || u(n), e.add(n), n)) : new Promise((t, n) => {
      let i = async () => {
        try {
          await yr(f)
        } catch {}
      }, a = e => {
        n(e), i()
      };
      try {
        p.decodeAudioData(f, n => {
          typeof n.copyFromChannel != `function` && (l(n), Vt(n)), e.add(n), i().then(() => t(n))
        }, e => {
          a(e === null ? r() : e)
        })
      } catch (e) {
        a(e)
      }
    })
  }, xr = (e, t, n, r, i, a, o, s) => (c, l) => {
    let u = t.get(c);
    if (u === void 0) throw Error(`Missing the expected cycle count.`);
    let d = s(a(c.context));
    if (u === l) {
      if (t.delete(c), !d && o(c)) {
        let t = r(c),
          {
            outputs: a
          } = n(c);
        for (let n of a)
          if (fn(n)) e(t, r(n[0]), n[1], n[2]);
          else {
            let e = i(n[0]);
            t.connect(e, n[1])
          }
      }
    } else t.set(c, u - l)
  }, Sr = {
    channelCount: 2,
    channelCountMode: `max`,
    channelInterpretation: `speakers`,
    delayTime: 0,
    maxDelayTime: 1
  }, Cr = (e, t, n, r, i, a, o) => class extends e {
    constructor(e, s) {
      let c = i(e),
        l = {
          ...Sr,
          ...s
        },
        u = r(c, l),
        d = a(c),
        f = d ? n(l.maxDelayTime) : null;
      super(e, !1, u, f), this._delayTime = t(this, d, u.delayTime), o(this, l.maxDelayTime)
    }
    get delayTime() {
      return this._delayTime
    }
  }, wr = (e, t, n, r, i) => a => {
    let o = new WeakMap,
      s = async (s, c) => {
        let l = n(s),
          u = Lt(l, c);
        return u || (l = t(c, {
          channelCount: l.channelCount,
          channelCountMode: l.channelCountMode,
          channelInterpretation: l.channelInterpretation,
          delayTime: l.delayTime.value,
          maxDelayTime: a
        })), o.set(c, l), u ? await e(c, s.delayTime, l.delayTime) : await r(c, s.delayTime, l.delayTime), await i(s, c, l), l
      };
    return {
      render(e, t) {
        let n = o.get(t);
        return n === void 0 ? s(e, t) : Promise.resolve(n)
      }
    }
  }, Tr = e => (t, n, r, i) => e(t[i], e => e[0] === n && e[1] === r), Er = e => (t, n) => {
    e(t).delete(n)
  }, Dr = e => `delayTime` in e, Or = (e, t, n) => function r(i, a) {
    let o = dn(a) ? a : n(e, a);
    if (Dr(o)) return [];
    if (i[0] === o) return [i];
    if (i.includes(o)) return [];
    let {
      outputs: s
    } = t(o);
    return Array.from(s).map(e => r([...i, o], e[0])).reduce((e, t) => e.concat(t), [])
  }, kr = (e, t, n) => {
    let r = t[n];
    if (r === void 0) throw e();
    return r
  }, Ar = e => (t, n = void 0, r = void 0, i = 0) => n === void 0 ? t.forEach(e => e.disconnect()) : typeof n == `number` ? kr(e, t, n).disconnect() : On(n) ? r === void 0 ? t.forEach(e => e.disconnect(n)) : i === void 0 ? kr(e, t, r).disconnect(n, 0) : kr(e, t, r).disconnect(n, 0, i) : r === void 0 ? t.forEach(e => e.disconnect(n)) : kr(e, t, r).disconnect(n, 0), jr = {
    attack: .003,
    channelCount: 2,
    channelCountMode: `clamped-max`,
    channelInterpretation: `speakers`,
    knee: 30,
    ratio: 12,
    release: .25,
    threshold: -24
  }, Mr = (e, t, n, r, i, a, o, s) => class extends e {
    constructor(e, i) {
      let c = a(e),
        l = r(c, {
          ...jr,
          ...i
        }),
        u = o(c),
        d = u ? n() : null;
      super(e, !1, l, d), this._attack = t(this, u, l.attack), this._knee = t(this, u, l.knee), this._nativeDynamicsCompressorNode = l, this._ratio = t(this, u, l.ratio), this._release = t(this, u, l.release), this._threshold = t(this, u, l.threshold), s(this, .006)
    }
    get attack() {
      return this._attack
    }
    get channelCount() {
      return this._nativeDynamicsCompressorNode.channelCount
    }
    set channelCount(e) {
      let t = this._nativeDynamicsCompressorNode.channelCount;
      if (this._nativeDynamicsCompressorNode.channelCount = e, e > 2) throw this._nativeDynamicsCompressorNode.channelCount = t, i()
    }
    get channelCountMode() {
      return this._nativeDynamicsCompressorNode.channelCountMode
    }
    set channelCountMode(e) {
      let t = this._nativeDynamicsCompressorNode.channelCountMode;
      if (this._nativeDynamicsCompressorNode.channelCountMode = e, e === `max`) throw this._nativeDynamicsCompressorNode.channelCountMode = t, i()
    }
    get knee() {
      return this._knee
    }
    get ratio() {
      return this._ratio
    }
    get reduction() {
      return typeof this._nativeDynamicsCompressorNode.reduction.value == `number` ? this._nativeDynamicsCompressorNode.reduction.value : this._nativeDynamicsCompressorNode.reduction
    }
    get release() {
      return this._release
    }
    get threshold() {
      return this._threshold
    }
  }, Nr = (e, t, n, r, i) => () => {
    let a = new WeakMap,
      o = async (o, s) => {
        let c = n(o),
          l = Lt(c, s);
        return l || (c = t(s, {
          attack: c.attack.value,
          channelCount: c.channelCount,
          channelCountMode: c.channelCountMode,
          channelInterpretation: c.channelInterpretation,
          knee: c.knee.value,
          ratio: c.ratio.value,
          release: c.release.value,
          threshold: c.threshold.value
        })), a.set(s, c), l ? (await e(s, o.attack, c.attack), await e(s, o.knee, c.knee), await e(s, o.ratio, c.ratio), await e(s, o.release, c.release), await e(s, o.threshold, c.threshold)) : (await r(s, o.attack, c.attack), await r(s, o.knee, c.knee), await r(s, o.ratio, c.ratio), await r(s, o.release, c.release), await r(s, o.threshold, c.threshold)), await i(o, s, c), c
      };
    return {
      render(e, t) {
        let n = a.get(t);
        return n === void 0 ? o(e, t) : Promise.resolve(n)
      }
    }
  }, Pr = () => new DOMException(``, `EncodingError`), Fr = e => t => new Promise((n, r) => {
    if (e === null) {
      r(SyntaxError());
      return
    }
    let i = e.document.head;
    if (i === null) r(SyntaxError());
    else {
      let a = e.document.createElement(`script`),
        o = new Blob([t], {
          type: `application/javascript`
        }),
        s = URL.createObjectURL(o),
        c = e.onerror,
        l = () => {
          e.onerror = c, URL.revokeObjectURL(s)
        };
      e.onerror = (t, n, i, a, o) => {
        if (n === s || n === e.location.href && i === 1 && a === 1) return l(), r(o), !1;
        if (c !== null) return c(t, n, i, a, o)
      }, a.onerror = () => {
        l(), r(SyntaxError())
      }, a.onload = () => {
        l(), n()
      }, a.src = s, a.type = `module`, i.appendChild(a)
    }
  }), Ir = e => class {
    constructor(e) {
      this._nativeEventTarget = e, this._listeners = new WeakMap
    }
    addEventListener(t, n, r) {
      if (n !== null) {
        let i = this._listeners.get(n);
        i === void 0 && (i = e(this, n), typeof n == `function` && this._listeners.set(n, i)), this._nativeEventTarget.addEventListener(t, i, r)
      }
    }
    dispatchEvent(e) {
      return this._nativeEventTarget.dispatchEvent(e)
    }
    removeEventListener(e, t, n) {
      let r = t === null ? void 0 : this._listeners.get(t);
      this._nativeEventTarget.removeEventListener(e, r === void 0 ? null : r, n)
    }
  }, Lr = e => (t, n, r) => {
    Object.defineProperties(e, {
      currentFrame: {
        configurable: !0,
        get() {
          return Math.round(t * n)
        }
      },
      currentTime: {
        configurable: !0,
        get() {
          return t
        }
      }
    });
    try {
      return r()
    } finally {
      e !== null && (delete e.currentFrame, delete e.currentTime)
    }
  }, Rr = e => async t => {
    try {
      let e = await fetch(t);
      if (e.ok) return [await e.text(), e.url]
    } catch {}
    throw e()
  }, zr = {
    channelCount: 2,
    channelCountMode: `max`,
    channelInterpretation: `speakers`,
    gain: 1
  }, Br = (e, t, n, r, i, a) => class extends e {
    constructor(e, o) {
      let s = i(e),
        c = r(s, {
          ...zr,
          ...o
        }),
        l = a(s),
        u = l ? n() : null;
      super(e, !1, c, u), this._gain = t(this, l, c.gain, Gt, Wt)
    }
    get gain() {
      return this._gain
    }
  }, Vr = (e, t, n, r, i) => () => {
    let a = new WeakMap,
      o = async (o, s) => {
        let c = n(o),
          l = Lt(c, s);
        return l || (c = t(s, {
          channelCount: c.channelCount,
          channelCountMode: c.channelCountMode,
          channelInterpretation: c.channelInterpretation,
          gain: c.gain.value
        })), a.set(s, c), l ? await e(s, o.gain, c.gain) : await r(s, o.gain, c.gain), await i(o, s, c), c
      };
    return {
      render(e, t) {
        let n = a.get(t);
        return n === void 0 ? o(e, t) : Promise.resolve(n)
      }
    }
  }, Hr = (e, t) => n => t(e, n), Ur = e => t => {
    let n = e(t);
    if (n.renderer === null) throw Error(`Missing the renderer of the given AudioNode in the audio graph.`);
    return n.renderer
  }, Wr = e => t => e.get(t) ?? 0, Gr = e => t => {
    let n = e(t);
    if (n.renderer === null) throw Error(`Missing the renderer of the given AudioParam in the audio graph.`);
    return n.renderer
  }, Kr = e => t => e.get(t), qr = () => new DOMException(``, `InvalidStateError`), Jr = e => t => {
    let n = e.get(t);
    if (n === void 0) throw qr();
    return n
  }, Yr = (e, t) => n => {
    let r = e.get(n);
    if (r !== void 0) return r;
    if (t === null) throw Error(`Missing the native OfflineAudioContext constructor.`);
    return r = new t(1, 1, 44100), e.set(n, r), r
  }, Xr = e => t => {
    let n = e.get(t);
    if (n === void 0) throw Error(`The context has no set of AudioWorkletNodes.`);
    return n
  }, Zr = () => new DOMException(``, `InvalidAccessError`), Qr = e => {
    e.getFrequencyResponse = (t => (n, r, i) => {
      if (n.length !== r.length || r.length !== i.length) throw Zr();
      return t.call(e, n, r, i)
    })(e.getFrequencyResponse)
  }, $r = {
    channelCount: 2,
    channelCountMode: `max`,
    channelInterpretation: `speakers`
  }, ei = (e, t, n, r, i, a) => class extends e {
    constructor(e, o) {
      let s = r(e),
        c = i(s),
        l = {
          ...$r,
          ...o
        },
        u = t(s, c ? null : e.baseLatency, l),
        d = c ? n(l.feedback, l.feedforward) : null;
      super(e, !1, u, d), Qr(u), this._nativeIIRFilterNode = u, a(this, 1)
    }
    getFrequencyResponse(e, t, n) {
      return this._nativeIIRFilterNode.getFrequencyResponse(e, t, n)
    }
  }, ti = (e, t, n, r, i, a, o, s, c, l, u) => {
    let d = l.length,
      f = s;
    for (let s = 0; s < d; s += 1) {
      let d = n[0] * l[s];
      for (let t = 1; t < i; t += 1) {
        let r = f - t & c - 1;
        d += n[t] * a[r], d -= e[t] * o[r]
      }
      for (let e = i; e < r; e += 1) d += n[e] * a[f - e & c - 1];
      for (let n = i; n < t; n += 1) d -= e[n] * o[f - n & c - 1];
      a[f] = l[s], o[f] = d, f = f + 1 & c - 1, u[s] = d
    }
    return f
  }, ni = (e, t, n, r) => {
    let i = n instanceof Float64Array ? n : new Float64Array(n),
      a = r instanceof Float64Array ? r : new Float64Array(r),
      o = i.length,
      s = a.length,
      c = Math.min(o, s);
    if (i[0] !== 1) {
      for (let e = 0; e < o; e += 1) a[e] /= i[0];
      for (let e = 1; e < s; e += 1) i[e] /= i[0]
    }
    let l = new Float32Array(32),
      u = new Float32Array(32),
      d = t.createBuffer(e.numberOfChannels, e.length, e.sampleRate),
      f = e.numberOfChannels;
    for (let t = 0; t < f; t += 1) {
      let n = e.getChannelData(t),
        r = d.getChannelData(t);
      l.fill(0), u.fill(0), ti(i, o, a, s, c, l, u, 0, 32, n, r)
    }
    return d
  }, ri = (e, t, n, r, i) => (a, o) => {
    let s = new WeakMap,
      c = null,
      l = async (l, u) => {
        let d = null,
          f = t(l),
          p = Lt(f, u);
        if (u.createIIRFilter === void 0 ? d = e(u, {
            buffer: null,
            channelCount: 2,
            channelCountMode: `max`,
            channelInterpretation: `speakers`,
            loop: !1,
            loopEnd: 0,
            loopStart: 0,
            playbackRate: 1
          }) : p || (f = u.createIIRFilter(o, a)), s.set(u, d === null ? f : d), d !== null) {
          if (c === null) {
            if (n === null) throw Error(`Missing the native OfflineAudioContext constructor.`);
            let e = new n(l.context.destination.channelCount, l.context.length, u.sampleRate);
            c = (async () => (await r(l, e, e.destination), ni(await i(e), u, a, o)))()
          }
          let e = await c;
          return d.buffer = e, d.start(0), d
        }
        return await r(l, u, f), f
      };
    return {
      render(e, t) {
        let n = s.get(t);
        return n === void 0 ? l(e, t) : Promise.resolve(n)
      }
    }
  }, ii = (e, t, n, r, i, a) => o => (s, c) => {
    let l = e.get(s);
    if (l === void 0) {
      if (!o && a(s)) {
        let e = r(s),
          {
            outputs: a
          } = n(s);
        for (let n of a)
          if (fn(n)) t(e, r(n[0]), n[1], n[2]);
          else {
            let t = i(n[0]);
            e.disconnect(t, n[1])
          }
      }
      e.set(s, c)
    } else e.set(s, l + c)
  }, ai = (e, t) => n => t(e.get(n)) || t(n), oi = (e, t) => n => e.has(n) || t(n), si = (e, t) => n => e.has(n) || t(n), ci = (e, t) => n => t(e.get(n)) || t(n), li = e => t => e !== null && t instanceof e, ui = e => t => e !== null && typeof e.AudioNode == `function` && t instanceof e.AudioNode, di = e => t => e !== null && typeof e.AudioParam == `function` && t instanceof e.AudioParam, fi = (e, t) => n => e(n) || t(n), pi = e => t => e !== null && t instanceof e, mi = e => e !== null && e.isSecureContext, P = (e, t, n, r) => class extends e {
    constructor(e, i) {
      let a = n(e),
        o = t(a, i);
      if (r(a)) throw TypeError();
      super(e, !0, o, null), this._nativeMediaElementAudioSourceNode = o
    }
    get mediaElement() {
      return this._nativeMediaElementAudioSourceNode.mediaElement
    }
  }, hi = {
    channelCount: 2,
    channelCountMode: `explicit`,
    channelInterpretation: `speakers`
  }, gi = (e, t, n, r) => class extends e {
    constructor(e, i) {
      let a = n(e);
      if (r(a)) throw TypeError();
      let o = t(a, {
        ...hi,
        ...i
      });
      super(e, !1, o, null), this._nativeMediaStreamAudioDestinationNode = o
    }
    get stream() {
      return this._nativeMediaStreamAudioDestinationNode.stream
    }
  }, _i = (e, t, n, r) => class extends e {
    constructor(e, i) {
      let a = n(e),
        o = t(a, i);
      if (r(a)) throw TypeError();
      super(e, !0, o, null), this._nativeMediaStreamAudioSourceNode = o
    }
    get mediaStream() {
      return this._nativeMediaStreamAudioSourceNode.mediaStream
    }
  }, vi = (e, t, n) => class extends e {
    constructor(e, r) {
      let i = t(n(e), r);
      super(e, !0, i, null)
    }
  }, yi = (e, t, n, r, i, a) => class extends n {
    constructor(n, a) {
      super(n), this._nativeContext = n, dt.set(this, n), r(n) && i.set(n, new Set), this._destination = new e(this, a), this._listener = t(this, n), this._onstatechange = null
    }
    get currentTime() {
      return this._nativeContext.currentTime
    }
    get destination() {
      return this._destination
    }
    get listener() {
      return this._listener
    }
    get onstatechange() {
      return this._onstatechange
    }
    set onstatechange(e) {
      let t = typeof e == `function` ? a(this, e) : null;
      this._nativeContext.onstatechange = t;
      let n = this._nativeContext.onstatechange;
      this._onstatechange = n !== null && n === t ? e : n
    }
    get sampleRate() {
      return this._nativeContext.sampleRate
    }
    get state() {
      return this._nativeContext.state
    }
  }, bi = e => {
    let t = new Uint32Array([1179011410, 40, 1163280727, 544501094, 16, 131073, 44100, 176400, 1048580, 1635017060, 4, 0]);
    try {
      let n = e.decodeAudioData(t.buffer, () => {});
      return n === void 0 ? !1 : (n.catch(() => {}), !0)
    } catch {}
    return !1
  }, xi = (e, t) => (n, r, i) => {
    let a = new Set;
    return n.connect = (i => (o, s = 0, c = 0) => {
      let l = a.size === 0;
      if (t(o)) return i.call(n, o, s, c), e(a, [o, s, c], e => e[0] === o && e[1] === s && e[2] === c, !0), l && r(), o;
      i.call(n, o, s), e(a, [o, s], e => e[0] === o && e[1] === s, !0), l && r()
    })(n.connect), n.disconnect = (e => (r, o, s) => {
      let c = a.size > 0;
      if (r === void 0) e.apply(n), a.clear();
      else if (typeof r == `number`) {
        e.call(n, r);
        for (let e of a) e[1] === r && a.delete(e)
      } else {
        t(r) ? e.call(n, r, o, s) : e.call(n, r, o);
        for (let e of a) e[0] === r && (o === void 0 || e[1] === o) && (s === void 0 || e[2] === s) && a.delete(e)
      }
      let l = a.size === 0;
      c && l && i()
    })(n.disconnect), n
  }, F = (e, t, n) => {
    let r = t[n];
    r !== void 0 && r !== e[n] && (e[n] = r)
  }, Si = (e, t) => {
    F(e, t, `channelCount`), F(e, t, `channelCountMode`), F(e, t, `channelInterpretation`)
  }, Ci = e => typeof e.getFloatTimeDomainData == `function`, wi = e => {
    e.getFloatTimeDomainData = t => {
      let n = new Uint8Array(t.length);
      e.getByteTimeDomainData(n);
      let r = Math.max(n.length, e.fftSize);
      for (let e = 0; e < r; e += 1) t[e] = (n[e] - 128) * .0078125;
      return t
    }
  }, Ti = (e, t) => (n, r) => {
    let i = n.createAnalyser();
    if (Si(i, r), !(r.maxDecibels > r.minDecibels)) throw t();
    return F(i, r, `fftSize`), F(i, r, `maxDecibels`), F(i, r, `minDecibels`), F(i, r, `smoothingTimeConstant`), e(Ci, () => Ci(i)) || wi(i), i
  }, Ei = e => e === null ? null : e.hasOwnProperty(`AudioBuffer`) ? e.AudioBuffer : null, I = (e, t, n) => {
    let r = t[n];
    r !== void 0 && r !== e[n].value && (e[n].value = r)
  }, Di = e => {
    e.start = (t => {
      let n = !1;
      return (r = 0, i = 0, a) => {
        if (n) throw qr();
        t.call(e, r, i, a), n = !0
      }
    })(e.start)
  }, Oi = e => {
    e.start = (t => (n = 0, r = 0, i) => {
      if (typeof i == `number` && i < 0 || r < 0 || n < 0) throw RangeError(`The parameters can't be negative.`);
      t.call(e, n, r, i)
    })(e.start)
  }, ki = e => {
    e.stop = (t => (n = 0) => {
      if (n < 0) throw RangeError(`The parameter can't be negative.`);
      t.call(e, n)
    })(e.stop)
  }, Ai = (e, t, n, r, i, a, o, s, c, l, u) => (d, f) => {
    let p = d.createBufferSource();
    return Si(p, f), I(p, f, `playbackRate`), F(p, f, `buffer`), F(p, f, `loop`), F(p, f, `loopEnd`), F(p, f, `loopStart`), t(n, () => n(d)) || Di(p), t(r, () => r(d)) || c(p), t(i, () => i(d)) || l(p, d), t(a, () => a(d)) || Oi(p), t(o, () => o(d)) || u(p, d), t(s, () => s(d)) || ki(p), e(d, p), p
  }, ji = e => e === null ? null : e.hasOwnProperty(`AudioContext`) ? e.AudioContext : e.hasOwnProperty(`webkitAudioContext`) ? e.webkitAudioContext : null, Mi = (e, t) => (n, r, i) => {
    let a = n.destination;
    if (a.channelCount !== r) try {
      a.channelCount = r
    } catch {}
    i && a.channelCountMode !== `explicit` && (a.channelCountMode = `explicit`), a.maxChannelCount === 0 && Object.defineProperty(a, `maxChannelCount`, {
      value: r
    });
    let o = e(n, {
      channelCount: r,
      channelCountMode: a.channelCountMode,
      channelInterpretation: a.channelInterpretation,
      gain: 1
    });
    return t(o, `channelCount`, e => () => e.call(o), e => t => {
      e.call(o, t);
      try {
        a.channelCount = t
      } catch (e) {
        if (t > a.maxChannelCount) throw e
      }
    }), t(o, `channelCountMode`, e => () => e.call(o), e => t => {
      e.call(o, t), a.channelCountMode = t
    }), t(o, `channelInterpretation`, e => () => e.call(o), e => t => {
      e.call(o, t), a.channelInterpretation = t
    }), Object.defineProperty(o, `maxChannelCount`, {
      get: () => a.maxChannelCount
    }), o.connect(a), o
  }, Ni = e => e === null ? null : e.hasOwnProperty(`AudioWorkletNode`) ? e.AudioWorkletNode : null, Pi = e => {
    let {
      port1: t
    } = new MessageChannel;
    try {
      t.postMessage(e)
    } finally {
      t.close()
    }
  }, Fi = (e, t, n, r, i) => (a, o, s, c, l, u) => {
    if (s !== null) try {
      let t = new s(a, c, u),
        r = new Map,
        o = null;
      if (Object.defineProperties(t, {
          channelCount: {
            get: () => u.channelCount,
            set: () => {
              throw e()
            }
          },
          channelCountMode: {
            get: () => `explicit`,
            set: () => {
              throw e()
            }
          },
          onprocessorerror: {
            get: () => o,
            set: e => {
              typeof o == `function` && t.removeEventListener(`processorerror`, o), o = typeof e == `function` ? e : null, typeof o == `function` && t.addEventListener(`processorerror`, o)
            }
          }
        }), t.addEventListener = (e => (...n) => {
          if (n[0] === `processorerror`) {
            let e = typeof n[1] == `function` ? n[1] : typeof n[1] == `object` && n[1] !== null && typeof n[1].handleEvent == `function` ? n[1].handleEvent : null;
            if (e !== null) {
              let t = r.get(n[1]);
              t === void 0 ? (n[1] = t => {
                t.type === `error` ? (Object.defineProperties(t, {
                  type: {
                    value: `processorerror`
                  }
                }), e(t)) : e(new ErrorEvent(n[0], {
                  ...t
                }))
              }, r.set(e, n[1])) : n[1] = t
            }
          }
          return e.call(t, `error`, n[1], n[2]), e.call(t, ...n)
        })(t.addEventListener), t.removeEventListener = (e => (...n) => {
          if (n[0] === `processorerror`) {
            let e = r.get(n[1]);
            e !== void 0 && (r.delete(n[1]), n[1] = e)
          }
          return e.call(t, `error`, n[1], n[2]), e.call(t, n[0], n[1], n[2])
        })(t.removeEventListener), u.numberOfOutputs !== 0) {
        let e = n(a, {
          channelCount: 1,
          channelCountMode: `explicit`,
          channelInterpretation: `discrete`,
          gain: 0
        });
        return t.connect(e).connect(a.destination), i(t, () => e.disconnect(), () => e.connect(a.destination))
      }
      return t
    } catch (e) {
      throw e.code === 11 ? r() : e
    }
    if (l === void 0) throw r();
    return Pi(u), t(a, o, l, u)
  }, Ii = (e, t) => e === null ? 512 : Math.max(512, Math.min(16384, 2 ** Math.round(Math.log2(e * t)))), Li = e => new Promise((t, n) => {
    let {
      port1: r,
      port2: i
    } = new MessageChannel;
    r.onmessage = ({
      data: e
    }) => {
      r.close(), i.close(), t(e)
    }, r.onmessageerror = ({
      data: e
    }) => {
      r.close(), i.close(), n(e)
    }, i.postMessage(e)
  }), Ri = async (e, t) => new e(await Li(t)), zi = (e, t, n, r) => {
    let i = ht.get(e);
    i === void 0 && (i = new WeakMap, ht.set(e, i));
    let a = Ri(n, r);
    return i.set(t, a), a
  }, Bi = (e, t, n, r, i, a, o, s, c, l, u, d, f) => (p, m, h, g) => {
    if (g.numberOfInputs === 0 && g.numberOfOutputs === 0) throw c();
    let _ = Array.isArray(g.outputChannelCount) ? g.outputChannelCount : Array.from(g.outputChannelCount);
    if (_.some(e => e < 1)) throw c();
    if (_.length !== g.numberOfOutputs) throw t();
    if (g.channelCountMode !== `explicit`) throw c();
    let v = g.channelCount * g.numberOfInputs,
      y = _.reduce((e, t) => e + t, 0),
      b = h.parameterDescriptors === void 0 ? 0 : h.parameterDescriptors.length;
    if (v + b > 6 || y > 6) throw c();
    let x = new MessageChannel,
      S = [],
      C = [];
    for (let e = 0; e < g.numberOfInputs; e += 1) S.push(o(p, {
      channelCount: g.channelCount,
      channelCountMode: g.channelCountMode,
      channelInterpretation: g.channelInterpretation,
      gain: 1
    })), C.push(i(p, {
      channelCount: g.channelCount,
      channelCountMode: `explicit`,
      channelInterpretation: `discrete`,
      numberOfOutputs: g.channelCount
    }));
    let w = [];
    if (h.parameterDescriptors !== void 0)
      for (let {
          defaultValue: e,
          maxValue: t,
          minValue: n,
          name: r
        }
        of h.parameterDescriptors) {
        let i = a(p, {
          channelCount: 1,
          channelCountMode: `explicit`,
          channelInterpretation: `discrete`,
          offset: g.parameterData[r] === void 0 ? e === void 0 ? 0 : e : g.parameterData[r]
        });
        Object.defineProperties(i.offset, {
          defaultValue: {
            get: () => e === void 0 ? 0 : e
          },
          maxValue: {
            get: () => t === void 0 ? Gt : t
          },
          minValue: {
            get: () => n === void 0 ? Wt : n
          }
        }), w.push(i)
      }
    let T = r(p, {
        channelCount: 1,
        channelCountMode: `explicit`,
        channelInterpretation: `speakers`,
        numberOfInputs: Math.max(1, v + b)
      }),
      E = Ii(m, p.sampleRate),
      D = s(p, E, v + b, Math.max(1, y)),
      O = i(p, {
        channelCount: Math.max(1, y),
        channelCountMode: `explicit`,
        channelInterpretation: `discrete`,
        numberOfOutputs: Math.max(1, y)
      }),
      ee = [];
    for (let e = 0; e < g.numberOfOutputs; e += 1) ee.push(r(p, {
      channelCount: 1,
      channelCountMode: `explicit`,
      channelInterpretation: `speakers`,
      numberOfInputs: _[e]
    }));
    for (let e = 0; e < g.numberOfInputs; e += 1) {
      S[e].connect(C[e]);
      for (let t = 0; t < g.channelCount; t += 1) C[e].connect(T, t, e * g.channelCount + t)
    }
    let te = new Vn(h.parameterDescriptors === void 0 ? [] : h.parameterDescriptors.map(({
      name: e
    }, t) => {
      let n = w[t];
      return n.connect(T, 0, v + t), n.start(0), [e, n.offset]
    }));
    T.connect(D);
    let ne = g.channelInterpretation,
      re = null,
      ie = g.numberOfOutputs === 0 ? [D] : ee,
      k = {
        get bufferSize() {
          return E
        },
        get channelCount() {
          return g.channelCount
        },
        set channelCount(e) {
          throw n()
        },
        get channelCountMode() {
          return g.channelCountMode
        },
        set channelCountMode(e) {
          throw n()
        },
        get channelInterpretation() {
          return ne
        },
        set channelInterpretation(e) {
          for (let t of S) t.channelInterpretation = e;
          ne = e
        },
        get context() {
          return D.context
        },
        get inputs() {
          return S
        },
        get numberOfInputs() {
          return g.numberOfInputs
        },
        get numberOfOutputs() {
          return g.numberOfOutputs
        },
        get onprocessorerror() {
          return re
        },
        set onprocessorerror(e) {
          typeof re == `function` && k.removeEventListener(`processorerror`, re), re = typeof e == `function` ? e : null, typeof re == `function` && k.addEventListener(`processorerror`, re)
        },
        get parameters() {
          return te
        },
        get port() {
          return x.port2
        },
        addEventListener(...e) {
          return D.addEventListener(e[0], e[1], e[2])
        },
        connect: e.bind(null, ie),
        disconnect: l.bind(null, ie),
        dispatchEvent(...e) {
          return D.dispatchEvent(e[0])
        },
        removeEventListener(...e) {
          return D.removeEventListener(e[0], e[1], e[2])
        }
      },
      ae = new Map;
    x.port1.addEventListener = (e => (...t) => {
      if (t[0] === `message`) {
        let e = typeof t[1] == `function` ? t[1] : typeof t[1] == `object` && t[1] !== null && typeof t[1].handleEvent == `function` ? t[1].handleEvent : null;
        if (e !== null) {
          let n = ae.get(t[1]);
          n === void 0 ? (t[1] = t => {
            u(p.currentTime, p.sampleRate, () => e(t))
          }, ae.set(e, t[1])) : t[1] = n
        }
      }
      return e.call(x.port1, t[0], t[1], t[2])
    })(x.port1.addEventListener), x.port1.removeEventListener = (e => (...t) => {
      if (t[0] === `message`) {
        let e = ae.get(t[1]);
        e !== void 0 && (ae.delete(t[1]), t[1] = e)
      }
      return e.call(x.port1, t[0], t[1], t[2])
    })(x.port1.removeEventListener);
    let oe = null;
    Object.defineProperty(x.port1, `onmessage`, {
      get: () => oe,
      set: e => {
        typeof oe == `function` && x.port1.removeEventListener(`message`, oe), oe = typeof e == `function` ? e : null, typeof oe == `function` && (x.port1.addEventListener(`message`, oe), x.port1.start())
      }
    }), h.prototype.port = x.port1;
    let se = null;
    zi(p, k, h, g).then(e => se = e);
    let ce = Kn(g.numberOfInputs, g.channelCount),
      A = Kn(g.numberOfOutputs, _),
      le = h.parameterDescriptors === void 0 ? [] : h.parameterDescriptors.reduce((e, {
        name: t
      }) => ({
        ...e,
        [t]: new Float32Array(128)
      }), {}),
      j = !0,
      ue = () => {
        g.numberOfOutputs > 0 && D.disconnect(O);
        for (let e = 0, t = 0; e < g.numberOfOutputs; e += 1) {
          let n = ee[e];
          for (let r = 0; r < _[e]; r += 1) O.disconnect(n, t + r, r);
          t += _[e]
        }
      },
      de = new Map;
    D.onaudioprocess = ({
      inputBuffer: e,
      outputBuffer: t
    }) => {
      if (se !== null) {
        let n = d(k);
        for (let r = 0; r < E; r += 128) {
          for (let t = 0; t < g.numberOfInputs; t += 1)
            for (let n = 0; n < g.channelCount; n += 1) Wn(e, ce[t], n, n, r);
          h.parameterDescriptors !== void 0 && h.parameterDescriptors.forEach(({
            name: t
          }, n) => {
            Wn(e, le, t, v + n, r)
          });
          for (let e = 0; e < g.numberOfInputs; e += 1)
            for (let t = 0; t < _[e]; t += 1) A[e][t].byteLength === 0 && (A[e][t] = new Float32Array(128));
          try {
            let e = ce.map((e, t) => {
              if (n[t].size > 0) return de.set(t, E / 128), e;
              let r = de.get(t);
              return r === void 0 ? [] : (e.every(e => e.every(e => e === 0)) && (r === 1 ? de.delete(t) : de.set(t, r - 1)), e)
            });
            j = u(p.currentTime + r / p.sampleRate, p.sampleRate, () => se.process(e, A, le));
            for (let e = 0, n = 0; e < g.numberOfOutputs; e += 1) {
              for (let i = 0; i < _[e]; i += 1) Gn(t, A[e], i, n + i, r);
              n += _[e]
            }
          } catch (e) {
            j = !1, k.dispatchEvent(new ErrorEvent(`processorerror`, {
              colno: e.colno,
              filename: e.filename,
              lineno: e.lineno,
              message: e.message
            }))
          }
          if (!j) {
            for (let e = 0; e < g.numberOfInputs; e += 1) {
              S[e].disconnect(C[e]);
              for (let t = 0; t < g.channelCount; t += 1) C[r].disconnect(T, t, e * g.channelCount + t)
            }
            if (h.parameterDescriptors !== void 0) {
              let e = h.parameterDescriptors.length;
              for (let t = 0; t < e; t += 1) {
                let e = w[t];
                e.disconnect(T, 0, v + t), e.stop()
              }
            }
            T.disconnect(D), D.onaudioprocess = null, fe ? ue() : he();
            break
          }
        }
      }
    };
    let fe = !1,
      pe = o(p, {
        channelCount: 1,
        channelCountMode: `explicit`,
        channelInterpretation: `discrete`,
        gain: 0
      }),
      me = () => D.connect(pe).connect(p.destination),
      he = () => {
        D.disconnect(pe), pe.disconnect()
      };
    return me(), f(k, () => {
      if (j) {
        he(), g.numberOfOutputs > 0 && D.connect(O);
        for (let e = 0, t = 0; e < g.numberOfOutputs; e += 1) {
          let n = ee[e];
          for (let r = 0; r < _[e]; r += 1) O.connect(n, t + r, r);
          t += _[e]
        }
      }
      fe = !0
    }, () => {
      j && (me(), ue()), fe = !1
    })
  }, Vi = (e, t) => {
    let n = e.createBiquadFilter();
    return Si(n, t), I(n, t, `Q`), I(n, t, `detune`), I(n, t, `frequency`), I(n, t, `gain`), F(n, t, `type`), n
  }, Hi = (e, t) => (n, r) => {
    let i = n.createChannelMerger(r.numberOfInputs);
    return e !== null && e.name === `webkitAudioContext` && t(n, i), Si(i, r), i
  }, Ui = e => {
    let t = e.numberOfOutputs;
    Object.defineProperty(e, `channelCount`, {
      get: () => t,
      set: e => {
        if (e !== t) throw qr()
      }
    }), Object.defineProperty(e, `channelCountMode`, {
      get: () => `explicit`,
      set: e => {
        if (e !== `explicit`) throw qr()
      }
    }), Object.defineProperty(e, `channelInterpretation`, {
      get: () => `discrete`,
      set: e => {
        if (e !== `discrete`) throw qr()
      }
    })
  }, Wi = (e, t) => {
    let n = e.createChannelSplitter(t.numberOfOutputs);
    return Si(n, t), Ui(n), n
  }, Gi = (e, t, n, r, i) => (a, o) => {
    if (a.createConstantSource === void 0) return n(a, o);
    let s = a.createConstantSource();
    return Si(s, o), I(s, o, `offset`), t(r, () => r(a)) || Oi(s), t(i, () => i(a)) || ki(s), e(a, s), s
  }, Ki = (e, t) => (e.connect = t.connect.bind(t), e.disconnect = t.disconnect.bind(t), e), qi = (e, t, n, r) => (i, {
    offset: a,
    ...o
  }) => {
    let s = i.createBuffer(1, 2, 44100),
      c = t(i, {
        buffer: null,
        channelCount: 2,
        channelCountMode: `max`,
        channelInterpretation: `speakers`,
        loop: !1,
        loopEnd: 0,
        loopStart: 0,
        playbackRate: 1
      }),
      l = n(i, {
        ...o,
        gain: a
      }),
      u = s.getChannelData(0);
    return u[0] = 1, u[1] = 1, c.buffer = s, c.loop = !0, e(i, c), r(Ki({
      get bufferSize() {},
      get channelCount() {
        return l.channelCount
      },
      set channelCount(e) {
        l.channelCount = e
      },
      get channelCountMode() {
        return l.channelCountMode
      },
      set channelCountMode(e) {
        l.channelCountMode = e
      },
      get channelInterpretation() {
        return l.channelInterpretation
      },
      set channelInterpretation(e) {
        l.channelInterpretation = e
      },
      get context() {
        return l.context
      },
      get inputs() {
        return []
      },
      get numberOfInputs() {
        return c.numberOfInputs
      },
      get numberOfOutputs() {
        return l.numberOfOutputs
      },
      get offset() {
        return l.gain
      },
      get onended() {
        return c.onended
      },
      set onended(e) {
        c.onended = e
      },
      addEventListener(...e) {
        return c.addEventListener(e[0], e[1], e[2])
      },
      dispatchEvent(...e) {
        return c.dispatchEvent(e[0])
      },
      removeEventListener(...e) {
        return c.removeEventListener(e[0], e[1], e[2])
      },
      start(e = 0) {
        c.start.call(c, e)
      },
      stop(e = 0) {
        c.stop.call(c, e)
      }
    }, l), () => c.connect(l), () => c.disconnect(l))
  }, Ji = (e, t) => (n, r) => {
    let i = n.createConvolver();
    if (Si(i, r), r.disableNormalization === i.normalize && (i.normalize = !r.disableNormalization), F(i, r, `buffer`), r.channelCount > 2 || (t(i, `channelCount`, e => () => e.call(i), t => n => {
        if (n > 2) throw e();
        return t.call(i, n)
      }), r.channelCountMode === `max`)) throw e();
    return t(i, `channelCountMode`, e => () => e.call(i), t => n => {
      if (n === `max`) throw e();
      return t.call(i, n)
    }), i
  }, Yi = (e, t) => {
    let n = e.createDelay(t.maxDelayTime);
    return Si(n, t), I(n, t, `delayTime`), n
  }, Xi = e => (t, n) => {
    let r = t.createDynamicsCompressor();
    if (Si(r, n), n.channelCount > 2 || n.channelCountMode === `max`) throw e();
    return I(r, n, `attack`), I(r, n, `knee`), I(r, n, `ratio`), I(r, n, `release`), I(r, n, `threshold`), r
  }, Zi = (e, t) => {
    let n = e.createGain();
    return Si(n, t), I(n, t, `gain`), n
  }, L = e => (t, n, r) => {
    if (t.createIIRFilter === void 0) return e(t, n, r);
    let i = t.createIIRFilter(r.feedforward, r.feedback);
    return Si(i, r), i
  };

function R(e, t) {
  let n = t[0] * t[0] + t[1] * t[1];
  return [(e[0] * t[0] + e[1] * t[1]) / n, (e[1] * t[0] - e[0] * t[1]) / n]
}

function Qi(e, t) {
  return [e[0] * t[0] - e[1] * t[1], e[0] * t[1] + e[1] * t[0]]
}

function $i(e, t) {
  let n = [0, 0];
  for (let r = e.length - 1; r >= 0; --r) n = Qi(n, t), n[0] += e[r];
  return n
}
var ea = (e, t, n, r) => (i, a, {
    channelCount: o,
    channelCountMode: s,
    channelInterpretation: c,
    feedback: l,
    feedforward: u
  }) => {
    let d = Ii(a, i.sampleRate),
      f = l instanceof Float64Array ? l : new Float64Array(l),
      p = u instanceof Float64Array ? u : new Float64Array(u),
      m = f.length,
      h = p.length,
      g = Math.min(m, h);
    if (m === 0 || m > 20) throw r();
    if (f[0] === 0) throw t();
    if (h === 0 || h > 20) throw r();
    if (p[0] === 0) throw t();
    if (f[0] !== 1) {
      for (let e = 0; e < h; e += 1) p[e] /= f[0];
      for (let e = 1; e < m; e += 1) f[e] /= f[0]
    }
    let _ = n(i, d, o, o);
    _.channelCount = o, _.channelCountMode = s, _.channelInterpretation = c;
    let v = [],
      y = [],
      b = [];
    for (let e = 0; e < o; e += 1) {
      v.push(0);
      let e = new Float32Array(32),
        t = new Float32Array(32);
      e.fill(0), t.fill(0), y.push(e), b.push(t)
    }
    _.onaudioprocess = e => {
      let t = e.inputBuffer,
        n = e.outputBuffer,
        r = t.numberOfChannels;
      for (let e = 0; e < r; e += 1) {
        let r = t.getChannelData(e),
          i = n.getChannelData(e);
        v[e] = ti(f, m, p, h, g, y[e], b[e], v[e], 32, r, i)
      }
    };
    let x = i.sampleRate / 2;
    return Ki({
      get bufferSize() {
        return d
      },
      get channelCount() {
        return _.channelCount
      },
      set channelCount(e) {
        _.channelCount = e
      },
      get channelCountMode() {
        return _.channelCountMode
      },
      set channelCountMode(e) {
        _.channelCountMode = e
      },
      get channelInterpretation() {
        return _.channelInterpretation
      },
      set channelInterpretation(e) {
        _.channelInterpretation = e
      },
      get context() {
        return _.context
      },
      get inputs() {
        return [_]
      },
      get numberOfInputs() {
        return _.numberOfInputs
      },
      get numberOfOutputs() {
        return _.numberOfOutputs
      },
      addEventListener(...e) {
        return _.addEventListener(e[0], e[1], e[2])
      },
      dispatchEvent(...e) {
        return _.dispatchEvent(e[0])
      },
      getFrequencyResponse(t, n, r) {
        if (t.length !== n.length || n.length !== r.length) throw e();
        let i = t.length;
        for (let e = 0; e < i; e += 1) {
          let i = -Math.PI * (t[e] / x),
            a = [Math.cos(i), Math.sin(i)],
            o = R($i(p, a), $i(f, a));
          n[e] = Math.sqrt(o[0] * o[0] + o[1] * o[1]), r[e] = Math.atan2(o[1], o[0])
        }
      },
      removeEventListener(...e) {
        return _.removeEventListener(e[0], e[1], e[2])
      }
    }, _)
  },
  ta = (e, t) => e.createMediaElementSource(t.mediaElement),
  na = (e, t) => {
    let n = e.createMediaStreamDestination();
    return Si(n, t), n.numberOfOutputs === 1 && Object.defineProperty(n, `numberOfOutputs`, {
      get: () => 0
    }), n
  },
  ra = (e, {
    mediaStream: t
  }) => {
    let n = t.getAudioTracks();
    n.sort((e, t) => e.id < t.id ? -1 : e.id > t.id ? 1 : 0);
    let r = n.slice(0, 1),
      i = e.createMediaStreamSource(new MediaStream(r));
    return Object.defineProperty(i, `mediaStream`, {
      value: t
    }), i
  },
  ia = (e, t) => (n, {
    mediaStreamTrack: r
  }) => {
    if (typeof n.createMediaStreamTrackSource == `function`) return n.createMediaStreamTrackSource(r);
    let i = new MediaStream([r]),
      a = n.createMediaStreamSource(i);
    if (r.kind !== `audio`) throw e();
    if (t(n)) throw TypeError();
    return a
  },
  aa = e => e === null ? null : e.hasOwnProperty(`OfflineAudioContext`) ? e.OfflineAudioContext : e.hasOwnProperty(`webkitOfflineAudioContext`) ? e.webkitOfflineAudioContext : null,
  oa = (e, t, n, r, i, a) => (o, s) => {
    let c = o.createOscillator();
    return Si(c, s), I(c, s, `detune`), I(c, s, `frequency`), s.periodicWave === void 0 ? F(c, s, `type`) : c.setPeriodicWave(s.periodicWave), t(n, () => n(o)) || Oi(c), t(r, () => r(o)) || a(c, o), t(i, () => i(o)) || ki(c), e(o, c), c
  },
  sa = e => (t, n) => {
    let r = t.createPanner();
    return r.orientationX === void 0 ? e(t, n) : (Si(r, n), I(r, n, `orientationX`), I(r, n, `orientationY`), I(r, n, `orientationZ`), I(r, n, `positionX`), I(r, n, `positionY`), I(r, n, `positionZ`), F(r, n, `coneInnerAngle`), F(r, n, `coneOuterAngle`), F(r, n, `coneOuterGain`), F(r, n, `distanceModel`), F(r, n, `maxDistance`), F(r, n, `panningModel`), F(r, n, `refDistance`), F(r, n, `rolloffFactor`), r)
  },
  ca = (e, t, n, r, i, a, o, s, c, l) => (u, {
    coneInnerAngle: d,
    coneOuterAngle: f,
    coneOuterGain: p,
    distanceModel: m,
    maxDistance: h,
    orientationX: g,
    orientationY: _,
    orientationZ: v,
    panningModel: y,
    positionX: b,
    positionY: x,
    positionZ: S,
    refDistance: C,
    rolloffFactor: w,
    ...T
  }) => {
    let E = u.createPanner();
    if (T.channelCount > 2 || T.channelCountMode === `max`) throw o();
    Si(E, T);
    let D = {
        channelCount: 1,
        channelCountMode: `explicit`,
        channelInterpretation: `discrete`
      },
      O = n(u, {
        ...D,
        channelInterpretation: `speakers`,
        numberOfInputs: 6
      }),
      ee = r(u, {
        ...T,
        gain: 1
      }),
      te = r(u, {
        ...D,
        gain: 1
      }),
      ne = r(u, {
        ...D,
        gain: 0
      }),
      re = r(u, {
        ...D,
        gain: 0
      }),
      ie = r(u, {
        ...D,
        gain: 0
      }),
      k = r(u, {
        ...D,
        gain: 0
      }),
      ae = r(u, {
        ...D,
        gain: 0
      }),
      oe = i(u, 256, 6, 1),
      se = a(u, {
        ...D,
        curve: new Float32Array([1, 1]),
        oversample: `none`
      }),
      ce = [g, _, v],
      A = [b, x, S],
      le = new Float32Array(1);
    oe.onaudioprocess = ({
      inputBuffer: e
    }) => {
      let t = [c(e, le, 0), c(e, le, 1), c(e, le, 2)];
      t.some((e, t) => e !== ce[t]) && (E.setOrientation(...t), ce = t);
      let n = [c(e, le, 3), c(e, le, 4), c(e, le, 5)];
      n.some((e, t) => e !== A[t]) && (E.setPosition(...n), A = n)
    }, Object.defineProperty(ne.gain, `defaultValue`, {
      get: () => 0
    }), Object.defineProperty(re.gain, `defaultValue`, {
      get: () => 0
    }), Object.defineProperty(ie.gain, `defaultValue`, {
      get: () => 0
    }), Object.defineProperty(k.gain, `defaultValue`, {
      get: () => 0
    }), Object.defineProperty(ae.gain, `defaultValue`, {
      get: () => 0
    });
    let j = {
      get bufferSize() {},
      get channelCount() {
        return E.channelCount
      },
      set channelCount(e) {
        if (e > 2) throw o();
        ee.channelCount = e, E.channelCount = e
      },
      get channelCountMode() {
        return E.channelCountMode
      },
      set channelCountMode(e) {
        if (e === `max`) throw o();
        ee.channelCountMode = e, E.channelCountMode = e
      },
      get channelInterpretation() {
        return E.channelInterpretation
      },
      set channelInterpretation(e) {
        ee.channelInterpretation = e, E.channelInterpretation = e
      },
      get coneInnerAngle() {
        return E.coneInnerAngle
      },
      set coneInnerAngle(e) {
        E.coneInnerAngle = e
      },
      get coneOuterAngle() {
        return E.coneOuterAngle
      },
      set coneOuterAngle(e) {
        E.coneOuterAngle = e
      },
      get coneOuterGain() {
        return E.coneOuterGain
      },
      set coneOuterGain(e) {
        if (e < 0 || e > 1) throw t();
        E.coneOuterGain = e
      },
      get context() {
        return E.context
      },
      get distanceModel() {
        return E.distanceModel
      },
      set distanceModel(e) {
        E.distanceModel = e
      },
      get inputs() {
        return [ee]
      },
      get maxDistance() {
        return E.maxDistance
      },
      set maxDistance(e) {
        if (e < 0) throw RangeError();
        E.maxDistance = e
      },
      get numberOfInputs() {
        return E.numberOfInputs
      },
      get numberOfOutputs() {
        return E.numberOfOutputs
      },
      get orientationX() {
        return te.gain
      },
      get orientationY() {
        return ne.gain
      },
      get orientationZ() {
        return re.gain
      },
      get panningModel() {
        return E.panningModel
      },
      set panningModel(e) {
        E.panningModel = e
      },
      get positionX() {
        return ie.gain
      },
      get positionY() {
        return k.gain
      },
      get positionZ() {
        return ae.gain
      },
      get refDistance() {
        return E.refDistance
      },
      set refDistance(e) {
        if (e < 0) throw RangeError();
        E.refDistance = e
      },
      get rolloffFactor() {
        return E.rolloffFactor
      },
      set rolloffFactor(e) {
        if (e < 0) throw RangeError();
        E.rolloffFactor = e
      },
      addEventListener(...e) {
        return ee.addEventListener(e[0], e[1], e[2])
      },
      dispatchEvent(...e) {
        return ee.dispatchEvent(e[0])
      },
      removeEventListener(...e) {
        return ee.removeEventListener(e[0], e[1], e[2])
      }
    };
    return d !== j.coneInnerAngle && (j.coneInnerAngle = d), f !== j.coneOuterAngle && (j.coneOuterAngle = f), p !== j.coneOuterGain && (j.coneOuterGain = p), m !== j.distanceModel && (j.distanceModel = m), h !== j.maxDistance && (j.maxDistance = h), g !== j.orientationX.value && (j.orientationX.value = g), _ !== j.orientationY.value && (j.orientationY.value = _), v !== j.orientationZ.value && (j.orientationZ.value = v), y !== j.panningModel && (j.panningModel = y), b !== j.positionX.value && (j.positionX.value = b), x !== j.positionY.value && (j.positionY.value = x), S !== j.positionZ.value && (j.positionZ.value = S), C !== j.refDistance && (j.refDistance = C), w !== j.rolloffFactor && (j.rolloffFactor = w), (ce[0] !== 1 || ce[1] !== 0 || ce[2] !== 0) && E.setOrientation(...ce), (A[0] !== 0 || A[1] !== 0 || A[2] !== 0) && E.setPosition(...A), l(Ki(j, E), () => {
      ee.connect(E), e(ee, se, 0, 0), se.connect(te).connect(O, 0, 0), se.connect(ne).connect(O, 0, 1), se.connect(re).connect(O, 0, 2), se.connect(ie).connect(O, 0, 3), se.connect(k).connect(O, 0, 4), se.connect(ae).connect(O, 0, 5), O.connect(oe).connect(u.destination)
    }, () => {
      ee.disconnect(E), s(ee, se, 0, 0), se.disconnect(te), te.disconnect(O), se.disconnect(ne), ne.disconnect(O), se.disconnect(re), re.disconnect(O), se.disconnect(ie), ie.disconnect(O), se.disconnect(k), k.disconnect(O), se.disconnect(ae), ae.disconnect(O), O.disconnect(oe), oe.disconnect(u.destination)
    })
  },
  la = e => (t, {
    disableNormalization: n,
    imag: r,
    real: i
  }) => {
    let a = r instanceof Float32Array ? r : new Float32Array(r),
      o = i instanceof Float32Array ? i : new Float32Array(i),
      s = t.createPeriodicWave(o, a, {
        disableNormalization: n
      });
    if (Array.from(r).length < 2) throw e();
    return s
  },
  ua = (e, t, n, r) => e.createScriptProcessor(t, n, r),
  da = (e, t) => (n, r) => {
    let i = r.channelCountMode;
    if (i === `clamped-max`) throw t();
    if (n.createStereoPanner === void 0) return e(n, r);
    let a = n.createStereoPanner();
    return Si(a, r), I(a, r, `pan`), Object.defineProperty(a, `channelCountMode`, {
      get: () => i,
      set: e => {
        if (e !== i) throw t()
      }
    }), a
  },
  fa = (e, t, n, r, i, a) => {
    let o = 16385,
      s = new Float32Array([1, 1]),
      c = Math.PI / 2,
      l = {
        channelCount: 1,
        channelCountMode: `explicit`,
        channelInterpretation: `discrete`
      },
      u = {
        ...l,
        oversample: `none`
      },
      d = (e, t, i, a) => {
        let d = new Float32Array(o),
          f = new Float32Array(o);
        for (let e = 0; e < o; e += 1) {
          let t = e / (o - 1) * c;
          d[e] = Math.cos(t), f[e] = Math.sin(t)
        }
        let p = n(e, {
            ...l,
            gain: 0
          }),
          m = r(e, {
            ...u,
            curve: d
          }),
          h = r(e, {
            ...u,
            curve: s
          }),
          g = n(e, {
            ...l,
            gain: 0
          }),
          _ = r(e, {
            ...u,
            curve: f
          });
        return {
          connectGraph() {
            t.connect(p), t.connect(h.inputs === void 0 ? h : h.inputs[0]), t.connect(g), h.connect(i), i.connect(m.inputs === void 0 ? m : m.inputs[0]), i.connect(_.inputs === void 0 ? _ : _.inputs[0]), m.connect(p.gain), _.connect(g.gain), p.connect(a, 0, 0), g.connect(a, 0, 1)
          },
          disconnectGraph() {
            t.disconnect(p), t.disconnect(h.inputs === void 0 ? h : h.inputs[0]), t.disconnect(g), h.disconnect(i), i.disconnect(m.inputs === void 0 ? m : m.inputs[0]), i.disconnect(_.inputs === void 0 ? _ : _.inputs[0]), m.disconnect(p.gain), _.disconnect(g.gain), p.disconnect(a, 0, 0), g.disconnect(a, 0, 1)
          }
        }
      },
      f = (e, i, a, d) => {
        let f = new Float32Array(o),
          p = new Float32Array(o),
          m = new Float32Array(o),
          h = new Float32Array(o),
          g = Math.floor(o / 2);
        for (let e = 0; e < o; e += 1)
          if (e > g) {
            let t = (e - g) / (o - 1 - g) * c;
            f[e] = Math.cos(t), p[e] = Math.sin(t), m[e] = 0, h[e] = 1
          } else {
            let t = e / (o - 1 - g) * c;
            f[e] = 1, p[e] = 0, m[e] = Math.cos(t), h[e] = Math.sin(t)
          } let _ = t(e, {
            channelCount: 2,
            channelCountMode: `explicit`,
            channelInterpretation: `discrete`,
            numberOfOutputs: 2
          }),
          v = n(e, {
            ...l,
            gain: 0
          }),
          y = r(e, {
            ...u,
            curve: f
          }),
          b = n(e, {
            ...l,
            gain: 0
          }),
          x = r(e, {
            ...u,
            curve: p
          }),
          S = r(e, {
            ...u,
            curve: s
          }),
          C = n(e, {
            ...l,
            gain: 0
          }),
          w = r(e, {
            ...u,
            curve: m
          }),
          T = n(e, {
            ...l,
            gain: 0
          }),
          E = r(e, {
            ...u,
            curve: h
          });
        return {
          connectGraph() {
            i.connect(_), i.connect(S.inputs === void 0 ? S : S.inputs[0]), _.connect(v, 0), _.connect(b, 0), _.connect(C, 1), _.connect(T, 1), S.connect(a), a.connect(y.inputs === void 0 ? y : y.inputs[0]), a.connect(x.inputs === void 0 ? x : x.inputs[0]), a.connect(w.inputs === void 0 ? w : w.inputs[0]), a.connect(E.inputs === void 0 ? E : E.inputs[0]), y.connect(v.gain), x.connect(b.gain), w.connect(C.gain), E.connect(T.gain), v.connect(d, 0, 0), C.connect(d, 0, 0), b.connect(d, 0, 1), T.connect(d, 0, 1)
          },
          disconnectGraph() {
            i.disconnect(_), i.disconnect(S.inputs === void 0 ? S : S.inputs[0]), _.disconnect(v, 0), _.disconnect(b, 0), _.disconnect(C, 1), _.disconnect(T, 1), S.disconnect(a), a.disconnect(y.inputs === void 0 ? y : y.inputs[0]), a.disconnect(x.inputs === void 0 ? x : x.inputs[0]), a.disconnect(w.inputs === void 0 ? w : w.inputs[0]), a.disconnect(E.inputs === void 0 ? E : E.inputs[0]), y.disconnect(v.gain), x.disconnect(b.gain), w.disconnect(C.gain), E.disconnect(T.gain), v.disconnect(d, 0, 0), C.disconnect(d, 0, 0), b.disconnect(d, 0, 1), T.disconnect(d, 0, 1)
          }
        }
      },
      p = (e, t, n, r, a) => {
        if (t === 1) return d(e, n, r, a);
        if (t === 2) return f(e, n, r, a);
        throw i()
      };
    return (t, {
      channelCount: r,
      channelCountMode: o,
      pan: s,
      ...c
    }) => {
      if (o === `max`) throw i();
      let l = e(t, {
          ...c,
          channelCount: 1,
          channelCountMode: o,
          numberOfInputs: 2
        }),
        u = n(t, {
          ...c,
          channelCount: r,
          channelCountMode: o,
          gain: 1
        }),
        d = n(t, {
          channelCount: 1,
          channelCountMode: `explicit`,
          channelInterpretation: `discrete`,
          gain: s
        }),
        {
          connectGraph: f,
          disconnectGraph: m
        } = p(t, r, u, d, l);
      Object.defineProperty(d.gain, `defaultValue`, {
        get: () => 0
      }), Object.defineProperty(d.gain, `maxValue`, {
        get: () => 1
      }), Object.defineProperty(d.gain, `minValue`, {
        get: () => -1
      });
      let h = {
          get bufferSize() {},
          get channelCount() {
            return u.channelCount
          },
          set channelCount(e) {
            u.channelCount !== e && (g && m(), {
              connectGraph: f,
              disconnectGraph: m
            } = p(t, e, u, d, l), g && f()), u.channelCount = e
          },
          get channelCountMode() {
            return u.channelCountMode
          },
          set channelCountMode(e) {
            if (e === `clamped-max` || e === `max`) throw i();
            u.channelCountMode = e
          },
          get channelInterpretation() {
            return u.channelInterpretation
          },
          set channelInterpretation(e) {
            u.channelInterpretation = e
          },
          get context() {
            return u.context
          },
          get inputs() {
            return [u]
          },
          get numberOfInputs() {
            return u.numberOfInputs
          },
          get numberOfOutputs() {
            return u.numberOfOutputs
          },
          get pan() {
            return d.gain
          },
          addEventListener(...e) {
            return u.addEventListener(e[0], e[1], e[2])
          },
          dispatchEvent(...e) {
            return u.dispatchEvent(e[0])
          },
          removeEventListener(...e) {
            return u.removeEventListener(e[0], e[1], e[2])
          }
        },
        g = !1;
      return a(Ki(h, l), () => {
        f(), g = !0
      }, () => {
        m(), g = !1
      })
    }
  },
  pa = (e, t, n, r, i, a, o) => (s, c) => {
    let l = s.createWaveShaper();
    if (a !== null && a.name === `webkitAudioContext` && s.createGain().gain.automationRate === void 0) return n(s, c);
    Si(l, c);
    let u = c.curve === null || c.curve instanceof Float32Array ? c.curve : new Float32Array(c.curve);
    if (u !== null && u.length < 2) throw t();
    F(l, {
      curve: u
    }, `curve`), F(l, c, `oversample`);
    let d = null,
      f = !1;
    return o(l, `curve`, e => () => e.call(l), t => n => (t.call(l, n), f && (r(n) && d === null ? d = e(s, l) : !r(n) && d !== null && (d(), d = null)), n)), i(l, () => {
      f = !0, r(l.curve) && (d = e(s, l))
    }, () => {
      f = !1, d !== null && (d(), d = null)
    })
  },
  ma = (e, t, n, r, i) => (a, {
    curve: o,
    oversample: s,
    ...c
  }) => {
    let l = a.createWaveShaper(),
      u = a.createWaveShaper();
    Si(l, c), Si(u, c);
    let d = n(a, {
        ...c,
        gain: 1
      }),
      f = n(a, {
        ...c,
        gain: -1
      }),
      p = n(a, {
        ...c,
        gain: 1
      }),
      m = n(a, {
        ...c,
        gain: -1
      }),
      h = null,
      g = !1,
      _ = null,
      v = {
        get bufferSize() {},
        get channelCount() {
          return l.channelCount
        },
        set channelCount(e) {
          d.channelCount = e, f.channelCount = e, l.channelCount = e, p.channelCount = e, u.channelCount = e, m.channelCount = e
        },
        get channelCountMode() {
          return l.channelCountMode
        },
        set channelCountMode(e) {
          d.channelCountMode = e, f.channelCountMode = e, l.channelCountMode = e, p.channelCountMode = e, u.channelCountMode = e, m.channelCountMode = e
        },
        get channelInterpretation() {
          return l.channelInterpretation
        },
        set channelInterpretation(e) {
          d.channelInterpretation = e, f.channelInterpretation = e, l.channelInterpretation = e, p.channelInterpretation = e, u.channelInterpretation = e, m.channelInterpretation = e
        },
        get context() {
          return l.context
        },
        get curve() {
          return _
        },
        set curve(n) {
          if (n !== null && n.length < 2) throw t();
          if (n === null) l.curve = n, u.curve = n;
          else {
            let e = n.length,
              t = new Float32Array(e + 2 - e % 2),
              r = new Float32Array(e + 2 - e % 2);
            t[0] = n[0], r[0] = -n[e - 1];
            let i = Math.ceil((e + 1) / 2),
              a = (e + 1) / 2 - 1;
            for (let o = 1; o < i; o += 1) {
              let s = o / i * a,
                c = Math.floor(s),
                l = Math.ceil(s);
              t[o] = c === l ? n[c] : (1 - (s - c)) * n[c] + (1 - (l - s)) * n[l], r[o] = c === l ? -n[e - 1 - c] : -((1 - (s - c)) * n[e - 1 - c]) - (1 - (l - s)) * n[e - 1 - l]
            }
            t[i] = e % 2 == 1 ? n[i - 1] : (n[i - 2] + n[i - 1]) / 2, l.curve = t, u.curve = r
          }
          _ = n, g && (r(_) && h === null ? h = e(a, d) : h !== null && (h(), h = null))
        },
        get inputs() {
          return [d]
        },
        get numberOfInputs() {
          return l.numberOfInputs
        },
        get numberOfOutputs() {
          return l.numberOfOutputs
        },
        get oversample() {
          return l.oversample
        },
        set oversample(e) {
          l.oversample = e, u.oversample = e
        },
        addEventListener(...e) {
          return d.addEventListener(e[0], e[1], e[2])
        },
        dispatchEvent(...e) {
          return d.dispatchEvent(e[0])
        },
        removeEventListener(...e) {
          return d.removeEventListener(e[0], e[1], e[2])
        }
      };
    return o !== null && (v.curve = o instanceof Float32Array ? o : new Float32Array(o)), s !== v.oversample && (v.oversample = s), i(Ki(v, p), () => {
      d.connect(l).connect(p), d.connect(f).connect(u).connect(m).connect(p), g = !0, r(_) && (h = e(a, d))
    }, () => {
      d.disconnect(l), l.disconnect(p), d.disconnect(f), f.disconnect(u), u.disconnect(m), m.disconnect(p), g = !1, h !== null && (h(), h = null)
    })
  },
  ha = () => new DOMException(``, `NotSupportedError`),
  ga = {
    numberOfChannels: 1
  },
  _a = (e, t, n, r, i) => class extends e {
    constructor(e, n, i) {
      let a;
      if (typeof e == `number` && n !== void 0 && i !== void 0) a = {
        length: n,
        numberOfChannels: e,
        sampleRate: i
      };
      else if (typeof e == `object`) a = e;
      else throw Error(`The given parameters are not valid.`);
      let {
        length: o,
        numberOfChannels: s,
        sampleRate: c
      } = {
        ...ga,
        ...a
      }, l = r(s, o, c);
      t(bi, () => bi(l)) || l.addEventListener(`statechange`, (() => {
        let e = 0,
          t = n => {
            this._state === `running` && (e > 0 ? (l.removeEventListener(`statechange`, t), n.stopImmediatePropagation(), this._waitForThePromiseToSettle(n)) : e += 1)
          };
        return t
      })()), super(l, s), this._length = o, this._nativeOfflineAudioContext = l, this._state = null
    }
    get length() {
      return this._nativeOfflineAudioContext.length === void 0 ? this._length : this._nativeOfflineAudioContext.length
    }
    get state() {
      return this._state === null ? this._nativeOfflineAudioContext.state : this._state
    }
    startRendering() {
      return this._state === `running` ? Promise.reject(n()) : (this._state = `running`, i(this.destination, this._nativeOfflineAudioContext).finally(() => {
        this._state = null, an(this)
      }))
    }
    _waitForThePromiseToSettle(e) {
      this._state === null ? this._nativeOfflineAudioContext.dispatchEvent(e) : setTimeout(() => this._waitForThePromiseToSettle(e))
    }
  },
  va = {
    channelCount: 2,
    channelCountMode: `max`,
    channelInterpretation: `speakers`,
    detune: 0,
    frequency: 440,
    periodicWave: void 0,
    type: `sine`
  },
  ya = (e, t, n, r, i, a, o) => class extends e {
    constructor(e, o) {
      let s = i(e),
        c = {
          ...va,
          ...o
        },
        l = n(s, c),
        u = a(s),
        d = u ? r() : null,
        f = e.sampleRate / 2;
      super(e, !1, l, d), this._detune = t(this, u, l.detune, 153600, -153600), this._frequency = t(this, u, l.frequency, f, -f), this._nativeOscillatorNode = l, this._onended = null, this._oscillatorNodeRenderer = d, this._oscillatorNodeRenderer !== null && c.periodicWave !== void 0 && (this._oscillatorNodeRenderer.periodicWave = c.periodicWave)
    }
    get detune() {
      return this._detune
    }
    get frequency() {
      return this._frequency
    }
    get onended() {
      return this._onended
    }
    set onended(e) {
      let t = typeof e == `function` ? o(this, e) : null;
      this._nativeOscillatorNode.onended = t;
      let n = this._nativeOscillatorNode.onended;
      this._onended = n !== null && n === t ? e : n
    }
    get type() {
      return this._nativeOscillatorNode.type
    }
    set type(e) {
      this._nativeOscillatorNode.type = e, this._oscillatorNodeRenderer !== null && (this._oscillatorNodeRenderer.periodicWave = null)
    }
    setPeriodicWave(e) {
      this._nativeOscillatorNode.setPeriodicWave(e), this._oscillatorNodeRenderer !== null && (this._oscillatorNodeRenderer.periodicWave = e)
    }
    start(e = 0) {
      if (this._nativeOscillatorNode.start(e), this._oscillatorNodeRenderer !== null && (this._oscillatorNodeRenderer.start = e), this.context.state !== `closed`) {
        Dt(this);
        let e = () => {
          this._nativeOscillatorNode.removeEventListener(`ended`, e), Kt(this) && kt(this)
        };
        this._nativeOscillatorNode.addEventListener(`ended`, e)
      }
    }
    stop(e = 0) {
      this._nativeOscillatorNode.stop(e), this._oscillatorNodeRenderer !== null && (this._oscillatorNodeRenderer.stop = e)
    }
  },
  ba = (e, t, n, r, i) => () => {
    let a = new WeakMap,
      o = null,
      s = null,
      c = null,
      l = async (l, u) => {
        let d = n(l),
          f = Lt(d, u);
        return f || (d = t(u, {
          channelCount: d.channelCount,
          channelCountMode: d.channelCountMode,
          channelInterpretation: d.channelInterpretation,
          detune: d.detune.value,
          frequency: d.frequency.value,
          periodicWave: o === null ? void 0 : o,
          type: d.type
        }), s !== null && d.start(s), c !== null && d.stop(c)), a.set(u, d), f ? (await e(u, l.detune, d.detune), await e(u, l.frequency, d.frequency)) : (await r(u, l.detune, d.detune), await r(u, l.frequency, d.frequency)), await i(l, u, d), d
      };
    return {
      set periodicWave(e) {
        o = e
      },
      set start(e) {
        s = e
      },
      set stop(e) {
        c = e
      },
      render(e, t) {
        let n = a.get(t);
        return n === void 0 ? l(e, t) : Promise.resolve(n)
      }
    }
  },
  xa = {
    channelCount: 2,
    channelCountMode: `clamped-max`,
    channelInterpretation: `speakers`,
    coneInnerAngle: 360,
    coneOuterAngle: 360,
    coneOuterGain: 0,
    distanceModel: `inverse`,
    maxDistance: 1e4,
    orientationX: 1,
    orientationY: 0,
    orientationZ: 0,
    panningModel: `equalpower`,
    positionX: 0,
    positionY: 0,
    positionZ: 0,
    refDistance: 1,
    rolloffFactor: 1
  },
  Sa = (e, t, n, r, i, a, o) => class extends e {
    constructor(e, s) {
      let c = i(e),
        l = n(c, {
          ...xa,
          ...s
        }),
        u = a(c),
        d = u ? r() : null;
      super(e, !1, l, d), this._nativePannerNode = l, this._orientationX = t(this, u, l.orientationX, Gt, Wt), this._orientationY = t(this, u, l.orientationY, Gt, Wt), this._orientationZ = t(this, u, l.orientationZ, Gt, Wt), this._positionX = t(this, u, l.positionX, Gt, Wt), this._positionY = t(this, u, l.positionY, Gt, Wt), this._positionZ = t(this, u, l.positionZ, Gt, Wt), o(this, 1)
    }
    get coneInnerAngle() {
      return this._nativePannerNode.coneInnerAngle
    }
    set coneInnerAngle(e) {
      this._nativePannerNode.coneInnerAngle = e
    }
    get coneOuterAngle() {
      return this._nativePannerNode.coneOuterAngle
    }
    set coneOuterAngle(e) {
      this._nativePannerNode.coneOuterAngle = e
    }
    get coneOuterGain() {
      return this._nativePannerNode.coneOuterGain
    }
    set coneOuterGain(e) {
      this._nativePannerNode.coneOuterGain = e
    }
    get distanceModel() {
      return this._nativePannerNode.distanceModel
    }
    set distanceModel(e) {
      this._nativePannerNode.distanceModel = e
    }
    get maxDistance() {
      return this._nativePannerNode.maxDistance
    }
    set maxDistance(e) {
      this._nativePannerNode.maxDistance = e
    }
    get orientationX() {
      return this._orientationX
    }
    get orientationY() {
      return this._orientationY
    }
    get orientationZ() {
      return this._orientationZ
    }
    get panningModel() {
      return this._nativePannerNode.panningModel
    }
    set panningModel(e) {
      this._nativePannerNode.panningModel = e
    }
    get positionX() {
      return this._positionX
    }
    get positionY() {
      return this._positionY
    }
    get positionZ() {
      return this._positionZ
    }
    get refDistance() {
      return this._nativePannerNode.refDistance
    }
    set refDistance(e) {
      this._nativePannerNode.refDistance = e
    }
    get rolloffFactor() {
      return this._nativePannerNode.rolloffFactor
    }
    set rolloffFactor(e) {
      this._nativePannerNode.rolloffFactor = e
    }
  },
  Ca = (e, t, n, r, i, a, o, s, c, l) => () => {
    let u = new WeakMap,
      d = null,
      f = async (f, p) => {
        let m = null,
          h = a(f),
          g = {
            channelCount: h.channelCount,
            channelCountMode: h.channelCountMode,
            channelInterpretation: h.channelInterpretation
          },
          _ = {
            ...g,
            coneInnerAngle: h.coneInnerAngle,
            coneOuterAngle: h.coneOuterAngle,
            coneOuterGain: h.coneOuterGain,
            distanceModel: h.distanceModel,
            maxDistance: h.maxDistance,
            panningModel: h.panningModel,
            refDistance: h.refDistance,
            rolloffFactor: h.rolloffFactor
          },
          v = Lt(h, p);
        if (`bufferSize` in h ? m = r(p, {
            ...g,
            gain: 1
          }) : v || (h = i(p, {
            ..._,
            orientationX: h.orientationX.value,
            orientationY: h.orientationY.value,
            orientationZ: h.orientationZ.value,
            positionX: h.positionX.value,
            positionY: h.positionY.value,
            positionZ: h.positionZ.value
          })), u.set(p, m === null ? h : m), m !== null) {
          if (d === null) {
            if (o === null) throw Error(`Missing the native OfflineAudioContext constructor.`);
            let e = new o(6, f.context.length, p.sampleRate),
              r = t(e, {
                channelCount: 1,
                channelCountMode: `explicit`,
                channelInterpretation: `speakers`,
                numberOfInputs: 6
              });
            r.connect(e.destination), d = (async () => {
              let t = await Promise.all([f.orientationX, f.orientationY, f.orientationZ, f.positionX, f.positionY, f.positionZ].map(async (t, r) => {
                let i = n(e, {
                  channelCount: 1,
                  channelCountMode: `explicit`,
                  channelInterpretation: `discrete`,
                  offset: r === 0 ? 1 : 0
                });
                return await s(e, t, i.offset), i
              }));
              for (let e = 0; e < 6; e += 1) t[e].connect(r, 0, e), t[e].start(0);
              return l(e)
            })()
          }
          let e = await d,
            a = r(p, {
              ...g,
              gain: 1
            });
          await c(f, p, a);
          let u = [];
          for (let t = 0; t < e.numberOfChannels; t += 1) u.push(e.getChannelData(t));
          let h = [u[0][0], u[1][0], u[2][0]],
            v = [u[3][0], u[4][0], u[5][0]],
            y = r(p, {
              ...g,
              gain: 1
            }),
            b = i(p, {
              ..._,
              orientationX: h[0],
              orientationY: h[1],
              orientationZ: h[2],
              positionX: v[0],
              positionY: v[1],
              positionZ: v[2]
            });
          a.connect(y).connect(b.inputs[0]), b.connect(m);
          for (let t = 128; t < e.length; t += 128) {
            let e = [u[0][t], u[1][t], u[2][t]],
              n = [u[3][t], u[4][t], u[5][t]];
            if (e.some((e, t) => e !== h[t]) || n.some((e, t) => e !== v[t])) {
              h = e, v = n;
              let o = t / p.sampleRate;
              y.gain.setValueAtTime(0, o), y = r(p, {
                ...g,
                gain: 0
              }), b = i(p, {
                ..._,
                orientationX: h[0],
                orientationY: h[1],
                orientationZ: h[2],
                positionX: v[0],
                positionY: v[1],
                positionZ: v[2]
              }), y.gain.setValueAtTime(1, o), a.connect(y).connect(b.inputs[0]), b.connect(m)
            }
          }
          return m
        }
        return v ? (await e(p, f.orientationX, h.orientationX), await e(p, f.orientationY, h.orientationY), await e(p, f.orientationZ, h.orientationZ), await e(p, f.positionX, h.positionX), await e(p, f.positionY, h.positionY), await e(p, f.positionZ, h.positionZ)) : (await s(p, f.orientationX, h.orientationX), await s(p, f.orientationY, h.orientationY), await s(p, f.orientationZ, h.orientationZ), await s(p, f.positionX, h.positionX), await s(p, f.positionY, h.positionY), await s(p, f.positionZ, h.positionZ)), gn(h) ? await c(f, p, h.inputs[0]) : await c(f, p, h), h
      };
    return {
      render(e, t) {
        let n = u.get(t);
        return n === void 0 ? f(e, t) : Promise.resolve(n)
      }
    }
  },
  wa = {
    disableNormalization: !1
  },
  Ta = (e, t, n, r) => class i {
    constructor(i, a) {
      let o = e(t(i), r({
        ...wa,
        ...a
      }));
      return n.add(o), o
    }
    static[Symbol.hasInstance](e) {
      return typeof e == `object` && !!e && Object.getPrototypeOf(e) === i.prototype || n.has(e)
    }
  },
  Ea = (e, t) => (n, r, i) => (e(r).replay(i), t(r, n, i)),
  Da = (e, t, n) => async (r, i, a) => {
    let o = e(r);
    await Promise.all(o.activeInputs.map((e, o) => Array.from(e).map(async ([e, s]) => {
      let c = await t(e).render(e, i),
        l = r.context.destination;
      !n(e) && (r !== l || !n(r)) && c.connect(a, s, o)
    })).reduce((e, t) => [...e, ...t], []))
  }, Oa = (e, t, n) => async (r, i, a) => {
    let o = t(r);
    await Promise.all(Array.from(o.activeInputs).map(async ([t, r]) => {
      let o = await e(t).render(t, i);
      n(t) || o.connect(a, r)
    }))
  }, ka = (e, t, n, r) => i => e(bi, () => bi(i)) ? Promise.resolve(e(r, r)).then(e => {
    if (!e) {
      let e = n(i, 512, 0, 1);
      i.oncomplete = () => {
        e.onaudioprocess = null, e.disconnect()
      }, e.onaudioprocess = () => i.currentTime, e.connect(i.destination)
    }
    return i.startRendering()
  }) : new Promise(e => {
    let n = t(i, {
      channelCount: 1,
      channelCountMode: `explicit`,
      channelInterpretation: `discrete`,
      gain: 0
    });
    i.oncomplete = t => {
      n.disconnect(), e(t.renderedBuffer)
    }, n.connect(i.destination), i.startRendering()
  }), z = e => (t, n) => {
    e.set(t, n)
  }, Aa = e => (t, n) => e.set(t, n), ja = (e, t, n, r, i, a, o, s) => (c, l) => n(c).render(c, l).then(() => Promise.all(Array.from(r(l)).map(e => n(e).render(e, l)))).then(() => i(l)).then(n => (typeof n.copyFromChannel == `function` ? t(a, () => a(n)) || s(n) : (o(n), Vt(n)), e.add(n), n)), Ma = {
    channelCount: 2,
    channelCountMode: `explicit`,
    channelInterpretation: `speakers`,
    pan: 0
  }, Na = (e, t, n, r, i, a) => class extends e {
    constructor(e, o) {
      let s = i(e),
        c = n(s, {
          ...Ma,
          ...o
        }),
        l = a(s),
        u = l ? r() : null;
      super(e, !1, c, u), this._pan = t(this, l, c.pan)
    }
    get pan() {
      return this._pan
    }
  }, Pa = (e, t, n, r, i) => () => {
    let a = new WeakMap,
      o = async (o, s) => {
        let c = n(o),
          l = Lt(c, s);
        return l || (c = t(s, {
          channelCount: c.channelCount,
          channelCountMode: c.channelCountMode,
          channelInterpretation: c.channelInterpretation,
          pan: c.pan.value
        })), a.set(s, c), l ? await e(s, o.pan, c.pan) : await r(s, o.pan, c.pan), gn(c) ? await i(o, s, c.inputs[0]) : await i(o, s, c), c
      };
    return {
      render(e, t) {
        let n = a.get(t);
        return n === void 0 ? o(e, t) : Promise.resolve(n)
      }
    }
  }, Fa = e => () => {
    if (e === null) return !1;
    try {
      new e({
        length: 1,
        sampleRate: 44100
      })
    } catch {
      return !1
    }
    return !0
  }, Ia = (e, t) => async () => {
    if (e === null) return !0;
    if (t === null) return !1;
    let n = new Blob([`class A extends AudioWorkletProcessor{process(i){this.port.postMessage(i,[i[0][0].buffer])}}registerProcessor("a",A)`], {
        type: `application/javascript; charset=utf-8`
      }),
      r = new t(1, 128, 44100),
      i = URL.createObjectURL(n),
      a = !1,
      o = !1;
    try {
      await r.audioWorklet.addModule(i);
      let t = new e(r, `a`, {
          numberOfOutputs: 0
        }),
        n = r.createOscillator();
      t.port.onmessage = () => a = !0, t.onprocessorerror = () => o = !0, n.connect(t), n.start(0), await r.startRendering(), await new Promise(e => setTimeout(e))
    } catch {} finally {
      URL.revokeObjectURL(i)
    }
    return a && !o
  }, La = (e, t) => () => {
    if (t === null) return Promise.resolve(!1);
    let n = new t(1, 1, 44100),
      r = e(n, {
        channelCount: 1,
        channelCountMode: `explicit`,
        channelInterpretation: `discrete`,
        gain: 0
      });
    return new Promise(e => {
      n.oncomplete = () => {
        r.disconnect(), e(n.currentTime !== 0)
      }, n.startRendering()
    })
  }, Ra = () => new DOMException(``, `UnknownError`), za = {
    channelCount: 2,
    channelCountMode: `max`,
    channelInterpretation: `speakers`,
    curve: null,
    oversample: `none`
  }, Ba = (e, t, n, r, i, a, o) => class extends e {
    constructor(e, t) {
      let s = i(e),
        c = n(s, {
          ...za,
          ...t
        }),
        l = a(s) ? r() : null;
      super(e, !0, c, l), this._isCurveNullified = !1, this._nativeWaveShaperNode = c, o(this, 1)
    }
    get curve() {
      return this._isCurveNullified ? null : this._nativeWaveShaperNode.curve
    }
    set curve(e) {
      if (e === null) this._isCurveNullified = !0, this._nativeWaveShaperNode.curve = new Float32Array([0, 0]);
      else {
        if (e.length < 2) throw t();
        this._isCurveNullified = !1, this._nativeWaveShaperNode.curve = e
      }
    }
    get oversample() {
      return this._nativeWaveShaperNode.oversample
    }
    set oversample(e) {
      this._nativeWaveShaperNode.oversample = e
    }
  }, Va = (e, t, n) => () => {
    let r = new WeakMap,
      i = async (i, a) => {
        let o = t(i);
        return Lt(o, a) || (o = e(a, {
          channelCount: o.channelCount,
          channelCountMode: o.channelCountMode,
          channelInterpretation: o.channelInterpretation,
          curve: o.curve,
          oversample: o.oversample
        })), r.set(a, o), gn(o) ? await n(i, a, o.inputs[0]) : await n(i, a, o), o
      };
    return {
      render(e, t) {
        let n = r.get(t);
        return n === void 0 ? i(e, t) : Promise.resolve(n)
      }
    }
  }, Ha = () => typeof window > `u` ? null : window, Ua = (e, t) => n => {
    n.copyFromChannel = (r, i, a = 0) => {
      let o = e(a),
        s = e(i);
      if (s >= n.numberOfChannels) throw t();
      let c = n.length,
        l = n.getChannelData(s),
        u = r.length;
      for (let e = o < 0 ? -o : 0; e + o < c && e < u; e += 1) r[e] = l[e + o]
    }, n.copyToChannel = (r, i, a = 0) => {
      let o = e(a),
        s = e(i);
      if (s >= n.numberOfChannels) throw t();
      let c = n.length,
        l = n.getChannelData(s),
        u = r.length;
      for (let e = o < 0 ? -o : 0; e + o < c && e < u; e += 1) l[e + o] = r[e]
    }
  }, Wa = e => t => {
    t.copyFromChannel = (n => (r, i, a = 0) => {
      let o = e(a),
        s = e(i);
      if (o < t.length) return n.call(t, r, s, o)
    })(t.copyFromChannel), t.copyToChannel = (n => (r, i, a = 0) => {
      let o = e(a),
        s = e(i);
      if (o < t.length) return n.call(t, r, s, o)
    })(t.copyToChannel)
  }, Ga = e => (t, n) => {
    let r = n.createBuffer(1, 1, 44100);
    t.buffer === null && (t.buffer = r), e(t, `buffer`, e => () => {
      let n = e.call(t);
      return n === r ? null : n
    }, e => n => e.call(t, n === null ? r : n))
  }, Ka = (e, t) => (n, r) => {
    r.channelCount = 1, r.channelCountMode = `explicit`, Object.defineProperty(r, `channelCount`, {
      get: () => 1,
      set: () => {
        throw e()
      }
    }), Object.defineProperty(r, `channelCountMode`, {
      get: () => `explicit`,
      set: () => {
        throw e()
      }
    });
    let i = n.createBufferSource();
    t(r, () => {
      let e = r.numberOfInputs;
      for (let t = 0; t < e; t += 1) i.connect(r, 0, t)
    }, () => i.disconnect(r))
  }, qa = (e, t, n) => e.copyFromChannel === void 0 ? e.getChannelData(n)[0] : (e.copyFromChannel(t, n), t[0]), Ja = e => {
    if (e === null) return !1;
    let t = e.length;
    return t % 2 == 0 ? e[t / 2 - 1] + e[t / 2] !== 0 : e[Math.floor(t / 2)] !== 0
  }, Ya = (e, t, n, r) => {
    let i = e;
    for (; !i.hasOwnProperty(t);) i = Object.getPrototypeOf(i);
    let {
      get: a,
      set: o
    } = Object.getOwnPropertyDescriptor(i, t);
    Object.defineProperty(e, t, {
      get: n(a),
      set: r(o)
    })
  }, Xa = e => ({
    ...e,
    outputChannelCount: e.outputChannelCount === void 0 ? e.numberOfInputs === 1 && e.numberOfOutputs === 1 ? [e.channelCount] : Array.from({
      length: e.numberOfOutputs
    }, () => 1) : e.outputChannelCount
  }), Za = e => ({
    ...e,
    channelCount: e.numberOfOutputs
  }), Qa = e => {
    let {
      imag: t,
      real: n
    } = e;
    return t === void 0 ? n === void 0 ? {
      ...e,
      imag: [0, 0],
      real: [0, 0]
    } : {
      ...e,
      imag: Array.from(n, () => 0),
      real: n
    } : n === void 0 ? {
      ...e,
      imag: t,
      real: Array.from(t, () => 0)
    } : {
      ...e,
      imag: t,
      real: n
    }
  }, $a = (e, t, n) => {
    try {
      e.setValueAtTime(t, n)
    } catch (r) {
      if (r.code !== 9) throw r;
      $a(e, t, n + 1e-7)
    }
  }, eo = e => {
    let t = e.createBufferSource();
    t.start();
    try {
      t.start()
    } catch {
      return !0
    }
    return !1
  }, to = e => {
    let t = e.createBufferSource();
    t.buffer = e.createBuffer(1, 1, 44100);
    try {
      t.start(0, 1)
    } catch {
      return !1
    }
    return !0
  }, no = e => {
    let t = e.createBufferSource();
    t.start();
    try {
      t.stop()
    } catch {
      return !1
    }
    return !0
  }, ro = e => {
    let t = e.createOscillator();
    try {
      t.start(-1)
    } catch (e) {
      return e instanceof RangeError
    }
    return !1
  }, io = e => {
    let t = e.createBuffer(1, 1, 44100),
      n = e.createBufferSource();
    n.buffer = t, n.start(), n.stop();
    try {
      return n.stop(), !0
    } catch {
      return !1
    }
  }, ao = e => {
    let t = e.createOscillator();
    try {
      t.stop(-1)
    } catch (e) {
      return e instanceof RangeError
    }
    return !1
  }, oo = e => {
    let {
      port1: t,
      port2: n
    } = new MessageChannel;
    try {
      t.postMessage(e)
    } finally {
      t.close(), n.close()
    }
  }, so = e => {
    e.start = (t => (n = 0, r = 0, i) => {
      let a = e.buffer,
        o = a === null ? r : Math.min(a.duration, r);
      a !== null && o > a.duration - .5 / e.context.sampleRate ? t.call(e, n, 0, 0) : t.call(e, n, o, i)
    })(e.start)
  }, co = (e, t) => {
    let n = t.createGain();
    e.connect(n);
    let r = (t => () => {
      t.call(e, n), e.removeEventListener(`ended`, r)
    })(e.disconnect);
    e.addEventListener(`ended`, r), Ki(e, n), e.stop = (t => {
      let r = !1;
      return (i = 0) => {
        if (r) try {
          t.call(e, i)
        } catch {
          n.gain.setValueAtTime(0, i)
        } else t.call(e, i), r = !0
      }
    })(e.stop)
  }, lo = (e, t) => n => {
    let r = {
      value: e
    };
    return Object.defineProperties(n, {
      currentTarget: r,
      target: r
    }), typeof t == `function` ? t.call(e, n) : t.handleEvent.call(e, n)
  }, uo = rt(pn), fo = Mt(pn), po = Tr(wt), mo = new WeakMap, ho = Wr(mo), go = er(new Map, new WeakMap), _o = Ha(), vo = Ti(go, Bt), yo = Ur(tn), bo = Da(tn, yo, wn), xo = Rt(vo, N, bo), B = Jr(dt), So = aa(_o), V = pi(So), Co = new WeakMap, wo = Ir(lo), To = ji(_o), Eo = li(To), Do = ui(_o), Oo = di(_o), ko = Ni(_o), H = Rn(it(st), jt(uo, fo, _n, po, Sn, tn, ho, Et, N, pn, Kt, wn, Tn), go, ii(pt, Sn, tn, N, Cn, Kt), Bt, Zr, ha, xr(_n, pt, tn, N, Cn, B, Kt, V), Or(Co, tn, Ct), wo, B, Eo, Do, Oo, V, ko), Ao = It(H, xo, Bt, vo, B, V), jo = new WeakSet, Mo = Ei(_o), No = pr(new Uint32Array(1)), Po = Ua(No, Bt), Fo = Wa(No), Io = Ut(jo, go, ha, Mo, So, Fa(Mo), Po, Fo), Lo = Nt(Zi), Ro = Oa(yo, nn, wn), zo = sr(Ro), Bo = Ai(Lo, go, eo, to, no, ro, io, ao, so, Ga(Ya), co), Vo = Ea(Gr(nn), Ro), Ho = Yt(zo, Bo, N, Vo, bo), Uo = zn(at(lt), Co, ut, Bn, tt.createCancelAndHoldAutomationEvent, tt.createCancelScheduledValuesAutomationEvent, tt.createExponentialRampToValueAutomationEvent, tt.createLinearRampToValueAutomationEvent, tt.createSetTargetAutomationEvent, tt.createSetValueAutomationEvent, tt.createSetValueCurveAutomationEvent, To, $a), Wo = Jt(H, Ho, Uo, qr, Bo, B, V, lo), Go = cn(H, ln, Bt, qr, Mi(Zi, Ya), B, V, bo), Ko = $n(zo, Vi, N, Vo, bo), qo = Aa(mo), Jo = Qn(H, Uo, Ko, Zr, Vi, B, V, qo), Yo = xi(pn, Do), Xo = Hi(To, Ka(qr, Yo)), Zo = nr(H, rr(Xo, N, bo), Xo, B, V), Qo = ar(H, or(Wi, N, bo), Wi, B, V, Za), $o = Gi(Lo, go, qi(Lo, Bo, Zi, Yo), ro, ao), es = dr(H, Uo, fr(zo, $o, N, Vo, bo), $o, B, V, lo), ts = Ji(ha, Ya), ns = hr(H, gr(ts, N, bo), ts, B, V, qo), rs = Cr(H, Uo, wr(zo, Yi, N, Vo, bo), Yi, B, V, qo), is = Xi(ha), as = Mr(H, Uo, Nr(zo, is, N, Vo, bo), is, ha, B, V, qo), os = Br(H, Uo, Vr(zo, Zi, N, Vo, bo), Zi, B, V), ss = ea(Zr, qr, ua, ha), cs = ka(go, Zi, ua, La(Zi, So)), ls = ri(Bo, N, So, bo, cs), us = ei(H, L(ss), ls, B, V, qo), ds = un(Uo, Xo, $o, ua, ha, qa, V, Ya), fs = new WeakMap, ps = yi(Go, ds, wo, V, fs, lo), ms = oa(Lo, go, ro, io, ao, co), hs = ya(H, Uo, ms, ba(zo, ms, N, Vo, bo), B, V, lo), gs = lr(Bo), _s = pa(gs, qr, ma(gs, qr, Zi, Ja, Yo), Ja, Yo, To, Ya), vs = sa(ca(_n, qr, Xo, Zi, ua, _s, ha, Sn, qa, Yo)), ys = Sa(H, Uo, vs, Ca(zo, Xo, $o, Zi, vs, N, So, Vo, bo, cs), B, V, qo), bs = Ta(la(Bt), B, new WeakSet, Qa), xs = da(fa(Xo, Wi, Zi, _s, ha, Yo), ha), Ss = Na(H, Uo, xs, Pa(zo, xs, N, Vo, bo), B, V), Cs = Ba(H, qr, _s, Va(_s, N, bo), B, V, qo), ws = mi(_o), Ts = Lr(_o), Es = new WeakMap, Ds = Yr(Es, So), Os = ws ? St(go, ha, Fr(_o), Ts, Rr(nt), B, Ds, V, ko, new WeakMap, new WeakMap, Ia(ko, So), _o) : void 0, ks = fi(Eo, V), As = Xn(Os, Ao, Io, Wo, Jo, Zo, Qo, es, ns, br(jo, go, vr, Pr, new WeakSet, B, ks, zt, bi, Po, Fo), rs, as, os, us, ps, hs, ys, bs, Ss, Cs), js = sn(As, qr, ha, Ra, P(H, ta, B, V), gi(H, na, B, V), _i(H, ra, B, V), vi(H, ia(qr, V), B), To), Ms = Xr(fs), Ns = Pt(Ms), Ps = cr(Bt), Fs = Er(Ms), Is = Ar(Bt), Ls = new WeakMap, Rs = Fi(qr, Bi(Ps, Bt, qr, Xo, Wi, $o, Zi, ua, ha, Is, Ts, Hr(Ls, Ct), Yo), Zi, ha, Yo), zs = Yn(zo, Ps, Bo, Xo, Wi, $o, Zi, Fs, Is, Ts, N, ko, So, Vo, bo, cs), Bs = Kr(Es), Vs = z(Ls), Hs = ws ? Un(Ns, H, Uo, zs, Rs, tn, Bs, B, V, ko, Xa, Vs, oo, lo) : void 0, Us = _a(As, go, qr, _r(ha, So), ja(jo, go, yo, Ms, cs, zt, Po, Fo)), Ws = ai(dt, Eo), Gs = oi(ct, Do), Ks = si(ut, Oo), qs = ci(dt, V);

function Js(e) {
  return e === void 0
}

function U(e) {
  return e !== void 0
}

function Ys(e) {
  return typeof e == `function`
}

function Xs(e) {
  return typeof e == `number`
}

function Zs(e) {
  return Object.prototype.toString.call(e) === `[object Object]` && e.constructor === Object
}

function Qs(e) {
  return typeof e == `boolean`
}

function $s(e) {
  return Array.isArray(e)
}

function ec(e) {
  return typeof e == `string`
}

function tc(e) {
  return ec(e) && /^([a-g]{1}(?:b|#|x|bb)?)(-?[0-9]+)/i.test(e)
}

function W(e, t) {
  if (!e) throw Error(t)
}

function nc(e, t, n = 1 / 0) {
  if (!(t <= e && e <= n)) throw RangeError(`Value must be within [${t}, ${n}], got: ${e}`)
}

function rc(e) {
  !e.isOffline && e.state !== `running` && uc(`The AudioContext is "suspended". Invoke Tone.start() from a user action to start the audio.`)
}
var ic = !1,
  ac = !1;

function oc(e) {
  ic = e
}

function sc(e) {
  Js(e) && ic && !ac && (ac = !0, uc(`Events scheduled inside of scheduled callbacks should use the passed in scheduling time. See https://github.com/Tonejs/Tone.js/wiki/Accurate-Timing`))
}
var cc = console;

function lc(...e) {
  cc.log(...e)
}

function uc(...e) {
  cc.warn(...e)
}

function dc(e) {
  return new js(e)
}

function fc(e, t, n) {
  return new Us(e, t, n)
}
var pc = typeof self == `object` ? self : null,
  mc = pc && (pc.hasOwnProperty(`AudioContext`) || pc.hasOwnProperty(`webkitAudioContext`));

function hc(e, t, n) {
  return W(U(Hs), `AudioWorkletNode only works in a secure context (https or localhost)`), new(e instanceof pc?.BaseAudioContext ? pc?.AudioWorkletNode : Hs)(e, t, n)
}

function gc(e, t, n, r) {
  var i = arguments.length,
    a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r,
    o;
  if (typeof Reflect == `object` && typeof Reflect.decorate == `function`) a = Reflect.decorate(e, t, n, r);
  else
    for (var s = e.length - 1; s >= 0; s--)(o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
  return i > 3 && a && Object.defineProperty(t, n, a), a
}

function G(e, t, n, r) {
  function i(e) {
    return e instanceof n ? e : new n(function(t) {
      t(e)
    })
  }
  return new(n ||= Promise)(function(n, a) {
    function o(e) {
      try {
        c(r.next(e))
      } catch (e) {
        a(e)
      }
    }

    function s(e) {
      try {
        c(r.throw(e))
      } catch (e) {
        a(e)
      }
    }

    function c(e) {
      e.done ? n(e.value) : i(e.value).then(o, s)
    }
    c((r = r.apply(e, t || [])).next())
  })
}
var _c = class {
  constructor(e, t, n, r) {
    this._callback = e, this._type = t, this._minimumUpdateInterval = Math.max(128 / (r || 44100), .001), this.updateInterval = n, this._createClock()
  }
  _createWorker() {
    let e = new Blob([`
			// the initial timeout time
			let timeoutTime =  ${(this._updateInterval*1e3).toFixed(1)};
			// onmessage callback
			self.onmessage = function(msg){
				timeoutTime = parseInt(msg.data);
			};
			// the tick function which posts a message
			// and schedules a new tick
			function tick(){
				setTimeout(tick, timeoutTime);
				self.postMessage('tick');
			}
			// call tick initially
			tick();
			`], {
        type: `text/javascript`
      }),
      t = URL.createObjectURL(e),
      n = new Worker(t);
    n.onmessage = this._callback.bind(this), this._worker = n
  }
  _createTimeout() {
    this._timeout = setTimeout(() => {
      this._createTimeout(), this._callback()
    }, this._updateInterval * 1e3)
  }
  _createClock() {
    if (this._type === `worker`) try {
      this._createWorker()
    } catch {
      this._type = `timeout`, this._createClock()
    } else this._type === `timeout` && this._createTimeout()
  }
  _disposeClock() {
    this._timeout && clearTimeout(this._timeout), this._worker && (this._worker.terminate(), this._worker.onmessage = null)
  }
  get updateInterval() {
    return this._updateInterval
  }
  set updateInterval(e) {
    var t;
    this._updateInterval = Math.max(e, this._minimumUpdateInterval), this._type === `worker` && ((t = this._worker) == null || t.postMessage(this._updateInterval * 1e3))
  }
  get type() {
    return this._type
  }
  set type(e) {
    this._disposeClock(), this._type = e, this._createClock()
  }
  dispose() {
    this._disposeClock()
  }
};

function K(e) {
  return Ks(e)
}

function vc(e) {
  return Gs(e)
}

function yc(e) {
  return qs(e)
}

function bc(e) {
  return Ws(e)
}

function xc(e) {
  return e instanceof Io
}

function Sc(e, t) {
  return e === `value` || K(t) || vc(t) || xc(t)
}

function Cc(e, ...t) {
  if (!t.length) return e;
  let n = t.shift();
  if (Zs(e) && Zs(n))
    for (let t in n) Sc(t, n[t]) ? e[t] = n[t] : Zs(n[t]) ? (e[t] || Object.assign(e, {
      [t]: {}
    }), Cc(e[t], n[t])) : Object.assign(e, {
      [t]: n[t]
    });
  return Cc(e, ...t)
}

function wc(e, t) {
  return e.length === t.length && e.every((e, n) => t[n] === e)
}

function q(e, t, n = [], r) {
  let i = {},
    a = Array.from(t);
  if (Zs(a[0]) && r && !Reflect.has(a[0], r) && (Object.keys(a[0]).some(t => Reflect.has(e, t)) || (Cc(i, {
      [r]: a[0]
    }), n.splice(n.indexOf(r), 1), a.shift())), a.length === 1 && Zs(a[0])) Cc(i, a[0]);
  else
    for (let e = 0; e < n.length; e++) U(a[e]) && (i[n[e]] = a[e]);
  return Cc(e, i)
}

function Tc(e) {
  return e.constructor.getDefaults()
}

function Ec(e, t) {
  return Js(e) ? t : e
}

function Dc(e, t) {
  return t.forEach(t => {
    Reflect.has(e, t) && delete e[t]
  }), e
}
var Oc = class {
  constructor() {
    this.debug = !1, this._wasDisposed = !1
  }
  static getDefaults() {
    return {}
  }
  log(...e) {
    (this.debug || pc && this.toString() === pc.TONE_DEBUG_CLASS) && lc(this, ...e)
  }
  dispose() {
    return this._wasDisposed = !0, this
  }
  get disposed() {
    return this._wasDisposed
  }
  toString() {
    return this.name
  }
};
Oc.version = Ue;
var kc = 1e-6;

function Ac(e, t) {
  return e > t + kc
}

function jc(e, t) {
  return Ac(e, t) || Nc(e, t)
}

function Mc(e, t) {
  return e + kc < t
}

function Nc(e, t) {
  return Math.abs(e - t) < kc
}

function Pc(e, t, n) {
  return Math.max(Math.min(e, n), t)
}
var Fc = class e extends Oc {
    constructor() {
      super(), this.name = `Timeline`, this._timeline = [];
      let t = q(e.getDefaults(), arguments, [`memory`]);
      this.memory = t.memory, this.increasing = t.increasing
    }
    static getDefaults() {
      return {
        memory: 1 / 0,
        increasing: !1
      }
    }
    get length() {
      return this._timeline.length
    }
    add(e) {
      if (W(Reflect.has(e, `time`), `Timeline: events must have a time attribute`), e.time = e.time.valueOf(), this.increasing && this.length) {
        let t = this._timeline[this.length - 1];
        W(jc(e.time, t.time), `The time must be greater than or equal to the last scheduled time`), this._timeline.push(e)
      } else {
        let t = this._search(e.time);
        this._timeline.splice(t + 1, 0, e)
      }
      if (this.length > this.memory) {
        let e = this.length - this.memory;
        this._timeline.splice(0, e)
      }
      return this
    }
    remove(e) {
      let t = this._timeline.indexOf(e);
      return t !== -1 && this._timeline.splice(t, 1), this
    }
    get(e, t = `time`) {
      let n = this._search(e, t);
      return n === -1 ? null : this._timeline[n]
    }
    peek() {
      return this._timeline[0]
    }
    shift() {
      return this._timeline.shift()
    }
    getAfter(e, t = `time`) {
      let n = this._search(e, t);
      return n + 1 < this._timeline.length ? this._timeline[n + 1] : null
    }
    getBefore(e) {
      let t = this._timeline.length;
      if (t > 0 && this._timeline[t - 1].time < e) return this._timeline[t - 1];
      let n = this._search(e);
      return n - 1 >= 0 ? this._timeline[n - 1] : null
    }
    cancel(e) {
      if (this._timeline.length > 1) {
        let t = this._search(e);
        if (t >= 0)
          if (Nc(this._timeline[t].time, e)) {
            for (let n = t; n >= 0 && Nc(this._timeline[n].time, e); n--) t = n;
            this._timeline = this._timeline.slice(0, t)
          } else this._timeline = this._timeline.slice(0, t + 1);
        else this._timeline = []
      } else this._timeline.length === 1 && jc(this._timeline[0].time, e) && (this._timeline = []);
      return this
    }
    cancelBefore(e) {
      let t = this._search(e);
      return t >= 0 && (this._timeline = this._timeline.slice(t + 1)), this
    }
    previousEvent(e) {
      let t = this._timeline.indexOf(e);
      return t > 0 ? this._timeline[t - 1] : null
    }
    _search(e, t = `time`) {
      if (this._timeline.length === 0) return -1;
      let n = 0,
        r = this._timeline.length,
        i = r;
      if (r > 0 && this._timeline[r - 1][t] <= e) return r - 1;
      for (; n < i;) {
        let r = Math.floor(n + (i - n) / 2),
          a = this._timeline[r],
          o = this._timeline[r + 1];
        if (Nc(a[t], e)) {
          for (let n = r; n < this._timeline.length; n++) {
            let i = this._timeline[n];
            if (Nc(i[t], e)) r = n;
            else break
          }
          return r
        } else if (Mc(a[t], e) && Ac(o[t], e)) return r;
        else Ac(a[t], e) ? i = r : n = r + 1
      }
      return -1
    }
    _iterate(e, t = 0, n = this._timeline.length - 1) {
      this._timeline.slice(t, n + 1).forEach(e)
    }
    forEach(e) {
      return this._iterate(e), this
    }
    forEachBefore(e, t) {
      let n = this._search(e);
      return n !== -1 && this._iterate(t, 0, n), this
    }
    forEachAfter(e, t) {
      let n = this._search(e);
      return this._iterate(t, n + 1), this
    }
    forEachBetween(e, t, n) {
      let r = this._search(e),
        i = this._search(t);
      return r !== -1 && i !== -1 ? (this._timeline[r].time !== e && (r += 1), this._timeline[i].time === t && --i, this._iterate(n, r, i)) : r === -1 && this._iterate(n, 0, i), this
    }
    forEachFrom(e, t) {
      let n = this._search(e);
      for (; n >= 0 && this._timeline[n].time >= e;) n--;
      return this._iterate(t, n + 1), this
    }
    forEachAtTime(e, t) {
      let n = this._search(e);
      if (n !== -1 && Nc(this._timeline[n].time, e)) {
        let r = n;
        for (let t = n; t >= 0 && Nc(this._timeline[t].time, e); t--) r = t;
        this._iterate(e => {
          t(e)
        }, r, n)
      }
      return this
    }
    dispose() {
      return super.dispose(), this._timeline = [], this
    }
  },
  Ic = [];

function Lc(e) {
  Ic.push(e)
}

function Rc(e) {
  Ic.forEach(t => t(e))
}
var zc = [];

function Bc(e) {
  zc.push(e)
}

function Vc(e) {
  zc.forEach(t => t(e))
}
var Hc = class e extends Oc {
    constructor() {
      super(...arguments), this.name = `Emitter`
    }
    on(e, t) {
      return e.split(/\W+/).forEach(e => {
        Js(this._events) && (this._events = {}), this._events.hasOwnProperty(e) || (this._events[e] = []), this._events[e].push(t)
      }), this
    }
    once(e, t) {
      let n = (...r) => {
        t(...r), this.off(e, n)
      };
      return this.on(e, n), this
    }
    off(e, t) {
      return e.split(/\W+/).forEach(e => {
        if (Js(this._events) && (this._events = {}), this._events.hasOwnProperty(e))
          if (Js(t)) this._events[e] = [];
          else {
            let n = this._events[e];
            for (let e = n.length - 1; e >= 0; e--) n[e] === t && n.splice(e, 1)
          }
      }), this
    }
    emit(e, ...t) {
      if (this._events && this._events.hasOwnProperty(e)) {
        let n = this._events[e].slice(0);
        for (let e = 0, r = n.length; e < r; e++) n[e].apply(this, t)
      }
      return this
    }
    static mixin(t) {
      [`on`, `once`, `off`, `emit`].forEach(n => {
        let r = Object.getOwnPropertyDescriptor(e.prototype, n);
        Object.defineProperty(t.prototype, n, r)
      })
    }
    dispose() {
      return super.dispose(), this._events = void 0, this
    }
  },
  Uc = class extends Hc {
    constructor() {
      super(...arguments), this.isOffline = !1
    }
    toJSON() {
      return {}
    }
  },
  Wc = class e extends Uc {
    constructor() {
      super(), this.name = `Context`, this._constants = new Map, this._timeouts = new Fc, this._timeoutIds = 0, this._initialized = !1, this._closeStarted = !1, this.isOffline = !1, this._workletPromise = null;
      let t = q(e.getDefaults(), arguments, [`context`]);
      t.context ? (this._context = t.context, this._latencyHint = arguments[0]?.latencyHint || ``) : (this._context = dc({
        latencyHint: t.latencyHint
      }), this._latencyHint = t.latencyHint), this._ticker = new _c(this.emit.bind(this, `tick`), t.clockSource, t.updateInterval, this._context.sampleRate), this.on(`tick`, this._timeoutLoop.bind(this)), this._context.onstatechange = () => {
        this.emit(`statechange`, this.state)
      }, this[arguments[0]?.hasOwnProperty(`updateInterval`) ? `_lookAhead` : `lookAhead`] = t.lookAhead
    }
    static getDefaults() {
      return {
        clockSource: `worker`,
        latencyHint: `interactive`,
        lookAhead: .1,
        updateInterval: .05
      }
    }
    initialize() {
      return this._initialized ||= (Rc(this), !0), this
    }
    createAnalyser() {
      return this._context.createAnalyser()
    }
    createOscillator() {
      return this._context.createOscillator()
    }
    createBufferSource() {
      return this._context.createBufferSource()
    }
    createBiquadFilter() {
      return this._context.createBiquadFilter()
    }
    createBuffer(e, t, n) {
      return this._context.createBuffer(e, t, n)
    }
    createChannelMerger(e) {
      return this._context.createChannelMerger(e)
    }
    createChannelSplitter(e) {
      return this._context.createChannelSplitter(e)
    }
    createConstantSource() {
      return this._context.createConstantSource()
    }
    createConvolver() {
      return this._context.createConvolver()
    }
    createDelay(e) {
      return this._context.createDelay(e)
    }
    createDynamicsCompressor() {
      return this._context.createDynamicsCompressor()
    }
    createGain() {
      return this._context.createGain()
    }
    createIIRFilter(e, t) {
      return this._context.createIIRFilter(e, t)
    }
    createPanner() {
      return this._context.createPanner()
    }
    createPeriodicWave(e, t, n) {
      return this._context.createPeriodicWave(e, t, n)
    }
    createStereoPanner() {
      return this._context.createStereoPanner()
    }
    createWaveShaper() {
      return this._context.createWaveShaper()
    }
    createMediaStreamSource(e) {
      return W(bc(this._context), `Not available if OfflineAudioContext`), this._context.createMediaStreamSource(e)
    }
    createMediaElementSource(e) {
      return W(bc(this._context), `Not available if OfflineAudioContext`), this._context.createMediaElementSource(e)
    }
    createMediaStreamDestination() {
      return W(bc(this._context), `Not available if OfflineAudioContext`), this._context.createMediaStreamDestination()
    }
    decodeAudioData(e) {
      return this._context.decodeAudioData(e)
    }
    get currentTime() {
      return this._context.currentTime
    }
    get state() {
      return this._context.state
    }
    get sampleRate() {
      return this._context.sampleRate
    }
    get listener() {
      return this.initialize(), this._listener
    }
    set listener(e) {
      W(!this._initialized, `The listener cannot be set after initialization.`), this._listener = e
    }
    get transport() {
      return this.initialize(), this._transport
    }
    set transport(e) {
      W(!this._initialized, `The transport cannot be set after initialization.`), this._transport = e
    }
    get draw() {
      return this.initialize(), this._draw
    }
    set draw(e) {
      W(!this._initialized, `Draw cannot be set after initialization.`), this._draw = e
    }
    get destination() {
      return this.initialize(), this._destination
    }
    set destination(e) {
      W(!this._initialized, `The destination cannot be set after initialization.`), this._destination = e
    }
    createAudioWorkletNode(e, t) {
      return hc(this.rawContext, e, t)
    }
    addAudioWorkletModule(e) {
      return G(this, void 0, void 0, function*() {
        W(U(this.rawContext.audioWorklet), `AudioWorkletNode is only available in a secure context (https or localhost)`), this._workletPromise ||= this.rawContext.audioWorklet.addModule(e), yield this._workletPromise
      })
    }
    workletsAreReady() {
      return G(this, void 0, void 0, function*() {
        (yield this._workletPromise) ? this._workletPromise: Promise.resolve()
      })
    }
    get updateInterval() {
      return this._ticker.updateInterval
    }
    set updateInterval(e) {
      this._ticker.updateInterval = e
    }
    get clockSource() {
      return this._ticker.type
    }
    set clockSource(e) {
      this._ticker.type = e
    }
    get lookAhead() {
      return this._lookAhead
    }
    set lookAhead(e) {
      this._lookAhead = e, this.updateInterval = e ? e / 2 : .01
    }
    get latencyHint() {
      return this._latencyHint
    }
    get rawContext() {
      return this._context
    }
    now() {
      return this._context.currentTime + this._lookAhead
    }
    immediate() {
      return this._context.currentTime
    }
    resume() {
      return bc(this._context) ? this._context.resume() : Promise.resolve()
    }
    close() {
      return G(this, void 0, void 0, function*() {
        bc(this._context) && this.state !== `closed` && !this._closeStarted && (this._closeStarted = !0, yield this._context.close()), this._initialized && Vc(this)
      })
    }
    getConstant(e) {
      if (this._constants.has(e)) return this._constants.get(e);
      {
        let t = this._context.createBuffer(1, 128, this._context.sampleRate),
          n = t.getChannelData(0);
        for (let t = 0; t < n.length; t++) n[t] = e;
        let r = this._context.createBufferSource();
        return r.channelCount = 1, r.channelCountMode = `explicit`, r.buffer = t, r.loop = !0, r.start(0), this._constants.set(e, r), r
      }
    }
    dispose() {
      return super.dispose(), this._ticker.dispose(), this._timeouts.dispose(), Object.keys(this._constants).map(e => this._constants[e].disconnect()), this.close(), this
    }
    _timeoutLoop() {
      let e = this.now();
      this._timeouts.forEachBefore(e, e => {
        e.callback(), this._timeouts.remove(e)
      })
    }
    setTimeout(e, t) {
      this._timeoutIds++;
      let n = this.now();
      return this._timeouts.add({
        callback: e,
        id: this._timeoutIds,
        time: n + t
      }), this._timeoutIds
    }
    clearTimeout(e) {
      return this._timeouts.forEach(t => {
        t.id === e && this._timeouts.remove(t)
      }), this
    }
    clearInterval(e) {
      return this.clearTimeout(e)
    }
    setInterval(e, t) {
      let n = ++this._timeoutIds,
        r = () => {
          let i = this.now();
          this._timeouts.add({
            callback: () => {
              e(), r()
            },
            id: n,
            time: i + t
          })
        };
      return r(), n
    }
  },
  Gc = class extends Uc {
    constructor() {
      super(...arguments), this.lookAhead = 0, this.latencyHint = 0, this.isOffline = !1
    }
    createAnalyser() {
      return {}
    }
    createOscillator() {
      return {}
    }
    createBufferSource() {
      return {}
    }
    createBiquadFilter() {
      return {}
    }
    createBuffer(e, t, n) {
      return {}
    }
    createChannelMerger(e) {
      return {}
    }
    createChannelSplitter(e) {
      return {}
    }
    createConstantSource() {
      return {}
    }
    createConvolver() {
      return {}
    }
    createDelay(e) {
      return {}
    }
    createDynamicsCompressor() {
      return {}
    }
    createGain() {
      return {}
    }
    createIIRFilter(e, t) {
      return {}
    }
    createPanner() {
      return {}
    }
    createPeriodicWave(e, t, n) {
      return {}
    }
    createStereoPanner() {
      return {}
    }
    createWaveShaper() {
      return {}
    }
    createMediaStreamSource(e) {
      return {}
    }
    createMediaElementSource(e) {
      return {}
    }
    createMediaStreamDestination() {
      return {}
    }
    decodeAudioData(e) {
      return Promise.resolve({})
    }
    createAudioWorkletNode(e, t) {
      return {}
    }
    get rawContext() {
      return {}
    }
    addAudioWorkletModule(e) {
      return G(this, void 0, void 0, function*() {
        return Promise.resolve()
      })
    }
    resume() {
      return Promise.resolve()
    }
    setTimeout(e, t) {
      return 0
    }
    clearTimeout(e) {
      return this
    }
    setInterval(e, t) {
      return 0
    }
    clearInterval(e) {
      return this
    }
    getConstant(e) {
      return {}
    }
    get currentTime() {
      return 0
    }
    get state() {
      return {}
    }
    get sampleRate() {
      return 0
    }
    get listener() {
      return {}
    }
    get transport() {
      return {}
    }
    get draw() {
      return {}
    }
    set draw(e) {}
    get destination() {
      return {}
    }
    set destination(e) {}
    now() {
      return 0
    }
    immediate() {
      return 0
    }
  };

function J(e, t) {
  $s(t) ? t.forEach(t => J(e, t)) : Object.defineProperty(e, t, {
    enumerable: !0,
    writable: !1
  })
}

function Kc(e, t) {
  $s(t) ? t.forEach(t => Kc(e, t)) : Object.defineProperty(e, t, {
    writable: !0
  })
}
var Y = () => {},
  X = class e extends Oc {
    constructor() {
      super(), this.name = `ToneAudioBuffer`, this.onload = Y;
      let t = q(e.getDefaults(), arguments, [`url`, `onload`, `onerror`]);
      this.reverse = t.reverse, this.onload = t.onload, ec(t.url) ? this.load(t.url).catch(t.onerror) : t.url && this.set(t.url)
    }
    static getDefaults() {
      return {
        onerror: Y,
        onload: Y,
        reverse: !1
      }
    }
    get sampleRate() {
      return this._buffer ? this._buffer.sampleRate : Xc().sampleRate
    }
    set(t) {
      return t instanceof e ? t.loaded ? this._buffer = t.get() : t.onload = () => {
        this.set(t), this.onload(this)
      } : this._buffer = t, this._reversed && this._reverse(), this
    }
    get() {
      return this._buffer
    }
    load(t) {
      return G(this, void 0, void 0, function*() {
        let n = e.load(t).then(e => {
          this.set(e), this.onload(this)
        });
        e.downloads.push(n);
        try {
          yield n
        } finally {
          let t = e.downloads.indexOf(n);
          e.downloads.splice(t, 1)
        }
        return this
      })
    }
    dispose() {
      return super.dispose(), this._buffer = void 0, this
    }
    fromArray(e) {
      let t = $s(e) && e[0].length > 0,
        n = t ? e.length : 1,
        r = t ? e[0].length : e.length,
        i = Xc(),
        a = i.createBuffer(n, r, i.sampleRate),
        o = !t && n === 1 ? [e] : e;
      for (let e = 0; e < n; e++) a.copyToChannel(o[e], e);
      return this._buffer = a, this
    }
    toMono(e) {
      if (Xs(e)) this.fromArray(this.toArray(e));
      else {
        let e = new Float32Array(this.length),
          t = this.numberOfChannels;
        for (let n = 0; n < t; n++) {
          let t = this.toArray(n);
          for (let n = 0; n < t.length; n++) e[n] += t[n]
        }
        e = e.map(e => e / t), this.fromArray(e)
      }
      return this
    }
    toArray(e) {
      if (Xs(e)) return this.getChannelData(e);
      if (this.numberOfChannels === 1) return this.toArray(0);
      {
        let e = [];
        for (let t = 0; t < this.numberOfChannels; t++) e[t] = this.getChannelData(t);
        return e
      }
    }
    getChannelData(e) {
      return this._buffer ? this._buffer.getChannelData(e) : new Float32Array
    }
    slice(t, n = this.duration) {
      W(this.loaded, `Buffer is not loaded`);
      let r = Math.floor(t * this.sampleRate),
        i = Math.floor(n * this.sampleRate);
      W(r < i, `The start time must be less than the end time`);
      let a = i - r,
        o = Xc().createBuffer(this.numberOfChannels, a, this.sampleRate);
      for (let e = 0; e < this.numberOfChannels; e++) o.copyToChannel(this.getChannelData(e).subarray(r, i), e);
      return new e(o)
    }
    _reverse() {
      if (this.loaded)
        for (let e = 0; e < this.numberOfChannels; e++) this.getChannelData(e).reverse();
      return this
    }
    get loaded() {
      return this.length > 0
    }
    get duration() {
      return this._buffer ? this._buffer.duration : 0
    }
    get length() {
      return this._buffer ? this._buffer.length : 0
    }
    get numberOfChannels() {
      return this._buffer ? this._buffer.numberOfChannels : 0
    }
    get reverse() {
      return this._reversed
    }
    set reverse(e) {
      this._reversed !== e && (this._reversed = e, this._reverse())
    }
    static fromArray(t) {
      return new e().fromArray(t)
    }
    static fromUrl(t) {
      return G(this, void 0, void 0, function*() {
        return yield new e().load(t)
      })
    }
    static load(t) {
      return G(this, void 0, void 0, function*() {
        let n = e.baseUrl === `` || e.baseUrl.endsWith(`/`) ? e.baseUrl : e.baseUrl + `/`,
          r = yield fetch(n + t);
        if (!r.ok) throw Error(`could not load url: ${t}`);
        let i = yield r.arrayBuffer();
        return yield Xc().decodeAudioData(i)
      })
    }
    static supportsType(e) {
      let t = e.split(`.`),
        n = t[t.length - 1];
      return document.createElement(`audio`).canPlayType(`audio/` + n) !== ``
    }
    static loaded() {
      return G(this, void 0, void 0, function*() {
        for (yield Promise.resolve(); e.downloads.length;) yield e.downloads[0]
      })
    }
  };
X.baseUrl = ``, X.downloads = [];
var qc = class extends Wc {
    constructor() {
      super({
        clockSource: `offline`,
        context: yc(arguments[0]) ? arguments[0] : fc(arguments[0], arguments[1] * arguments[2], arguments[2]),
        lookAhead: 0,
        updateInterval: yc(arguments[0]) ? 128 / arguments[0].sampleRate : 128 / arguments[2]
      }), this.name = `OfflineContext`, this._currentTime = 0, this.isOffline = !0, this._duration = yc(arguments[0]) ? arguments[0].length / arguments[0].sampleRate : arguments[1]
    }
    now() {
      return this._currentTime
    }
    get currentTime() {
      return this._currentTime
    }
    _renderClock(e) {
      return G(this, void 0, void 0, function*() {
        let t = 0;
        for (; this._duration - this._currentTime >= 0;) {
          this.emit(`tick`), this._currentTime += 128 / this.sampleRate, t++;
          let n = Math.floor(this.sampleRate / 128);
          e && t % n === 0 && (yield new Promise(e => setTimeout(e, 1)))
        }
      })
    }
    render() {
      return G(this, arguments, void 0, function*(e = !0) {
        return yield this.workletsAreReady(), yield this._renderClock(e), new X(yield this._context.startRendering())
      })
    }
    close() {
      return Promise.resolve()
    }
  },
  Jc = new Gc,
  Yc = Jc;

function Xc() {
  return Yc === Jc && mc && Zc(new Wc), Yc
}

function Zc(e, t = !1) {
  t && Yc.dispose(), Yc = bc(e) ? new Wc(e) : yc(e) ? new qc(e) : e
}

function Qc() {
  return Yc.resume()
}
if (pc && !pc.TONE_SILENCE_LOGGING) {
  let e = ` * Tone.js v${Ue} * `;
  console.log(`%c${e}`, `background: #000; color: #fff`)
}

function $c(e) {
  return 10 ** (e / 20)
}

function el(e) {
  return 20 * (Math.log(e) / Math.LN10)
}

function tl(e) {
  return 2 ** (e / 12)
}
var nl = 440;

function rl() {
  return nl
}

function il(e) {
  nl = e
}

function al(e) {
  return Math.round(ol(e))
}

function ol(e) {
  return 69 + 12 * Math.log2(e / nl)
}

function sl(e) {
  return nl * 2 ** ((e - 69) / 12)
}
var cl = class e extends Oc {
    constructor(e, t, n) {
      super(), this.defaultUnits = `s`, this._val = t, this._units = n, this.context = e, this._expressions = this._getExpressions()
    }
    _getExpressions() {
      return {
        hz: {
          method: e => this._frequencyToUnits(parseFloat(e)),
          regexp: /^(\d+(?:\.\d+)?)hz$/i
        },
        i: {
          method: e => this._ticksToUnits(parseInt(e, 10)),
          regexp: /^(\d+)i$/i
        },
        m: {
          method: e => this._beatsToUnits(parseInt(e, 10) * this._getTimeSignature()),
          regexp: /^(\d+)m$/i
        },
        n: {
          method: (e, t) => {
            let n = parseInt(e, 10),
              r = t === `.` ? 1.5 : 1;
            return n === 1 ? this._beatsToUnits(this._getTimeSignature()) * r : this._beatsToUnits(4 / n) * r
          },
          regexp: /^(\d+)n(\.?)$/i
        },
        number: {
          method: e => this._expressions[this.defaultUnits].method.call(this, e),
          regexp: /^(\d+(?:\.\d+)?)$/
        },
        s: {
          method: e => this._secondsToUnits(parseFloat(e)),
          regexp: /^(\d+(?:\.\d+)?)s$/
        },
        samples: {
          method: e => parseInt(e, 10) / this.context.sampleRate,
          regexp: /^(\d+)samples$/
        },
        t: {
          method: e => {
            let t = parseInt(e, 10);
            return this._beatsToUnits(8 / (Math.floor(t) * 3))
          },
          regexp: /^(\d+)t$/i
        },
        tr: {
          method: (e, t, n) => {
            let r = 0;
            return e && e !== `0` && (r += this._beatsToUnits(this._getTimeSignature() * parseFloat(e))), t && t !== `0` && (r += this._beatsToUnits(parseFloat(t))), n && n !== `0` && (r += this._beatsToUnits(parseFloat(n) / 4)), r
          },
          regexp: /^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?):?(\d+(?:\.\d+)?)?$/
        }
      }
    }
    valueOf() {
      if (this._val instanceof e && this.fromType(this._val), Js(this._val)) return this._noArg();
      if (ec(this._val) && Js(this._units)) {
        for (let e in this._expressions)
          if (this._expressions[e].regexp.test(this._val.trim())) {
            this._units = e;
            break
          }
      } else if (Zs(this._val)) {
        let e = 0;
        for (let t in this._val)
          if (U(this._val[t])) {
            let n = this._val[t],
              r = new this.constructor(this.context, t).valueOf() * n;
            e += r
          } return e
      }
      if (U(this._units)) {
        let e = this._expressions[this._units],
          t = this._val.toString().trim().match(e.regexp);
        return t ? e.method.apply(this, t.slice(1)) : e.method.call(this, this._val)
      } else if (ec(this._val)) return parseFloat(this._val);
      else return this._val
    }
    _frequencyToUnits(e) {
      return 1 / e
    }
    _beatsToUnits(e) {
      return 60 / this._getBpm() * e
    }
    _secondsToUnits(e) {
      return e
    }
    _ticksToUnits(e) {
      return e * this._beatsToUnits(1) / this._getPPQ()
    }
    _noArg() {
      return this._now()
    }
    _getBpm() {
      return this.context.transport.bpm.value
    }
    _getTimeSignature() {
      return this.context.transport.timeSignature
    }
    _getPPQ() {
      return this.context.transport.PPQ
    }
    fromType(e) {
      switch (this._units = void 0, this.defaultUnits) {
        case `s`:
          this._val = e.toSeconds();
          break;
        case `i`:
          this._val = e.toTicks();
          break;
        case `hz`:
          this._val = e.toFrequency();
          break;
        case `midi`:
          this._val = e.toMidi();
          break
      }
      return this
    }
    toFrequency() {
      return 1 / this.toSeconds()
    }
    toSamples() {
      return this.toSeconds() * this.context.sampleRate
    }
    toMilliseconds() {
      return this.toSeconds() * 1e3
    }
  },
  ll = class e extends cl {
    constructor() {
      super(...arguments), this.name = `TimeClass`
    }
    _getExpressions() {
      return Object.assign(super._getExpressions(), {
        now: {
          method: e => this._now() + new this.constructor(this.context, e).valueOf(),
          regexp: /^\+(.+)/
        },
        quantize: {
          method: t => {
            let n = new e(this.context, t).valueOf();
            return this._secondsToUnits(this.context.transport.nextSubdivision(n))
          },
          regexp: /^@(.+)/
        }
      })
    }
    quantize(e, t = 1) {
      let n = new this.constructor(this.context, e).valueOf(),
        r = this.valueOf();
      return r + (Math.round(r / n) * n - r) * t
    }
    toNotation() {
      let t = this.toSeconds(),
        n = [`1m`];
      for (let e = 1; e < 9; e++) {
        let t = 2 ** e;
        n.push(t + `n.`), n.push(t + `n`), n.push(t + `t`)
      }
      n.push(`0`);
      let r = n[0],
        i = new e(this.context, n[0]).toSeconds();
      return n.forEach(n => {
        let a = new e(this.context, n).toSeconds();
        Math.abs(a - t) < Math.abs(i - t) && (r = n, i = a)
      }), r
    }
    toBarsBeatsSixteenths() {
      let e = this._beatsToUnits(1),
        t = this.valueOf() / e;
      t = parseFloat(t.toFixed(4));
      let n = Math.floor(t / this._getTimeSignature()),
        r = t % 1 * 4;
      t = Math.floor(t) % this._getTimeSignature();
      let i = r.toString();
      return i.length > 3 && (r = parseFloat(parseFloat(i).toFixed(3))), [n, t, r].join(`:`)
    }
    toTicks() {
      let e = this._beatsToUnits(1);
      return this.valueOf() / e * this._getPPQ()
    }
    toSeconds() {
      return this.valueOf()
    }
    toMidi() {
      return al(this.toFrequency())
    }
    _now() {
      return this.context.now()
    }
  },
  ul = class e extends ll {
    constructor() {
      super(...arguments), this.name = `Frequency`, this.defaultUnits = `hz`
    }
    static get A4() {
      return rl()
    }
    static set A4(e) {
      il(e)
    }
    _getExpressions() {
      return Object.assign({}, super._getExpressions(), {
        midi: {
          regexp: /^(\d+(?:\.\d+)?midi)/,
          method(t) {
            return this.defaultUnits === `midi` ? t : e.mtof(t)
          }
        },
        note: {
          regexp: /^([a-g]{1}(?:b|#|##|x|bb|###|#x|x#|bbb)?)(-?[0-9]+)/i,
          method(t, n) {
            let r = dl[t.toLowerCase()] + (parseInt(n, 10) + 1) * 12;
            return this.defaultUnits === `midi` ? r : e.mtof(r)
          }
        },
        tr: {
          regexp: /^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?):?(\d+(?:\.\d+)?)?/,
          method(e, t, n) {
            let r = 1;
            return e && e !== `0` && (r *= this._beatsToUnits(this._getTimeSignature() * parseFloat(e))), t && t !== `0` && (r *= this._beatsToUnits(parseFloat(t))), n && n !== `0` && (r *= this._beatsToUnits(parseFloat(n) / 4)), r
          }
        }
      })
    }
    transpose(t) {
      return new e(this.context, this.valueOf() * tl(t))
    }
    harmonize(e) {
      return e.map(e => this.transpose(e))
    }
    toMidi() {
      return al(this.valueOf())
    }
    toNote() {
      let t = this.toFrequency(),
        n = Math.log2(t / e.A4),
        r = Math.round(12 * n) + 57,
        i = Math.floor(r / 12);
      return i < 0 && (r += -12 * i), fl[r % 12] + i.toString()
    }
    toSeconds() {
      return 1 / super.toSeconds()
    }
    toTicks() {
      let e = this._beatsToUnits(1),
        t = this.valueOf() / e;
      return Math.floor(t * this._getPPQ())
    }
    _noArg() {
      return 0
    }
    _frequencyToUnits(e) {
      return e
    }
    _ticksToUnits(e) {
      return 1 / (e * 60 / (this._getBpm() * this._getPPQ()))
    }
    _beatsToUnits(e) {
      return 1 / super._beatsToUnits(e)
    }
    _secondsToUnits(e) {
      return 1 / e
    }
    static mtof(e) {
      return sl(e)
    }
    static ftom(e) {
      return al(e)
    }
  },
  dl = {
    cbbb: -3,
    cbb: -2,
    cb: -1,
    c: 0,
    "c#": 1,
    cx: 2,
    "c##": 2,
    "c###": 3,
    "cx#": 3,
    "c#x": 3,
    dbbb: -1,
    dbb: 0,
    db: 1,
    d: 2,
    "d#": 3,
    dx: 4,
    "d##": 4,
    "d###": 5,
    "dx#": 5,
    "d#x": 5,
    ebbb: 1,
    ebb: 2,
    eb: 3,
    e: 4,
    "e#": 5,
    ex: 6,
    "e##": 6,
    "e###": 7,
    "ex#": 7,
    "e#x": 7,
    fbbb: 2,
    fbb: 3,
    fb: 4,
    f: 5,
    "f#": 6,
    fx: 7,
    "f##": 7,
    "f###": 8,
    "fx#": 8,
    "f#x": 8,
    gbbb: 4,
    gbb: 5,
    gb: 6,
    g: 7,
    "g#": 8,
    gx: 9,
    "g##": 9,
    "g###": 10,
    "gx#": 10,
    "g#x": 10,
    abbb: 6,
    abb: 7,
    ab: 8,
    a: 9,
    "a#": 10,
    ax: 11,
    "a##": 11,
    "a###": 12,
    "ax#": 12,
    "a#x": 12,
    bbbb: 8,
    bbb: 9,
    bb: 10,
    b: 11,
    "b#": 12,
    bx: 13,
    "b##": 13,
    "b###": 14,
    "bx#": 14,
    "b#x": 14
  },
  fl = [`C`, `C#`, `D`, `D#`, `E`, `F`, `F#`, `G`, `G#`, `A`, `A#`, `B`];

function pl(e, t) {
  return new ul(Xc(), e, t)
}
var ml = class extends ll {
    constructor() {
      super(...arguments), this.name = `TransportTime`
    }
    _now() {
      return this.context.transport.seconds
    }
  },
  hl = class e extends Oc {
    constructor() {
      super();
      let t = q(e.getDefaults(), arguments, [`context`]);
      this.defaultContext ? this.context = this.defaultContext : this.context = t.context
    }
    static getDefaults() {
      return {
        context: Xc()
      }
    }
    now() {
      return this.context.currentTime + this.context.lookAhead
    }
    immediate() {
      return this.context.currentTime
    }
    get sampleTime() {
      return 1 / this.context.sampleRate
    }
    get blockTime() {
      return 128 / this.context.sampleRate
    }
    toSeconds(e) {
      return sc(e), new ll(this.context, e).toSeconds()
    }
    toFrequency(e) {
      return new ul(this.context, e).toFrequency()
    }
    toTicks(e) {
      return new ml(this.context, e).toTicks()
    }
    _getPartialProperties(e) {
      let t = this.get();
      return Object.keys(t).forEach(n => {
        Js(e[n]) && delete t[n]
      }), t
    }
    get() {
      let t = Tc(this);
      return Object.keys(t).forEach(n => {
        if (Reflect.has(this, n)) {
          let r = this[n];
          U(r) && U(r.value) && U(r.setValueAtTime) ? t[n] = r.value : r instanceof e ? t[n] = r._getPartialProperties(t[n]) : $s(r) || Xs(r) || ec(r) || Qs(r) ? t[n] = r : delete t[n]
        }
      }), t
    }
    set(t) {
      return Object.keys(t).forEach(n => {
        Reflect.has(this, n) && U(this[n]) && (this[n] && U(this[n].value) && U(this[n].setValueAtTime) ? this[n].value !== t[n] && (this[n].value = t[n]) : this[n] instanceof e ? this[n].set(t[n]) : this[n] = t[n])
      }), this
    }
  },
  gl = class extends Fc {
    constructor(e = `stopped`) {
      super(), this.name = `StateTimeline`, this._initial = e, this.setStateAtTime(this._initial, 0)
    }
    getValueAtTime(e) {
      let t = this.get(e);
      return t === null ? this._initial : t.state
    }
    setStateAtTime(e, t, n) {
      return nc(t, 0), this.add(Object.assign({}, n, {
        state: e,
        time: t
      })), this
    }
    getLastState(e, t) {
      let n = this._search(t);
      for (let t = n; t >= 0; t--) {
        let n = this._timeline[t];
        if (n.state === e) return n
      }
    }
    getNextState(e, t) {
      let n = this._search(t);
      if (n !== -1)
        for (let t = n; t < this._timeline.length; t++) {
          let n = this._timeline[t];
          if (n.state === e) return n
        }
    }
  },
  Z = class e extends hl {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`param`, `units`, `convert`]);
      for (super(t), this.name = `Param`, this.overridden = !1, this._minOutput = 1e-7, W(U(t.param) && (K(t.param) || t.param instanceof e), `param must be an AudioParam`); !K(t.param);) t.param = t.param._param;
      this._swappable = U(t.swappable) ? t.swappable : !1, this._swappable ? (this.input = this.context.createGain(), this._param = t.param, this.input.connect(this._param)) : this._param = this.input = t.param, this._events = new Fc(1e3), this._initialValue = this._param.defaultValue, this.units = t.units, this.convert = t.convert, this._minValue = t.minValue, this._maxValue = t.maxValue, U(t.value) && t.value !== this._toType(this._initialValue) && this.setValueAtTime(t.value, 0)
    }
    static getDefaults() {
      return Object.assign(hl.getDefaults(), {
        convert: !0,
        units: `number`
      })
    }
    get value() {
      let e = this.now();
      return this.getValueAtTime(e)
    }
    set value(e) {
      this.cancelScheduledValues(this.now()), this.setValueAtTime(e, this.now())
    }
    get minValue() {
      return U(this._minValue) ? this._minValue : this.units === `time` || this.units === `frequency` || this.units === `normalRange` || this.units === `positive` || this.units === `transportTime` || this.units === `ticks` || this.units === `bpm` || this.units === `hertz` || this.units === `samples` ? 0 : this.units === `audioRange` ? -1 : this.units === `decibels` ? -1 / 0 : this._param.minValue
    }
    get maxValue() {
      return U(this._maxValue) ? this._maxValue : this.units === `normalRange` || this.units === `audioRange` ? 1 : this._param.maxValue
    }
    _is(e, t) {
      return this.units === t
    }
    _assertRange(e) {
      return U(this.maxValue) && U(this.minValue) && nc(e, this._fromType(this.minValue), this._fromType(this.maxValue)), e
    }
    _fromType(e) {
      return this.convert && !this.overridden ? this._is(e, `time`) ? this.toSeconds(e) : this._is(e, `decibels`) ? $c(e) : this._is(e, `frequency`) ? this.toFrequency(e) : e : this.overridden ? 0 : e
    }
    _toType(e) {
      return this.convert && this.units === `decibels` ? el(e) : e
    }
    setValueAtTime(e, t) {
      let n = this.toSeconds(t),
        r = this._fromType(e);
      return W(isFinite(r) && isFinite(n), `Invalid argument(s) to setValueAtTime: ${JSON.stringify(e)}, ${JSON.stringify(t)}`), this._assertRange(r), this.log(this.units, `setValueAtTime`, e, n), this._events.add({
        time: n,
        type: `setValueAtTime`,
        value: r
      }), this._param.setValueAtTime(r, n), this
    }
    getValueAtTime(e) {
      let t = Math.max(this.toSeconds(e), 0),
        n = this._events.getAfter(t),
        r = this._events.get(t),
        i = this._initialValue;
      if (r === null) i = this._initialValue;
      else if (r.type === `setTargetAtTime` && (n === null || n.type === `setValueAtTime`)) {
        let e = this._events.getBefore(r.time),
          n;
        n = e === null ? this._initialValue : e.value, r.type === `setTargetAtTime` && (i = this._exponentialApproach(r.time, n, r.value, r.constant, t))
      } else if (n === null) i = r.value;
      else if (n.type === `linearRampToValueAtTime` || n.type === `exponentialRampToValueAtTime`) {
        let e = r.value;
        if (r.type === `setTargetAtTime`) {
          let t = this._events.getBefore(r.time);
          e = t === null ? this._initialValue : t.value
        }
        i = n.type === `linearRampToValueAtTime` ? this._linearInterpolate(r.time, e, n.time, n.value, t) : this._exponentialInterpolate(r.time, e, n.time, n.value, t)
      } else i = r.value;
      return this._toType(i)
    }
    setRampPoint(e) {
      e = this.toSeconds(e);
      let t = this.getValueAtTime(e);
      return this.cancelAndHoldAtTime(e), this._fromType(t) === 0 && (t = this._toType(this._minOutput)), this.setValueAtTime(t, e), this
    }
    linearRampToValueAtTime(e, t) {
      let n = this._fromType(e),
        r = this.toSeconds(t);
      return W(isFinite(n) && isFinite(r), `Invalid argument(s) to linearRampToValueAtTime: ${JSON.stringify(e)}, ${JSON.stringify(t)}`), this._assertRange(n), this._events.add({
        time: r,
        type: `linearRampToValueAtTime`,
        value: n
      }), this.log(this.units, `linearRampToValueAtTime`, e, r), this._param.linearRampToValueAtTime(n, r), this
    }
    exponentialRampToValueAtTime(e, t) {
      let n = this._fromType(e);
      n = Nc(n, 0) ? this._minOutput : n, this._assertRange(n);
      let r = this.toSeconds(t);
      return W(isFinite(n) && isFinite(r), `Invalid argument(s) to exponentialRampToValueAtTime: ${JSON.stringify(e)}, ${JSON.stringify(t)}`), this._events.add({
        time: r,
        type: `exponentialRampToValueAtTime`,
        value: n
      }), this.log(this.units, `exponentialRampToValueAtTime`, e, r), this._param.exponentialRampToValueAtTime(n, r), this
    }
    exponentialRampTo(e, t, n) {
      return n = this.toSeconds(n), this.setRampPoint(n), this.exponentialRampToValueAtTime(e, n + this.toSeconds(t)), this
    }
    linearRampTo(e, t, n) {
      return n = this.toSeconds(n), this.setRampPoint(n), this.linearRampToValueAtTime(e, n + this.toSeconds(t)), this
    }
    targetRampTo(e, t, n) {
      return n = this.toSeconds(n), this.setRampPoint(n), this.exponentialApproachValueAtTime(e, n, t), this
    }
    exponentialApproachValueAtTime(e, t, n) {
      t = this.toSeconds(t), n = this.toSeconds(n);
      let r = Math.log(n + 1) / Math.log(200);
      return this.setTargetAtTime(e, t, r), this.cancelAndHoldAtTime(t + n * .9), this.linearRampToValueAtTime(e, t + n), this
    }
    setTargetAtTime(e, t, n) {
      let r = this._fromType(e);
      W(isFinite(n) && n > 0, `timeConstant must be a number greater than 0`);
      let i = this.toSeconds(t);
      return this._assertRange(r), W(isFinite(r) && isFinite(i), `Invalid argument(s) to setTargetAtTime: ${JSON.stringify(e)}, ${JSON.stringify(t)}`), this._events.add({
        constant: n,
        time: i,
        type: `setTargetAtTime`,
        value: r
      }), this.log(this.units, `setTargetAtTime`, e, i, n), this._param.setTargetAtTime(r, i, n), this
    }
    setValueCurveAtTime(e, t, n, r = 1) {
      n = this.toSeconds(n), t = this.toSeconds(t);
      let i = this._fromType(e[0]) * r;
      this.setValueAtTime(this._toType(i), t);
      let a = n / (e.length - 1);
      for (let n = 1; n < e.length; n++) {
        let i = this._fromType(e[n]) * r;
        this.linearRampToValueAtTime(this._toType(i), t + n * a)
      }
      return this
    }
    cancelScheduledValues(e) {
      let t = this.toSeconds(e);
      return W(isFinite(t), `Invalid argument to cancelScheduledValues: ${JSON.stringify(e)}`), this._events.cancel(t), this._param.cancelScheduledValues(t), this.log(this.units, `cancelScheduledValues`, t), this
    }
    cancelAndHoldAtTime(e) {
      let t = this.toSeconds(e),
        n = this._fromType(this.getValueAtTime(t));
      W(isFinite(t), `Invalid argument to cancelAndHoldAtTime: ${JSON.stringify(e)}`), this.log(this.units, `cancelAndHoldAtTime`, t, `value=` + n);
      let r = this._events.get(t),
        i = this._events.getAfter(t);
      return r && Nc(r.time, t) ? i ? (this._param.cancelScheduledValues(i.time), this._events.cancel(i.time)) : (this._param.cancelAndHoldAtTime(t), this._events.cancel(t + this.sampleTime)) : i && (this._param.cancelScheduledValues(i.time), this._events.cancel(i.time), i.type === `linearRampToValueAtTime` ? this.linearRampToValueAtTime(this._toType(n), t) : i.type === `exponentialRampToValueAtTime` && this.exponentialRampToValueAtTime(this._toType(n), t)), this._events.add({
        time: t,
        type: `setValueAtTime`,
        value: n
      }), this._param.setValueAtTime(n, t), this
    }
    rampTo(e, t = .1, n) {
      return this.units === `frequency` || this.units === `bpm` || this.units === `decibels` ? this.exponentialRampTo(e, t, n) : this.linearRampTo(e, t, n), this
    }
    apply(e) {
      let t = this.context.currentTime;
      e.setValueAtTime(this.getValueAtTime(t), t);
      let n = this._events.get(t);
      if (n && n.type === `setTargetAtTime`) {
        let r = this._events.getAfter(n.time),
          i = r ? r.time : t + 2,
          a = (i - t) / 10;
        for (let n = t; n < i; n += a) e.linearRampToValueAtTime(this.getValueAtTime(n), n)
      }
      return this._events.forEachAfter(this.context.currentTime, t => {
        t.type === `cancelScheduledValues` ? e.cancelScheduledValues(t.time) : t.type === `setTargetAtTime` ? e.setTargetAtTime(t.value, t.time, t.constant) : e[t.type](t.value, t.time)
      }), this
    }
    setParam(e) {
      W(this._swappable, `The Param must be assigned as 'swappable' in the constructor`);
      let t = this.input;
      return t.disconnect(this._param), this.apply(e), this._param = e, t.connect(this._param), this
    }
    dispose() {
      return super.dispose(), this._events.dispose(), this
    }
    get defaultValue() {
      return this._toType(this._param.defaultValue)
    }
    _exponentialApproach(e, t, n, r, i) {
      return n + (t - n) * Math.exp(-(i - e) / r)
    }
    _linearInterpolate(e, t, n, r, i) {
      return t + (r - t) * ((i - e) / (n - e))
    }
    _exponentialInterpolate(e, t, n, r, i) {
      return t * (r / t) ** +((i - e) / (n - e))
    }
  },
  Q = class e extends hl {
    constructor() {
      super(...arguments), this._internalChannels = []
    }
    get numberOfInputs() {
      return U(this.input) ? K(this.input) || this.input instanceof Z ? 1 : this.input.numberOfInputs : 0
    }
    get numberOfOutputs() {
      return U(this.output) ? this.output.numberOfOutputs : 0
    }
    _isAudioNode(t) {
      return U(t) && (t instanceof e || vc(t))
    }
    _getInternalNodes() {
      let e = this._internalChannels.slice(0);
      return this._isAudioNode(this.input) && e.push(this.input), this._isAudioNode(this.output) && this.input !== this.output && e.push(this.output), e
    }
    _setChannelProperties(e) {
      this._getInternalNodes().forEach(t => {
        t.channelCount = e.channelCount, t.channelCountMode = e.channelCountMode, t.channelInterpretation = e.channelInterpretation
      })
    }
    _getChannelProperties() {
      let e = this._getInternalNodes();
      W(e.length > 0, `ToneAudioNode does not have any internal nodes`);
      let t = e[0];
      return {
        channelCount: t.channelCount,
        channelCountMode: t.channelCountMode,
        channelInterpretation: t.channelInterpretation
      }
    }
    get channelCount() {
      return this._getChannelProperties().channelCount
    }
    set channelCount(e) {
      let t = this._getChannelProperties();
      this._setChannelProperties(Object.assign(t, {
        channelCount: e
      }))
    }
    get channelCountMode() {
      return this._getChannelProperties().channelCountMode
    }
    set channelCountMode(e) {
      let t = this._getChannelProperties();
      this._setChannelProperties(Object.assign(t, {
        channelCountMode: e
      }))
    }
    get channelInterpretation() {
      return this._getChannelProperties().channelInterpretation
    }
    set channelInterpretation(e) {
      let t = this._getChannelProperties();
      this._setChannelProperties(Object.assign(t, {
        channelInterpretation: e
      }))
    }
    connect(e, t = 0, n = 0) {
      return vl(this, e, t, n), this
    }
    toDestination() {
      return this.connect(this.context.destination), this
    }
    toMaster() {
      return uc(`toMaster() has been renamed toDestination()`), this.toDestination()
    }
    disconnect(e, t = 0, n = 0) {
      return yl(this, e, t, n), this
    }
    chain(...e) {
      return _l(this, ...e), this
    }
    fan(...e) {
      return e.forEach(e => this.connect(e)), this
    }
    dispose() {
      return super.dispose(), U(this.input) && (this.input instanceof e ? this.input.dispose() : vc(this.input) && this.input.disconnect()), U(this.output) && (this.output instanceof e ? this.output.dispose() : vc(this.output) && this.output.disconnect()), this._internalChannels = [], this
    }
  };

function _l(...e) {
  let t = e.shift();
  e.reduce((e, t) => (e instanceof Q ? e.connect(t) : vc(e) && vl(e, t), t), t)
}

function vl(e, t, n = 0, r = 0) {
  for (W(U(e), `Cannot connect from undefined node`), W(U(t), `Cannot connect to undefined node`), (t instanceof Q || vc(t)) && W(t.numberOfInputs > 0, `Cannot connect to node with no inputs`), W(e.numberOfOutputs > 0, `Cannot connect from node with no outputs`); t instanceof Q || t instanceof Z;) U(t.input) && (t = t.input);
  for (; e instanceof Q;) U(e.output) && (e = e.output);
  K(t) ? e.connect(t, n) : e.connect(t, n, r)
}

function yl(e, t, n = 0, r = 0) {
  if (U(t))
    for (; t instanceof Q;) t = t.input;
  for (; !vc(e);) U(e.output) && (e = e.output);
  K(t) ? e.disconnect(t, n) : vc(t) ? e.disconnect(t, n, r) : e.disconnect()
}
var bl = class e extends Q {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`gain`, `units`]);
      super(t), this.name = `Gain`, this._gainNode = this.context.createGain(), this.input = this._gainNode, this.output = this._gainNode, this.gain = new Z({
        context: this.context,
        convert: t.convert,
        param: this._gainNode.gain,
        units: t.units,
        value: t.gain,
        minValue: t.minValue,
        maxValue: t.maxValue
      }), J(this, `gain`)
    }
    static getDefaults() {
      return Object.assign(Q.getDefaults(), {
        convert: !0,
        gain: 1,
        units: `gain`
      })
    }
    dispose() {
      return super.dispose(), this._gainNode.disconnect(), this.gain.dispose(), this
    }
  },
  xl = class extends Q {
    constructor(e) {
      super(e), this.onended = Y, this._startTime = -1, this._stopTime = -1, this._timeout = -1, this.output = new bl({
        context: this.context,
        gain: 0
      }), this._gainNode = this.output, this.getStateAtTime = function(e) {
        let t = this.toSeconds(e);
        return this._startTime !== -1 && t >= this._startTime && (this._stopTime === -1 || t <= this._stopTime) ? `started` : `stopped`
      }, this._fadeIn = e.fadeIn, this._fadeOut = e.fadeOut, this._curve = e.curve, this.onended = e.onended
    }
    static getDefaults() {
      return Object.assign(Q.getDefaults(), {
        curve: `linear`,
        fadeIn: 0,
        fadeOut: 0,
        onended: Y
      })
    }
    _startGain(e, t = 1) {
      W(this._startTime === -1, `Source cannot be started more than once`);
      let n = this.toSeconds(this._fadeIn);
      return this._startTime = e + n, this._startTime = Math.max(this._startTime, this.context.currentTime), n > 0 ? (this._gainNode.gain.setValueAtTime(0, e), this._curve === `linear` ? this._gainNode.gain.linearRampToValueAtTime(t, e + n) : this._gainNode.gain.exponentialApproachValueAtTime(t, e, n)) : this._gainNode.gain.setValueAtTime(t, e), this
    }
    stop(e) {
      return this.log(`stop`, e), this._stopGain(this.toSeconds(e)), this
    }
    _stopGain(e) {
      W(this._startTime !== -1, `'start' must be called before 'stop'`), this.cancelStop();
      let t = this.toSeconds(this._fadeOut);
      return this._stopTime = this.toSeconds(e) + t, this._stopTime = Math.max(this._stopTime, this.now()), t > 0 ? this._curve === `linear` ? this._gainNode.gain.linearRampTo(0, t, e) : this._gainNode.gain.targetRampTo(0, t, e) : (this._gainNode.gain.cancelAndHoldAtTime(e), this._gainNode.gain.setValueAtTime(0, e)), this.context.clearTimeout(this._timeout), this._timeout = this.context.setTimeout(() => {
        let e = this._curve === `exponential` ? t * 2 : 0;
        this._stopSource(this.now() + e), this._onended()
      }, this._stopTime - this.context.currentTime), this
    }
    _onended() {
      if (this.onended !== Y && (this.onended(this), this.onended = Y, !this.context.isOffline)) {
        let e = () => this.dispose();
        typeof requestIdleCallback < `u` ? requestIdleCallback(e) : setTimeout(e, 10)
      }
    }
    get state() {
      return this.getStateAtTime(this.now())
    }
    cancelStop() {
      return this.log(`cancelStop`), W(this._startTime !== -1, `Source is not started`), this._gainNode.gain.cancelScheduledValues(this._startTime + this.sampleTime), this.context.clearTimeout(this._timeout), this._stopTime = -1, this
    }
    dispose() {
      return super.dispose(), this._gainNode.dispose(), this.onended = Y, this
    }
  },
  Sl = class e extends xl {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`offset`]);
      super(t), this.name = `ToneConstantSource`, this._source = this.context.createConstantSource(), vl(this._source, this._gainNode), this.offset = new Z({
        context: this.context,
        convert: t.convert,
        param: this._source.offset,
        units: t.units,
        value: t.offset,
        minValue: t.minValue,
        maxValue: t.maxValue
      })
    }
    static getDefaults() {
      return Object.assign(xl.getDefaults(), {
        convert: !0,
        offset: 1,
        units: `number`
      })
    }
    start(e) {
      let t = this.toSeconds(e);
      return this.log(`start`, t), this._startGain(t), this._source.start(t), this
    }
    _stopSource(e) {
      this._source.stop(e)
    }
    dispose() {
      return super.dispose(), this.state === `started` && this.stop(), this._source.disconnect(), this.offset.dispose(), this
    }
  },
  Cl = class e extends Q {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`value`, `units`]);
      super(t), this.name = `Signal`, this.override = !0, this.output = this._constantSource = new Sl({
        context: this.context,
        convert: t.convert,
        offset: t.value,
        units: t.units,
        minValue: t.minValue,
        maxValue: t.maxValue
      }), this._constantSource.start(0), this.input = this._param = this._constantSource.offset
    }
    static getDefaults() {
      return Object.assign(Q.getDefaults(), {
        convert: !0,
        units: `number`,
        value: 0
      })
    }
    connect(e, t = 0, n = 0) {
      return wl(this, e, t, n), this
    }
    dispose() {
      return super.dispose(), this._param.dispose(), this._constantSource.dispose(), this
    }
    setValueAtTime(e, t) {
      return this._param.setValueAtTime(e, t), this
    }
    getValueAtTime(e) {
      return this._param.getValueAtTime(e)
    }
    setRampPoint(e) {
      return this._param.setRampPoint(e), this
    }
    linearRampToValueAtTime(e, t) {
      return this._param.linearRampToValueAtTime(e, t), this
    }
    exponentialRampToValueAtTime(e, t) {
      return this._param.exponentialRampToValueAtTime(e, t), this
    }
    exponentialRampTo(e, t, n) {
      return this._param.exponentialRampTo(e, t, n), this
    }
    linearRampTo(e, t, n) {
      return this._param.linearRampTo(e, t, n), this
    }
    targetRampTo(e, t, n) {
      return this._param.targetRampTo(e, t, n), this
    }
    exponentialApproachValueAtTime(e, t, n) {
      return this._param.exponentialApproachValueAtTime(e, t, n), this
    }
    setTargetAtTime(e, t, n) {
      return this._param.setTargetAtTime(e, t, n), this
    }
    setValueCurveAtTime(e, t, n, r) {
      return this._param.setValueCurveAtTime(e, t, n, r), this
    }
    cancelScheduledValues(e) {
      return this._param.cancelScheduledValues(e), this
    }
    cancelAndHoldAtTime(e) {
      return this._param.cancelAndHoldAtTime(e), this
    }
    rampTo(e, t, n) {
      return this._param.rampTo(e, t, n), this
    }
    get value() {
      return this._param.value
    }
    set value(e) {
      this._param.value = e
    }
    get convert() {
      return this._param.convert
    }
    set convert(e) {
      this._param.convert = e
    }
    get units() {
      return this._param.units
    }
    get overridden() {
      return this._param.overridden
    }
    set overridden(e) {
      this._param.overridden = e
    }
    get maxValue() {
      return this._param.maxValue
    }
    get minValue() {
      return this._param.minValue
    }
    apply(e) {
      return this._param.apply(e), this
    }
  };

function wl(e, t, n, r) {
  (t instanceof Z || K(t) || t instanceof Cl && t.override) && (t.cancelScheduledValues(0), t.setValueAtTime(0, 0), t instanceof Cl && (t.overridden = !0)), vl(e, t, n, r)
}
var Tl = class e extends Z {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`value`]);
      super(t), this.name = `TickParam`, this._events = new Fc(1 / 0), this._multiplier = 1, this._multiplier = t.multiplier, this._events.cancel(0), this._events.add({
        ticks: 0,
        time: 0,
        type: `setValueAtTime`,
        value: this._fromType(t.value)
      }), this.setValueAtTime(t.value, 0)
    }
    static getDefaults() {
      return Object.assign(Z.getDefaults(), {
        multiplier: 1,
        units: `hertz`,
        value: 1
      })
    }
    setTargetAtTime(e, t, n) {
      t = this.toSeconds(t), this.setRampPoint(t);
      let r = this._fromType(e),
        i = this._events.get(t),
        a = Math.round(Math.max(1 / n, 1));
      for (let e = 0; e <= a; e++) {
        let a = n * e + t,
          o = this._exponentialApproach(i.time, i.value, r, n, a);
        this.linearRampToValueAtTime(this._toType(o), a)
      }
      return this
    }
    setValueAtTime(e, t) {
      let n = this.toSeconds(t);
      super.setValueAtTime(e, t);
      let r = this._events.get(n),
        i = this._events.previousEvent(r),
        a = this._getTicksUntilEvent(i, n);
      return r.ticks = Math.max(a, 0), this
    }
    linearRampToValueAtTime(e, t) {
      let n = this.toSeconds(t);
      super.linearRampToValueAtTime(e, t);
      let r = this._events.get(n),
        i = this._events.previousEvent(r),
        a = this._getTicksUntilEvent(i, n);
      return r.ticks = Math.max(a, 0), this
    }
    exponentialRampToValueAtTime(e, t) {
      t = this.toSeconds(t);
      let n = this._fromType(e),
        r = this._events.get(t),
        i = Math.round(Math.max((t - r.time) * 10, 1)),
        a = (t - r.time) / i;
      for (let e = 0; e <= i; e++) {
        let i = a * e + r.time,
          o = this._exponentialInterpolate(r.time, r.value, t, n, i);
        this.linearRampToValueAtTime(this._toType(o), i)
      }
      return this
    }
    _getTicksUntilEvent(e, t) {
      if (e === null) e = {
        ticks: 0,
        time: 0,
        type: `setValueAtTime`,
        value: 0
      };
      else if (Js(e.ticks)) {
        let t = this._events.previousEvent(e);
        e.ticks = this._getTicksUntilEvent(t, e.time)
      }
      let n = this._fromType(this.getValueAtTime(e.time)),
        r = this._fromType(this.getValueAtTime(t)),
        i = this._events.get(t);
      return i && i.time === t && i.type === `setValueAtTime` && (r = this._fromType(this.getValueAtTime(t - this.sampleTime))), .5 * (t - e.time) * (n + r) + e.ticks
    }
    getTicksAtTime(e) {
      let t = this.toSeconds(e),
        n = this._events.get(t);
      return Math.max(this._getTicksUntilEvent(n, t), 0)
    }
    getDurationOfTicks(e, t) {
      let n = this.toSeconds(t),
        r = this.getTicksAtTime(t);
      return this.getTimeOfTick(r + e) - n
    }
    getTimeOfTick(e) {
      let t = this._events.get(e, `ticks`),
        n = this._events.getAfter(e, `ticks`);
      if (t && t.ticks === e) return t.time;
      if (t && n && n.type === `linearRampToValueAtTime` && t.value !== n.value) {
        let r = this._fromType(this.getValueAtTime(t.time)),
          i = (this._fromType(this.getValueAtTime(n.time)) - r) / (n.time - t.time),
          a = Math.sqrt(r ** 2 - 2 * i * (t.ticks - e)),
          o = (-r + a) / i,
          s = (-r - a) / i;
        return (o > 0 ? o : s) + t.time
      } else if (t) return t.value === 0 ? 1 / 0 : t.time + (e - t.ticks) / t.value;
      else return e / this._initialValue
    }
    ticksToTime(e, t) {
      return this.getDurationOfTicks(e, t)
    }
    timeToTicks(e, t) {
      let n = this.toSeconds(t),
        r = this.toSeconds(e),
        i = this.getTicksAtTime(n);
      return this.getTicksAtTime(n + r) - i
    }
    _fromType(e) {
      return this.units === `bpm` && this.multiplier ? 1 / (60 / e / this.multiplier) : super._fromType(e)
    }
    _toType(e) {
      return this.units === `bpm` && this.multiplier ? e / this.multiplier * 60 : super._toType(e)
    }
    get multiplier() {
      return this._multiplier
    }
    set multiplier(e) {
      let t = this.value;
      this._multiplier = e, this.cancelScheduledValues(0), this.setValueAtTime(t, 0)
    }
  },
  El = class e extends Cl {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`value`]);
      super(t), this.name = `TickSignal`, this.input = this._param = new Tl({
        context: this.context,
        convert: t.convert,
        multiplier: t.multiplier,
        param: this._constantSource.offset,
        units: t.units,
        value: t.value
      })
    }
    static getDefaults() {
      return Object.assign(Cl.getDefaults(), {
        multiplier: 1,
        units: `hertz`,
        value: 1
      })
    }
    ticksToTime(e, t) {
      return this._param.ticksToTime(e, t)
    }
    timeToTicks(e, t) {
      return this._param.timeToTicks(e, t)
    }
    getTimeOfTick(e) {
      return this._param.getTimeOfTick(e)
    }
    getDurationOfTicks(e, t) {
      return this._param.getDurationOfTicks(e, t)
    }
    getTicksAtTime(e) {
      return this._param.getTicksAtTime(e)
    }
    get multiplier() {
      return this._param.multiplier
    }
    set multiplier(e) {
      this._param.multiplier = e
    }
    dispose() {
      return super.dispose(), this._param.dispose(), this
    }
  },
  Dl = class e extends hl {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`frequency`]);
      super(t), this.name = `TickSource`, this._state = new gl, this._tickOffset = new Fc, this._ticksAtTime = new Fc, this._secondsAtTime = new Fc, this.frequency = new El({
        context: this.context,
        units: t.units,
        value: t.frequency
      }), J(this, `frequency`), this._state.setStateAtTime(`stopped`, 0), this.setTicksAtTime(0, 0)
    }
    static getDefaults() {
      return Object.assign({
        frequency: 1,
        units: `hertz`
      }, hl.getDefaults())
    }
    get state() {
      return this.getStateAtTime(this.now())
    }
    start(e, t) {
      let n = this.toSeconds(e);
      return this._state.getValueAtTime(n) !== `started` && (this._state.setStateAtTime(`started`, n), U(t) && this.setTicksAtTime(t, n), this._ticksAtTime.cancel(n), this._secondsAtTime.cancel(n)), this
    }
    stop(e) {
      let t = this.toSeconds(e);
      if (this._state.getValueAtTime(t) === `stopped`) {
        let e = this._state.get(t);
        e && e.time > 0 && (this._tickOffset.cancel(e.time), this._state.cancel(e.time))
      }
      return this._state.cancel(t), this._state.setStateAtTime(`stopped`, t), this.setTicksAtTime(0, t), this._ticksAtTime.cancel(t), this._secondsAtTime.cancel(t), this
    }
    pause(e) {
      let t = this.toSeconds(e);
      return this._state.getValueAtTime(t) === `started` && (this._state.setStateAtTime(`paused`, t), this._ticksAtTime.cancel(t), this._secondsAtTime.cancel(t)), this
    }
    cancel(e) {
      return e = this.toSeconds(e), this._state.cancel(e), this._tickOffset.cancel(e), this._ticksAtTime.cancel(e), this._secondsAtTime.cancel(e), this
    }
    getTicksAtTime(e) {
      let t = this.toSeconds(e),
        n = this._state.getLastState(`stopped`, t),
        r = this._ticksAtTime.get(t),
        i = {
          state: `paused`,
          time: t
        };
      this._state.add(i);
      let a = r || n,
        o = r ? r.ticks : 0,
        s = null;
      return this._state.forEachBetween(a.time, t + this.sampleTime, e => {
        let t = a.time,
          n = this._tickOffset.get(e.time);
        n && n.time >= a.time && (o = n.ticks, t = n.time), a.state === `started` && e.state !== `started` && (o += this.frequency.getTicksAtTime(e.time) - this.frequency.getTicksAtTime(t), e.time !== i.time && (s = {
          state: e.state,
          time: e.time,
          ticks: o
        })), a = e
      }), this._state.remove(i), s && this._ticksAtTime.add(s), o
    }
    get ticks() {
      return this.getTicksAtTime(this.now())
    }
    set ticks(e) {
      this.setTicksAtTime(e, this.now())
    }
    get seconds() {
      return this.getSecondsAtTime(this.now())
    }
    set seconds(e) {
      let t = this.now(),
        n = this.frequency.timeToTicks(e, t);
      this.setTicksAtTime(n, t)
    }
    getSecondsAtTime(e) {
      e = this.toSeconds(e);
      let t = this._state.getLastState(`stopped`, e),
        n = {
          state: `paused`,
          time: e
        };
      this._state.add(n);
      let r = this._secondsAtTime.get(e),
        i = r || t,
        a = r ? r.seconds : 0,
        o = null;
      return this._state.forEachBetween(i.time, e + this.sampleTime, e => {
        let t = i.time,
          r = this._tickOffset.get(e.time);
        r && r.time >= i.time && (a = r.seconds, t = r.time), i.state === `started` && e.state !== `started` && (a += e.time - t, e.time !== n.time && (o = {
          state: e.state,
          time: e.time,
          seconds: a
        })), i = e
      }), this._state.remove(n), o && this._secondsAtTime.add(o), a
    }
    setTicksAtTime(e, t) {
      return t = this.toSeconds(t), this._tickOffset.cancel(t), this._tickOffset.add({
        seconds: this.frequency.getDurationOfTicks(e, t),
        ticks: e,
        time: t
      }), this._ticksAtTime.cancel(t), this._secondsAtTime.cancel(t), this
    }
    getStateAtTime(e) {
      return e = this.toSeconds(e), this._state.getValueAtTime(e)
    }
    getTimeOfTick(e, t = this.now()) {
      let n = this._tickOffset.get(t),
        r = this._state.get(t),
        i = Math.max(n.time, r.time),
        a = this.frequency.getTicksAtTime(i) + e - n.ticks;
      return this.frequency.getTimeOfTick(a)
    }
    forEachTickBetween(e, t, n) {
      let r = this._state.get(e);
      this._state.forEachBetween(e, t, t => {
        r && r.state === `started` && t.state !== `started` && this.forEachTickBetween(Math.max(r.time, e), t.time - this.sampleTime, n), r = t
      });
      let i = null;
      if (r && r.state === `started`) {
        let a = Math.max(r.time, e),
          o = this.frequency.getTicksAtTime(a),
          s = o - this.frequency.getTicksAtTime(r.time),
          c = Math.ceil(s) - s;
        c = Nc(c, 1) ? 0 : c;
        let l = this.frequency.getTimeOfTick(o + c);
        for (; l < t;) {
          try {
            n(l, Math.round(this.getTicksAtTime(l)))
          } catch (e) {
            i = e;
            break
          }
          l += this.frequency.getDurationOfTicks(1, l)
        }
      }
      if (i) throw i;
      return this
    }
    dispose() {
      return super.dispose(), this._state.dispose(), this._tickOffset.dispose(), this._ticksAtTime.dispose(), this._secondsAtTime.dispose(), this.frequency.dispose(), this
    }
  },
  Ol = class e extends hl {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`callback`, `frequency`]);
      super(t), this.name = `Clock`, this.callback = Y, this._lastUpdate = 0, this._state = new gl(`stopped`), this._boundLoop = this._loop.bind(this), this.callback = t.callback, this._tickSource = new Dl({
        context: this.context,
        frequency: t.frequency,
        units: t.units
      }), this._lastUpdate = 0, this.frequency = this._tickSource.frequency, J(this, `frequency`), this._state.setStateAtTime(`stopped`, 0), this.context.on(`tick`, this._boundLoop)
    }
    static getDefaults() {
      return Object.assign(hl.getDefaults(), {
        callback: Y,
        frequency: 1,
        units: `hertz`
      })
    }
    get state() {
      return this._state.getValueAtTime(this.now())
    }
    start(e, t) {
      rc(this.context);
      let n = this.toSeconds(e);
      return this.log(`start`, n), this._state.getValueAtTime(n) !== `started` && (this._state.setStateAtTime(`started`, n), this._tickSource.start(n, t), n < this._lastUpdate && this.emit(`start`, n, t)), this
    }
    stop(e) {
      let t = this.toSeconds(e);
      return this.log(`stop`, t), this._state.cancel(t), this._state.setStateAtTime(`stopped`, t), this._tickSource.stop(t), t < this._lastUpdate && this.emit(`stop`, t), this
    }
    pause(e) {
      let t = this.toSeconds(e);
      return this._state.getValueAtTime(t) === `started` && (this._state.setStateAtTime(`paused`, t), this._tickSource.pause(t), t < this._lastUpdate && this.emit(`pause`, t)), this
    }
    get ticks() {
      return Math.ceil(this.getTicksAtTime(this.now()))
    }
    set ticks(e) {
      this._tickSource.ticks = e
    }
    get seconds() {
      return this._tickSource.seconds
    }
    set seconds(e) {
      this._tickSource.seconds = e
    }
    getSecondsAtTime(e) {
      return this._tickSource.getSecondsAtTime(e)
    }
    setTicksAtTime(e, t) {
      return this._tickSource.setTicksAtTime(e, t), this
    }
    getTimeOfTick(e, t = this.now()) {
      return this._tickSource.getTimeOfTick(e, t)
    }
    getTicksAtTime(e) {
      return this._tickSource.getTicksAtTime(e)
    }
    nextTickTime(e, t) {
      let n = this.toSeconds(t),
        r = this.getTicksAtTime(n);
      return this._tickSource.getTimeOfTick(r + e, n)
    }
    _loop() {
      let e = this._lastUpdate,
        t = this.now();
      this._lastUpdate = t, this.log(`loop`, e, t), e !== t && (this._state.forEachBetween(e, t, e => {
        switch (e.state) {
          case `started`:
            let t = this._tickSource.getTicksAtTime(e.time);
            this.emit(`start`, e.time, t);
            break;
          case `stopped`:
            e.time !== 0 && this.emit(`stop`, e.time);
            break;
          case `paused`:
            this.emit(`pause`, e.time);
            break
        }
      }), this._tickSource.forEachTickBetween(e, t, (e, t) => {
        this.callback(e, t)
      }))
    }
    getStateAtTime(e) {
      let t = this.toSeconds(e);
      return this._state.getValueAtTime(t)
    }
    dispose() {
      return super.dispose(), this.context.off(`tick`, this._boundLoop), this._tickSource.dispose(), this._state.dispose(), this
    }
  };
Hc.mixin(Ol);
var kl = class e extends Q {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`delayTime`, `maxDelay`]);
      super(t), this.name = `Delay`;
      let n = this.toSeconds(t.maxDelay);
      this._maxDelay = Math.max(n, this.toSeconds(t.delayTime)), this._delayNode = this.input = this.output = this.context.createDelay(n), this.delayTime = new Z({
        context: this.context,
        param: this._delayNode.delayTime,
        units: `time`,
        value: t.delayTime,
        minValue: 0,
        maxValue: this.maxDelay
      }), J(this, `delayTime`)
    }
    static getDefaults() {
      return Object.assign(Q.getDefaults(), {
        delayTime: 0,
        maxDelay: 1
      })
    }
    get maxDelay() {
      return this._maxDelay
    }
    dispose() {
      return super.dispose(), this._delayNode.disconnect(), this.delayTime.dispose(), this
    }
  },
  Al = class e extends Q {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`volume`]);
      super(t), this.name = `Volume`, this.input = this.output = new bl({
        context: this.context,
        gain: t.volume,
        units: `decibels`
      }), this.volume = this.output.gain, J(this, `volume`), this._unmutedVolume = t.volume, this.mute = t.mute
    }
    static getDefaults() {
      return Object.assign(Q.getDefaults(), {
        mute: !1,
        volume: 0
      })
    }
    get mute() {
      return this.volume.value === -1 / 0
    }
    set mute(e) {
      !this.mute && e ? (this._unmutedVolume = this.volume.value, this.volume.value = -1 / 0) : this.mute && !e && (this.volume.value = this._unmutedVolume)
    }
    dispose() {
      return super.dispose(), this.input.dispose(), this.volume.dispose(), this
    }
  },
  jl = class e extends Q {
    constructor() {
      let t = q(e.getDefaults(), arguments);
      super(t), this.name = `Destination`, this.input = new Al({
        context: this.context
      }), this.output = new bl({
        context: this.context
      }), this.volume = this.input.volume, _l(this.input, this.output, this.context.rawContext.destination), this.mute = t.mute, this._internalChannels = [this.input, this.context.rawContext.destination, this.output]
    }
    static getDefaults() {
      return Object.assign(Q.getDefaults(), {
        mute: !1,
        volume: 0
      })
    }
    get mute() {
      return this.input.mute
    }
    set mute(e) {
      this.input.mute = e
    }
    chain(...e) {
      return this.input.disconnect(), e.unshift(this.input), e.push(this.output), _l(...e), this
    }
    get maxChannelCount() {
      return this.context.rawContext.destination.maxChannelCount
    }
    dispose() {
      return super.dispose(), this.volume.dispose(), this
    }
  };
Lc(e => {
  e.destination = new jl({
    context: e
  })
}), Bc(e => {
  e.destination.dispose()
});
var Ml = class extends Q {
  constructor() {
    super(...arguments), this.name = `Listener`, this.positionX = new Z({
      context: this.context,
      param: this.context.rawContext.listener.positionX
    }), this.positionY = new Z({
      context: this.context,
      param: this.context.rawContext.listener.positionY
    }), this.positionZ = new Z({
      context: this.context,
      param: this.context.rawContext.listener.positionZ
    }), this.forwardX = new Z({
      context: this.context,
      param: this.context.rawContext.listener.forwardX
    }), this.forwardY = new Z({
      context: this.context,
      param: this.context.rawContext.listener.forwardY
    }), this.forwardZ = new Z({
      context: this.context,
      param: this.context.rawContext.listener.forwardZ
    }), this.upX = new Z({
      context: this.context,
      param: this.context.rawContext.listener.upX
    }), this.upY = new Z({
      context: this.context,
      param: this.context.rawContext.listener.upY
    }), this.upZ = new Z({
      context: this.context,
      param: this.context.rawContext.listener.upZ
    })
  }
  static getDefaults() {
    return Object.assign(Q.getDefaults(), {
      positionX: 0,
      positionY: 0,
      positionZ: 0,
      forwardX: 0,
      forwardY: 0,
      forwardZ: -1,
      upX: 0,
      upY: 1,
      upZ: 0
    })
  }
  dispose() {
    return super.dispose(), this.positionX.dispose(), this.positionY.dispose(), this.positionZ.dispose(), this.forwardX.dispose(), this.forwardY.dispose(), this.forwardZ.dispose(), this.upX.dispose(), this.upY.dispose(), this.upZ.dispose(), this
  }
};
Lc(e => {
  e.listener = new Ml({
    context: e
  })
}), Bc(e => {
  e.listener.dispose()
});
var Nl = class e extends Oc {
    constructor() {
      super(), this.name = `ToneAudioBuffers`, this._buffers = new Map, this._loadingCount = 0;
      let t = q(e.getDefaults(), arguments, [`urls`, `onload`, `baseUrl`], `urls`);
      this.baseUrl = t.baseUrl, Object.keys(t.urls).forEach(e => {
        this._loadingCount++;
        let n = t.urls[e];
        this.add(e, n, this._bufferLoaded.bind(this, t.onload), t.onerror)
      })
    }
    static getDefaults() {
      return {
        baseUrl: ``,
        onerror: Y,
        onload: Y,
        urls: {}
      }
    }
    has(e) {
      return this._buffers.has(e.toString())
    }
    get(e) {
      return W(this.has(e), `ToneAudioBuffers has no buffer named: ${e}`), this._buffers.get(e.toString())
    }
    _bufferLoaded(e) {
      this._loadingCount--, this._loadingCount === 0 && e && e()
    }
    get loaded() {
      return Array.from(this._buffers).every(([e, t]) => t.loaded)
    }
    add(e, t, n = Y, r = Y) {
      return ec(t) ? (this.baseUrl && t.trim().substring(0, 11).toLowerCase() === `data:audio/` && (this.baseUrl = ``), this._buffers.set(e.toString(), new X(this.baseUrl + t, n, r))) : this._buffers.set(e.toString(), new X(t, n, r)), this
    }
    dispose() {
      return super.dispose(), this._buffers.forEach(e => e.dispose()), this._buffers.clear(), this
    }
  },
  Pl = class e extends ul {
    constructor() {
      super(...arguments), this.name = `MidiClass`, this.defaultUnits = `midi`
    }
    _frequencyToUnits(e) {
      return al(super._frequencyToUnits(e))
    }
    _ticksToUnits(e) {
      return al(super._ticksToUnits(e))
    }
    _beatsToUnits(e) {
      return al(super._beatsToUnits(e))
    }
    _secondsToUnits(e) {
      return al(super._secondsToUnits(e))
    }
    toMidi() {
      return this.valueOf()
    }
    toFrequency() {
      return sl(this.toMidi())
    }
    transpose(t) {
      return new e(this.context, this.toMidi() + t)
    }
  },
  Fl = class extends ml {
    constructor() {
      super(...arguments), this.name = `Ticks`, this.defaultUnits = `i`
    }
    _now() {
      return this.context.transport.ticks
    }
    _beatsToUnits(e) {
      return this._getPPQ() * e
    }
    _secondsToUnits(e) {
      return Math.floor(e / (60 / this._getBpm()) * this._getPPQ())
    }
    _ticksToUnits(e) {
      return e
    }
    toTicks() {
      return this.valueOf()
    }
    toSeconds() {
      return this.valueOf() / this._getPPQ() * (60 / this._getBpm())
    }
  },
  Il = class extends hl {
    constructor() {
      super(...arguments), this.name = `Draw`, this.expiration = .25, this.anticipation = .008, this._events = new Fc, this._boundDrawLoop = this._drawLoop.bind(this), this._animationFrame = -1
    }
    schedule(e, t) {
      return this._events.add({
        callback: e,
        time: this.toSeconds(t)
      }), this._events.length === 1 && (this._animationFrame = requestAnimationFrame(this._boundDrawLoop)), this
    }
    cancel(e) {
      return this._events.cancel(this.toSeconds(e)), this
    }
    _drawLoop() {
      let e = this.context.currentTime;
      this._events.forEachBefore(e + this.anticipation, t => {
        e - t.time <= this.expiration && t.callback(), this._events.remove(t)
      }), this._events.length > 0 && (this._animationFrame = requestAnimationFrame(this._boundDrawLoop))
    }
    dispose() {
      return super.dispose(), this._events.dispose(), cancelAnimationFrame(this._animationFrame), this
    }
  };
Lc(e => {
  e.draw = new Il({
    context: e
  })
}), Bc(e => {
  e.draw.dispose()
});
var Ll = class extends Oc {
    constructor() {
      super(...arguments), this.name = `IntervalTimeline`, this._root = null, this._length = 0
    }
    add(e) {
      W(U(e.time), `Events must have a time property`), W(U(e.duration), `Events must have a duration parameter`), e.time = e.time.valueOf();
      let t = new Rl(e.time, e.time + e.duration, e);
      for (this._root === null ? this._root = t : this._root.insert(t), this._length++; t !== null;) t.updateHeight(), t.updateMax(), this._rebalance(t), t = t.parent;
      return this
    }
    remove(e) {
      if (this._root !== null) {
        let t = [];
        this._root.search(e.time, t);
        for (let n of t)
          if (n.event === e) {
            this._removeNode(n), this._length--;
            break
          }
      }
      return this
    }
    get length() {
      return this._length
    }
    cancel(e) {
      return this.forEachFrom(e, e => this.remove(e)), this
    }
    _setRoot(e) {
      this._root = e, this._root !== null && (this._root.parent = null)
    }
    _replaceNodeInParent(e, t) {
      e.parent === null ? this._setRoot(t) : (e.isLeftChild() ? e.parent.left = t : e.parent.right = t, this._rebalance(e.parent))
    }
    _removeNode(e) {
      if (e.left === null && e.right === null) this._replaceNodeInParent(e, null);
      else if (e.right === null) this._replaceNodeInParent(e, e.left);
      else if (e.left === null) this._replaceNodeInParent(e, e.right);
      else {
        let t = e.getBalance(),
          n, r = null;
        if (t > 0)
          if (e.left.right === null) n = e.left, n.right = e.right, r = n;
          else {
            for (n = e.left.right; n.right !== null;) n = n.right;
            n.parent && (n.parent.right = n.left, r = n.parent, n.left = e.left, n.right = e.right)
          }
        else if (e.right.left === null) n = e.right, n.left = e.left, r = n;
        else {
          for (n = e.right.left; n.left !== null;) n = n.left;
          n.parent && (n.parent.left = n.right, r = n.parent, n.left = e.left, n.right = e.right)
        }
        e.parent === null ? this._setRoot(n) : e.isLeftChild() ? e.parent.left = n : e.parent.right = n, r && this._rebalance(r)
      }
      e.dispose()
    }
    _rotateLeft(e) {
      let t = e.parent,
        n = e.isLeftChild(),
        r = e.right;
      r && (e.right = r.left, r.left = e), t === null ? this._setRoot(r) : n ? t.left = r : t.right = r
    }
    _rotateRight(e) {
      let t = e.parent,
        n = e.isLeftChild(),
        r = e.left;
      r && (e.left = r.right, r.right = e), t === null ? this._setRoot(r) : n ? t.left = r : t.right = r
    }
    _rebalance(e) {
      let t = e.getBalance();
      t > 1 && e.left ? e.left.getBalance() < 0 ? this._rotateLeft(e.left) : this._rotateRight(e) : t < -1 && e.right && (e.right.getBalance() > 0 ? this._rotateRight(e.right) : this._rotateLeft(e))
    }
    get(e) {
      if (this._root !== null) {
        let t = [];
        if (this._root.search(e, t), t.length > 0) {
          let e = t[0];
          for (let n = 1; n < t.length; n++) t[n].low > e.low && (e = t[n]);
          return e.event
        }
      }
      return null
    }
    forEach(e) {
      if (this._root !== null) {
        let t = [];
        this._root.traverse(e => t.push(e)), t.forEach(t => {
          t.event && e(t.event)
        })
      }
      return this
    }
    forEachAtTime(e, t) {
      if (this._root !== null) {
        let n = [];
        this._root.search(e, n), n.forEach(e => {
          e.event && t(e.event)
        })
      }
      return this
    }
    forEachFrom(e, t) {
      if (this._root !== null) {
        let n = [];
        this._root.searchAfter(e, n), n.forEach(e => {
          e.event && t(e.event)
        })
      }
      return this
    }
    dispose() {
      return super.dispose(), this._root !== null && this._root.traverse(e => e.dispose()), this._root = null, this
    }
  },
  Rl = class {
    constructor(e, t, n) {
      this._left = null, this._right = null, this.parent = null, this.height = 0, this.event = n, this.low = e, this.high = t, this.max = this.high
    }
    insert(e) {
      e.low <= this.low ? this.left === null ? this.left = e : this.left.insert(e) : this.right === null ? this.right = e : this.right.insert(e)
    }
    search(e, t) {
      e > this.max || (this.left !== null && this.left.search(e, t), this.low <= e && this.high > e && t.push(this), !(this.low > e) && this.right !== null && this.right.search(e, t))
    }
    searchAfter(e, t) {
      this.low >= e && (t.push(this), this.left !== null && this.left.searchAfter(e, t)), this.right !== null && this.right.searchAfter(e, t)
    }
    traverse(e) {
      e(this), this.left !== null && this.left.traverse(e), this.right !== null && this.right.traverse(e)
    }
    updateHeight() {
      this.left !== null && this.right !== null ? this.height = Math.max(this.left.height, this.right.height) + 1 : this.right === null ? this.left === null ? this.height = 0 : this.height = this.left.height + 1 : this.height = this.right.height + 1
    }
    updateMax() {
      this.max = this.high, this.left !== null && (this.max = Math.max(this.max, this.left.max)), this.right !== null && (this.max = Math.max(this.max, this.right.max))
    }
    getBalance() {
      let e = 0;
      return this.left !== null && this.right !== null ? e = this.left.height - this.right.height : this.left === null ? this.right !== null && (e = -(this.right.height + 1)) : e = this.left.height + 1, e
    }
    isLeftChild() {
      return this.parent !== null && this.parent.left === this
    }
    get left() {
      return this._left
    }
    set left(e) {
      this._left = e, e !== null && (e.parent = this), this.updateHeight(), this.updateMax()
    }
    get right() {
      return this._right
    }
    set right(e) {
      this._right = e, e !== null && (e.parent = this), this.updateHeight(), this.updateMax()
    }
    dispose() {
      this.parent = null, this._left = null, this._right = null, this.event = null
    }
  },
  zl = class extends Oc {
    constructor(e) {
      super(), this.name = `TimelineValue`, this._timeline = new Fc({
        memory: 10
      }), this._initialValue = e
    }
    set(e, t) {
      return this._timeline.add({
        value: e,
        time: t
      }), this
    }
    get(e) {
      let t = this._timeline.get(e);
      return t ? t.value : this._initialValue
    }
  },
  Bl = class e extends Q {
    constructor() {
      super(q(e.getDefaults(), arguments, [`context`]))
    }
    connect(e, t = 0, n = 0) {
      return wl(this, e, t, n), this
    }
  },
  Vl = class e extends Bl {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`mapping`, `length`]);
      super(t), this.name = `WaveShaper`, this._shaper = this.context.createWaveShaper(), this.input = this._shaper, this.output = this._shaper, $s(t.mapping) || t.mapping instanceof Float32Array ? this.curve = Float32Array.from(t.mapping) : Ys(t.mapping) && this.setMap(t.mapping, t.length)
    }
    static getDefaults() {
      return Object.assign(Cl.getDefaults(), {
        length: 1024
      })
    }
    setMap(e, t = 1024) {
      let n = new Float32Array(t);
      for (let r = 0, i = t; r < i; r++) n[r] = e(r / (i - 1) * 2 - 1, r);
      return this.curve = n, this
    }
    get curve() {
      return this._shaper.curve
    }
    set curve(e) {
      this._shaper.curve = e
    }
    get oversample() {
      return this._shaper.oversample
    }
    set oversample(e) {
      W([`none`, `2x`, `4x`].some(t => t.includes(e)), `oversampling must be either 'none', '2x', or '4x'`), this._shaper.oversample = e
    }
    dispose() {
      return super.dispose(), this._shaper.disconnect(), this
    }
  },
  Hl = class e extends Bl {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`value`]);
      super(t), this.name = `Pow`, this._exponentScaler = this.input = this.output = new Vl({
        context: this.context,
        mapping: this._expFunc(t.value),
        length: 8192
      }), this._exponent = t.value
    }
    static getDefaults() {
      return Object.assign(Bl.getDefaults(), {
        value: 1
      })
    }
    _expFunc(e) {
      return t => Math.abs(t) ** +e
    }
    get value() {
      return this._exponent
    }
    set value(e) {
      this._exponent = e, this._exponentScaler.setMap(this._expFunc(this._exponent))
    }
    dispose() {
      return super.dispose(), this._exponentScaler.dispose(), this
    }
  },
  Ul = class e {
    constructor(t, n) {
      this.id = e._eventId++, this._remainderTime = 0;
      let r = Object.assign(e.getDefaults(), n);
      this.transport = t, this.callback = r.callback, this._once = r.once, this.time = Math.floor(r.time), this._remainderTime = r.time - this.time
    }
    static getDefaults() {
      return {
        callback: Y,
        once: !1,
        time: 0
      }
    }
    get floatTime() {
      return this.time + this._remainderTime
    }
    invoke(e) {
      if (this.callback) {
        let t = this.transport.bpm.getDurationOfTicks(1, e);
        this.callback(e + this._remainderTime * t), this._once && this.transport.clear(this.id)
      }
    }
    dispose() {
      return this.callback = void 0, this
    }
  };
Ul._eventId = 0;
var Wl = class e extends Ul {
    constructor(t, n) {
      super(t, n), this._currentId = -1, this._nextId = -1, this._nextTick = this.time, this._boundRestart = this._restart.bind(this);
      let r = Object.assign(e.getDefaults(), n);
      this.duration = r.duration, this._interval = r.interval, this._nextTick = r.time, this.transport.on(`start`, this._boundRestart), this.transport.on(`loopStart`, this._boundRestart), this.transport.on(`ticks`, this._boundRestart), this.context = this.transport.context, this._restart()
    }
    static getDefaults() {
      return Object.assign({}, Ul.getDefaults(), {
        duration: 1 / 0,
        interval: 1,
        once: !1
      })
    }
    invoke(e) {
      this._createEvents(e), super.invoke(e)
    }
    _createEvent() {
      return Mc(this._nextTick, this.floatTime + this.duration) ? this.transport.scheduleOnce(this.invoke.bind(this), new Fl(this.context, this._nextTick).toSeconds()) : -1
    }
    _createEvents(e) {
      Mc(this._nextTick + this._interval, this.floatTime + this.duration) && (this._nextTick += this._interval, this._currentId = this._nextId, this._nextId = this.transport.scheduleOnce(this.invoke.bind(this), new Fl(this.context, this._nextTick).toSeconds()))
    }
    _restart(e) {
      this.transport.clear(this._currentId), this.transport.clear(this._nextId), this._nextTick = this.floatTime;
      let t = this.transport.getTicksAtTime(e);
      Ac(t, this.time) && (this._nextTick = this.floatTime + Math.ceil((t - this.floatTime) / this._interval) * this._interval), this._currentId = this._createEvent(), this._nextTick += this._interval, this._nextId = this._createEvent()
    }
    dispose() {
      return super.dispose(), this.transport.clear(this._currentId), this.transport.clear(this._nextId), this.transport.off(`start`, this._boundRestart), this.transport.off(`loopStart`, this._boundRestart), this.transport.off(`ticks`, this._boundRestart), this
    }
  },
  Gl = class e extends hl {
    constructor() {
      let t = q(e.getDefaults(), arguments);
      super(t), this.name = `Transport`, this._loop = new zl(!1), this._loopStart = 0, this._loopEnd = 0, this._scheduledEvents = {}, this._timeline = new Fc, this._repeatedEvents = new Ll, this._syncedSignals = [], this._swingAmount = 0, this._ppq = t.ppq, this._clock = new Ol({
        callback: this._processTick.bind(this),
        context: this.context,
        frequency: 0,
        units: `bpm`
      }), this._bindClockEvents(), this.bpm = this._clock.frequency, this._clock.frequency.multiplier = t.ppq, this.bpm.setValueAtTime(t.bpm, 0), J(this, `bpm`), this._timeSignature = t.timeSignature, this._swingTicks = t.ppq / 2
    }
    static getDefaults() {
      return Object.assign(hl.getDefaults(), {
        bpm: 120,
        loopEnd: `4m`,
        loopStart: 0,
        ppq: 192,
        swing: 0,
        swingSubdivision: `8n`,
        timeSignature: 4
      })
    }
    _processTick(e, t) {
      if (this._loop.get(e) && t >= this._loopEnd && (this.emit(`loopEnd`, e), this._clock.setTicksAtTime(this._loopStart, e), t = this._loopStart, this.emit(`loopStart`, e, this._clock.getSecondsAtTime(e)), this.emit(`loop`, e)), this._swingAmount > 0 && t % this._ppq !== 0 && t % (this._swingTicks * 2) != 0) {
        let n = t % (this._swingTicks * 2) / (this._swingTicks * 2),
          r = Math.sin(n * Math.PI) * this._swingAmount;
        e += new Fl(this.context, this._swingTicks * 2 / 3).toSeconds() * r
      }
      oc(!0), this._timeline.forEachAtTime(t, t => t.invoke(e)), oc(!1)
    }
    schedule(e, t) {
      let n = new Ul(this, {
        callback: e,
        time: new ml(this.context, t).toTicks()
      });
      return this._addEvent(n, this._timeline)
    }
    scheduleRepeat(e, t, n, r = 1 / 0) {
      let i = new Wl(this, {
        callback: e,
        duration: new ll(this.context, r).toTicks(),
        interval: new ll(this.context, t).toTicks(),
        time: new ml(this.context, n).toTicks()
      });
      return this._addEvent(i, this._repeatedEvents)
    }
    scheduleOnce(e, t) {
      let n = new Ul(this, {
        callback: e,
        once: !0,
        time: new ml(this.context, t).toTicks()
      });
      return this._addEvent(n, this._timeline)
    }
    clear(e) {
      if (this._scheduledEvents.hasOwnProperty(e)) {
        let t = this._scheduledEvents[e.toString()];
        t.timeline.remove(t.event), t.event.dispose(), delete this._scheduledEvents[e.toString()]
      }
      return this
    }
    _addEvent(e, t) {
      return this._scheduledEvents[e.id.toString()] = {
        event: e,
        timeline: t
      }, t.add(e), e.id
    }
    cancel(e = 0) {
      let t = this.toTicks(e);
      return this._timeline.forEachFrom(t, e => this.clear(e.id)), this._repeatedEvents.forEachFrom(t, e => this.clear(e.id)), this
    }
    _bindClockEvents() {
      this._clock.on(`start`, (e, t) => {
        t = new Fl(this.context, t).toSeconds(), this.emit(`start`, e, t)
      }), this._clock.on(`stop`, e => {
        this.emit(`stop`, e)
      }), this._clock.on(`pause`, e => {
        this.emit(`pause`, e)
      })
    }
    get state() {
      return this._clock.getStateAtTime(this.now())
    }
    start(e, t) {
      this.context.resume();
      let n;
      return U(t) && (n = this.toTicks(t)), this._clock.start(e, n), this
    }
    stop(e) {
      return this._clock.stop(e), this
    }
    pause(e) {
      return this._clock.pause(e), this
    }
    toggle(e) {
      return e = this.toSeconds(e), this._clock.getStateAtTime(e) === `started` ? this.stop(e) : this.start(e), this
    }
    get timeSignature() {
      return this._timeSignature
    }
    set timeSignature(e) {
      $s(e) && (e = e[0] / e[1] * 4), this._timeSignature = e
    }
    get loopStart() {
      return new ll(this.context, this._loopStart, `i`).toSeconds()
    }
    set loopStart(e) {
      this._loopStart = this.toTicks(e)
    }
    get loopEnd() {
      return new ll(this.context, this._loopEnd, `i`).toSeconds()
    }
    set loopEnd(e) {
      this._loopEnd = this.toTicks(e)
    }
    get loop() {
      return this._loop.get(this.now())
    }
    set loop(e) {
      this._loop.set(e, this.now())
    }
    setLoopPoints(e, t) {
      return this.loopStart = e, this.loopEnd = t, this
    }
    get swing() {
      return this._swingAmount
    }
    set swing(e) {
      this._swingAmount = e
    }
    get swingSubdivision() {
      return new Fl(this.context, this._swingTicks).toNotation()
    }
    set swingSubdivision(e) {
      this._swingTicks = this.toTicks(e)
    }
    get position() {
      let e = this.now(),
        t = this._clock.getTicksAtTime(e);
      return new Fl(this.context, t).toBarsBeatsSixteenths()
    }
    set position(e) {
      this.ticks = this.toTicks(e)
    }
    get seconds() {
      return this._clock.seconds
    }
    set seconds(e) {
      let t = this.now();
      this.ticks = this._clock.frequency.timeToTicks(e, t)
    }
    get progress() {
      if (this.loop) {
        let e = this.now();
        return (this._clock.getTicksAtTime(e) - this._loopStart) / (this._loopEnd - this._loopStart)
      } else return 0
    }
    get ticks() {
      return this._clock.ticks
    }
    set ticks(e) {
      if (this._clock.ticks !== e) {
        let t = this.now();
        if (this.state === `started`) {
          let n = this._clock.getTicksAtTime(t),
            r = t + this._clock.frequency.getDurationOfTicks(Math.ceil(n) - n, t);
          this.emit(`stop`, r), this._clock.setTicksAtTime(e, r), this.emit(`start`, r, this._clock.getSecondsAtTime(r))
        } else this.emit(`ticks`, t), this._clock.setTicksAtTime(e, t)
      }
    }
    getTicksAtTime(e) {
      return this._clock.getTicksAtTime(e)
    }
    getSecondsAtTime(e) {
      return this._clock.getSecondsAtTime(e)
    }
    get PPQ() {
      return this._clock.frequency.multiplier
    }
    set PPQ(e) {
      this._clock.frequency.multiplier = e
    }
    nextSubdivision(e) {
      if (e = this.toTicks(e), this.state !== `started`) return 0;
      {
        let t = this.now(),
          n = this.getTicksAtTime(t),
          r = e - n % e;
        return this._clock.nextTickTime(r, t)
      }
    }
    syncSignal(e, t) {
      let n = this.now(),
        r = this.bpm,
        i = 1 / (60 / r.getValueAtTime(n) / this.PPQ),
        a = [];
      if (e.units === `time`) {
        let e = 1 / 64 / i,
          t = new bl(e),
          n = new Hl(-1),
          o = new bl(e);
        r.chain(t, n, o), r = o, i = 1 / i, a = [t, n, o]
      }
      t ||= e.getValueAtTime(n) === 0 ? 0 : e.getValueAtTime(n) / i;
      let o = new bl(t);
      return r.connect(o), o.connect(e._param), a.push(o), this._syncedSignals.push({
        initial: e.value,
        nodes: a,
        signal: e
      }), e.value = 0, this
    }
    unsyncSignal(e) {
      for (let t = this._syncedSignals.length - 1; t >= 0; t--) {
        let n = this._syncedSignals[t];
        n.signal === e && (n.nodes.forEach(e => e.dispose()), n.signal.value = n.initial, this._syncedSignals.splice(t, 1))
      }
      return this
    }
    dispose() {
      return super.dispose(), this._clock.dispose(), Kc(this, `bpm`), this._timeline.dispose(), this._repeatedEvents.dispose(), this
    }
  };
Hc.mixin(Gl), Lc(e => {
  e.transport = new Gl({
    context: e
  })
}), Bc(e => {
  e.transport.dispose()
});
var Kl = class extends Q {
    constructor(e) {
      super(e), this.input = void 0, this._state = new gl(`stopped`), this._synced = !1, this._scheduled = [], this._syncedStart = Y, this._syncedStop = Y, this._state.memory = 100, this._state.increasing = !0, this._volume = this.output = new Al({
        context: this.context,
        mute: e.mute,
        volume: e.volume
      }), this.volume = this._volume.volume, J(this, `volume`), this.onstop = e.onstop
    }
    static getDefaults() {
      return Object.assign(Q.getDefaults(), {
        mute: !1,
        onstop: Y,
        volume: 0
      })
    }
    get state() {
      return this._synced ? this.context.transport.state === `started` ? this._state.getValueAtTime(this.context.transport.seconds) : `stopped` : this._state.getValueAtTime(this.now())
    }
    get mute() {
      return this._volume.mute
    }
    set mute(e) {
      this._volume.mute = e
    }
    _clampToCurrentTime(e) {
      return this._synced ? e : Math.max(e, this.context.currentTime)
    }
    start(e, t, n) {
      let r = Js(e) && this._synced ? this.context.transport.seconds : this.toSeconds(e);
      if (r = this._clampToCurrentTime(r), !this._synced && this._state.getValueAtTime(r) === `started`) W(Ac(r, this._state.get(r).time), `Start time must be strictly greater than previous start time`), this._state.cancel(r), this._state.setStateAtTime(`started`, r), this.log(`restart`, r), this.restart(r, t, n);
      else if (this.log(`start`, r), this._state.setStateAtTime(`started`, r), this._synced) {
        let e = this._state.get(r);
        e && (e.offset = this.toSeconds(Ec(t, 0)), e.duration = n ? this.toSeconds(n) : void 0);
        let i = this.context.transport.schedule(e => {
          this._start(e, t, n)
        }, r);
        this._scheduled.push(i), this.context.transport.state === `started` && this.context.transport.getSecondsAtTime(this.immediate()) > r && this._syncedStart(this.now(), this.context.transport.seconds)
      } else rc(this.context), this._start(r, t, n);
      return this
    }
    stop(e) {
      let t = Js(e) && this._synced ? this.context.transport.seconds : this.toSeconds(e);
      if (t = this._clampToCurrentTime(t), this._state.getValueAtTime(t) === `started` || U(this._state.getNextState(`started`, t))) {
        if (this.log(`stop`, t), !this._synced) this._stop(t);
        else {
          let e = this.context.transport.schedule(this._stop.bind(this), t);
          this._scheduled.push(e)
        }
        this._state.cancel(t), this._state.setStateAtTime(`stopped`, t)
      }
      return this
    }
    restart(e, t, n) {
      return e = this.toSeconds(e), this._state.getValueAtTime(e) === `started` && (this._state.cancel(e), this._restart(e, t, n)), this
    }
    sync() {
      return this._synced || (this._synced = !0, this._syncedStart = (e, t) => {
        if (Ac(t, 0)) {
          let n = this._state.get(t);
          if (n && n.state === `started` && n.time !== t) {
            let r = t - this.toSeconds(n.time),
              i;
            n.duration && (i = this.toSeconds(n.duration) - r), this._start(e, this.toSeconds(n.offset) + r, i)
          }
        }
      }, this._syncedStop = e => {
        let t = this.context.transport.getSecondsAtTime(Math.max(e - this.sampleTime, 0));
        this._state.getValueAtTime(t) === `started` && this._stop(e)
      }, this.context.transport.on(`start`, this._syncedStart), this.context.transport.on(`loopStart`, this._syncedStart), this.context.transport.on(`stop`, this._syncedStop), this.context.transport.on(`pause`, this._syncedStop), this.context.transport.on(`loopEnd`, this._syncedStop)), this
    }
    unsync() {
      return this._synced && (this.context.transport.off(`stop`, this._syncedStop), this.context.transport.off(`pause`, this._syncedStop), this.context.transport.off(`loopEnd`, this._syncedStop), this.context.transport.off(`start`, this._syncedStart), this.context.transport.off(`loopStart`, this._syncedStart)), this._synced = !1, this._scheduled.forEach(e => this.context.transport.clear(e)), this._scheduled = [], this._state.cancel(0), this._stop(0), this
    }
    dispose() {
      return super.dispose(), this.onstop = Y, this.unsync(), this._volume.dispose(), this._state.dispose(), this
    }
  },
  ql = class e extends xl {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`url`, `onload`]);
      super(t), this.name = `ToneBufferSource`, this._source = this.context.createBufferSource(), this._internalChannels = [this._source], this._sourceStarted = !1, this._sourceStopped = !1, vl(this._source, this._gainNode), this._source.onended = () => this._stopSource(), this.playbackRate = new Z({
        context: this.context,
        param: this._source.playbackRate,
        units: `positive`,
        value: t.playbackRate
      }), this.loop = t.loop, this.loopStart = t.loopStart, this.loopEnd = t.loopEnd, this._buffer = new X(t.url, t.onload, t.onerror), this._internalChannels.push(this._source)
    }
    static getDefaults() {
      return Object.assign(xl.getDefaults(), {
        url: new X,
        loop: !1,
        loopEnd: 0,
        loopStart: 0,
        onload: Y,
        onerror: Y,
        playbackRate: 1
      })
    }
    get fadeIn() {
      return this._fadeIn
    }
    set fadeIn(e) {
      this._fadeIn = e
    }
    get fadeOut() {
      return this._fadeOut
    }
    set fadeOut(e) {
      this._fadeOut = e
    }
    get curve() {
      return this._curve
    }
    set curve(e) {
      this._curve = e
    }
    start(e, t, n, r = 1) {
      W(this.buffer.loaded, `buffer is either not set or not loaded`);
      let i = this.toSeconds(e);
      this._startGain(i, r), t = this.loop ? Ec(t, this.loopStart) : Ec(t, 0);
      let a = Math.max(this.toSeconds(t), 0);
      if (this.loop) {
        let e = this.toSeconds(this.loopEnd) || this.buffer.duration,
          t = this.toSeconds(this.loopStart),
          n = e - t;
        jc(a, e) && (a = (a - t) % n + t), Nc(a, this.buffer.duration) && (a = 0)
      }
      if (this._source.buffer = this.buffer.get(), this._source.loopEnd = this.toSeconds(this.loopEnd) || this.buffer.duration, Mc(a, this.buffer.duration) && (this._sourceStarted = !0, this._source.start(i, a)), U(n)) {
        let e = this.toSeconds(n);
        e = Math.max(e, 0), this.stop(i + e)
      }
      return this
    }
    _stopSource(e) {
      !this._sourceStopped && this._sourceStarted && (this._sourceStopped = !0, this._source.stop(this.toSeconds(e)), this._onended())
    }
    get loopStart() {
      return this._source.loopStart
    }
    set loopStart(e) {
      this._source.loopStart = this.toSeconds(e)
    }
    get loopEnd() {
      return this._source.loopEnd
    }
    set loopEnd(e) {
      this._source.loopEnd = this.toSeconds(e)
    }
    get buffer() {
      return this._buffer
    }
    set buffer(e) {
      this._buffer.set(e)
    }
    get loop() {
      return this._source.loop
    }
    set loop(e) {
      this._source.loop = e, this._sourceStarted && this.cancelStop()
    }
    dispose() {
      return super.dispose(), this._source.onended = null, this._source.disconnect(), this._buffer.dispose(), this.playbackRate.dispose(), this
    }
  },
  Jl = class e extends Kl {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`type`]);
      super(t), this.name = `Noise`, this._source = null, this._playbackRate = t.playbackRate, this.type = t.type, this._fadeIn = t.fadeIn, this._fadeOut = t.fadeOut
    }
    static getDefaults() {
      return Object.assign(Kl.getDefaults(), {
        fadeIn: 0,
        fadeOut: 0,
        playbackRate: 1,
        type: `white`
      })
    }
    get type() {
      return this._type
    }
    set type(e) {
      if (W(e in Ql, `Noise: invalid type: ` + e), this._type !== e && (this._type = e, this.state === `started`)) {
        let e = this.now();
        this._stop(e), this._start(e)
      }
    }
    get playbackRate() {
      return this._playbackRate
    }
    set playbackRate(e) {
      this._playbackRate = e, this._source && (this._source.playbackRate.value = e)
    }
    _start(e) {
      let t = Ql[this._type];
      this._source = new ql({
        url: t,
        context: this.context,
        fadeIn: this._fadeIn,
        fadeOut: this._fadeOut,
        loop: !0,
        onended: () => this.onstop(this),
        playbackRate: this._playbackRate
      }).connect(this.output), this._source.start(this.toSeconds(e), Math.random() * (t.duration - .001))
    }
    _stop(e) {
      this._source &&= (this._source.stop(this.toSeconds(e)), null)
    }
    get fadeIn() {
      return this._fadeIn
    }
    set fadeIn(e) {
      this._fadeIn = e, this._source && (this._source.fadeIn = this._fadeIn)
    }
    get fadeOut() {
      return this._fadeOut
    }
    set fadeOut(e) {
      this._fadeOut = e, this._source && (this._source.fadeOut = this._fadeOut)
    }
    _restart(e) {
      this._stop(e), this._start(e)
    }
    dispose() {
      return super.dispose(), this._source && this._source.disconnect(), this
    }
  },
  Yl = 44100 * 5,
  Xl = 2,
  Zl = {
    brown: null,
    pink: null,
    white: null
  },
  Ql = {
    get brown() {
      if (!Zl.brown) {
        let e = [];
        for (let t = 0; t < Xl; t++) {
          let n = new Float32Array(Yl);
          e[t] = n;
          let r = 0;
          for (let e = 0; e < Yl; e++) {
            let t = Math.random() * 2 - 1;
            n[e] = (r + .02 * t) / 1.02, r = n[e], n[e] *= 3.5
          }
        }
        Zl.brown = new X().fromArray(e)
      }
      return Zl.brown
    },
    get pink() {
      if (!Zl.pink) {
        let e = [];
        for (let t = 0; t < Xl; t++) {
          let n = new Float32Array(Yl);
          e[t] = n;
          let r, i, a, o, s, c, l;
          r = i = a = o = s = c = l = 0;
          for (let e = 0; e < Yl; e++) {
            let t = Math.random() * 2 - 1;
            r = .99886 * r + t * .0555179, i = .99332 * i + t * .0750759, a = .969 * a + t * .153852, o = .8665 * o + t * .3104856, s = .55 * s + t * .5329522, c = -.7616 * c - t * .016898, n[e] = r + i + a + o + s + c + l + t * .5362, n[e] *= .11, l = t * .115926
          }
        }
        Zl.pink = new X().fromArray(e)
      }
      return Zl.pink
    },
    get white() {
      if (!Zl.white) {
        let e = [];
        for (let t = 0; t < Xl; t++) {
          let n = new Float32Array(Yl);
          e[t] = n;
          for (let e = 0; e < Yl; e++) n[e] = Math.random() * 2 - 1
        }
        Zl.white = new X().fromArray(e)
      }
      return Zl.white
    }
  };

function $l(e, t) {
  return G(this, void 0, void 0, function*() {
    let n = t / e.context.sampleRate,
      r = new qc(1, n, e.context.sampleRate);
    return new e.constructor(Object.assign(e.get(), {
      frequency: 2 / n,
      detune: 0,
      context: r
    })).toDestination().start(0), (yield r.render()).getChannelData(0)
  })
}
var eu = class e extends xl {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`frequency`, `type`]);
      super(t), this.name = `ToneOscillatorNode`, this._oscillator = this.context.createOscillator(), this._internalChannels = [this._oscillator], vl(this._oscillator, this._gainNode), this.type = t.type, this.frequency = new Z({
        context: this.context,
        param: this._oscillator.frequency,
        units: `frequency`,
        value: t.frequency
      }), this.detune = new Z({
        context: this.context,
        param: this._oscillator.detune,
        units: `cents`,
        value: t.detune
      }), J(this, [`frequency`, `detune`])
    }
    static getDefaults() {
      return Object.assign(xl.getDefaults(), {
        detune: 0,
        frequency: 440,
        type: `sine`
      })
    }
    start(e) {
      let t = this.toSeconds(e);
      return this.log(`start`, t), this._startGain(t), this._oscillator.start(t), this
    }
    _stopSource(e) {
      this._oscillator.stop(e)
    }
    setPeriodicWave(e) {
      return this._oscillator.setPeriodicWave(e), this
    }
    get type() {
      return this._oscillator.type
    }
    set type(e) {
      this._oscillator.type = e
    }
    dispose() {
      return super.dispose(), this.state === `started` && this.stop(), this._oscillator.disconnect(), this.frequency.dispose(), this.detune.dispose(), this
    }
  },
  tu = class e extends Kl {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`frequency`, `type`]);
      super(t), this.name = `Oscillator`, this._oscillator = null, this.frequency = new Cl({
        context: this.context,
        units: `frequency`,
        value: t.frequency
      }), J(this, `frequency`), this.detune = new Cl({
        context: this.context,
        units: `cents`,
        value: t.detune
      }), J(this, `detune`), this._partials = t.partials, this._partialCount = t.partialCount, this._type = t.type, t.partialCount && t.type !== `custom` && (this._type = this.baseType + t.partialCount.toString()), this.phase = t.phase
    }
    static getDefaults() {
      return Object.assign(Kl.getDefaults(), {
        detune: 0,
        frequency: 440,
        partialCount: 0,
        partials: [],
        phase: 0,
        type: `sine`
      })
    }
    _start(e) {
      let t = this.toSeconds(e);
      this._oscillator = new eu({
        context: this.context,
        onended: () => this.onstop(this)
      }), this._wave ? this._oscillator.setPeriodicWave(this._wave) : this._oscillator.type = this._type, this._oscillator.connect(this.output), this.frequency.connect(this._oscillator.frequency), this.detune.connect(this._oscillator.detune), this._oscillator.start(t)
    }
    _stop(e) {
      let t = this.toSeconds(e);
      this._oscillator && this._oscillator.stop(t)
    }
    _restart(e) {
      let t = this.toSeconds(e);
      return this.log(`restart`, t), this._oscillator && this._oscillator.cancelStop(), this._state.cancel(t), this
    }
    syncFrequency() {
      return this.context.transport.syncSignal(this.frequency), this
    }
    unsyncFrequency() {
      return this.context.transport.unsyncSignal(this.frequency), this
    }
    _getCachedPeriodicWave() {
      if (this._type === `custom`) return e._periodicWaveCache.find(e => e.phase === this._phase && wc(e.partials, this._partials));
      {
        let t = e._periodicWaveCache.find(e => e.type === this._type && e.phase === this._phase);
        return this._partialCount = t ? t.partialCount : this._partialCount, t
      }
    }
    get type() {
      return this._type
    }
    set type(t) {
      this._type = t;
      let n = [`sine`, `square`, `sawtooth`, `triangle`].indexOf(t) !== -1;
      if (this._phase === 0 && n) this._wave = void 0, this._partialCount = 0, this._oscillator !== null && (this._oscillator.type = t);
      else {
        let n = this._getCachedPeriodicWave();
        if (U(n)) {
          let {
            partials: e,
            wave: t
          } = n;
          this._wave = t, this._partials = e, this._oscillator !== null && this._oscillator.setPeriodicWave(this._wave)
        } else {
          let [n, r] = this._getRealImaginary(t, this._phase);
          this._wave = this.context.createPeriodicWave(n, r), this._oscillator !== null && this._oscillator.setPeriodicWave(this._wave), e._periodicWaveCache.push({
            imag: r,
            partialCount: this._partialCount,
            partials: this._partials,
            phase: this._phase,
            real: n,
            type: this._type,
            wave: this._wave
          }), e._periodicWaveCache.length > 100 && e._periodicWaveCache.shift()
        }
      }
    }
    get baseType() {
      return this._type.replace(this.partialCount.toString(), ``)
    }
    set baseType(e) {
      this.partialCount && this._type !== `custom` && e !== `custom` ? this.type = e + this.partialCount : this.type = e
    }
    get partialCount() {
      return this._partialCount
    }
    set partialCount(e) {
      nc(e, 0);
      let t = this._type,
        n = /^(sine|triangle|square|sawtooth)(\d+)$/.exec(this._type);
      if (n && (t = n[1]), this._type !== `custom`) e === 0 ? this.type = t : this.type = t + e.toString();
      else {
        let t = new Float32Array(e);
        this._partials.forEach((e, n) => t[n] = e), this._partials = Array.from(t), this.type = this._type
      }
    }
    _getRealImaginary(e, t) {
      let n = 4096 / 2,
        r = new Float32Array(n),
        i = new Float32Array(n),
        a = 1;
      if (e === `custom`) {
        if (a = this._partials.length + 1, this._partialCount = this._partials.length, n = a, this._partials.length === 0) return [r, i]
      } else {
        let t = /^(sine|triangle|square|sawtooth)(\d+)$/.exec(e);
        t ? (a = parseInt(t[2], 10) + 1, this._partialCount = parseInt(t[2], 10), e = t[1], a = Math.max(a, 2), n = a) : this._partialCount = 0, this._partials = []
      }
      for (let o = 1; o < n; ++o) {
        let n = 2 / (o * Math.PI),
          s;
        switch (e) {
          case `sine`:
            s = o <= a ? 1 : 0, this._partials[o - 1] = s;
            break;
          case `square`:
            s = o & 1 ? 2 * n : 0, this._partials[o - 1] = s;
            break;
          case `sawtooth`:
            s = n * (o & 1 ? 1 : -1), this._partials[o - 1] = s;
            break;
          case `triangle`:
            s = o & 1 ? n * n * 2 * (o - 1 >> 1 & 1 ? -1 : 1) : 0, this._partials[o - 1] = s;
            break;
          case `custom`:
            s = this._partials[o - 1];
            break;
          default:
            throw TypeError(`Oscillator: invalid type: ` + e)
        }
        s === 0 ? (r[o] = 0, i[o] = 0) : (r[o] = -s * Math.sin(t * o), i[o] = s * Math.cos(t * o))
      }
      return [r, i]
    }
    _inverseFFT(e, t, n) {
      let r = 0,
        i = e.length;
      for (let a = 0; a < i; a++) r += e[a] * Math.cos(a * n) + t[a] * Math.sin(a * n);
      return r
    }
    getInitialValue() {
      let [e, t] = this._getRealImaginary(this._type, 0), n = 0, r = Math.PI * 2;
      for (let i = 0; i < 32; i++) n = Math.max(this._inverseFFT(e, t, i / 32 * r), n);
      return Pc(-this._inverseFFT(e, t, this._phase) / n, -1, 1)
    }
    get partials() {
      return this._partials.slice(0, this.partialCount)
    }
    set partials(e) {
      this._partials = e, this._partialCount = this._partials.length, e.length && (this.type = `custom`)
    }
    get phase() {
      return this._phase * (180 / Math.PI)
    }
    set phase(e) {
      this._phase = e * Math.PI / 180, this.type = this._type
    }
    asArray() {
      return G(this, arguments, void 0, function*(e = 1024) {
        return $l(this, e)
      })
    }
    dispose() {
      return super.dispose(), this._oscillator !== null && this._oscillator.dispose(), this._wave = void 0, this.frequency.dispose(), this.detune.dispose(), this
    }
  };
tu._periodicWaveCache = [];
var nu = class extends Bl {
    constructor() {
      super(...arguments), this.name = `AudioToGain`, this._norm = new Vl({
        context: this.context,
        mapping: e => (e + 1) / 2
      }), this.input = this._norm, this.output = this._norm
    }
    dispose() {
      return super.dispose(), this._norm.dispose(), this
    }
  },
  ru = class e extends Cl {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`value`]);
      super(t), this.name = `Multiply`, this.override = !1, this._mult = this.input = this.output = new bl({
        context: this.context,
        minValue: t.minValue,
        maxValue: t.maxValue
      }), this.factor = this._param = this._mult.gain, this.factor.setValueAtTime(t.value, 0)
    }
    static getDefaults() {
      return Object.assign(Cl.getDefaults(), {
        value: 0
      })
    }
    dispose() {
      return super.dispose(), this._mult.dispose(), this
    }
  },
  iu = class e extends Kl {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`frequency`, `type`, `modulationType`]);
      super(t), this.name = `AMOscillator`, this._modulationScale = new nu({
        context: this.context
      }), this._modulationNode = new bl({
        context: this.context
      }), this._carrier = new tu({
        context: this.context,
        detune: t.detune,
        frequency: t.frequency,
        onstop: () => this.onstop(this),
        phase: t.phase,
        type: t.type
      }), this.frequency = this._carrier.frequency, this.detune = this._carrier.detune, this._modulator = new tu({
        context: this.context,
        phase: t.phase,
        type: t.modulationType
      }), this.harmonicity = new ru({
        context: this.context,
        units: `positive`,
        value: t.harmonicity
      }), this.frequency.chain(this.harmonicity, this._modulator.frequency), this._modulator.chain(this._modulationScale, this._modulationNode.gain), this._carrier.chain(this._modulationNode, this.output), J(this, [`frequency`, `detune`, `harmonicity`])
    }
    static getDefaults() {
      return Object.assign(tu.getDefaults(), {
        harmonicity: 1,
        modulationType: `square`
      })
    }
    _start(e) {
      this._modulator.start(e), this._carrier.start(e)
    }
    _stop(e) {
      this._modulator.stop(e), this._carrier.stop(e)
    }
    _restart(e) {
      this._modulator.restart(e), this._carrier.restart(e)
    }
    get type() {
      return this._carrier.type
    }
    set type(e) {
      this._carrier.type = e
    }
    get baseType() {
      return this._carrier.baseType
    }
    set baseType(e) {
      this._carrier.baseType = e
    }
    get partialCount() {
      return this._carrier.partialCount
    }
    set partialCount(e) {
      this._carrier.partialCount = e
    }
    get modulationType() {
      return this._modulator.type
    }
    set modulationType(e) {
      this._modulator.type = e
    }
    get phase() {
      return this._carrier.phase
    }
    set phase(e) {
      this._carrier.phase = e, this._modulator.phase = e
    }
    get partials() {
      return this._carrier.partials
    }
    set partials(e) {
      this._carrier.partials = e
    }
    asArray() {
      return G(this, arguments, void 0, function*(e = 1024) {
        return $l(this, e)
      })
    }
    dispose() {
      return super.dispose(), this.frequency.dispose(), this.detune.dispose(), this.harmonicity.dispose(), this._carrier.dispose(), this._modulator.dispose(), this._modulationNode.dispose(), this._modulationScale.dispose(), this
    }
  },
  au = class e extends Kl {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`frequency`, `type`, `modulationType`]);
      super(t), this.name = `FMOscillator`, this._modulationNode = new bl({
        context: this.context,
        gain: 0
      }), this._carrier = new tu({
        context: this.context,
        detune: t.detune,
        frequency: 0,
        onstop: () => this.onstop(this),
        phase: t.phase,
        type: t.type
      }), this.detune = this._carrier.detune, this.frequency = new Cl({
        context: this.context,
        units: `frequency`,
        value: t.frequency
      }), this._modulator = new tu({
        context: this.context,
        phase: t.phase,
        type: t.modulationType
      }), this.harmonicity = new ru({
        context: this.context,
        units: `positive`,
        value: t.harmonicity
      }), this.modulationIndex = new ru({
        context: this.context,
        units: `positive`,
        value: t.modulationIndex
      }), this.frequency.connect(this._carrier.frequency), this.frequency.chain(this.harmonicity, this._modulator.frequency), this.frequency.chain(this.modulationIndex, this._modulationNode), this._modulator.connect(this._modulationNode.gain), this._modulationNode.connect(this._carrier.frequency), this._carrier.connect(this.output), this.detune.connect(this._modulator.detune), J(this, [`modulationIndex`, `frequency`, `detune`, `harmonicity`])
    }
    static getDefaults() {
      return Object.assign(tu.getDefaults(), {
        harmonicity: 1,
        modulationIndex: 2,
        modulationType: `square`
      })
    }
    _start(e) {
      this._modulator.start(e), this._carrier.start(e)
    }
    _stop(e) {
      this._modulator.stop(e), this._carrier.stop(e)
    }
    _restart(e) {
      return this._modulator.restart(e), this._carrier.restart(e), this
    }
    get type() {
      return this._carrier.type
    }
    set type(e) {
      this._carrier.type = e
    }
    get baseType() {
      return this._carrier.baseType
    }
    set baseType(e) {
      this._carrier.baseType = e
    }
    get partialCount() {
      return this._carrier.partialCount
    }
    set partialCount(e) {
      this._carrier.partialCount = e
    }
    get modulationType() {
      return this._modulator.type
    }
    set modulationType(e) {
      this._modulator.type = e
    }
    get phase() {
      return this._carrier.phase
    }
    set phase(e) {
      this._carrier.phase = e, this._modulator.phase = e
    }
    get partials() {
      return this._carrier.partials
    }
    set partials(e) {
      this._carrier.partials = e
    }
    asArray() {
      return G(this, arguments, void 0, function*(e = 1024) {
        return $l(this, e)
      })
    }
    dispose() {
      return super.dispose(), this.frequency.dispose(), this.harmonicity.dispose(), this._carrier.dispose(), this._modulator.dispose(), this._modulationNode.dispose(), this.modulationIndex.dispose(), this
    }
  },
  ou = class e extends Kl {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`frequency`, `width`]);
      super(t), this.name = `PulseOscillator`, this._widthGate = new bl({
        context: this.context,
        gain: 0
      }), this._thresh = new Vl({
        context: this.context,
        mapping: e => e <= 0 ? -1 : 1
      }), this.width = new Cl({
        context: this.context,
        units: `audioRange`,
        value: t.width
      }), this._triangle = new tu({
        context: this.context,
        detune: t.detune,
        frequency: t.frequency,
        onstop: () => this.onstop(this),
        phase: t.phase,
        type: `triangle`
      }), this.frequency = this._triangle.frequency, this.detune = this._triangle.detune, this._triangle.chain(this._thresh, this.output), this.width.chain(this._widthGate, this._thresh), J(this, [`width`, `frequency`, `detune`])
    }
    static getDefaults() {
      return Object.assign(Kl.getDefaults(), {
        detune: 0,
        frequency: 440,
        phase: 0,
        type: `pulse`,
        width: .2
      })
    }
    _start(e) {
      e = this.toSeconds(e), this._triangle.start(e), this._widthGate.gain.setValueAtTime(1, e)
    }
    _stop(e) {
      e = this.toSeconds(e), this._triangle.stop(e), this._widthGate.gain.cancelScheduledValues(e), this._widthGate.gain.setValueAtTime(0, e)
    }
    _restart(e) {
      this._triangle.restart(e), this._widthGate.gain.cancelScheduledValues(e), this._widthGate.gain.setValueAtTime(1, e)
    }
    get phase() {
      return this._triangle.phase
    }
    set phase(e) {
      this._triangle.phase = e
    }
    get type() {
      return `pulse`
    }
    get baseType() {
      return `pulse`
    }
    get partials() {
      return []
    }
    get partialCount() {
      return 0
    }
    set carrierType(e) {
      this._triangle.type = e
    }
    asArray() {
      return G(this, arguments, void 0, function*(e = 1024) {
        return $l(this, e)
      })
    }
    dispose() {
      return super.dispose(), this._triangle.dispose(), this.width.dispose(), this._widthGate.dispose(), this._thresh.dispose(), this
    }
  },
  su = class e extends Kl {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`frequency`, `type`, `spread`]);
      super(t), this.name = `FatOscillator`, this._oscillators = [], this.frequency = new Cl({
        context: this.context,
        units: `frequency`,
        value: t.frequency
      }), this.detune = new Cl({
        context: this.context,
        units: `cents`,
        value: t.detune
      }), this._spread = t.spread, this._type = t.type, this._phase = t.phase, this._partials = t.partials, this._partialCount = t.partialCount, this.count = t.count, J(this, [`frequency`, `detune`])
    }
    static getDefaults() {
      return Object.assign(tu.getDefaults(), {
        count: 3,
        spread: 20,
        type: `sawtooth`
      })
    }
    _start(e) {
      e = this.toSeconds(e), this._forEach(t => t.start(e))
    }
    _stop(e) {
      e = this.toSeconds(e), this._forEach(t => t.stop(e))
    }
    _restart(e) {
      this._forEach(t => t.restart(e))
    }
    _forEach(e) {
      for (let t = 0; t < this._oscillators.length; t++) e(this._oscillators[t], t)
    }
    get type() {
      return this._type
    }
    set type(e) {
      this._type = e, this._forEach(t => t.type = e)
    }
    get spread() {
      return this._spread
    }
    set spread(e) {
      if (this._spread = e, this._oscillators.length > 1) {
        let t = -e / 2,
          n = e / (this._oscillators.length - 1);
        this._forEach((e, r) => e.detune.value = t + n * r)
      }
    }
    get count() {
      return this._oscillators.length
    }
    set count(e) {
      if (nc(e, 1), this._oscillators.length !== e) {
        this._forEach(e => e.dispose()), this._oscillators = [];
        for (let t = 0; t < e; t++) {
          let n = new tu({
            context: this.context,
            volume: -6 - e * 1.1,
            type: this._type,
            phase: this._phase + t / e * 360,
            partialCount: this._partialCount,
            onstop: t === 0 ? () => this.onstop(this) : Y
          });
          this.type === `custom` && (n.partials = this._partials), this.frequency.connect(n.frequency), this.detune.connect(n.detune), n.detune.overridden = !1, n.connect(this.output), this._oscillators[t] = n
        }
        this.spread = this._spread, this.state === `started` && this._forEach(e => e.start())
      }
    }
    get phase() {
      return this._phase
    }
    set phase(e) {
      this._phase = e, this._forEach((e, t) => e.phase = this._phase + t / this.count * 360)
    }
    get baseType() {
      return this._oscillators[0].baseType
    }
    set baseType(e) {
      this._forEach(t => t.baseType = e), this._type = this._oscillators[0].type
    }
    get partials() {
      return this._oscillators[0].partials
    }
    set partials(e) {
      this._partials = e, this._partialCount = this._partials.length, e.length && (this._type = `custom`, this._forEach(t => t.partials = e))
    }
    get partialCount() {
      return this._oscillators[0].partialCount
    }
    set partialCount(e) {
      this._partialCount = e, this._forEach(t => t.partialCount = e), this._type = this._oscillators[0].type
    }
    asArray() {
      return G(this, arguments, void 0, function*(e = 1024) {
        return $l(this, e)
      })
    }
    dispose() {
      return super.dispose(), this.frequency.dispose(), this.detune.dispose(), this._forEach(e => e.dispose()), this
    }
  },
  cu = class e extends Kl {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`frequency`, `modulationFrequency`]);
      super(t), this.name = `PWMOscillator`, this.sourceType = `pwm`, this._scale = new ru({
        context: this.context,
        value: 2
      }), this._pulse = new ou({
        context: this.context,
        frequency: t.modulationFrequency
      }), this._pulse.carrierType = `sine`, this.modulationFrequency = this._pulse.frequency, this._modulator = new tu({
        context: this.context,
        detune: t.detune,
        frequency: t.frequency,
        onstop: () => this.onstop(this),
        phase: t.phase
      }), this.frequency = this._modulator.frequency, this.detune = this._modulator.detune, this._modulator.chain(this._scale, this._pulse.width), this._pulse.connect(this.output), J(this, [`modulationFrequency`, `frequency`, `detune`])
    }
    static getDefaults() {
      return Object.assign(Kl.getDefaults(), {
        detune: 0,
        frequency: 440,
        modulationFrequency: .4,
        phase: 0,
        type: `pwm`
      })
    }
    _start(e) {
      e = this.toSeconds(e), this._modulator.start(e), this._pulse.start(e)
    }
    _stop(e) {
      e = this.toSeconds(e), this._modulator.stop(e), this._pulse.stop(e)
    }
    _restart(e) {
      this._modulator.restart(e), this._pulse.restart(e)
    }
    get type() {
      return `pwm`
    }
    get baseType() {
      return `pwm`
    }
    get partials() {
      return []
    }
    get partialCount() {
      return 0
    }
    get phase() {
      return this._modulator.phase
    }
    set phase(e) {
      this._modulator.phase = e
    }
    asArray() {
      return G(this, arguments, void 0, function*(e = 1024) {
        return $l(this, e)
      })
    }
    dispose() {
      return super.dispose(), this._pulse.dispose(), this._scale.dispose(), this._modulator.dispose(), this
    }
  },
  lu = {
    am: iu,
    fat: su,
    fm: au,
    oscillator: tu,
    pulse: ou,
    pwm: cu
  },
  uu = class e extends Kl {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`frequency`, `type`]);
      super(t), this.name = `OmniOscillator`, this.frequency = new Cl({
        context: this.context,
        units: `frequency`,
        value: t.frequency
      }), this.detune = new Cl({
        context: this.context,
        units: `cents`,
        value: t.detune
      }), J(this, [`frequency`, `detune`]), this.set(t)
    }
    static getDefaults() {
      return Object.assign(tu.getDefaults(), au.getDefaults(), iu.getDefaults(), su.getDefaults(), ou.getDefaults(), cu.getDefaults())
    }
    _start(e) {
      this._oscillator.start(e)
    }
    _stop(e) {
      this._oscillator.stop(e)
    }
    _restart(e) {
      return this._oscillator.restart(e), this
    }
    get type() {
      let e = ``;
      return [`am`, `fm`, `fat`].some(e => this._sourceType === e) && (e = this._sourceType), e + this._oscillator.type
    }
    set type(e) {
      e.substr(0, 2) === `fm` ? (this._createNewOscillator(`fm`), this._oscillator = this._oscillator, this._oscillator.type = e.substr(2)) : e.substr(0, 2) === `am` ? (this._createNewOscillator(`am`), this._oscillator = this._oscillator, this._oscillator.type = e.substr(2)) : e.substr(0, 3) === `fat` ? (this._createNewOscillator(`fat`), this._oscillator = this._oscillator, this._oscillator.type = e.substr(3)) : e === `pwm` ? (this._createNewOscillator(`pwm`), this._oscillator = this._oscillator) : e === `pulse` ? this._createNewOscillator(`pulse`) : (this._createNewOscillator(`oscillator`), this._oscillator = this._oscillator, this._oscillator.type = e)
    }
    get partials() {
      return this._oscillator.partials
    }
    set partials(e) {
      !this._getOscType(this._oscillator, `pulse`) && !this._getOscType(this._oscillator, `pwm`) && (this._oscillator.partials = e)
    }
    get partialCount() {
      return this._oscillator.partialCount
    }
    set partialCount(e) {
      !this._getOscType(this._oscillator, `pulse`) && !this._getOscType(this._oscillator, `pwm`) && (this._oscillator.partialCount = e)
    }
    set(e) {
      return Reflect.has(e, `type`) && e.type && (this.type = e.type), super.set(e), this
    }
    _createNewOscillator(e) {
      if (e !== this._sourceType) {
        this._sourceType = e;
        let t = lu[e],
          n = this.now();
        if (this._oscillator) {
          let e = this._oscillator;
          e.stop(n), this.context.setTimeout(() => e.dispose(), this.blockTime)
        }
        this._oscillator = new t({
          context: this.context
        }), this.frequency.connect(this._oscillator.frequency), this.detune.connect(this._oscillator.detune), this._oscillator.connect(this.output), this._oscillator.onstop = () => this.onstop(this), this.state === `started` && this._oscillator.start(n)
      }
    }
    get phase() {
      return this._oscillator.phase
    }
    set phase(e) {
      this._oscillator.phase = e
    }
    get sourceType() {
      return this._sourceType
    }
    set sourceType(e) {
      let t = `sine`;
      this._oscillator.type !== `pwm` && this._oscillator.type !== `pulse` && (t = this._oscillator.type), e === `fm` ? this.type = `fm` + t : e === `am` ? this.type = `am` + t : e === `fat` ? this.type = `fat` + t : e === `oscillator` ? this.type = t : e === `pulse` ? this.type = `pulse` : e === `pwm` && (this.type = `pwm`)
    }
    _getOscType(e, t) {
      return e instanceof lu[t]
    }
    get baseType() {
      return this._oscillator.baseType
    }
    set baseType(e) {
      !this._getOscType(this._oscillator, `pulse`) && !this._getOscType(this._oscillator, `pwm`) && e !== `pulse` && e !== `pwm` && (this._oscillator.baseType = e)
    }
    get width() {
      if (this._getOscType(this._oscillator, `pulse`)) return this._oscillator.width
    }
    get count() {
      if (this._getOscType(this._oscillator, `fat`)) return this._oscillator.count
    }
    set count(e) {
      this._getOscType(this._oscillator, `fat`) && Xs(e) && (this._oscillator.count = e)
    }
    get spread() {
      if (this._getOscType(this._oscillator, `fat`)) return this._oscillator.spread
    }
    set spread(e) {
      this._getOscType(this._oscillator, `fat`) && Xs(e) && (this._oscillator.spread = e)
    }
    get modulationType() {
      if (this._getOscType(this._oscillator, `fm`) || this._getOscType(this._oscillator, `am`)) return this._oscillator.modulationType
    }
    set modulationType(e) {
      (this._getOscType(this._oscillator, `fm`) || this._getOscType(this._oscillator, `am`)) && ec(e) && (this._oscillator.modulationType = e)
    }
    get modulationIndex() {
      if (this._getOscType(this._oscillator, `fm`)) return this._oscillator.modulationIndex
    }
    get harmonicity() {
      if (this._getOscType(this._oscillator, `fm`) || this._getOscType(this._oscillator, `am`)) return this._oscillator.harmonicity
    }
    get modulationFrequency() {
      if (this._getOscType(this._oscillator, `pwm`)) return this._oscillator.modulationFrequency
    }
    asArray() {
      return G(this, arguments, void 0, function*(e = 1024) {
        return $l(this, e)
      })
    }
    dispose() {
      return super.dispose(), this.detune.dispose(), this.frequency.dispose(), this._oscillator.dispose(), this
    }
  };

function du(e, t = 1 / 0) {
  let n = new WeakMap;
  return function(r, i) {
    Reflect.defineProperty(r, i, {
      configurable: !0,
      enumerable: !0,
      get: function() {
        return n.get(this)
      },
      set: function(r) {
        nc(r, e, t), n.set(this, r)
      }
    })
  }
}

function fu(e, t = 1 / 0) {
  let n = new WeakMap;
  return function(r, i) {
    Reflect.defineProperty(r, i, {
      configurable: !0,
      enumerable: !0,
      get: function() {
        return n.get(this)
      },
      set: function(r) {
        nc(this.toSeconds(r), e, t), n.set(this, r)
      }
    })
  }
}
var pu = class e extends Kl {
  constructor() {
    let t = q(e.getDefaults(), arguments, [`url`, `onload`]);
    super(t), this.name = `Player`, this._activeSources = new Set, this._buffer = new X({
      onload: this._onload.bind(this, t.onload),
      onerror: t.onerror,
      reverse: t.reverse,
      url: t.url
    }), this.autostart = t.autostart, this._loop = t.loop, this._loopStart = t.loopStart, this._loopEnd = t.loopEnd, this._playbackRate = t.playbackRate, this.fadeIn = t.fadeIn, this.fadeOut = t.fadeOut
  }
  static getDefaults() {
    return Object.assign(Kl.getDefaults(), {
      autostart: !1,
      fadeIn: 0,
      fadeOut: 0,
      loop: !1,
      loopEnd: 0,
      loopStart: 0,
      onload: Y,
      onerror: Y,
      playbackRate: 1,
      reverse: !1
    })
  }
  load(e) {
    return G(this, void 0, void 0, function*() {
      return yield this._buffer.load(e), this._onload(), this
    })
  }
  _onload(e = Y) {
    e(), this.autostart && this.start()
  }
  _onSourceEnd(e) {
    this.onstop(this), this._activeSources.delete(e), this._activeSources.size === 0 && !this._synced && this._state.getValueAtTime(this.now()) === `started` && (this._state.cancel(this.now()), this._state.setStateAtTime(`stopped`, this.now()))
  }
  start(e, t, n) {
    return super.start(e, t, n), this
  }
  _start(e, t, n) {
    t = this._loop ? Ec(t, this._loopStart) : Ec(t, 0);
    let r = this.toSeconds(t),
      i = n;
    n = Ec(n, Math.max(this._buffer.duration - r, 0));
    let a = this.toSeconds(n);
    a /= this._playbackRate, e = this.toSeconds(e);
    let o = new ql({
      url: this._buffer,
      context: this.context,
      fadeIn: this.fadeIn,
      fadeOut: this.fadeOut,
      loop: this._loop,
      loopEnd: this._loopEnd,
      loopStart: this._loopStart,
      onended: this._onSourceEnd.bind(this),
      playbackRate: this._playbackRate
    }).connect(this.output);
    !this._loop && !this._synced && (this._state.cancel(e + a), this._state.setStateAtTime(`stopped`, e + a, {
      implicitEnd: !0
    })), this._activeSources.add(o), this._loop && Js(i) ? o.start(e, r) : o.start(e, r, a - this.toSeconds(this.fadeOut))
  }
  _stop(e) {
    let t = this.toSeconds(e);
    this._activeSources.forEach(e => e.stop(t))
  }
  restart(e, t, n) {
    return super.restart(e, t, n), this
  }
  _restart(e, t, n) {
    var r;
    (r = [...this._activeSources].pop()) == null || r.stop(e), this._start(e, t, n)
  }
  seek(e, t) {
    let n = this.toSeconds(t);
    if (this._state.getValueAtTime(n) === `started`) {
      let t = this.toSeconds(e);
      this._stop(n), this._start(n, t)
    }
    return this
  }
  setLoopPoints(e, t) {
    return this.loopStart = e, this.loopEnd = t, this
  }
  get loopStart() {
    return this._loopStart
  }
  set loopStart(e) {
    this._loopStart = e, this.buffer.loaded && nc(this.toSeconds(e), 0, this.buffer.duration), this._activeSources.forEach(t => {
      t.loopStart = e
    })
  }
  get loopEnd() {
    return this._loopEnd
  }
  set loopEnd(e) {
    this._loopEnd = e, this.buffer.loaded && nc(this.toSeconds(e), 0, this.buffer.duration), this._activeSources.forEach(t => {
      t.loopEnd = e
    })
  }
  get buffer() {
    return this._buffer
  }
  set buffer(e) {
    this._buffer.set(e)
  }
  get loop() {
    return this._loop
  }
  set loop(e) {
    if (this._loop !== e && (this._loop = e, this._activeSources.forEach(t => {
        t.loop = e
      }), e)) {
      let e = this._state.getNextState(`stopped`, this.now());
      e && this._state.cancel(e.time)
    }
  }
  get playbackRate() {
    return this._playbackRate
  }
  set playbackRate(e) {
    this._playbackRate = e;
    let t = this.now(),
      n = this._state.getNextState(`stopped`, t);
    n && n.implicitEnd && (this._state.cancel(n.time), this._activeSources.forEach(e => e.cancelStop())), this._activeSources.forEach(n => {
      n.playbackRate.setValueAtTime(e, t)
    })
  }
  get reverse() {
    return this._buffer.reverse
  }
  set reverse(e) {
    this._buffer.reverse = e
  }
  get loaded() {
    return this._buffer.loaded
  }
  dispose() {
    return super.dispose(), this._activeSources.forEach(e => e.dispose()), this._activeSources.clear(), this._buffer.dispose(), this
  }
};
gc([fu(0)], pu.prototype, `fadeIn`, void 0), gc([fu(0)], pu.prototype, `fadeOut`, void 0);
var mu = class extends Bl {
    constructor() {
      super(...arguments), this.name = `GainToAudio`, this._norm = new Vl({
        context: this.context,
        mapping: e => Math.abs(e) * 2 - 1
      }), this.input = this._norm, this.output = this._norm
    }
    dispose() {
      return super.dispose(), this._norm.dispose(), this
    }
  },
  hu = class e extends Q {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`attack`, `decay`, `sustain`, `release`]);
      super(t), this.name = `Envelope`, this._sig = new Cl({
        context: this.context,
        value: 0
      }), this.output = this._sig, this.input = void 0, this.attack = t.attack, this.decay = t.decay, this.sustain = t.sustain, this.release = t.release, this.attackCurve = t.attackCurve, this.releaseCurve = t.releaseCurve, this.decayCurve = t.decayCurve
    }
    static getDefaults() {
      return Object.assign(Q.getDefaults(), {
        attack: .01,
        attackCurve: `linear`,
        decay: .1,
        decayCurve: `exponential`,
        release: 1,
        releaseCurve: `exponential`,
        sustain: .5
      })
    }
    get value() {
      return this.getValueAtTime(this.now())
    }
    _getCurve(e, t) {
      if (ec(e)) return e;
      {
        let n;
        for (n in gu)
          if (gu[n][t] === e) return n;
        return e
      }
    }
    _setCurve(e, t, n) {
      if (ec(n) && Reflect.has(gu, n)) {
        let r = gu[n];
        Zs(r) ? e !== `_decayCurve` && (this[e] = r[t]) : this[e] = r
      } else if ($s(n) && e !== `_decayCurve`) this[e] = n;
      else throw Error(`Envelope: invalid curve: ` + n)
    }
    get attackCurve() {
      return this._getCurve(this._attackCurve, `In`)
    }
    set attackCurve(e) {
      this._setCurve(`_attackCurve`, `In`, e)
    }
    get releaseCurve() {
      return this._getCurve(this._releaseCurve, `Out`)
    }
    set releaseCurve(e) {
      this._setCurve(`_releaseCurve`, `Out`, e)
    }
    get decayCurve() {
      return this._getCurve(this._decayCurve, `Out`)
    }
    set decayCurve(e) {
      this._setCurve(`_decayCurve`, `Out`, e)
    }
    triggerAttack(e, t = 1) {
      this.log(`triggerAttack`, e, t), e = this.toSeconds(e);
      let n = this.toSeconds(this.attack),
        r = this.toSeconds(this.decay),
        i = this.getValueAtTime(e);
      if (i > 0) {
        let e = 1 / n;
        n = (1 - i) / e
      }
      if (n < this.sampleTime) this._sig.cancelScheduledValues(e), this._sig.setValueAtTime(t, e);
      else if (this._attackCurve === `linear`) this._sig.linearRampTo(t, n, e);
      else if (this._attackCurve === `exponential`) this._sig.targetRampTo(t, n, e);
      else {
        this._sig.cancelAndHoldAtTime(e);
        let r = this._attackCurve;
        for (let e = 1; e < r.length; e++)
          if (r[e - 1] <= i && i <= r[e]) {
            r = this._attackCurve.slice(e), r[0] = i;
            break
          } this._sig.setValueCurveAtTime(r, e, n, t)
      }
      if (r && this.sustain < 1) {
        let i = t * this.sustain,
          a = e + n;
        this.log(`decay`, a), this._decayCurve === `linear` ? this._sig.linearRampToValueAtTime(i, r + a) : this._sig.exponentialApproachValueAtTime(i, a, r)
      }
      return this
    }
    triggerRelease(e) {
      this.log(`triggerRelease`, e), e = this.toSeconds(e);
      let t = this.getValueAtTime(e);
      if (t > 0) {
        let n = this.toSeconds(this.release);
        n < this.sampleTime ? this._sig.setValueAtTime(0, e) : this._releaseCurve === `linear` ? this._sig.linearRampTo(0, n, e) : this._releaseCurve === `exponential` ? this._sig.targetRampTo(0, n, e) : (W($s(this._releaseCurve), `releaseCurve must be either 'linear', 'exponential' or an array`), this._sig.cancelAndHoldAtTime(e), this._sig.setValueCurveAtTime(this._releaseCurve, e, n, t))
      }
      return this
    }
    getValueAtTime(e) {
      return this._sig.getValueAtTime(e)
    }
    triggerAttackRelease(e, t, n = 1) {
      return t = this.toSeconds(t), this.triggerAttack(t, n), this.triggerRelease(t + this.toSeconds(e)), this
    }
    cancel(e) {
      return this._sig.cancelScheduledValues(this.toSeconds(e)), this
    }
    connect(e, t = 0, n = 0) {
      return wl(this, e, t, n), this
    }
    asArray() {
      return G(this, arguments, void 0, function*(e = 1024) {
        let t = e / this.context.sampleRate,
          n = new qc(1, t, this.context.sampleRate),
          r = this.toSeconds(this.attack) + this.toSeconds(this.decay),
          i = r + this.toSeconds(this.release),
          a = i * .1,
          o = i + a,
          s = new this.constructor(Object.assign(this.get(), {
            attack: t * this.toSeconds(this.attack) / o,
            decay: t * this.toSeconds(this.decay) / o,
            release: t * this.toSeconds(this.release) / o,
            context: n
          }));
        return s._sig.toDestination(), s.triggerAttackRelease(t * (r + a) / o, 0), (yield n.render()).getChannelData(0)
      })
    }
    dispose() {
      return super.dispose(), this._sig.dispose(), this
    }
  };
gc([fu(0)], hu.prototype, `attack`, void 0), gc([fu(0)], hu.prototype, `decay`, void 0), gc([du(0, 1)], hu.prototype, `sustain`, void 0), gc([fu(0)], hu.prototype, `release`, void 0);
var gu = (() => {
    let e, t, n = [];
    for (e = 0; e < 128; e++) n[e] = Math.sin(e / 127 * (Math.PI / 2));
    let r = [];
    for (e = 0; e < 127; e++) t = e / 127, r[e] = (Math.sin(t * (Math.PI * 2) * 6.4 - Math.PI / 2) + 1) / 10 + t * .83;
    r[127] = 1;
    let i = [];
    for (e = 0; e < 128; e++) i[e] = Math.ceil(e / 127 * 5) / 5;
    let a = [];
    for (e = 0; e < 128; e++) t = e / 127, a[e] = .5 * (1 - Math.cos(Math.PI * t));
    let o = [];
    for (e = 0; e < 128; e++) {
      t = e / 127;
      let n = t ** 3 * 4 + .2,
        r = Math.cos(n * Math.PI * 2 * t);
      o[e] = Math.abs(r * (1 - t))
    }

    function s(e) {
      let t = Array(e.length);
      for (let n = 0; n < e.length; n++) t[n] = 1 - e[n];
      return t
    }

    function c(e) {
      return e.slice(0).reverse()
    }
    return {
      bounce: {
        In: s(o),
        Out: o
      },
      cosine: {
        In: n,
        Out: c(n)
      },
      exponential: `exponential`,
      linear: `linear`,
      ripple: {
        In: r,
        Out: s(r)
      },
      sine: {
        In: a,
        Out: s(a)
      },
      step: {
        In: i,
        Out: s(i)
      }
    }
  })(),
  _u = class e extends Q {
    constructor() {
      let t = q(e.getDefaults(), arguments);
      super(t), this._scheduledEvents = [], this._synced = !1, this._original_triggerAttack = this.triggerAttack, this._original_triggerRelease = this.triggerRelease, this._syncedRelease = e => this._original_triggerRelease(e), this._volume = this.output = new Al({
        context: this.context,
        volume: t.volume
      }), this.volume = this._volume.volume, J(this, `volume`)
    }
    static getDefaults() {
      return Object.assign(Q.getDefaults(), {
        volume: 0
      })
    }
    sync() {
      return this._syncState() && (this._syncMethod(`triggerAttack`, 1), this._syncMethod(`triggerRelease`, 0), this.context.transport.on(`stop`, this._syncedRelease), this.context.transport.on(`pause`, this._syncedRelease), this.context.transport.on(`loopEnd`, this._syncedRelease)), this
    }
    _syncState() {
      let e = !1;
      return this._synced || (this._synced = !0, e = !0), e
    }
    _syncMethod(e, t) {
      let n = this[`_original_` + e] = this[e];
      this[e] = (...e) => {
        let r = e[t],
          i = this.context.transport.schedule(r => {
            e[t] = r, n.apply(this, e)
          }, r);
        this._scheduledEvents.push(i)
      }
    }
    unsync() {
      return this._scheduledEvents.forEach(e => this.context.transport.clear(e)), this._scheduledEvents = [], this._synced && (this._synced = !1, this.triggerAttack = this._original_triggerAttack, this.triggerRelease = this._original_triggerRelease, this.context.transport.off(`stop`, this._syncedRelease), this.context.transport.off(`pause`, this._syncedRelease), this.context.transport.off(`loopEnd`, this._syncedRelease)), this
    }
    triggerAttackRelease(e, t, n, r) {
      let i = this.toSeconds(n),
        a = this.toSeconds(t);
      return this.triggerAttack(e, i, r), this.triggerRelease(i + a), this
    }
    dispose() {
      return super.dispose(), this._volume.dispose(), this.unsync(), this._scheduledEvents = [], this
    }
  },
  vu = class e extends _u {
    constructor() {
      let t = q(e.getDefaults(), arguments);
      super(t), this.portamento = t.portamento, this.onsilence = t.onsilence
    }
    static getDefaults() {
      return Object.assign(_u.getDefaults(), {
        detune: 0,
        onsilence: Y,
        portamento: 0
      })
    }
    triggerAttack(e, t, n = 1) {
      this.log(`triggerAttack`, e, t, n);
      let r = this.toSeconds(t);
      return this._triggerEnvelopeAttack(r, n), this.setNote(e, r), this
    }
    triggerRelease(e) {
      this.log(`triggerRelease`, e);
      let t = this.toSeconds(e);
      return this._triggerEnvelopeRelease(t), this
    }
    setNote(e, t) {
      let n = this.toSeconds(t),
        r = e instanceof ul ? e.toFrequency() : e;
      if (this.portamento > 0 && this.getLevelAtTime(n) > .05) {
        let e = this.toSeconds(this.portamento);
        this.frequency.exponentialRampTo(r, e, n)
      } else this.frequency.setValueAtTime(r, n);
      return this
    }
  };
gc([fu(0)], vu.prototype, `portamento`, void 0);
var yu = class e extends hu {
    constructor() {
      super(q(e.getDefaults(), arguments, [`attack`, `decay`, `sustain`, `release`])), this.name = `AmplitudeEnvelope`, this._gainNode = new bl({
        context: this.context,
        gain: 0
      }), this.output = this._gainNode, this.input = this._gainNode, this._sig.connect(this._gainNode.gain), this.output = this._gainNode, this.input = this._gainNode
    }
    dispose() {
      return super.dispose(), this._gainNode.dispose(), this
    }
  },
  bu = class e extends vu {
    constructor() {
      let t = q(e.getDefaults(), arguments);
      super(t), this.name = `Synth`, this.oscillator = new uu(Object.assign({
        context: this.context,
        detune: t.detune,
        onstop: () => this.onsilence(this)
      }, t.oscillator)), this.frequency = this.oscillator.frequency, this.detune = this.oscillator.detune, this.envelope = new yu(Object.assign({
        context: this.context
      }, t.envelope)), this.oscillator.chain(this.envelope, this.output), J(this, [`oscillator`, `frequency`, `detune`, `envelope`])
    }
    static getDefaults() {
      return Object.assign(vu.getDefaults(), {
        envelope: Object.assign(Dc(hu.getDefaults(), Object.keys(Q.getDefaults())), {
          attack: .005,
          decay: .1,
          release: 1,
          sustain: .3
        }),
        oscillator: Object.assign(Dc(uu.getDefaults(), [...Object.keys(Kl.getDefaults()), `frequency`, `detune`]), {
          type: `triangle`
        })
      })
    }
    _triggerEnvelopeAttack(e, t) {
      if (this.envelope.triggerAttack(e, t), this.oscillator.start(e), this.envelope.sustain === 0) {
        let t = this.toSeconds(this.envelope.attack),
          n = this.toSeconds(this.envelope.decay);
        this.oscillator.stop(e + t + n)
      }
    }
    _triggerEnvelopeRelease(e) {
      this.envelope.triggerRelease(e), this.oscillator.stop(e + this.toSeconds(this.envelope.release))
    }
    getLevelAtTime(e) {
      return e = this.toSeconds(e), this.envelope.getValueAtTime(e)
    }
    dispose() {
      return super.dispose(), this.oscillator.dispose(), this.envelope.dispose(), this
    }
  },
  xu = class e extends bu {
    constructor() {
      let t = q(e.getDefaults(), arguments);
      super(t), this.name = `MembraneSynth`, this.portamento = 0, this.pitchDecay = t.pitchDecay, this.octaves = t.octaves, J(this, [`oscillator`, `envelope`])
    }
    static getDefaults() {
      return Cc(vu.getDefaults(), bu.getDefaults(), {
        envelope: {
          attack: .001,
          attackCurve: `exponential`,
          decay: .4,
          release: 1.4,
          sustain: .01
        },
        octaves: 10,
        oscillator: {
          type: `sine`
        },
        pitchDecay: .05
      })
    }
    setNote(e, t) {
      let n = this.toSeconds(t),
        r = this.toFrequency(e instanceof ul ? e.toFrequency() : e),
        i = r * this.octaves;
      return this.oscillator.frequency.setValueAtTime(i, n), this.oscillator.frequency.exponentialRampToValueAtTime(r, n + this.toSeconds(this.pitchDecay)), this
    }
    dispose() {
      return super.dispose(), this
    }
  };
gc([du(0)], xu.prototype, `octaves`, void 0), gc([fu(0)], xu.prototype, `pitchDecay`, void 0);
var Su = new Set;

function Cu(e) {
  Su.add(e)
}

function wu(e, t) {
  let n = `registerProcessor("${e}", ${t})`;
  Su.add(n)
}
Cu(`
	/**
	 * The base AudioWorkletProcessor for use in Tone.js. Works with the {@link ToneAudioWorklet}. 
	 */
	class ToneAudioWorkletProcessor extends AudioWorkletProcessor {

		constructor(options) {
			
			super(options);
			/**
			 * If the processor was disposed or not. Keep alive until it's disposed.
			 */
			this.disposed = false;
		   	/** 
			 * The number of samples in the processing block
			 */
			this.blockSize = 128;
			/**
			 * the sample rate
			 */
			this.sampleRate = sampleRate;

			this.port.onmessage = (event) => {
				// when it receives a dispose 
				if (event.data === "dispose") {
					this.disposed = true;
				}
			};
		}
	}
`), Cu(`
	/**
	 * Abstract class for a single input/output processor. 
	 * has a 'generate' function which processes one sample at a time
	 */
	class SingleIOProcessor extends ToneAudioWorkletProcessor {

		constructor(options) {
			super(Object.assign(options, {
				numberOfInputs: 1,
				numberOfOutputs: 1
			}));
			/**
			 * Holds the name of the parameter and a single value of that
			 * parameter at the current sample
			 * @type { [name: string]: number }
			 */
			this.params = {}
		}

		/**
		 * Generate an output sample from the input sample and parameters
		 * @abstract
		 * @param input number
		 * @param channel number
		 * @param parameters { [name: string]: number }
		 * @returns number
		 */
		generate(){}

		/**
		 * Update the private params object with the 
		 * values of the parameters at the given index
		 * @param parameters { [name: string]: Float32Array },
		 * @param index number
		 */
		updateParams(parameters, index) {
			for (const paramName in parameters) {
				const param = parameters[paramName];
				if (param.length > 1) {
					this.params[paramName] = parameters[paramName][index];
				} else {
					this.params[paramName] = parameters[paramName][0];
				}
			}
		}

		/**
		 * Process a single frame of the audio
		 * @param inputs Float32Array[][]
		 * @param outputs Float32Array[][]
		 */
		process(inputs, outputs, parameters) {
			const input = inputs[0];
			const output = outputs[0];
			// get the parameter values
			const channelCount = Math.max(input && input.length || 0, output.length);
			for (let sample = 0; sample < this.blockSize; sample++) {
				this.updateParams(parameters, sample);
				for (let channel = 0; channel < channelCount; channel++) {
					const inputSample = input && input.length ? input[channel][sample] : 0;
					output[channel][sample] = this.generate(inputSample, channel, this.params);
				}
			}
			return !this.disposed;
		}
	};
`), Cu(`
	/**
	 * A multichannel buffer for use within an AudioWorkletProcessor as a delay line
	 */
	class DelayLine {
		
		constructor(size, channels) {
			this.buffer = [];
			this.writeHead = []
			this.size = size;

			// create the empty channels
			for (let i = 0; i < channels; i++) {
				this.buffer[i] = new Float32Array(this.size);
				this.writeHead[i] = 0;
			}
		}

		/**
		 * Push a value onto the end
		 * @param channel number
		 * @param value number
		 */
		push(channel, value) {
			this.writeHead[channel] += 1;
			if (this.writeHead[channel] > this.size) {
				this.writeHead[channel] = 0;
			}
			this.buffer[channel][this.writeHead[channel]] = value;
		}

		/**
		 * Get the recorded value of the channel given the delay
		 * @param channel number
		 * @param delay number delay samples
		 */
		get(channel, delay) {
			let readHead = this.writeHead[channel] - Math.floor(delay);
			if (readHead < 0) {
				readHead += this.size;
			}
			return this.buffer[channel][readHead];
		}
	}
`), wu(`feedback-comb-filter`, `
	class FeedbackCombFilterWorklet extends SingleIOProcessor {

		constructor(options) {
			super(options);
			this.delayLine = new DelayLine(this.sampleRate, options.channelCount || 2);
		}

		static get parameterDescriptors() {
			return [{
				name: "delayTime",
				defaultValue: 0.1,
				minValue: 0,
				maxValue: 1,
				automationRate: "k-rate"
			}, {
				name: "feedback",
				defaultValue: 0.5,
				minValue: 0,
				maxValue: 0.9999,
				automationRate: "k-rate"
			}];
		}

		generate(input, channel, parameters) {
			const delayedSample = this.delayLine.get(channel, parameters.delayTime * this.sampleRate);
			this.delayLine.push(channel, input + delayedSample * parameters.feedback);
			return delayedSample;
		}
	}
`);
var Tu = class e extends _u {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`voice`, `options`]);
      super(t), this.name = `PolySynth`, this._availableVoices = [], this._activeVoices = [], this._voices = [], this._gcTimeout = -1, this._averageActiveVoices = 0, this._syncedRelease = e => this.releaseAll(e), W(!Xs(t.voice), `DEPRECATED: The polyphony count is no longer the first argument.`);
      let n = t.voice.getDefaults();
      this.options = Object.assign(n, t.options), this.voice = t.voice, this.maxPolyphony = t.maxPolyphony, this._dummyVoice = this._getNextAvailableVoice();
      let r = this._voices.indexOf(this._dummyVoice);
      this._voices.splice(r, 1), this._gcTimeout = this.context.setInterval(this._collectGarbage.bind(this), 1)
    }
    static getDefaults() {
      return Object.assign(_u.getDefaults(), {
        maxPolyphony: 32,
        options: {},
        voice: bu
      })
    }
    get activeVoices() {
      return this._activeVoices.length
    }
    _makeVoiceAvailable(e) {
      this._availableVoices.push(e);
      let t = this._activeVoices.findIndex(t => t.voice === e);
      this._activeVoices.splice(t, 1)
    }
    _getNextAvailableVoice() {
      if (this._availableVoices.length) return this._availableVoices.shift();
      if (this._voices.length < this.maxPolyphony) {
        let e = new this.voice(Object.assign(this.options, {
          context: this.context,
          onsilence: this._makeVoiceAvailable.bind(this)
        }));
        return W(e instanceof vu, `Voice must extend Monophonic class`), e.connect(this.output), this._voices.push(e), e
      } else uc(`Max polyphony exceeded. Note dropped.`)
    }
    _collectGarbage() {
      if (this._averageActiveVoices = Math.max(this._averageActiveVoices * .95, this.activeVoices), this._availableVoices.length && this._voices.length > Math.ceil(this._averageActiveVoices + 1)) {
        let e = this._availableVoices.shift(),
          t = this._voices.indexOf(e);
        this._voices.splice(t, 1), this.context.isOffline || e.dispose()
      }
    }
    _triggerAttack(e, t, n) {
      e.forEach(e => {
        let r = new Pl(this.context, e).toMidi(),
          i = this._getNextAvailableVoice();
        i && (i.triggerAttack(e, t, n), this._activeVoices.push({
          midi: r,
          voice: i,
          released: !1
        }), this.log(`triggerAttack`, e, t))
      })
    }
    _triggerRelease(e, t) {
      e.forEach(e => {
        let n = new Pl(this.context, e).toMidi(),
          r = this._activeVoices.find(({
            midi: e,
            released: t
          }) => e === n && !t);
        r && (r.voice.triggerRelease(t), r.released = !0, this.log(`triggerRelease`, e, t))
      })
    }
    _scheduleEvent(e, t, n, r) {
      W(!this.disposed, `Synth was already disposed`), n <= this.now() ? e === `attack` ? this._triggerAttack(t, n, r) : this._triggerRelease(t, n) : this.context.setTimeout(() => {
        this.disposed || this._scheduleEvent(e, t, n, r)
      }, n - this.now())
    }
    triggerAttack(e, t, n) {
      Array.isArray(e) || (e = [e]);
      let r = this.toSeconds(t);
      return this._scheduleEvent(`attack`, e, r, n), this
    }
    triggerRelease(e, t) {
      Array.isArray(e) || (e = [e]);
      let n = this.toSeconds(t);
      return this._scheduleEvent(`release`, e, n), this
    }
    triggerAttackRelease(e, t, n, r) {
      let i = this.toSeconds(n);
      if (this.triggerAttack(e, i, r), $s(t)) {
        W($s(e), `If the duration is an array, the notes must also be an array`), e = e;
        for (let n = 0; n < e.length; n++) {
          let r = t[Math.min(n, t.length - 1)],
            a = this.toSeconds(r);
          W(a > 0, `The duration must be greater than 0`), this.triggerRelease(e[n], i + a)
        }
      } else {
        let n = this.toSeconds(t);
        W(n > 0, `The duration must be greater than 0`), this.triggerRelease(e, i + n)
      }
      return this
    }
    sync() {
      return this._syncState() && (this._syncMethod(`triggerAttack`, 1), this._syncMethod(`triggerRelease`, 1), this.context.transport.on(`stop`, this._syncedRelease), this.context.transport.on(`pause`, this._syncedRelease), this.context.transport.on(`loopEnd`, this._syncedRelease)), this
    }
    set(e) {
      let t = Dc(e, [`onsilence`, `context`]);
      return this.options = Cc(this.options, t), this._voices.forEach(e => e.set(t)), this._dummyVoice.set(t), this
    }
    get() {
      return this._dummyVoice.get()
    }
    releaseAll(e) {
      let t = this.toSeconds(e);
      return this._activeVoices.forEach(({
        voice: e
      }) => {
        e.triggerRelease(t)
      }), this
    }
    dispose() {
      return super.dispose(), this._dummyVoice.dispose(), this._voices.forEach(e => e.dispose()), this._activeVoices = [], this._availableVoices = [], this.context.clearInterval(this._gcTimeout), this
    }
  },
  Eu = class e extends _u {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`urls`, `onload`, `baseUrl`], `urls`);
      super(t), this.name = `Sampler`, this._activeSources = new Map;
      let n = {};
      Object.keys(t.urls).forEach(e => {
        let r = parseInt(e, 10);
        if (W(tc(e) || Xs(r) && isFinite(r), `url key is neither a note or midi pitch: ${e}`), tc(e)) {
          let r = new ul(this.context, e).toMidi();
          n[r] = t.urls[e]
        } else Xs(r) && isFinite(r) && (n[r] = t.urls[r])
      }), this._buffers = new Nl({
        urls: n,
        onload: t.onload,
        baseUrl: t.baseUrl,
        onerror: t.onerror
      }), this.attack = t.attack, this.release = t.release, this.curve = t.curve, this._buffers.loaded && Promise.resolve().then(t.onload)
    }
    static getDefaults() {
      return Object.assign(_u.getDefaults(), {
        attack: 0,
        baseUrl: ``,
        curve: `exponential`,
        onload: Y,
        onerror: Y,
        release: .1,
        urls: {}
      })
    }
    _findClosest(e) {
      let t = 0;
      for (; t < 96;) {
        if (this._buffers.has(e + t)) return -t;
        if (this._buffers.has(e - t)) return t;
        t++
      }
      throw Error(`No available buffers for note: ${e}`)
    }
    triggerAttack(e, t, n = 1) {
      return this.log(`triggerAttack`, e, t, n), Array.isArray(e) || (e = [e]), e.forEach(e => {
        let r = ol(new ul(this.context, e).toFrequency()),
          i = Math.round(r),
          a = r - i,
          o = this._findClosest(i),
          s = i - o,
          c = this._buffers.get(s),
          l = tl(o + a),
          u = new ql({
            url: c,
            context: this.context,
            curve: this.curve,
            fadeIn: this.attack,
            fadeOut: this.release,
            playbackRate: l
          }).connect(this.output);
        u.start(t, 0, c.duration / l, n), $s(this._activeSources.get(i)) || this._activeSources.set(i, []), this._activeSources.get(i).push(u), u.onended = () => {
          if (this._activeSources && this._activeSources.has(i)) {
            let e = this._activeSources.get(i),
              t = e.indexOf(u);
            t !== -1 && e.splice(t, 1)
          }
        }
      }), this
    }
    triggerRelease(e, t) {
      return this.log(`triggerRelease`, e, t), Array.isArray(e) || (e = [e]), e.forEach(e => {
        let n = new ul(this.context, e).toMidi();
        if (this._activeSources.has(n) && this._activeSources.get(n).length) {
          let e = this._activeSources.get(n);
          t = this.toSeconds(t), e.forEach(e => {
            e.stop(t)
          }), this._activeSources.set(n, [])
        }
      }), this
    }
    releaseAll(e) {
      let t = this.toSeconds(e);
      return this._activeSources.forEach(e => {
        for (; e.length;) e.shift().stop(t)
      }), this
    }
    sync() {
      return this._syncState() && (this._syncMethod(`triggerAttack`, 1), this._syncMethod(`triggerRelease`, 1)), this
    }
    triggerAttackRelease(e, t, n, r = 1) {
      let i = this.toSeconds(n);
      return this.triggerAttack(e, i, r), $s(t) ? (W($s(e), `notes must be an array when duration is array`), e.forEach((e, n) => {
        let r = t[Math.min(n, t.length - 1)];
        this.triggerRelease(e, i + this.toSeconds(r))
      })) : this.triggerRelease(e, i + this.toSeconds(t)), this
    }
    add(e, t, n) {
      if (W(tc(e) || isFinite(e), `note must be a pitch or midi: ${e}`), tc(e)) {
        let r = new ul(this.context, e).toMidi();
        this._buffers.add(r, t, n)
      } else this._buffers.add(e, t, n);
      return this
    }
    get loaded() {
      return this._buffers.loaded
    }
    dispose() {
      return super.dispose(), this._buffers.dispose(), this._activeSources.forEach(e => {
        e.forEach(e => e.dispose())
      }), this._activeSources.clear(), this
    }
  };
gc([fu(0)], Eu.prototype, `attack`, void 0), gc([fu(0)], Eu.prototype, `release`, void 0);
var Du = class e extends Q {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`fade`]);
      super(t), this.name = `CrossFade`, this._panner = this.context.createStereoPanner(), this._split = this.context.createChannelSplitter(2), this._g2a = new mu({
        context: this.context
      }), this.a = new bl({
        context: this.context,
        gain: 0
      }), this.b = new bl({
        context: this.context,
        gain: 0
      }), this.output = new bl({
        context: this.context
      }), this._internalChannels = [this.a, this.b], this.fade = new Cl({
        context: this.context,
        units: `normalRange`,
        value: t.fade
      }), J(this, `fade`), this.context.getConstant(1).connect(this._panner), this._panner.connect(this._split), this._panner.channelCount = 1, this._panner.channelCountMode = `explicit`, vl(this._split, this.a.gain, 0), vl(this._split, this.b.gain, 1), this.fade.chain(this._g2a, this._panner.pan), this.a.connect(this.output), this.b.connect(this.output)
    }
    static getDefaults() {
      return Object.assign(Q.getDefaults(), {
        fade: .5
      })
    }
    dispose() {
      return super.dispose(), this.a.dispose(), this.b.dispose(), this.output.dispose(), this.fade.dispose(), this._g2a.dispose(), this._panner.disconnect(), this._split.disconnect(), this
    }
  },
  Ou = class extends Q {
    constructor(e) {
      super(e), this.name = `Effect`, this._dryWet = new Du({
        context: this.context
      }), this.wet = this._dryWet.fade, this.effectSend = new bl({
        context: this.context
      }), this.effectReturn = new bl({
        context: this.context
      }), this.input = new bl({
        context: this.context
      }), this.output = this._dryWet, this.input.fan(this._dryWet.a, this.effectSend), this.effectReturn.connect(this._dryWet.b), this.wet.setValueAtTime(e.wet, 0), this._internalChannels = [this.effectReturn, this.effectSend], J(this, `wet`)
    }
    static getDefaults() {
      return Object.assign(Q.getDefaults(), {
        wet: 1
      })
    }
    connectEffect(e) {
      return this._internalChannels.push(e), this.effectSend.chain(e, this.effectReturn), this
    }
    dispose() {
      return super.dispose(), this._dryWet.dispose(), this.effectSend.dispose(), this.effectReturn.dispose(), this.wet.dispose(), this
    }
  },
  ku = class e extends Q {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`pan`]);
      super(t), this.name = `Panner`, this._panner = this.context.createStereoPanner(), this.input = this._panner, this.output = this._panner, this.pan = new Z({
        context: this.context,
        param: this._panner.pan,
        value: t.pan,
        minValue: -1,
        maxValue: 1
      }), this._panner.channelCount = t.channelCount, this._panner.channelCountMode = `explicit`, J(this, `pan`)
    }
    static getDefaults() {
      return Object.assign(Q.getDefaults(), {
        pan: 0,
        channelCount: 1
      })
    }
    dispose() {
      return super.dispose(), this._panner.disconnect(), this.pan.dispose(), this
    }
  };
wu(`bit-crusher`, `
	class BitCrusherWorklet extends SingleIOProcessor {

		static get parameterDescriptors() {
			return [{
				name: "bits",
				defaultValue: 12,
				minValue: 1,
				maxValue: 16,
				automationRate: 'k-rate'
			}];
		}

		generate(input, _channel, parameters) {
			const step = Math.pow(0.5, parameters.bits - 1);
			const val = step * Math.floor(input / step + 0.5);
			return val;
		}
	}
`);
var Au = class e extends Q {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`channels`]);
      super(t), this.name = `Merge`, this._merger = this.output = this.input = this.context.createChannelMerger(t.channels)
    }
    static getDefaults() {
      return Object.assign(Q.getDefaults(), {
        channels: 2
      })
    }
    dispose() {
      return super.dispose(), this._merger.disconnect(), this
    }
  },
  ju = class extends Ou {
    constructor(e) {
      super(e), this.name = `FeedbackEffect`, this._feedbackGain = new bl({
        context: this.context,
        gain: e.feedback,
        units: `normalRange`
      }), this.feedback = this._feedbackGain.gain, J(this, `feedback`), this.effectReturn.chain(this._feedbackGain, this.effectSend)
    }
    static getDefaults() {
      return Object.assign(Ou.getDefaults(), {
        feedback: .125
      })
    }
    dispose() {
      return super.dispose(), this._feedbackGain.dispose(), this.feedback.dispose(), this
    }
  },
  Mu = class e extends ju {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`delayTime`, `feedback`]);
      super(t), this.name = `FeedbackDelay`, this._delayNode = new kl({
        context: this.context,
        delayTime: t.delayTime,
        maxDelay: t.maxDelay
      }), this.delayTime = this._delayNode.delayTime, this.connectEffect(this._delayNode), J(this, `delayTime`)
    }
    static getDefaults() {
      return Object.assign(ju.getDefaults(), {
        delayTime: .25,
        maxDelay: 1
      })
    }
    dispose() {
      return super.dispose(), this._delayNode.dispose(), this.delayTime.dispose(), this
    }
  },
  Nu = class e extends Ou {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`decay`]);
      super(t), this.name = `Reverb`, this._convolver = this.context.createConvolver(), this.ready = Promise.resolve();
      let n = this.toSeconds(t.decay);
      nc(n, .001), this._decay = n;
      let r = this.toSeconds(t.preDelay);
      nc(r, 0), this._preDelay = r, this.generate(), this.connectEffect(this._convolver)
    }
    static getDefaults() {
      return Object.assign(Ou.getDefaults(), {
        decay: 1.5,
        preDelay: .01
      })
    }
    get decay() {
      return this._decay
    }
    set decay(e) {
      e = this.toSeconds(e), nc(e, .001), this._decay = e, this.generate()
    }
    get preDelay() {
      return this._preDelay
    }
    set preDelay(e) {
      e = this.toSeconds(e), nc(e, 0), this._preDelay = e, this.generate()
    }
    generate() {
      return G(this, void 0, void 0, function*() {
        let e = this.ready,
          t = new qc(2, this._decay + this._preDelay, this.context.sampleRate),
          n = new Jl({
            context: t
          }),
          r = new Jl({
            context: t
          }),
          i = new Au({
            context: t
          });
        n.connect(i, 0, 0), r.connect(i, 0, 1);
        let a = new bl({
          context: t
        }).toDestination();
        i.connect(a), n.start(0), r.start(0), a.gain.setValueAtTime(0, 0), a.gain.setValueAtTime(1, this._preDelay), a.gain.exponentialApproachValueAtTime(0, this._preDelay, this.decay);
        let o = t.render();
        return this.ready = o.then(Y), yield e, this._convolver.buffer = (yield o).get(), this
      })
    }
    dispose() {
      return super.dispose(), this._convolver.disconnect(), this
    }
  },
  Pu = class e extends Q {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`solo`]);
      super(t), this.name = `Solo`, this.input = this.output = new bl({
        context: this.context
      }), e._allSolos.has(this.context) || e._allSolos.set(this.context, new Set), e._allSolos.get(this.context).add(this), this.solo = t.solo
    }
    static getDefaults() {
      return Object.assign(Q.getDefaults(), {
        solo: !1
      })
    }
    get solo() {
      return this._isSoloed()
    }
    set solo(t) {
      t ? this._addSolo() : this._removeSolo(), e._allSolos.get(this.context).forEach(e => e._updateSolo())
    }
    get muted() {
      return this.input.gain.value === 0
    }
    _addSolo() {
      e._soloed.has(this.context) || e._soloed.set(this.context, new Set), e._soloed.get(this.context).add(this)
    }
    _removeSolo() {
      e._soloed.has(this.context) && e._soloed.get(this.context).delete(this)
    }
    _isSoloed() {
      return e._soloed.has(this.context) && e._soloed.get(this.context).has(this)
    }
    _noSolos() {
      return !e._soloed.has(this.context) || e._soloed.has(this.context) && e._soloed.get(this.context).size === 0
    }
    _updateSolo() {
      this._isSoloed() || this._noSolos() ? this.input.gain.value = 1 : this.input.gain.value = 0
    }
    dispose() {
      return super.dispose(), e._allSolos.get(this.context).delete(this), this._removeSolo(), this
    }
  };
Pu._allSolos = new Map, Pu._soloed = new Map;
var Fu = class e extends Q {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`pan`, `volume`]);
      super(t), this.name = `PanVol`, this._panner = this.input = new ku({
        context: this.context,
        pan: t.pan,
        channelCount: t.channelCount
      }), this.pan = this._panner.pan, this._volume = this.output = new Al({
        context: this.context,
        volume: t.volume
      }), this.volume = this._volume.volume, this._panner.connect(this._volume), this.mute = t.mute, J(this, [`pan`, `volume`])
    }
    static getDefaults() {
      return Object.assign(Q.getDefaults(), {
        mute: !1,
        pan: 0,
        volume: 0,
        channelCount: 1
      })
    }
    get mute() {
      return this._volume.mute
    }
    set mute(e) {
      this._volume.mute = e
    }
    dispose() {
      return super.dispose(), this._panner.dispose(), this.pan.dispose(), this._volume.dispose(), this.volume.dispose(), this
    }
  },
  Iu = class e extends Q {
    constructor() {
      let t = q(e.getDefaults(), arguments, [`volume`, `pan`]);
      super(t), this.name = `Channel`, this._solo = this.input = new Pu({
        solo: t.solo,
        context: this.context
      }), this._panVol = this.output = new Fu({
        context: this.context,
        pan: t.pan,
        volume: t.volume,
        mute: t.mute,
        channelCount: t.channelCount
      }), this.pan = this._panVol.pan, this.volume = this._panVol.volume, this._solo.connect(this._panVol), J(this, [`pan`, `volume`])
    }
    static getDefaults() {
      return Object.assign(Q.getDefaults(), {
        pan: 0,
        volume: 0,
        mute: !1,
        solo: !1,
        channelCount: 1
      })
    }
    get solo() {
      return this._solo.solo
    }
    set solo(e) {
      this._solo.solo = e
    }
    get muted() {
      return this._solo.muted || this.mute
    }
    get mute() {
      return this._panVol.mute
    }
    set mute(e) {
      this._panVol.mute = e
    }
    _getBus(t) {
      return e.buses.has(t) || e.buses.set(t, new bl({
        context: this.context
      })), e.buses.get(t)
    }
    send(e, t = 0) {
      let n = this._getBus(e),
        r = new bl({
          context: this.context,
          units: `decibels`,
          gain: t
        });
      return this.connect(r), r.connect(n), r
    }
    receive(e) {
      return this._getBus(e).connect(this), this
    }
    dispose() {
      return super.dispose(), this._panVol.dispose(), this.pan.dispose(), this.volume.dispose(), this._solo.dispose(), this
    }
  };
Iu.buses = new Map, Xc().transport;

function Lu() {
  return Xc().transport
}
Xc().destination, Xc().destination, Xc().listener, Xc().draw, Xc();
var Ru = new Map,
  zu = [],
  Bu = [],
  Vu = null,
  Hu = null,
  Uu = null;

function Wu(e, t) {
  let n = t.some(e => e.solo);
  return e.mute || n && !e.solo
}
async function Gu(e, t, n = 0, r = !1, i = !1) {
  if (!await Promise.race([Qc().then(() => !0), new Promise(e => window.setTimeout(() => e(!1), 250))]) || Xc().state !== `running`) return;
  Ku(!1);
  let a = Lu();
  a.bpm.value = t, a.loop = r, a.loopStart = 0, a.loopEnd = `4m`, Vu = new Nu({
    decay: 3.2,
    wet: 1
  }).toDestination(), Hu = new Mu({
    delayTime: `8n.`,
    feedback: .28,
    wet: 1
  }).toDestination(), e.forEach((t, n) => {
    let r = new Tu(bu, {
        oscillator: {
          type: n === 1 ? `triangle` : `sine`
        },
        envelope: {
          attack: .02,
          decay: .3,
          sustain: .45,
          release: 1.2
        }
      }),
      i = new Al(t.volume).toDestination();
    i.mute = Wu(t, e);
    let o = new ku(t.pan).connect(i),
      s = new bl(t.reverbSend).connect(Vu),
      c = new bl(t.delaySend).connect(Hu);
    r.connect(o), r.connect(s), r.connect(c), Ru.set(t.id, {
      synth: r,
      volume: i,
      pan: o,
      reverbSend: s,
      delaySend: c
    }), t.notes.forEach(e => {
      let t = pl(e.pitch, `midi`).toNote(),
        n = a.schedule(n => r.triggerAttackRelease(t, `${e.duration*a.PPQ}i`, n, e.velocity), `${e.start*a.PPQ}i`);
      zu.push(n)
    })
  }), Yu(i), a.seconds = n * 60 / t, a.start()
}

function Ku(e = !0) {
  let t = Lu();
  t.stop(), zu.forEach(e => t.clear(e)), Bu.forEach(e => t.clear(e)), zu = [], Bu = [], Ru.forEach(e => Object.values(e).forEach(e => e.dispose())), Ru.clear(), Vu?.dispose(), Hu?.dispose(), Vu = null, Hu = null, Uu?.dispose(), Uu = null, e && (t.seconds = 0)
}

function qu(e, t) {
  let n = Ru.get(e.id);
  n && (n.volume.mute = Wu(e, t), n.volume.volume.rampTo(e.volume, .04), n.pan.pan.rampTo(e.pan, .04), n.reverbSend.gain.rampTo(e.reverbSend, .04), n.delaySend.gain.rampTo(e.delaySend, .04))
}

function Ju(e, t) {
  let n = Lu();
  n.bpm.rampTo(e, .05), n.loop = t
}

function Yu(e) {
  let t = Lu();
  if (Bu.forEach(e => t.clear(e)), Bu = [], Uu?.dispose(), Uu = null, !e) return;
  Uu = new xu({
    envelope: {
      attack: .001,
      decay: .03,
      sustain: 0,
      release: .02
    }
  }).toDestination(), Uu.volume.value = -20;
  let n = t.scheduleRepeat(e => Uu?.triggerAttackRelease(`C6`, `32n`, e), `4n`);
  Bu.push(n)
}
var Xu = e => {
    let t, n = new Set,
      r = (e, r) => {
        let i = typeof e == `function` ? e(t) : e;
        if (!Object.is(i, t)) {
          let e = t;
          t = r ?? (typeof i != `object` || !i) ? i : Object.assign({}, t, i), n.forEach(n => n(t, e))
        }
      },
      i = () => t,
      a = {
        setState: r,
        getState: i,
        getInitialState: () => o,
        subscribe: e => (n.add(e), () => n.delete(e))
      },
      o = t = e(r, i, a);
    return a
  },
  Zu = (e => e ? Xu(e) : Xu),
  Qu = e => e;

function $u(e, t = Qu) {
  let n = S.useSyncExternalStore(e.subscribe, S.useCallback(() => t(e.getState()), [e, t]), S.useCallback(() => t(e.getInitialState()), [e, t]));
  return S.useDebugValue(n), n
}
var ed = e => {
    let t = Zu(e),
      n = e => $u(t, e);
    return Object.assign(n, t), n
  },
  td = (e => e ? ed(e) : ed),
  nd = `1`,
  rd = {
    volume: -7,
    pan: 0,
    mute: !1,
    solo: !1,
    reverbSend: .22,
    delaySend: .04
  };

function id(e) {
  return `${e}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`
}

function ad() {
  try {
    let e = localStorage.getItem(`aixel-project`);
    if (!e) return {};
    let t = JSON.parse(e);
    return !Array.isArray(t.tracks) || t.tracks.length === 0 ? {} : {
      name: typeof t.name == `string` ? t.name : void 0,
      bpm: typeof t.bpm == `number` ? Math.max(40, Math.min(240, t.bpm)) : void 0,
      timeSignature: Array.isArray(t.timeSignature) ? t.timeSignature : void 0,
      loop: typeof t.loop == `boolean` ? t.loop : void 0,
      metronome: typeof t.metronome == `boolean` ? t.metronome : void 0,
      tracks: t.tracks,
      activeTrackId: typeof t.activeTrackId == `string` ? t.activeTrackId : void 0
    }
  } catch {
    return {}
  }
}
var od = ad();

function sd(e) {
  return {
    name: e.name,
    bpm: e.bpm,
    timeSignature: e.timeSignature,
    loop: e.loop,
    metronome: e.metronome,
    tracks: e.tracks,
    activeTrackId: e.activeTrackId
  }
}

function cd(e, t, n) {
  e(e => ({
    ...n(e),
    past: [...e.past, sd(e)].slice(-80),
    future: []
  }))
}
var ld = td((e, t) => ({
    name: od.name ?? `Champagne Nocturne`,
    bpm: od.bpm ?? 92,
    timeSignature: od.timeSignature ?? [4, 4],
    loop: od.loop ?? !0,
    metronome: od.metronome ?? !1,
    tracks: od.tracks ?? Se,
    activeTrackId: od.activeTrackId ?? od.tracks?.[0]?.id ?? Se[0].id,
    selectedNoteIds: [],
    clipboard: [],
    past: [],
    future: [],
    isPlaying: !1,
    playhead: 0,
    canUndo: () => t().past.length > 0,
    canRedo: () => t().future.length > 0,
    setBpm: n => cd(e, t, () => ({
      bpm: Math.max(40, Math.min(240, n))
    })),
    togglePlay: () => e(e => ({
      isPlaying: !e.isPlaying
    })),
    stop: () => e({
      isPlaying: !1,
      playhead: 0
    }),
    setPlayhead: t => e({
      playhead: t
    }),
    setActiveTrack: t => e({
      activeTrackId: t,
      selectedNoteIds: []
    }),
    addNote: n => cd(e, t, e => ({
      tracks: e.tracks.map(t => t.id === e.activeTrackId ? {
        ...t,
        notes: [...t.notes, n]
      } : t),
      selectedNoteIds: [n.id]
    })),
    updateNote: (n, r) => cd(e, t, e => ({
      tracks: e.tracks.map(e => ({
        ...e,
        notes: e.notes.map(e => e.id === n ? {
          ...e,
          ...r
        } : e)
      }))
    })),
    updateNotes: n => cd(e, t, e => {
      let t = new Map(n.map(e => [e.id, e.patch]));
      return {
        tracks: e.tracks.map(e => ({
          ...e,
          notes: e.notes.map(e => t.has(e.id) ? {
            ...e,
            ...t.get(e.id)
          } : e)
        }))
      }
    }),
    deleteSelected: () => cd(e, t, e => ({
      tracks: e.tracks.map(t => ({
        ...t,
        notes: t.notes.filter(t => !e.selectedNoteIds.includes(t.id))
      })),
      selectedNoteIds: []
    })),
    selectNote: (t, n = !1) => e(e => ({
      selectedNoteIds: n ? e.selectedNoteIds.includes(t) ? e.selectedNoteIds.filter(e => e !== t) : [...e.selectedNoteIds, t] : [t]
    })),
    clearSelection: () => e({
      selectedNoteIds: []
    }),
    toggleTrack: (n, r) => cd(e, t, e => ({
      tracks: e.tracks.map(e => e.id === n ? {
        ...e,
        [r]: !e[r]
      } : e)
    })),
    updateTrack: (n, r) => cd(e, t, e => ({
      tracks: e.tracks.map(e => e.id === n ? {
        ...e,
        ...r
      } : e)
    })),
    setTrackInstrument: (n, r) => cd(e, t, e => ({
      tracks: e.tracks.map(e => e.id === n ? {
        ...e,
        instrumentId: r
      } : e)
    })),
    addTrack: () => {
      let n = id(`track`),
        r = t().tracks.length + 1,
        i = xe[(r - 1) % xe.length];
      return cd(e, t, e => ({
        tracks: [...e.tracks, {
          id: n,
          name: `Track ${String(r).padStart(2,`0`)}`,
          instrumentId: i.id,
          notes: [],
          ...rd
        }],
        activeTrackId: n,
        selectedNoteIds: []
      })), n
    },
    deleteActiveTrack: () => {
      let n = t();
      if (n.tracks.length <= 1) return 0;
      let r = n.tracks.findIndex(e => e.id === n.activeTrackId),
        i = n.tracks.filter(e => e.id !== n.activeTrackId),
        a = i[Math.max(0, r - 1)]?.id ?? i[0].id,
        o = n.tracks[r]?.notes.length ?? 0;
      return cd(e, t, () => ({
        tracks: i,
        activeTrackId: a,
        selectedNoteIds: []
      })), o
    },
    copySelection: () => {
      let n = t(),
        r = new Set(n.selectedNoteIds),
        i = n.tracks.find(e => e.id === n.activeTrackId)?.notes.filter(e => r.has(e.id)) ?? [];
      return e({
        clipboard: i.map(e => ({
          ...e
        }))
      }), i.length
    },
    pasteClipboard: () => {
      let n = t();
      if (!n.clipboard.length) return 0;
      let r = Math.min(...n.clipboard.map(e => e.start)),
        i = Math.max(0, Math.min(15.75, n.playhead || r + 1)),
        a = Math.round((i - r) * 4) / 4,
        o = n.clipboard.map(e => ({
          ...e,
          id: id(`note`),
          start: Math.max(0, Math.min(16 - e.duration, e.start + a))
        }));
      return cd(e, t, e => ({
        tracks: e.tracks.map(t => t.id === e.activeTrackId ? {
          ...t,
          notes: [...t.notes, ...o]
        } : t),
        selectedNoteIds: o.map(e => e.id)
      })), o.length
    },
    undo: () => {
      let n = t(),
        r = n.past.at(-1);
      return r ? (e({
        ...r,
        past: n.past.slice(0, -1),
        future: [sd(n), ...n.future].slice(0, 80),
        selectedNoteIds: [],
        isPlaying: !1,
        playhead: 0
      }), !0) : !1
    },
    redo: () => {
      let n = t(),
        r = n.future[0];
      return r ? (e({
        ...r,
        past: [...n.past, sd(n)].slice(-80),
        future: n.future.slice(1),
        selectedNoteIds: [],
        isPlaying: !1,
        playhead: 0
      }), !0) : !1
    },
    quantizeActiveTrack: n => {
      let r = t(),
        i = new Set(r.selectedNoteIds),
        a = i.size > 0,
        o = 0;
      return cd(e, t, e => ({
        tracks: e.tracks.map(t => t.id === e.activeTrackId ? {
          ...t,
          notes: t.notes.map(e => {
            if (a && !i.has(e.id)) return e;
            let t = Math.round(e.start / n) * n,
              r = Math.max(n, Math.round(e.duration / n) * n);
            return (t !== e.start || r !== e.duration) && (o += 1), {
              ...e,
              start: t,
              duration: r
            }
          })
        } : t)
      })), o
    },
    saveLocal: () => {
      let {
        name: e,
        bpm: n,
        timeSignature: r,
        loop: i,
        metronome: a,
        tracks: o,
        activeTrackId: s
      } = t();
      localStorage.setItem(`aixel-project`, JSON.stringify({
        projectVersion: nd,
        name: e,
        bpm: n,
        timeSignature: r,
        loop: i,
        metronome: a,
        tracks: o,
        activeTrackId: s
      }))
    },
    loadLocal: () => {
      let n = ad();
      return n.tracks?.length ? (cd(e, t, e => ({
        name: n.name ?? e.name,
        bpm: n.bpm ?? e.bpm,
        timeSignature: n.timeSignature ?? e.timeSignature,
        loop: n.loop ?? e.loop,
        metronome: n.metronome ?? e.metronome,
        tracks: n.tracks,
        activeTrackId: n.activeTrackId ?? n.tracks[0].id,
        selectedNoteIds: [],
        playhead: 0
      })), !0) : !1
    },
    resetToDemo: () => e({
      name: `Champagne Nocturne`,
      bpm: 92,
      timeSignature: [4, 4],
      loop: !0,
      metronome: !1,
      tracks: Se,
      activeTrackId: Se[0].id,
      selectedNoteIds: [],
      clipboard: [],
      past: [],
      future: [],
      isPlaying: !1,
      playhead: 0
    })
  })),
  ud = s((e => {
    var t = p(),
      n = Symbol.for(`react.element`),
      r = Object.prototype.hasOwnProperty,
      i = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
      a = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
      };

    function o(e, t, o) {
      var s, c = {},
        l = null,
        u = null;
      for (s in o !== void 0 && (l = `` + o), t.key !== void 0 && (l = `` + t.key), t.ref !== void 0 && (u = t.ref), t) r.call(t, s) && !a.hasOwnProperty(s) && (c[s] = t[s]);
      if (e && e.defaultProps)
        for (s in t = e.defaultProps, t) c[s] === void 0 && (c[s] = t[s]);
      return {
        $$typeof: n,
        type: e,
        key: l,
        ref: u,
        props: c,
        _owner: i.current
      }
    }
    e.jsx = o, e.jsxs = o
  })),
  $ = s(((e, t) => {
    t.exports = ud()
  }))(),
  dd = 22,
  fd = 92,
  pd = 24,
  md = 96,
  hd = 16,
  gd = [`C`, `C♯`, `D`, `E♭`, `E`, `F`, `F♯`, `G`, `A♭`, `A`, `B♭`, `B`];

function _d() {
  let e = ld(),
    [t, n] = (0, S.useState)(.25),
    [r, i] = (0, S.useState)(fd),
    [a, o] = (0, S.useState)(!0),
    [s, c] = (0, S.useState)(!1),
    [l, u] = (0, S.useState)(``),
    d = e.tracks.find(t => t.id === e.activeTrackId),
    f = xe.find(e => e.id === d?.instrumentId),
    p = (0, S.useRef)();
  (0, S.useEffect)(() => {
    if (!e.isPlaying) {
      window.clearInterval(p.current);
      return
    }
    let t = performance.now() - e.playhead * 6e4 / e.bpm;
    return p.current = window.setInterval(() => {
      let n = (performance.now() - t) / 6e4 * e.bpm;
      if (!e.loop && n >= hd) {
        Ku(), e.stop();
        return
      }
      e.setPlayhead(n % hd)
    }, 30), () => window.clearInterval(p.current)
  }, [e.isPlaying, e.bpm, e.loop]), (0, S.useEffect)(() => {
    e.isPlaying && Ju(e.bpm, e.loop)
  }, [e.bpm, e.loop, e.isPlaying]), (0, S.useEffect)(() => {
    e.isPlaying && e.tracks.forEach(t => qu(t, e.tracks))
  }, [e.tracks, e.isPlaying]), (0, S.useEffect)(() => {
    e.isPlaying && Yu(e.metronome)
  }, [e.metronome, e.isPlaying]);
  let m = e => {
      u(e), window.setTimeout(() => u(``), 2e3)
    },
    h = async () => {
      e.isPlaying ? (Ku(!1), e.togglePlay()) : (await Gu(e.tracks, e.bpm, e.playhead, e.loop, e.metronome), e.togglePlay())
    }, g = () => {
      e.addTrack(), m(`Nouvelle piste MIDI créée`)
    }, _ = () => {
      let t = d?.name ?? `piste`;
      m(e.deleteActiveTrack() || e.tracks.length > 1 ? `${t} supprimée` : `Impossible de supprimer la dernière piste`)
    }, v = () => {
      let t = e.copySelection();
      m(t ? `${t} note${t>1?`s`:``} copiée${t>1?`s`:``}` : `Sélectionnez des notes à copier`)
    }, y = () => {
      let t = e.pasteClipboard();
      m(t ? `${t} note${t>1?`s`:``} collée${t>1?`s`:``}` : `Clipboard vide`)
    }, b = () => {
      e.isPlaying && Ku(), m(e.undo() ? `Annulé` : `Rien à annuler`)
    }, x = () => {
      e.isPlaying && Ku(), m(e.redo() ? `Rétabli` : `Rien à rétablir`)
    };
  (0, S.useEffect)(() => {
    let t = t => {
      let n = t.target;
      if (!(n.tagName === `INPUT` || n.tagName === `SELECT` || n.tagName === `TEXTAREA`)) {
        if (t.key === `Delete` || t.key === `Backspace`) {
          t.preventDefault();
          let n = e.selectedNoteIds.length;
          n && (e.deleteSelected(), m(`${n} note${n>1?`s`:``} supprimée${n>1?`s`:``}`))
        }
        if (t.key === ` ` && (t.preventDefault(), h()), t.key === `Escape` && e.clearSelection(), (t.metaKey || t.ctrlKey) && t.key === `a`) {
          t.preventDefault();
          let n = e.tracks.find(t => t.id === e.activeTrackId);
          n && ld.setState({
            selectedNoteIds: n.notes.map(e => e.id)
          })
        }(t.metaKey || t.ctrlKey) && t.key === `s` && (t.preventDefault(), e.saveLocal(), m(`Projet sauvegardé ✓`)), (t.metaKey || t.ctrlKey) && t.key.toLowerCase() === `z` && !t.shiftKey && (t.preventDefault(), b()), ((t.metaKey || t.ctrlKey) && t.key.toLowerCase() === `z` && t.shiftKey || (t.metaKey || t.ctrlKey) && t.key.toLowerCase() === `y`) && (t.preventDefault(), x()), (t.metaKey || t.ctrlKey) && t.key.toLowerCase() === `c` && (t.preventDefault(), v()), (t.metaKey || t.ctrlKey) && t.key.toLowerCase() === `v` && (t.preventDefault(), y())
      }
    };
    return document.addEventListener(`keydown`, t), () => document.removeEventListener(`keydown`, t)
  }, [e.isPlaying, e.selectedNoteIds, e.activeTrackId, e.clipboard.length, e.past.length, e.future.length]);
  let C = () => {
      n(e => e === .25 ? .5 : e === .5 ? 1 : e === 1 ? .125 : .25)
    },
    w = t === .125 ? `1/32` : t === .25 ? `1/16` : t === .5 ? `1/8` : `1/4`;
  return (0, $.jsxs)(`main`, {
    className: `app-shell`,
    children: [(0, $.jsxs)(`header`, {
      className: `topbar`,
      children: [(0, $.jsxs)(`div`, {
        className: `brand`,
        children: [(0, $.jsx)(`div`, {
          className: `brand-mark`,
          children: (0, $.jsx)(se, {
            size: 18
          })
        }), (0, $.jsxs)(`div`, {
          children: [(0, $.jsx)(`b`, {
            children: `AiXel`
          }), (0, $.jsx)(`span`, {
            children: `MIDI COMPOSER`
          })]
        })]
      }), (0, $.jsxs)(`button`, {
        className: `project-title`,
        onClick: () => m(`Renommer le projet arrive en V1.1`),
        title: `Nom du projet — édition en V1.1`,
        children: [(0, $.jsx)(`span`, {
          className: `save-dot`
        }), ` `, e.name, (0, $.jsx)(T, {
          size: 14
        })]
      }), (0, $.jsxs)(`nav`, {
        className: `main-tabs`,
        children: [(0, $.jsxs)(`button`, {
          className: `active`,
          "aria-current": `page`,
          title: `Éditeur MIDI actif`,
          children: [(0, $.jsx)(ne, {
            size: 15
          }), ` MIDI`]
        }), (0, $.jsxs)(`button`, {
          disabled: !0,
          title: `ScoreEdition arrive en V2`,
          children: [(0, $.jsx)(k, {
            size: 15
          }), ` SCORE `, (0, $.jsx)(`em`, {
            children: `V2`
          })]
        }), (0, $.jsxs)(`button`, {
          className: s ? `active soft-active` : ``,
          title: s ? `Masquer le mixer` : `Afficher le mixer latéral`,
          onClick: () => c(e => !e),
          children: [(0, $.jsx)(he, {
            size: 15
          }), ` MIXER`]
        })]
      }), (0, $.jsxs)(`div`, {
        className: `top-actions`,
        children: [(0, $.jsx)(`button`, {
          disabled: !e.canUndo(),
          title: `Annuler (⌘Z)`,
          "aria-label": `Annuler`,
          onClick: b,
          children: (0, $.jsx)(ve, {
            size: 16
          })
        }), (0, $.jsx)(`button`, {
          disabled: !e.canRedo(),
          title: `Rétablir (⇧⌘Z)`,
          "aria-label": `Rétablir`,
          onClick: x,
          children: (0, $.jsx)(ue, {
            size: 16
          })
        }), (0, $.jsx)(`button`, {
          title: `Copier les notes sélectionnées (⌘C)`,
          "aria-label": `Copier`,
          onClick: v,
          children: (0, $.jsx)(O, {
            size: 16
          })
        }), (0, $.jsx)(`button`, {
          title: `Coller au curseur de lecture (⌘V)`,
          "aria-label": `Coller`,
          onClick: y,
          children: (0, $.jsx)(D, {
            size: 16
          })
        }), (0, $.jsx)(`span`, {}), (0, $.jsx)(`button`, {
          title: `Charger la sauvegarde locale`,
          "aria-label": `Charger local`,
          onClick: () => m(e.loadLocal() ? `Sauvegarde locale chargée ✓` : `Aucune sauvegarde locale trouvée`),
          children: (0, $.jsx)(te, {
            size: 16
          })
        }), (0, $.jsx)(`button`, {
          title: `Sauvegarder (⌘S)`,
          "aria-label": `Sauvegarder`,
          onClick: () => {
            e.saveLocal(), m(`Projet sauvegardé ✓`)
          },
          children: (0, $.jsx)(fe, {
            size: 16
          })
        }), (0, $.jsx)(`button`, {
          title: `Aide — raccourcis clavier`,
          "aria-label": `Aide`,
          onClick: () => m(`Espace: play/pause · Double-clic: créer · Drag: déplacer · Poignée droite: resize · ⌘A: tout sélectionner · ⌘S: sauvegarder`),
          children: (0, $.jsx)(E, {
            size: 16
          })
        }), (0, $.jsx)(`button`, {
          title: `Menu projet`,
          "aria-label": `Menu projet`,
          onClick: () => m(`Nouveau projet et menu complet arrivent en V1.1`),
          children: (0, $.jsx)(ae, {
            size: 17
          })
        })]
      })]
    }), (0, $.jsxs)(`section`, {
      className: `transport`,
      children: [(0, $.jsxs)(`div`, {
        className: `transport-controls`,
        children: [(0, $.jsx)(`button`, {
          title: `Retour au début`,
          "aria-label": `Retour au début`,
          onClick: () => {
            Ku(), e.stop()
          },
          children: (0, $.jsx)(me, {
            size: 17
          })
        }), (0, $.jsx)(`button`, {
          className: `play`,
          title: e.isPlaying ? `Pause (Espace)` : `Lecture (Espace)`,
          "aria-label": e.isPlaying ? `Pause` : `Lecture`,
          onClick: h,
          children: e.isPlaying ? (0, $.jsx)(A, {
            size: 19,
            fill: `currentColor`
          }) : (0, $.jsx)(le, {
            size: 19,
            fill: `currentColor`
          })
        }), (0, $.jsx)(`button`, {
          title: `Stop et retour au début`,
          "aria-label": `Stop`,
          onClick: () => {
            Ku(), e.stop()
          },
          children: (0, $.jsx)(de, {
            size: 16
          })
        })]
      }), (0, $.jsxs)(`div`, {
        className: `position`,
        children: [(0, $.jsx)(`strong`, {
          children: String(Math.floor(e.playhead / 4) + 1).padStart(2, `0`)
        }), (0, $.jsx)(`i`, {}), (0, $.jsx)(`strong`, {
          children: String(Math.floor(e.playhead % 4) + 1).padStart(2, `0`)
        }), (0, $.jsx)(`i`, {}), (0, $.jsx)(`span`, {
          children: String(Math.floor(e.playhead % 1 * 100)).padStart(2, `0`)
        }), (0, $.jsx)(`small`, {
          children: `BAR\xA0\xA0\xA0\xA0\xA0BEAT\xA0\xA0\xA0\xA0\xA0TICK`
        })]
      }), (0, $.jsxs)(`label`, {
        className: `tempo`,
        children: [(0, $.jsx)(`span`, {
          children: `TEMPO`
        }), (0, $.jsx)(`input`, {
          "aria-label": `Tempo BPM`,
          title: `Tempo de 40 à 240 BPM`,
          min: `40`,
          max: `240`,
          value: e.bpm,
          onChange: t => e.setBpm(+t.target.value),
          type: `number`
        }), (0, $.jsx)(`b`, {
          children: `BPM`
        })]
      }), (0, $.jsxs)(`button`, {
        className: `signature`,
        disabled: !0,
        title: `Changement de signature disponible en V1.1`,
        children: [(0, $.jsx)(`span`, {
          children: `SIGNATURE`
        }), (0, $.jsx)(`b`, {
          children: `4 / 4`
        })]
      }), (0, $.jsxs)(`button`, {
        className: `transport-toggle ${e.loop?`on`:``}`,
        onClick: () => ld.setState(e => ({
          loop: !e.loop
        })),
        children: [(0, $.jsx)(de, {
          size: 14
        }), ` LOOP`]
      }), (0, $.jsxs)(`button`, {
        className: `transport-toggle ${e.metronome?`on`:``}`,
        onClick: () => ld.setState(e => ({
          metronome: !e.metronome
        })),
        children: [(0, $.jsx)(ye, {
          size: 14
        }), ` METRO`]
      }), (0, $.jsx)(`div`, {
        className: `transport-spacer`
      }), (0, $.jsxs)(`button`, {
        className: `export`,
        onClick: () => {
          m(`MIDI exporté · ${He(e.name,e.bpm,e.tracks).length} octets`)
        },
        children: [(0, $.jsx)(ee, {
          size: 15
        }), ` EXPORT MIDI`]
      }), (0, $.jsxs)(`button`, {
        className: `audio-export`,
        disabled: !0,
        title: `Export WAV disponible en V3`,
        children: [(0, $.jsx)(re, {
          size: 15
        }), ` AUDIO `, (0, $.jsx)(`em`, {
          children: `V3`
        })]
      })]
    }), (0, $.jsxs)(`section`, {
      className: `workspace`,
      children: [(0, $.jsxs)(`aside`, {
        className: `tracks-panel`,
        children: [(0, $.jsxs)(`div`, {
          className: `panel-heading`,
          children: [(0, $.jsx)(`span`, {
            children: `TRACKS`
          }), (0, $.jsx)(`button`, {
            title: `Ajouter une piste MIDI`,
            "aria-label": `Ajouter une piste`,
            onClick: g,
            children: (0, $.jsx)(j, {
              size: 13
            })
          })]
        }), e.tracks.map((t, n) => {
          let r = xe.find(e => e.id === t.instrumentId);
          return (0, $.jsxs)(`div`, {
            role: `button`,
            tabIndex: 0,
            "aria-label": `Sélectionner ${t.name}`,
            className: `track-card ${t.id===e.activeTrackId?`selected`:``}`,
            onClick: () => e.setActiveTrack(t.id),
            onKeyDown: n => {
              (n.key === `Enter` || n.key === ` `) && e.setActiveTrack(t.id)
            },
            children: [(0, $.jsx)(`span`, {
              className: `track-number`,
              children: String(n + 1).padStart(2, `0`)
            }), (0, $.jsx)(`span`, {
              className: `track-color`,
              style: {
                background: r.color
              }
            }), (0, $.jsxs)(`span`, {
              className: `track-copy`,
              children: [(0, $.jsx)(`b`, {
                children: t.name
              }), (0, $.jsx)(`small`, {
                children: r.name
              })]
            }), (0, $.jsxs)(`span`, {
              className: `track-buttons`,
              children: [(0, $.jsx)(`button`, {
                "aria-label": `Mute ${t.name}`,
                title: `Mute ${t.name}`,
                className: t.mute ? `lit` : ``,
                onClick: n => {
                  n.stopPropagation(), e.toggleTrack(t.id, `mute`)
                },
                children: `M`
              }), (0, $.jsx)(`button`, {
                "aria-label": `Solo ${t.name}`,
                title: `Solo ${t.name}`,
                className: t.solo ? `lit` : ``,
                onClick: n => {
                  n.stopPropagation(), e.toggleTrack(t.id, `solo`)
                },
                children: `S`
              })]
            })]
          }, t.id)
        }), (0, $.jsxs)(`button`, {
          className: `add-track`,
          title: `Ajouter une piste MIDI vide`,
          onClick: g,
          children: [`＋ `, (0, $.jsx)(`span`, {
            children: `ADD MIDI TRACK`
          })]
        }), (0, $.jsxs)(`button`, {
          className: `delete-track`,
          disabled: e.tracks.length <= 1,
          title: `Supprimer la piste active`,
          onClick: _,
          children: [(0, $.jsx)(_e, {
            size: 14
          }), ` `, (0, $.jsx)(`span`, {
            children: `DELETE ACTIVE TRACK`
          })]
        }), (0, $.jsxs)(`button`, {
          className: `library-link`,
          disabled: !0,
          title: `Bibliothèque complète disponible en V1.1`,
          children: [(0, $.jsx)(ie, {
            size: 16
          }), (0, $.jsxs)(`span`, {
            children: [`AiXel Sound Library`, (0, $.jsx)(`small`, {
              children: `12 internal instruments · V1.1`
            })]
          }), (0, $.jsx)(T, {
            size: 14
          })]
        })]
      }), (0, $.jsxs)(`section`, {
        className: `editor`,
        children: [(0, $.jsxs)(`div`, {
          className: `editor-tools`,
          children: [(0, $.jsx)(`button`, {
            className: `tool active`,
            title: `Outil de sélection actif`,
            "aria-label": `Outil de sélection`,
            children: (0, $.jsx)(oe, {
              size: 15
            })
          }), (0, $.jsx)(`button`, {
            className: `tool`,
            disabled: !0,
            title: `Outil crayon disponible en V1.1`,
            "aria-label": `Crayon — V1.1`,
            children: `✎`
          }), (0, $.jsx)(`button`, {
            className: `tool`,
            title: `Supprimer les notes sélectionnées (Delete)`,
            "aria-label": `Supprimer les notes sélectionnées`,
            onClick: () => {
              let t = e.selectedNoteIds.length;
              t ? (e.deleteSelected(), m(`${t} note${t>1?`s`:``} supprimée${t>1?`s`:``}`)) : m(`Sélectionnez des notes à supprimer`)
            },
            children: `⌫`
          }), (0, $.jsx)(`button`, {
            className: `tool`,
            title: `Copier les notes sélectionnées (⌘C)`,
            "aria-label": `Copier les notes`,
            onClick: v,
            children: (0, $.jsx)(O, {
              size: 14
            })
          }), (0, $.jsx)(`button`, {
            className: `tool`,
            title: `Coller au curseur de lecture (⌘V)`,
            "aria-label": `Coller les notes`,
            onClick: y,
            children: (0, $.jsx)(D, {
              size: 14
            })
          }), (0, $.jsx)(`i`, {}), (0, $.jsxs)(`button`, {
            className: `snap`,
            title: `Grille actuelle : ${w} · Cliquer pour changer`,
            onClick: C,
            children: [(0, $.jsx)(ne, {
              size: 14
            }), ` SNAP `, (0, $.jsx)(`b`, {
              children: w
            }), (0, $.jsx)(T, {
              size: 12
            })]
          }), (0, $.jsx)(`button`, {
            className: `quantize`,
            onClick: () => {
              let n = e.quantizeActiveTrack(t);
              m(n ? `${n} note${n>1?`s`:``} quantifiée${n>1?`s`:``}` : `Notes déjà sur la grille`)
            },
            children: `Q\xA0 QUANTIZE`
          }), (0, $.jsxs)(`span`, {
            className: `editor-name`,
            children: [(0, $.jsx)(`i`, {
              style: {
                background: f?.color
              }
            }), d?.name, (0, $.jsxs)(`small`, {
              children: [d?.notes.length ?? 0, ` NOTES`]
            }), e.selectedNoteIds.length > 0 && (0, $.jsxs)(`small`, {
              className: `sel-count`,
              children: [e.selectedNoteIds.length, ` SEL`]
            })]
          }), (0, $.jsx)(`button`, {
            className: `zoom`,
            title: `Réduire le zoom`,
            "aria-label": `Réduire le zoom`,
            onClick: () => i(e => Math.max(40, e - 12)),
            children: `−`
          }), (0, $.jsx)(`input`, {
            className: `zoom-range`,
            "aria-label": `Zoom horizontal`,
            title: `Zoom horizontal`,
            type: `range`,
            min: `40`,
            max: `160`,
            step: `4`,
            value: r,
            onChange: e => i(+e.target.value)
          }), (0, $.jsx)(`button`, {
            className: `zoom`,
            title: `Augmenter le zoom`,
            "aria-label": `Augmenter le zoom`,
            onClick: () => i(e => Math.min(160, e + 12)),
            children: `＋`
          }), (0, $.jsx)(`button`, {
            title: a ? `Masquer l'inspecteur` : `Afficher l'inspecteur`,
            "aria-label": a ? `Masquer l'inspecteur` : `Afficher l'inspecteur`,
            className: a ? `panel-toggle on` : `panel-toggle`,
            onClick: () => o(!a),
            children: (0, $.jsx)(ce, {
              size: 15
            })
          })]
        }), (0, $.jsx)(vd, {
          snap: t,
          beatWidth: r,
          notify: m
        })]
      }), a && (0, $.jsxs)(`aside`, {
        className: `inspector`,
        children: [(0, $.jsxs)(`div`, {
          className: `inspector-title`,
          children: [(0, $.jsx)(`span`, {
            children: `INSPECTOR`
          }), (0, $.jsx)(pe, {
            size: 15
          })]
        }), (0, $.jsxs)(`section`, {
          children: [(0, $.jsx)(`label`, {
            children: `INSTRUMENT`
          }), (0, $.jsxs)(`label`, {
            className: `instrument-choice`,
            children: [(0, $.jsx)(`span`, {
              style: {
                background: f?.color
              },
              children: (0, $.jsx)(se, {
                size: 18
              })
            }), (0, $.jsxs)(`div`, {
              children: [(0, $.jsx)(`b`, {
                children: f?.name
              }), (0, $.jsx)(`small`, {
                children: f?.role
              })]
            }), (0, $.jsx)(T, {
              size: 14
            }), (0, $.jsx)(`select`, {
              "aria-label": `Instrument interne`,
              value: d?.instrumentId ?? ``,
              onChange: t => e.setTrackInstrument(d.id, t.target.value),
              children: xe.map(e => (0, $.jsx)(`option`, {
                value: e.id,
                children: e.name
              }, e.id))
            })]
          })]
        }), (0, $.jsxs)(`section`, {
          children: [(0, $.jsx)(`label`, {
            children: `TRACK`
          }), (0, $.jsxs)(`div`, {
            className: `knob-row`,
            children: [(0, $.jsx)(yd, {
              value: d?.volume ?? -6,
              min: -24,
              max: 3,
              step: .5,
              label: `VOLUME`,
              display: `${(d?.volume??0).toFixed(1)} dB`,
              onChange: t => e.updateTrack(d.id, {
                volume: t
              })
            }), (0, $.jsx)(yd, {
              value: d?.pan ?? 0,
              min: -1,
              max: 1,
              step: .05,
              label: `PAN`,
              display: Math.abs(d?.pan ?? 0) < .01 ? `C` : (d?.pan ?? 0) < 0 ? `L${Math.round(Math.abs(d.pan)*100)}` : `R${Math.round(d.pan*100)}`,
              onChange: t => e.updateTrack(d.id, {
                pan: t
              })
            })]
          }), (0, $.jsxs)(`div`, {
            className: `switch-row`,
            children: [(0, $.jsx)(`button`, {
              className: d?.mute ? `active` : ``,
              onClick: () => e.toggleTrack(d.id, `mute`),
              children: `MUTE`
            }), (0, $.jsx)(`button`, {
              className: d?.solo ? `active` : ``,
              onClick: () => e.toggleTrack(d.id, `solo`),
              children: `SOLO`
            })]
          })]
        }), (0, $.jsxs)(`section`, {
          children: [(0, $.jsx)(`label`, {
            children: `FX SENDS`
          }), (0, $.jsx)(bd, {
            label: `HALL REVERB`,
            value: d?.reverbSend ?? 0,
            onChange: t => e.updateTrack(d.id, {
              reverbSend: t
            })
          }), (0, $.jsx)(bd, {
            label: `STEREO DELAY`,
            value: d?.delaySend ?? 0,
            onChange: t => e.updateTrack(d.id, {
              delaySend: t
            })
          })]
        }), (0, $.jsxs)(`section`, {
          className: `harmony`,
          children: [(0, $.jsx)(`label`, {
            children: `HARMONIC COLOR`
          }), (0, $.jsxs)(`button`, {
            onClick: () => m(`AiXel Voicing Helper sera déployé en V4`),
            children: [(0, $.jsx)(ge, {
              size: 15
            }), (0, $.jsxs)(`span`, {
              children: [(0, $.jsx)(`b`, {
                children: `Lydian Gold`
              }), (0, $.jsx)(`small`, {
                children: `Cmaj9♯11 · noble, cinematic`
              })]
            }), (0, $.jsx)(T, {
              size: 13
            })]
          })]
        })]
      }), s && (0, $.jsxs)(`aside`, {
        className: `mixer-sidebar`,
        children: [(0, $.jsxs)(`div`, {
          className: `inspector-title`,
          children: [(0, $.jsx)(`span`, {
            children: `MIXER`
          }), (0, $.jsx)(he, {
            size: 15
          })]
        }), e.tracks.map(t => {
          let n = xe.find(e => e.id === t.instrumentId);
          return (0, $.jsxs)(`section`, {
            className: t.id === e.activeTrackId ? `mixer-strip selected` : `mixer-strip`,
            children: [(0, $.jsxs)(`button`, {
              className: `mixer-track-head`,
              onClick: () => e.setActiveTrack(t.id),
              children: [(0, $.jsx)(`i`, {
                style: {
                  background: n.color
                }
              }), (0, $.jsxs)(`span`, {
                children: [(0, $.jsx)(`b`, {
                  children: t.name
                }), (0, $.jsx)(`small`, {
                  children: n.name
                })]
              })]
            }), (0, $.jsx)(bd, {
              label: `VOLUME`,
              value: (t.volume + 24) / 27,
              onChange: n => e.updateTrack(t.id, {
                volume: -24 + n * 27
              })
            }), (0, $.jsx)(bd, {
              label: `PAN`,
              value: (t.pan + 1) / 2,
              onChange: n => e.updateTrack(t.id, {
                pan: -1 + n * 2
              })
            }), (0, $.jsxs)(`div`, {
              className: `mixer-buttons`,
              children: [(0, $.jsx)(`button`, {
                className: t.mute ? `active` : ``,
                onClick: () => e.toggleTrack(t.id, `mute`),
                children: `MUTE`
              }), (0, $.jsx)(`button`, {
                className: t.solo ? `active` : ``,
                onClick: () => e.toggleTrack(t.id, `solo`),
                children: `SOLO`
              })]
            })]
          }, t.id)
        })]
      })]
    }), (0, $.jsxs)(`footer`, {
      children: [(0, $.jsxs)(`span`, {
        children: [(0, $.jsx)(`i`, {}), ` AUDIO ENGINE READY`]
      }), (0, $.jsx)(`span`, {
        children: `44.1 kHz · Tone.js`
      }), (0, $.jsx)(`span`, {
        className: `footer-spacer`
      }), (0, $.jsx)(`span`, {
        children: `V1 · AiXel MIDI Composer`
      })]
    }), l && (0, $.jsx)(`div`, {
      className: `toast`,
      children: l
    })]
  })
}

function vd({
  snap: e,
  beatWidth: t,
  notify: n
}) {
  let {
    tracks: r,
    activeTrackId: i,
    selectedNoteIds: a,
    addNote: o,
    selectNote: s,
    clearSelection: c,
    updateNote: l,
    setPlayhead: u,
    playhead: d
  } = ld(), f = r.find(e => e.id === i), p = xe.find(e => e.id === f?.instrumentId), m = (0, S.useMemo)(() => Array.from({
    length: md - pd + 1
  }, (e, t) => md - t), []), h = (0, S.useRef)(null), g = (0, S.useRef)(null);
  (0, S.useEffect)(() => {
    if (!g.current) return;
    let e = (md - 60) * dd,
      t = g.current.clientHeight;
    g.current.scrollTop = Math.max(0, e - t / 2)
  }, []), (0, S.useEffect)(() => {
    let n = n => {
        let r = h.current;
        if (!r) return;
        let i = n.clientX - r.startX,
          a = n.clientY - r.startY;
        if (!r.moved && Math.abs(i) < 3 && Math.abs(a) < 3) return;
        r.moved = !0;
        let {
          updateNote: o,
          updateNotes: s
        } = ld.getState();
        if (r.type === `move`) {
          let n = Math.round(i / t / e) * e,
            o = -Math.round(a / dd),
            c = Math.max(...r.notes.map(e => -e.start)),
            l = Math.min(...r.notes.map(e => hd - e.duration - e.start)),
            u = Math.max(...r.notes.map(e => pd - e.pitch)),
            d = Math.min(...r.notes.map(e => md - e.pitch)),
            f = Math.max(c, Math.min(l, n)),
            p = Math.max(u, Math.min(d, o));
          s(r.notes.map(e => ({
            id: e.id,
            patch: {
              start: e.start + f,
              pitch: e.pitch + p
            }
          })))
        } else {
          let n = Math.round(i / t / e) * e,
            a = Math.max(e, r.note.duration + n);
          o(r.noteId, {
            duration: a
          })
        }
      },
      r = () => {
        h.current = null
      };
    return document.addEventListener(`mousemove`, n), document.addEventListener(`mouseup`, r), () => {
      document.removeEventListener(`mousemove`, n), document.removeEventListener(`mouseup`, r)
    }
  }, [t, e]);
  let _ = (e, t) => {
      if (e.button !== 0) return;
      e.stopPropagation(), e.preventDefault(), a.includes(t.id) || s(t.id, e.shiftKey);
      let n = a.includes(t.id) ? a : [t.id],
        r = f.notes.filter(e => n.includes(e.id)).map(e => ({
          ...e
        }));
      h.current = {
        type: `move`,
        noteId: t.id,
        startX: e.clientX,
        startY: e.clientY,
        note: {
          ...t
        },
        notes: r,
        moved: !1
      }
    },
    v = (e, t) => {
      e.button === 0 && (e.stopPropagation(), e.preventDefault(), a.includes(t.id) || s(t.id, e.shiftKey), h.current = {
        type: `resize`,
        noteId: t.id,
        startX: e.clientX,
        startY: e.clientY,
        note: {
          ...t
        },
        notes: [{
          ...t
        }],
        moved: !1
      })
    };
  return (0, $.jsxs)(`div`, {
    className: `roll-wrap`,
    ref: g,
    children: [(0, $.jsx)(`div`, {
      className: `ruler-spacer`
    }), (0, $.jsx)(`div`, {
      className: `ruler`,
      title: `Cliquer pour déplacer la tête de lecture`,
      style: {
        width: hd * t
      },
      onClick: e => u((e.clientX - e.currentTarget.getBoundingClientRect().left) / t),
      children: Array.from({
        length: 4
      }, (e, n) => (0, $.jsxs)(`span`, {
        style: {
          left: n * 4 * t
        },
        children: [`BAR `, n + 1]
      }, n))
    }), (0, $.jsx)(`div`, {
      className: `piano`,
      children: m.map(e => (0, $.jsx)(`div`, {
        className: gd[e % 12].includes(`♯`) || gd[e % 12].includes(`♭`) ? `black` : ``,
        children: (0, $.jsx)(`span`, {
          children: e % 12 == 0 ? `C${Math.floor(e/12)-1}` : gd[e % 12]
        })
      }, e))
    }), (0, $.jsxs)(`div`, {
      className: `grid`,
      title: `Double-cliquer pour créer une note · Drag pour déplacer`,
      style: {
        width: hd * t,
        height: m.length * dd
      },
      onDoubleClick: n => {
        let r = n.currentTarget.getBoundingClientRect(),
          i = n.clientX - r.left,
          a = n.clientY - r.top,
          s = Math.round(i / t / e) * e,
          c = md - Math.floor(a / dd);
        if (s >= hd || c < pd || c > md) return;
        let l = Math.min(e * 4, hd - s);
        o({
          id: crypto.randomUUID(),
          pitch: c,
          start: s,
          duration: Math.max(e, l),
          velocity: .72
        })
      },
      onClick: e => {
        c()
      },
      children: [m.map((e, t) => (0, $.jsx)(`div`, {
        className: `grid-row ${gd[e%12].includes(`♯`)||gd[e%12].includes(`♭`)?`dark`:``}`,
        style: {
          top: t * dd
        }
      }, e)), Array.from({
        length: hd * 4 + 1
      }, (e, n) => (0, $.jsx)(`i`, {
        className: n % 16 == 0 ? `bar` : n % 4 == 0 ? `beat` : `sub`,
        style: {
          left: n * t / 4
        }
      }, n)), f?.notes.map(e => {
        let n = a.includes(e.id),
          r = e.start * t,
          i = (md - e.pitch) * dd + 2,
          o = Math.max(14, e.duration * t - 3);
        return (0, $.jsxs)(`div`, {
          role: `button`,
          tabIndex: 0,
          "aria-label": `${gd[e.pitch%12]}${Math.floor(e.pitch/12)-1}, vélocité ${Math.round(e.velocity*100)}%`,
          title: `${gd[e.pitch%12]}${Math.floor(e.pitch/12)-1} · drag pour déplacer · poignée droite pour resize · molette pour vélocité`,
          className: `midi-note ${n?`selected`:``}`,
          style: {
            left: r,
            top: i,
            width: o,
            height: dd - 4,
            background: p?.color
          },
          onMouseDown: t => _(t, e),
          onKeyDown: t => {
            (t.key === `Enter` || t.key === ` `) && s(e.id, t.shiftKey)
          },
          onWheel: t => {
            n && (t.preventDefault(), l(e.id, {
              velocity: Math.max(.1, Math.min(1, e.velocity - t.deltaY / 1e3))
            }))
          },
          children: [(0, $.jsx)(`span`, {}), (0, $.jsxs)(`b`, {
            children: [gd[e.pitch % 12], Math.floor(e.pitch / 12) - 1]
          }), (0, $.jsx)(`i`, {
            style: {
              width: `${e.velocity*100}%`
            }
          }), (0, $.jsx)(`div`, {
            className: `note-resize-handle`,
            onMouseDown: t => v(t, e),
            title: `Drag pour changer la durée`
          })]
        }, e.id)
      }), (0, $.jsx)(`div`, {
        className: `playhead`,
        style: {
          left: d * t
        },
        children: (0, $.jsx)(`span`, {})
      })]
    })]
  })
}

function yd({
  value: e,
  min: t,
  max: n,
  step: r,
  label: i,
  display: a,
  onChange: o
}) {
  let s = -135 + (e - t) / (n - t) * 270;
  return (0, $.jsxs)(`label`, {
    className: `knob-control`,
    title: `${i} : ${a}`,
    children: [(0, $.jsx)(`div`, {
      className: `knob`,
      children: (0, $.jsx)(`i`, {
        style: {
          transform: `rotate(${s}deg)`
        }
      })
    }), (0, $.jsx)(`input`, {
      "aria-label": i,
      type: `range`,
      min: t,
      max: n,
      step: r,
      value: e,
      onChange: e => o(+e.target.value)
    }), (0, $.jsx)(`b`, {
      children: a
    }), (0, $.jsx)(`small`, {
      children: i
    })]
  })
}

function bd({
  label: e,
  value: t,
  onChange: n
}) {
  return (0, $.jsxs)(`label`, {
    className: `fader`,
    children: [(0, $.jsx)(`span`, {
      children: e
    }), (0, $.jsx)(`input`, {
      "aria-label": e,
      type: `range`,
      min: `0`,
      max: `1`,
      step: `0.01`,
      value: t,
      onChange: e => n(+e.target.value)
    }), (0, $.jsxs)(`em`, {
      children: [Math.round(t * 100), `%`]
    })]
  })
}(0, be.createRoot)(document.getElementById(`root`)).render((0, $.jsx)(S.StrictMode, {
  children: (0, $.jsx)(_d, {})
}));