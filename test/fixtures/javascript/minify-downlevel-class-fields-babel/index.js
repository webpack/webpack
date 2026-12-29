// _shared/downlevel/class-fields.js compiled by Babel 7.29.21, preset-env 7.29.20 for ie 11.
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var _note;
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
var log = [];
var note = function note(x) {
  log.push(x);
  return x;
};
var Base = function (_Base) {
  "use strict";

  _note = note("key");
  var Base = _createClass(function Base() {
    var _this = this;
    _classCallCheck(this, Base);
    _defineProperty(this, "a", note("a"));
    _defineProperty(this, _note, 1);
    _defineProperty(this, "arrow", function () {
      return _this.a;
    });
  });
  _Base = Base;
  _defineProperty(Base, "s", note("static"));
  (function () {
    _Base.block = _Base.s + "block";
    note("block");
  })();
  return Base;
}();
var Child = function (_Base2) {
  "use strict";

  function Child(x) {
    var _this2;
    _classCallCheck(this, Child);
    note("before");
    _this2 = _callSuper(this, Child);
    _defineProperty(_this2, "b", _this2.a + "b");
    _defineProperty(_this2, "a", undefined);
    note("after");
    _this2.x = x;
    return _this2;
  }
  _inherits(Child, _Base2);
  return _createClass(Child);
}(Base);
var child = new Child(5);
console.log(Object.keys(child).join(), child.b, child.a, child.arrow.call(null), Base.block, log.join());
var Setter = function () {
  "use strict";

  function Setter() {
    _classCallCheck(this, Setter);
  }
  return _createClass(Setter, [{
    key: "v",
    set: function set(x) {
      log.push("setter");
    }
  }]);
}();
var Defines = function (_Setter) {
  "use strict";

  function Defines() {
    var _this3;
    _classCallCheck(this, Defines);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this3 = _callSuper(this, Defines, [].concat(args));
    _defineProperty(_this3, "v", 1);
    return _this3;
  }
  _inherits(Defines, _Setter);
  return _createClass(Defines);
}(Setter);
console.log(Object.keys(new Defines()).join(), Child.s);