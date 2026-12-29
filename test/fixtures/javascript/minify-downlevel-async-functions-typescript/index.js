// _shared/downlevel/async-functions.js compiled by TypeScript 5.9.3, target es5.
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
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
var wait = function (x, fail) { return Promise.resolve().then(function () { if (fail)
    throw new Error(x); return x; }); };
function main(a) {
    var arguments_1 = arguments;
    return __awaiter(this, void 0, void 0, function () {
        var first, error_1, _a, _b, _c, _d, x, _e, _f, _g, _h, e_1_1;
        var e_1, _j;
        return __generator(this, function (_k) {
            switch (_k.label) {
                case 0:
                    log.push("start");
                    return [4 /*yield*/, wait("one")];
                case 1:
                    first = _k.sent();
                    if (first !== "one")
                        return [2 /*return*/, "never"];
                    _k.label = 2;
                case 2:
                    _k.trys.push([2, 4, 5, 7]);
                    return [4 /*yield*/, wait("two", true)];
                case 3:
                    _k.sent();
                    log.push("missed");
                    return [3 /*break*/, 7];
                case 4:
                    error_1 = _k.sent();
                    log.push(error_1.message);
                    return [3 /*break*/, 7];
                case 5:
                    _b = (_a = log).push;
                    return [4 /*yield*/, wait("finally")];
                case 6:
                    _b.apply(_a, [_k.sent()]);
                    return [7 /*endfinally*/];
                case 7:
                    _k.trys.push([7, 14, 15, 16]);
                    _c = __values([1, 2]), _d = _c.next();
                    _k.label = 8;
                case 8:
                    if (!!_d.done) return [3 /*break*/, 13];
                    x = _d.value;
                    _e = x === 2;
                    if (!_e) return [3 /*break*/, 10];
                    return [4 /*yield*/, wait(x)];
                case 9:
                    _e = (_k.sent());
                    _k.label = 10;
                case 10:
                    if (_e)
                        return [3 /*break*/, 13];
                    _g = (_f = log).push;
                    _h = x;
                    return [4 /*yield*/, x];
                case 11:
                    _g.apply(_f, [_h + (_k.sent())]);
                    _k.label = 12;
                case 12:
                    _d = _c.next();
                    return [3 /*break*/, 8];
                case 13: return [3 /*break*/, 16];
                case 14:
                    e_1_1 = _k.sent();
                    e_1 = { error: e_1_1 };
                    return [3 /*break*/, 16];
                case 15:
                    try {
                        if (_d && !_d.done && (_j = _c.return)) _j.call(_c);
                    }
                    finally { if (e_1) throw e_1.error; }
                    return [7 /*endfinally*/];
                case 16: return [4 /*yield*/, wait(arguments_1.length)];
                case 17: return [2 /*return*/, (_k.sent()) + a];
            }
        });
    });
}
var object = { v: 4, read: function () {
        return __awaiter(this, void 0, void 0, function () {
            var inner;
            var _this = this;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        inner = function () { return __awaiter(_this, void 0, void 0, function () { var _a; return __generator(this, function (_b) {
                            switch (_b.label) {
                                case 0: return [4 /*yield*/, wait(this.v)];
                                case 1: return [2 /*return*/, (_a = (_b.sent())) === null || _a === void 0 ? void 0 : _a.toFixed(1)];
                            }
                        }); }); };
                        return [4 /*yield*/, inner()];
                    case 1: return [2 /*return*/, (_a = (_b.sent())) !== null && _a !== void 0 ? _a : "none"];
                }
            });
        });
    } };
main(10).then(function (value) { log.push(value); return object.read(); }).then(function (value) { console.log(value, log.join()); return Promise.all([wait("x", true).catch(function (e) { return e.message; }), (function () { return __awaiter(void 0, void 0, void 0, function () { return __generator(this, function (_a) {
        throw 5;
    }); }); })().catch(function (e) { return e; })]); }).then(function (all) { return console.log(all.join()); });
log.push("sync");
