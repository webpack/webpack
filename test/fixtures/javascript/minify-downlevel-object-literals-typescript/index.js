// _shared/downlevel/object-literals.js compiled by TypeScript 5.9.3, target es5.
var _a;
var log = [];
var key = function (x) { log.push(x); return x; };
var a = 1;
var base = { hi: function () { return "base" + this.v; } };
var object = (_a = { a: a }, _a[key("k")] = key("v"), Object.defineProperty(_a, key("g"), {
    get: function () { return this.a; },
    enumerable: false,
    configurable: true
}), Object.defineProperty(_a, "g", {
    set: function (v) { this.a = v; },
    enumerable: false,
    configurable: true
}), _a.method = function () { return this.a; }, _a["quoted-name"] = 2, _a.async = 3, _a.v = 7, _a);
var child = { __proto__: base, v: 1, hi: function () { return "own" + this.v; } };
object.g = 5;
console.log(JSON.stringify(object), object.method(), child.hi(), Object.keys(child).join(), log.join());
