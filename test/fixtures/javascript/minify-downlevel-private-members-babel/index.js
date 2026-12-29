// _shared/downlevel/private-members.js compiled by Babel 7.29.21, preset-env 7.29.20 for ie 11.
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _classPrivateMethodInitSpec(e, a) { _checkPrivateRedeclaration(e, a), a.add(e); }
function _classPrivateFieldInitSpec(e, t, a) { _checkPrivateRedeclaration(e, t), t.set(e, a); }
function _checkPrivateRedeclaration(e, t) { if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object"); }
function _checkInRHS(e) { if (Object(e) !== e) throw TypeError("right-hand side of 'in' should be an object, got " + (null !== e ? _typeof(e) : "null")); return e; }
function _toSetter(t, e, n) { e || (e = []); var r = e.length++; return Object.defineProperty({}, "_", { set: function set(o) { e[r] = o, t.apply(n, e); } }); }
function _classPrivateGetter(s, r, a) { return a(_assertClassBrand(s, r)); }
function _classPrivateSetter(s, r, a, t) { return r(_assertClassBrand(s, a), t), t; }
function _classPrivateFieldSet(s, a, r) { return s.set(_assertClassBrand(s, a), r), r; }
function _classPrivateFieldGet(s, a) { return s.get(_assertClassBrand(s, a)); }
function _assertClassBrand(e, t, n) { if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n; throw new TypeError("Private element is not present on this object"); }
var Stack = function () {
  "use strict";

  var _items = new WeakMap();
  var _size = new WeakMap();
  var _Stack_brand = new WeakSet();
  function Stack() {
    var _Stack$made, _Stack$made2;
    _classCallCheck(this, Stack);
    _classPrivateMethodInitSpec(this, _Stack_brand);
    _classPrivateFieldInitSpec(this, _items, []);
    _classPrivateFieldInitSpec(this, _size, 0);
    _made._ = (_Stack$made = _made._, _Stack$made2 = _Stack$made++, _Stack$made), _Stack$made2;
  }
  _createClass(Stack, [{
    key: "push",
    value: function push(x) {
      var _this$size, _this$size2;
      _classPrivateFieldGet(_items, this).push(x);
      _classPrivateFieldSet(_size, this, (_this$size = _classPrivateFieldGet(_size, this), _this$size2 = _this$size++, _this$size)), _this$size2;
      return this;
    }
  }, {
    key: "last",
    value: function last() {
      _classPrivateSetter(_Stack_brand, _set_tail, this, _assertClassBrand(_Stack_brand, this, _twice).call(this, _classPrivateGetter(_Stack_brand, this, _get_tail)));
      _classPrivateFieldSet(_size, this, Math.pow(_classPrivateFieldGet(_size, this), 1));
      return _classPrivateGetter(_Stack_brand, this, _get_tail);
    }
  }, {
    key: "has",
    value: function has(other) {
      return _items.has(_checkInRHS(other));
    }
  }, {
    key: "peek",
    value: function peek(other) {
      var _classPrivateFieldGet2;
      return (_classPrivateFieldGet2 = _classPrivateFieldGet(_items, other)) === null || _classPrivateFieldGet2 === void 0 ? void 0 : _classPrivateFieldGet2[0];
    }
  }, {
    key: "ensure",
    value: function ensure() {
      var _classPrivateFieldGet3;
      (_classPrivateFieldGet3 = _classPrivateFieldGet(_items, this)) !== null && _classPrivateFieldGet3 !== void 0 ? _classPrivateFieldGet3 : _classPrivateFieldSet(_items, this, []);
      var _ref = [_classPrivateFieldGet(_items, this).length];
      _toSetter(_classPrivateFieldSet, [_size, this])._ = _ref[0];
      return _classPrivateFieldGet(_size, this);
    }
  }], [{
    key: "count",
    value: function count() {
      return _made._;
    }
  }]);
  function _get_tail(_this) {
    return _classPrivateFieldGet(_items, _this)[_classPrivateFieldGet(_size, _this) - 1];
  }
  function _set_tail(_this2, v) {
    _classPrivateFieldGet(_items, _this2)[_classPrivateFieldGet(_size, _this2) - 1] = v;
  }
  function _twice(x) {
    return x * 2;
  }
  var _made = {
    _: 0
  };
  return Stack;
}();
var stack = new Stack().push(1).push(4);
console.log(stack.last(), stack.has(stack), stack.has({}), stack.peek(stack), stack.ensure(), Stack.count());
try {
  stack.peek({});
  console.log("none");
} catch (error) {
  console.log(error instanceof TypeError);
}
console.log(Object.keys(stack).length);