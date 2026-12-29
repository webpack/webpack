"use strict";

// Code made from strings: what `eval` and the function constructors see, give and refuse.

/* eslint-disable no-eval, no-new-func */

const outcome = (run) => {
	try {
		return run();
	} catch (err) {
		return err.name;
	}
};
const sloppy = (body, ...args) => new Function(...args.slice(1), body)(args[0]);

exports.completions = () =>
	[
		"1; if (false) 2",
		"1; if (true) {}",
		"1; do { 2; break; } while (true)",
		"1; for (var i = 0; i < 3; i++) i",
		"1; for (var i = 0; i < 3; i++) { if (i) continue; 'x' }",
		"2; switch (1) { case 1: 'a'; case 2: 'b'; break; default: 'c' }",
		"3; try { 4 } finally { 5 }",
		"3; do { try { 4 } finally { 5; break; } } while (0)",
		"3; try { throw 1 } catch (e) { e + 1 }",
		"4; var x = 5",
		"4; function f() {}",
		"5; {}",
		"6; l: { 7; break l; }",
		"8; with ({ a: 9 }) a",
		"",
		"let y = 1; y + 1",
		"({ a: 1 }).a",
		"1; ;;;",
		"while (false);",
		"9; class C {}"
	].map((text) => (0, eval)(text));
exports.scopes = () => {
	let a = 1;
	const b = 2;
	const inner = (c) => {
		var d = 4;
		return eval("a += b + c + d; var e = a; e * 2");
	};
	return [inner(3), a, inner(1), a];
};
exports.addsVariables = () =>
	sloppy(
		`
		var out = [];
		var known = 1;
		function read() { return typeof added + typeof own; }
		out.push(read());
		eval("var added = 1; function own() { return this === undefined || this === globalThis; } var known = 2;");
		out.push(read(), added, own(), known, delete added, typeof added, delete known, known);
		(() => { eval("var added = 'arrow'"); out.push(added); })();
		out.push(typeof added);
		for (let i = 0; i < 2; i++) { eval("var last = i"); }
		out.push(last);
		return out;
	`
	);
exports.parameters = () =>
	sloppy(
		`
		function f(a, b = eval("var c = a; c + 1"), d = () => typeof c) {
			var c = "body";
			return [a, b, d(), c, eval("arguments.length"), eval("a = 9; arguments[0]")];
		}
		function g(a) { eval("a = 5"); return arguments[0]; }
		function h(a) { arguments[0] = 7; return eval("a"); }
		return [f(1), g(1), h(1)];
	`
	);
exports.strict = () => [
	outcome(() => eval("undeclared = 1")),
	outcome(() => eval("var leaks = 1; typeof leaks")),
	typeof leaks,
	outcome(() => eval("with ({}) 1")),
	outcome(() => (0, eval)("(function () { return typeof this; })()")),
	eval("(function () { return this; })()")
];
exports.errors = () =>
	[
		"var let = 1; let = 2; let",
		"1 +",
		"return 1",
		"break",
		"new.target",
		"super.x",
		"super()",
		"let a; let a",
		"await 1",
		"#x in {}",
		"class A { constructor() { super(); } }",
		"}); (function () {",
		"for (;;) { ",
		"'use strict'; var public"
	].map((text) => outcome(() => sloppy("return eval(text)", text, "text")));
