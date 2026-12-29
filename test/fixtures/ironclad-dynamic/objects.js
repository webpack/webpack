"use strict";
const tryIt = (f) => { try { return f(); } catch (e) { return `${e.name}: ${e.message}`; } };
exports.keys = () => [Object.keys({ b: 1, a: 2, 1: 3, 0: 4 }), Object.values({ a: 1, b: [2] }), Object.entries({ x: 1, y: "z" }), Object.keys("abc")];
exports.descriptors = () => {
	const o = { get g() { return 1; }, set s(v) {}, p: 1 };
	Object.defineProperty(o, "h", { value: 2 });
	return [Object.getOwnPropertyNames(o), Object.getOwnPropertyDescriptor(o, "h"), typeof Object.getOwnPropertyDescriptor(o, "g").get, Object.keys(Object.getOwnPropertyDescriptors(o))];
};
exports.assign = () => Object.assign({ a: 1 }, null, { b: 2 }, "xy", [7]);
exports.create = () => { const o = Object.create({ z: 1 }, { q: { value: 5, enumerable: true } }); return [o, o.z]; };
exports.freeze = () => {
	const o = Object.freeze({ a: 1, b: { c: 2 } });
	return [Object.isFrozen(o), Object.isSealed(o), Object.isExtensible(o), tryIt(() => { o.a = 2; }), tryIt(() => { o.z = 2; }), tryIt(() => { delete o.a; }), tryIt(() => Object.defineProperty(o, "a", { value: 3 })), tryIt(() => Object.defineProperty(o, "n", { value: 3 })), Object.isFrozen(Object.freeze([1, 2])), tryIt(() => { const a = Object.freeze([1]); a[0] = 2; })];
};
exports.seal = () => { const o = Object.seal({ a: 1 }); o.a = 2; return [o, Object.isSealed(o), Object.isFrozen(o), tryIt(() => { delete o.a; })]; };
exports.is = () => [Object.is(NaN, NaN), Object.is(0, -0), Object.is("ab", "a" + "b"), Object.is({}, {})];
exports.fromEntries = () => [Object.fromEntries([["a", 1], ["b", 2]]), tryIt(() => Object.fromEntries([1])), tryIt(() => Object.fromEntries())];
exports.groupBy = () => { const g = Object.groupBy([1, 2, 3, 4, 5], (x, i) => (x % 2 ? "odd" : i)); return [Object.keys(g), g.odd, Object.getPrototypeOf(g)]; };
exports.proto = () => {
	const o = {}; const p = { k: 1 };
	o.__proto__ = p;
	return [o.k, o.__proto__ === p, tryIt(() => { p.__proto__ = o; }), tryIt(() => Object.setPrototypeOf(Object.prototype, p)), tryIt(() => Object.setPrototypeOf(Object.preventExtensions({}), p)), tryIt(() => Object.setPrototypeOf({}, 1)), tryIt(() => Object.create())];
};
exports.legacy = () => {
	const o = {}; let seen = 0;
	o.__defineGetter__("a", () => 5); o.__defineSetter__("a", (v) => { seen = v; });
	o.a = 9;
	return [o.a, seen, o.__lookupGetter__("a")(), typeof o.__lookupSetter__("b"), tryIt(() => o.__defineGetter__("a", 1))];
};
exports.tags = () => [{}.toString(), Object.prototype.toString.call([]), Object.prototype.toString.call(() => {}), Object.prototype.toString.call(1), Object.prototype.toString.call("s"), Object.prototype.toString.call(true), Object.prototype.toString.call(null), Object.prototype.toString.call(), Object.prototype.toString.call(new Error("x")), Object.prototype.toString.call((function () { return arguments; })()), `${{ [Symbol.toStringTag]: "Mine" }}`, {}.toLocaleString()];
exports.has = () => [Object.hasOwn({ a: 1 }, "a"), Object.hasOwn({ a: 1 }, "toString"), { a: 1 }.propertyIsEnumerable("a"), [].propertyIsEnumerable("length"), Object.prototype.isPrototypeOf([]), Object.isPrototypeOf(1)];
exports.errors = () => [tryIt(() => Object.defineProperty(1, "a", {})), tryIt(() => Object.defineProperty({}, "a", 1)), tryIt(() => Object.defineProperty({}, "a", { get: 1 })), tryIt(() => Object.defineProperty({}, "a", { set: "x" })), tryIt(() => Object.defineProperty({}, "a", { get() {}, value: 1 })), tryIt(() => Object.keys(null)), tryIt(() => Object.assign(undefined))];
exports.order = () => {
	const log = [];
	const d = { get value() { log.push("value"); return 1; }, get enumerable() { log.push("enumerable"); return 1; }, get writable() { log.push("writable"); return 0; }, get configurable() { log.push("configurable"); return ""; } };
	const o = Object.defineProperty({}, "a", d);
	return [log, Object.getOwnPropertyDescriptor(o, "a")];
};
