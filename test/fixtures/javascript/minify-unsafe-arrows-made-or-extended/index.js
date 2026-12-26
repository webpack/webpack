// A function made with `new`, extended or read for its `prototype` stays one,
// itself or by its variable: an arrow has no `prototype` and throws there.
say(typeof new (class extends function () {} {})());
say(typeof new (class extends (0, function () {}) {})());
say(typeof new (class extends (function () { return function () {}; })() {})());
var Made = function () {};
say(typeof new Made(), new Made() instanceof Made);
var Base = function () {}, Same = Base;
class Named extends Same {}
say(typeof new Named());
var Set;
Set = function () {};
say(typeof new Set());
var read = function () { return 1; };
say(typeof read.prototype, typeof function () {}["prototype"]);
say({} instanceof function () {});
say(typeof Reflect.construct(function () {}, []), typeof Reflect.construct(Object, [], function () {}));
// One only called is still an arrow. `unsafe_arrows` assumes, as in terser,
// that a function passed on is not made with `new` there.
var called = function (value) { return value + 1; };
say(called(1), called(2), [1, 2].map(function (value) { return value * 2; }).join());
