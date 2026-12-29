// _shared/downlevel/default-and-rest-parameters.js compiled by TypeScript 5.9.3, target es5.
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
var log = [];
var next = function (x) { log.push(x); return x; };
function defaults(a, _a, _b) {
    if (a === void 0) { a = next(1); }
    if (_a === void 0) { _a = {}; }
    var rest = [];
    for (var _i = 3; _i < arguments.length; _i++) {
        rest[_i - 3] = arguments[_i];
    }
    var _c = _a.b, b = _c === void 0 ? next(2) : _c, others = __rest(_a, ["b"]);
    var _d = _b === void 0 ? [] : _b, _e = __read(_d), _f = _e[0], c = _f === void 0 ? a : _f, tail = _e.slice(1);
    return [a, b, others, c, tail, rest];
}
console.log(JSON.stringify([defaults(), defaults(undefined, { b: null, d: 4 }, [undefined, 5, 6], 7, 8), defaults(null, { b: 0 }, [9])]));
var early = function (a, b) {
    if (b === void 0) { b = a ? "set" : "unset"; }
    if (b === "unset")
        return a;
    return b;
};
console.log(early(0), early(1), early(0, "x"), log.join());
function shadow(x, y) {
    if (y === void 0) { y = function () { return x; }; }
    var x = 2;
    return [x, y()];
}
console.log(shadow(1).join());
