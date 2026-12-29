// _shared/downlevel/optional-chaining.js compiled by Babel 7.29.21, preset-env 7.29.20 for ie 11.
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var log = [];
var target = {
  n: 0,
  deep: {
    list: [1, 2],
    call: function call(x) {
      log.push(x);
      return this === target.deep;
    }
  },
  get got() {
    log.push("get");
    return this.deep;
  }
};
for (var _i = 0, _arr = [target, null, undefined, {
    deep: null
  }]; _i < _arr.length; _i++) {
  var _value$deep, _value$deep$call, _value$got, _value$key, _value$deep2;
  var value = _arr[_i];
  var key = "deep";
  if (value !== null && value !== void 0 && (_value$deep = value.deep) !== null && _value$deep !== void 0 && (_value$deep$call = _value$deep.call) !== null && _value$deep$call !== void 0 && _value$deep$call.call(_value$deep, "tested")) log.push("then");else log.push("else");
  value === null || value === void 0 || (_value$got = value.got) === null || _value$got === void 0 || _value$got.call("unread");
  log.push(value === null || value === void 0 || (_value$key = value[key]) === null || _value$key === void 0 || (_value$key = _value$key.list) === null || _value$key === void 0 ? void 0 : _value$key[1], value === null || value === void 0 || delete value.n, _typeof(value === null || value === void 0 ? void 0 : value.deep), !(value !== null && value !== void 0 && value.deep), value === null || value === void 0 || (_value$deep2 = value.deep) === null || _value$deep2 === void 0 ? void 0 : _value$deep2.list.length);
}
var early = function early(value) {
  var _value$deep3, _value$missing;
  if (value !== null && value !== void 0 && (_value$deep3 = value.deep) !== null && _value$deep3 !== void 0 && _value$deep3.list) return "early";
  value === null || value === void 0 || (_value$missing = value.missing) === null || _value$missing === void 0 || _value$missing.call(value, log.push("never"));
  return "late";
};
console.log(early(target), early(null), JSON.stringify(log));