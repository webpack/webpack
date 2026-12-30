"use strict";

// What the compiler's fast paths must not change.

const log = (make) => {
	const list = [];
	make((item) => list.push(item));
	return list;
};
const thrown = (run) => {
	try {
		return ["returned", run()];
	} catch (error) {
		return [error.name, error.message];
	}
};

exports.uninitialized = () => [
	thrown(() => {
		const read = () => late;
		const got = read();
		const late = 1;
		return [got, late];
	}),
	thrown(() => {
		function read() {
			return late;
		}
		read();
		let late = 2;
		return late;
	}),
	thrown(() => {
		function first() {
			return second();
		}
		function second() {
			return late;
		}
		first();
		const late = 3;
		return late;
	}),
	thrown(() => {
		const self = [1].map(() => self);
		return self;
	}),
	thrown(() => {
		const object = {
			get me() {
				return object;
			}
		};
		return object.me === object;
	}),
	thrown(() => {
		class Early {
			static make() {
				return new Early();
			}
			static field = Early.make() instanceof Early;
		}
		return Early.field;
	}),
	thrown(() => {
		switch (1) {
			case 0:
				let a = 1;
			// falls through
			case 1:
				return (() => a)();
		}
	}),
	thrown(() => {
		let count = 0;
		const call = () => count + step;
		for (let i = 0; i < 2; i++) {
			if (i === 1) call();
		}
		const step = 1;
		return call();
	}),
	thrown(() => {
		value = 1;
		let value = 2;
		return value;
	}),
	thrown(() => {
		const fixed = 1;
		fixed = 2;
		return fixed;
	}),
	thrown(() => {
		const loop = (n) => (n === 0 ? done : loop(n - 1));
		const done = "end";
		return loop(3);
	})
];

exports.reassigned = () => {
	let f = (a) => a + 1;
	const before = f(1);
	f = (a) => `${a}!`;
	function g() {
		return "first";
	}
	const kept = g;
	// eslint-disable-next-line no-func-assign
	g = () => "second";
	const h = function self(n) {
		return n > 0 ? self(n - 1) : typeof self;
	};
	return [before, f(1), kept(), g(), h(3)];
};

exports.arguments = () => {
	const three = (a, b, c) => [a, b, c];
	const none = () => "none";
	function sloppyLike(a) {
		return [a, arguments.length, arguments[1]];
	}
	const rest = (a, ...others) => [a, others];
	const defaults = (a = 1, b = a + 1, { c, d = b } = {}) => [a, b, c, d];
	const order = log((push) => {
		three(push("a"), push("b"), push("c"), push("d"));
		none(push("e"));
	});
	return [
		three(1),
		three(1, 2, 3, 4),
		none(1),
		sloppyLike(1, 2),
		rest(1, 2, 3),
		defaults(),
		defaults(5, undefined, { c: 6 }),
		order
	];
};

exports.receivers = () => {
	function who() {
		return this;
	}
	const object = { who, arrow: () => typeof this, name: "o" };
	class A {
		me() {
			return this;
		}
		other() {
			const { me } = this;
			return me();
		}
	}
	const a = new A();
	return [
		who(),
		object.who().name,
		(0, object.who)(),
		a.me() === a,
		a.other(),
		A.prototype.me.call(7)
	];
};

exports.sameNames = () => {
	class A {
		get(x) {
			return `A${x}`;
		}
	}
	class B {
		get(x, y) {
			return `B${x}${y}`;
		}
	}
	class C extends A {
		get(x) {
			return `C${super.get(x)}`;
		}
	}
	const map = new Map([["k", "v"]]);
	const own = { get: (x) => `own${x}` };
	const bound = { get: own.get.bind(null, "b") };
	const proxied = { get: new Proxy(own.get, {}) };
	const all = [new A(), new B(), new C(), map, own, bound, proxied];
	const got = all.map((item) => item.get("k", 2));
	A.prototype.get = () => "changed";
	const after = all.map((item) => item.get("k", 2));
	return [
		got,
		after,
		thrown(() => ({}).get())[0],
		thrown(() => ({ get: 1 }).get(1))[0],
		thrown(() => undefined.get(1))
	];
};

