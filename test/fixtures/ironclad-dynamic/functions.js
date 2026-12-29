"use strict";
const tryIt = (f) => { try { return f(); } catch (e) { return `${e.name}: ${e.message}`; } };
exports.bind = () => {
	function F(a, b, c) { this.sum = [a, b, c]; }
	const B = F.bind({ no: 1 }, 1, 2);
	const made = new B(3);
	return [made.sum, made instanceof F, made instanceof B, B.length, B.name, "prototype" in B, Object.getOwnPropertyNames(B)];
};
exports.boundThis = () => (function (x) { return [this.a, x]; }).bind({ a: 1 })(2);
exports.boundSubclass = () => { class A { constructor(x) { this.x = x; this.t = new.target.name; } } const B = A.bind(null, 5); class C extends B {} C.prototype = undefined; return new B(); };
exports.applyLike = () => [Math.max === undefined, (function (...r) { return r; }).apply(null, { length: 2, 0: "a", 1: "b" }), tryIt(() => (() => {}).apply(null, 1))];
exports.prototype = () => [typeof Function.prototype, Function.prototype(), Function.prototype.length, Function.prototype.name, Object.getOwnPropertyNames(Function.prototype).includes("caller")];
exports.thrower = () => [tryIt(() => (function () {}).caller), Object.isFrozen(Object.getOwnPropertyDescriptor(Function.prototype, "caller").get)];
exports.calls = () => [tryIt(() => Function.prototype.bind.call(1)), tryIt(() => new (() => {})()), tryIt(() => class {}())];
exports.hasInstance = () => { const C = { [Symbol.hasInstance]: (v) => v === 1 }; return [1 instanceof C, 2 instanceof C, Function.prototype[Symbol.hasInstance].call(Object, {})]; };
exports.native = () => [Function.prototype.toString.call(Object.keys), `${(() => {}).bind()}`, Object.getOwnPropertyDescriptor(Function.prototype, "caller").get.toString()];
