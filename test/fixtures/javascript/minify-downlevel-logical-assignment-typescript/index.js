// _shared/downlevel/logical-assignment.js compiled by TypeScript 5.9.3, target es5.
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
var _e, _f, _g;
var log = [];
var box = { get v() { log.push("get"); return this.x; }, set v(y) { log.push("set" + y); this.x = y; } };
var of = function () { log.push("of"); return box; };
try {
    for (var _h = __values([null, 0, 1]), _j = _h.next(); !_j.done; _j = _h.next()) {
        var start = _j.value;
        box.x = start;
        (_b = (_e = of()).v) !== null && _b !== void 0 ? _b : (_e.v = "n");
        console.log(box.x);
        box.x = start;
        (_f = of())["v"] || (_f["v"] = "o");
        console.log(box.x);
        box.x = start;
        (_g = of()).v && (_g.v = "a");
        console.log(box.x);
        var local = start;
        local !== null && local !== void 0 ? local : (local = log.push("local"));
        local || (local = "or");
        local && (local = local + 1);
        if (local !== null && local !== void 0 ? local : (local = 0))
            console.log(local);
        console.log((_d = ((_c = box.y) !== null && _c !== void 0 ? _c : (box.y = start))) !== null && _d !== void 0 ? _d : "none");
    }
}
catch (e_1_1) { e_1 = { error: e_1_1 }; }
finally {
    try {
        if (_j && !_j.done && (_a = _h.return)) _a.call(_h);
    }
    finally { if (e_1) throw e_1.error; }
}
console.log(log.join());
