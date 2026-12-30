"use strict";

// Cut down from what the tests of other engines found. One that needs code
// outside strict mode makes it from a string.

/* eslint-disable no-eval, no-new-func */

const outcome = (run) => {
	try {
		return run();
	} catch (err) {
		return `${err.name}: ${err.message}`;
	}
};
const evaluate = eval;

exports.nullishWithAnyKey = () =>
	[undefined, null, true, 1n, Symbol("a")].map((key) => [
		outcome(() => undefined[key]),
		outcome(() => {
			null[key] = 1;
		})
	]);

exports.privateNamesInHeritage = () => {
	let read;
	class Outer {
		#name = "outer";
		static make() {
			return class Inner extends (read = (object) => object.#name, Object) {
				#name = "inner";
			};
		}
	}
	return [read, Outer.make(), read(new Outer())].slice(2);
};

exports.elisionsReadNoValue = () => {
	let reads = 0;
	const iterable = {
		[Symbol.iterator]: () => ({
			next: () => ({
				done: false,
				get value() {
					reads++;
					return "value";
				}
			}),
			return: () => ({})
		})
	};
	const [, , third] = iterable;
	return [third, reads];
};

exports.literalsPastSafeIntegers = () => [
	0x1000000000000081, 0x10000000000002810000, 0b1000000000000000000000000000000000000000000000000000000000001,
	0x1000000000000081n
];

exports.replacedOnceAllIsMatched = () => [
	"abcd".replace(/(.)/g, () => RegExp.$1),
	"aXbXc".replace(/X(?<next>.)/g, (...args) => JSON.stringify(args)),
	"abc".replace(/b/, () => String(/z(.)/.test("zq")) + RegExp.$1)
];

exports.referencesToHalfAPair = () => [
	/(\ud800)\1/u.exec("\ud800\ud800\udc00"),
	/(?<=\1(\udc00)x)/u.exec("\ud800\udc00\udc00x"),
	/([^x]+)x*\1/u.exec("\ud800x\ud800\udc00")
];

exports.catchParameterBeforeItsTurn = () =>
	outcome(() => {
		try {
			throw {};
		} catch ({ first = second, second }) {
			return first;
		}
	});

exports.convertedOnce = () => {
	const log = [];
	const number = (name) => ({
		[Symbol.toPrimitive]() {
			log.push(name);
			return 1;
		}
	});
	const buffer = new ArrayBuffer(8);
	const { length } = new Uint8Array(buffer, number("start"), number("count"));
	const view = new DataView(buffer, number("start"), number("count"));
	return [length, view.byteLength, log];
};

exports.detachedByItsOwnLength = () => {
	const buffer = new ArrayBuffer(8);
	const length = {
		valueOf() {
			buffer.transfer();
			return 3;
		}
	};
	return outcome(() => new DataView(buffer, 0, length));
};

exports.indexThatMakesItLonger = () => {
	const buffer = new ArrayBuffer(4, { maxByteLength: 8 });
	const index = {
		valueOf() {
			buffer.resize(6);
			return 4;
		}
	};
	return new Int8Array(buffer).at(index);
};

exports.mostlyHoles = () => {
	const first = [];
	first[2 ** 31] = 1;
	const second = [];
	second[2 ** 31 - 3] = 2;
	const both = first.concat(second);
	const long = new Array(70000);
	long[5] = "x";
	long[6] = undefined;
	long[69999] = null;
	return [
		both.length,
		Object.keys(both),
		outcome(() => first.concat(first)),
		long.join("").length,
		long.join(",").length,
		outcome(() => new Array(2 ** 30).join())
	];
};

exports.tooLong = () =>
	outcome(() => "\u00DF".repeat(0x0fffffff).toUpperCase());

exports.recursionThatThrows = () => {
	const object = {
		get own() {
			return this.own;
		},
		set own(value) {
			this.own = value;
		},
		valueOf() {
			return +object;
		},
		toString() {
			return `${object}`;
		}
	};
	const proxy = new Proxy({}, { get: (_target, key, self) => self[key] });
	const many = (a, b, c, d, e, f, g) =>
		a + b * c - d / e + many(b, c, d, e, f, g, a) + a * b * c * d * e * f * g;
	const iterable = {
		[Symbol.iterator]() {
			for (const item of iterable) return item;
			return [][Symbol.iterator]();
		}
	};
	class Base {
		constructor() {
			this.next = new Derived();
		}
	}
	class Derived extends Base {}
	const isDeep = (run) => {
		try {
			run();
		} catch (err) {
			return err instanceof RangeError;
		}
		return false;
	};
	return [
		() => object.own,
		() => {
			object.own = 1;
		},
		() => +object,
		() => `${object}`,
		() => proxy.any,
		() => many(1, 2, 3, 4, 5, 6, 7),
		() => [...iterable],
		() => new Base()
	].map(isDeep);
};

exports.deepRecursionThatEnds = () => {
	const count = (left) => (left === 0 ? 0 : 1 + count(left - 1));
	return count(2000);
};

