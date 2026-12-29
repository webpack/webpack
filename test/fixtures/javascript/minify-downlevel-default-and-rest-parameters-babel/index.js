// _shared/downlevel/default-and-rest-parameters.js compiled by Babel 7.29.21, preset-env 7.29.20 for ie 11.
var _excluded = ["b"];
function _toArray(r) { return _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
var log = [];
var next = function next(x) {
  log.push(x);
  return x;
};
function defaults() {
  var a = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : next(1);
  var _ref = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {},
    _ref$b = _ref.b,
    b = _ref$b === void 0 ? next(2) : _ref$b,
    others = _objectWithoutProperties(_ref, _excluded);
  var _ref2 = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : [],
    _ref3 = _toArray(_ref2),
    _ref3$ = _ref3[0],
    c = _ref3$ === void 0 ? a : _ref3$,
    tail = _arrayLikeToArray(_ref3).slice(1);
  for (var _len = arguments.length, rest = new Array(_len > 3 ? _len - 3 : 0), _key = 3; _key < _len; _key++) {
    rest[_key - 3] = arguments[_key];
  }
  return [a, b, others, c, tail, rest];
}
console.log(JSON.stringify([defaults(), defaults(undefined, {
  b: null,
  d: 4
}, [undefined, 5, 6], 7, 8), defaults(null, {
  b: 0
}, [9])]));
var early = function early(a) {
  var b = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : a ? "set" : "unset";
  if (b === "unset") return a;
  return b;
};
console.log(early(0), early(1), early(0, "x"), log.join());
function shadow(x) {
  var y = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : function () {
    return x;
  };
  return function (x) {
    var x = 2;
    return [x, y()];
  }(x);
}
console.log(shadow(1).join());