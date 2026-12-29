// _shared/downlevel/async-generators.js compiled by TypeScript 5.9.3, target es5.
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
var __await = (this && this.__await) || function (v) { return this instanceof __await ? (this.v = v, this) : new __await(v); }
var __asyncGenerator = (this && this.__asyncGenerator) || function (thisArg, _arguments, generator) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var g = generator.apply(thisArg, _arguments || []), i, q = [];
    return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function () { return this; }, i;
    function awaitReturn(f) { return function (v) { return Promise.resolve(v).then(f, reject); }; }
    function verb(n, f) { if (g[n]) { i[n] = function (v) { return new Promise(function (a, b) { q.push([n, v, a, b]) > 1 || resume(n, v); }); }; if (f) i[n] = f(i[n]); } }
    function resume(n, v) { try { step(g[n](v)); } catch (e) { settle(q[0][3], e); } }
    function step(r) { r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r); }
    function fulfill(value) { resume("next", value); }
    function reject(value) { resume("throw", value); }
    function settle(f, v) { if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]); }
};
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
};
var __asyncDelegator = (this && this.__asyncDelegator) || function (o) {
    var i, p;
    return i = {}, verb("next"), verb("throw", function (e) { throw e; }), verb("return"), i[Symbol.iterator] = function () { return this; }, i;
    function verb(n, f) { i[n] = o[n] ? function (v) { return (p = !p) ? { value: __await(o[n](v)), done: false } : f ? f(v) : v; } : f; }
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
function source(n) { return __asyncGenerator(this, arguments, function source_1() { var i, sent; return __generator(this, function (_a) {
    switch (_a.label) {
        case 0:
            _a.trys.push([0, , 7, 8]);
            i = 0;
            _a.label = 1;
        case 1:
            if (!(i < n)) return [3 /*break*/, 6];
            return [4 /*yield*/, __await(Promise.resolve(i))];
        case 2: return [4 /*yield*/, __await.apply(void 0, [_a.sent()])];
        case 3: return [4 /*yield*/, _a.sent()];
        case 4:
            sent = _a.sent();
            if (sent)
                log.push(sent);
            _a.label = 5;
        case 5:
            i++;
            return [3 /*break*/, 1];
        case 6: return [3 /*break*/, 8];
        case 7:
            log.push("closed" + n);
            return [7 /*endfinally*/];
        case 8: return [2 /*return*/];
    }
}); }); }
function outer() { return __asyncGenerator(this, arguments, function outer_1() { return __generator(this, function (_a) {
    switch (_a.label) {
        case 0: return [5 /*yield**/, __values(__asyncDelegator(__asyncValues(source(2))))];
        case 1: return [4 /*yield*/, __await.apply(void 0, [_a.sent()])];
        case 2:
            _a.sent();
            return [4 /*yield*/, __await("last")];
        case 3: return [4 /*yield*/, _a.sent()];
        case 4:
            _a.sent();
            return [2 /*return*/];
    }
}); }); }
(function () { return __awaiter(void 0, void 0, void 0, function () { var found, _a, _b, _c, x, e_1_1, _d, _e, _f, x, e_2_1, _g, _h, _j, x, e_3_1, it, _k, _l, _m, x, e_4_1, error_1; var _o, e_1, _p, _q, _r, e_2, _s, _t, _u, e_3, _v, _w, _x, e_4, _y, _z; return __generator(this, function (_0) {
    switch (_0.label) {
        case 0:
            found = [];
            _0.label = 1;
        case 1:
            _0.trys.push([1, 6, 7, 12]);
            _a = true, _b = __asyncValues(outer());
            _0.label = 2;
        case 2: return [4 /*yield*/, _b.next()];
        case 3:
            if (!(_c = _0.sent(), _o = _c.done, !_o)) return [3 /*break*/, 5];
            _q = _c.value;
            _a = false;
            x = _q;
            found.push(x);
            _0.label = 4;
        case 4:
            _a = true;
            return [3 /*break*/, 2];
        case 5: return [3 /*break*/, 12];
        case 6:
            e_1_1 = _0.sent();
            e_1 = { error: e_1_1 };
            return [3 /*break*/, 12];
        case 7:
            _0.trys.push([7, , 10, 11]);
            if (!(!_a && !_o && (_p = _b.return))) return [3 /*break*/, 9];
            return [4 /*yield*/, _p.call(_b)];
        case 8:
            _0.sent();
            _0.label = 9;
        case 9: return [3 /*break*/, 11];
        case 10:
            if (e_1) throw e_1.error;
            return [7 /*endfinally*/];
        case 11: return [7 /*endfinally*/];
        case 12:
            _0.trys.push([12, 17, 18, 23]);
            _d = true, _e = __asyncValues(source(5));
            _0.label = 13;
        case 13: return [4 /*yield*/, _e.next()];
        case 14:
            if (!(_f = _0.sent(), _r = _f.done, !_r)) return [3 /*break*/, 16];
            _t = _f.value;
            _d = false;
            x = _t;
            if (x === 1)
                return [3 /*break*/, 15];
            if (x > 2)
                return [3 /*break*/, 16];
            found.push(x);
            _0.label = 15;
        case 15:
            _d = true;
            return [3 /*break*/, 13];
        case 16: return [3 /*break*/, 23];
        case 17:
            e_2_1 = _0.sent();
            e_2 = { error: e_2_1 };
            return [3 /*break*/, 23];
        case 18:
            _0.trys.push([18, , 21, 22]);
            if (!(!_d && !_r && (_s = _e.return))) return [3 /*break*/, 20];
            return [4 /*yield*/, _s.call(_e)];
        case 19:
            _0.sent();
            _0.label = 20;
        case 20: return [3 /*break*/, 22];
        case 21:
            if (e_2) throw e_2.error;
            return [7 /*endfinally*/];
        case 22: return [7 /*endfinally*/];
        case 23:
            _0.trys.push([23, 28, 29, 34]);
            _g = true, _h = __asyncValues([Promise.resolve("p"), "q"]);
            _0.label = 24;
        case 24: return [4 /*yield*/, _h.next()];
        case 25:
            if (!(_j = _0.sent(), _u = _j.done, !_u)) return [3 /*break*/, 27];
            _w = _j.value;
            _g = false;
            x = _w;
            found.push(x);
            _0.label = 26;
        case 26:
            _g = true;
            return [3 /*break*/, 24];
        case 27: return [3 /*break*/, 34];
        case 28:
            e_3_1 = _0.sent();
            e_3 = { error: e_3_1 };
            return [3 /*break*/, 34];
        case 29:
            _0.trys.push([29, , 32, 33]);
            if (!(!_g && !_u && (_v = _h.return))) return [3 /*break*/, 31];
            return [4 /*yield*/, _v.call(_h)];
        case 30:
            _0.sent();
            _0.label = 31;
        case 31: return [3 /*break*/, 33];
        case 32:
            if (e_3) throw e_3.error;
            return [7 /*endfinally*/];
        case 33: return [7 /*endfinally*/];
        case 34:
            it = source(3);
            return [4 /*yield*/, it.next()];
        case 35:
            _0.sent();
            return [4 /*yield*/, it.next("sent")];
        case 36:
            _0.sent();
            return [4 /*yield*/, it.return()];
        case 37:
            _0.sent();
            _0.label = 38;
        case 38:
            _0.trys.push([38, 51, , 52]);
            _0.label = 39;
        case 39:
            _0.trys.push([39, 44, 45, 50]);
            _k = true, _l = __asyncValues(source(1));
            _0.label = 40;
        case 40: return [4 /*yield*/, _l.next()];
        case 41:
            if (!(_m = _0.sent(), _x = _m.done, !_x)) return [3 /*break*/, 43];
            _z = _m.value;
            _k = false;
            x = _z;
            throw new Error("t" + x);
        case 42:
            _k = true;
            return [3 /*break*/, 40];
        case 43: return [3 /*break*/, 50];
        case 44:
            e_4_1 = _0.sent();
            e_4 = { error: e_4_1 };
            return [3 /*break*/, 50];
        case 45:
            _0.trys.push([45, , 48, 49]);
            if (!(!_k && !_x && (_y = _l.return))) return [3 /*break*/, 47];
            return [4 /*yield*/, _y.call(_l)];
        case 46:
            _0.sent();
            _0.label = 47;
        case 47: return [3 /*break*/, 49];
        case 48:
            if (e_4) throw e_4.error;
            return [7 /*endfinally*/];
        case 49: return [7 /*endfinally*/];
        case 50: return [3 /*break*/, 52];
        case 51:
            error_1 = _0.sent();
            found.push(error_1.message);
            return [3 /*break*/, 52];
        case 52:
            console.log(found.join(), log.join());
            return [2 /*return*/];
    }
}); }); })();