exports.constructors = () => {
	class Plain {
		constructor(a) {
			this.a = a;
		}
	}
	class Gives {
		constructor(give) {
			this.x = 1;
			if (give) return { given: true };
		}
	}
	class Fields {
		one = 1;
		#two = 2;
		constructor(three) {
			this.three = three + this.#two;
		}
	}
	class Target {
		constructor() {
			this.is = new.target === Target;
		}
	}
	class Under extends Target {}
	class Base {
		constructor(...all) {
			this.all = all;
		}
	}
	class Middle extends Base {
		constructor(a) {
			super(a, 2);
			this.b = a;
		}
	}
	class Leaf extends Middle {}
	return [
		new Plain(1),
		new Plain(),
		new Gives(false),
		new Gives(true),
		new Fields(4),
		new Target(),
		new Under(),
		new Leaf(9).all,
		thrown(() => Plain(1)),
		thrown(() => Plain.call({}, 1)),
		Reflect.construct(Plain, [3], Under) instanceof Under
	].map((item) =>
		typeof item === "object" && !Array.isArray(item)
			? Object.entries(item)
			: item
	);
};

exports.numbers = () => {
	const values = [
		0,
		-0,
		1,
		-1,
		5,
		-5,
		2.5,
		-7.25,
		NaN,
		Infinity,
		-Infinity,
		2147483647,
		-2147483648,
		4294967296,
		9007199254740991,
		1e300
	];
	const list = [];
	const show = (value) => (Object.is(value, -0) ? "-0" : value);
	for (const a of values) {
		for (const b of values)
			list.push(
				show(a % b),
				show(a * b),
				a & b,
				a << b,
				a >>> b,
				show(Math.max(a, b)),
				show(Math.min(a, b)),
				a === b,
				a < b
			);
		list.push(
			show(Math.floor(a)),
			show(Math.abs(a)),
			show(Math.sqrt(a)),
			show(-a),
			~a
		);
	}
	return list;
};

exports.counting = () => {
	let big = 2147483646;
	const steps = [];
	for (let i = 0; i < 4; i++) steps.push(big++);
	let low = -2147483647;
	for (let i = 0; i < 4; i++) steps.push(low--);
	let huge = 9007199254740990;
	for (let i = 0; i < 4; i++) steps.push(huge++);
	let sum = 0;
	for (let i = 4294967290; i < 4294967300; i++) sum += i % 7;
	let down = 0;
	for (let i = 3; i >= -3; i--) down = down * 10 + (i & 1);
	let zero = 0;
	zero *= -1;
	return [steps, sum, down, Object.is(zero, -0), 1 / (0 * -1)];
};

exports.mixed = () => {
	const add = (a, b) => a + b;
	const count = (n) => (n === 0 ? 0 : 1 + count(n - 1));
	const text = (n) => (n === 0 ? "" : text(n - 1) + n);
	const maybe = (n) => {
		if (n > 1) return n;
	};
	const object = { valueOf: () => 40 };
	return [
		add(1, 2),
		add("a", 1),
		add(object, 2),
		count(50),
		text(5),
		maybe(2),
		maybe(0),
		maybe(1) + 1,
		10n + 5n,
		thrown(() => 1n + 1)
	];
};

exports.elements = () => {
	const holes = [1, , 3];
	const list = [1, 2, 3];
	list[1.5] = "half";
	list["2"] = "two";
	list[-1] = "minus";
	list[5] = "far";
	const frozen = Object.freeze([1, 2]);
	const like = { 0: "a", length: 1 };
	const text = "abc";
	Array.prototype[1] = "inherited";
	const seen = [holes[1], holes[7], list[1]];
	delete Array.prototype[1];
	function mapped(a) {
		return a;
	}
	return [
		seen,
		holes[1],
		list,
		list.length,
		list[1.5],
		thrown(() => {
			frozen[0] = 5;
		}),
		thrown(() => {
			frozen[2] = 5;
		}),
		like[0],
		text[1],
		text[9],
		text[-0],
		mapped(list[-1]),
		thrown(() => undefined[0]),
		thrown(() => {
			null[0] = 1;
		})
	];
};

