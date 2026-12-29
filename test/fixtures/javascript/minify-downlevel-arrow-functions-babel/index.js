// _shared/downlevel/arrow-functions.js compiled by Babel 7.29.21, preset-env 7.29.20 for ie 11.
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
var Counter = function () {
  "use strict";

  function Counter() {
    _classCallCheck(this, Counter);
    this.n = 1;
  }
  return _createClass(Counter, [{
    key: "read",
    value: function read() {
      var _this = this;
      return [1, 2].map(function (x) {
        return x + _this.n;
      });
    }
  }, {
    key: "later",
    value: function later() {
      var _this2 = this;
      return function () {
        return function () {
          return _this2.n++;
        };
      };
    }
  }]);
}();
function args() {
  var _arguments = arguments;
  return function () {
    return _arguments.length + arguments.length;
  }(1, 2, 3);
}
var counter = new Counter();
var later = counter.later();
later()();
console.log(counter.read(), args("a"), later()(), counter.n);
var make = function make(a) {
  var b = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : a;
  return {
    a: a,
    b: b
  };
};
console.log(JSON.stringify(make(1)), function (x) {
  if (x) return "t";
}(0));
function outer() {
  var _this3 = this;
  return function () {
    "nested";

    return function () {
      return _this3;
    }();
  }();
}
console.log(outer.call("s") == "s");