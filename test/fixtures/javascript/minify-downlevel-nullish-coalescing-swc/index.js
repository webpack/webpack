// _shared/downlevel/nullish-coalescing.js compiled by swc 1.15.47, target es5.
var log = [];
var note = function note(value) {
    log.push(value);
    return value;
};
var pick = function pick(value) {
    if (value !== null && value !== void 0 ? value : false) return "set";
    return value !== null && value !== void 0 ? value : note("default");
};
for(var _i = 0, _iter = [
    0,
    "",
    false,
    null,
    undefined,
    "x"
]; _i < _iter.length; _i++){
    var value = _iter[_i];
    var _ref, _note, _ref1;
    var a = {
        a: value
    }.a;
    console.log(pick(value), value !== null && value !== void 0 ? value : "d", (value !== null && value !== void 0 ? value : null) === null, !(value !== null && value !== void 0 ? value : true), (_ref = (_note = note(a)) !== null && _note !== void 0 ? _note : note("b")) !== null && _ref !== void 0 ? _ref : "c", ((_ref1 = value === null || value === void 0 ? void 0 : value.length) !== null && _ref1 !== void 0 ? _ref1 : -1) + 1);
    value !== null && value !== void 0 ? value : note("unread");
}
console.log(JSON.stringify(log));
