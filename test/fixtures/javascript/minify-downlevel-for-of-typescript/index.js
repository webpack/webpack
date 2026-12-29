// _shared/downlevel/for-of.js compiled by TypeScript 5.9.3, target es5.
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
var e_1, _a, e_2, _b;
var log = [];
var iterate = function (fail) {
    var _a;
    return (_a = {}, _a[Symbol.iterator] = function () { var i = 0; return { next: function () { return ({ value: i, done: i++ > 3 }); }, return: function () { log.push("return" + fail); return {}; } }; }, _a);
};
var run = function (kind) {
    var e_3, _a, e_4, _b;
    var found = [];
    try {
        outer: for (var _c = __values(iterate(kind)), _d = _c.next(); !_d.done; _d = _c.next()) {
            var value = _d.value;
            try {
                for (var _e = (e_4 = void 0, __values("ab")), _f = _e.next(); !_f.done; _f = _e.next()) {
                    var other = _f.value;
                    if (other === "b")
                        continue outer;
                    if (kind === "break" && value === 2)
                        break outer;
                    if (kind === "return" && value === 1)
                        return found;
                    if (kind === "throw" && value === 1)
                        throw new Error("thrown");
                    found.push(value + other);
                }
            }
            catch (e_4_1) { e_4 = { error: e_4_1 }; }
            finally {
                try {
                    if (_f && !_f.done && (_b = _e.return)) _b.call(_e);
                }
                finally { if (e_4) throw e_4.error; }
            }
        }
    }
    catch (e_3_1) { e_3 = { error: e_3_1 }; }
    finally {
        try {
            if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
        }
        finally { if (e_3) throw e_3.error; }
    }
    return found;
};
try {
    for (var _c = __values(["all", "break", "return", "throw"]), _d = _c.next(); !_d.done; _d = _c.next()) {
        var kind = _d.value;
        try {
            console.log(kind, run(kind).join());
        }
        catch (error) {
            console.log(error.message);
        }
    }
}
catch (e_1_1) { e_1 = { error: e_1_1 }; }
finally {
    try {
        if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
    }
    finally { if (e_1) throw e_1.error; }
}
var calls = [];
var _loop_1 = function (i) {
    calls.push(function () { return i; });
    i += 10;
};
try {
    for (var _e = __values([1, 2, 3]), _f = _e.next(); !_f.done; _f = _e.next()) {
        var i = _f.value;
        _loop_1(i);
    }
}
catch (e_2_1) { e_2 = { error: e_2_1 }; }
finally {
    try {
        if (_f && !_f.done && (_b = _e.return)) _b.call(_e);
    }
    finally { if (e_2) throw e_2.error; }
}
console.log(calls.map(function (call) { return call(); }).join(), log.join());
