// _shared/downlevel/generators.js compiled by TypeScript 5.9.3, target es5.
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
var log = [];
function inner(n) { var got, e_1; return __generator(this, function (_a) {
    switch (_a.label) {
        case 0:
            _a.trys.push([0, 3, 5, 6]);
            return [4 /*yield*/, n];
        case 1:
            got = _a.sent();
            log.push("got" + got);
            return [5 /*yield**/, __values([n + 1, n + 2])];
        case 2:
            _a.sent();
            return [2 /*return*/, "done"];
        case 3:
            e_1 = _a.sent();
            log.push("caught" + e_1);
            return [4 /*yield*/, "recovered"];
        case 4:
            _a.sent();
            return [3 /*break*/, 6];
        case 5:
            log.push("finally");
            return [7 /*endfinally*/];
        case 6: return [2 /*return*/];
    }
}); }
function outer() { var result, i, _a; return __generator(this, function (_b) {
    switch (_b.label) {
        case 0: return [5 /*yield**/, __values(inner(1))];
        case 1:
            result = _b.sent();
            if (!(result === "done")) return [3 /*break*/, 3];
            return [4 /*yield*/, result];
        case 2:
            _b.sent();
            _b.label = 3;
        case 3:
            i = 0;
            _b.label = 4;
        case 4:
            if (!(i < 3)) return [3 /*break*/, 7];
            if (i === 1)
                return [3 /*break*/, 6];
            return [4 /*yield*/, i];
        case 5:
            _b.sent();
            _b.label = 6;
        case 6:
            i++;
            return [3 /*break*/, 4];
        case 7: return [4 /*yield*/, "ask"];
        case 8:
            _a = _b.sent();
            switch (_a) {
                case "a": return [3 /*break*/, 9];
            }
            return [3 /*break*/, 10];
        case 9: return [2 /*return*/, "A"];
        case 10: return [5 /*yield**/, __values(arguments)];
        case 11:
            _b.sent();
            _b.label = 12;
        case 12: return [2 /*return*/];
    }
}); }
var run = function (send) { var it = outer(7, 8), out = []; var step = it.next(); while (!step.done) {
    out.push(step.value);
    step = it.next(send);
} return out.concat(step.value).join(); };
console.log(run("a"), run("b"));
var it = inner(5);
it.next();
console.log(it.throw("x").value, JSON.stringify(it.return("r")), it.next().done);
var object = { each: function () { return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, this.v];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    }); }, v: 3 };
console.log(__spreadArray([], __read(object.each()), false).join(), log.join());