exports.boundThousandsOfTimes = () => {
	let bound = function (...args) {
		return [this.place, new.target === undefined, ...args];
	};
	let Made = function (first, second) {
		this.first = first;
		this.second = second;
	};
	const { prototype } = Made;
	Made = Made.bind(null, 1);
	for (let i = 0; i < 9000; i++) {
		bound = bound.bind({ place: i }, ...(i % 3000 === 0 ? [i] : []));
		Made = Made.bind(null);
	}
	const made = new Made(2);
	return [
		bound("last"),
		{ ...made },
		Object.getPrototypeOf(made) === prototype,
		Array.isArray(Reflect.construct(Made, [], Array))
	];
};

const COUNT = 3000;
const cases = (between, last) =>
	Array.from({ length: COUNT }, (_, i) => between(i)).join("") + last;

exports.longChains = () => {
	const sources = [
		`a${"+b".repeat(COUNT)}`,
		`a${"+b+'c'".repeat(COUNT)}`,
		`c${"||c".repeat(COUNT)}||b`,
		`a${"&&b".repeat(COUNT)}`,
		`o${".p".repeat(COUNT)}===o`,
		`o${".q()".repeat(500)}===o`,
		cases((i) => (i < 500 ? `a===${i + 5}?${i}:` : ""), "b")
	];
	return sources.map((source) => {
		const o = {
			q() {
				return o;
			}
		};
		o.p = o;
		const result = new Function("a", "b", "c", "o", `return ${source}`)(
			1,
			2,
			0,
			o
		);
		return typeof result === "string" ? result.length : result;
	});
};

exports.longSwitch = () => {
	const source = `switch(x){${cases(
		(i) =>
			i === 1000
				? "default:out.push('default');"
				: `case ${i}:${i % 10 === 7 ? "" : `out.push(${i});`}${i % 5 === 4 ? "break;" : ""}`,
		""
	)}}`;
	const run = new Function("x", `const out=[];${source}return out;`);
	const step = new Function(
		"x",
		`return function*(out){${source.replace(/out\.push\((\d+)\)/g, "out.push(yield $1)")}}`
	)();
	return [
		[0, 3, 7, 999, 1000, 1001, 2999, 5000, "1"].map((x) => run(x)),
		typeof step
	];
};

exports.manyVariables = () => {
	const names = Array.from({ length: 20000 }, (_, i) => `v${i}`);
	const run = new Function(
		...names,
		`var ${names.map((name) => `${name}_=1`).join()};return v19999 === undefined && v19999_ + v0`
	);
	return run(1);
};

exports.readBySourceStart = () =>
	new Function(`
		var o = { x: 1 };
		return [
			(function () { with (o) { return eval("x"); } })(),
			(function () { eval("var y = 2"); return eval("y"); })(),
			(function (x = eval("var z = 3"), y = eval("z")) { return y; })()
		];
	`)();

exports.callsAsTargets = () =>
	new Function("outcome", `
		var nameOf = function (run) { return outcome(run).slice(0, 14); };
		var log = [];
		function call() { log.push("called"); }
		return [
			nameOf(function () { call() = log.push("not"); }),
			nameOf(function () { call() += log.push("not"); }),
			nameOf(function () { call()++; }),
			nameOf(function () { for (call() of [1]); }),
			log
		];
	`)(outcome);

exports.whatACallWasGiven = () =>
	new Function(`
		function inner() { return [outer.arguments.length, outer.arguments[1], inner.caller === outer]; }
		function outer() { return inner(); }
		function thrown() { throw 1; }
		try { thrown(1); } catch (err) {}
		return [outer(1, 2, 3), outer.arguments, thrown.arguments];
	`)();

exports.syntaxErrors = () =>
	[
		"1 = 2",
		"1++",
		"--1",
		"[1] = 2",
		"({ a: 1 } = 2)",
		"({ a = 1 })",
		"for (1 of []) ;",
		"if (",
		"a b",
		"a 1",
		"a 'b'",
		"a `b",
		"var if",
		"}",
		"'use strict'; 010",
		"'use strict'; with (a) {}",
		"'use strict'; delete a",
		"a: { continue a }",
		"continue",
		"break b",
		"let a; let a",
		"return",
		"new.target",
		"super()",
		"const a",
		"switch (1) { default: default: }",
		"try {}",
		"/(/",
		"class A { constructor() {} constructor() {} }",
		"(a, a) => 1",
		"-1 ** 2"
	].map((source) => outcome(() => evaluate(source)));

exports.messages = () => [
	outcome(() => Error.prototype.toString.call("text")),
	outcome(() => RegExp.prototype.test.call("text")),
	outcome(() => Promise.all.call(1)),
	outcome(() => [...{ [Symbol.iterator]: () => 1 }]),
	outcome(() => [...{ [Symbol.iterator]: () => ({ next: () => "text" }) }]),
	outcome(() => {
		class Holder {
			get #value() {
				return 1;
			}

			run() {
				this.#value = 1;
			}
		}
		new Holder().run();
	}),
	outcome(() => Error.captureStackTrace(Object.freeze({}))),
	outcome(() => {
		const error = new Error("text");
		error.stack = undefined;
		return error.stack;
	})
];

exports.timerNames = () => [clearTimeout.name, clearInterval.name];
