// _shared/downlevel/nullish-coalescing.js compiled by TypeScript 5.9.3, target es5.
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
var e_1, _a;
var _b, _c, _d;
var log = [];
var note = function (value) { log.push(value); return value; };
var pick = function (value) { if (value !== null && value !== void 0 ? value : false)
    return "set"; return value !== null && value !== void 0 ? value : note("default"); };
try {
    for (var _e = __values([0, "", false, null, undefined, "x"]), _f = _e.next(); !_f.done; _f = _e.next()) {
        var value = _f.value;
        var a = { a: value }.a;
        console.log(pick(value), value !== null && value !== void 0 ? value : "d", (value !== null && value !== void 0 ? value : null) === null, !(value !== null && value !== void 0 ? value : true), (_c = (_b = note(a)) !== null && _b !== void 0 ? _b : note("b")) !== null && _c !== void 0 ? _c : "c", ((_d = value === null || value === void 0 ? void 0 : value.length) !== null && _d !== void 0 ? _d : -1) + 1);
        value !== null && value !== void 0 ? value : note("unread");
    }
}
catch (e_1_1) { e_1 = { error: e_1_1 }; }
finally {
    try {
        if (_f && !_f.done && (_a = _e.return)) _a.call(_e);
    }
    finally { if (e_1) throw e_1.error; }
}
console.log(JSON.stringify(log));