exports.clashes = () => [
	outcome(() => sloppy("let x = 1; eval('var x = 2'); return x;")),
	outcome(() => sloppy("let x = 1; { eval('var x = 2'); } return x;")),
	outcome(() => sloppy("{ let x = 1; { eval('var x = 2'); } return x; }")),
	outcome(() =>
		sloppy("try { throw 1 } catch (x) { eval('var x = 2'); return x; }")
	),
	outcome(() => sloppy("eval('let x = 2'); return typeof x;")),
	outcome(() => sloppy("const x = 1; return eval('x = 2');")),
	outcome(() => sloppy("return eval('x'); let x = 1;"))
];
exports.functions = () => {
	const add = new Function("a", "b = 2, ...rest", "return a + b + rest.length");
	const made = new Function("return new.target === undefined ? this : new.target");
	return [
		add(1),
		add(1, 1, 1, 1),
		add.length,
		add.name,
		String(add),
		String(new Function()),
		new made() instanceof made,
		typeof new Function("return typeof anonymous")(),
		new Function("return typeof anonymous")(),
		new Function("a //", "return a")(5),
		outcome(() => new Function("/*", "*/){")),
		outcome(() => new Function("a", "b)", "")),
		outcome(() => new Function("a, a", "'use strict'")),
		Function("return this")() === globalThis
	];
};
exports.kinds = () => {
	const GeneratorFunction = Object.getPrototypeOf(function* () {}).constructor;
	const generate = new GeneratorFunction(
		"n",
		"try { for (let i = 0; i < n; i++) { const got = yield i * 2; if (got) yield got; } return 'end'; } finally { yield 'finally'; }"
	);
	const it = generate(3);
	const seen = [it.next(), it.next("got"), it.next(), it.return("early"), it.next()];
	return [
		seen,
		[...generate(4)],
		String(generate),
		Object.getPrototypeOf(generate) === GeneratorFunction.prototype,
		outcome(() => new generate())
	];
};
exports.classes = () => {
	class Base {
		constructor(x) {
			this.x = x;
		}

		get twice() {
			return this.x * 2;
		}
	}
	class Derived extends Base {
		#hidden = 3;

		field = eval("this.x + 1");

		constructor() {
			eval("super(5)");
			this.target = eval("new.target.name");
		}

		run() {
			return eval("this.#hidden += super.twice; [this.#hidden, #hidden in this]");
		}
	}
	const Made = (0, eval)(
		"class Made { static #count = 0; static add() { return ++Made.#count; } static { this.block = 1; } ['a' + 1]() { return super.toString === Object.prototype.toString; } }; Made"
	);
	const it = new Derived();
	return [
		it.x,
		it.field,
		it.target,
		it.run(),
		Made.add(),
		Made.add(),
		Made.block,
		new Made().a1(),
		Made.name
	];
};
exports.calls = () => {
	const compiled = (f, ...args) => f(...args);
	return (0, eval)(`(compiled) => {
		const { a, ...rest } = { a: 1, b: 2, c: 3 };
		const [x, , y = 4, ...z] = [1, 2, undefined, 5, 6];
		const list = [];
		outer: for (const i of [1, 2, 3]) {
			for (const j in { p: 1, q: 2 }) {
				if (i === 2) continue outer;
				if (i === 3) break outer;
				list.push(i + j);
			}
		}
		let text = "";
		for (let i = 0, fs = []; i < 3; i++) { fs.push(() => i); if (i === 2) text = fs.map((f) => f()).join(); }
		const tag = (parts, ...values) => parts.raw.join("|") + values.join();
		return [a, rest, x, y, z, list, text, tag\`a\${1}b\\n\${2}\`, compiled((p, q = p) => p + q, 2), null ?? 1, 0 || 2, ({ x: { y: 3 } })?.x?.y, 2 ** 5, 7 % 4, -7 >>> 28, ~5, typeof undefined, "a" in { a: 1 }, 10n ** 20n];
	}`)(compiled);
};
exports.recursion = () => [
	(0, eval)("(function f(n) { return n < 2 ? n : f(n - 1) + f(n - 2); })")(15),
	outcome(() => (0, eval)("(function f() { return f(); })")())
];
exports.asynchronous = () =>
	(0, eval)(`(async () => {
		const seen = [];
		async function* count() { for (let i = 0; i < 3; i++) { await null; yield i; } }
		for await (const i of count()) seen.push(i);
		try { await Promise.reject(new TypeError("no")); } catch (err) { seen.push(err.message); }
		return seen;
	})()`);
exports.others = () => {
	const { eval: own } = { eval: (x) => `own ${x}` };
	return [
		own("1"),
		sloppy("const eval = (x) => x + '!'; return eval('a');"),
		eval(5),
		eval(),
		eval(...["1 + 1", "2"]),
		eval?.("typeof own"),
		(0, eval)("typeof own"),
		eval("typeof own"),
		(eval)("typeof own")
	];
};
exports.nested = () => {
	const x = 1;
	return eval("const y = 2; eval('const z = 3; (() => eval(\"x + y + z\"))()')");
};
