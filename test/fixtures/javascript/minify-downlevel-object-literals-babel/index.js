// _shared/downlevel/object-literals.js compiled by Babel 7.29.21, preset-env 7.29.20 for ie 11.
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineAccessor(e, r, n, t) { var c = { configurable: !0, enumerable: !0 }; return c[e] = t, Object.defineProperty(r, n, c); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
var log = [];
var key = function key(x) {
  log.push(x);
  return x;
};
var a = 1;
var base = {
  hi: function hi() {
    return "base" + this.v;
  }
};
var object = _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineAccessor("set", _defineAccessor("get", _defineProperty({
  a: a
}, key("k"), key("v")), key("g"), function () {
  return this.a;
}), "g", function (v) {
  this.a = v;
}), "method", function method() {
  return this.a;
}), "quoted-name", 2), "async", 3), "v", 7);
var child = {
  __proto__: base,
  v: 1,
  hi: function hi() {
    return "own" + this.v;
  }
};
object.g = 5;
console.log(JSON.stringify(object), object.method(), child.hi(), Object.keys(child).join(), log.join());