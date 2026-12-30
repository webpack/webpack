"use strict";

/**
 * What the runtime keeps in a cell itself, a string's units, an array's few
 * elements and a literal's properties, and what its caches remember of
 * objects that change.
 */

/**
 * @param {() => unknown} run what may throw
 * @returns {unknown} what it returned, or what it threw said
 */
const attempt = (run) => {
	try {
		return run();
	} catch (error) {
		return error.message;
	}
};

exports.arrays = () => {
	const named = [];
	named.first = 1;
	named.second = 2;
	named.third = 3;
	named.fourth = 4;
	named.fifth = 5;
	named.sixth = 6;
	for (let i = 0; i < 20; i++) named.push(i);
	const cut = [1, 2, 3];
	cut.length = 1;
	cut.push(7, 8, 9, 10, 11);
	const copy = [...cut];
	copy.name = "copy";
	const holes = [1, , 3];
	holes[7] = 1;
	const many = Array.from({ length: 70 }, (_, i) => i);
	const literal = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
	literal.push(14);
	const frozen = Object.freeze([1, 2, 3]);
	const accessor = [1, 2];
	Object.defineProperty(accessor, 1, { get: () => "read" });
	return [
		named,
		Object.keys(named),
		cut,
		copy,
		Object.keys(copy),
		3 in holes,
		holes.length,
		many,
		literal,
		frozen,
		accessor[1],
		new Array(3).length,
		new (class extends Array {})(1, 2, 3).concat([4]),
		[3, 1, 2].sort(),
		[..."a\u00E9b"]
	];
};

exports.matches = () => {
	const match = /(\d+)-(?<letter>\w)/.exec("a 12-x");
	match.own = 1;
	return [
		[...match],
		match.index,
		match.input,
		match.groups.letter,
		Object.keys(match),
		"a1b22c".split(/\d+/),
		"a1b22c".replace(/(\d)+/g, "<$1$&>")
	];
};

exports.strings = () => {
	const letters = "abcdefghijklmnopqrstuvwxyz";
	const wide = `${letters.slice(0, 22)}āā${letters.slice(22)}`;
	const slices = [];
	for (let from = 0; from < 3; from++) {
		for (let length = 0; length < 25; length++) {
			slices.push(
				letters.slice(from, from + length),
				wide.slice(from, from + length)
			);
		}
	}
	const long = letters.repeat(40);
	return [
		slices,
		slices.join(""),
		slices.map((text) => `${text}|${text.length}`),
		long.slice(5, 505),
		long.slice(5, 474) === long.slice(5, 473) + "h",
		"ā".concat("b"),
		` ${letters} `.trim() === letters,
		JSON.parse('["short","with \\u0101","0123456789012345678901234567890"]')
	];
};

exports.literals = () => {
	const large = { a: 1, b: 2, c: 3, d: 4, e: 5, f: 6, g: 7 };
	const copy = { ...large };
	copy.h = 8;
	const small = { a: 1 };
	for (let i = 0; i < 12; i++) small[`key${i}`] = i;
	return [large, copy, small, { ...small, a: 2 }];
};

exports.changing = () => {
	const object = { a: 1, b: 2, c: 3 };
	delete object.b;
	const seen = [];
	const read = () =>
		seen.push([object.a, object.b, object.c, object.d].map(String));
	for (let i = 0; i < 5; i++) read();
	object.b = 7;
	read();
	object.d = 8;
	read();
	delete object.a;
	read();
	Object.defineProperty(object, "c", { get: () => 99 });
	read();
	Object.defineProperty(object, "d", { writable: false });
	read();
	for (let i = 0; i < 30; i++) object[`key${i}`] = i;
	read();
	object.a = 5;
	read();
	for (let i = 0; i < 30; i++) delete object[`key${i}`];
	read();
	Object.setPrototypeOf(object, { b: 0 });
	delete object.b;
	read();
	Object.freeze(object);
	read();
	return seen;
};

