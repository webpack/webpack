// _shared/downlevel/destructuring.js compiled by TypeScript 5.9.3, target es5.
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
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
var _a, _b, _c, _d, _e, _f, e_1, _g;
var log = [];
var source = (_a = { get a() { log.push("a"); return undefined; }, b: { c: [1, null, 3] } }, _a["k" + 1] = 5, _a.z = 0, _a);
var _h = source, _j = _h.a, a = _j === void 0 ? log.push("default") : _j, _k = __read(_h.b.c), first = _k[0], _l = _k[1], second = _l === void 0 ? 9 : _l, others = _k.slice(2), _m = "k" + 1, computed = _h[_m], remaining = __rest(_h, ["a", "b", typeof _m === "symbol" ? _m : _m + ""]);
console.log(a, first, second, others, computed, JSON.stringify(remaining));
var x = 1, y = 2;
_b = __read([y, x], 2), x = _b[0], y = _b[1];
(_c = { x: x + 1 }, x = _c.x, _d = _c.q, y = _d === void 0 ? 7 : _d);
var target = {};
_e = __read("uv", 2), target.p = _e[0], target["r"] = _e[1];
console.log(x, y, JSON.stringify(target));
var closes = (_f = {}, _f[Symbol.iterator] = function () { return ({ next: function () { return ({ done: false, value: 4 }); }, return: function () { log.push("closed"); return {}; } }); }, _f);
var _o = __read(closes, 1), one = _o[0];
try {
    for (var _p = __values([["m", { v: 1 }], ["n"]]), _q = _p.next(); !_q.done; _q = _p.next()) {
        var _r = __read(_q.value, 2), key = _r[0], _s = _r[1], _t = _s === void 0 ? {} : _s, _u = _t.v, v = _u === void 0 ? "none" : _u;
        console.log(one, key, v);
    }
}
catch (e_1_1) { e_1 = { error: e_1_1 }; }
finally {
    try {
        if (_q && !_q.done && (_g = _p.return)) _g.call(_p);
    }
    finally { if (e_1) throw e_1.error; }
}
try {
    var missing = null.missing;
    console.log(missing);
}
catch (error) {
    console.log(error instanceof TypeError);
}
console.log(log.join());
