// _shared/downlevel/optional-chaining.js compiled by TypeScript 5.9.3, target es5.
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
var _b, _c, _d, _e, _f, _g;
var log = [];
var target = { n: 0, deep: { list: [1, 2], call: function (x) { log.push(x); return this === target.deep; } }, get got() { log.push("get"); return this.deep; } };
try {
    for (var _h = __values([target, null, undefined, { deep: null }]), _j = _h.next(); !_j.done; _j = _h.next()) {
        var value = _j.value;
        var key = "deep";
        if ((_c = (_b = value === null || value === void 0 ? void 0 : value.deep) === null || _b === void 0 ? void 0 : _b.call) === null || _c === void 0 ? void 0 : _c.call(_b, "tested"))
            log.push("then");
        else
            log.push("else");
        (_d = value === null || value === void 0 ? void 0 : value.got) === null || _d === void 0 ? void 0 : _d.call("unread");
        log.push((_f = (_e = value === null || value === void 0 ? void 0 : value[key]) === null || _e === void 0 ? void 0 : _e.list) === null || _f === void 0 ? void 0 : _f[1], value === null || value === void 0 ? true : delete value.n, typeof (value === null || value === void 0 ? void 0 : value.deep), !(value === null || value === void 0 ? void 0 : value.deep), (_g = (value === null || value === void 0 ? void 0 : value.deep)) === null || _g === void 0 ? void 0 : _g.list.length);
    }
}
catch (e_1_1) { e_1 = { error: e_1_1 }; }
finally {
    try {
        if (_j && !_j.done && (_a = _h.return)) _a.call(_h);
    }
    finally { if (e_1) throw e_1.error; }
}
var early = function (value) { var _a, _b; if ((_a = value === null || value === void 0 ? void 0 : value.deep) === null || _a === void 0 ? void 0 : _a.list)
    return "early"; (_b = value === null || value === void 0 ? void 0 : value.missing) === null || _b === void 0 ? void 0 : _b.call(value, log.push("never")); return "late"; };
console.log(early(target), early(null), JSON.stringify(log));