exports.methods = () => {
	const object = { say: () => 1, x: 1 };
	delete object.x;
	const seen = [];
	const call = () => seen.push(attempt(() => object.say()));
	for (let i = 0; i < 4; i++) call();
	object.say = () => 2;
	call();
	for (let i = 0; i < 20; i++) object[`key${i}`] = i;
	object.say = () => 3;
	call();
	delete object.say;
	call();
	Object.prototype.say = () => 4;
	call();
	delete Object.prototype.say;
	call();
	return seen;
};

exports.sizes = () => {
	class Sized extends Map {
		get size() {
			return super.size + 100;
		}
	}

	const map = new Map([[1, 2]]);
	const set = new Set([1, 2, 3]);
	const seen = [];
	const read = (value) => seen.push(attempt(() => value.size) || "none");
	for (let i = 0; i < 4; i++) {
		for (const value of [map, set, { size: 9 }, [], "a"]) read(value);
	}
	read(new Sized([[1, 1]]));
	const usual = Object.getOwnPropertyDescriptor(Map.prototype, "size");
	Object.defineProperty(Map.prototype, "size", {
		configurable: true,
		get: () => 42
	});
	read(map);
	read(set);
	Object.defineProperty(Map.prototype, "size", usual);
	read(map);
	map.set(3, 4).delete(1);
	read(map);
	read(Map.prototype);
	Object.defineProperty(map, "size", { value: 1 });
	read(map);
	return seen;
};

exports.getters = () => {
	class Holder {
		constructor() {
			this.held = 3;
		}

		get value() {
			return this.held;
		}
	}

	const holder = new Holder();
	const seen = [];
	const read = (object) =>
		seen.push(object.value === undefined || object.value);
	for (let i = 0; i < 3; i++) read(holder);
	Object.defineProperty(Holder.prototype, "value", {
		configurable: true,
		get() {
			return -this.held;
		}
	});
	read(holder);
	Object.defineProperty(Holder.prototype, "value", {
		configurable: true,
		value: 5
	});
	read(holder);
	delete Holder.prototype.value;
	read(holder);
	return seen;
};

exports.shared = () => {
	// Strings and arrays both have these.
	const has = (value, item) => value.includes(item);
	const find = (value, item) => value.indexOf(item);
	const seen = [];
	for (let i = 0; i < 3; i++) {
		seen.push(has("abc", "b"), has(["a", "b"], "b"));
		seen.push(find("abc", "c"), find([1, 2], 2));
	}
	const { includes } = String.prototype;
	String.prototype.includes = () => "patched";
	seen.push(has("abc", "z"), has([1], 1));
	String.prototype.includes = includes;
	seen.push(
		has("abc", "z"),
		attempt(() => typeof has(5, 1))
	);
	return seen;
};

exports.products = () => {
	const seen = [];
	for (const left of [1, -5, 4294967295, 1e20, NaN, "3", undefined]) {
		for (const right of [7, -1, 1e10, 9007199254740994]) {
			seen.push(Math.imul(left, right));
		}
	}
	return seen;
};

exports.tests = () => {
	const pattern = /a(b)/;
	const every = /a/g;
	const seen = [pattern.test("zab"), RegExp.$1, pattern.test(5)];
	seen.push(pattern.test(), /undef/.test(), /(\d)/.test(75), RegExp.$1);
	seen.push(attempt(() => RegExp.prototype.test.call(3, "a")));
	seen.push(every.test("aa"), every.lastIndex, every.test("aa"));
	seen.push(every.test("aa"));
	pattern.exec = () => null;
	seen.push(pattern.test("ab"));
	return seen;
};

exports.conditions = () => {
	const seen = [];
	const values = [0, 1, "", "a", null, undefined, NaN, {}];
	for (const a of values) {
		for (const b of values) {
			for (const c of values) {
				let bits = 0;
				if (a && b && c) bits |= 1;
				if (a || b || c) bits |= 2;
				if (!(a && !b) || (c && !a)) bits |= 4;
				if ((a ? b : c) && !(b ? c : a)) bits |= 8;
				if (!((a || b) && (b || c))) bits |= 16;
				bits |= (a && b) || !c ? 32 : 64;
				seen.push(bits);
			}
		}
	}
	return seen;
};
