// _shared/downlevel/optional-chaining.js compiled by swc 1.15.47, target es5.
function _type_of(obj) {
    "@swc/helpers - typeof";
    return obj && typeof Symbol !== "undefined" && obj.constructor === Symbol ? "symbol" : typeof obj;
}
var log = [];
var target = {
    n: 0,
    deep: {
        list: [
            1,
            2
        ],
        call: function call(x) {
            log.push(x);
            return this === target.deep;
        }
    },
    get got () {
        log.push("get");
        return this.deep;
    }
};
for(var _i = 0, _iter = [
    target,
    null,
    undefined,
    {
        deep: null
    }
]; _i < _iter.length; _i++){
    var value = _iter[_i];
    var _value_deep_call, _value_deep, _value_got, _value_key_list, _value_key, _value_deep1;
    var key = "deep";
    if (value === null || value === void 0 ? void 0 : (_value_deep = value.deep) === null || _value_deep === void 0 ? void 0 : (_value_deep_call = _value_deep.call) === null || _value_deep_call === void 0 ? void 0 : _value_deep_call.call(_value_deep, "tested")) log.push("then");
    else log.push("else");
    value === null || value === void 0 ? void 0 : (_value_got = value.got) === null || _value_got === void 0 ? void 0 : _value_got.call("unread");
    log.push(value === null || value === void 0 ? void 0 : (_value_key = value[key]) === null || _value_key === void 0 ? void 0 : (_value_key_list = _value_key.list) === null || _value_key_list === void 0 ? void 0 : _value_key_list[1], value === null || value === void 0 ? true : delete value.n, _type_of(value === null || value === void 0 ? void 0 : value.deep), !(value === null || value === void 0 ? void 0 : value.deep), value === null || value === void 0 ? void 0 : (_value_deep1 = value.deep) === null || _value_deep1 === void 0 ? void 0 : _value_deep1.list.length);
}
var early = function early(value) {
    var _value_deep, _value_missing;
    if (value === null || value === void 0 ? void 0 : (_value_deep = value.deep) === null || _value_deep === void 0 ? void 0 : _value_deep.list) return "early";
    value === null || value === void 0 ? void 0 : (_value_missing = value.missing) === null || _value_missing === void 0 ? void 0 : _value_missing.call(value, log.push("never"));
    return "late";
};
console.log(early(target), early(null), JSON.stringify(log));