exports.patched = () => {
	const { push } = Array.prototype;
	const { charCodeAt } = String.prototype;
	const { floor } = Math;
	const list = [];
	const text = "abc";
	const read = () => [
		text.charCodeAt(1),
		text.charCodeAt(9),
		text.charCodeAt(),
		text.charCodeAt(-1),
		text.charCodeAt("2"),
		text.charCodeAt(1.7)
	];
	const before = read();
	list.push(1);
	Array.prototype.push = function (item) {
		return push.call(this, `patched ${item}`);
	};
	String.prototype.charCodeAt = () => "unit";
	Math.floor = () => "floor";
	list.push(2);
	const during = [read(), Math.floor(2.5)];
	Array.prototype.push = push;
	String.prototype.charCodeAt = charCodeAt;
	Math.floor = floor;
	list.push(3);
	const fast = Object.freeze([1]);
	const own = [1];
	own.push = (item) => `own ${item}`;
	return [
		before,
		during,
		read(),
		list,
		thrown(() => fast.push(1)),
		own.push(2),
		[].pop(),
		[undefined].pop(),
		Math.floor("2.5"),
		Math.max(1, "3"),
		"abcdef".slice(2, -1),
		"abc".slice(1),
		"abc".slice(2, 1),
		"abc".slice(0.5, 2.5),
		[1, 2, 3].slice(1)
	];
};

exports.prototypes = () => {
	const base = { greet: () => "base" };
	const object = Object.create(base);
	const greet = () => object.greet();
	const seen = [greet(), greet()];
	base.greet = () => "changed";
	seen.push(greet());
	object.greet = () => "own";
	seen.push(greet());
	delete object.greet;
	seen.push(greet());
	Object.setPrototypeOf(object, { greet: () => "other" });
	seen.push(greet());
	const missing = (value) => value.missing;
	const empty = {};
	seen.push(missing(empty), missing(empty));
	Object.prototype.missing = "found";
	seen.push(missing(empty), missing("text"), missing(5));
	delete Object.prototype.missing;
	seen.push(
		missing(empty),
		missing("text"),
		missing([]),
		missing(new Proxy({}, { get: () => "trap" }))
	);
	const bare = Object.create(null);
	seen.push(missing(bare), missing(new Proxy(bare, { get: () => "trap" })));
	Object.defineProperty(base, "count", { configurable: true, get: () => 5 });
	const counted = Object.create(base);
	const count = () => counted.count;
	seen.push(count());
	Object.defineProperty(base, "count", { value: 6 });
	seen.push(count(), count());
	return seen;
};

exports.setters = () => {
	const seen = [];
	const base = {
		set x(value) {
			seen.push(value);
		}
	};
	const make = () => {
		const object = Object.create(base);
		object.y = 1;
		object.x = 2;
		return Object.keys(object);
	};
	const first = [make(), make()];
	Object.defineProperty(base, "y", {
		set(value) {
			seen.push(`y${value}`);
		}
	});
	const second = make();
	const sealed = Object.preventExtensions({ a: 1 });
	const readonly = Object.defineProperty({}, "r", { value: 1 });
	return [
		first,
		second,
		seen,
		thrown(() => {
			sealed.b = 1;
		}),
		thrown(() => {
			readonly.r = 2;
		})
	];
};

exports.equalities = () => {
	const a = "ab";
	const joined = ["a", "b"].join("");
	const object = {};
	const list = [
		joined === "ab",
		a === joined,
		joined === "abc",
		`${joined}c` === "abc",
		NaN === NaN,
		-0 === 0,
		null === undefined,
		null == undefined,
		0 == "",
		"1" == 1,
		object === object,
		object == {},
		1n === 1n,
		1n == 1,
		true === true,
		true == 1
	];
	for (const value of [
		undefined,
		null,
		true,
		1,
		"s",
		Symbol.iterator,
		1n,
		{},
		() => 1
	]) {
		list.push([
			typeof value === "undefined",
			typeof value === "object",
			typeof value === "boolean",
			typeof value === "number",
			typeof value === "string",
			typeof value === "symbol",
			typeof value === "bigint",
			typeof value === "function",
			value === undefined,
			value == null,
			value === "s",
			value === 1,
			value === true
		]);
		switch (typeof value) {
			case "string":
				list.push("string");
				break;
			case "function":
				list.push("function");
				break;
			default:
				list.push(typeof value);
		}
	}
	return list;
};

exports.collected = () => {
	// Values only a local holds, across what may collect.
	const make = (depth) =>
		depth === 0
			? null
			: { left: make(depth - 1), text: `t${depth}`, right: make(depth - 1) };
	const size = (node) =>
		node === null ? 0 : size(node.left) + node.text.length + size(node.right);
	class Pair {
		constructor(first, second) {
			this.first = first;
			this.second = second;
		}
		get both() {
			return `${this.first}${this.second}`;
		}
		swap() {
			return new Pair(this.second, this.first);
		}
	}
	let pair = new Pair(`a${1}`, `b${2}`);
	let text = "";
	for (let i = 0; i < 300; i++) {
		pair = pair.swap();
		text = pair.both + text.slice(0, 20) + [`x${i}`, `y${i}`].join("-");
	}
	const later = { toString: () => `${make(3).text}s` };
	return [
		size(make(8)),
		text,
		`${later}${later}`,
		pair.both + later + pair.first
	];
};

