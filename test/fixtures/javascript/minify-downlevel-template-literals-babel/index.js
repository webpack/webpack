// _shared/downlevel/template-literals.js compiled by Babel 7.29.21, preset-env 7.29.20 for ie 11.
var _templateObject, _templateObject2, _templateObject3;
function _taggedTemplateLiteral(e, t) { return t || (t = e.slice(0)), Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(t) } })); }
var log = [];
var tag = function tag(strings) {
  log.push(Object.isFrozen(strings));
  for (var _len = arguments.length, values = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
    values[_key - 1] = arguments[_key];
  }
  return strings.raw.join("|") + values.join("+") + strings[0];
};
var name = "x";
var object = {
  toString: function toString() {
    return "string";
  },
  valueOf: function valueOf() {
    return "value";
  }
};
var same = function same() {
  return function (s) {
    return s;
  }(_templateObject || (_templateObject = _taggedTemplateLiteral(["a", ""])), name);
};
console.log("a".concat(1 + 1, "b").concat(name), "".concat(object), "".concat(name).concat(name), "line\n\t\"quoted\" 'single' `", tag(_templateObject2 || (_templateObject2 = _taggedTemplateLiteral(["one\n", "two", ""], ["one\\n", "two", ""])), name, 2), tag(_templateObject3 || (_templateObject3 = _taggedTemplateLiteral([""]))), same() === same(), log.join());
try {
  "".concat(Symbol("s"));
  console.log("none");
} catch (error) {
  console.log(error instanceof TypeError);
}