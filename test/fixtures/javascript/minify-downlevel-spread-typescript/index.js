// _shared/downlevel/spread.js compiled by TypeScript 5.9.3, target es5.
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _a;
var log = [];
var iterable = (_a = {}, _a[Symbol.iterator] = function () { return __generator(this, function (_a) {
    switch (_a.label) {
        case 0:
            log.push("start");
            return [4 /*yield*/, 1];
        case 1:
            _a.sent();
            return [4 /*yield*/, 2];
        case 2:
            _a.sent();
            log.push("end");
            return [2 /*return*/];
    }
}); }, _a);
var holder = { base: 10, add: function () {
        var values = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            values[_i] = arguments[_i];
        }
        return values.reduce(function (a, b) { return a + b; }, this.base);
    } };
var Point = /** @class */ (function () {
    function Point() {
        var at = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            at[_i] = arguments[_i];
        }
        this.at = at;
    }
    return Point;
}());
var list = [3, , 4];
console.log(__spreadArray(__spreadArray([0], __read(iterable), false), __read(list), false).length, JSON.stringify(__spreadArray(__spreadArray(__spreadArray([], __read(list), false), __read("ab"), false), __read(new Set([1, 1])), false)), Math.max.apply(Math, __spreadArray(__spreadArray([], __read(iterable), false), [0], false)), holder.add.apply(holder, __spreadArray(__spreadArray([], __read(iterable), false), [5], false)), new (Point.bind.apply(Point, __spreadArray(__spreadArray([void 0], __read(list), false), [1], false)))().at.length);
var getter = { get g() { log.push("g"); return 1; }, __proto__: { hidden: 1 } };
console.log(JSON.stringify(__assign(__assign(__assign(__assign(__assign({ a: 0 }, getter), null), (list.length > 5 && { never: 1 })), { a: 2 }), "hi")), log.join());