exports.deep = () => {
	const down = (n) => (n === 0 ? 0 : 1 + down(n - 1));
	const forever = (n) => forever(n + 1);
	class Loop {
		again() {
			return this.again();
		}
	}
	const kind = (run) => {
		try {
			run();
		} catch (error) {
			return error instanceof RangeError;
		}
	};
	return [
		down(2000),
		kind(() => forever(0)),
		kind(() => new Loop().again()),
		down(2000)
	];
};

exports.tuples = () => {
	let a = 1;
	let b = 2;
	[a, b] = [b, a];
	const [c, d] = [a + b, b, 9];
	const swapped = ([a, b] = [b, a]);
	const seen = [];
	const { next } = Object.getPrototypeOf([][Symbol.iterator]());
	const prototype = Object.getPrototypeOf([][Symbol.iterator]());
	prototype.next = function () {
		const result = next.call(this);
		seen.push(result.done);
		return result;
	};
	let e;
	let f;
	[e, f] = [5, 6];
	const spread = [...[7, 8]];
	for (const item of [9]) seen.push(item);
	prototype.next = next;
	[e, f] = [f, e];
	const own = [1, 2];
	own[Symbol.iterator] = function* () {
		yield 3;
	};
	prototype.return = () => {
		seen.push("return");
		return {};
	};
	const [g] = [10, 11];
	const [h] = own;
	delete prototype.return;
	return [a, b, c, d, swapped, e, f, spread, seen, g, h, [...own]];
};

exports.copies = () => {
	const symbol = Symbol("s");
	const source = { a: 1, b: { c: 2 }, [symbol]: 3, 5: "five" };
	const getter = Object.defineProperty({ a: 1 }, "hidden", { value: 2 });
	const lazy = {
		get x() {
			return "read";
		}
	};
	class Held {
		#own = 1;
		shown = 2;
	}
	const many = {};
	for (let i = 0; i < 20; i++) many[`k${i}`] = i;
	const copy = { ...source };
	copy.a = 5;
	const names = [];
	const above = Object.create(
		{ up: 1 },
		{ down: { value: 2, enumerable: true } }
	);
	for (const name in above) names.push(name);
	for (const name in [7, , 8]) names.push(name);
	for (const name in "ab") names.push(name);
	const kept = [copy[symbol], source[symbol]];
	delete copy[symbol];
	delete source[symbol];
	return [
		kept,
		copy,
		source,
		{ ...getter },
		{ ...lazy },
		{ ...new Held() },
		{ ...many },
		{ ...[1, 2] },
		{ ..."hi" },
		{ ...null },
		Object.keys(copy),
		Object.keys([1, , 2]),
		Object.keys("ab"),
		Object.keys(lazy),
		Object.keys(many).length,
		names,
		Object.entries(source)
	];
};

exports.integers = () => {
	const seen = [];
	for (const n of [
		0, 9, 10, 99, 100, 1023, 1024, 65535, 99999, 1000000000, 2147483647,
		2147483648, -1, -0, 4294967295
	])
		seen.push(String(n), `${n}`.length);
	let hash = 7;
	for (let i = 0; i < 50; i++) hash = ((hash << 5) - hash + i) | 0;
	let wide = 0;
	for (let i = 0; i < 50; i++) wide = (wide * 31 + i) % 1000003;
	let grown = 1;
	for (let i = 0; i < 60; i++) grown = grown * 3 + 1;
	let first = 0;
	let second = 1;
	for (let i = 0; i < 100; i++) [first, second] = [second, first + second];
	const shifted = [
		1 << 31,
		(1 << 31) >>> 0,
		-1 >>> 0,
		(-1 >>> 0) + 1,
		5 % -3,
		-5 % 3,
		~~-7.5,
		-(0 | 0),
		Object.is(-(0 | 0), -0),
		Object.is(0 * -5, -0)
	];
	const list = [1, 2, 3];
	return [
		seen,
		hash,
		wide,
		grown,
		first,
		second,
		shifted,
		list[1 | 0],
		list[-1 | 0],
		list[3 | 0],
		list[(1 << 31) >>> 0]
	];
};
