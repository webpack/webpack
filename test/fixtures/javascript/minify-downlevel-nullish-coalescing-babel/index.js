// _shared/downlevel/nullish-coalescing.js compiled by Babel 7.29.21, preset-env 7.29.20 for ie 11.
var log = [];
var note = function note(value) {
  log.push(value);
  return value;
};
var pick = function pick(value) {
  if (value !== null && value !== void 0 ? value : false) return "set";
  return value !== null && value !== void 0 ? value : note("default");
};
for (var _i = 0, _arr = [0, "", false, null, undefined, "x"]; _i < _arr.length; _i++) {
  var _ref, _note, _value$length;
  var value = _arr[_i];
  var _a = {
      a: value
    },
    a = _a.a;
  console.log(pick(value), value !== null && value !== void 0 ? value : "d", (value !== null && value !== void 0 ? value : null) === null, !(value !== null && value !== void 0 ? value : true), (_ref = (_note = note(a)) !== null && _note !== void 0 ? _note : note("b")) !== null && _ref !== void 0 ? _ref : "c", ((_value$length = value === null || value === void 0 ? void 0 : value.length) !== null && _value$length !== void 0 ? _value$length : -1) + 1);
  value !== null && value !== void 0 ? value : note("unread");
}
console.log(JSON.stringify(log));