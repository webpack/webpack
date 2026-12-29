"use strict";
const tryIt = (f) => { try { return f(); } catch (e) { return `${e.name}: ${e.message}`; } };
const logged = (target, log) => new Proxy(target, new Proxy({}, { get(_, name) { log.push(name); return undefined; } }));
exports.traps = () => {
	const log = [];
	const p = logged({ a: 1 }, log);
	p.a; p.b = 2; "a" in p; delete p.b; Object.keys(p); Object.getPrototypeOf(p); Object.isExtensible(p); for (const k in p) log.push(`k ${k}`); Object.assign({}, p); ({ ...p });
	Object.defineProperty(p, "c", { value: 1 }); Object.freeze(p);
	return log;
};
exports.callable = () => {
	const f = new Proxy(function (a) { return [this === undefined, a]; }, {});
	const g = new Proxy(function () {}, { apply: (t, self, args) => ["apply", self, args], construct: (t, args, nt) => ({ args, same: nt === g }) });
	return [typeof f, f(1), g.call(5, 1, 2), new g(3), tryIt(() => new (new Proxy(() => {}, {}))()), tryIt(() => new Proxy({}, {})())];
};
exports.revoked = () => { const { proxy, revoke } = Proxy.revocable({}, {}); revoke(); revoke(); return [tryIt(() => proxy.a), tryIt(() => Array.isArray(proxy)), tryIt(() => Object.keys(proxy)), tryIt(() => { proxy.a = 1; }), typeof proxy]; };
exports.invariants = () => {
	const frozen = Object.freeze({ a: 1 });
	const all = (handler) => new Proxy(frozen, handler);
	return [
		tryIt(() => all({ get: () => 2 }).a), tryIt(() => "a" in all({ has: () => false })), tryIt(() => { all({ set: () => true }).a = 2; }), tryIt(() => { all({ set: () => false }).a = 2; }),
		tryIt(() => { delete all({ deleteProperty: () => true }).a; }), tryIt(() => { delete all({ deleteProperty: () => false }).a; }), tryIt(() => Object.keys(all({ ownKeys: () => [] }))), tryIt(() => Object.keys(all({ ownKeys: () => ["a", "b"] }))),
		tryIt(() => Object.keys(all({ ownKeys: () => ["a", "a"] }))), tryIt(() => Object.keys(all({ ownKeys: () => [1] }))), tryIt(() => Object.getPrototypeOf(all({ getPrototypeOf: () => null }))), tryIt(() => Object.getPrototypeOf(all({ getPrototypeOf: () => 1 }))),
		tryIt(() => Object.setPrototypeOf(all({ setPrototypeOf: () => true }), null)), tryIt(() => Object.setPrototypeOf(all({ setPrototypeOf: () => false }), null)), tryIt(() => Object.isExtensible(all({ isExtensible: () => true }))), tryIt(() => Object.preventExtensions(new Proxy({}, { preventExtensions: () => true }))),
		tryIt(() => Object.preventExtensions(new Proxy({}, { preventExtensions: () => false }))), tryIt(() => Object.getOwnPropertyDescriptor(all({ getOwnPropertyDescriptor: () => undefined }), "a")), tryIt(() => Object.getOwnPropertyDescriptor(all({ getOwnPropertyDescriptor: () => ({ value: 2 }) }), "a")),
		tryIt(() => Object.getOwnPropertyDescriptor(all({ getOwnPropertyDescriptor: () => 1 }), "a")), tryIt(() => Object.getOwnPropertyDescriptor(new Proxy({}, { getOwnPropertyDescriptor: () => ({ value: 2, configurable: false }) }), "a")),
		tryIt(() => Object.defineProperty(all({ defineProperty: () => true }), "b", { value: 1 })), tryIt(() => Object.defineProperty(new Proxy({}, { defineProperty: () => true }), "b", { value: 1, configurable: false })), tryIt(() => Object.defineProperty(all({ defineProperty: () => false }), "b", { value: 1 })),
		tryIt(() => all({ get: 1 }).a), tryIt(() => new Proxy(1, {})), tryIt(() => Proxy({}, {}))
	];
};
exports.inherit = () => { const o = Object.create(new Proxy({}, { get: (t, k, r) => (r === o ? `got ${k}` : "?"), has: (t, k) => k === "z", set(t, k, v, r) { return Reflect.defineProperty(r, k, { value: v * 2, enumerable: true, configurable: true }); } })); o.q = 4; return [o.x, "z" in o, "y" in o, o.q]; };
exports.array = () => { const a = new Proxy([1, 2], {}); return [Array.isArray(a), a.length, Object.prototype.toString.call(a), a.concat([3]), a.map((x) => x * 2)]; };
exports.privates = () => { class A { #x = 1; static has(o) { return #x in o; } } class R { constructor(o) { return o; } } class S extends R { #y = 2; static read(o) { return o.#y; } } const p = new Proxy({}, {}); new S(p); return [A.has(p), S.read(p)]; };
exports.reflect = () => [Reflect.ownKeys({ b: 1, [Symbol.iterator]: 1, 0: 1 }).length, Reflect.has({ a: 1 }, "a"), Reflect.get({ get a() { return this.b; } }, "a", { b: 7 }), Reflect.set(Object.freeze({ a: 1 }), "a", 2), Reflect.apply((...a) => a, null, [1, 2]), Reflect.construct(function () { this.t = new.target === Array; }, [], Array).t, Reflect.defineProperty(Object.freeze({}), "a", {}), Reflect.deleteProperty({ a: 1 }, "a"), Reflect.getOwnPropertyDescriptor({ a: 1 }, "a"), Reflect.setPrototypeOf({}, null), tryIt(() => Reflect.get(1, "a")), tryIt(() => Reflect.construct(1, [])), tryIt(() => Reflect.apply(1)), `${Reflect}`];
