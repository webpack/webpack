// _shared/downlevel/destructuring.js compiled by Babel 7.29.21, preset-env 7.29.20 for ie 11.
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function _toArray(r) { return _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
var log = [];
var source = _defineProperty(_defineProperty({
  get a() {
    log.push("a");
    return undefined;
  },
  b: {
    c: [1, null, 3]
  }
}, "k" + 1, 5), "z", 0);
var _source$a = source.a,
  a = _source$a === void 0 ? log.push("default") : _source$a,
  _source$b$c = _toArray(source.b.c),
  first = _source$b$c[0],
  _source$b$c$ = _source$b$c[1],
  second = _source$b$c$ === void 0 ? 9 : _source$b$c$,
  others = _arrayLikeToArray(_source$b$c).slice(2),
  computed = source["k" + 1],
  remaining = _objectWithoutProperties(source, ["a", "b", "k" + 1].map(_toPropertyKey));
console.log(a, first, second, others, computed, JSON.stringify(remaining));
var x = 1,
  y = 2;
var _ref = [y, x];
x = _ref[0];
y = _ref[1];
var _x = {
  x: x + 1
};
x = _x.x;
var _x$q = _x.q;
y = _x$q === void 0 ? 7 : _x$q;
var target = {};
var _uv = "uv";
var _uv2 = _slicedToArray(_uv, 2);
target.p = _uv2[0];
target["r"] = _uv2[1];
console.log(x, y, JSON.stringify(target));
var closes = _defineProperty({}, Symbol.iterator, function () {
  return {
    next: function next() {
      return {
        done: false,
        value: 4
      };
    },
    return: function _return() {
      log.push("closed");
      return {};
    }
  };
});
var _closes2 = _slicedToArray(closes, 1),
  one = _closes2[0];
for (var _i = 0, _arr = [["m", {
    v: 1
  }], ["n"]]; _i < _arr.length; _i++) {
  var _arr$_i = _slicedToArray(_arr[_i], 2),
    key = _arr$_i[0],
    _arr$_i$ = _arr$_i[1],
    _arr$_i$2 = _arr$_i$ === void 0 ? {} : _arr$_i$,
    _arr$_i$2$v = _arr$_i$2.v,
    v = _arr$_i$2$v === void 0 ? "none" : _arr$_i$2$v;
  console.log(one, key, v);
}
try {
  var _ref2 = null,
    missing = _ref2.missing;
  console.log(missing);
} catch (error) {
  console.log(error instanceof TypeError);
}
console.log(log.join());