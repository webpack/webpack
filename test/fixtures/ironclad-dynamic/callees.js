// How an error names what was called, constructed or read, compiled and evaluated.
const tryIt = (f) => {
	try {
		return f();
	} catch (err) {
		return `${err.name}: ${err.message}`;
	}
};
const a = 1;
const b = { c: 2, d: {} };
exports.literals = () => [
	tryIt(() => [].foo()),
	tryIt(() => [1, "s", null, a].foo()),
	tryIt(() => [a, , b.c].foo()),
	tryIt(() => ({}).foo()),
	tryIt(() => ({ a, b: 2 }).foo()),
	tryIt(() => /x/g.foo()),
	tryIt(() => "a".foo()),
	tryIt(() => `a`.foo()),
	tryIt(() => `a${a}b${b.c}`.foo()),
	tryIt(() => (1.5).foo()),
	tryIt(() => ""``),
	tryIt(() => [[1], [a + 1]].foo()),
	tryIt(() => [() => 1].foo())
];
exports.operators = () => [
	tryIt(() => (a + b.c + 1).foo()),
	tryIt(() => (a - (1 + a)).foo()),
	tryIt(() => ((a && b) || a).foo()),
	tryIt(() => (!a).foo()),
	tryIt(() => (typeof a).foo()),
	tryIt(() => (void 0)()),
	tryIt(() => (-1).foo()),
	tryIt(() => (a, b).foo()),
	tryIt(() => (a ? b : a).foo()),
	tryIt(() => b[a + 1]()),
	tryIt(() => b["c"]()),
	tryIt(() => b?.c()),
	tryIt(() => (b?.c)())
];
exports.constructors = () =>
	[
		tryIt(() => new b.c()),
		tryIt(() => new b.d.e()),
		tryIt(() => new [].x()),
		tryIt(() => new (a + 1)()),
		tryIt(() => new b()),
		tryIt(() => Reflect.construct(b, [])),
		tryIt(() => new b.c(...[1]).x)
	].slice(0, 6);
exports.evaluated = () =>
	["[].x()", "new b.c", "(a+1)()", "b.c``", "b[a]()", "(b,a).x()"].map((code) =>
		tryIt(() => eval(code))
	);
exports.spread = () => [
	tryIt(() => b.x(...[1])),
	tryIt(() => b.c(1, ...[2])),
	tryIt(() => b.c(...[1], 2)),
	tryIt(() => Symbol("q")(...[1], 2)),
	tryIt(() => Symbol("q".repeat(200))(...[1], 2))
];
exports.privateNames = () => {
	class C {
		#field = 1;
		get #getter() {
			return 1;
		}
		set #setter(value) {}
		#method() {}
		static #own() {}
		static field(value) {
			return value.#field;
		}
		static write(value) {
			value.#field = 1;
		}
		static getter(value) {
			return value.#getter;
		}
		static setter(value) {
			value.#setter = 1;
		}
		static method(value) {
			return value.#method();
		}
		static own(value) {
			return value.#own();
		}
		static has(value) {
			return #field in value;
		}
	}
	return [
		...["field", "write", "getter", "setter", "method", "own"].map((name) =>
			tryIt(() => C[name]({}))
		),
		tryIt(() => C.field(null)),
		tryIt(() => C.write(undefined)),
		tryIt(() => C.has(1)),
		tryIt(() => C.getter(new C()))
	];
};
exports.byBuiltIns = () => {
	const iterable = (value) => ({ [Symbol.iterator]: () => value });
	return [1, "s", null, {}, true].flatMap((value) => [
		tryIt(() => [{ toLocaleString: value }].toLocaleString()),
		tryIt(() => ({ toString: value }).toLocaleString()),
		tryIt(() => new Map(iterable({ next: value }))),
		tryIt(() => `${{ [Symbol.toPrimitive]: value || 1 }}`),
		tryIt(() => Promise.prototype.catch.call({ then: value })),
		tryIt(() => Reflect.apply(value)),
		tryIt(() => new Promise(value)),
		tryIt(() => new Uint8Array(1).map(value))
	]);
};
exports.others = () => {
	const { proxy, revoke } = Proxy.revocable({}, {});
	revoke();
	const own = new Error();
	own.name = own;
	return [
		tryIt(() => Object.prototype.toString.call(proxy)),
		tryIt(() => Reflect.apply(own)),
		tryIt(() => Reflect.apply(undefined)),
		tryIt(() => Date.prototype.setDate.call({}, 1)),
		tryIt(() => Date.prototype.toISOString.call(1)),
		tryIt(() => Date.prototype.getDate.call({})),
		tryIt(() => BigInt("z".repeat(3000)).length).length,
		tryIt(() => Array.prototype.join.call({ length: 4294967296 }, "")),
		tryIt(() =>
			Reflect.ownKeys(
				new Proxy({}, { ownKeys: () => ({ 0: "a", length: 2 ** 33 }) })
			)
		),
		tryIt(() => {
			class A extends "s" {}
		})
	];
};
exports.asyncIterables = async () => {
	const seen = [];
	const x = { y: 1 };
	const f = () => 1;
	for (const run of [
		async () => {
			for await (const item of {});
		},
		async () => {
			for await (const item of x.y);
		},
		async () => {
			for await (const item of f());
		}
	]) {
		try {
			await run();
		} catch (err) {
			seen.push(err.message);
		}
	}
	return seen;
};
exports.anyStack = () => {
	const error = new Error("x");
	error.stack = 1;
	return [error.stack, typeof error.stack];
};
