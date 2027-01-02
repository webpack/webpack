"use strict";

const { parseProgram } = require("../../../lib/javascript/syntax").parser;
const instrument = require("../../../tooling/ironclad/instrument");
const ironcladRuntime = require("../../../tooling/ironclad/runtime");

describe("ironclad/instrument", () => {
	/**
	 * @param {string} code source to instrument
	 * @returns {string} the instrumented source
	 */
	const wrap = (code) => instrument.transform(code, "fixture.js");

	/**
	 * @param {string} code source to instrument
	 * @returns {number} how many allocations were wrapped
	 */
	const count = (code) =>
		(wrap(code).match(/__ironclad\.track\(/g) || []).length;

	it("wraps every expression that is always an object", () => {
		expect(count("const a = {};")).toBe(1);
		expect(count("const a = [];")).toBe(1);
		expect(count("const a = new Map();")).toBe(1);
		expect(count("const a = () => 1;")).toBe(1);
		expect(count("const a = /x/g;")).toBe(1);
		expect(count("const a = class {};")).toBe(1);
		expect(count("const a = function () {};")).toBe(1);
	});

	it("wraps nested allocations too", () => {
		expect(count("const a = { b: [{ c: 1 }] };")).toBe(3);
	});

	it("leaves alone everything a registry cannot hold", () => {
		// `FinalizationRegistry.register` throws on a primitive.
		expect(count("const a = 1;")).toBe(0);
		expect(count('const a = "s";')).toBe(0);
		expect(count("const a = `t${x}`;")).toBe(0);
		expect(count("const a = null;")).toBe(0);
		expect(count("const a = x + y;")).toBe(0);
		expect(count("const a = typeof x;")).toBe(0);
	});

	it("leaves alone what it cannot prove is an object", () => {
		expect(count("const a = b;")).toBe(0);
		expect(count("const a = f();")).toBe(0);
		expect(count("const a = b.c;")).toBe(0);
	});

	it("does not wrap a function that is a method body", () => {
		// `class C { __ironclad.track(m() {}) }` would not parse.
		expect(count("class C { m() {} }")).toBe(0);
		expect(count("const o = { m() {} };")).toBe(1);
		expect(count("const o = { get v() { return 1; } };")).toBe(1);
		expect(count("class C { static m() {} }")).toBe(0);
	});

	it("wraps a declaration but not a class or function statement", () => {
		expect(count("class C {}")).toBe(0);
		expect(count("function f() {}")).toBe(0);
	});

	it("leaves a source the parser cannot read as written", () => {
		expect(wrap("const = ;")).toBe("const = ;");
	});

	it("names the file when instrumenting a source that parses fails", () => {
		const { defineSite } = ironcladRuntime;
		ironcladRuntime.defineSite = () => {
			throw new Error("site table full");
		};
		try {
			expect(() => wrap("const a = {};")).toThrow(
				/ironclad failed to instrument fixture\.js, a bug in ironclad: Error: site table full/
			);
		} finally {
			ironcladRuntime.defineSite = defineSite;
		}
	});

	it("lets a borrow be assigned afresh after its owner's scope ended", () => {
		// From lib/graph/buildChunkGraph.js: `entrypoint` borrows `options` in one branch.
		const code = wrap(
			[
				"function f(make, flag) {",
				"\tlet result;",
				"\tif (flag) {",
				"\t\tconst options = {};",
				"\t\tresult = make(options);",
				"\t} else {",
				"\t\tresult = make(null);",
				"\t}",
				"\treturn result;",
				"}"
			].join("\n")
		);
		expect(code).toContain("result = make(null)");
		expect(code).toMatch(
			/\(__ironclad\.outlived\(__ironclad\.assigned\(result, \d+\), \[\d+\]\)\)/
		);
	});

	it("starts a `let` without a value unassigned, and checks each read", () => {
		const code = wrap(
			"function f(list) { let a; let b, c = 1; for (let d of list) a = d; b += c; return { a }; }"
		);
		expect(code).toContain("/*let*/;( a = __ironclad.unassigned);");
		expect(code).toContain("/*let*/;( b = __ironclad.unassigned, c = 1);");
		expect(code).toContain("for (let d of __ironclad.iterate(list, ");
		expect(code).not.toContain("rebound");
		expect(code).toMatch(/\(b = __ironclad\.assigned\(b, \d+\), b \+= c\)/);
		expect(code).toMatch(/\{ a: __ironclad\.assigned\(a, \d+\) \}/);
	});

	it("produces source that still parses", () => {
		const code = [
			"class C extends Object {",
			"\tconstructor() {",
			"\t\tsuper();",
			"\t\tthis.state = { a: [1] };",
			"\t}",
			"\tstatic make() {",
			"\t\treturn new C();",
			"\t}",
			"}",
			"const run = async () => {",
			"\tfor await (const x of src) await Promise.all([x]);",
			"};",
			"module.exports = { C, run };"
		].join("\n");
		expect(() => {
			parseProgram(wrap(code), 0, { sourceType: "script" });
		}).not.toThrow();
	});

	it("drops each binding at the end of its scope, unless a closure captures it", () => {
		const code = wrap(
			[
				"function f(p) {",
				"\tconst a = 1, b = 2;",
				"\tconst c = p;",
				"\t{",
				"\t\tlet d = c;",
				"\t}",
				"\ttry {} catch (e) {}",
				"\tfor (const x of [c]) d2(x);",
				"\tfor (let i = 0; i < 1; i++) d2(i);",
				"\treturn () => a;",
				"}"
			].join("\n")
		);
		// `a` is captured, so its declaration, `b` with it, stays as it is.
		expect(code).toContain("const a = ");
		expect(code).toContain("/*const*/;( c = ");
		expect(code).toMatch(/\{ let c; try \{/);
		expect(code).toContain("} finally { p = c = void 0; }");
		expect(code).toContain("{ let d; try {");
		expect(code).toContain("} finally { d = void 0; }");
		expect(code).toContain("catch (e) { __ironclad.caught(__ironcladTry0);");
		expect(code).toContain("try {  } finally { e = void 0; }}");
		expect(code).toContain("for (/*const*/let x of");
		expect(code).toContain("} finally { x = void 0; } }");
		// Nothing captures `i`, so it is declared in front of the loop.
		expect(code).toContain("{ let i; try { for (/*let*/( i = ");
		expect(code).toContain("} finally { i = void 0; } }");
	});

	it("drops in a switch, a static block, a concise arrow and at a borrow's last use", () => {
		const code = wrap(
			[
				"const double = (x) => x * 2;",
				"function f(n, map) {",
				"\tswitch (n) {",
				"\t\tdefault:",
				"\t\t\tconst m = n;",
				"\t\t\tuse(m);",
				"\t}",
				"\t/** @type {Borrowed<Entry[]>} */",
				"\tconst entries = map.entries;",
				"\tconst size = entries.length;",
				"\treturn size;",
				"}",
				"class C {",
				"\tstatic {",
				"\t\tconst base = 1;",
				"\t\tuse(base);",
				"\t}",
				"}"
			].join("\n")
		);
		// Dropped when the body ends, by a value or a throw.
		expect(code).toContain(
			"try { return ( x * 2); } finally { x = void 0; } }"
		);
		expect(code).toContain("{ let m; try { switch (");
		expect(code).toContain("} } finally { m = void 0; } }");
		expect(code).toMatch(
			/\(__ironclad\.dropped\(entries, entries = void 0\)\)\.length/
		);
		expect(code).toContain("static { let base; try {");
		expect(code).toContain("} finally { base = void 0; }}");
	});

	it("checks a read that may run before its moved declaration", () => {
		const code = wrap(
			[
				"function f(n) {",
				"\tuse(a);",
				"\tlet a = 1;",
				"\tuse(a);",
				"\tswitch (n) {",
				"\t\tcase 1:",
				"\t\t\tconst b = 2;",
				"\t\t\tuse(b);",
				"\t\tdefault:",
				"\t\t\tuse(b);",
				"\t}",
				"}"
			].join("\n")
		);
		expect(code).toContain("let a = __ironclad.uninitialized;");
		expect(code).toContain("__ironclad.initialized((__ironclad.pass(a, ");
		expect(code.match(/initialized\(/g)).toHaveLength(2);
		expect(code).toContain(
			"{ let b = __ironclad.uninitialized; try { switch ("
		);
		expect(code).toContain("__ironclad.initialized((__ironclad.pass(b, ");
	});

	it("drops what built-in callbacks capture once no callback escaped", () => {
		const code = wrap(
			[
				"function f(list, offset) {",
				"\treturn list.map((item) => item + offset);",
				"}",
				"function g(list, offset) {",
				"\tconst later = () => offset;",
				"\treturn list.map(later);",
				"}"
			].join("\n")
		);
		expect(code).toMatch(
			/let (__ironcladScope\d+) = \{ escaped: false \};[\s\S]*__ironclad\.receiver\(list, "map", \1\)[\s\S]*if \(!\1\.escaped\) \{ offset = void 0; \}/
		);
		// From lib/javascript/ConstPlugin.js: two calls that start at `list`.
		const chained = wrap(
			[
				"function h(list, offset) {",
				"\treturn list.map((item) => item + offset).filter((item) => item > offset);",
				"}"
			].join("\n")
		);
		expect(chained).toMatch(
			/__ironclad\.receiver\([\s\S]*__ironclad\.receiver\(list, "map", (__ironcladScope\d+)\)[\s\S]*, "filter", \1\)\.filter\(/
		);
		// `later` is no callback written in the call, so `offset` may outlive it.
		expect(code.match(/offset = void 0/g)).toHaveLength(1);
	});

	it("keeps a borrow until a loop that reads it again is done", () => {
		const code = wrap(
			[
				"function f(map, list) {",
				"\t/** @type {Borrowed<Entry[]>} */",
				"\tconst entries = map.entries;",
				"\tfor (const item of list) use(entries, item);",
				"}"
			].join("\n")
		);
		expect(code).not.toContain("entries = void 0))");
		expect(code).toContain("} finally { map = list = entries = void 0; }}");
	});

	it("reads a value's markers off its declaration only, as Rust's `static` and `let mut`", () => {
		/**
		 * @param {string} code source
		 * @returns {[string | null, string | null]} marker and lifetime of its last site
		 */
		const annotation = (code) => {
			wrap(code);
			const site = ironcladRuntime.sites[ironcladRuntime.sites.length - 1];
			return [site.declared, site.lifetime];
		};
		expect(
			annotation(
				'/** @type {RefCell<Map<string, number>, "static">} */\nconst a = new Map();'
			)
		).toEqual([null, "'static"]);
		expect(
			annotation('/** @type {Mutable<number[], "static">} */\nconst b = [];')
		).toEqual([null, "'static"]);
		expect(annotation("/** 'static */\nconst c = new Map();")).toEqual([
			null,
			"'static"
		]);
		expect(
			annotation("/** @type {FnOnce<() => void>} */\nconst d = () => {};")
		).toEqual(["once", null]);
		// A tag says what its type does, and nothing in front of a value.
		expect(annotation("/** @once */\nconst f = () => {};")).toEqual([
			"once",
			null
		]);
		expect(annotation("list.push(/** @move */ {});")).toEqual([null, null]);
	});

	it("lends each parameter a function's JSDoc borrows", () => {
		const code = wrap(
			[
				"/**",
				" * @param {Borrowed<number>} input read",
				" * @param {MutablyBorrowed<number[]>} output written",
				" * @param {number[]} other taken",
				" */",
				"function fill(input, output, other) {",
				'\t"use strict";',
				"\toutput.push(input);",
				"}"
			].join("\n")
		);
		expect(code).toMatch(
			/"use strict"; try \{ {2}const __ironcladCall = __ironclad\.enter\(\); input = __ironclad\.borrow\(input, \d+, __ironcladCall\); output = __ironclad\.borrow\(output, \d+, __ironcladCall\); other = __ironclad\.take\(other, \d+\); __ironclad\.claim\(input, \d+\); try \{/
		);
		expect(code).toMatch(
			/\} finally \{ __ironclad\.leave\(__ironcladCall\); \} {2}\} finally \{ input = output = other = void 0; \}\}$/
		);
		// Says nothing, so it is taken by value, as in Rust.
		expect(code).toMatch(/other = __ironclad\.take\(other, \d+\);/);
		const [input, output] = ironcladRuntime.loans.slice(-3);
		expect([input.callee, input.parameter, input.kind]).toEqual([
			"fill",
			"input",
			"borrow"
		]);
		expect([output.parameter, output.kind]).toEqual(["output", "borrowMut"]);
	});

	it("turns a concise arrow into a block that ends its borrows", () => {
		const code = wrap(
			"/** @param {Borrowed<Item>} item lent */\nconst first = (item) => [item];"
		);
		expect(code).toMatch(
			/\(item\) => \{ const __ironcladCall = __ironclad\.enter\(\); item = __ironclad\.borrow\(item, \d+, __ironcladCall\); try \{ try \{ return __ironclad\.returned\(\( __ironclad\.track\(\[item\], \d+\)\), \d+, \[\]\); \} finally \{ item = void 0; \} \} finally \{ __ironclad\.leave\(__ironcladCall\); \} \}, \d+\)/
		);
		expect(() => {
			parseProgram(code, 0, { sourceType: "script" });
		}).not.toThrow();
	});

	it("hands a moved parameter over untouched", () => {
		const code = wrap(
			"/** @param {Node} child taken */\nfunction adopt(child) {}"
		);
		expect(code).toMatch(/child = __ironclad\.take\(child, \d+\);/);
		const loan = ironcladRuntime.loans[ironcladRuntime.loans.length - 1];
		expect([loan.callee, loan.parameter, loan.kind]).toEqual([
			"adopt",
			"child",
			"move"
		]);
	});

	it("lends each parameter a tag borrows, as its type would", () => {
		wrap(
			[
				"/**",
				" * @b input",
				" * @bm output",
				" * @mut other",
				" */",
				"function fill(input, output, other) {}"
			].join("\n")
		);
		expect(
			ironcladRuntime.loans
				.slice(-3)
				.map((loan) => [loan.parameter, loan.kind, loan.implicit])
		).toEqual([
			["input", "borrow", false],
			["output", "borrowMut", false],
			["other", "move", true]
		]);
	});

	it("takes a parameter that says nothing by value, a callback's included", () => {
		const named = wrap("function remember(item) {}");
		expect(named).toMatch(/item = __ironclad\.take\(item, \d+\);/);
		expect(named).not.toMatch(/__ironclad\.enter/);
		expect(wrap("items.forEach((item) => use(item));")).toMatch(
			/item = __ironclad\.take\(item, \d+\);/
		);
		expect(ironcladRuntime.loans[ironcladRuntime.loans.length - 1].callee).toBe(
			"items.forEach callback"
		);
		const annotated = wrap(
			"items.forEach(/** @param {MutablyBorrowed<Item>} item */ function (item) { item.seen = true; });"
		);
		expect(annotated).toMatch(
			/item = __ironclad\.borrow\(item, \d+, __ironcladCall\);/
		);
		wrap("new Promise((resolve) => resolve());");
		expect(ironcladRuntime.loans[ironcladRuntime.loans.length - 1].callee).toBe(
			"new Promise callback"
		);
	});

	it("finds a concise arrow's => past a comment that also holds one", () => {
		const code = wrap(
			"use((template) =>\n\t/** @type {{ get: () => number }} */ (template).get());"
		);
		expect(code).toMatch(
			/\(template\) => \{ template = __ironclad\.take\(template, \d+\); try \{ return \(\n/
		);
		expect(() => {
			parseProgram(code, 0, { sourceType: "script" });
		}).not.toThrow();
	});

	it("lets a lifetime named on @returns or 'static outlive the call", () => {
		wrap(
			[
				"const holder = {",
				"\t/**",
				'\t * @param {Borrowed<object, "a">} value lent',
				'\t * @param {Borrowed<object, "b">} other lent',
				'\t * @param {MutablyBorrowed<object, "static">} kept kept',
				'\t * @returns {Borrowed<object, "a">} \'b in its text names none',
				"\t */",
				"\tpick(value, other, kept) { return value; }",
				"};"
			].join("\n")
		);
		expect(
			ironcladRuntime.loans
				.slice(-3)
				.map((loan) => [loan.callee, loan.parameter, loan.outlivesCall])
		).toEqual([
			["pick", "value", true],
			["pick", "other", false],
			["pick", "kept", true]
		]);
	});

	it("checks writes through an immutable binding, and none through a `RefCell<T>` one", () => {
		const code = wrap(
			[
				"const a = {};",
				"a.x = 1;",
				"delete a.x;",
				"a.list.push(1);",
				"let n = 0;",
				"n++;",
				// At module level `Mutable<T>` is `static mut`; `RefCell<T>` is changed safely.
				"/** @type {RefCell<number[]>} */ const b = [];",
				"b.x = 1;",
				"b.push(1);"
			].join("\n")
		);
		expect(code).toMatch(
			/\(__ironclad\.wrote\(\d+, "x", a\), a\.x = __ironclad\.storedIn\(a, 1\)\);/
		);
		expect(code).toMatch(/\(__ironclad\.wrote\(\d+, "x", a\), delete a\.x\);/);
		expect(code).toMatch(
			/__ironclad\.called\(__ironclad\.mark\(\), __ironclad\.via\(a\.list, \d+, "push", "list", a\)\.push\(1\)\);/
		);
		expect(code).toContain("\nn++;");
		expect(code).toMatch(
			/\nb\.x = __ironclad\.storedIn\(b, 1\);\nb\.push\(1\);$/
		);
	});

	it("lets a `let` be given another value, but no `static mut`", () => {
		expect(wrap("for (let i = 0; i < 3; i++) { i += 1; }")).not.toContain(
			"rebound"
		);
		expect(
			wrap(
				"/** @type {Mutable<number>} */ let n = 0;\nconst step = () => { n += 1; };"
			)
		).toMatch(/\(__ironclad\.rebound\(\d+\), n \+= 1\)/);
	});

	it("nests wrappers that start where a tracked literal does", () => {
		const code = wrap("const x = {};\n[].concat(x).length;");
		expect(code).toMatch(
			/__ironclad\.called\(__ironclad\.mark\(\), __ironclad\.track\(\[\], \d+\)\.concat\(__ironclad\.lent\(\(__ironclad\.pass\(x, \d+\)\), \d+\)\)\)\.length;/
		);
	});

	it("wraps an optional chain whole, so it still short-circuits", () => {
		const code = wrap("const a = [];\na?.b.push(a);");
		expect(code).toMatch(
			/\n__ironclad\.called\(__ironclad\.mark\(\), \(__ironclad\.usePath\(a, \d+, "b\.push", false\)\)\?\.b\.push\(/
		);
		/**
		 * @param {string} body a function body
		 * @returns {unknown} what it returns once instrumented
		 */
		const run = (body) => {
			const loaded = { exports: () => undefined };
			require("vm").compileFunction(wrap(`module.exports = () => {${body}};`), [
				"module",
				"__ironclad"
			])(loaded, ironcladRuntime);
			return loaded.exports();
		};
		const body =
			"const o = { id: 1 }; const a = null; const m = { f: (x) => ({ g: x.id }) };" +
			"return [a?.f(o), a?.b.f(o).g, m?.f(o).g, m.f?.(o).g];";
		expect(run(body)).toEqual(new Function(body)());
	});

	it("leaves a file it cannot parse untouched", () => {
		expect(wrap("const = ;")).toBe("const = ;");
	});
});

// What survives is V8's answer (closures share a context there); Bun and Deno
// also run unit tests, and neither collects the way these cases pin down.
const describeOnNode =
	"Bun" in globalThis || "Deno" in globalThis ? describe.skip : describe;

// Node.js parses `using` from 24 on: a case running it is skipped before.
const parsesUsing = (() => {
	try {
		new Function("{ using x = null; }");
		return true;
	} catch (_err) {
		return false;
	}
})();
const itParsingUsing = parsesUsing ? it : it.skip;

describeOnNode("ironclad/lifetimes", () => {
	const fs = require("fs");
	const path = require("path");
	const vm = require("vm");
	const { matchKindSnapshot } = require("../../harness/snapshot");

	const CASES = path.join(__dirname, "../../ironcladCases");

	/** @typedef {import("../../../tooling/ironclad/runtime").Owner} Fixture */

	/** @type {Map<string, { exports: EXPECTED_ANY }>} */
	const loadedModules = new Map();

	/**
	 * Loads a case's module the way the `require` hook does: instrumented, its
	 * top-level code run as a module load, and its own `./` requires likewise.
	 * @param {string} file module, relative to the cases, as reported
	 * @returns {{ exports: EXPECTED_ANY }} its module record
	 */
	const load = (file) => {
		const cached = loadedModules.get(file);
		if (cached) return cached;
		const code = fs.readFileSync(path.join(CASES, file), "utf8");
		const loaded = { exports: {} };
		loadedModules.set(file, loaded);
		/**
		 * @param {string} request what the module requires
		 * @returns {EXPECTED_ANY} its exports
		 */
		const requireFromCase = (request) =>
			request.startsWith("./")
				? load(
						path.join(path.dirname(file), request).replace(/(\.js)?$/, ".js")
					).exports
				: require(request);
		// Named, so a stack frame maps back to the case as written.
		const filename = path.join(CASES, file);
		const { code: instrumented, plan } = instrument.instrument(
			code,
			file,
			path.join(CASES, file)
		);
		ironcladRuntime.defineSource(
			filename,
			file,
			code,
			instrumented,
			/** @type {import("../../../tooling/ironclad/coverage").CoveragePlan} */ (
				plan
			)
		);
		ironcladRuntime.evaluate(() =>
			vm.compileFunction(
				instrumented,
				["module", "exports", "require", "__ironclad"],
				{ filename }
			)(loaded, loaded.exports, requireFromCase, ironcladRuntime)
		);
		return loaded;
	};

	/** @type {Map<string, string[]>} */
	const codesByCase = new Map();

	for (const name of fs.readdirSync(CASES).sort()) {
		(name.startsWith("using-") ? itParsingUsing : it)(name, async () => {
			const file = `${name}/index.js`;
			const result = await ironcladRuntime.audit(
				/** @type {Fixture} */ (load(file).exports)
			);
			// The case's directory, so modules it requires are reported too.
			const scoped = { ...result, file: `${name}/` };
			codesByCase.set(name, ironcladRuntime.rustCodesOf(scoped));
			matchKindSnapshot(
				path.join(CASES, name),
				"ironclad",
				`${
					ironcladRuntime.formatProblems(scoped) || "no problems"
				}\n\n--details\n${ironcladRuntime.formatAudit(scoped)}`
			);
		});
	}

	// A case's `main.rs` is the same program written in Rust: rustc must reject
	// it with exactly the codes ironclad reports, and accept it when ironclad does.
	const { spawnSync } = require("child_process");
	const os = require("os");
	const hasRustc = spawnSync("rustc", ["--version"]).status === 0;
	const itWithRustc = hasRustc ? it : it.skip;

	/**
	 * @param {string} name the case
	 * @returns {string[]} the error codes rustc reports for its `main.rs`, sorted, with `uncoded` for an error without one
	 */
	const rustcCodes = (name) => {
		const { stderr } = spawnSync(
			"rustc",
			[
				"--edition",
				"2021",
				"--crate-type",
				"bin",
				"--emit=metadata",
				"--error-format=json",
				"-o",
				path.join(os.tmpdir(), `ironclad-${name}.rmeta`),
				path.join(CASES, name, "main.rs")
			],
			{ encoding: "utf8" }
		);
		/** @type {Set<string>} */
		const codes = new Set();
		for (const line of stderr.split("\n")) {
			if (!line.startsWith("{")) continue;
			const diagnostic = JSON.parse(line);
			if (diagnostic.level !== "error") continue;
			if (diagnostic.code) codes.add(diagnostic.code.code);
			else if (!diagnostic.message.startsWith("aborting due to")) {
				codes.add("uncoded");
			}
		}
		return [...codes].sort();
	};

	for (const name of fs.readdirSync(CASES).sort()) {
		if (!fs.existsSync(path.join(CASES, name, "main.rs"))) continue;
		(name.startsWith("using-") && !parsesUsing ? it.skip : itWithRustc)(
			`${name} matches rustc`,
			() => {
				expect(rustcCodes(name)).toEqual(codesByCase.get(name));
			}
		);
	}
});

describeOnNode("ironclad/leaks", () => {
	const path = require("path");
	const root = path.join(__dirname, "../../..");

	/**
	 * @param {NodeJS.ProcessEnv=} env what the run sees besides this process's own
	 * @returns {{ status: number | null, stdout: string, stderr: string }} what `--leaks` says of the fixture
	 */
	const check = (env) => {
		const { status, stdout, stderr } = require("child_process").spawnSync(
			process.execPath,
			[
				"--expose-gc",
				path.join(root, "tooling/ironclad/instrument.js"),
				"--run",
				path.join(root, "test/fixtures/ironclad-leaks/index.js"),
				"--leaks"
			],
			{ encoding: "utf8", env: { ...process.env, ...env } }
		);
		return { status, stdout, stderr };
	};

	it("fails on what every run leaves more of, and not on what the first one cached", () => {
		const { status, stdout, stderr } = check();
		expect(stderr).toBe("");
		expect(stdout.replace(/ {2,}/g, "  ")).toBe(
			[
				"index.js:20:12  error  ObjectExpression: 1, 1, 1 more left after each run of the same work; something keeps them  leak",
				"index.js:21:13  error  ArrowFunctionExpression: 1, 1, 1 more left after each run of the same work; something keeps them  leak",
				"",
				"\u2716 2 leaks",
				""
			].join("\n")
		);
		expect(status).toBe(1);
	});

	it("passes when nothing grows", () => {
		expect(check({ IRONCLAD_NO_LEAK: "1" })).toEqual({
			status: 0,
			stdout: "",
			stderr: ""
		});
	});

	it("counts an allocation where it stands, and a method with its class", () => {
		/**
		 * @param {string} code source to instrument
		 * @returns {string} the source, its site numbers left out
		 */
		const counted = (code) =>
			instrument
				.instrumentAllocations(code, "fixture.js")
				.replace(/, \d+\)/g, ", 0)");
		expect(counted("const a = [{}];")).toBe(
			"const a = __ironclad.count([__ironclad.count({}, 0)], 0);"
		);
		expect(counted("class A { get b() { return 1; } c() {} }")).toBe(
			"class A { get b() { return 1; } c() {} }"
		);
		expect(counted("const a = { get b() { return /c/; } };")).toBe(
			"const a = __ironclad.count({ get b() { return __ironclad.count(/c/, 0); } }, 0);"
		);
		expect(counted("const a = 'b' + 1;")).toBe("const a = 'b' + 1;");
		expect(() => counted("const = ;")).toThrow(/fixture\.js/);
	});
});

describeOnNode("ironclad/coverage", () => {
	const fs = require("fs");
	const path = require("path");
	const vm = require("vm");
	const coverage = require("../../../tooling/ironclad/coverage");

	it("gives the program its own copy of a file the checker uses", () => {
		const root = path.join(__dirname, "../../..");
		const { stdout } = require("child_process").spawnSync(
			process.execPath,
			[
				"--expose-gc",
				path.join(root, "tooling/ironclad/instrument.js"),
				"--run",
				path.join(root, "test/fixtures/ironclad-own-modules/index.js"),
				"--include",
				path.join(root, "lib/util"),
				"--coverage"
			],
			{ encoding: "utf8" }
		);
		expect(stdout).toMatch(/LocConverter\.js/);
		expect(stdout).not.toMatch(/failed to instrument|Error: /);
	});

	it("reports what ran of what was instrumented", async () => {
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-coverage/index.js"
		);
		const code = fs.readFileSync(filename, "utf8");
		const file = "ironclad-coverage/index.js";
		coverage.start();
		const { code: instrumented, plan } = instrument.instrument(code, file);
		coverage.defineScript(
			file,
			filename,
			code,
			/** @type {import("../../../tooling/ironclad/coverage").CoveragePlan} */ (
				plan
			)
		);
		const loaded = { exports: /** @type {{ run: () => number[] }} */ ({}) };
		ironcladRuntime.evaluate(() =>
			vm.compileFunction(
				instrumented,
				["module", "exports", "require", "__ironclad"],
				{ filename }
			)(loaded, loaded.exports, require, ironcladRuntime)
		);
		expect(loaded.exports.run()).toEqual([2, 4, 5]);
		const tallies = await coverage.take();
		expect([...tallies.keys()]).toEqual([file]);
		expect(coverage.format(tallies)).toBe(
			[
				"coverage: what ran of what was instrumented, in 1 file",
				"  lines        10 of 14  71.4%",
				"  statements   11 of 15  73.3%",
				"  functions    3 of 4    75.0%",
				"  bindings     5 of 7    71.4%",
				"  borrows      2 of 2    100.0%",
				"  moves        1 of 1    100.0%",
				"  allocations  6 of 9    66.7%",
				"  loops        1 of 1    100.0%",
				"  closures     1 of 1    100.0%",
				"  returns      0 of 0    -",
				"  private      0 of 0    -",
				"  drops        5 of 7    71.4%",
				"  callbacks    1 of 1    100.0%",
				"",
				"never ran, by file:",
				"  file                        statements  functions  checks",
				"  ironclad-coverage/index.js  11 of 15    3 of 4     22 of 29"
			].join("\n")
		);
	});

	it("lists no file when everything ran", () => {
		const tallies = new Map([
			[
				"all.js",
				new Map([
					["statements", { instrumented: 2, ran: 2 }],
					["functions", { instrumented: 0, ran: 0 }]
				])
			]
		]);
		expect(coverage.format(tallies)).toBe(
			[
				"coverage: what ran of what was instrumented, in 1 file",
				"  statements  2 of 2  100.0%",
				"  functions   0 of 0  -"
			].join("\n")
		);
	});

	it("leaves no id of the file's own in what it writes", () => {
		const { code } = instrument.instrument(
			"let a = { n: 9007100000000000 }; a = [() => a]; module.exports = a;",
			"ids.js"
		);
		expect(code.match(/90071\d{11}/g)).toEqual(["9007100000000000"]);
	});

	it("has no plan for a file left as written", () => {
		expect(instrument.instrument("const = ;", "broken.js")).toEqual({
			code: "const = ;",
			plan: null
		});
	});
});

describeOnNode("ironclad/drop uses", () => {
	const path = require("path");
	const vm = require("vm");

	it("reports a use after drop where it was called, through inserted text too", () => {
		const id = ironcladRuntime.defineDrop({
			className: "Probe",
			column: 1,
			file: "probe.js",
			line: 1,
			method: "[Symbol.dispose]"
		});
		const instance = {};
		const baseline = ironcladRuntime.checkpoint();
		// No instrumented caller: reported at the class.
		ironcladRuntime.dropRan(instance, id);
		ironcladRuntime.dropRan(instance, id);
		const filename = path.join(__dirname, "probe-drop.js");
		const code = "module.exports = (check) => {\n\tcheck();\n};\n";
		const position = code.indexOf("check();");
		const text = "check(), ";
		const instrumented = code.slice(0, position) + text + code.slice(position);
		ironcladRuntime.defineSource(filename, "probe.js", code, instrumented, {
			positions: [position],
			shifts: [text.length]
		});
		const loaded = {
			exports: /** @type {(check: () => void) => void} */ () => {}
		};
		vm.compileFunction(instrumented, ["module"], { filename })(loaded);
		// The first call sits in inserted text: it maps to where that was inserted.
		loaded.exports(() => ironcladRuntime.notDropped(instance, id, "poll"));
		const found = ironcladRuntime
			.violations(baseline, "end")
			.filter(
				(violation) => violation.drop && violation.drop.className === "Probe"
			);
		expect(
			found.map((violation) => {
				const use =
					/** @type {import("../../../tooling/ironclad/runtime").DropUse} */ (
						violation.dropUse
					);
				return [
					violation.rule,
					use.file,
					use.line,
					use.column,
					violation.objects
				];
			})
		).toEqual([
			["dropped twice", "probe.js", 1, 1, 1],
			["use after drop", "probe.js", 2, 2, 2]
		]);
	});
});

describe("ironclad/private fields", () => {
	it("reads a #field off an `Rc<T>` value's real object, and counts a write", () => {
		const id = ironcladRuntime.defineSite({
			column: 1,
			declared: "shared",
			file: "probe.js",
			kind: "ObjectExpression",
			lifetime: null,
			line: 1
		});
		const object = {};
		const shared = ironcladRuntime.track(object, id);
		expect(shared).not.toBe(object);
		expect(ironcladRuntime.privateField(shared, false)).toBe(object);
		expect(ironcladRuntime.privateField(shared, true)).toBe(object);
		expect(ironcladRuntime.sites[id].sharedWrites).toBe(1);
		expect([...ironcladRuntime.sites[id].sharedCodes]).toEqual(["E0594"]);
	});
});

describe("ironclad/types", () => {
	const fs = require("fs");
	const os = require("os");
	const path = require("path");
	const types = require("../../../tooling/ironclad/types");

	const directory = fs.mkdtempSync(path.join(os.tmpdir(), "ironclad-types-"));
	const main = path.join(directory, "main.js");
	fs.writeFileSync(
		path.join(directory, "shared.js"),
		[
			'/** @typedef {"a" | "b"} Letter */',
			"/** @typedef {Letter} Alias */",
			"/**",
			" * @typedef {object} Shape",
			" * @property {Letter} letter required",
			" * @property {number=} size optional by its type",
			" * @property {string} [label] optional by its name",
			" */",
			"/** @typedef {Shape} Same */",
			"/** @typedef {Second} First */",
			"/** @typedef {First} Second */"
		].join("\n")
	);
	fs.writeFileSync(
		path.join(directory, "other.js"),
		'/** @import Default, { Letter as Renamed } from "./shared" */'
	);
	fs.writeFileSync(
		main,
		[
			'/** @import { Alias, Same } from "./shared" */',
			'/** @import Missing from "./missing" */',
			'/** @import { Renamed } from "./other" */'
		].join("\n")
	);
	afterAll(() => {
		fs.rmSync(directory, { recursive: true, force: true });
	});

	it("follows imports, aliases and import() to a union of literals", () => {
		expect(types.literalUnion("Alias", main)).toEqual(["a", "b"]);
		expect(types.literalUnion("Renamed", main)).toEqual(["a", "b"]);
		expect(types.literalUnion('import("./shared").Letter', main)).toEqual([
			"a",
			"b"
		]);
		expect(types.literalUnion('("a" | "a")', main)).toBeNull();
		expect(types.literalUnion('"a" | number', main)).toBeNull();
	});

	it("reads a property's type, optional when it may be left out", () => {
		expect(types.literalUnion('Same["letter"]', main)).toEqual(["a", "b"]);
		expect(types.allowsUndefined('Same["size"]', main)).toBe(true);
		expect(types.allowsUndefined('Same["label"]', main)).toBe(true);
		expect(types.allowsUndefined('Same["letter"]', main)).toBe(false);
		expect(types.allowsUndefined("string=", main)).toBe(true);
	});

	it("leaves what it cannot follow as written", () => {
		expect(types.members("Missing", main)).toEqual(["Missing"]);
		expect(types.members('Missing["key"]', main)).toEqual(['Missing["key"]']);
		expect(types.members('import("webpack").Thing', main)).toEqual([
			'import("webpack").Thing'
		]);
		expect(types.members("Unknown", path.join(directory, "none.js"))).toEqual([
			"Unknown"
		]);
		expect(types.tagType("/** @param {string} x */", "type")).toBeNull();
		expect(types.tagType("/** @type {string */", "type")).toBeNull();
		// two aliases naming each other end at the depth limit, not in a loop
		expect(
			types.members('import("./shared").First', main).length
		).toBeGreaterThan(0);
		expect(types.tagType("/** @type {{ a: string }} */", "type")).toBe(
			"{ a: string }"
		);
	});
});

describe("ironclad/compile", () => {
	const fs = require("fs");
	const path = require("path");
	const { compile, instantiate } = require("../../../tooling/ironclad/compile");

	it("compiles a program with only directives and comments to a valid empty module", async () => {
		const compiled = await compile(
			'"use strict";\n// nothing yet\n',
			"empty.js"
		);
		expect(compiled.exports).toEqual({});
		expect(instantiate(compiled)).toEqual({});
	});

	it("runs top-level code once, when compiling, unless it calls the host", async () => {
		const START_SECTION = 8;
		const FILE = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/start-up.js"
		);
		/**
		 * @param {Uint8Array} binary a WebAssembly module
		 * @returns {boolean} whether it runs a function when it starts
		 */
		const starts = (binary) => {
			// Past the magic number and version: each section's id and size.
			for (let at = 8; at < binary.length;) {
				if (binary[at++] === START_SECTION) return true;
				let size = 0;
				let shift = 0;
				let byte;
				do {
					byte = binary[at++];
					size |= (byte & 127) << shift;
					shift += 7;
				} while (byte > 127);
				at += size;
			}
			return false;
		};
		const source = fs.readFileSync(FILE, "utf8");
		const kept = await compile(source, "start-up.js", FILE);
		expect(starts(kept.binary)).toBe(false);
		const { at } = instantiate(kept);
		expect([at(0), at(1), at(2)]).toEqual([7, 8, -1]);
		const host = await compile(
			source.replace("= -1;", "= (Math.cos(1) * 1000) | 0;"),
			"start-up.js",
			FILE
		);
		expect(starts(host.binary)).toBe(true);
		const { at: atHost } = instantiate(host);
		expect([atHost(0), atHost(1), atHost(2)]).toEqual([7, 8, 540]);
	});

	it("refuses a program that breaks a rule of the subset", async () => {
		await expect(
			compile(
				'"use strict";\nfunction f(a) {\n\treturn a;\n}\nmodule.exports = { f };\n',
				"untyped.js"
			)
		).rejects.toThrow(
			"untyped.js:2:10: a function returning a value needs a `@returns` type (typed-return)\nuntyped.js:2:12: a parameter needs a `@param` type (typed-parameter)"
		);
	});

	it("refuses each construct it cannot compile yet, with its location", async () => {
		const file = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/refused.js"
		);
		await expect(
			compile(fs.readFileSync(file, "utf8"), "refused.js", file)
		).rejects.toThrow(
			[
				"refused.js:6:1: CallExpression is not supported yet",
				"refused.js:30:9: `**` on `i32` is not supported yet",
				"refused.js:46:2: `count` is not a local of a number type",
				"refused.js:54:9: CallExpression is not supported yet",
				"refused.js:62:6: a variable needs a number type and an initial value",
				"refused.js:70:24: a default is a number or `{}` for now",
				"refused.js:94:10: a conversion from `i64` to `f64` is not supported yet",
				"refused.js:101:9: Literal is not supported yet",
				"refused.js:110:9: LogicalExpression is not supported yet",
				"refused.js:118:9: a bitwise operator on `i64` is not supported yet",
				"refused.js:126:2: UnaryExpression is not supported yet",
				"refused.js:133:2: `defaulted` takes 1 argument",
				"refused.js:141:2: CallExpression is not supported yet",
				"refused.js:149:2: CallExpression is not supported yet",
				"refused.js:159:2: `limit` is a module-level constant",
				"refused.js:169:2: `MAXIMUM_PAGES` of memory.js is not supported yet",
				"refused.js:202:9: an expression needs a number type",
				"refused.js:213:15: leaving a `try` by `break` or `continue` is not supported yet",
				"refused.js:235:9: an expression needs a number type",
				"refused.js:243:9: MemberExpression is not supported yet",
				"refused.js:251:9: CallExpression is not supported yet",
				"refused.js:259:9: CallExpression is not supported yet",
				"refused.js:269:1: an export needs to name a function",
				"refused.js:281:2: `missing` is not a function in this file",
				"refused.js:294:2: an export needs to name a function",
				"refused.js:297:7: a module-level constant needs a number type and a value computed from literals and constants"
			].join("\n")
		);
	});

	it("writes the module from the command line", () => {
		const os = require("os");
		const { execFileSync } = require("child_process");

		const directory = fs.mkdtempSync(path.join(os.tmpdir(), "ironclad-"));
		const input = path.join(directory, "empty.js");
		const output = path.join(directory, "empty.wasm");
		fs.writeFileSync(input, "");
		execFileSync(process.execPath, [
			path.resolve(__dirname, "../../../tooling/ironclad/compile.js"),
			input,
			"-o",
			output
		]);
		expect(WebAssembly.validate(fs.readFileSync(output))).toBe(true);
		fs.rmSync(directory, { recursive: true });
	});
});

describe("ironclad/compiled programs", () => {
	const path = require("path");
	const {
		compare,
		formatMismatch
	} = require("../../../tooling/ironclad/compare");

	/** @typedef {import("../../../tooling/ironclad/compare").Call} Call */

	/**
	 * @param {string} name a program in the fixtures
	 * @param {Call[]} calls what to call
	 * @returns {Promise<string[]>} each call whose result differs, both sides printed
	 */
	const differences = async (name, calls) =>
		(
			await compare(
				path.join(__dirname, `../../fixtures/ironclad-programs/${name}.js`),
				calls
			)
		).map(formatMismatch);

	/**
	 * @param {string} name a function
	 * @param {unknown[][]} inputs each call's arguments
	 * @returns {Call[]} the calls
	 */
	const callsOf = (name, inputs) => inputs.map((args) => [name, args]);

	/**
	 * Fixtures cut short, as a source ending anywhere: a read past the end gives
	 * JavaScript `NaN`, and stops a compiled program that does not look first.
	 * @param {"css" | "html" | "javascript" | "typescript" | "xml"} lang which fixtures
	 * @param {string} file the file each keeps its input in
	 * @param {number} every how many fixtures to go on by
	 * @returns {string[]} the starts and the ends of each short one taken
	 */
	const cutFixtures = (lang, file, every) => {
		const fs = require("fs");
		const root = path.join(__dirname, "../../fixtures", lang);
		/** @type {Set<string>} */
		const cuts = new Set();
		for (const [i, name] of fs.readdirSync(root).sort().entries()) {
			const at = path.join(root, name, file);
			if (i % every !== 0 || !fs.existsSync(at)) continue;
			const source = fs.readFileSync(at, "utf8");
			if (source.length > 200) continue;
			for (let end = 0; end < source.length; end++) {
				cuts.add(source.slice(0, end));
				if (end % 5 === 0) cuts.add(source.slice(end));
			}
		}
		return [...cuts];
	};

	it("gives a string of module state with a reference of its own", async () => {
		expect(
			await differences("state-texts", [
				["keepText", ["a text that is kept"]],
				["keepError", ["a message kept too"]],
				...callsOf("textOf", [[], [], []]),
				...callsOf("messageOf", [[], [], []]),
				["keepText", ["another text, as long"]],
				...callsOf("messageOf", [[], []]),
				...callsOf("textOf", [[], []]),
				["clear", []]
			])
		).toEqual([]);
	});

	/**
	 * @template T
	 * @param {() => T} run what to run
	 * @returns {T | string} what it returns, or the error it throws
	 */
	const outcome = (run) => {
		try {
			return run();
		} catch (error) {
			return `! ${/** @type {Error} */ (error).message}`;
		}
	};

	it("matches Node.js on loops, branches and early returns", async () => {
		expect(
			await differences("loops", [
				...callsOf("fib", [[0], [1], [2], [10], [30], [46], [-3]]),
				...callsOf("isPrime", [
					[-1],
					[0],
					[1],
					[2],
					[3],
					[4],
					[9],
					[17],
					[97],
					[7919]
				]),
				...callsOf("sumOdd", [[0], [1], [2], [9], [10], [100]]),
				...callsOf("quotient", [
					[7, 2],
					[-7, 2],
					[1, 0],
					[-2147483648, -1]
				]),
				...callsOf("mean", [
					[1, 4],
					[0.5, -3]
				]),
				...callsOf("unsigned", [[-1], [5]]),
				...callsOf("sign", [[5], [-5], [0]])
			])
		).toEqual([]);
	});

	it("matches Node.js on conversions, 64-bit integers and f32", async () => {
		const big = BigInt("9223372036854775807");
		expect(
			await differences("conversions", [
				...callsOf(
					"toInt32",
					[
						0,
						1.9,
						-1.9,
						Number.NaN,
						Infinity,
						-Infinity,
						4294967301,
						-12884901895,
						2147483648,
						1e20,
						-1e300
					].map((value) => [value])
				),
				...callsOf("integers", [
					[3, 5],
					[-7, 2],
					[1234, -5678]
				]),
				...callsOf("below", [
					[1, 2],
					[2, 4294967295],
					[4294967295, 2]
				]),
				...callsOf("wide", [
					[BigInt(10), BigInt(3)],
					[BigInt(-10), BigInt(3)],
					[big, BigInt(2)]
				]),
				...callsOf("wideUnsigned", [[BigInt(5)]]),
				...callsOf("toNumber", [[-3, 4000000000, BigInt(-5)]]),
				...callsOf("maths", [
					[2.5, -1.25],
					[-9, 0.5]
				]),
				...callsOf("single", [
					[1.1, 3],
					[-2.5, 200]
				]),
				...callsOf("callsNothing", [[5], [-1]]),
				...callsOf("nothing", [[3]])
			])
		).toEqual([]);
	});

	it("matches Node.js on recursion, calls in both directions and module-level constants", async () => {
		expect(
			await differences("calls", [
				...callsOf("fib", [[0], [1], [2], [10], [20]]),
				...callsOf("isEven", [[0], [1], [7], [100]]),
				...callsOf("isOdd", [[0], [3], [8]]),
				...callsOf("digits", [[0], [9], [10], [-12345], [2147483647]]),
				...callsOf("report", [[0], [10], [25], [60]]),
				...callsOf("shifted", [[BigInt(3)]])
			])
		).toEqual([]);
	});

	it("matches Node.js on switches: tables, fallthrough, nesting, continue and tests in order", async () => {
		const characters = [
			110, 114, 116, 98, 118, 102, 13, 10, 56, 57, 92, 120, 0, -5
		];
		expect(
			await differences("switches", [
				...callsOf(
					"escaped",
					characters.flatMap((ch) => [
						[ch, 10],
						[ch, 65]
					])
				),
				...callsOf(
					"punctuatorLength",
					[46, 42, 37, 47, 40, 125, 65, 0].flatMap((code) =>
						[
							[46, 46],
							[46, 1],
							[50, 0],
							[42, 61],
							[61, 0]
						].map(([next, after]) => [code, next, after])
					)
				),
				...callsOf("countBlanks", [[0], [10], [33], [100]]),
				...callsOf("sparse", [[-1000000], [0], [1000000], [5]]),
				...callsOf("floats", [[0.5], [-1], [Number.NaN], [2]]),
				...callsOf("wide", [
					[BigInt(5), BigInt(5)],
					[BigInt("9007199254740993"), BigInt(1)],
					[BigInt(7), BigInt(1)]
				]),
				...callsOf("shadowed", [
					[1, 7],
					[2, 2],
					[7, 7],
					[9, 7]
				])
			])
		).toEqual([]);
	});

	it("dispatches dense character switches through a br_table", async () => {
		const fs = require("fs");
		const { compile } = require("../../../tooling/ironclad/compile");
		const file = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/switches.js"
		);
		const { binary } = await compile(fs.readFileSync(file, "utf8"), file);
		const { default: binaryen } = await import("binaryen");
		const module = binaryen.readBinary(binary);
		try {
			// `escaped` and `punctuatorLength`; the two-case switches stay comparisons.
			expect(module.emitText().match(/br_table/g)).toHaveLength(2);
		} finally {
			module.dispose();
		}
	});

	it("matches Node.js on a default value made in place and a method picked as a value", async () => {
		expect(
			await differences("default-owner", callsOf("run", [[true], [false]]))
		).toEqual([]);
	});

	it("matches Node.js on typed arrays: a column of numbers, histograms, loops and switches", async () => {
		expect(
			await differences("columns", [
				...callsOf("sumOfSquares", [[0], [10], [1000]]),
				...callsOf("histogram", [
					[3, 100],
					[250, 5000]
				]),
				...callsOf("rows", [[0], [10]]),
				...callsOf("find", [[5], [6], [-4]]),
				...callsOf("at", [[0], [1], [2]]),
				...callsOf("inSwitch", [[1], [2], [3]]),
				...callsOf("through", [[200]])
			])
		).toEqual([]);
	});

	it("releases every typed array it allocates, on each way out of its scope", async () => {
		const fs = require("fs");
		const { compile } = require("../../../tooling/ironclad/compile");
		const file = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/columns.js"
		);
		const { binary } = await compile(fs.readFileSync(file, "utf8"), file);
		const exports =
			/** @type {Record<string, (...args: number[]) => number>} */ (
				new WebAssembly.Instance(new WebAssembly.Module(binary)).exports
			);
		exports.sumOfSquares(1000);
		exports.histogram(250, 5000);
		exports.rows(10);
		exports.find(5);
		exports.find(6);
		exports.at(1);
		exports.inSwitch(1);
		exports.inSwitch(2);
		exports.through(7);
		expect(exports["ironclad.liveBlocks"]()).toBe(0);
		// A trap ends the program, as Rust's `panic=abort`: what it held stays.
		expect(() => exports.at(3)).toThrow("unreachable");
		expect(exports["ironclad.liveBlocks"]()).toBe(1);
	});

	it("refuses what arrays and classes cannot do yet", async () => {
		const fs = require("fs");
		const { compile } = require("../../../tooling/ironclad/compile");
		const file = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/refused-arrays.js"
		);
		await expect(
			compile(fs.readFileSync(file, "utf8"), "refused-arrays.js", file)
		).rejects.toThrow(
			[
				"refused-arrays.js:51:2: CallExpression is not supported yet",
				"refused-arrays.js:61:1: a class may extend only a class of the program",
				"refused-arrays.js:71:3: `Counter` is left out: only constructors and methods are supported in a class yet",
				"refused-arrays.js:81:2: only constructors and methods are supported in a class yet",
				"refused-arrays.js:114:1: the field `closer` holds a value with `[Symbol.dispose]()`, which only its holder's `[Symbol.dispose]()` could run: not supported yet",
				"refused-arrays.js:149:9: `Square.area` overrides `Shape.area` with another signature: an override takes and returns what it overrides, and borrows `this` alike",
				"refused-arrays.js:157:9: `Square.area` overrides `Shape.area` with another signature: an override takes and returns what it overrides, and borrows `this` alike",
				"refused-arrays.js:165:9: CallExpression is not supported yet",
				"refused-arrays.js:170:2: an exported function takes and returns numbers, strings and instances only, an instance taken as `Borrowed<T>`: an array or table is not shared with JavaScript yet",
				"refused-arrays.js:171:2: an exported function takes and returns numbers, strings and instances only, an instance taken as `Borrowed<T>`: an array or table is not shared with JavaScript yet",
				"refused-arrays.js:172:2: an exported function takes and returns numbers, strings and instances only, an instance taken as `Borrowed<T>`: an array or table is not shared with JavaScript yet"
			].join("\n")
		);
	});

	it("refuses what for…of and places without a binding leave out yet, each with where and why", async () => {
		const fs = require("fs");
		const { compile } = require("../../../tooling/ironclad/compile");
		const file = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/refused-iteration.js"
		);
		const iterates =
			"`for…of` iterates an array, a string, a `Map` or a `Set`, or a map's `keys()`, `values()` or `entries()`";
		const names =
			"`for…of` needs a `const` or `let` naming each item, or `[key, value]` for a map's entries";
		await expect(
			compile(fs.readFileSync(file, "utf8"), "refused-iteration.js", file)
		).rejects.toThrow(
			[
				`refused-iteration.js:11:21: ${iterates}`,
				`refused-iteration.js:21:20: ${iterates}`,
				`refused-iteration.js:31:7: ${names}`,
				`refused-iteration.js:41:7: ${names}`,
				"refused-iteration.js:52:19: ArrayPattern is not supported yet",
				"refused-iteration.js:60:2: ArrayExpression is not supported yet"
			].join("\n")
		);
	});

	it("refuses an operator on strings other than `+`, a comparison or an equality", async () => {
		const { compile } = require("../../../tooling/ironclad/compile");
		const file = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/subtracted.js"
		);
		await expect(
			compile(
				[
					'"use strict";',
					"/**",
					" * @param {string} a a string",
					" * @param {string} b another",
					" * @returns {string} what `-` gives",
					" */",
					"function f(a, b) {",
					"\treturn `${a - b}`;",
					"}",
					"module.exports = { f };"
				].join("\n"),
				"subtracted.js",
				file
			)
		).rejects.toThrow(
			"subtracted.js:8:12: `-` on strings is not supported yet"
		);
	});

	it("refuses what maps and sets leave out yet, each with where and why", async () => {
		const fs = require("fs");
		const { compile } = require("../../../tooling/ironclad/compile");
		const file = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/refused-tables.js"
		);
		await expect(
			compile(fs.readFileSync(file, "utf8"), "refused-tables.js", file)
		).rejects.toThrow(
			[
				"refused-tables.js:16:9: CallExpression is not supported yet",
				"refused-tables.js:25:2: CallExpression is not supported yet",
				"refused-tables.js:35:16: NewExpression is not supported yet",
				"refused-tables.js:44:26: ArrayExpression is not supported yet",
				"refused-tables.js:56:2: error[E0502]: cannot borrow `lists` as mutable because it is also borrowed as immutable",
				"refused-tables.js:71:3: error[E0502]: cannot borrow `lists` as mutable because it is also borrowed as immutable",
				"refused-tables.js:84:2: `PAIRS`: ArrayExpression is not supported yet"
			].join("\n")
		);
	});

	it("compiles the parser's small classes unchanged and matches Node.js, releasing each instance", async () => {
		const fs = require("fs");
		const { compile } = require("../../../tooling/ironclad/compile");
		/** @type {Call[]} */
		const calls = [
			...callsOf("moved", [
				[1, 2, 3],
				[10, 0.5, -2]
			]),
			...callsOf("recorded", [
				[-1, -1],
				[4, 7],
				[0, -1]
			]),
			...callsOf("walk", [[0], [10]])
		];
		expect(await differences("classes", calls)).toEqual([]);
		const file = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/classes.js"
		);
		const { binary } = await compile(fs.readFileSync(file, "utf8"), file);
		const exports =
			/** @type {Record<string, (...args: number[]) => number>} */ (
				new WebAssembly.Instance(new WebAssembly.Module(binary)).exports
			);
		for (const [name, args] of calls) {
			exports[name](.../** @type {number[]} */ (args));
		}
		expect(exports["ironclad.liveBlocks"]()).toBe(0);
	});

	it("moves values into functions, out of them and between bindings, releasing each once", async () => {
		const fs = require("fs");
		const { compile } = require("../../../tooling/ironclad/compile");
		/** @type {Call[]} */
		const calls = [
			...callsOf("movesHonoured", [[1], [5]]),
			...callsOf("roundTrip", [[4]])
		];
		expect(await differences("moves", calls)).toEqual([]);
		const file = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/moves.js"
		);
		const { binary } = await compile(fs.readFileSync(file, "utf8"), file);
		const exports =
			/** @type {Record<string, (...args: number[]) => number>} */ (
				new WebAssembly.Instance(new WebAssembly.Module(binary)).exports
			);
		for (const [name, args] of calls) {
			exports[name](.../** @type {number[]} */ (args));
		}
		// A value moved on one path only is released by its drop flag, once.
		expect(exports["ironclad.liveBlocks"]()).toBe(0);
	});

	it("differs from Node.js out of bounds: JavaScript reads undefined, compiled code traps", async () => {
		expect(await differences("columns", [["at", [3]]])).toEqual([
			"at(3): JavaScript NaN, compiled threw 'unreachable'"
		]);
	});

	it("matches Node.js on strings: the parser's word and string scanning, one byte or two per character", async () => {
		expect(
			await differences("strings", [
				...callsOf("scan", [[0], [1], [2]]),
				...callsOf("joined", [[0], [1], [2], [3], [6]]),
				...callsOf("starts", [[0], [3], [5], [9]]),
				...callsOf("methods", [
					[" \t ab x\u00a0\n", 4],
					["", 0],
					["caf\u00e9 \u2192 abab", -1],
					["abab", 3],
					["abab", 9],
					["\ufeff\u3000 x \u2028", 2]
				]),
				// Up to 16 bytes, one load and store; past them, a copy.
				...[0, 1, 4, 5, 8, 9, 12, 13, 16, 17].flatMap((count) =>
					callsOf("shortSlices", [
						[`ab&${"0123456789".repeat(4)}`, count],
						[
							"\u00e9 \u2192 a&b \u2192 0123456789 \u2192 0123456789 012345",
							count
						],
						["", count]
					])
				),
				...callsOf("upper", [["Hello, World 42"], [""]]),
				...callsOf("templates", [
					["caf\u00e9", 3, 0.5],
					["", -1, 1e21]
				])
			])
		).toEqual([]);
	});

	it("takes and returns strings across the JavaScript boundary, scanning the parser's own source", async () => {
		const fs = require("fs");
		const parser = fs.readFileSync(
			path.join(__dirname, "../../../lib/javascript/syntax-parser.js"),
			"utf8"
		);
		expect(
			await differences("strings", [
				...callsOf("readWord", [
					["const answer = 42;", 6],
					["caf\u00e9", 0],
					["", 0]
				]),
				...callsOf("readString", [
					["x = 'a\\tb\\nc' + 1", 4],
					['"\u2192 arrow"', 0]
				]),
				...callsOf("keywordKind", [["function"], ["let"], ["\u2192"]]),
				...callsOf("scanSource", [[parser], ["let x = 'caf\u00e9 \u2192';"]])
			])
		).toEqual([]);
	});

	it("links the files a program requires into one module, a cycle and a late `require` among them", async () => {
		expect(
			await differences("linked", [
				...callsOf("sum", [[0], [10]]),
				...callsOf("late", [[3]]),
				...callsOf("cycle", [[9]]),
				...callsOf("half", [[7]]),
				...callsOf("decoded", [
					[""],
					["plain"],
					["a%20b"],
					["%E2%82%AC%F0%9F%98%80x"],
					["%e2%82%ac"],
					["%"],
					["%zz"],
					["%C0%80"],
					["%ED%A0%80"],
					["%E2%82"],
					["%E2%82%41"],
					["%F4%90%80%80"],
					["%FF"]
				])
			])
		).toEqual([]);
	});

	it("refuses a constant read back across a cycle, a name a file does not export and a class two files declare; keeps a whole-module export inside", async () => {
		const { compile } = require("../../../tooling/ironclad/compile");
		const fs = require("fs");
		/**
		 * @param {string} name a fixture
		 * @returns {Promise<unknown>} its compile
		 */
		const compiled = (name) => {
			const filename = path.join(
				__dirname,
				`../../fixtures/ironclad-programs/${name}.js`
			);
			return compile(fs.readFileSync(filename, "utf8"), `${name}.js`, filename);
		};
		await expect(compiled("linked-refused")).rejects.toThrow(
			"linked-refused-back.js:7:1: `FRONT` is a constant of a file that requires this one: Node.js runs that file's top-level code after this file's"
		);
		await expect(compiled("linked-unreadable")).rejects.toThrow(
			"linked-unreadable.js:13:9: `UNREAD`: a module-level constant needs a number type and a value computed from literals and constants"
		);
		await expect(compiled("linked-arity")).rejects.toThrow(
			"linked-arity.js:11:9: `orDash` takes 1 argument"
		);
		await expect(compiled("linked-unknown")).rejects.toThrow(
			"linked-unknown.js:8:1: `missing` is not a function, class or constant of the required file"
		);
		await expect(compiled("linked-duplicate")).rejects.toThrow(
			"linked-duplicate.js: the class `Counter` is declared in another file of the program too"
		);
		// An entry whose whole export is one function compiles, keeping that export inside.
		expect(
			/** @type {import("../../../tooling/ironclad/instantiate").CompiledModule} */ (
				await compiled("linked-twice")
			).unexported
		).toEqual([
			{
				name: "module.exports",
				reason: "a whole-module export is not shared with JavaScript yet"
			}
		]);
	});

	it("matches Node.js on values left out: an instance's fields, a step of one and a default standing in for one", async () => {
		const {
			compile,
			instantiate
		} = require("../../../tooling/ironclad/compile");
		const fs = require("fs");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/absent-fields.js"
		);
		const mismatches = await compare(filename, [
			["written", [0]],
			["written", [1]],
			["defaulted", [true]],
			["defaulted", [false]],
			["stepped", [5]]
		]);
		expect(mismatches.map(formatMismatch)).toEqual([]);
		const compiled = instantiate(
			await compile(fs.readFileSync(filename, "utf8"), filename)
		);
		const real = require("../../fixtures/ironclad-programs/absent-fields");
		for (const name of /** @type {const} */ (["absent", "given"])) {
			const expected = real[name]();
			const got = /** @type {typeof expected} */ (compiled[name]());
			expect([...got.values]).toEqual(expected.values);
			for (const field of /** @type {const} */ ([
				"boxed",
				"count",
				"half",
				"whole",
				"small",
				"flag",
				"answer",
				"name"
			])) {
				expect([field, got[field]]).toEqual([field, expected[field]]);
			}
		}
	});

	it("returns a tree as a facade over its memory: one walk reads it and Node.js's alike, with no copy", async () => {
		const {
			compile,
			instantiate
		} = require("../../../tooling/ironclad/compile");
		const fs = require("fs");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/tree.js"
		);
		const compiled = await compile(
			fs.readFileSync(filename, "utf8"),
			"tree.js",
			filename
		);
		expect(Object.keys(compiled.classes).sort()).toEqual([
			"Kinds",
			"Span",
			"WordTree"
		]);
		const wasm = instantiate(compiled);
		const javascript = require(filename);
		/**
		 * What a walk reads of a tree, as Node.js makes it or as a facade reads it.
		 * @typedef {object} TreeShape
		 * @property {number} _count how many nodes
		 * @property {Uint8Array} _types each node's type
		 * @property {Int32Array} _starts each node's start
		 * @property {Int32Array} _ends each node's end
		 * @property {string[]} _strings each node's text
		 * @property {boolean} hasNumbers whether a node is a number
		 * @property {number} ratio nodes per unit
		 * @property {{ start: number, end: number, release: () => void }} whole the span read
		 * @property {{ start: number } | undefined} first a span not set
		 * @property {Record<string, number | bigint>} kinds one field of each number type
		 * @property {unknown} seen a table, not shared
		 * @property {() => void} release frees the tree
		 */
		/**
		 * @param {TreeShape} tree a tree
		 * @returns {unknown[]} everything a walk reads
		 */
		const walk = (tree) => {
			const { _types: types, _starts: starts, _ends: ends } = tree;
			/** @type {unknown[]} */
			const nodes = [];
			for (let i = 0; i < tree._count; i++) {
				nodes.push([types[i], starts[i], ends[i], tree._strings[i]]);
			}
			const { kinds } = tree;
			return [
				nodes,
				[...tree._strings],
				tree._strings.length,
				tree._strings[tree._count],
				tree.hasNumbers,
				tree.ratio,
				tree.whole.start,
				tree.whole.end,
				[kinds.byte, kinds.signedByte, kinds.half, kinds.signedHalf],
				[kinds.word, kinds.single, kinds.long, kinds.unsignedLong]
			];
		};
		const live = /** @type {() => number} */ (wasm["ironclad.liveBlocks"])();
		const input = "let x 12 be 3 four 55 six seven";
		const tree = /** @type {TreeShape} */ (wasm.split(input));
		expect(walk(tree)).toEqual(walk(javascript.split(input)));
		// Every column is a view over the module's one memory, not a copy.
		expect(tree._starts).toBeInstanceOf(Int32Array);
		expect(tree._starts.buffer).toBe(tree._types.buffer);
		expect(tree._starts.buffer.byteLength % 65536).toBe(0);
		expect(wasm.numbers(tree)).toBe(3);
		expect(wasm.append(tree, "more")).toBe(10);
		expect(tree._strings[9]).toBe("more");
		expect(tree.first).toBeUndefined();
		const span =
			/** @type {{ start: number, end: number, release: () => void }} */ (
				wasm.spanFrom(4)
			);
		expect([span.start, span.end]).toEqual([4, 14]);
		expect([wasm.spanLength(span), wasm.spanLength(undefined)]).toEqual([
			10, -1
		]);
		span.release();
		expect(() => tree.seen).toThrow(
			"a `Map<string, i32>` is not shared with JavaScript yet"
		);
		expect(() => tree.whole.release()).toThrow(
			"only a live instance a call returned is released"
		);
		// A tree made while another lives grows the memory: views are made over the new one.
		const long = Array.from({ length: 20000 }, (_, i) => `w${i}`).join(" ");
		const large = /** @type {TreeShape} */ (wasm.split(long));
		expect(walk(large)).toEqual(walk(javascript.split(long)));
		expect(tree._starts[2]).toBe(6);
		large.release();
		const strings = tree._strings;
		// Read-only: what an array would give beyond its items is not there.
		expect(/** @type {unknown} */ (strings.push)).toBeUndefined();
		tree.release();
		expect(/** @type {() => number} */ (wasm["ironclad.liveBlocks"])()).toBe(
			live
		);
		expect(() => tree._count).toThrow("the tree was released");
		expect(() => strings.length).toThrow("the tree was released");
		expect(() => wasm.numbers(tree)).toThrow("the tree was released");
		expect(() => tree.release()).toThrow(
			"only a live instance a call returned is released"
		);
	});

	it("matches Node.js on regular expressions run by `regexps.js`, `lastIndex` included", async () => {
		const texts = [
			["12.5E3"],
			["let x"],
			["const y = 1"],
			["http://aa"],
			["COLOR"],
			["hello"],
			["-0"],
			["abc"],
			[""]
		];
		expect(
			await differences("regexps", [
				...callsOf("kinds", texts),
				...callsOf("countWords", [["ab cd Ef g"], [""], ["x"]]),
				...callsOf("tagEnd", [
					["x <div-a b", 2],
					["x <div", 0],
					["<a", 0],
					["<a", 5]
				])
			])
		).toEqual([]);
	});

	it("matches Node.js on `exec`, `match`, `search`, `replace` and `split`, freeing each match", async () => {
		expect(
			await differences("matches", [
				...callsOf("units", [["12.5px"], ["x"], ["-3%"]]),
				...callsOf("shape", [["12.5px"], ["x"]]),
				...callsOf("pairs", [["a=1;b=2 c="], [""]]),
				...callsOf("firstPairEnd", [["a=1;b"], ["--"]]),
				...callsOf("firstDigit", [["ab3"], ["ab"]]),
				...callsOf("rewrite", [["  hello   world"], [""]]),
				...callsOf("items", [["a , b,c"], ["a"]]),
				...callsOf("countItems", [["a,b,c"], [""]]),
				...callsOf("digits", [["a1b22"], ["x"]]),
				...callsOf("atName", [["@media x"], ["@font-face{"]]),
				...callsOf("semicolon", [["a=1;"], ["a=1"], ["--"]]),
				...callsOf("unitOf", [["3px"], ["x"]]),
				...callsOf("names", [["a=1;b=2"], [""]]),
				...callsOf("leading", [["12x3"], ["x"]]),
				...callsOf("swap", [
					["banana", "o"],
					["", "o"]
				]),
				...callsOf("firstMissing", [["a,b"], [""]]),
				...callsOf("quoted", [["x 'a' y"], ['x "b" y'], ["''"], ['""'], ["x"]])
			])
		).toEqual([]);
	});

	it("matches Node.js on `new RegExp` folded when compiling, lookbehind, `\\p{…}` and a backreference under `i`", async () => {
		expect(
			await differences("made-regexps", [
				...callsOf("kinds", [
					["12px"],
					["12pt"],
					[":BEFORE"],
					["::after"],
					["Const x"],
					["a/bc"],
					["\u00e9t\u00e9"],
					["\u{1d400}x"],
					["'#ab'"],
					["\"#ab'"]
				]),
				...callsOf("afterSlash", [["x/yz"], ["yz"]]),
				...callsOf("bangs", [["a!b\\!c!"]])
			])
		).toEqual([]);
	});

	it("refuses each regular expression `regexps.js` does not run yet, where it is written", async () => {
		const { compile } = require("../../../tooling/ironclad/compile");
		const fs = require("fs");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/refused-regexps.js"
		);
		await expect(
			compile(fs.readFileSync(filename, "utf8"), "refused-regexps.js", filename)
		).rejects.toThrow(
			[
				"refused-regexps.js:7:16: a lookbehind under the `u` flag is not supported yet",
				"refused-regexps.js:8:17: a regular expression's `i` and `u` flags together are not supported yet",
				"refused-regexps.js:9:21: a backreference under the `i` flag in a lookbehind is not supported yet",
				"refused-regexps.js:17:6: CallExpression is not supported yet",
				"refused-regexps.js:28:9: a regular expression's `m` flag is not supported yet",
				"refused-regexps.js:32:17: `new RegExp` needs a pattern known when the program compiles: process is not defined",
				"refused-regexps.js:39:9: `replace` with a sticky regular expression that is not global is not supported yet",
				"refused-regexps.js:47:39: `replace` naming a group, `$<name>`, is not supported yet",
				"refused-regexps.js:56:24: a parameter needs a name and a number type",
				"refused-regexps.js:73:2: MemberExpression is not supported yet",
				"refused-regexps.js:82:9: CallExpression is not supported yet",
				"refused-regexps.js:89:9: CallExpression is not supported yet"
			].join("\n")
		);
	});

	it("matches Node.js on closures: captures read and written, nested, recursive, in a method", async () => {
		expect(
			await differences("closures", [
				...callsOf("counted", [[4], [0]]),
				...callsOf("vowels", [["education"], [""]]),
				...callsOf("factorial", [[5], [1]]),
				...callsOf("scaled", [[2], [0.25]]),
				...callsOf("measured", [
					["abc", 3],
					["", 2]
				]),
				...callsOf("doubled", [["ab"], [""]]),
				...callsOf("tallied", [[3], [0]]),
				...callsOf("movedAfter", [[7]]),
				...callsOf("nested", [[0], [1], [4]])
			])
		).toEqual([]);
	});

	it("matches Node.js on array callbacks: map, filter, forEach, findIndex, some, every, sort", async () => {
		expect(
			await differences("array-callbacks", [
				...callsOf("numbers", [[0], [12]]),
				...callsOf("bounds", [
					[10, 5],
					[10, 20],
					[0, 1]
				]),
				...callsOf("words", [["a bb ccc dddd eee ffffff"], [""]]),
				...callsOf("sorted", [[0], [1], [40]])
			])
		).toEqual([]);
	});

	it("refuses array callbacks it does not compile yet, each with why", async () => {
		const { compile } = require("../../../tooling/ironclad/compile");
		const fs = require("fs");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/refused-array-callbacks.js"
		);
		await expect(
			compile(
				fs.readFileSync(filename, "utf8"),
				"refused-array-callbacks.js",
				filename
			)
		).rejects.toThrow(
			[
				"refused-array-callbacks.js:25:16: `filter` over arrays or instances would own each kept one twice",
				"refused-array-callbacks.js:36:27: a parameter needs a name and a number type",
				"refused-array-callbacks.js:48:8: a variable needs a number type and an initial value",
				"refused-array-callbacks.js:59:17: a pattern takes apart a record, a tuple or an array",
				"refused-array-callbacks.js:102:14: `threeParameters` takes 2 arguments at most here (mismatched-types)",
				"refused-array-callbacks.js:103:16: `takesEntry` is given items lent: it needs its parameter typed `Borrowed<T>` (mismatched-types)",
				"refused-array-callbacks.js:104:15: expected `bool`, found `i32` (mismatched-types)",
				"refused-array-callbacks.js:113:16: CallExpression is not supported yet",
				"refused-array-callbacks.js:122:29: an expression needs a number type",
				"refused-array-callbacks.js:130:8: a variable needs a number type and an initial value"
			].join("\n")
		);
	});

	it("matches Node.js on function values: closures, callbacks and functions passed and called", async () => {
		expect(
			await differences("function-values", [
				...callsOf("sums", [[0], [5]]),
				...callsOf("upper", [
					["aBcDe", 97],
					["", 0]
				]),
				...callsOf("scaledTwice", [[2], [0.5]]),
				...callsOf("visited", [[4], [0]])
			])
		).toEqual([]);
	});

	it("matches Node.js on replace with a function, method closures passed as values and Array.from", async () => {
		expect(
			await differences("replacers", [
				...callsOf("doubled", [["ab1c"], [""]]),
				...callsOf("swapped", [["a=1 b=2"], ["none"]]),
				...callsOf("marked", [["axxb"], [""]]),
				...callsOf("scaledSum", [
					[3, 4],
					[0, 2]
				]),
				...callsOf("scaledDigits", [
					[2, "a1b23"],
					[0, "7"]
				]),
				...callsOf("fromItems", [[5], [0]]),
				...callsOf("nestedSum", [
					[3, 4],
					[0, 0]
				]),
				...callsOf("sticky", [["aab"], ["baa"]]),
				...callsOf("references", [["&#x4a;&#12; &#;"], [""]]),
				...callsOf("vowels", [
					["banana", "!"],
					["xyz", "?"]
				])
			])
		).toEqual([]);
	});

	it("refuses function values it does not compile yet, and mistyped ones", async () => {
		const { compile } = require("../../../tooling/ironclad/compile");
		const fs = require("fs");
		/**
		 * @param {string} name a fixture
		 * @returns {Promise<unknown>} its compile
		 */
		const compiled = (name) => {
			const filename = path.join(
				__dirname,
				`../../fixtures/ironclad-programs/${name}.js`
			);
			return compile(fs.readFileSync(filename, "utf8"), `${name}.js`, filename);
		};
		await expect(compiled("refused-function-values")).rejects.toThrow(
			[
				"refused-function-values.js:55:17: a function value lends what it takes: type an array or instance parameter `Borrowed<T>`",
				"refused-function-values.js:79:9: `make` takes 0 arguments",
				"refused-function-values.js:86:22: a parameter needs a name and a number type",
				"refused-function-values.js:95:28: a function replacing reads the match and its groups only, not the offset or text yet",
				"refused-function-values.js:112:2: `Array.from` maps an array with a callback written in place only yet",
				"refused-function-values.js:120:2: `Array.from` maps an array with a callback written in place only yet",
				"refused-function-values.js:130:30: a function replacing is written in place, a closure or a function's name yet, not a function value",
				"refused-function-values.js:137:2: an exported function takes and returns no function: JavaScript's are not called from WebAssembly yet",
				"refused-function-values.js:138:2: an exported function takes and returns no function: JavaScript's are not called from WebAssembly yet",
				"refused-function-values.js:141:2: an exported function takes and returns no function: JavaScript's are not called from WebAssembly yet",
				"refused-function-values.js:142:2: an exported function takes and returns no function: JavaScript's are not called from WebAssembly yet"
			].join("\n")
		);
		await expect(compiled("mistyped-function-values")).rejects.toThrow(
			[
				"mistyped-function-values.js:33:15: expected `() => i32`, found `(i32) => i32` (mismatched-types)",
				"mistyped-function-values.js:33:28: a callback is passed where no function goes (mismatched-types)",
				"mistyped-function-values.js:33:54: a callback is passed where no function goes (mismatched-types)",
				"mistyped-function-values.js:47:29: expected `(string, string) => string`, found `(string, i32) => string` (mismatched-types)"
			].join("\n")
		);
	});

	it("matches Node.js on errors thrown and caught, `finally` and what an error releases", async () => {
		expect(
			await differences("exceptions", [
				...callsOf("caught", [[3], [-3]]),
				...callsOf("described", [[1], [-1]]),
				...callsOf("located", [["ab!c"], ["abc"]]),
				...callsOf("steps", [[1], [-1]]),
				...callsOf("rethrown", [[2], [-2]]),
				...callsOf("passed", [[3], [-3]]),
				...callsOf("released", [[3], [-3]]),
				...callsOf("turns", [
					[5, 2],
					[5, 9]
				]),
				...callsOf("bumped", [[3], [20]]),
				...callsOf("kinds", [[-1], [1]]),
				...callsOf("nestedTurns", [[2], [6]]),
				...callsOf("plain", [[1], [-1]])
			])
		).toEqual([]);
	});

	it("runs the prelude's errors on Node.js, each with its name and message", () => {
		const errors = require("../../../tooling/ironclad/errors");
		for (const Made of [
			errors.Error,
			errors.RangeError,
			errors.SyntaxError,
			errors.TypeError
		]) {
			const error = new Made("message");
			expect([error.name, error.message]).toEqual([Made.name, "message"]);
		}
	});

	it("refuses an error tested against no class, and anything thrown but an error", async () => {
		const { compile } = require("../../../tooling/ironclad/compile");
		const fs = require("fs");
		/**
		 * @param {string} name a fixture
		 * @returns {Promise<unknown>} its compile
		 */
		const compiled = (name) => {
			const filename = path.join(
				__dirname,
				`../../fixtures/ironclad-programs/${name}.js`
			);
			return compile(fs.readFileSync(filename, "utf8"), `${name}.js`, filename);
		};
		await expect(compiled("refused-exceptions")).rejects.toThrow(
			[
				"refused-exceptions.js:16:22: `instanceof` tests an instance against a class of the program",
				"refused-exceptions.js:30:22: `instanceof` tests an instance against a class of the program"
			].join("\n")
		);
		await expect(compiled("mistyped-exceptions")).rejects.toThrow(
			"mistyped-exceptions.js:12:23: expected `Error`, found `i32` (mismatched-types)"
		);
	});

	it("matches Node.js on getters and setters, overridden ones, and a function given `this` by `call`", async () => {
		expect(
			await differences("accessors", [
				...callsOf("measured", [
					[2, 6],
					[0, 0]
				]),
				...callsOf("overridden", [[1, 4]]),
				...callsOf("called", [[5]])
			])
		).toEqual([]);
	});

	it("refuses a setter read back with no getter, and an exported function taking `this`", async () => {
		const { compile } = require("../../../tooling/ironclad/compile");
		const fs = require("fs");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/refused-accessors.js"
		);
		await expect(
			compile(
				fs.readFileSync(filename, "utf8"),
				"refused-accessors.js",
				filename
			)
		).rejects.toThrow(
			[
				"refused-accessors.js:27:2: a property with a setter and no getter is only assigned",
				"refused-accessors.js:44:9: `stored` takes 0 arguments",
				"refused-accessors.js:47:38: an exported function takes no `this`: JavaScript calls it without one"
			].join("\n")
		);
	});

	/**
	 * @param {number} seed where the sequence starts
	 * @returns {() => number} each next 32-bit number of a fixed sequence
	 */
	const sequence = (seed) => {
		let state = seed;
		return () => (state = (Math.imul(state, 1103515245) + 12345) >>> 0);
	};

	/**
	 * @param {number} count how many
	 * @param {number} seed where the sequence starts
	 * @returns {number[]} edge cases, then doubles of every magnitude and short decimals
	 */
	const doublesOf = (count, seed) => {
		const next = sequence(seed);
		const bits = new Float64Array(1);
		const words = new Uint32Array(bits.buffer);
		const values = [
			0,
			-0,
			1,
			-1,
			0.1,
			1 / 3,
			1e21,
			1e-7,
			5e-324,
			Number.MAX_VALUE,
			2 ** 60,
			1.005,
			Number.NaN,
			Infinity,
			-Infinity,
			1e20 + 1,
			0.000001,
			4.35,
			0.045,
			-1.45,
			0.5,
			9.995
		];
		while (values.length < count) {
			words[0] = next();
			words[1] = next();
			if (Number.isFinite(bits[0])) values.push(bits[0]);
			values.push(
				(next() % 2000000) / 1000 - 1000,
				(next() % 1000) * 10 ** ((next() % 40) - 20)
			);
		}
		return values;
	};

	/**
	 * @param {number[]} values doubles
	 * @returns {string[]} edge cases, then the doubles written as numbers are
	 */
	const textsOf = (values) => [
		"",
		" ",
		"-0",
		"1.",
		".5",
		".",
		"1e",
		"1e3",
		"1E-3",
		"0x1F",
		"0o17",
		"0b101",
		"0b2",
		"Infinity",
		"-Infinity",
		"+Infinity",
		"12abc",
		"\u00a012\u2028",
		"1.8e308",
		"2.4703282292062327e-324",
		"2.4703282292062328e-324",
		"9007199254740993",
		"123456789012345678901234567890",
		"1e-400",
		"1e99999999",
		"1".repeat(800),
		`1${"0".repeat(800)}`,
		`0.${"0".repeat(300)}1`,
		...values
			.filter((value) => Number.isFinite(value))
			.flatMap((value) => [String(value), value.toPrecision(19)])
	];

	it("matches Node.js on numbers written as text and read back, compiled", async () => {
		/** @type {Call[]} */
		const calls = [];
		for (const value of doublesOf(400, 7)) {
			calls.push(["shortest", [value]]);
			if (Math.abs(value) < 1e25) {
				for (const digits of [0, 2, 7]) calls.push(["fixed", [value, digits]]);
			}
			for (const digits of [1, 3, 17]) calls.push(["precise", [value, digits]]);
		}
		// Integers of 32 and 53 bits are written without the search for digits.
		for (const edge of [1, 10, 2 ** 31, 2 ** 32, 2 ** 53]) {
			for (const by of [-1, 0, 1]) {
				calls.push(["shortest", [edge + by]], ["shortest", [-edge - by]]);
			}
		}
		for (const text of textsOf(doublesOf(200, 11))) {
			calls.push(["number", [text]], ["float", [text]], ["integer", [text]]);
		}
		expect(await differences("numbers-format", calls)).toEqual([]);
	});

	it("matches Node.js on integers as text, parseInt, Math, Number's tests and rest parameters", async () => {
		expect(
			await differences("numbers-text", [
				...callsOf("written", [
					[-42, 4000000000, BigInt("-9007199254740993")],
					[0, 0, BigInt("9223372036854775807")]
				]),
				...callsOf("parsed", [
					["  -0x1F", 0],
					["0x1F", 16],
					["0x1F", 10],
					["z", 36],
					["", 0],
					["12abc", 0],
					["5", 1],
					["5", 37],
					["9007199254740993", 0],
					["12345678901234567890123", 10],
					[`${"1".repeat(800)}0`, 0]
				]),
				...callsOf("maths", [[2.5], [-7.3]]),
				...callsOf("rounded", [
					[-0.5],
					[0.49999999999999994],
					[4503599627370497],
					[-2.5],
					[2.5],
					[Number.NaN]
				]),
				...callsOf("tested", [
					[1.5],
					[0],
					[Number.NaN],
					[Infinity],
					[9007199254740992],
					[9007199254740991]
				]),
				...callsOf("rests", [[3]])
			])
		).toEqual([]);
	});

	it("refuses a u64 as text, and rest and destructured parameters with no type", async () => {
		const { compile } = require("../../../tooling/ironclad/compile");
		const fs = require("fs");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/refused-numbers.js"
		);
		await expect(
			compile(fs.readFileSync(filename, "utf8"), "refused-numbers.js", filename)
		).rejects.toThrow(
			[
				"refused-numbers.js:12:9: `String` of a `u64` is not supported yet",
				"refused-numbers.js:19:25: a parameter needs a name and a number type",
				"refused-numbers.js:26:16: a parameter needs a name and a number type"
			].join("\n")
		);
	});

	it("matches Node.js on a base method only an override in another file writes through", async () => {
		expect(
			await differences("trait-impl", callsOf("ticks", [[0], [3]]))
		).toEqual([]);
	});

	it("matches Node.js on an impl block in another file that overrides a base method", async () => {
		expect(
			await differences("impl-block", [
				...callsOf("doubled", [[0], [4]]),
				...callsOf("plain", [[4]])
			])
		).toEqual([]);
	});

	it("matches Node.js on a pattern whose fields' types mark each name, and a cast whose type marks its binding", async () => {
		expect(
			await differences("ownership-forms", [
				...callsOf("fill", [[0], [3]]),
				...callsOf("lastAdded", [[0], [4]])
			])
		).toEqual([]);
	});

	it("matches Node.js on strings, booleans and numbers that may be undefined or null, and find", async () => {
		expect(
			await differences("optionals", [
				...callsOf("described", [["a bb ccc d"], ["a b"]]),
				...callsOf("entries", [["k", "v"]]),
				...callsOf("kinds", [[0], [1], [2]]),
				...callsOf("firstSquare", [[10], [100]]),
				...callsOf("firstLong", [["a bbb"], ["a b"]]),
				...callsOf("longOrNull", [[undefined], ["x yyyy"], ["x y"]]),
				...callsOf("eitherAbove", [[0], [1], [2]]),
				...callsOf("countsEach", [[65], [300]]),
				...callsOf("chosen", [
					["AbC", 0],
					["AbC", 1],
					["AbC", 2],
					["AbC", 3]
				])
			])
		).toEqual([]);
	});

	it("refuses find over instances, an exported number that may be undefined, `undefined` with `null`, and `||` of instances", async () => {
		const { compile } = require("../../../tooling/ironclad/compile");
		const fs = require("fs");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/refused-optionals.js"
		);
		await expect(
			compile(
				fs.readFileSync(filename, "utf8"),
				"refused-optionals.js",
				filename
			)
		).rejects.toThrow(
			[
				"refused-optionals.js:25:2: `find` over arrays or instances would lend one past the call: not supported yet",
				"refused-optionals.js:43:8: a variable needs a number type and an initial value",
				"refused-optionals.js:52:8: a variable needs a number type and an initial value",
				"refused-optionals.js:71:8: a variable needs a number type and an initial value",
				"refused-optionals.js:75:63: an exported function takes and returns no number or boolean that may be `undefined` yet"
			].join("\n")
		);
	});

	it("matches Node.js where integers and doubles meet, and stops where a fraction goes where an integer does", async () => {
		expect(
			await differences("numbers-mixed", [
				...callsOf("mixed", [
					[3, 1.5, 4000000000, 0.25],
					[-2, -7, 0, 1]
				]),
				...callsOf("narrowed", [
					[1, "abc"],
					[1.5, "abc"]
				]),
				...callsOf("narrowedFloat", [[2]]),
				...callsOf("listed", [[3], [-1]]),
				...callsOf("pastRange", [[3], [255]]),
				...callsOf("narrowedInteger", [[100], [300], [-1]]),
				...callsOf("remainderPower", [
					[7.5, 2],
					[-7.5, 2],
					[1, 0],
					[2, 0.5]
				])
			])
		).toEqual([
			"narrowed(1.5, 'abc'): JavaScript 101, compiled threw 'unreachable'",
			"narrowedInteger(300): JavaScript 601, compiled threw 'unreachable'",
			"narrowedInteger(-1): JavaScript -1, compiled threw 'unreachable'"
		]);
	});

	it("matches Node.js on conditions read as JavaScript reads them", async () => {
		expect(
			await differences("truthiness", [
				...callsOf("plain", [
					[0, 0, ""],
					[256, Number.NaN, "a"],
					[3, -0.5, "ab"],
					[-1, 1e-50, ""]
				]),
				...callsOf("optional", [
					[0, "a", 1.5],
					[15, "a", 1.5],
					[0, "", 0],
					[6, "", Number.NaN],
					[9, "b", -2]
				])
			])
		).toEqual([]);
	});

	it("matches Node.js on string constants another file declares", async () => {
		expect(
			await differences(
				"texts",
				callsOf("kindOf", [["css"], ["html"], ["xml"]])
			)
		).toEqual([]);
	});

	it("matches Node.js on a method lending `this` back and a field lent to a binding", async () => {
		expect(
			await differences("lending", callsOf("located", [[0], [37], [-5]]))
		).toEqual([]);
		const { compile } = require("../../../tooling/ironclad/compile");
		const fs = require("fs");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/refused-lending.js"
		);
		await expect(
			compile(fs.readFileSync(filename, "utf8"), "refused-lending.js", filename)
		).rejects.toThrow(
			[
				"refused-lending.js:25:3: error[E0502]: cannot borrow `this.items` as mutable because it is also borrowed as immutable",
				"refused-lending.js:37:2: error[E0502]: cannot borrow `marks` as mutable because it is also borrowed as immutable"
			].join("\n")
		);
	});

	it("compiles a program whose unreached functions are refused, and refuses one it reaches", async () => {
		expect(
			await differences("unreached", callsOf("doubled", [[3], [-1]]))
		).toEqual([]);
		const { compile } = require("../../../tooling/ironclad/compile");
		await expect(
			compile(
				[
					'"use strict";',
					"/**",
					" * @param {number} value a number",
					" * @returns {number} its remainder",
					" */",
					"function remainder(value) {",
					"\treturn (value | 0) ** 2;",
					"}",
					"module.exports = { remainder };"
				].join("\n"),
				"reached.js",
				path.join(__dirname, "../../fixtures/ironclad-programs/reached.js")
			)
		).rejects.toThrow("reached.js:7:9: `**` on `i32` is not supported yet");
		await expect(
			compile('"use strict";\nvar top = 1;\n', "outside.js")
		).rejects.toThrow("outside.js:2:1:");
		// Top-level code always runs: what it refuses stops the program.
		await expect(
			compile('"use strict";\nMath.random(1, 2, 3).x;\n', "top-level.js")
		).rejects.toThrow(
			"top-level.js:2:1: MemberExpression is not supported yet"
		);
		// A function set on an object no namespace is, run as top-level code.
		await expect(
			compile(
				'"use strict";\nconst plain = {};\nplain.f = () => 1;\n',
				"plain.js"
			)
		).rejects.toThrow("plain.js:3:1: an expression needs a number type");
		await expect(
			compile(
				'"use strict";\nconst HOLES = new Uint8Array([1, , 2]);\n/** @returns {number} one */\nfunction one() {\n\treturn HOLES[0];\n}\nmodule.exports = { one };\n',
				"holes.js"
			)
		).rejects.toThrow(
			"holes.js:5:9: `HOLES`: ArrayExpression is not supported yet"
		);
		const kept = [
			'"use strict";',
			"const READER = {",
			"\tget value() {",
			"\t\treturn 1;",
			"\t}",
			"};",
			"class Loose {",
			"\tconstructor() {",
			"\t\tthis.value = undefined;",
			"\t}",
			"\t/** @returns {number} one */",
			"\tone() {",
			"\t\tvar one = 1;",
			"\t\treturn one;",
			"\t}",
			"}",
			"function untyped(a) {",
			"\treturn a;",
			"}"
		];
		// A field of no type is left out of its class: set to nothing, it costs nothing.
		await expect(
			compile(
				[
					'"use strict";',
					"class Loose {",
					"\tconstructor() {",
					"\t\tthis.value = undefined;",
					"\t\tthis.count = 1;",
					"\t}",
					"\t/** @returns {number} the left-out field */",
					"\tread() {",
					"\t\treturn this.value;",
					"\t}",
					"}",
					"/** @returns {number} what a left-out field gives */",
					"function use() {",
					"\tconst loose = new Loose();",
					"\treturn loose.read() + loose.count;",
					"}",
					"module.exports = { use };"
				].join("\n"),
				"left-out-field.js"
			)
		).rejects.toThrow(
			"left-out-field.js:9:10: the field `value` is left out: it needs a type, a number, a string, an array, a table or a class"
		);
		// What nothing reads stops nothing.
		await expect(
			compile(
				[
					...kept,
					"/** @returns {number} two */",
					"function two() {",
					"\treturn 2;",
					"}",
					"module.exports = { two };"
				].join("\n"),
				"kept.js"
			)
		).resolves.toBeDefined();
		await expect(
			compile(
				[
					...kept,
					"/** @returns {number} an object no enum */",
					"function read() {",
					"\treturn READER;",
					"}",
					"/** @returns {number} what a function with no signature gives */",
					"function call() {",
					"\treturn untyped(1);",
					"}",
					"module.exports = { call, read };"
				].join("\n"),
				"read.js"
			)
		).rejects.toThrow(
			[
				"read.js:13:3: `var` is function-scoped; declare it with `let` or `const` (no-var)",
				"read.js:22:9: `READER`: a static getter or setter, or one in an object literal, runs code where a field is read or written (no-accessor)",
				"read.js:26:9: `untyped` is left out: it needs a type for each parameter and for what it returns"
			].join("\n")
		);
		await expect(
			compile(
				[
					'"use strict";',
					"class Box {",
					"\tconstructor() {",
					"\t\tthis.value = undefined;",
					"\t}",
					"\tsize = 1;",
					"}",
					"/** @returns {number} one, from a box */",
					"function made() {",
					"\tconst box = new Box();",
					"\treturn 1;",
					"}",
					"/**",
					" * @param {Borrowed<Box>} box a box",
					" * @returns {number} one",
					" */",
					"function taken(box) {",
					"\treturn 1;",
					"}",
					"let [first] = [1];",
					"module.exports = { made, taken };"
				].join("\n"),
				"left-out.js"
			)
		).rejects.toThrow(
			[
				"left-out.js:6:2: only constructors and methods are supported in a class yet",
				"left-out.js:10:8: `Box` is left out: only constructors and methods are supported in a class yet",
				"left-out.js:17:16: `Box` is left out: only constructors and methods are supported in a class yet",
				"left-out.js:20:5: ArrayPattern is not supported yet"
			].join("\n")
		);
	});

	it("matches Node.js on module state in a `let`, and refuses one with no type", async () => {
		expect(
			await differences("state", [
				...callsOf("record", [
					[1, "a"],
					[3, "b"],
					[0, ""]
				]),
				["reset", []]
			])
		).toEqual([]);
		const { compile } = require("../../../tooling/ironclad/compile");
		await expect(
			compile(
				[
					'"use strict";',
					"let unknown;",
					"/**",
					" * @returns {number} module state with no type",
					" */",
					"function untyped() {",
					"\treturn unknown;",
					"}",
					"module.exports = { untyped };"
				].join("\n"),
				"untyped-state.js"
			)
		).rejects.toThrow(
			"untyped-state.js:7:9: `unknown`: module state in a `let` is a number, boolean or string known when the program compiles, for now"
		);
	});

	it("matches Node.js on class instances a module owns, and refuses writing one not `Mutable<T>`", async () => {
		expect(
			await differences("instances", [
				...callsOf("add", [[1], [2], [5], [1]]),
				...callsOf("named", [[3], [4]]),
				...callsOf("spare", [[3], [5]]),
				["held", []],
				["held", []],
				...callsOf("lentField", [[5], [9]])
			])
		).toEqual([]);
		const { compile } = require("../../../tooling/ironclad/compile");
		await expect(
			compile(
				[
					'"use strict";',
					"class Box {",
					"\tconstructor() {",
					"\t\t/** @type {number} */",
					"\t\tthis.value = 0;",
					"\t}",
					"}",
					"/** @returns {number} one more */",
					"function bump() {",
					"\tBOX.value += 1;",
					"\treturn BOX.value;",
					"}",
					"const BOX = new Box();",
					"module.exports = { bump };"
				].join("\n"),
				"fixed-instance.js"
			)
		).rejects.toThrow("fixed-instance.js:10:2: error[E0594]");
		await expect(
			compile(
				[
					'"use strict";',
					"class Box {",
					"\tconstructor() {",
					"\t\t/** @type {number} */",
					"\t\tthis.value = 0;",
					"\t}",
					"}",
					"class Holder {",
					"\tconstructor() {",
					"\t\tthis.box = BOX;",
					"\t}",
					"}",
					"/** @returns {number} a holder's box, replaced */",
					"function replace() {",
					"\tconst holder = new Holder();",
					"\tholder.box = new Box();",
					"\treturn holder.box.value;",
					"}",
					"const BOX = new Box();",
					"module.exports = { replace };"
				].join("\n"),
				"static-field.js"
			)
		).rejects.toThrow(
			"static-field.js:16:15: the field `box` holds a static, as Rust's `&'static`: only a static may be stored in it"
		);
	});

	it("matches Node.js on bindings declared with no value and assigned before each read", async () => {
		expect(
			await differences("deferred", [
				...callsOf("escaped", [['"a<b> & c"'], [""], ["\u2192&"]]),
				...callsOf("kinds", [[4], [3], [-7], [7], [0]]),
				...callsOf("matched", [
					["p", "p"],
					["p", "div"],
					["", "p"]
				])
			])
		).toEqual([]);
	});

	it("refuses a read some path reaches before the binding is assigned, as rustc's E0381", async () => {
		const { compile } = require("../../../tooling/ironclad/compile");
		const fs = require("fs");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/refused-deferred.js"
		);
		await expect(
			compile(
				fs.readFileSync(filename, "utf8"),
				"refused-deferred.js",
				filename
			)
		).rejects.toThrow(
			[
				"refused-deferred.js:13:21: error[E0381]: used binding `total` is possibly-uninitialized",
				"refused-deferred.js:23:2: error[E0381]: used binding `total` is possibly-uninitialized",
				"refused-deferred.js:34:14: error[E0381]: used binding `at` is possibly-uninitialized",
				"refused-deferred.js:44:9: error[E0381]: used binding `value` is possibly-uninitialized",
				"refused-deferred.js:54:19: error[E0381]: used binding `value` is possibly-uninitialized",
				"refused-deferred.js:69:9: error[E0381]: used binding `value` is possibly-uninitialized",
				"refused-deferred.js:79:9: error[E0381]: used binding `last` is possibly-uninitialized",
				"refused-deferred.js:94:9: error[E0381]: used binding `result` is possibly-uninitialized",
				"refused-deferred.js:104:8: a variable needs a number type and an initial value",
				"refused-deferred.js:104:20: error[E0381]: used binding `name` is possibly-uninitialized",
				"refused-deferred.js:112:6: an array or object declared with no value is not supported yet: give it one"
			].join("\n")
		);
	});

	it("matches Node.js on a union of object types laid out as one, as the HTML parser's tokens", async () => {
		expect(
			await differences("layouts", [
				...callsOf("tokens", [
					["a <b </b c", 0],
					["<p", 1],
					["", 1],
					["a !", 0],
					["<br <p", 1]
				]),
				...callsOf("marks", [["p"], ["/p"], ["//p"], ["/"], ["//"], ["/br"]]),
				...callsOf("places", [[0], [2]]),
				...callsOf("shared", [[1], [3]]),
				...callsOf("buffered", [
					[1, 2],
					[0, 5]
				]),
				...callsOf("copies", [["ab"], [""]])
			])
		).toEqual([]);
	});

	it("leaves a refused function it is allowed to as a trap, and lists it", async () => {
		const { compile } = require("../../../tooling/ironclad/compile");
		const fs = require("fs");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/stubbed.js"
		);
		await expect(
			compile(fs.readFileSync(filename, "utf8"), "stubbed.js", filename)
		).rejects.toThrow("stubbed.js:12:9: ArrayPattern is not supported yet");
		/** @type {string[]} */
		const trapped = [];
		const { compare } = require("../../../tooling/ironclad/compare");
		expect(
			(
				await compare(filename, [["run", [0]]], {
					compile: async (code, file) => {
						const compiled = await compile(code, file, filename, {
							stubs: ["unsupported"]
						});
						trapped.push(...compiled.trapped);
						return compiled;
					}
				})
			).map(formatMismatch)
		).toEqual([]);
		expect(trapped).toEqual(["unsupported"]);
	});

	it("lets a borrow write a `Cell` field, and no other type's field of the same name and shape", async () => {
		expect(await differences("cell-field", [["run", []]])).toEqual([]);
		await expect(
			differences("cell-field-refused", [["run", []]])
		).rejects.toThrow(/error\[E0594\]: cannot assign to `token\.reads`/);
	});

	it("leaves out a class and an overload only Node.js has", async () => {
		expect(await differences("left-out", [["run", [2]]])).toEqual([]);
	});

	it("matches Node.js on the HTML and XML parser compiled whole, its tree walkers left as traps", async () => {
		const { compile } = require("../../../tooling/ironclad/compile");
		const { compare } = require("../../../tooling/ironclad/compare");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/html-parse.js"
		);
		/** @type {string[]} */
		const trapped = [];
		const documents = [
			"",
			"<!DOCTYPE html><html lang=en><head><title>T</title></head><body><p>b &amp; c &lt;d&gt;</p></body></html>",
			"a&#65;&#x42;&nbsp;&times;&copy &zz; &",
			"<table><tr><td>1<td>2</table><select><option>a<option>b</select>",
			"<b><b><p>x</b> <i><p></i>",
			"<p><image src=a></p><input type=HIDDEN><template><li>t</template>",
			'<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "">',
			"<svg><unit-\u00c9></unit-\u00e9><title>x</title><foreignObject><p>y</svg>",
			"<math><annotation-xml encoding=TEXT/HTML><div>z</div></annotation-xml></math>",
			"<frameset><frame></frameset><!-- c --><pre>\n\nq</pre><textarea>\nr</textarea>"
		];
		/** @type {Awaited<ReturnType<typeof compile>> | undefined} */
		let built;
		const mismatches = await compare(
			filename,
			/** @type {import("../../../tooling/ironclad/compare").Call[]} */ ([
				...documents.map((input) => ["parsed", [input]]),
				[
					"parsedWith",
					[
						'<?xml version="1.0"?><r a="1"><c/>t<![CDATA[<d>]]></r>',
						{ xml: true }
					]
				],
				["parsedWith", ["<svg><c/>t", {}]]
			]),
			{
				compile: async (code, file) => {
					const compiled = await compile(code, file, filename, {
						stubs: ["enterNode", "exitNode", "walkRun"]
					});
					trapped.push(...compiled.trapped);
					built = compiled;
					return compiled;
				}
			}
		);
		// The parser keeps its last document in module state, as on Node.js: a
		// leak shows instead as a heap that grows when the same documents parse again.
		expect(
			mismatches
				.filter(({ call }) => call[0] !== "ironclad.liveBlocks")
				.map(formatMismatch)
		).toEqual([]);
		const { instantiate } = require("../../../tooling/ironclad/compile");
		const parser = instantiate(
			/** @type {Awaited<ReturnType<typeof compile>>} */ (built)
		);
		for (const input of documents) parser.parsed(input);
		const live = parser["ironclad.liveBlocks"]();
		for (const input of documents) parser.parsed(input);
		expect(parser["ironclad.liveBlocks"]()).toBe(live);
		expect(trapped.sort()).toEqual(["enterNode", "exitNode", "walkRun"]);
	}, 240000);

	it("matches Node.js on the JavaScript parser compiled whole, its comments collected, its regular expressions validated and its TypeScript trees written", async () => {
		const { compile } = require("../../../tooling/ironclad/compile");
		const { compare } = require("../../../tooling/ironclad/compare");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/js-parse.js"
		);
		/** @type {string[]} */
		const trapped = [];
		/** @type {Awaited<ReturnType<typeof compile>> | undefined} */
		let built;
		const programs = [
			"a;",
			"",
			"let x = 1 + 2 * 3;",
			"function f(a, b) { return a ? b : [a, ...b]; }",
			"class A extends B { #x = 1; static m() { super.m(); } get y() { return this.#x; } }",
			'import a, { b as c } from "m"; export default async () => { await a`t${c}`; };',
			"for (const [k, v] of o) { if (k) break; else continue; }",
			"x = { a, b: 2, [c]: d, ...e, get f() {}, async *g() {} };",
			"switch (x) { case 1: y(); default: z: while (1) break z; }",
			"try { throw new Error(1); } catch ({ message }) {} finally { x?.y?.(z) ?? w; }",
			"label: for (let i = 0; i < 10; i += 2) { if (i in o) continue label; }",
			'export const { p, q: [r = 1] } = s; export * from "m"; export { t as u }; var t;',
			'(function* g() { yield* h(); })(); import.meta; import("x"); function n() { new.target; }',
			"a = b => b ** 2, c = async (d, ...e) => { for await (const f of e) {} };",
			// A word read to the end of the input, past the 12 characters the word cache keys hold.
			"x;[y,z]; abcdefghijklm",
			"let q",
			"0x1fn; 0b11n; 1.5e3; .5; 1_000; 0o7; 1e-7; 123456789012345678901234567890n; 1e21; 2166136261; 0xffffffff",
			"x = \"a\\nb\" + 'q' + `t${1}`;",
			// A regular expression literal, which a `/` after an operand never starts.
			"x = /a[/]b/gimsu; y = a / b / c; f(/(?<n>\\p{L})\\k<n>/v, /x/dy)",
			// A directive read past a `''`, whose other quote's group took no part.
			"function f(a = 1) { ''; }",
			// Code points past the BMP in identifiers, which a left-out `astral` allows.
			"let \u{1d422}\u{1d427} = 1; { using \u{20bb7} = x; }",
			// Quantifier bounds past 2^31, read as doubles.
			"/x{2147483647,2147483648}x/"
		];
		// Each error as Node.js reports it: the message, its line and column.
		const invalid = [
			"(",
			"x = ;",
			"let let = 1;",
			'"use strict"; with (a) {}',
			"for (let x of y, z) {}",
			"break;",
			"new.target",
			'import x from "m"; import x from "m";',
			"export { y };",
			'"unterminated',
			"1x",
			"#x in y",
			"class A { m() { this.#x } }",
			"class A { constructor() {} constructor() {} }",
			"/a/gg",
			"/a/uv",
			"/a",
			"/(/",
			"/a{2,1}/",
			"/(?<a>x)(?<a>y)/",
			"/\\p{Nope}/u",
			"/\\k<a>(?<b>x)/",
			'function f(a = 1) { "use strict"; }',
			"try {} catch (foo) { let foo; }",
			"async function\u{1d42c} f() {}",
			// valid: names apart in a disjunction, a property, a class set
			"/(?<a>x)|(?<a>y)/",
			"/\\p{Script=Greek}\\P{L}/u",
			"/[\\p{L}--[a-z]]/v"
		];
		const mismatches = await compare(
			filename,
			/** @type {import("../../../tooling/ironclad/compare").Call[]} */ (
				[...programs, ...invalid].map((input) => ["parsed", [input]])
			),
			{
				compile: async (code, file) => {
					const compiled = await compile(code, file, filename);
					trapped.push(...compiled.trapped);
					built = compiled;
					return compiled;
				}
			}
		);
		// The parser keeps its last tree and pools in module state, as on Node.js:
		// a leak shows instead as a heap that grows when the same programs parse again.
		expect(
			mismatches
				.filter(({ call }) => call[0] !== "ironclad.liveBlocks")
				.map(formatMismatch)
		).toEqual([]);
		const { instantiate } = require("../../../tooling/ironclad/compile");
		const parser = instantiate(
			/** @type {Awaited<ReturnType<typeof compile>>} */ (built)
		);
		for (const input of programs) parser.parsed(input);
		const live = parser["ironclad.liveBlocks"]();
		for (const input of programs) parser.parsed(input);
		expect(parser["ironclad.liveBlocks"]()).toBe(live);
		// Comments land in the host's array, each written back as a plain object.
		const commented = [
			'/*! keep */ import(/* webpackChunkName: "x" */ "y"); // end',
			"#!/usr/bin/env node\n/* a */ x",
			"a /* b\n */ c",
			"a // \u00e9\n/* \ud83d\ude00 */ b\r\n/*\r\n*/"
		];
		const javascript = require(filename);
		for (const input of commented) {
			/** @type {{ comments: import("../../../lib/javascript/syntax-parser").CollectedComment[] }} */
			const expected = { comments: [] };
			/** @type {{ comments: import("../../../lib/javascript/syntax-parser").CollectedComment[] }} */
			const actual = { comments: [] };
			expect(parser.parsedWith(input, actual)).toBe(
				javascript.parsedWith(input, expected)
			);
			expect(
				actual.comments.map(({ type, value, start, end }) => ({
					type,
					value,
					start,
					end
				}))
			).toEqual(
				expected.comments.map(({ type, value, start, end }) => ({
					type,
					value,
					start,
					end
				}))
			);
		}
		// A full TypeScript tree, its errors and what each parse keeps.
		const { fixture, fixtures } = require("../../helpers/fixture");
		const typed = fixtures("typescript").map(({ name }) =>
			fixture("typescript", name)
		);
		/**
		 * @param {typeof parser | typeof javascript} program the compiled parser or Node.js's
		 * @returns {unknown[]} each fixture's tree, or the error it throws
		 */
		const typedTrees = (program) =>
			typed.map((input) =>
				outcome(() => program.parsedWith(input, { typescript: true }))
			);
		expect(typedTrees(parser)).toEqual(typedTrees(javascript));
		const typedLive = parser["ironclad.liveBlocks"]();
		typedTrees(parser);
		expect(parser["ironclad.liveBlocks"]()).toBe(typedLive);
		expect(trapped).toEqual([]);
	}, 240000);

	it("matches Node.js on the CSS tokenizer compiled whole, its token lent through every lexing function", async () => {
		const { compare } = require("../../../tooling/ironclad/compare");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/css-tokens.js"
		);
		const sources = [
			"",
			"a{color:red}/*c*/ url(x) 12px #id +2n @",
			// A run past ASCII: the ident class takes every unit past 0x7F.
			"a\u00e9}b\ufffd",
			"url(abc   ",
			"\\000075\\000072\\00006c(a.png) .005s 1-px -->",
			"@media (min-width:0){a::before{content:'x\\'}}"
		];
		expect(
			(
				await compare(
					filename,
					sources.map((source) => ["tokens", [source]])
				)
			).map(formatMismatch)
		).toEqual([]);
	}, 240000);

	it("matches Node.js on the CSS parser compiled whole, its streaming printer left as traps", async () => {
		const { compile } = require("../../../tooling/ironclad/compile");
		const { compare } = require("../../../tooling/ironclad/compare");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/css-parse.js"
		);
		const stubs = [
			"heldForLayerGather",
			"streamActivate",
			"streamFinishBlock",
			"streamKeepsDeclarations",
			"streamOnNode"
		];
		/** @type {string[]} */
		const trapped = [];
		const stylesheets = [
			"",
			"%",
			"a{b:c} @x y; d{}",
			"a{b",
			"--a:{x:1} b{}",
			"@media (min-width:0){a{c:1 !important}b{d:calc(1px + 2px)}}",
			'a\0b{c:"x\0"}',
			"/* c */ a > b:not(.c)[d=e] { color: rgb(0 0 0 / 50%); }"
		];
		/** @type {Awaited<ReturnType<typeof compile>> | undefined} */
		let built;
		const mismatches = await compare(
			filename,
			stylesheets.map((input) => ["parsed", [input]]),
			{
				compile: async (code, file) => {
					const compiled = await compile(code, file, filename, { stubs });
					trapped.push(...compiled.trapped);
					built = compiled;
					return compiled;
				}
			}
		);
		// The parser keeps its last stylesheet in module state, as on Node.js.
		expect(
			mismatches
				.filter(({ call }) => call[0] !== "ironclad.liveBlocks")
				.map(formatMismatch)
		).toEqual([]);
		const { instantiate } = require("../../../tooling/ironclad/compile");
		const parser = instantiate(
			/** @type {Awaited<ReturnType<typeof compile>>} */ (built)
		);
		for (const input of stylesheets) parser.parsed(input);
		const live = parser["ironclad.liveBlocks"]();
		for (const input of stylesheets) parser.parsed(input);
		expect(parser["ironclad.liveBlocks"]()).toBe(live);
		expect(trapped.sort()).toEqual(stubs);
	}, 240000);

	it("parses through a facade of the parser's own API, its path reading WebAssembly's memory", async () => {
		const { loadHtmlParser } = require("../../../tooling/ironclad/html-parser");
		const real = require("../../../lib/html/syntax-parser");
		const { fixture } = require("../../helpers/fixture");
		const facade = await loadHtmlParser();
		/**
		 * @param {typeof real} parser the parser whose path reads the tree
		 * @param {number} node a node
		 * @returns {string[]} each node under it: its type, name, value and attributes
		 */
		const read = (parser, node) => {
			const { A, Field, Part } = parser;
			/** @type {string[]} */
			const lines = [];
			for (
				let i = 0, child = A.child(0, node);
				child !== 0;
				child = A.child(++i, node)
			) {
				let line = `${A.type(child)} ${A.loc(child)} ${A.name(child)} ${A.value(child)} ${A.textOf(Part.publicId, child)}`;
				for (let k = 0; k < A.fieldCount(Field.attributes, child); k++) {
					const attribute = A.field(k, Field.attributes, child);
					line += ` ${A.name(attribute)}=${A.value(attribute)}`;
				}
				lines.push(line, ...read(parser, child));
			}
			return lines;
		};
		/** @type {[import("../../helpers/fixture").FixtureLanguage, string, Record<string, boolean>][]} */
		const documents = [
			["html", "minimize-collapse-whitespace", {}],
			["xml", "invariants-extra-internal-subset-and-entities", { xml: true }],
			["xml", "svg-minification-stylesheet-pi", { xml: true }]
		];
		for (const [lang, name, options] of documents) {
			const source = fixture(lang, name);
			expect(read(facade, facade.parseHtml(source, 0, options))).toEqual(
				read(real, real.parseHtml(source, 0, options))
			);
		}
		for (const [lang, file, every, options] of /** @type {const} */ ([
			["html", "index.html", 40, {}],
			["xml", "index.xml", 12, { xml: true }]
		])) {
			for (const cut of cutFixtures(lang, file, every)) {
				const [compiled, expected] = [facade, real].map((parser) =>
					outcome(() => read(parser, parser.parseHtml(cut, 0, options)))
				);
				expect([cut, compiled]).toEqual([cut, expected]);
			}
		}
		// A trap ends that instance, and the next parse gets a fresh one.
		const source = fixture("html", "minimize-collapse-whitespace");
		expect(() => facade.parseHtml(source, -1)).toThrow(
			WebAssembly.RuntimeError
		);
		expect(read(facade, facade.parseHtml(source))).toEqual(
			read(real, real.parseHtml(source))
		);
		// A context past ASCII is lowercased by the host's Unicode tables.
		const context = { fragmentContext: "t\u00e9" };
		expect(read(facade, facade.parseHtml(source, 0, context))).toEqual(
			read(real, real.parseHtml(source, 0, context))
		);
		/**
		 * @param {string[]} log where each token is written
		 * @returns {import("../../../lib/html/syntax-tokenizer").HtmlTokenCallbacks} callbacks writing to it
		 */
		const recorder = (log) => ({
			openTag: (input, start, end) => {
				log.push(`open ${start} ${end}`);
				return end;
			}
		});
		/** @type {string[]} */
		const expected = [];
		real.tokenize(source, 0, recorder(expected));
		/** @type {string[]} */
		const got = [];
		facade.tokenize(source, 0, recorder(got));
		expect(got).toEqual(expected);
		expect(facade.tokenize(source)).toBe(real.tokenize(source));
	}, 240000);

	it("parses CSS through a facade of the parser's own API, its path reading WebAssembly's memory", async () => {
		const { loadCssParser } = require("../../../tooling/ironclad/css-parser");
		const real = require("../../../lib/css/syntax-parser");
		const { fixture } = require("../../helpers/fixture");
		const facade = await loadCssParser();
		/**
		 * @param {typeof real} parser the parser whose path reads the tree
		 * @param {number} node a node
		 * @returns {string[]} it and each node under it: its type, name, value and place
		 */
		const read = (parser, node) => {
			const { A } = parser;
			/** @type {string[]} */
			const lines = [
				`${A.type(node)} ${A.name(node)} ${A.value(node)} ${A.loc(node)}`
			];
			for (let i = 0; i < A.childCount(node); i++) {
				lines.push(...read(parser, A.child(i, node)));
			}
			return lines;
		};
		/**
		 * @param {typeof real} parser the parser
		 * @param {string} source a stylesheet
		 * @returns {string[]} what each entry point reads of it, and the parse errors reported
		 */
		const parses = (parser, source) => {
			/** @type {string[]} */
			const errors = [];
			const options = {
				/**
				 * @param {string} input the input
				 * @param {string} code the error
				 * @param {number} start where it starts
				 */
				parseError: (input, code, start) => {
					errors.push(`${code}@${start}`);
				}
			};
			const { decls, rules } = parser.parseABlocksContents(source, 0, options);
			const rule = parser.parseARule(source, 0, options);
			return [
				...read(parser, parser.parseAStylesheet(source, 0, options)),
				...[...decls, ...rules].flatMap((node) => read(parser, node)),
				...parser
					.parseAListOfComponentValues(source, 0, options)
					.flatMap((node) => read(parser, node)),
				rule === undefined ? "no rule" : read(parser, rule).join(","),
				String(parser.parseADeclaration(source, 0, options)),
				String(parser.parseAComponentValue(source, 0, options)),
				...errors
			];
		};
		const names = [
			"a-sign-a-comment-parts-from-its-operand",
			"css-syntax-5-parsing-algorithms-drops-a-top-level-name-rule-whose-name-is",
			"compare-css-tools-agreeing-with-css-tree-reads-a-nested-at-rule-the-input-ends"
		];
		for (const name of names) {
			const source = fixture("css", name);
			expect(parses(facade, source)).toEqual(parses(real, source));
		}
		for (const cut of cutFixtures("css", "index.css", 150)) {
			const [compiled, expected] = [facade, real].map((parser) =>
				outcome(() => parses(parser, cut))
			);
			expect([cut, compiled]).toEqual([cut, expected]);
		}
		// A token stream is the JavaScript parser's own object, which WebAssembly cannot read.
		const stream = new real.Tokenizer(fixture("css", names[0]));
		expect(() => facade.parseAStylesheet(stream)).toThrow(TypeError);
	}, 240000);

	it("matches Node.js on items written and read past the end, a stack popped empty, an array of numbers spread, a borrow a `break` ends, case mapping past ASCII and another file's record names", async () => {
		expect(
			await differences("sparse-items", [
				...callsOf("holes", [[0], [3]]),
				...callsOf("drained", [[0], [3]]),
				...callsOf("walked", [[0], [3]]),
				...callsOf("spreadOffsets", [[5]]),
				...callsOf("cut", [[0], [2], [9]]),
				...callsOf("folded", [
					["Abc"],
					["\u0131"],
					["\u00df"],
					["\u1e9e"],
					["\u03a3\u0391"]
				]),
				...callsOf("kinds", [[0], [3]])
			])
		).toEqual([]);
	}, 240000);

	it("matches Node.js on ids that are never 0, whose null is, alone, in records and in lists", async () => {
		expect(
			await differences("non-zero", [
				...callsOf("lists", [[0], [5]]),
				...callsOf("entry", [[-3], [0], [1], [2], [7]]),
				...callsOf("slots", [[0], [4]]),
				...callsOf("narrowed", [[4]])
			])
		).toEqual([]);
		const fs = require("fs");
		const {
			compile,
			instantiate
		} = require("../../../tooling/ironclad/compile");

		// Where Node.js reads a `0` or a fraction as an id, the program stops.
		/**
		 * @param {string} name a fixture
		 * @returns {Promise<import("../../../tooling/ironclad/instantiate").CompiledModule>} its module
		 */
		const compiled = (name) => {
			const filename = path.join(
				__dirname,
				`../../fixtures/ironclad-programs/${name}.js`
			);
			return compile(fs.readFileSync(filename, "utf8"), `${name}.js`, filename);
		};
		const { narrowed } = instantiate(await compiled("non-zero"));
		expect(() => narrowed(0)).toThrow("unreachable");
		expect(() => narrowed(1.5)).toThrow("unreachable");
		await expect(compiled("refused-non-zero")).rejects.toThrow(
			/`0` does not fit in `NonZeroI32`[^]*a `NonZeroI32` is not counted up or down/
		);
	}, 240000);

	it("matches Node.js on strings copied, compared and hashed by the word and arrays moved whole", async () => {
		const text = "The quick brown fox jumps over the lazy dog, then the end.";
		const [prefix] = text.split(",");
		expect(
			await differences("word-copies", [
				...callsOf("sliced", [
					[text, "\u0100"],
					["\u00e9\u00ff ab", "\u0100"]
				]),
				...callsOf("changed", [
					[prefix, "#"],
					[prefix, "\u0100"]
				]),
				...callsOf("keyed", [[text, "\u0100"]]),
				...callsOf("moved", [
					[0, 0, 0],
					[9, 0, 0],
					[9, 4, 1],
					[9, 4, 2],
					[40, 3, 30],
					[9, 9, 1]
				])
			])
		).toEqual([]);
	}, 240000);

	it("matches Node.js on the Markdown parser compiled whole", async () => {
		const documents = [
			"",
			"# a *b* **c**",
			"> q\n> - r\n>   s",
			"1. a\n2. b\n\n- [x] c",
			"```js\nx\n```\n\n    code",
			'[a](<b c> "t") ![i](j)\n\n[r]: /u\n\n[r] [\u0131]',
			"<div>\nx\n</div>\n\na <? x ?> *y*",
			"| a | b |\n|---|:-:|\n| 1 | 2 |",
			"a  \nb\\\nc ~~d~~ <http://e.f>"
		];
		const {
			compile,
			instantiate
		} = require("../../../tooling/ironclad/compile");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/markdown-parse.js"
		);
		/** @type {Awaited<ReturnType<typeof compile>> | undefined} */
		let built;
		const mismatches = await compare(
			filename,
			documents.map((input) => ["parsed", [input]]),
			{
				compile: async (code, file) => {
					built = await compile(code, file, filename);
					return built;
				}
			}
		);
		// The parser keeps its last tree in module state, as on Node.js.
		expect(
			mismatches
				.filter(({ call }) => call[0] !== "ironclad.liveBlocks")
				.map(formatMismatch)
		).toEqual([]);
		const parser = instantiate(
			/** @type {Awaited<ReturnType<typeof compile>>} */ (built)
		);
		for (const input of documents) parser.parsed(input);
		const live = parser["ironclad.liveBlocks"]();
		for (const input of documents) parser.parsed(input);
		expect(parser["ironclad.liveBlocks"]()).toBe(live);
		// What a document's tree holds is given back once the next one is parsed.
		parser.parsed("");
		const empty = parser["ironclad.liveBlocks"]();
		for (const input of documents) {
			parser.parsed(input);
			parser.parsed("");
			expect(parser["ironclad.liveBlocks"]()).toBe(empty);
		}
	}, 240000);

	it("parses Markdown through a facade of the parser's own API, its path reading WebAssembly's memory", async () => {
		const {
			loadMarkdownParser
		} = require("../../../tooling/ironclad/markdown-parser");
		const real = require("../../../lib/markdown/syntax-parser");
		const { fixtures } = require("../../helpers/fixture");
		const facade = await loadMarkdownParser();
		/**
		 * @param {() => unknown} read a read of the tree
		 * @returns {string} what it gave, or what it threw
		 */
		const attempt = (read) => {
			try {
				return JSON.stringify(read());
			} catch (error) {
				return `! ${/** @type {Error} */ (error).message}`;
			}
		};
		/**
		 * @param {typeof real} parser the parser whose path reads the tree
		 * @param {number} node a node
		 * @returns {string[]} it and each node under it: its type, place, name, value, flags and parts
		 */
		const read = (parser, node) => {
			const { A, Flag, Part } = parser;
			const lines = [
				[
					A.type(node),
					attempt(() => A.range(node)),
					attempt(() => A.loc(node)),
					attempt(() => A.name(node)),
					attempt(() => A.value(node)),
					Object.values(Flag)
						.map((flag) => (A.flag(flag, node) ? 1 : 0))
						.join(""),
					...Object.values(Part).map((part) =>
						attempt(() => A.textOf(part, node))
					)
				].join(" ")
			];
			for (let i = 0; i < A.childCount(node); i++) {
				lines.push(...read(parser, A.child(i, node)));
			}
			return lines;
		};
		/** @type {string[]} */
		const different = [];
		let same = 0;
		for (const { name, source, options, parses } of fixtures("markdown")) {
			// Each dialect and frontmatter the fixture parses with, and the defaults.
			/** @type {Map<string, import("../../../lib/markdown/syntax-parser").MarkdownParseOptions>} */
			const sets = new Map([["{}", {}]]);
			for (const written of [
				...options,
				...parses.map((run) => run.options || {})
			]) {
				const set =
					/** @type {import("../../../lib/markdown/syntax-parser").MarkdownParseOptions} */ (
						written
					);
				/** @type {import("../../../lib/markdown/syntax-parser").MarkdownParseOptions} */
				const one = {};
				if (set.dialect !== undefined) one.dialect = set.dialect;
				if (set.frontmatter !== undefined) one.frontmatter = set.frontmatter;
				sets.set(JSON.stringify(one), one);
			}
			for (const [key, parseOptions] of sets) {
				const compiled = read(
					facade,
					facade.parseMarkdown(source, 0, parseOptions)
				);
				const expected = read(
					real,
					real.parseMarkdown(source, 0, parseOptions)
				);
				if (compiled.join("\n") === expected.join("\n")) same++;
				else different.push(`${name} ${key}`);
			}
		}
		expect(different).toEqual([]);
		expect(same).toBeGreaterThan(1000);
		// A token stream is no source string, which WebAssembly reads.
		expect(() =>
			facade.parseMarkdown(/** @type {string} */ (/** @type {unknown} */ (0)))
		).toThrow(TypeError);
	}, 240000);

	it("parses JavaScript through a facade of the parser's own API, its path reading WebAssembly's memory", async () => {
		const { loadJsParser } = require("../../../tooling/ironclad/js-parser");
		const real = require("../../../lib/javascript/syntax-parser");
		const { fixture, fixtures } = require("../../helpers/fixture");
		const facade = await loadJsParser();
		/**
		 * @param {typeof real} parser the parser
		 * @param {string} source a program
		 * @param {import("../../../lib/javascript/syntax-parser").JavascriptParseOptions} options what to read it as
		 * @returns {string} its ESTree objects with ranges and locations, and its comments
		 */
		const parses = (parser, source, options) => {
			/** @type {import("../../../lib/javascript/syntax-parser").CollectedComment[]} */
			const comments = [];
			const program = /** @type {number} */ (
				parser.parseProgram(source, 0, { ...options, comments })
			);
			return JSON.stringify(
				{
					ast: parser.toEstreeObject(program, {
						ranges: true,
						locations: true
					}),
					comments: comments.map(({ type, value, start, end }) => ({
						type,
						value,
						start,
						end
					}))
				},
				(key, value) =>
					typeof value === "bigint"
						? `${value}n`
						: value instanceof RegExp
							? `${value}`
							: value
			);
		};
		/** @type {[string, import("../../../lib/javascript/syntax-parser").JavascriptParseOptions][]} */
		const programs = [
			// A regular expression and a BigInt, which compiled code builds none of.
			["babel-parser-core-categorized-regex-after-block-js-3eb7ed361d", {}],
			["babel-parser-es2020-bigint-valid-hex-js-05fbad842b", {}],
			// A legacy `assert` clause, marked in a set of the tree's.
			["parse-program-export-from-keeps-a-legacy-assert", {}],
			// Comments, and a tagged template whose escape leaves no cooked text.
			["minify-string-shift-folds", { sourceType: "script" }],
			[
				"babel-parser-experimental-template-literal-invalid-escapes-tagged-17-js-03ed9ecfe0",
				{ sourceType: "script" }
			],
			// A class field without a value.
			["babel-parser-es2022-class-properties-computed-js-d1aaba1308", {}],
			// A lookahead that leaves fewer contexts than it found, and a type ending the source.
			[
				"babel-parser-core-categorized-02-regex-js-fbfa0c1934",
				{ typescript: "strip" }
			],
			[
				"babel-parser-flow-array-types-1-js-a4bb4635ef",
				{ typescript: "strip" }
			],
			// A hexadecimal literal past 2 ** 31, as an older edition reads it.
			["one-pass-integer-or-zero", { ecmaVersion: 5 }]
		];
		for (const [name, options] of programs) {
			const source = fixture("javascript", name);
			expect(parses(facade, source, options)).toBe(
				parses(real, source, options)
			);
		}
		// Values are read out when asked for; one asked for after the next parse throws.
		const lazy = fixture("javascript", "minify-string-shift-folds");
		facade.parseProgram(lazy, 0, { sourceType: "script" });
		real.parseProgram(lazy, 0, { sourceType: "script" });
		const values = facade.A._tree._values;
		expect(values.slice(0, 2)).toEqual(real.A._tree._values.slice(0, 2));
		const invalid = fixture("javascript", "reg-exp-validator-pattern-12");
		expect(() => facade.parseProgram(invalid)).toThrow(
			"numbers out of order in {} quantifier (1:1)"
		);
		/**
		 * @param {typeof real} parser the parser
		 * @param {string} source an invalid program
		 * @param {import("../../../lib/javascript/syntax-parser").JavascriptParseOptions=} options what to read it as
		 * @returns {string} where its error says it is
		 */
		const errorPlace = (parser, source, options) => {
			try {
				parser.parseProgram(source, 0, options);
			} catch (err) {
				const { loc, pos } =
					/** @type {SyntaxError & { loc: { line: number, column: number }, pos: number }} */ (
						err
					);
				return JSON.stringify([loc, pos]);
			}
			return "";
		};
		// The last two put the error on line 3, after a bare carriage return.
		for (const name of [
			"reg-exp-validator-pattern-12",
			"babel-parser-esprima-invalid-syntax-migrated_0156-js-847d2c071d",
			"babel-parser-esprima-invalid-syntax-migrated_0158-js-a7d1e07cac",
			// A code point an `i32` would wrap round to `A`.
			"regexp-code-point-past-32-bits"
		]) {
			const source = fixture("javascript", name);
			expect(errorPlace(facade, source)).toBe(errorPlace(real, source));
		}
		// A `function` with no `(`, read as TypeScript.
		const unopened = fixture(
			"javascript",
			"parser-parses-like-acorn-for-every-program-as-script-latest-721"
		);
		expect(errorPlace(facade, unopened, { typescript: "strip" })).toBe(
			errorPlace(real, unopened, { typescript: "strip" })
		);
		expect(() => values[values.length - 1]).toThrow(
			"a tree's values are gone once the next parse starts"
		);
		// Thousands of comments copied out grow the memory while they are read.
		const ownSource = require("fs").readFileSync(
			path.join(__dirname, "../../../lib/javascript/syntax-parser.js"),
			"utf8"
		);
		const [copied, collected] = [facade, real].map((parser) => {
			/** @type {import("../../../lib/javascript/syntax-parser").CollectedComment[]} */
			const comments = [];
			parser.parseProgram(ownSource, 0, { sourceType: "script", comments });
			return comments.map(({ type, value, start, end }) =>
				[type, start, end, value].join(" ")
			);
		});
		expect(collected.length).toBeGreaterThan(1000);
		expect(copied).toEqual(collected);
		for (const cut of cutFixtures("javascript", "index.js", 60)) {
			for (const options of [
				{},
				{ sourceType: "script" },
				{ ecmaVersion: 9 }
			]) {
				const [compiled, expected] = [facade, real].map((parser) =>
					outcome(() =>
						parses(
							parser,
							cut,
							/** @type {import("../../../lib/javascript/syntax-parser").JavascriptParseOptions} */ (
								options
							)
						)
					)
				);
				expect([cut, compiled]).toEqual([cut, expected]);
			}
		}
		// A full TypeScript tree of every TypeScript fixture, and of some cut short.
		/** @type {import("../../../lib/javascript/syntax-parser").JavascriptParseOptions[]} */
		const typed = [
			{ typescript: true },
			{ typescript: true, sourceType: "script" },
			{ typescript: true, sourceType: "auto" }
		];
		/**
		 * @param {typeof real} parser the parser
		 * @param {string} source a program
		 * @param {import("../../../lib/javascript/syntax-parser").JavascriptParseOptions} options what to read it as
		 * @returns {string} its objects and comments, or its error and where that is
		 */
		const typedOutcome = (parser, source, options) =>
			outcome(() => parses(parser, source, options)) +
			errorPlace(parser, source, options);
		const typedFixtures = [
			...fixtures("typescript").map(({ name }) => fixture("typescript", name)),
			// `{ await }` a statement starts with, whose place acorn leaves `undefined`.
			fixture(
				"javascript",
				"babel-parser-typescript-tsx-await-in-async-arrow-param-before-recoverable-jsx-error-ts-8bc6ed16f2"
			)
		];
		for (const source of typedFixtures) {
			for (const options of typed) {
				expect([source, typedOutcome(facade, source, options)]).toEqual([
					source,
					typedOutcome(real, source, options)
				]);
			}
		}
		for (const cut of cutFixtures("typescript", "index.ts", 20)) {
			expect([cut, typedOutcome(facade, cut, typed[0])]).toEqual([
				cut,
				typedOutcome(real, cut, typed[0])
			]);
		}
		// Comments pushed onto an `onComment` array, in acorn's key order.
		const commented = fixture("javascript", "minify-string-shift-folds");
		/**
		 * @param {typeof real} parser the parser
		 * @returns {string} the comments it pushes
		 */
		const reported = (parser) => {
			/** @type {import("../../../lib/javascript/syntax-parser").ReportedComment[]} */
			const comments = [];
			parser.parseProgram(commented, 0, {
				sourceType: "script",
				onComment: comments
			});
			return JSON.stringify(comments);
		};
		expect(reported(facade)).toBe(reported(real));
		// Acorn's options, which the parser's own type leaves out.
		const located = {
			sourceType: /** @type {const} */ ("module"),
			locations: true,
			ranges: true
		};
		/**
		 * @param {typeof real} parser the parser
		 * @param {string} source a program
		 * @param {boolean} isArray whether they are pushed onto an array, not given to a callback
		 * @returns {string[]} each token it gives, the `Token` acorn's shape has
		 */
		const tokensOf = (parser, source, isArray) => {
			/** @type {import("../../../lib/javascript/syntax-parser").Token[]} */
			const tokens = [];
			try {
				parser.parseProgram(source, 0, {
					...located,
					onToken: isArray
						? tokens
						: (token) => {
								tokens.push(token);
							}
				});
			} catch (_err) {
				// Those before the error are given too.
			}
			return tokens.map((token) =>
				[
					token instanceof parser.Token,
					Object.entries(parser.tokTypes).findIndex(
						([, type]) => type === token.type
					),
					Object.keys(token).join(),
					JSON.stringify(token, (key, value) =>
						key === "type"
							? undefined
							: typeof value === "bigint" || value instanceof RegExp
								? String(value)
								: value
					)
				].join(" ")
			);
		};
		for (const name of [
			"webpack-parser-acorn-override-fast-path-gates-executes-no-base-parser-prototype",
			// One V8 builds no `RegExp` of, and an error past some tokens.
			"minify-null-check-against-an-unbuilt-regexp",
			"javascript-minifier-printing-a-syntax-tree-should-compress-in-the-one-pass-19"
		]) {
			const source = fixture("javascript", name);
			for (const isArray of [true, false]) {
				expect(tokensOf(facade, source, isArray)).toEqual(
					tokensOf(real, source, isArray)
				);
			}
		}
		// The parse-error callback is told of each error; one that stops the parse gives no program.
		/**
		 * @param {typeof real} parser the parser
		 * @returns {string} what it gives and each error the callback is told of
		 */
		const reportedErrors = (parser) => {
			/** @type {unknown[][]} */
			const told = [];
			const program = parser.parseProgram(invalid, 0, {
				parseError: (input, code, start, end, severity) => {
					told.push([code, start, end, severity]);
				}
			});
			return JSON.stringify([program === undefined, told]);
		};
		expect(reportedErrors(facade)).toBe(reportedErrors(real));
		// Running out of stack, a trap or a `RangeError`, and the next parse gets a fresh instance.
		expect(() =>
			facade.parseProgram(
				fixture(
					"javascript",
					"webpack-parser-expressions-spreads-and-parameter-checks-should-report-stack-2"
				)
			)
		).toThrow();
		expect(parses(facade, commented, { sourceType: "script" })).toBe(
			parses(real, commented, { sourceType: "script" })
		);
	}, 240000);

	it("matches Node.js on what the html5lib and xmlconf harnesses call, compiled with the parser", async () => {
		const {
			compile,
			instantiate
		} = require("../../../tooling/ironclad/compile");
		const { compare } = require("../../../tooling/ironclad/compare");
		const { tokenize } = require("../../../lib/html/syntax-parser");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/html-conformance.js"
		);
		/** @type {Awaited<ReturnType<typeof compile>> | undefined} */
		let built;
		const mismatches = await compare(
			filename,
			/** @type {import("../../../tooling/ironclad/compare").Call[]} */ ([
				["tree", ["<p b=&amp; a=1>x<svg viewbox=1>", {}, false]],
				// A fragment's stack holds one node, so `<body>` finds no second.
				["tree", ["<body>X", { fragmentContext: "svg desc" }, true]],
				["tree", ["<form><form>", { fragmentContext: "template" }, true]],
				[
					"canonicalOf",
					[
						'<?xml version="1.0"?><r b="2" a="x&amp;">t<?pi d?><e/></r>',
						{ xml: true }
					]
				]
			]),
			{
				compile: async (code, file) => {
					built = await compile(code, file, filename, {
						stubs: ["enterNode", "exitNode", "walkRun"]
					});
					return built;
				}
			}
		);
		expect(
			mismatches
				.filter(({ call }) => call[0] !== "ironclad.liveBlocks")
				.map(formatMismatch)
		).toEqual([]);
		// The tokenizer reports to the host's callbacks, compiled as on Node.js.
		/**
		 * @param {string[]} log where each call is written
		 * @returns {import("../../../lib/html/syntax-tokenizer").HtmlTokenCallbacks} callbacks writing to it
		 */
		const recorder = (log) => ({
			text: (source, start, end) => {
				log.push(`text ${start} ${end}`);
				return end;
			},
			attribute: (source, nameStart, nameEnd, valueStart, valueEnd) => {
				log.push(`attribute ${nameStart} ${valueEnd}`);
				return valueStart === -1 ? nameEnd : valueEnd;
			},
			openTag: (source, start, end) => {
				log.push(`open ${start} ${end}`);
				return end;
			},
			closeTag: (source, start, end) => {
				log.push(`close ${start} ${end}`);
				return end;
			}
		});
		const { fixture } = require("../../helpers/fixture");
		const source = fixture("html", "minimize-collapse-whitespace");
		/** @type {string[]} */
		const expected = [];
		tokenize(source, 0, recorder(expected));
		/** @type {string[]} */
		const got = [];
		instantiate(
			/** @type {Awaited<ReturnType<typeof compile>>} */ (built)
		).tokens(source, recorder(got));
		expect(got.length).toBeGreaterThan(10);
		expect(got).toEqual(expected);
	}, 240000);

	it("matches Node.js on functions written with `@overload`s, a copy compiled for each", async () => {
		expect(
			await differences("overloads", [
				...callsOf("overloads", [["a"], ["hi!"], ["b!x"], ["zz"]])
			])
		).toEqual([]);
	});

	it("matches Node.js on an options parameter an `@overload` narrows with `& { p?: undefined }`", async () => {
		expect(
			await differences("narrowed-options", [
				...callsOf("narrowedOptions", [["a"], ["bc"]])
			])
		).toEqual([]);
	});

	it("matches Node.js on acorn's forms: fields added to an error, a cast down, `typeof`, a class as a value, `Partial` of a record and an overload's unreached `return undefined`", async () => {
		expect(
			await differences("acorn-forms", [
				...callsOf("forms", [[4], [3], [-1], [0]])
			])
		).toEqual([]);
	});

	it("matches Node.js on a closure kept in a field past its function, a `RawPointer<T>` field and a fast path never compiled", async () => {
		const fs = require("fs");
		const {
			compile,
			instantiate
		} = require("../../../tooling/ironclad/compile");
		const file = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/stored-closures.js"
		);
		const compiled = instantiate(
			await compile(fs.readFileSync(file, "utf8"), "stored-closures.js", file)
		);
		const javascript = require(file);
		/**
		 * @param {Record<string, (...args: unknown[]) => unknown>} program the program
		 * @returns {unknown[]} what it gave, the starts found and what the callback was told
		 */
		const runs = (program) => {
			/** @type {number[]} */
			const found = [];
			/** @type {number[]} */
			const told = [];
			return [
				program.readWords("ab c  de", { found }),
				program.readWords("x yz", {
					onRead: (/** @type {{ at: number }} */ reader) => told.push(reader.at)
				}),
				program.readWords("q", {}),
				found,
				told
			];
		};
		expect(runs(compiled)).toEqual(runs(javascript));
	});

	it("matches Node.js on the parser's settings, word sets, record pools and cached spans", async () => {
		expect(
			await differences("parser-pools", [
				...callsOf("scan", [
					["if let x import", 0, false, false],
					["if let x import", 5, true, true],
					["if let x import", 3, false, true],
					["var class", 5, false, false]
				]),
				...callsOf("pooled", [[0], [1], [3]]),
				...callsOf("spans", [
					[0, 0],
					[3, 9]
				]),
				...callsOf("tagged", [
					[4, "box"],
					[0, ""]
				]),
				...callsOf("release", [[]])
			])
		).toEqual([]);
	});

	it("matches Node.js on options filled in as the parser does: family forms, a loop copying given fields, a kept callback and `super`", async () => {
		expect(
			await differences("parser-options", [
				...callsOf("settled", [
					[0, false, ""],
					[1, true, "a.js"],
					[3, false, ""],
					[2020, true, "x"]
				]),
				...callsOf("counted", [[0], [1], [4]])
			])
		).toEqual([]);
	});

	it("matches Node.js on a token's value, a number, string or record NaN-boxed in one double and told apart by `typeof`", async () => {
		expect(
			await differences("boxed-values", [
				...callsOf("carried", [
					[""],
					["a"],
					["1"],
					["/x/g"],
					["a 1 /x/g  b 22 /y/ z"],
					["true false 1 true"]
				]),
				...callsOf("truths", [["true false 0 1 - x xy 2 true"], ["false"]]),
				...callsOf("kept", [
					["w", 0],
					["w", 3]
				]),
				...callsOf("filled", [
					["a_long_name_of_letters 1 b_long_name_of_letters 2", "-"],
					[
						"a_long_name_of_letters 1 b_long_name_of_letters c",
						"filler_longer_than_12"
					],
					["", "-"]
				])
			])
		).toEqual([]);
	});

	it("matches Node.js on a typed array grown by `new (array.constructor)(n)`, one copy per type", async () => {
		expect(
			await differences("typed-columns", [
				...callsOf("columns", [[1], [5], [100]]),
				...callsOf("filled", [
					[3, 0],
					[3, 2]
				])
			])
		).toEqual([]);
	});

	it("matches Node.js on `slice` of an array, `typeof` narrowing both sides and a `?:` side that throws", async () => {
		expect(
			await differences("array-slices", [
				...callsOf("sliced", [
					[4, 1, 3],
					[4, -3, -1],
					[4, 3, 1],
					[1, 0, 9],
					[6, 2, 100]
				]),
				...callsOf("named", [[0], [4]]),
				...callsOf("last", [[0], [3]])
			])
		).toEqual([]);
	});

	it("matches Node.js on a token's value handed on: read as its string, written out, passed while its field changes, moved into a list", async () => {
		expect(
			await differences("boxed-handoffs", callsOf("read", [[0], [1], [3], [6]]))
		).toEqual([]);
	});

	it("matches Node.js on a string parameter written to, then returned or thrown", async () => {
		expect(
			await differences("string-parameters", callsOf("run", [[0], [1], [5]]))
		).toEqual([]);
	});

	it("matches Node.js on records kept in pools, one copy of `acquire` per kind", async () => {
		expect(
			await differences("record-pools", callsOf("use", [[0], [2], [3]]))
		).toEqual([]);
	});

	it("matches Node.js on the forms the JavaScript parser is written in", async () => {
		expect(
			await differences("parser-forms", [
				...callsOf("kind", [[0], [1], [2]]),
				...callsOf("labels", [
					[0, "a"],
					[2, "b"]
				]),
				...callsOf("colors", [[]]),
				...callsOf("initForms", [[0], [1], [2]]),
				...callsOf("kept", [[0], [1], [2]]),
				...callsOf("lengthOf", [["bb"], ["x"]]),
				...callsOf("atMostTwo", [[1], [3]]),
				...callsOf("marks", [
					["a b a", 2],
					["", 0]
				])
			])
		).toEqual([]);
	});

	it('matches Node.js on a loop over `c ? [] : text.split(" ")`', async () => {
		expect(
			await differences("node-specs", [
				...callsOf("parts", [[]]),
				...callsOf("holds", [
					["a b", "a"],
					["a b", "c"]
				])
			])
		).toEqual([]);
	});

	it("matches Node.js on a number that may be absent cast to a number", async () => {
		expect(
			await differences("optional-casts", [
				...callsOf("sum", [[0], [1], [3], [-2]])
			])
		).toEqual([]);
	});

	it("matches Node.js on a method passed as a value and called by `call`", async () => {
		expect(
			await differences("method-values", [
				...callsOf("pieces", [["ab  c d"], [""], ["  x"], ["one"]])
			])
		).toEqual([]);
	});

	it("matches Node.js on a subclass's methods read by its base, overrides taking less, and maps keyed by a record's address", async () => {
		expect(
			await differences("subclass-readers", [
				...callsOf("scanned", [["12ab"], ["ab"], [""]]),
				...callsOf("written", [
					[1, "open"],
					[2, "shut"],
					[7, "no"],
					[3, "open"]
				]),
				...callsOf("ids", [[]]),
				...callsOf("moved", [
					[0, 3, 8],
					[3, 0, 8],
					[-2, 0, 8],
					[2, -3, -1],
					[4, 6, 2]
				]),
				...callsOf("bothKinds", [["1"], ["a"]]),
				...callsOf("summed", [[]]),
				...callsOf("wrongInstance", [["12"]])
			])
		).toEqual([
			// The instance's class is checked where the method is called.
			"wrongInstance('12'): JavaScript -1, compiled threw 'unreachable'"
		]);
	});

	it("compiles beside a table typed by a file it does not require", async () => {
		expect(await differences("foreign-host", callsOf("twice", [[3]]))).toEqual(
			[]
		);
	});

	it("refuses an override dropping a parameter it is given to keep", async () => {
		await expect(
			differences("dropped-owner", callsOf("stored", [[true]]))
		).rejects.toThrow(
			"`Void.put` overrides `Shelf.put` with another signature"
		);
	});

	it("matches Node.js on scanning as the parser does: labeled loops, another file's regular expression and temporaries", async () => {
		expect(
			await differences("parser-scanning", [
				...callsOf("lines", [["a\nb"], ["a\n  \nb\n"], [""], ["\r\n\u2028x"]]),
				...callsOf("contexts", [
					["({[", 1],
					["(", 3],
					["{{", 0]
				])
			])
		).toEqual([]);
	});

	it("matches Node.js on searches, prefixes, character runs and names at every length around a vector's 16 units", async () => {
		/** @type {unknown[][]} */
		const finds = [];
		/** @type {unknown[][]} */
		const prefixes = [];
		/** @type {unknown[][]} */
		const runs = [];
		// A `*` or `/` alone is a near miss of what is looked for.
		for (const filler of [
			"a* /",
			"\u00e9*/\u00e9".replace("*/", "/*"),
			"\u2192*"
		]) {
			for (const length of [0, 1, 7, 14, 15, 16, 17, 30, 31, 32, 33, 47]) {
				const before = filler.repeat(length).slice(0, length);
				for (const after of ["", "x", "*/", before]) {
					const text = `${before}*/${after}`;
					for (const search of ["", "/", "*/", "*/x", "*/*/", "*/\u2192"]) {
						finds.push([text, search, 0], [text, search, length + 1]);
						prefixes.push([text, search, length], [text, before, 0]);
					}
				}
				const name = "aZ_09-\u00e9".repeat(length).slice(0, length);
				runs.push([name, 0], [`${name} b`, 0], [`${name}\u2192b c`, 0]);
			}
		}
		// Each name, one a unit off at either end, and one of its length past one byte.
		const names = [
			"",
			"p",
			"li",
			"td",
			"td\u00e9",
			"body",
			"small",
			"strong",
			"article",
			"fieldset",
			"template",
			"blockquote",
			"figcaption!",
			"0123456789abcde",
			"0123456789abcdef",
			"0123456789abcdefg",
			"\u2192"
		].flatMap((name) => [
			[name],
			[`${name.slice(0, -1)}~`],
			[`~${name.slice(1)}`],
			[`${name.slice(0, -1)}\u2192`]
		]);
		// Copies and comparisons a word, 16 bytes and past 256 bytes at a time.
		const long = "0123456789abcdefghijklmnopqrstuvwxyz".repeat(9);
		/** @type {unknown[][]} */
		const parts = [];
		/** @type {unknown[][]} */
		const pairs = [];
		for (const length of [
			0, 1, 3, 4, 5, 15, 16, 17, 31, 32, 33, 100, 255, 256, 257, 300
		]) {
			for (const text of [long, `\u2192${long}`]) {
				parts.push([text, 3, 3 + length]);
				const start = text.slice(0, length);
				pairs.push([start, start.slice()], [start, text]);
				pairs.push([text, start], [start, `${start.slice(0, -1)}~`]);
				pairs.push([start, `~${start.slice(1)}`]);
			}
		}
		expect(
			await differences("string-scans", [
				...callsOf("find", finds),
				...callsOf("startsAt", prefixes),
				...callsOf("nameEnd", runs),
				...callsOf("named", names),
				...callsOf("part", parts),
				...callsOf("alike", pairs),
				...callsOf("switched", names),
				...callsOf("maybeNamed", [...names, [undefined]]),
				...callsOf("lookedUp", [
					["name", "-more"],
					["a", "b"],
					["a-name-past-sixteen-units", "\u2192"]
				])
			])
		).toEqual([]);
	});

	it("matches Node.js on a stored string that a call, a closure or a free lets go of while it is read", async () => {
		expect(
			await differences(
				"text-loans",
				["loans", "items"].flatMap((name) =>
					callsOf(name, [["a"], ["some text"], ["\u2192 wide text"]])
				)
			)
		).toEqual([]);
	});

	it("matches Node.js on an option that is a callback or an array, one 64-bit value told apart by `Array.isArray`", async () => {
		const fs = require("fs");
		const {
			compile,
			instantiate
		} = require("../../../tooling/ironclad/compile");
		const file = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/array-or-function.js"
		);
		const compiled = instantiate(
			await compile(fs.readFileSync(file, "utf8"), "array-or-function.js", file)
		);
		const javascript = require(file);
		const kept = compiled["ironclad.liveBlocks"]();
		/**
		 * @param {Record<string, (...args: unknown[]) => unknown>} program the program
		 * @returns {unknown[]} what each kind of option gives, and where the words went
		 */
		const runs = (program) => {
			/** @type {string[]} */
			const called = [];
			/** @type {string[]} */
			const pushed = ["x"];
			return [
				program.read("a bc d", { onWord: pushed }),
				program.read("ef g", {
					onWord: (/** @type {string} */ word) => called.push(word)
				}),
				program.read("h i", {}),
				pushed,
				called
			];
		};
		expect(runs(compiled)).toEqual(runs(javascript));
		expect(compiled["ironclad.liveBlocks"]()).toBe(kept);
	});

	it("runs a test that changes something where both branches end alike", async () => {
		const fs = require("fs");

		const {
			compile,
			instantiate
		} = require("../../../tooling/ironclad/compile");
		const file = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/last-test.js"
		);
		const compiled = instantiate(
			await compile(fs.readFileSync(file, "utf8"), "last-test.js", file)
		);
		expect(compiled.run()).toBe(require(file).run());
	}, 120000);

	it("matches Node.js on a `boolean | C` option, one pointer with spare values, its instance shared by its holders", async () => {
		const fs = require("fs");
		const {
			compile,
			instantiate
		} = require("../../../tooling/ironclad/compile");
		const file = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/bool-or-class.js"
		);
		const compiled = instantiate(
			await compile(fs.readFileSync(file, "utf8"), "bool-or-class.js", file)
		);
		const javascript = require(file);
		const kept = compiled["ironclad.liveBlocks"]();
		/**
		 * @param {Record<string, (...args: unknown[]) => unknown>} program the program
		 * @returns {unknown[]} what each kind of option gives
		 */
		const runs = (program) => {
			const log = /** @type {{ release?: () => void }} */ (program.makeLog());
			const results = [
				program.run("a b", { log: true }),
				program.run("a b", { log: false }),
				program.run("a b", {}),
				program.run("c d e", { log }),
				program.run("f", { log }),
				// The option as a condition: `false` is a spare value, no instance.
				...[{ log: true }, { log: false }, {}, { log }].map((options) => [
					program.logs(options),
					program.told(options)
				])
			];
			if (log.release !== undefined) log.release();
			return results;
		};
		expect(runs(compiled)).toEqual(runs(javascript));
		expect(compiled["ironclad.liveBlocks"]()).toBe(kept);
	});

	it("matches Node.js on slots keyed by a module's symbols and a typedef read as the class its values are", async () => {
		expect(
			await differences("symbol-slots", [
				...callsOf("firstWord", [["ab cd"], ["one"], [""]])
			])
		).toEqual([]);
	});

	it("matches Node.js on a host's arrays lent for one call: pushed to, cut, kept in module state and written back", async () => {
		const fs = require("fs");
		const {
			compile,
			instantiate
		} = require("../../../tooling/ironclad/compile");
		const file = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/host-arrays.js"
		);
		const compiled = instantiate(
			await compile(fs.readFileSync(file, "utf8"), "host-arrays.js", file)
		);
		const javascript = require(file);
		// What the module's state holds from its start on, not a leak.
		const kept = compiled["ironclad.liveBlocks"]();
		/** @type {[string, number[] | undefined, string[] | undefined][]} */
		const cases = [
			["a! b!! c", [7], []],
			["x? y!", [1, 2], ["w"]],
			["plain words", [], undefined],
			["no array", undefined, ["z"]]
		];
		for (const [text, found, words] of cases) {
			/**
			 * @param {(text: string, options: object) => unknown} collect the function
			 * @returns {unknown[]} what it gave, and the arrays after
			 */
			const run = (collect) => {
				/** @type {{ at: number, near: string }[]} */
				const marks = [];
				const options = {
					found: found === undefined ? undefined : [...found],
					words: words === undefined ? undefined : [...words],
					marks
				};
				return [
					collect(text, options),
					options.found,
					options.words,
					marks.map(({ at, near }) => ({ at, near }))
				];
			};
			expect(
				run(
					/** @type {(text: string, options: object) => unknown} */ (
						compiled.collect
					)
				)
			).toEqual(run(javascript.collect));
		}
		expect(compiled["ironclad.liveBlocks"]()).toBe(kept);
	});

	it("matches Node.js on a number or boolean union with one string, its string a value of its own", async () => {
		expect(
			await differences("literal-unions", [
				...callsOf("editionOf", [[0], [2016], [6]]),
				...callsOf("editions", [[2015], [0]]),
				...callsOf("reservations", [[0], [1], [2]])
			])
		).toEqual([]);
	});

	it("matches Node.js on a fast path only Node.js takes, compiled by `CompiledAs<T, value>` as its fallback", async () => {
		expect(
			await differences("compiled-bodies", [
				...callsOf("squared", [[3], [3], [-4]])
			])
		).toEqual([]);
	});

	it("matches Node.js on a host's options taken apart with defaults, and records derived by `Omit` and `Partial`", async () => {
		expect(
			await differences("derived-types", [
				...callsOf("described", [["a"], [""]]),
				...callsOf("boxed", [
					[2, 3],
					[0, 7]
				])
			])
		).toEqual([]);
	});

	it("matches Node.js on module state starting as a constant `null`, allocated on first use", async () => {
		// Module state behind a raw pointer stays allocated, as Rust's `static mut` does.
		expect(
			(
				await differences("null-constant-state", [
					...callsOf("counted", [[1], [1], [7], [1]])
				])
			).filter((line) => !line.startsWith("ironclad.liveBlocks"))
		).toEqual([]);
	});

	it("matches Node.js on a module's constant error thrown again and again, caught as that constant", async () => {
		expect(
			await differences("thrown-constant", [
				...callsOf("thrownConstant", [[3], [-1], [12], [-1]]),
				...callsOf("rethrownConstant", [[-1], [12], [2]])
			])
		).toEqual([]);
	});

	it("matches Node.js on what an `@overload` copy decides when the program compiles", async () => {
		expect(
			await differences("folding", [...callsOf("folding", [[3], [0], [-2]])])
		).toEqual([]);
	});

	it("folds a literal's character code into an `i32` constant, and nothing else read so", () => {
		const {
			checkSubset,
			emptyFacts
		} = require("../../../tooling/ironclad/typecheck");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/codes.js"
		);
		const source = [
			'"use strict";',
			'const NEWLINE = "\\n".charCodeAt(0);',
			'const PAST = "a".charCodeAt(1);',
			'const WORD = "ab";',
			"const FIRST = WORD.charCodeAt(0);",
			'const SPLIT = "ab".charCodeAt(0, 1);',
			"module.exports = { FIRST, NEWLINE, PAST, SPLIT };"
		].join("\n");
		const facts = emptyFacts();
		checkSubset(source, filename, facts);
		expect(
			["NEWLINE", "PAST", "FIRST", "SPLIT"].map((name) =>
				facts.constants.get(name)
			)
		).toEqual(["i32", null, null, null]);
	});

	it("leaves undecided what a copy cannot decide: `??`, an optional's `typeof`, a side of no type", () => {
		const {
			checkSubset,
			emptyFacts
		} = require("../../../tooling/ironclad/typecheck");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/decided.js"
		);
		const source = [
			'"use strict";',
			'/** @import { i32 } from "../../../tooling/ironclad/ironclad" */',
			"/**",
			" * @overload",
			" * @param {i32 | undefined} value a value",
			" * @param {true} flag a flag",
			" * @returns {i32} it",
			" */",
			"/**",
			" * @param {i32 | undefined} value a value",
			" * @param {boolean} flag a flag",
			" * @returns {i32} it",
			" */",
			"const pick = (value, flag) => {",
			"	const nothing = flag ? undefined : missing();",
			'	if ((flag ?? false) && typeof value === "number") return 1;',
			"	return nothing === undefined ? 0 : 2;",
			"};",
			"module.exports = { pick };"
		].join("\n");
		const facts = emptyFacts();
		checkSubset(source, filename, facts);
		const [copy] =
			/** @type {import("../../../tooling/ironclad/typecheck").Specialization[]} */ (
				facts.specializations.get("pick")
			);
		/** @type {string[]} */
		const decided = [];
		for (const [range, truth] of copy.folded) {
			const [start, end] = range.split(":").map(Number);
			decided.push(`${source.slice(start, end)}: ${truth}`);
		}
		expect(decided).toEqual([
			"flag: true",
			"undefined: false",
			"flag ? undefined : missing(): false",
			"flag: true",
			"nothing === undefined: true"
		]);
		expect(Array.isArray(checkSubset(source, filename))).toBe(true);
	});

	it("refuses a call no `@overload` fits, and an owner given a new value while lent", async () => {
		const { compile } = require("../../../tooling/ironclad/compile");
		const fs = require("fs");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/refused-overloads.js"
		);
		await expect(
			compile(
				fs.readFileSync(filename, "utf8"),
				"refused-overloads.js",
				filename
			)
		).rejects.toThrow(
			[
				"refused-overloads.js:25:9: no `@overload` of `sized` takes these arguments (mismatched-types)",
				"refused-overloads.js:32:9: no `@overload` of `sized` takes these arguments (mismatched-types)",
				"refused-overloads.js:43:3: error[E0506]: cannot assign to `items` because it is borrowed",
				"refused-overloads.js:65:9: no `@overload` of `strictly` takes these arguments (mismatched-types)"
			].join("\n")
		);
	});

	it("matches Node.js on a counted class, its instance kept by several holders and freed by the last", async () => {
		expect(
			await differences("shared", [
				...callsOf("lines", [
					["a\nb\nc", 3],
					["x", 0]
				]),
				["kept", []],
				["forget", []],
				["kept", []]
			])
		).toEqual([]);
	});

	it("matches Node.js on parameters a call leaves out: literal and owned defaults, `super` and optional callbacks", async () => {
		expect(
			await differences("defaults", [
				["boxes", ["x"]],
				["boxes", [""]]
			])
		).toEqual([]);
	});

	it("matches Node.js on an enum read by a name, module state starting absent and a class extending an alias", async () => {
		expect(
			await differences("enum-names", [
				["kindOf", ["Beta"]],
				["kindOf", ["x"]],
				["kindOf", ["Alpha"]],
				["forget", []]
			])
		).toEqual([]);
	});

	it("takes `this` as `&mut self` where a file required on first use wants it so", () => {
		const { mutatingMethods } = require("../../../tooling/ironclad/mutability");
		const code = `class Tree {
	adopt() { getEdits$_$adopt(this); }
	read() { return getEdits$_$read(this); }
}`;
		const edits = `/** @param {MutablyBorrowed<Tree>} tree the tree */
const adopt = (tree) => { tree.count = 1; };
/** @param {Tree} tree the tree */
const read = (tree) => tree.count;`;
		expect([...mutatingMethods([{ code }, { code: edits }])]).toEqual([
			"Tree.adopt"
		]);
	});

	it("leaves out a file only a function requires whose top-level code refuses, and copies a map's string entry", async () => {
		expect(await differences("lazy-left-out", [["entry", ["a"]]])).toEqual([]);
	});

	it("keeps a new string written into a boxed binding until the binding's scope ends", async () => {
		expect(
			await differences("boxed-fresh-strings", [
				["readMany", ["0x1_0n"]],
				["readMany", ["1n"]],
				["startsBoxed", ["a_bc"]]
			])
		).toEqual([]);
	});

	it("matches Node.js on slices from the heap's region, over several chunks, with nothing left live", async () => {
		expect(
			await differences("region-slices", [
				["sliceNames", [4000, false, 5]],
				["sliceNames", [3000, true, 3]],
				["sliceNames", [1, false, 1]],
				["grownSlice", ["parsed_identifier", 3]],
				["grownSlice", ["parsed_name\u0101_identifier", 40]]
			])
		).toEqual([]);
	});

	it("matches Node.js on acorn's token types: options left out, a namespace of shared instances and `this` hooks", async () => {
		expect(
			await differences("token-types", [
				["read", ["{+i}f{"]],
				["read", [""]],
				["read", ["}}"]]
			])
		).toEqual([]);
	});

	it("finds the classes only a module's loading makes, which no holder counts", () => {
		const fs = require("fs");
		const { loadTimeClasses } = require("../../../tooling/ironclad/statics");
		const directory = path.join(__dirname, "../../fixtures/ironclad-programs");
		// A file that does not parse makes nothing.
		expect([
			...loadTimeClasses(
				["load-time-classes.js", "load-time-classes-unparsed.txt"].map(
					(file) => ({
						code: fs.readFileSync(path.join(directory, file), "utf8")
					})
				)
			)
		]).toEqual(["Loaded", "Helped"]);
	});

	it("refuses a constant no integer is where an integer binding takes it", async () => {
		const fs = require("fs");
		const { compile } = require("../../../tooling/ironclad/compile");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/refused-infinity.js"
		);
		await expect(
			compile(
				fs.readFileSync(filename, "utf8"),
				"refused-infinity.js",
				filename
			)
		).rejects.toThrow(
			"refused-infinity.js:15:15: `Infinity` is no `i32`: type the binding `number`"
		);
	});

	it("refuses a counted class with a `[Symbol.dispose]()` method", async () => {
		const { compile } = require("../../../tooling/ironclad/compile");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/refused-shared.js"
		);
		/**
		 * @param {string} body the classes
		 * @returns {Promise<unknown>} the compile
		 */
		const compiled = (body) =>
			compile(
				[
					'"use strict";',
					body,
					"/** @returns {number} one */",
					"function one() {",
					"	return 1;",
					"}",
					"module.exports = { one };"
				].join("\n"),
				"refused-shared.js",
				filename
			);
		await expect(
			compiled(
				[
					"/** @type {Rc<Held> | null} */",
					"let held = null;",
					"class Held {",
					"	/**",
					"	 * @returns {void}",
					"	 */",
					"	[Symbol.dispose]() {}",
					"}"
				].join("\n")
			)
		).rejects.toThrow(
			"the class `Held` is counted, by an `Rc<T>` or `Weak<T>` of it, and has a `[Symbol.dispose]()` method: its last holder frees it"
		);
	});

	it("matches Node.js on tables built from other tables, folded when the program compiles", async () => {
		expect(
			await differences("folded", [
				...callsOf("folded", [["tr"], ["caption"], ["x"]])
			])
		).toEqual([]);
	});

	it("refuses tables folding cannot give, each with why", async () => {
		const { compile } = require("../../../tooling/ironclad/compile");
		const fs = require("fs");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/refused-folded.js"
		);
		await expect(
			compile(fs.readFileSync(filename, "utf8"), "refused-folded.js", filename)
		).rejects.toThrow(
			[
				"refused-folded.js:9:15: `MIXED` is a table folded when the program compiles: its keys, or its values, are not all strings, all numbers or all booleans, or it is empty",
				"refused-folded.js:11:16: `NESTED` is a table folded when the program compiles: it holds what is no string, number or boolean",
				"refused-folded.js:13:16: `THROWN` is a table folded when the program compiles: no a",
				"refused-folded.js:19:15: `EMPTY` is a table folded when the program compiles: its keys, or its values, are not all strings, all numbers or all booleans, or it is empty",
				"refused-folded.js:21:14: `KEYS` is a table folded when the program compiles: its keys, or its values, are not all strings, all numbers or all booleans, or it is empty",
				"refused-folded.js:27:9: an expression needs a number type"
			].join("\n")
		);
	});

	it("matches Node.js on declarations taking a record, a tuple or an array apart", async () => {
		expect(
			await differences("patterns", [
				...callsOf("patterns", [
					[3, 5],
					[0, 0],
					[-2, 7]
				])
			])
		).toEqual([]);
	});

	it("refuses a union whose members disagree on a field, and a write while a reborrow is used", async () => {
		const { compile } = require("../../../tooling/ironclad/compile");
		const fs = require("fs");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/refused-layouts.js"
		);
		await expect(
			compile(fs.readFileSync(filename, "utf8"), "refused-layouts.js", filename)
		).rejects.toThrow(
			[
				"refused-layouts.js:33:2: error[E0594]: cannot assign to `holder.inner`, which is behind a `&` reference",
				"refused-layouts.js:65:2: error[E0506]: cannot assign to `box.value` because it is borrowed",
				"refused-layouts.js:77:9: `kindOf` is left out: it needs a type for each parameter and for what it returns",
				"refused-layouts.js:86:9: `pendingOf` is left out: it needs a type for each parameter and for what it returns",
				"refused-layouts.js:103:9: `unknowable` is left out: it needs a type for each parameter and for what it returns",
				"refused-layouts.js:115:20: a spread copies numbers, strings, records and arrays of numbers: its field of `Array<string>` would need a clone",
				"refused-layouts.js:125:34: `{ kind: string }` has no field `extra` (mismatched-types)",
				"refused-layouts.js:133:21: a pattern takes apart a record, a tuple or an array",
				"refused-layouts.js:143:10: Property is not supported yet",
				"refused-layouts.js:153:9: ArrayPattern is not supported yet",
				"refused-layouts.js:163:10: a variable needs a number type and an initial value",
				"refused-layouts.js:190:9: error[E0507]: cannot move out of a static's field, which its function lends back",
				"refused-layouts.js:199:10: RestElement is not supported yet",
				"refused-layouts.js:207:18: a pattern takes apart a record, a tuple or an array",
				"refused-layouts.js:219:27: error[E0502]: cannot borrow `holder.inner` as mutable because it is also borrowed as immutable",
				"refused-layouts.js:229:2: AssignmentExpression is not supported yet",
				"refused-layouts.js:244:9: `unknownCallback` is left out: it needs a type for each parameter and for what it returns"
			].join("\n")
		);
	});

	it("matches Node.js on the arrays' and strings' library the HTML parser reaches for", async () => {
		expect(
			await differences("library", [
				...callsOf("arrays", [
					[3, 4],
					[0, 1],
					[5, 13],
					[2, 7]
				]),
				...callsOf("strings", [
					["a\u{1f600}b", 1],
					["a\u{1f600}b", 2],
					["ab", 5],
					["", 0]
				]),
				...callsOf("grow", [[0], [1], [3]]),
				...callsOf("filled", [[2], [0]]),
				...callsOf("inserted", [[0], [1], [4]]),
				...callsOf("chosen", [[1], [2], [-1]]),
				...callsOf("widened", [[1], [0]]),
				...callsOf("accented", [["caf\u00e9"], ["cafe"], ["\u0100"]]),
				...callsOf("ordered", [
					["a", "b"],
					["b", "a"],
					["ab", "a"],
					["a", "ab"],
					["", ""],
					["\u{1f600}", "\uffff"]
				])
			])
		).toEqual([]);
		// A copy past a typed array's end throws a `RangeError`; compiled, it stops.
		expect(await differences("library", [["filled", [-1]]])).toEqual([
			"filled(-1): JavaScript threw 'offset is out of bounds', compiled threw 'unreachable'"
		]);
	});

	it("matches Node.js on the type forms the HTML parser writes, sized arrays and Error.stackTraceLimit", async () => {
		expect(
			await differences("type-forms", callsOf("tables", [[0], [1], [3]]))
		).toEqual([]);
	});

	it("matches Node.js on the HTML parser's state: raw pointers, a swap of fields, borrows chosen by `?:`", async () => {
		expect(
			await differences("parser-state", callsOf("states", [[0], [2], [3]]))
		).toEqual([
			// What module state holds after the first call, as Node.js holds it too:
			// two kept states, each with its array and run, and the current label and items.
			"ironclad.liveBlocks(): JavaScript 4, compiled 12"
		]);
	});

	it("refuses the parser-state shapes it cannot compile, each with why", async () => {
		const { compile } = require("../../../tooling/ironclad/compile");
		const fs = require("fs");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/refused-state.js"
		);
		await expect(
			compile(fs.readFileSync(filename, "utf8"), "refused-state.js", filename)
		).rejects.toThrow(
			[
				"refused-state.js:81:20: an expression needs a number type",
				"refused-state.js:89:20: `NONE`: an expression needs a number type",
				"refused-state.js:97:20: an expression needs a number type",
				"refused-state.js:105:2: `mem::swap` of fields needs two instances of one class, the module's one typed `Mutable<T>`",
				"refused-state.js:113:2: `mem::swap` of fields needs two instances of one class, the module's one typed `Mutable<T>`",
				"refused-state.js:121:20: an expression needs a number type",
				"refused-state.js:134:33: an owning binding needs a `new` value, a call that returns one, or a binding to move",
				"refused-state.js:145:27: an owning binding needs a `new` value, a call that returns one, or a binding to move",
				"refused-state.js:153:24: a `T | null | undefined` holds `null` and `undefined` alike: test it as a condition instead (mismatched-types)",
				"refused-state.js:159:20: a parameter needs a name and a number type"
			].join("\n")
		);
	});

	it("matches Node.js on records: object literals written in place or named by a `@typedef`", async () => {
		expect(
			await differences("records", [
				...callsOf("records", [[3], [-4], [0]]),
				...callsOf("frozen", [[2], [-3]])
			])
		).toEqual([]);
		const { compile } = require("../../../tooling/ironclad/compile");
		await expect(
			compile(
				[
					'"use strict";',
					"// Two records.",
					"/** @returns {{ x: number, y: number }} a point with a field it has not */",
					"function extra() {",
					"\treturn { x: 1, y: 2, z: 3 };",
					"}",
					"/** @returns {{ x: number, y: number }} a point with a field missing */",
					"function missing() {",
					"\treturn { x: 1 };",
					"}",
					"module.exports = { extra, missing };"
				].join("\n"),
				"mistyped-records.js"
			)
		).rejects.toThrow(
			[
				"mistyped-records.js:5:26: `{ x: f64; y: f64 }` has no field `z` (mismatched-types)",
				"mistyped-records.js:9:9: the field `y` of `{ x: f64; y: f64 }` is missing (mismatched-types)"
			].join("\n")
		);
	});

	it("matches Node.js on spread arrays and sets", async () => {
		expect(
			await differences("spreads", callsOf("spread", [[5], [-1]]))
		).toEqual([]);
	});

	it("matches Node.js on dictionaries: `Record<string, V>` made, written and read by key", async () => {
		expect(
			await differences(
				"dictionaries",
				callsOf("lookup", [
					["clippath"],
					["glyph"],
					["no"],
					["$"],
					["<"],
					["opacity"],
					["vector-effect"],
					["constructor"]
				]).concat(
					callsOf("pieces", [
						["a b  c", " "],
						["", ","],
						["abc", "bc"],
						["x", "x"],
						["x", ""]
					])
				)
			)
		).toEqual([
			// An object literal has a prototype; a dictionary has none.
			"lookup('constructor'): JavaScript 1003, compiled 3"
		]);
		const { checkNumbers } = require("../../../tooling/ironclad/typecheck");
		expect(
			checkNumbers(
				[
					"/** @type {Record<string, string>} */",
					'const NUMBERED = { 1: "a" };',
					"/** @type {Record<string, string>} */",
					"const MERGED = Object.assign(Object.create(null), NUMBERED);",
					"/** @type {Record<string, string>} */",
					"const SPREAD = { ...MERGED };"
				].join("\n"),
				path.join(__dirname, "../../fixtures/ironclad-programs/numbered.js")
			).map(({ line, column, message }) => `${line}:${column} ${message}`)
		).toEqual([
			"2:18 a dictionary's entries are an object literal of named or quoted keys",
			"4:51 a dictionary's entries are an object literal of named or quoted keys"
		]);
	});

	it("matches Node.js on tuples, and refuses one of the wrong length", async () => {
		expect(await differences("tuples", callsOf("tuples", [[3], [-2]]))).toEqual(
			[]
		);
		const { compile } = require("../../../tooling/ironclad/compile");
		await expect(
			compile(
				[
					'"use strict";',
					"/** @returns {[number, string]} a pair of three items */",
					"function pair() {",
					'\treturn [1, "a", 2];',
					"}",
					"module.exports = { pair };"
				].join("\n"),
				"long-tuple.js"
			)
		).rejects.toThrow(
			"long-tuple.js:4:9: expected `{ 0: f64; 1: string }`, found 3 items (mismatched-types)"
		);
		await expect(
			compile(
				[
					'"use strict";',
					"/** @returns {number} three names for two items */",
					"function three() {",
					"\t/** @type {[number, string][]} */",
					'\tconst pairs = [[1, "a"]];',
					"\tlet total = 0;",
					"\tfor (const [a, b, c] of pairs) total += a;",
					"\treturn total;",
					"}",
					"/** @returns {number} an item past the tuple */",
					"function past() {",
					"\t/** @type {[number, string]} */",
					'\tconst pair = [1, "a"];',
					"\treturn pair[5];",
					"}",
					"/**",
					" * @param {[number, Unknown]} odd a tuple of a type there is none of",
					" * @returns {number} nothing reaches it",
					" */",
					"function unknown(odd) {",
					"\treturn 1;",
					"}",
					"module.exports = { past, three };"
				].join("\n"),
				"refused-tuples.js"
			)
		).rejects.toThrow(
			[
				"refused-tuples.js:7:13: ArrayPattern is not supported yet",
				"refused-tuples.js:14:9: MemberExpression is not supported yet"
			].join("\n")
		);
	});

	it("matches Node.js on a namespace of functions and a map of records", async () => {
		expect(
			await differences("namespaces", callsOf("run", [[3], [-1], [0]]))
		).toEqual([]);
	});

	it("matches Node.js on functions typed by one `@type` function type", async () => {
		expect(
			await differences(
				"typed-arrows",
				callsOf("combined", [
					[3, "abc"],
					[-4, ""]
				])
			)
		).toEqual([]);
	});

	it("refuses closures it does not compile yet, each with why", async () => {
		const { compile } = require("../../../tooling/ironclad/compile");
		const fs = require("fs");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/refused-closures.js"
		);
		await expect(
			compile(
				fs.readFileSync(filename, "utf8"),
				"refused-closures.js",
				filename
			)
		).rejects.toThrow(
			[
				"refused-closures.js:34:17: error[E0382]: use of moved value: `chunk`",
				"refused-closures.js:51:17: error[E0382]: use of moved value: `chunk`",
				"refused-closures.js:62:16: a function value is only called, or passed to a call, yet",
				"refused-closures.js:76:9: `sum` takes 2 arguments"
			].join("\n")
		);
	});

	it("starts each array as zeros, in memory used before and past it", async () => {
		expect(
			await differences("reused-arrays", [
				...callsOf("reused", [
					[1, 1],
					[100, 60],
					[5000, 3000],
					[20000, 9000],
					[90000, -9000]
				])
			])
		).toEqual([]);
	});

	it("reads strings out after the memory grows, past the view it kept", async () => {
		const long = "w".repeat(200000);
		expect(
			await differences("strings", [
				...callsOf("readWord", [
					["let a", 0],
					[long, 0],
					["caf\u00e9 b", 0]
				])
			])
		).toEqual([]);
	});

	it("matches Node.js on one-unit indexOf: 16 bytes or 8 units a step, then the rest", async () => {
		const narrow = `${"a".repeat(40)}<${"b".repeat(5)}<`;
		const wide = `\u2192${"a".repeat(20)}<\u2192`;
		expect(
			await differences("strings", [
				...callsOf("find", [
					[narrow, "<", 0],
					[narrow, "<", 41],
					[narrow, "<", 47],
					[narrow, "\u2192", 0],
					[narrow, "<", -3],
					[wide, "<", 0],
					[wide, "\u2192", 1],
					[wide, "z", 0]
				])
			])
		).toEqual([]);
	});

	it("matches Node.js on arrays: numbers, strings, instances, nested arrays and array fields", async () => {
		expect(
			await differences("lists", [
				...callsOf("sorted", [
					[0, 5],
					[20, 9],
					[200, 13]
				]),
				...callsOf("names", [[0], [5], [12]]),
				...callsOf("chunk", [[0], [10]]),
				...callsOf("triangle", [[1], [20]]),
				...callsOf("mean", [[0], [50]])
			])
		).toEqual([]);
	});

	it("matches Node.js on maps and sets: string, number and 64-bit keys, owned values, replacing, deleting, clearing and module-level tables", async () => {
		expect(
			await differences("tables", [
				...callsOf("distinct", [
					["a b a c b a"],
					["a"],
					["a a a a a a a a a a a a"]
				]),
				...callsOf("churn", [[0], [10], [100]]),
				...callsOf("temporary", [[]]),
				...callsOf("grouped", [["ab ac b ab"], ["x"]]),
				...callsOf("groupedInField", [["ab ac b ab"], ["x"]]),
				...callsOf("pagedIds", [["0 5"], ["9 1 0"], [""]]),
				...callsOf("zeros", [[0], [-0], [0 / 0], [1.5]]),
				...callsOf("wide", [[0], [3], [40]]),
				...callsOf("chunk", [[0], [7], [30]]),
				...callsOf("kind", [["if"], ["enum"], ["x"], [""]]),
				...callsOf("nested", [[2], [3], [10]]),
				...callsOf("lent", [
					[4, 1],
					[4, 7],
					[0, 0]
				]),
				...callsOf("modifier", [
					["public"],
					["static"],
					["get"],
					["name"],
					[""]
				]),
				...callsOf("narrow", [[0], [-0], [2.5]]),
				...callsOf("cleared", [["a"], ["xyz"]]),
				["modifierCount", []]
			])
		).toEqual([]);
	});

	it("matches Node.js on for…of over arrays, strings, maps and sets, with continue, break and return", async () => {
		expect(
			await differences("iteration", [
				...callsOf("sum", [[0], [10], [100]]),
				...callsOf("points", [
					[""],
					["abc"],
					["a\u00e9\u{1f600}b"],
					["\ud800x\udc00"]
				]),
				...callsOf("firstWord", [[""], ["   "], ["  \u{1f600} x"], ["hi"]]),
				...callsOf("tables", [[0], [3], [9]]),
				...callsOf("keywordsBefore", [["if"], ["return"], ["while"]]),
				...callsOf("lists", [[0], [1], [6]]),
				...callsOf("chunk", [[0], [10]]),
				...callsOf("nested", [[0], [5]])
			])
		).toEqual([]);
	});

	it("matches Node.js on the HTML tokenizer's helpers: a table filled at start, enums, constants and arrow functions", async () => {
		/** @type {number[]} */
		const units = [];
		for (let unit = 0; unit < 0xa0; unit++) units.push(unit);
		units.push(0xfdd0, 0xfdef, 0xfdf0, 0xfffe, 0xffff, 0x1fffe, 0x10ffff);
		const names = [
			"textarea",
			"title",
			"style",
			"xmp",
			"iframe",
			"noembed",
			"noframes",
			"script",
			"plaintext",
			"noscript",
			"div",
			""
		];
		const tags =
			"<SCRIPT><xmp><Title><StYlE><iframe><noEmbed><textarea><Textarea><noframes><noscript><plaintext><div>";
		/** @type {[number, number][]} */
		const ranges = [];
		for (
			let start = tags.indexOf("<");
			start !== -1;
			start = tags.indexOf("<", start + 1)
		) {
			ranges.push([start + 1, tags.indexOf(">", start)]);
		}
		const xml = ' a:b="c" <!DOCTYPE x [ <!-- ] --> <?p ] ?> "]" \'q\' ] ?>';
		expect(
			await differences("html-helpers", [
				...[
					"isAsciiAlpha",
					"isAsciiAlphanumeric",
					"isAsciiHexDigit",
					"isAsciiWhitespace",
					"classesOf",
					"isNoncharacter",
					"isControlReference",
					"isXmlNameStart"
				].flatMap((name) =>
					callsOf(
						name,
						units.map((unit) => [unit])
					)
				),
				...callsOf(
					"getContentModeForTag",
					names.flatMap((name) => [
						[name, true],
						[name, false]
					])
				),
				...callsOf(
					"getContentModeForRange",
					ranges.flatMap(([start, end]) => [
						[tags, start, end, true],
						[tags, start, end, false]
					])
				),
				...callsOf("nextQuote", [[0], [1], [2]]),
				...callsOf("nearest", [
					[5, 3, 9],
					[1, 2, 3],
					[7, 7, -1]
				]),
				...callsOf(
					"xmlNameEnd",
					[0, 1, 2, 5, 9, 11, xml.length, xml.length + 5].map((pos) => [
						xml,
						pos
					])
				),
				...callsOf(
					"skipXmlWhitespace",
					[0, 4, 8, 9, xml.length].map((pos) => [xml, pos])
				),
				...callsOf(
					"xmlInternalSubsetEnd",
					[21, 25, 34, 45].map((pos) => [xml, pos])
				),
				...callsOf(
					"xmlQuotedEnd",
					[3, 4, 44, 48, 0].map((pos) => [xml, pos])
				)
			])
		).toEqual([]);
	});

	it("matches Node.js on folded constants, 64-bit ones, an enum in `case` tests and signed narrow typed arrays", async () => {
		expect(
			await differences("constants", [
				["large", [1]],
				["folded", []],
				["unsigned", []],
				["squared", []],
				["doubleRate", []],
				...callsOf("extremes", [
					[1, 4000000000, 0.25, -5],
					[4000000000, 1, -2.5, 7],
					[0, 0, 0, 1]
				]),
				["wide", []],
				...callsOf("mode", [[0], [6], [7], [1]]),
				...callsOf("narrow", [[0], [127], [128], [-129], [40000], [-40000]])
			])
		).toEqual([]);
	});

	it("matches Node.js on string fields and a `T | undefined` table made on first use, releasing both", async () => {
		expect(
			await differences("fields", [
				...callsOf("readWords", [
					[""],
					["a"],
					["ab cd ab ef ab"],
					["x y z x y z"]
				]),
				...callsOf("resetTwice", [[""], ["hello"]]),
				["holder", []],
				...callsOf("weight", [["error"], ["warning"]])
			])
		).toEqual([]);
	});

	it("matches Node.js on classes that extend others: overridden methods, super calls and subclasses owned as their base", async () => {
		const inputs = [
			[""],
			["text"],
			["a<b>cd<e>"],
			["<x><y>z<"],
			["no tags at all"]
		];
		expect(
			await differences("inheritance", [
				...callsOf("counted", inputs),
				...callsOf("plain", inputs),
				...callsOf("upper", inputs),
				...callsOf("viaBase", inputs),
				...callsOf("ownedAsBase", inputs),
				...callsOf("built", [[0], [7]]),
				["tagged", []]
			])
		).toEqual([]);
	});

	it("matches Node.js on `try`/`finally`, `includes` and `toLowerCase`, past ASCII by the host's Unicode tables", async () => {
		expect(
			await differences("finally", [
				...callsOf("run", [[""], ["input"]]),
				...callsOf("fallthrough", [[0], [5]]),
				...callsOf("nested", [[1], [3]]),
				...callsOf("lowered", [
					["ABC", "bc"],
					["ABC", "ab"],
					["MiXeD", "xe"],
					["", "a"]
				])
			])
		).toEqual([]);
		expect(
			await differences("finally", [
				["lowered", ["\u00c9", "\u00e9"]],
				["lowered", ["\u0130", "i"]]
			])
		).toEqual([]);
	});

	it("matches Node.js on callbacks a host passes in: present, missing, fewer arguments, defaults and kept in a field", async () => {
		const fs = require("fs");
		const {
			compile,
			instantiate
		} = require("../../../tooling/ironclad/compile");
		const file = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/callbacks.js"
		);
		const compiled = instantiate(
			await compile(fs.readFileSync(file, "utf8"), "callbacks.js", file)
		);
		const javascript = require(file);
		/**
		 * @param {unknown[][]} log where each call goes
		 * @returns {Record<string, unknown>} callbacks recording what they get
		 */
		const recording = (log) => ({
			tag: (
				/** @type {string} */ input,
				/** @type {number} */ start,
				/** @type {number} */ end
			) => {
				log.push(["tag", input.length, start, end]);
				return end;
			},
			text: (
				/** @type {string} */ input,
				/** @type {number} */ start,
				/** @type {number} */ end
			) => {
				log.push(["text", input, start, end]);
			},
			problem: (/** @type {unknown[]} */ ...args) => {
				log.push(["problem", args.length, ...args.slice(1)]);
			},
			isForeign: () => log.length > 3,
			vetoes: (/** @type {string} */ name) => {
				log.push(["vetoes", name]);
				return name === "d";
			},
			context: "frame",
			strict: true
		});
		/** @type {[string, ...unknown[]][]} */
		const cases = [["a<b>!c<d>e"], ["<x>!!<d>", 1], [""], ["plain text"]];
		for (const [input, pos] of cases) {
			/** @type {unknown[][]} */
			const expected = [];
			/** @type {unknown[][]} */
			const actual = [];
			expect([compiled.scan(input, pos, recording(actual)), actual]).toEqual([
				javascript.scan(input, pos, recording(expected)),
				expected
			]);
			expect(compiled.scan(input, pos)).toBe(javascript.scan(input, pos));
			expect(compiled.scan(input, pos, { context: undefined })).toBe(
				javascript.scan(input, pos, { context: undefined })
			);
		}
		for (const input of ["", "abc"]) {
			expect(compiled.short(input)).toBe(javascript.short(input));
		}
		for (const callbacks of [
			{},
			{ label: (/** @type {string} */ name) => `<${name}>` }
		]) {
			expect(compiled.label("div", callbacks)).toBe(
				javascript.label("div", callbacks)
			);
		}
		for (const callbacks of [{ limit: 0 }, { limit: 7 }]) {
			/** @type {unknown[][]} */
			const expected = [];
			/** @type {unknown[][]} */
			const actual = [];
			expect([
				compiled.textOnly("all of it", { ...recording(actual), ...callbacks }),
				actual
			]).toEqual([
				javascript.textOnly("all of it", {
					...recording(expected),
					...callbacks
				}),
				expected
			]);
		}
		for (const input of ["a!b!", "none"]) {
			/** @type {unknown[][]} */
			const expected = [];
			/** @type {unknown[][]} */
			const actual = [];
			expect([compiled.kept(input, recording(actual)), actual]).toEqual([
				javascript.kept(input, recording(expected)),
				expected
			]);
			expect(compiled.kept(input, {})).toBe(javascript.kept(input, {}));
		}
		expect(compiled["ironclad.liveBlocks"]()).toBe(0);
		// One kept as if there, left out, stops the program where JavaScript throws.
		expect(() => compiled.kept("always", {})).toThrow("unreachable");
		expect(() => javascript.kept("always", {})).toThrow(TypeError);
	});

	it("differs from Node.js where an i32 overflows, as SUBSET.md says", async () => {
		expect(
			await differences("loops", [
				["fib", [47]],
				["isPrime", [2147483647]]
			])
		).toEqual([
			"fib(47): JavaScript 2971215073, compiled -1323752223",
			"isPrime(2147483647): JavaScript true, compiled false"
		]);
	});
});

describe("ironclad/number types", () => {
	const fs = require("fs");
	const path = require("path");
	const ts = require("typescript6");
	const { declarationTypes } = require("../../../tooling/ironclad/typecheck");
	const types = require("../../../tooling/ironclad/types");

	const FIXTURE = path.join(
		__dirname,
		"../../fixtures/ironclad-numbers/index.js"
	);

	it("checks clean in tsc", () => {
		const program = ts.createProgram([FIXTURE], {
			allowJs: true,
			checkJs: true,
			noEmit: true,
			strict: true,
			target: ts.ScriptTarget.ES2020,
			types: []
		});
		const diagnostics = ts
			.getPreEmitDiagnostics(program)
			.map((diagnostic) =>
				ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n")
			);
		expect(diagnostics).toEqual([]);
	});

	it("reads each declaration's number type", () => {
		const read = declarationTypes(fs.readFileSync(FIXTURE, "utf8"), FIXTURE);
		expect(
			read.map(
				({ kind, name, line, column, written, type }) =>
					`${line}:${column} ${kind} ${name}: ${written} → ${type}`
			)
		).toEqual([
			"12:10 return add: f32 → f32",
			"12:14 parameter index: Index → i32",
			"12:21 parameter byte: u8 → u8",
			"12:27 parameter scale: number → f64",
			"20:7 return next: i64 → i64",
			"20:15 parameter big: i64 → i64",
			"23:7 variable zero: i32 → i32",
			"26:7 variable label: string → null",
			"28:7 variable untyped: null → null"
		]);
	});

	it("reads no number type where a name leads nowhere", () => {
		const file = path.join(path.dirname(FIXTURE), "names.js");
		fs.writeFileSync(
			file,
			[
				'/** @import { Missing } from "./missing" */',
				'/** @import { Package } from "package" */',
				"/** @typedef {Loop} Loop */",
				"/** @typedef {number} i32 */",
				"/** @typedef {number} Offset */",
				"/** @typedef {number} i64 */"
			].join("\n")
		);
		try {
			expect(types.numberType("Missing", file)).toBeNull();
			expect(types.numberType("Package", file)).toBeNull();
			expect(types.numberType("Unknown", file)).toBeNull();
			expect(types.numberType("Loop", file)).toBeNull();
			expect(types.numberType("i32 | u8", file)).toBeNull();
			// A local alias holding what `ironclad.d.ts` gives the name is that number type.
			expect(types.numberType("i32", file)).toBe("i32");
			// Any other alias of `number` is an `f64`, even one named like another number type.
			expect(types.numberType("Offset", file)).toBe("f64");
			expect(types.numberType("i64", file)).toBe("f64");
			expect(types.numberType("i32", `${file}.unreadable`)).toBeNull();
		} finally {
			fs.unlinkSync(file);
		}
	});

	it("reads parameters written as patterns and functions with no JSDoc", () => {
		const file = FIXTURE;
		const read = declarationTypes(
			[
				'/** @import { u8 } from "../../../tooling/ironclad/ironclad" */',
				"/**",
				" * @param {u8} [first] the first",
				" * @param {...u8} rest the rest",
				" */",
				"const f = function (first = 1, { a }, ...rest) {};",
				"// not JSDoc",
				"function g(x) {}",
				"function h() {",
				"\tif (g) return;",
				"\tconst k = () => 1;",
				"\tfunction m() {",
				"\t\treturn 2;",
				"\t}",
				"}",
				"function n() {",
				"\tif (g) {",
				"\t\treturn 1;",
				"\t}",
				"}",
				"/** @returns {u8} one */",
				"// a note between",
				"const p = () => 1;",
				"let [y] = [1];"
			].join("\n"),
			file
		);
		expect(
			read.map(({ kind, name, written, type }) =>
				[kind, name, written, type].join(" ")
			)
		).toEqual([
			"return f void ",
			"parameter first u8 u8",
			"parameter rest ...u8 ",
			"return g void ",
			"parameter x  ",
			"return h void ",
			"return k  ",
			"return m  ",
			"return n  ",
			"return p u8 u8"
		]);
		expect(declarationTypes("var z;", file)).toEqual([
			{
				kind: "variable",
				name: "z",
				line: 1,
				column: 5,
				written: null,
				type: null
			}
		]);
	});
});

describe("ironclad/compare", () => {
	const path = require("path");
	const {
		compare,
		formatMismatch
	} = require("../../../tooling/ironclad/compare");

	const GCD = path.join(__dirname, "../../fixtures/ironclad-programs/gcd.js");

	/** @type {import("../../../tooling/ironclad/compare").Call[]} */
	const CALLS = [
		["gcd", [12, 18]],
		["gcd", [7, 5]],
		["gcd", [0, 9]]
	];

	/**
	 * Stands in for the compiler until it compiles loops.
	 * @param {string} body the `gcd` function's body, in WebAssembly text
	 * @returns {import("../../../tooling/ironclad/compare").Compile} a compiler that ignores its input
	 */
	const compileTo = (body) => async () => {
		const { default: binaryen } = await import("binaryen");
		const module = binaryen.parseText(
			`(module (func (export "gcd") (param $a i32) (param $b i32) (result i32) (local $t i32) ${body}))`
		);
		try {
			return {
				binary: /** @type {Uint8Array<ArrayBuffer>} */ (module.emitBinary()),
				exports: {
					gcd: {
						parameters: ["i32", "i32"],
						returns: "i32",
						modes: ["move", "move"],
						mutatesThis: false,
						drops: false,
						required: 2
					}
				},
				functions: ["gcd"],
				defaults: { gcd: [null, null] },
				imports: {},
				hostTypes: [],
				classes: {},
				unexported: [],
				guarded: { holders: [], writers: [] },
				trapped: []
			};
		} finally {
			module.dispose();
		}
	};

	it("finds no difference when the compiled program agrees", async () => {
		const compile = compileTo(`
			(block $done (loop $next
				(br_if $done (i32.eqz (local.get $b)))
				(local.set $t (local.get $b))
				(local.set $b (i32.rem_s (local.get $a) (local.get $b)))
				(local.set $a (local.get $t))
				(br $next)))
			(local.get $a)`);
		expect(await compare(GCD, CALLS, { compile })).toEqual([]);
	});

	it("prints both sides of each call that differs", async () => {
		const compile = compileTo("(i32.const 0)");
		const mismatches = await compare(
			GCD,
			[...CALLS, ["missing", []], ["gcd", [1, 0]]],
			{ compile }
		);
		expect(mismatches.map(formatMismatch)).toEqual([
			"gcd(12, 18): JavaScript 6, compiled 0",
			"gcd(7, 5): JavaScript 1, compiled 0",
			"gcd(0, 9): JavaScript 9, compiled 0",
			"gcd(1, 0): JavaScript 1, compiled 0"
		]);
	});

	it("compares thrown errors", async () => {
		const compile = compileTo("(unreachable)");
		const [mismatch] = await compare(GCD, [["gcd", [4, 2]]], { compile });
		expect(formatMismatch(mismatch)).toBe(
			"gcd(4, 2): JavaScript 2, compiled threw 'unreachable'"
		);
	});

	it("reports blocks a compiled program leaves live, unless a call trapped", async () => {
		/**
		 * @param {string} body the `gcd` function's body
		 * @returns {import("../../../tooling/ironclad/compare").Compile} a compiler whose module reports two live blocks once `gcd` runs
		 */
		const leaking = (body) => async () => {
			const { default: binaryen } = await import("binaryen");
			const module = binaryen.parseText(
				`(module (global $live (mut i32) (i32.const 0)) (func (export "gcd") (param i32 i32) (result i32) (global.set $live (i32.const 2)) ${body}) (func (export "ironclad.liveBlocks") (result i32) (global.get $live)))`
			);
			try {
				return {
					binary: /** @type {Uint8Array<ArrayBuffer>} */ (module.emitBinary()),
					exports: {
						gcd: {
							parameters: ["i32", "i32"],
							returns: "i32",
							modes: ["move", "move"],
							mutatesThis: false,
							drops: false,
							required: 2
						}
					},
					functions: ["gcd", "ironclad.liveBlocks"],
					defaults: { gcd: [null, null] },
					imports: {},
					hostTypes: [],
					classes: {},
					unexported: [],
					guarded: { holders: [], writers: [] },
					trapped: []
				};
			} finally {
				module.dispose();
			}
		};
		expect(
			(
				await compare(GCD, [["gcd", [4, 2]]], {
					compile: leaking("(i32.const 2)")
				})
			).map(formatMismatch)
		).toEqual(["ironclad.liveBlocks(): JavaScript 0, compiled 2"]);
		expect(
			await compare(GCD, [["gcd", [4, 2]]], {
				compile: leaking("(unreachable)")
			})
		).toHaveLength(1);
	});

	it("uses ironclad's compiler by default", async () => {
		expect(await compare(GCD, CALLS)).toEqual([]);
	});
});

describe("ironclad/cache", () => {
	const fs = require("fs");
	const os = require("os");
	const path = require("path");

	const FIXTURES = path.join(__dirname, "../../fixtures/ironclad-cache");
	const FILES = ["box.js", "reader.js", "other.js"];

	/** @type {string} */
	let directory;
	/** @type {string} */
	let root;
	/** @type {string} */
	let outside;

	/**
	 * @param {string} name a file
	 * @param {string} from what is written in it
	 * @param {string} to what to write instead
	 */
	const edit = (name, from, to) => {
		const filename = path.join(root, name);
		const source = fs.readFileSync(filename, "utf8");
		expect(source).toContain(from);
		fs.writeFileSync(filename, source.replace(from, to));
	};

	/**
	 * @returns {string[]} the files a run of its own finds anew
	 */
	const run = () => {
		/** @type {string[]} */
		const made = [];
		jest.isolateModules(() => {
			const externals = require("../../../tooling/ironclad/externals");
			/** @type {typeof import("../../../tooling/ironclad/cache")} */
			const FileCache = require("../../../tooling/ironclad/cache");
			externals.keepFiles();
			const cache = new FileCache(root, "test", path.join(directory, "cache"));
			for (const name of FILES) {
				const filename = path.join(root, name);
				const source = fs.readFileSync(filename, "utf8");
				expect(
					cache.get(filename, source, () => {
						made.push(name);
						externals.readSource(outside);
						return [name];
					})
				).toEqual([name]);
			}
		});
		return made;
	};

	beforeEach(() => {
		directory = fs.mkdtempSync(path.join(os.tmpdir(), "ironclad-cache-"));
		root = path.join(directory, "lib");
		outside = path.join(directory, "outside.js");
		fs.mkdirSync(root);
		for (const name of FILES) {
			fs.copyFileSync(path.join(FIXTURES, name), path.join(root, name));
		}
		fs.writeFileSync(outside, "third();");
		expect(run()).toEqual(FILES);
	});

	afterEach(() => {
		fs.rmSync(directory, { recursive: true, force: true });
	});

	it("finds each file once, for every run after it", () => {
		expect(run()).toEqual([]);
	});

	it("finds only the file whose method's body changed", () => {
		edit("box.js", "return this.count;", "return this.count + 1;");
		expect(run()).toEqual(["box.js"]);
		edit("box.js", "count + 1;", "count;");
		expect(run()).toEqual([]);
	});

	it("finds also those naming a method that starts to write `this`", () => {
		edit("box.js", "return this.count;", "return this.count++;");
		expect(run()).toEqual(["box.js", "reader.js"]);
	});

	it("finds every file when what one tells the others changes", () => {
		edit("box.js", "@returns {number}", "@returns {number | null}");
		expect(run()).toEqual(FILES);
		edit("box.js", "this.count = 0;", "this.count = 1;");
		expect(run()).toEqual(FILES);
	});

	it("finds again what read a file outside the directory that changed", () => {
		fs.writeFileSync(outside, "changed();");
		expect(run()).toEqual(FILES);
		expect(run()).toEqual([]);
	});

	it("finds again what was cut short", () => {
		const [kept] = fs.readdirSync(path.join(directory, "cache"));
		const entries = path.join(directory, "cache", kept);
		for (const name of fs.readdirSync(entries)) {
			fs.writeFileSync(path.join(entries, name), "");
		}
		expect(run()).toEqual(FILES);
		expect(run()).toEqual([]);
	});

	it("forgets what was used longest ago", () => {
		for (let i = 0; i < 9; i++) {
			edit("other.js", "return ", "return 1 + ");
			run();
		}
		const [kept] = fs.readdirSync(path.join(directory, "cache"));
		expect(
			fs.readdirSync(path.join(directory, "cache", kept)).length
		).toBeLessThan(24);
	});

	it("lints each file the same from the cache", async () => {
		const { lint } = require("../../../tooling/ironclad/lint");

		const filename = path.join(root, "other.js");
		const settings = { root, isCached: false };
		const first = await lint([filename], settings);
		expect(
			(first.get(filename) || []).map(({ line, rule }) => [line, rule])
		).toEqual([[11, "strict-equality"]]);
	});
});

describe("ironclad/subset", () => {
	const fs = require("fs");
	const path = require("path");
	const { RULES, checkSubset } = require("../../../tooling/ironclad/typecheck");

	const FIXTURE = path.join(
		__dirname,
		"../../fixtures/ironclad-subset/index.js"
	);

	/**
	 * @param {string} code a source
	 * @returns {string[]} each problem as `line:column rule`
	 */
	const check = (code) =>
		checkSubset(code, FIXTURE).map(
			({ line, column, rule }) => `${line}:${column} ${rule}`
		);

	it("reports each rule the fixture breaks, where it breaks it", () => {
		expect(check(fs.readFileSync(FIXTURE, "utf8"))).toEqual([
			"13:10 typed-return",
			"13:18 typed-parameter",
			"23:2 no-var",
			"24:6 strict-equality",
			"24:20 strict-equality",
			"25:2 no-for-in",
			"26:2 no-delete",
			"27:11 no-arguments",
			"28:2 no-eval",
			"29:2 no-eval",
			"30:2 no-proxy",
			"31:2 no-this",
			"35:2 no-accessor",
			"48:2 no-accessor"
		]);
	});

	it("reports `this` at the top level, and in a function the JSDoc before another declares `@this` for", () => {
		expect(check("this.count = 1;")).toEqual(["1:1 no-this"]);
		expect(
			check(
				"/**\n * @this {Counter}\n */\nfunction a() {}\nfunction b() {\n\treturn this;\n}\n"
			)
		).toEqual(["5:10 typed-return", "6:9 no-this"]);
	});

	it("finds the same in a file whatever was checked before it", () => {
		// The files of an import cycle, each of which may be read first.
		const directory = path.join(__dirname, "../../../lib/javascript");
		/**
		 * @param {string[]} names files, checked one after the other
		 * @returns {string[]} what is found in the last
		 */
		const last = (names) => {
			/** @type {string[]} */
			let found = [];
			jest.isolateModules(() => {
				const own = require("../../../tooling/ironclad/typecheck");

				for (const name of names) {
					const filename = path.join(directory, name);
					found = own
						.checkSubset(fs.readFileSync(filename, "utf8"), filename)
						.map(({ line, message }) => `${line} ${message}`);
				}
			});
			return found;
		};
		expect(last(["syntax-parser.js"])).toEqual(
			last(["syntax-core.js", "syntax-parser.js"])
		);
	});

	it("reads a long chain of calls link by link", () => {
		// From lib/dependencies/html/HtmlEntryDependency.js: each link more once took twice as long.
		const chain = ".next()".repeat(200);
		expect(
			check(
				`/**\n * @param {Link} link a link\n * @returns {void}\n */\nfunction f(link) {\n\tlink${chain};\n}\n`
			)
		).toEqual([]);
	});

	it("reports a condition that gives no value", () => {
		expect(
			check(
				"/** @returns {void} */\nfunction none() {}\n/** @returns {void} */\nfunction f() {\n\tif (none() || !none()) f();\n}\n"
			)
		).toEqual(["5:6 condition-not-bool"]);
	});

	it("refuses an ownership tag in TypeScript, naming the type", () => {
		const typed = path.join(
			__dirname,
			"../../fixtures/ironclad-tags/refused/tags.ts"
		);
		const { readSource } = require("../../../tooling/ironclad/externals");

		expect(
			checkSubset(readSource(typed), typed).map(
				({
					rule,
					message,
					written: { line, column } = { line: 0, column: 0 }
				}) => `${line}:${column} ${rule} ${message}`
			)
		).toEqual([
			"3:5 removed-marker `@borrow` says nothing in TypeScript: type it `Borrowed<T>`",
			"6:5 removed-marker `@cell` says nothing in TypeScript: type it `Cell<T>` for a string, number or boolean, else `RefCell<T>`",
			"9:5 removed-marker `'static` says nothing in TypeScript: name it as its type's second argument, `RefCell<T, \"static\">`"
		]);
	});

	it("reads the same ownership from a tag as from its type", () => {
		expect(
			checkSubset(
				"/**\n * @borrow input\n * @param {number[]} input read\n * @returns {number} its length\n */\nconst size = (input) => input.length;\n/** @cell */\n/** @type {number[]} */\nconst kept = [];\nkept.push(size([1]));\n",
				FIXTURE
			)
		).toEqual([]);
	});

	it("refuses a file's mode, which its types and tags choose", () => {
		expect(
			checkSubset("/** @ironclad strict */\nconst a = 1;\n", FIXTURE).map(
				({ line, column, rule }) => `${line}:${column} ${rule}`
			)
		).toEqual(["1:5 misplaced-tag"]);
	});

	it("reports with, which strict mode cannot parse", () => {
		expect(check("with (Math) max(1, 2);")).toEqual(["1:1 no-with"]);
	});

	it("tells the arguments binding from a property named arguments", () => {
		expect(
			check(
				"function f() { return [{ arguments: 1 }, { arguments() {} }, arguments]; }"
			).filter((problem) => problem.endsWith("no-arguments"))
		).toEqual(["1:62 no-arguments"]);
	});

	it("reports nothing on a program in the subset", () => {
		const gcd = path.join(__dirname, "../../fixtures/ironclad-programs/gcd.js");
		expect(checkSubset(fs.readFileSync(gcd, "utf8"), gcd)).toEqual([]);
	});

	it("documents every rule it reports in SUBSET.md", () => {
		const subset = fs.readFileSync(
			path.join(__dirname, "../../../tooling/ironclad/SUBSET.md"),
			"utf8"
		);
		for (const rule of Object.keys(RULES)) {
			expect(subset).toContain(`| \`${rule}\``);
		}
	});
});

describe("ironclad/ironclad", () => {
	const fs = require("fs");
	const path = require("path");
	const { checkNumbers } = require("../../../tooling/ironclad/typecheck");

	const FIXTURE = path.join(
		__dirname,
		"../../fixtures/ironclad-arithmetic/index.js"
	);

	/**
	 * @param {string} code a source
	 * @returns {string[]} each problem as `line:column rule: message`
	 */
	const check = (code) =>
		checkNumbers(code, FIXTURE).map(
			({ line, column, rule, message }) =>
				`${line}:${column} ${rule}: ${message}`
		);

	it("reports each number rule the fixture breaks, and accepts each conversion", () => {
		expect(check(fs.readFileSync(FIXTURE, "utf8"))).toEqual([
			"43:17 literal-out-of-range: `300` does not fit in `u8`",
			"45:19 mismatched-types: expected `u8`, found `1.5`",
			"47:17 mismatched-types: expected `i64`, found `1`",
			"51:14 mismatched-types: expected `f32`, found `f64`",
			"56:12 mismatched-types: expected `i32`, found `i64`"
		]);
	});

	it("reads the signatures of functions a file requires, and skips what it cannot read", () => {
		expect(
			check(
				[
					'/** @import { i32 } from "../../../tooling/ironclad/ironclad" */',
					'const { converted, mixed: renamed } = require("./index");',
					'const { missing } = require("./missing-file");',
					"const { dynamic } = require(name);",
					'const { fromPackage } = require("package");',
					'const { nested: { deep } } = require("./index");',
					'const { other } = load("./index");',
					'const { doubled } = require("./cycle");',
					"/**",
					" * @param {i32} count a count",
					" * @returns {i32} rejected: `converted` takes a number second",
					" */",
					"function uses(count) {",
					"	return converted(count, 1) + renamed(count, 0.5) + doubled(1.5);",
					"}"
				].join("\n")
			)
		).toEqual(["14:61 mismatched-types: expected `i32`, found `1.5`"]);
	});

	it("types typed arrays: elements, indexes, lengths and what is stored", () => {
		expect(
			check(
				[
					'/** @import { i32, u8 } from "../../../tooling/ironclad/ironclad" */',
					"/**",
					" * @param {Int32Array} column a column",
					" * @param {u8} byte a byte",
					" * @returns {i32} rejected three times",
					" */",
					"function arrays(column, byte) {",
					"	const bytes = new Uint8Array(1.5);",
					"	bytes[0] = 1.5;",
					"	bytes[byte] = column[0];",
					"	column[0.5] = column.length;",
					"	return bytes.length + column.size + bytes[0] + Math.PI;",
					"}"
				].join("\n")
			)
		).toEqual([
			"8:31 mismatched-types: expected `i32`, found `1.5`",
			"9:13 mismatched-types: expected `u8`, found `1.5`",
			"11:9 mismatched-types: expected `i32`, found `0.5`"
		]);
	});

	it("types classes that extend others: a base where its subclass is expected is refused", () => {
		expect(
			check(
				[
					'/** @import { i32 } from "../../../tooling/ironclad/ironclad" */',
					"class Shape {",
					"	constructor() {",
					"		this.kind = UNKNOWN_KIND;",
					"	}",
					"	/**",
					"	 * @returns {i32} a name",
					"	 */",
					"	name() {",
					"		return super.toString();",
					"	}",
					"}",
					"class Square extends Shape {}",
					"class Mixed extends mixin() {",
					"	constructor() {",
					"		super();",
					"	}",
					"}",
					"/**",
					" * @param {Square} square a square",
					" * @returns {i32} nothing",
					" */",
					"function side(square) {",
					"	return 0;",
					"}",
					"/**",
					" * @returns {i32} what passing a base gives",
					" */",
					"function wrong() {",
					"	return side(new Shape()) + side(new Square());",
					"}"
				].join("\n")
			)
		).toEqual(["30:14 mismatched-types: expected `Square`, found `Shape`"]);
	});

	it("types classes: fields from the constructor, methods, `new` and `this`", () => {
		expect(
			check(
				[
					'/** @import { i32, u8 } from "../../../tooling/ironclad/ironclad" */',
					"class Point {",
					"	/**",
					"	 * @param {i32} x across",
					"	 * @param {u8} y down",
					"	 */",
					"	constructor(x, y) {",
					"		this.x = x;",
					"		this.y = y;",
					"		/** @type {number} */",
					"		this.scale = 1;",
					"		this.label = 'point';",
					"		this.x = 2;",
					"		this.computed();",
					"	}",
					"	/**",
					"	 * @param {u8} by how far",
					"	 * @returns {i32} the moved x",
					"	 */",
					"	moved(by) {",
					"		return this.x + by + this.scale;",
					"	}",
					"}",
					"/**",
					" * @returns {i32} rejected twice: an `i32` into a `u8` is checked when it runs",
					" */",
					"function use() {",
					"	const point = new Point(1, 300);",
					"	point.y = point.x;",
					"	return point.moved(1.5) + point.missing + point.unknown();",
					"}"
				].join("\n")
			)
		).toEqual([
			"28:29 literal-out-of-range: `300` does not fit in `u8`",
			"30:21 mismatched-types: expected `u8`, found `1.5`"
		]);
	});

	it("types strings: literals, `+`, `length` and the methods the subset has", () => {
		expect(
			check(
				[
					'/** @import { i32 } from "../../../tooling/ironclad/ironclad" */',
					"/**",
					" * @param {string} text a string",
					" * @returns {i32} rejected twice",
					" */",
					"function strings(text) {",
					"	const word = text.slice(0, text.indexOf(' ', 1)) + '!';",
					"	if (word) return word.charCodeAt(1.5);",
					"	return word.length + text.unknown() + (text + 1).length;",
					"	[text, 1];",
					"	[1, text];",
					"	[, 1];",
					"}"
				].join("\n")
			)
		).toEqual([
			"8:35 mismatched-types: expected `i32`, found `1.5`",
			"9:41 mixed-types: `string` and `1` in one expression; convert one first"
		]);
	});

	it("types module-level constants and checks their literals", () => {
		expect(
			check(
				[
					'/** @import { u8 } from "../../../tooling/ironclad/ironclad" */',
					"/** @type {u8} */",
					"const TOO_BIG = 300;",
					"/** @type {u8} */",
					"const FRACTION = 1.5;",
					"const SCALE = 0.5, COUNT = 2, NAME = 'x', FLAG = true;",
					"let state = 1;",
					"/**",
					" * @param {u8} byte a byte",
					" * @returns {boolean} whether it is past the limits",
					" */",
					"function past(byte) {",
					"	return byte > TOO_BIG && byte * SCALE > 1 && FLAG;",
					"}"
				].join("\n")
			)
		).toEqual([
			"3:17 literal-out-of-range: `300` does not fit in `u8`",
			"5:18 mismatched-types: expected `u8`, found `1.5`"
		]);
	});

	it("types maps, sets and module-level tables, checking their keys, values and items", () => {
		expect(
			check(
				[
					'/** @import { i32 } from "../../../tooling/ironclad/ironclad" */',
					'/** @type {Map<string, i32>} */ const KINDS = new Map([["a", "x"], [1, 2]]);',
					'const MIXED = [1, "a"];',
					"const CALLED = [Math.random()];",
					"/** @type {i32[]} */ const LIST = [1, 2.5];",
					"/** @type {Set<i32>} */ const EMPTY = new Set();",
					"const UNTYPED = new Set();",
					"const FROM_LIST = new Set(LIST);",
					"const FROM_CALL = new Set(Math.random());",
					"const NO_MAP = new Map();",
					"/** @type {Map<i32, i32>} */ const NOT_PAIRS = new Map([1]);",
					"/** @type {Map<i32, i32>} */ const NONE = new Map();",
					"/** @type {Map<string>} */ const ONE = new Map();",
					"/** @type {Set<i32, i32>} */ const TWO = new Set();",
					"/** @type {Map<i32, i32, i32>} */ const THREE = new Map();",
					"/** @type {Map<i32, Unknown>} */ const UNKNOWN = new Map();",
					"/**",
					" * @param {i32} key a key",
					" * @returns {i32} a value",
					" */",
					"function f(key) {",
					"	/** @type {Set<i32>} */",
					"	const holes = new Set([1, , 2]);",
					"	const inferred = new Set([1, 2]);",
					"	const refused = new Set(1);",
					"	const size = KINDS.size + FROM_LIST.size + holes.size;",
					"	const left = KINDS.keys;",
					"	return KINDS.get(key) + size + inferred.size;",
					"}",
					"/**",
					" * @returns {i32} a number that may be `undefined`, read as the number it holds",
					" */",
					"function maybe() {",
					"	/** @type {i32 | undefined} */",
					"	const value = 1;",
					"	return value;",
					"}"
				].join("\n")
			)
		).toEqual([
			"2:62 mismatched-types: expected `i32`, found `string`",
			"2:69 mismatched-types: expected `string`, found `1`",
			"5:39 mismatched-types: expected `i32`, found `2.5`",
			"28:19 mismatched-types: expected `string`, found `i32`"
		]);
	});

	it("types loops, conversions, sequences and calls it cannot see into", () => {
		const cases = path.join(path.dirname(FIXTURE), "cases.js");
		expect(
			checkNumbers(fs.readFileSync(cases, "utf8"), cases).map(
				({ line, column, rule, message }) =>
					`${line}:${column} ${rule}: ${message}`
			)
		).toEqual(["26:13 mismatched-types: expected `i32`, found `2.5`"]);
	});
});

describe("ironclad/heap", () => {
	const fs = require("fs");
	const path = require("path");
	const {
		compare,
		formatMismatch
	} = require("../../../tooling/ironclad/compare");
	const { compile, instantiate } = require("../../../tooling/ironclad/compile");

	const HEAP = path.join(__dirname, "../../../tooling/ironclad/heap.js");

	/** @type {import("../../../tooling/ironclad/compare").Call[]} */
	const SCENARIO = [
		["allocate", [16]],
		["allocate", [16]],
		["release", [664]],
		["allocate", [10]],
		["release", [688]],
		["release", [664]],
		["liveBlocks", []],
		["release", [664]],
		["allocate", [0]],
		["allocate", [1073741825]],
		["allocate", [100000]],
		["allocate", [2000]],
		["liveBlocks", []],
		["release", [0]],
		["release", [712]],
		["release", [100720]],
		["liveBlocks", []]
	];

	it("compiles from ironclad's subset and gives the addresses Node.js gives", async () => {
		expect((await compare(HEAP, SCENARIO)).map(formatMismatch)).toEqual([]);
	});

	it("reuses released blocks, grows memory, refuses a double release and ends with nothing live", async () => {
		const heap = instantiate(
			await compile(fs.readFileSync(HEAP, "utf8"), HEAP)
		);
		const first = heap.allocate(16);
		const second = heap.allocate(16);
		heap.release(first);
		// The released block comes back for a size of the same class.
		expect(heap.allocate(10)).toBe(first);
		expect(heap.allocate(100000)).toBe(712);
		expect(heap.allocate(2000)).toBe(100720);
		expect(heap.liveBlocks()).toBe(4);
		for (const address of [first, second, 712, 100720]) heap.release(address);
		expect(() => heap.release(first)).toThrow("unreachable");
		expect(heap.liveBlocks()).toBe(0);
	});

	it("runs the same scenario on Node.js, ending with nothing live", () => {
		const heap = require("../../../tooling/ironclad/heap");
		const outcomes = SCENARIO.map(([name, args]) => {
			try {
				return /** @type {(...args: unknown[]) => unknown} */ (
					heap[/** @type {keyof typeof heap} */ (name)]
				)(...args);
			} catch (err) {
				return /** @type {Error} */ (err).message;
			}
		});
		expect(outcomes).toEqual([
			664,
			688,
			undefined,
			664,
			undefined,
			undefined,
			0,
			"unreachable",
			0,
			0,
			712,
			100720,
			2,
			undefined,
			undefined,
			undefined,
			0
		]);
	});

	it("bump-allocates a region's blocks in chunks, giving a chunk back once none is live, compiled as on Node.js", async () => {
		/**
		 * @param {typeof import("../../../tooling/ironclad/heap")} heap a heap, fresh
		 * @returns {(number | boolean | string)[]} what each step gave
		 */
		const exercise = (heap) => {
			const first = heap.allocateInRegion(16);
			const large = heap.allocateInRegion(2000);
			/** @type {(number | boolean | string)[]} */
			const log = [first, heap.blockSize(first), heap.blockSize(large)];
			heap.release(first);
			// The current chunk, emptied, bumps from its start again.
			log.push(heap.allocateInRegion(10) === first);
			// Past one chunk: the first is kept until its last block goes.
			const blocks = Array.from({ length: 130 }, () =>
				heap.allocateInRegion(1000)
			);
			log.push(heap.liveBlocks(), blocks[0] - first, blocks[129] - blocks[0]);
			for (const block of blocks) heap.release(block);
			heap.release(first);
			heap.release(large);
			log.push(heap.liveBlocks());
			// The first chunk, given back, is the block the next one reuses.
			log.push(heap.allocate(65536) === first - 16);
			try {
				heap.release(first);
			} catch (err) {
				log.push(/** @type {Error} */ (err).message);
			}
			return log;
		};
		const { loadFresh } = require("../../../tooling/ironclad/compare");
		const compiled =
			/** @type {typeof import("../../../tooling/ironclad/heap")} */ (
				/** @type {unknown} */ (
					instantiate(await compile(fs.readFileSync(HEAP, "utf8"), HEAP))
				)
			);
		const expected = exercise(
			/** @type {typeof import("../../../tooling/ironclad/heap")} */ (
				/** @type {unknown} */ (loadFresh(HEAP))
			)
		);
		expect(expected).toEqual([
			680,
			16,
			2048,
			true,
			132,
			24,
			133120,
			0,
			true,
			"unreachable"
		]);
		expect(exercise(compiled)).toEqual(expected);
	});

	it("cuts huge blocks to size and merges the freed ones beside each other, compiled as on Node.js", async () => {
		/**
		 * @param {typeof import("../../../tooling/ironclad/heap")} heap a heap, fresh
		 * @returns {(number | boolean)[]} what each step gave
		 */
		const exercise = (heap) => {
			const [first, second, third, last] = [300000, 100000, 200000, 70000].map(
				(size) => heap.allocate(size)
			);
			const log = [heap.blockSize(second), third - second];
			// Freed out of order, the two merge, and the best fit is cut from them.
			heap.release(second);
			heap.release(first);
			const cut = heap.allocate(150000);
			const rest = heap.allocate(250000);
			log.push(cut - first, rest - cut);
			// The smaller of two that fit is taken.
			heap.release(cut);
			heap.release(third);
			log.push(heap.allocate(140000) - first);
			heap.release(first);
			// The last one freed takes all of them back to where the heap began.
			heap.release(rest);
			heap.release(last);
			log.push(heap.allocate(900000) - first);
			heap.release(first);
			// Between 1 and 64 KiB, two sizes to each power of two.
			for (const size of [1025, 1537, 2049, 3073, 49153, 65536]) {
				const block = heap.allocate(size);
				log.push(heap.blockSize(block));
				heap.release(block);
			}
			return [...log, heap.liveBlocks()];
		};
		const { loadFresh } = require("../../../tooling/ironclad/compare");
		const expected = exercise(
			/** @type {typeof import("../../../tooling/ironclad/heap")} */ (
				/** @type {unknown} */ (loadFresh(HEAP))
			)
		);
		expect(expected).toEqual([
			100000, 100008, 0, 150008, 0, 0, 1536, 2048, 3072, 4096, 65536, 65536, 0
		]);
		expect(
			exercise(
				/** @type {typeof import("../../../tooling/ironclad/heap")} */ (
					/** @type {unknown} */ (
						instantiate(await compile(fs.readFileSync(HEAP, "utf8"), HEAP))
					)
				)
			)
		).toEqual(expected);
	});

	it("runs memory.js on Node.js as the instructions it stands for", () => {
		const memory = require("../../../tooling/ironclad/memory");
		memory.store8(1, 0x1ff);
		expect(memory.load8(1)).toBe(0xff);
		memory.store32(4, -2);
		expect(memory.load32(4)).toBe(-2);
		// The ranges overlap, as a splice's do.
		memory.copyBytes(6, 4, 4);
		expect(memory.load32(6)).toBe(-2);
		const pages = memory.memoryPages();
		expect(memory.growMemory(1)).toBe(pages);
		expect(memory.growMemory(memory.MAXIMUM_PAGES)).toBe(-1);
		expect(() => memory.trap()).toThrow("unreachable");
	});
});

describe("ironclad/ownership types", () => {
	const markers = require("../../../tooling/ironclad/markers");
	const types = require("../../../tooling/ironclad/types");
	const path = require("path");

	it("reads a lifetime and a callback called once from a parameter's type", () => {
		expect(
			markers.namedMarkers(
				[
					"/**",
					' * @param {Borrowed<Node, "a">} node lent for `\'a`',
					" * @param {FnOnce<() => void>} done called once",
					" * @param {Borrowed<A> | Borrowed<B>} either no one wrapper",
					" */"
				].join("\n")
			)
		).toEqual([
			{ kind: "borrow", name: "node", lifetime: "'a", outlives: null },
			{ kind: "once", name: "done", lifetime: null, outlives: null }
		]);
		expect(markers.lifetimeOf('Borrowed<Child, "a">')).toBe("'a");
		expect(
			markers.namedMarkers('/** @param {Borrowed<T, "a: b">} config lent */')
		).toEqual([
			{ kind: "borrow", name: "config", lifetime: "'a", outlives: "'b" }
		]);
		expect(markers.typeMarkers("/** @type {Mutable<Rc<T>>} */")).toEqual([
			"mut",
			"shared"
		]);
		expect(
			markers.typeLifetime('/** @type {RefCell<number[], "static">} */')
		).toBe("'static");
		expect(markers.typeLifetime("/** @type {Mutable<number[]>} */")).toBeNull();
		expect(markers.lifetimeOf("Borrowed<Map<string, number>>")).toBeNull();
		expect(markers.withoutOwnership('Borrowed<Map<string, number>, "a">')).toBe(
			"Map<string, number>"
		);
	});

	it("reads a destructured name's marker from its field's type, and a binding's from `@satisfies`", () => {
		const doc =
			"/** @type {{ taken: Piece, span: Mutable<Span>, list: MutablyBorrowed<Map<string, () => void>>; plain?: number }} */";
		expect(
			["taken", "span", "list", "plain", "missing"].map((key) =>
				markers.fieldMarker(doc, key)
			)
		).toEqual([null, "mut", "borrowMut", null, null]);
		expect(
			markers.fieldMarker("/** @type {Mutable<Bag>} */", "list")
		).toBeNull();
		expect(
			["0", "1", "2"].map((key) =>
				markers.typeFieldMarker("[Map<string, number>, Mutable<number[]>]", key)
			)
		).toEqual([null, "mut", null]);
		expect(markers.typeFieldMarker("Mutable<[A, B]>", "0")).toBeNull();
		expect(
			markers.typeMarker(
				"/** @satisfies {Mutable<Record<string, TokenType>>} */"
			)
		).toBe("mut");
	});

	it("reads what a type compiles as, and a function's constant result, from `CompiledAs<T, U>`", () => {
		expect(
			markers.compiledAsOf("CompiledAs<Map<string, () => void>, number>")
		).toEqual({
			typescript: "Map<string, () => void>",
			compiled: "number"
		});
		expect(markers.compiledAsOf("Borrowed<Node>")).toBeNull();
		expect(markers.withoutOwnership("CompiledAs<RegExp | null, null>")).toBe(
			"RegExp | null"
		);
		const code = [
			"/** @returns {CompiledAs<boolean, false>} whether */",
			"const fast = () => true;",
			"/** @returns {CompiledAs<string, WordList>} not a constant */",
			'const other = () => "";',
			"/** @returns {CompiledAs<RegExp, typeof wordList>} a call */",
			'const other = () => "";'
		].join("\n");
		expect(
			markers.compiledValues(code).map(({ value, end }) => [value, end])
		).toEqual([
			["false", code.indexOf("*/") + 2],
			["typeof wordList", code.lastIndexOf("*/") + 2]
		]);
	});

	it("reads a raw pointer and a cell field from their types", () => {
		expect(markers.typeMarker("/** @type {RawPointer<Tokenizer>} */")).toBe(
			"unsafe"
		);
		expect(
			markers.withoutOwnership("RawPointer<Int32Array<ArrayBuffer>>")
		).toBe("Int32Array");
		expect(
			markers.RAW_FIELD_REGEXP.test("/** @type {RawPointer<Tokenizer>} */")
		).toBe(true);
		expect(markers.CELL_FIELD_REGEXP.test("/** @type {Cell<number>} */")).toBe(
			true
		);
		expect(
			markers.CELL_FIELD_REGEXP.test("/** @type {RefCell<number[]>} */")
		).toBe(true);
		expect(
			types.cellFields(
				"StartTagToken",
				path.join(__dirname, "../../../lib/html/syntax-parser.js")
			)
		).toEqual(new Set(["swallowNewline"]));
	});
});

describe("ironclad/mutability", () => {
	const fs = require("fs");
	const path = require("path");
	const {
		mutatingMethods,
		mutatingMethodsOf
	} = require("../../../tooling/ironclad/mutability");

	/**
	 * @param {string} name a file of the fixture
	 * @returns {string[]} the methods inferred `&mut self` from it, sorted
	 */
	const inferred = (name) => {
		const file = path.join(
			__dirname,
			"../../fixtures/ironclad-mutability",
			name
		);
		return [...mutatingMethodsOf(fs.readFileSync(file, "utf8"), file)].sort();
	};

	it("infers `&mut self` from writes, mutators, lends and calls, past interior-mutable fields", () => {
		expect(inferred("index.js")).toEqual([
			"Base.bump",
			// Overridden by a writing `Child.quiet` it can see: a trait's `&mut self` method.
			"Base.quiet",
			"Child.bindsMutably",
			"Child.callsInherited",
			"Child.fillsRaw",
			"Child.get:bumped",
			"Child.growsShared",
			"Child.inArrow",
			"Child.lends",
			"Child.pushes",
			"Child.quiet",
			"Child.readsBumped",
			"Child.set:kept",
			"Words.grow"
		]);
	});

	it("keeps a base method `&self` where no override it requires writes", () => {
		expect(inferred("base.js")).toEqual(["Base.bump"]);
	});

	it("reads nothing from a source that does not parse", () => {
		const code = "class A { m() { this.x = 1; } }";
		expect([...mutatingMethods([{ code }])]).toEqual(["A.m"]);
		expect([...mutatingMethods([{ code: `${code} let let = 1;` }])]).toEqual(
			[]
		);
	});
});

describe("ironclad/borrow check", () => {
	const fs = require("fs");
	const path = require("path");
	const { compile } = require("../../../tooling/ironclad/compile");

	it("gives rustc's codes for ironclad's move, borrow and drop cases, at compile time", async () => {
		const file = path.join(
			__dirname,
			"../../fixtures/ironclad-borrows/index.js"
		);
		// The same 29 errors `rustc main.rs` gives, beside it, in the same order.
		await expect(
			compile(fs.readFileSync(file, "utf8"), "index.js", file)
		).rejects.toThrow(
			[
				"index.js:70:2: error[E0594]: cannot assign to `input.size`, which is behind a `&` reference",
				"index.js:108:9: error[E0507]: cannot move out of `chunk`, which is behind a shared reference",
				"index.js:117:27: error[E0382]: use of moved value: `options`",
				"index.js:128:9: error[E0382]: use of moved value: `chunk`",
				"index.js:137:47: error[E0382]: use of moved value: `chunk`",
				"index.js:148:9: error[E0382]: use of moved value: `chunk`",
				"index.js:165:17: error[E0502]: cannot borrow `options` as immutable because it is also borrowed as mutable",
				"index.js:174:13: error[E0499]: cannot borrow `pair` as mutable more than once at a time",
				"index.js:182:2: error[E0596]: cannot borrow `pair` as mutable, as it is not declared as mutable",
				"index.js:183:14: error[E0502]: cannot borrow `pair` as immutable because it is also borrowed as mutable",
				"index.js:191:29: error[E0505]: cannot move out of `chunk` because it is borrowed",
				"index.js:199:2: error[E0596]: cannot borrow `group` as mutable, as it is not declared as mutable",
				"index.js:230:17: error[E0507]: cannot move out of `chunk`, which is behind a shared reference",
				"index.js:239:8: error[E0596]: cannot borrow `column` as mutable, as it is behind a `&` reference",
				"index.js:247:2: error[E0594]: cannot assign to `chunk.size`, as `chunk` is not declared as mutable",
				"index.js:256:2: error[E0382]: use of moved value: `watcher`",
				"index.js:265:9: error[E0382]: use of moved value: `watcher`",
				"index.js:273:2: error[E0596]: cannot borrow `list` as mutable, as it is not declared as mutable",
				"index.js:282:24: error[E0382]: use of moved value: `list`",
				"index.js:291:2: error[E0596]: cannot borrow `counts` as mutable, as it is not declared as mutable",
				"index.js:300:2: error[E0596]: cannot borrow immutable static item `LIMITS` as mutable",
				"index.js:315:21: error[E0507]: cannot move out of static item `LIMITS`",
				"index.js:340:27: error[E0502]: cannot borrow `list` as mutable because it is also borrowed as immutable",
				"index.js:349:27: error[E0502]: cannot borrow `list` as mutable because it is also borrowed as immutable",
				"index.js:368:39: error[E0502]: cannot borrow `bundle` as mutable because it is also borrowed as immutable",
				"index.js:377:39: error[E0506]: cannot assign to `bundle.modules` because it is borrowed",
				"index.js:387:9: error[E0381]: used binding `sign` is possibly-uninitialized",
				"index.js:403:9: error[E0381]: used binding `kind` is possibly-uninitialized",
				"index.js:413:9: error[E0381]: used binding `last` is possibly-uninitialized"
			].join("\n")
		);
	});
});

describe("ironclad/ownership types", () => {
	const fs = require("fs");
	const path = require("path");
	const { compile } = require("../../../tooling/ironclad/compile");
	const {
		namedMarkers,
		typeMarker,
		withoutOwnership
	} = require("../../../tooling/ironclad/markers");

	it("reads `Borrowed<T>`, `MutablyBorrowed<T>` and `Mutable<T>` as the markers they stand for, and nothing from a tag they replaced", () => {
		expect(
			namedMarkers(
				[
					"* @param {Borrowed<Map<string, Node>>} node a node",
					"* @param {MutablyBorrowed<{ a: number }>=} [options] its options",
					"* @param {Mutable<number[]>} list a list",
					"* @param {Weak<Node>} parent no marker",
					"* @borrow other 'a",
					"* @mut this"
				].join("\n")
			)
		).toEqual([
			{ kind: "borrow", name: "node", lifetime: null, outlives: null },
			{ kind: "borrowMut", name: "options", lifetime: null, outlives: null },
			{ kind: "mut", name: "list", lifetime: null, outlives: null }
		]);
		expect([
			typeMarker("@type {Mutable<number[]>}"),
			typeMarker('@type {Owned<Node, "static">}'),
			typeMarker("@type {number}"),
			typeMarker("@type {Borrowed<number"),
			typeMarker("no type")
		]).toEqual(["mut", "move", null, null, null]);
		expect([
			withoutOwnership("Borrowed<Map<string, Node>>"),
			withoutOwnership('MutablyBorrowed<Owned<T, "a">>='),
			withoutOwnership("Cell<boolean>"),
			// Two wrappers in a union are no one wrapper around it.
			withoutOwnership("Borrowed<A> | Borrowed<B>")
		]).toEqual([
			"Map<string, Node>",
			"T=",
			"boolean",
			"Borrowed<A> | Borrowed<B>"
		]);
	});

	it("gives rustc's codes for a write through `Borrowed<T>` and a binding without `Mutable<T>`", async () => {
		const file = path.join(
			__dirname,
			"../../fixtures/ironclad-borrows/ownership-types.js"
		);
		await expect(
			compile(fs.readFileSync(file, "utf8"), "ownership-types.js", file)
		).rejects.toThrow(
			[
				"ownership-types.js:18:2: error[E0594]: cannot assign to `box.size`, which is behind a `&` reference",
				"ownership-types.js:38:2: error[E0596]: cannot borrow `fixed` as mutable, as it is not declared as mutable"
			].join("\n")
		);
	});
});

describe("ironclad/nested borrows", () => {
	const fs = require("fs");
	const path = require("path");
	const { compile } = require("../../../tooling/ironclad/compile");

	it("gives rustc's codes for writes into nested fields, as Rust's `&` is deep", async () => {
		const file = path.join(
			__dirname,
			"../../fixtures/ironclad-borrows/nested.js"
		);
		// The same 7 errors `rustc nested.rs` gives, beside it, in the same order.
		await expect(
			compile(fs.readFileSync(file, "utf8"), "nested.js", file)
		).rejects.toThrow(
			[
				"nested.js:43:2: error[E0594]: cannot assign to `b.inner.size`, which is behind a `&` reference",
				"nested.js:51:2: error[E0596]: cannot borrow `b.list` as mutable, as it is behind a `&` reference",
				"nested.js:59:2: error[E0596]: cannot borrow `b.inner` as mutable, as it is behind a `&` reference",
				"nested.js:67:7: error[E0596]: cannot borrow `b.inner` as mutable, as it is behind a `&` reference",
				"nested.js:75:2: error[E0594]: cannot assign to `o.inner.size`, as `o` is not declared as mutable",
				"nested.js:83:2: error[E0596]: cannot borrow `o.list` as mutable, as `o` is not declared as mutable",
				"nested.js:91:7: error[E0596]: cannot borrow `o.inner` as mutable, as `o` is not declared as mutable"
			].join("\n")
		);
	});
});

describe("ironclad/drops", () => {
	const fs = require("fs");
	const path = require("path");
	const { compile } = require("../../../tooling/ironclad/compile");
	const {
		compare,
		formatMismatch
	} = require("../../../tooling/ironclad/compare");

	it("asks for each drop JavaScript would never run, on every path", async () => {
		const file = path.join(
			__dirname,
			"../../fixtures/ironclad-borrows/missed.js"
		);
		const missed =
			"error[drop-missed]: `watcher` is let go on some path without being dropped: JavaScript runs `[Symbol.dispose]()` only where told, so call `watcher[Symbol.dispose]()` or declare `using watcher = …`";
		await expect(
			compile(fs.readFileSync(file, "utf8"), "missed.js", file)
		).rejects.toThrow(
			[
				`missed.js:26:8: ${missed}`,
				`missed.js:35:8: ${missed}`,
				`missed.js:43:27: ${missed}`
			].join("\n")
		);
	});

	it("runs `[Symbol.dispose]()` where the program calls it, frees owning fields, and leaks nothing", async () => {
		const file = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/drops.js"
		);
		expect(
			(
				await compare(file, [
					["watch", [0]],
					["watch", [5]],
					["compilation", [3]],
					["compilation", [0]]
				])
			).map(formatMismatch)
		).toEqual([]);
	});

	itParsingUsing(
		"drops what `using` declares at each exit of its block, the last first, as Node.js does",
		async () => {
			const file = path.join(
				__dirname,
				"../../fixtures/ironclad-programs/using.js"
			);
			expect(
				(
					await compare(file, [
						["nested", []],
						["early", [0]],
						["early", [1]],
						["thrown", [0]],
						["thrown", [1]],
						["loop", [3]],
						["loop", [9]],
						["movedIn", []]
					])
				).map(formatMismatch)
			).toEqual([]);
		}
	);

	it("refuses moving out of a `using` binding or dropping it by hand, `using` of what it cannot drop, and in a `for…of` head", async () => {
		const file = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/refused-using.js"
		);
		const moved =
			"error[E0505]: cannot move out of `guard`: `using` drops it at the end of its scope whatever holds it then, so lend it instead";
		const taken =
			"`using` takes an instance of a class with `[Symbol.dispose]()`, made or moved in where it is declared";
		await expect(
			compile(fs.readFileSync(file, "utf8"), "refused-using.js", file)
		).rejects.toThrow(
			[
				`refused-using.js:43:9: ${moved}`,
				`refused-using.js:51:14: ${moved}`,
				`refused-using.js:60:17: ${moved}`,
				`refused-using.js:80:10: ${moved}`,
				`refused-using.js:90:8: ${taken}`,
				`refused-using.js:111:8: ${taken}`,
				"refused-using.js:119:2: error[E0505]: cannot drop `guard` here: `using` drops it at the end of its scope, so it would be dropped twice",
				"refused-using.js:127:7: VariableDeclaration is not supported yet"
			].join("\n")
		);
	});
});

describe("ironclad/strings", () => {
	const strings = require("../../../tooling/ironclad/strings");
	const memory = require("../../../tooling/ironclad/memory");
	const heap = require("../../../tooling/ironclad/heap");

	/**
	 * @param {string} text a JavaScript string
	 * @returns {number} the same string in linear memory, as `strings.js` lays it out
	 */
	const make = (text) => {
		const width = [...text].some((character) => character.charCodeAt(0) > 0xff)
			? 2
			: 1;
		const address = strings.stringNew(text.length, width);
		for (let i = 0; i < text.length; i++) {
			if (width === 1) {
				memory.store8(address + strings.CHARACTERS + i, text.charCodeAt(i));
			} else {
				memory.store16(
					address + strings.CHARACTERS + i * 2,
					text.charCodeAt(i)
				);
			}
		}
		return address;
	};

	/**
	 * @param {number} address a string in linear memory
	 * @returns {string} it, as a JavaScript string
	 */
	const read = (address) => {
		let text = "";
		for (let i = 0; i < strings.stringLength(address); i++) {
			text += String.fromCharCode(strings.stringCharCodeAt(address, i));
		}
		return text;
	};

	it("runs on Node.js: tells whether a string starts with another at a position, as String.prototype.startsWith does", () => {
		const live = heap.liveBlocks();
		const text = make("<!-- x -->");
		const search = make("<!--");
		expect(
			[-5, 0, 1, 7, 100].map((position) =>
				strings.stringStartsWith(text, search, position)
			)
		).toEqual(
			[-5, 0, 1, 7, 100].map((position) =>
				"<!-- x -->".startsWith("<!--", position)
			)
		);
		const close = make("-->");
		const short = make("->");
		expect(strings.stringStartsWith(text, close, 7)).toBe(true);
		expect(strings.stringStartsWith(text, short, 7)).toBe(false);
		for (const string of [text, search, close, short]) {
			strings.stringRelease(string);
		}
		expect(heap.liveBlocks()).toBe(live);
	});

	it("runs on Node.js: scans for a unit in or out of a character class, as a regular expression would", () => {
		const live = heap.liveBlocks();
		const text = make("ab1 \tC\u00e9z");
		/** @type {[number, number, number, number]} */
		const digits = [0, (1 << (0x31 - 32)) | (1 << (0x30 - 32)), 0, 0];
		/**
		 * @param {number} from where to start
		 * @param {boolean} beyond whether units past ASCII are in the class
		 * @param {boolean} stop the membership to stop at
		 * @returns {number} where the scan stops
		 */
		const scan = (from, beyond, stop) =>
			strings.stringScanClass(text, from, ...digits, beyond, stop);
		expect([
			scan(0, false, true),
			scan(2, false, false),
			scan(3, true, true),
			scan(9, false, true)
		]).toEqual([2, 3, 6, 8]);
		strings.stringRelease(text);
		expect(heap.liveBlocks()).toBe(live);
	});

	it("runs on Node.js: lowercases ASCII, and gives `0` where Unicode's tables are needed", () => {
		const live = heap.liveBlocks();
		const mixed = make("MiXeD-09");
		const lowered = strings.stringToLowerCase(mixed);
		expect(read(lowered)).toBe("mixed-09");
		const wide = make("\u2192");
		expect(strings.stringToLowerCase(wide)).toBe(0);
		expect(strings.stringToUpperCase(wide)).toBe(0);
		for (const text of [mixed, lowered, wide]) strings.stringRelease(text);
		// The string each was writing is let go.
		expect(heap.liveBlocks()).toBe(live);
	});

	it("runs on Node.js: charAt, endsWith, lastIndexOf, repeat, trim and toUpperCase as String.prototype's", () => {
		const live = heap.liveBlocks();
		const inputs = ["", "abab", " \t\u00a0x y\u2028\ufeff ", "\u2192ab\u3000"];
		/** @type {number[]} */
		const made = [];
		/**
		 * @param {string} text a JavaScript string
		 * @returns {number} it in linear memory, released at the end
		 */
		const kept = (text) => {
			const address = make(text);
			made.push(address);
			return address;
		};
		/**
		 * @param {number} address a new string
		 * @returns {string} it, read then released
		 */
		const taken = (address) => {
			const text = read(address);
			strings.stringRelease(address);
			return text;
		};
		const positions = [-1, 0, 1, 2, 3, 100];
		for (const input of inputs) {
			const text = kept(input);
			const search = kept("ab");
			expect(
				positions.map((at) => taken(strings.stringCharAt(text, at)))
			).toEqual(positions.map((at) => input.charAt(at)));
			expect(
				positions.map((at) => strings.stringEndsWith(text, search, at))
			).toEqual(positions.map((at) => input.endsWith("ab", at)));
			expect(
				positions.map((at) => strings.stringLastIndexOf(text, search, at))
			).toEqual(positions.map((at) => input.lastIndexOf("ab", at)));
			expect(
				[0, 1, 3].map((count) => taken(strings.stringRepeat(text, count)))
			).toEqual([0, 1, 3].map((count) => input.repeat(count)));
			expect([
				taken(strings.stringTrim(text, true, true)),
				taken(strings.stringTrim(text, true, false)),
				taken(strings.stringTrim(text, false, true))
			]).toEqual([input.trim(), input.trimStart(), input.trimEnd()]);
		}
		const ascii = kept("Hello, world 42");
		expect(taken(strings.stringToUpperCase(ascii))).toBe("HELLO, WORLD 42");
		expect(() => strings.stringRepeat(ascii, -1)).toThrow("unreachable");
		expect(strings.stringToUpperCase(kept("\u2192"))).toBe(0);
		for (const text of made) strings.stringRelease(text);
		// Past ASCII, upper-casing lets go of the string it was writing.
		expect(heap.liveBlocks()).toBe(live);
	});

	it("runs on Node.js: fromCharCode, fromCodePoint and codePointAt as String's", () => {
		const live = heap.liveBlocks();
		/**
		 * @param {number} address a new string
		 * @returns {string} it, read then released
		 */
		const taken = (address) => {
			const text = read(address);
			strings.stringRelease(address);
			return text;
		};
		const codes = [0x41, 0xe9, 0x2192, 0x1_0041];
		expect(
			codes.map((code) => taken(strings.stringFromCharCode(code)))
		).toEqual(codes.map((code) => String.fromCharCode(code)));
		const points = [0x41, 0x2192, 0x1f600, 0x10ffff];
		expect(
			points.map((point) => taken(strings.stringFromCodePoint(point)))
		).toEqual(points.map((point) => String.fromCodePoint(point)));
		expect(() => strings.stringFromCodePoint(0x11_0000)).toThrow("unreachable");
		const source = "a\u{1f600}\ud800b\udc00";
		const text = make(source);
		const positions = [-1, 0, 1, 2, 3, 4, 5, 6];
		expect(positions.map((at) => strings.stringCodePointAt(text, at))).toEqual(
			positions.map((at) => {
				const point = source.codePointAt(at);
				return point === undefined ? -1 : point;
			})
		);
		strings.stringRelease(text);
		expect(heap.liveBlocks()).toBe(live);
	});

	it("runs on Node.js: retains nothing for an absent string, leaving the heap's own words alone", () => {
		const bump = memory.load32(0);
		strings.stringRetain(0);
		strings.stringRelease(0);
		expect(memory.load32(0)).toBe(bump);
	});

	it("runs on Node.js: orders strings unit by unit, as `<` does", () => {
		const live = heap.liveBlocks();
		const pairs = [
			["a", "b"],
			["b", "a"],
			["ab", "a"],
			["a", "ab"],
			["", ""],
			["\u{1f600}", "\uffff"]
		];
		expect(
			pairs.map(([a, b]) => {
				const first = make(a);
				const second = make(b);
				const order = Math.sign(strings.stringCompare(first, second));
				strings.stringRelease(first);
				strings.stringRelease(second);
				return order;
			})
		).toEqual(pairs.map(([a, b]) => (a < b ? -1 : a > b ? 1 : 0)));
		expect(heap.liveBlocks()).toBe(live);
	});

	it("runs on Node.js: measures each code point as for…of steps over it", () => {
		const live = heap.liveBlocks();
		const text = make("a\u{1f600}\ud800x\udc00\ud800");
		expect(
			[0, 1, 3, 4, 5, 6].map((index) => strings.stringPointLength(text, index))
		).toEqual([1, 2, 1, 1, 1, 1]);
		strings.stringRelease(text);
		expect(heap.liveBlocks()).toBe(live);
	});

	it("runs on Node.js: grows a string held alone in place, as `push_str` does", () => {
		const live = heap.liveBlocks();
		const head = make("a");
		const space = make(" ");
		const tail = make("b ");
		const text = strings.stringConcat(head, space);
		// A 2-unit string's 16-byte block has room for 2 more: `+=` writes after it.
		const grown = strings.stringAppend(text, tail);
		expect(grown).toBe(text);
		expect(read(grown)).toBe("a b ");
		// A string held twice is copied, and the reference given up released.
		strings.stringRetain(grown);
		const copied = strings.stringAppend(grown, grown);
		expect(copied).not.toBe(grown);
		expect([read(copied), read(grown)]).toEqual(["a b a b ", "a b "]);
		// A wide unit does not fit a one-byte string's units: it is copied too.
		const wide = make("\u2192");
		const widened = strings.stringAppend(grown, wide);
		expect(read(widened)).toBe("a b \u2192");
		for (const done of [head, space, tail, copied, wide, widened]) {
			strings.stringRelease(done);
		}
		expect(heap.liveBlocks()).toBe(live);
	});

	it("runs on Node.js: one unit below 256 is one shared string, never freed", () => {
		const text = make("ab\u00ff\u2192");
		const live = heap.liveBlocks();
		const first = strings.stringSlice(text, 0, 1);
		expect(strings.stringSlice(text, 0, 1)).toBe(first);
		expect(strings.stringCharAt(text, 0)).toBe(first);
		expect(strings.stringFromCharCode(97)).toBe(first);
		expect(read(strings.stringFromCharCode(0xff))).toBe("\u00ff");
		strings.stringRelease(first);
		expect(read(first)).toBe("a");
		// Past 255 each is a string of its own.
		const arrow = strings.stringCharAt(text, 3);
		expect(read(arrow)).toBe("\u2192");
		strings.stringRelease(arrow);
		expect(heap.liveBlocks()).toBe(live);
		strings.stringRelease(text);
	});

	it("runs on Node.js as String.prototype does, and frees each string once", () => {
		const live = heap.liveBlocks();
		const narrow = make("caf\u00e9");
		const wide = make("\u2192ok");
		const joined = strings.stringConcat(narrow, wide);
		expect(read(joined)).toBe("caf\u00e9\u2192ok");
		const slice = strings.stringSlice(joined, -3, strings.TO_END);
		expect(read(slice)).toBe("\u2192ok");
		const empty = strings.stringSlice(joined, 4, 2);
		expect(read(empty)).toBe("");
		expect(strings.stringIndexOf(joined, slice, -5)).toBe(4);
		const arrow = make("\u2192");
		const letter = make("f");
		expect([
			strings.stringIndexOf(joined, arrow, 0),
			strings.stringIndexOf(slice, arrow, 1),
			strings.stringIndexOf(narrow, letter, 0),
			strings.stringIndexOf(narrow, letter, 3),
			strings.stringIndexOf(narrow, arrow, 0),
			strings.stringIndexOf(narrow, letter, 9)
		]).toEqual([4, -1, 2, -1, -1, -1]);
		strings.stringRelease(arrow);
		strings.stringRelease(letter);
		expect(strings.stringIndexOf(joined, narrow, 1)).toBe(-1);
		expect(strings.stringEquals(slice, make("\u2192ok"))).toBe(true);
		expect(strings.stringEquals(slice, make("\u2192no"))).toBe(false);
		expect(strings.stringEquals(slice, narrow)).toBe(false);
		expect(strings.stringEquals(slice, slice)).toBe(true);
		// At the length it reads 0, as a `NaN` compared to a code; past it, a trap.
		expect(strings.stringCharCodeAt(slice, 3)).toBe(0);
		expect(() => strings.stringCharCodeAt(slice, 4)).toThrow("unreachable");
		strings.stringRetain(slice);
		strings.stringRelease(slice);
		expect(read(slice)).toBe("\u2192ok");
		strings.stringRelease(0);
		const doubled = strings.stringConcat(narrow, narrow);
		expect(read(doubled)).toBe("caf\u00e9caf\u00e9");
		for (const address of [narrow, wide, joined, slice, empty, doubled]) {
			strings.stringRelease(address);
		}
		// The two strings made only to compare are left; everything released is gone.
		expect(heap.liveBlocks() - live).toBe(2);
	});
});

describe("ironclad/arrays", () => {
	const arrays = require("../../../tooling/ironclad/arrays");
	const memory = require("../../../tooling/ironclad/memory");
	const heap = require("../../../tooling/ironclad/heap");

	it("runs on Node.js: grows by doubling, checks bounds, pops, and frees its blocks", () => {
		const live = heap.liveBlocks();
		const list = arrays.arrayNew(4);
		for (let i = 0; i < 10; i++)
			memory.store32(arrays.arrayPush(list, 4), i * i);
		expect(arrays.arrayLength(list)).toBe(10);
		expect(memory.load32(arrays.arraySlot(list, 7, 4))).toBe(49);
		expect(() => arrays.arraySlot(list, 10, 4)).toThrow("unreachable");
		expect(() => arrays.arraySlot(list, -1, 4)).toThrow("unreachable");
		expect(memory.load32(arrays.arrayPop(list, 4))).toBe(81);
		expect(arrays.arrayLength(list)).toBe(9);
		const empty = arrays.arrayNew(8);
		expect(() => arrays.arrayPop(empty, 8)).toThrow("unreachable");
		arrays.arrayFree(list);
		arrays.arrayFree(empty);
		arrays.arrayFree(0);
		expect(heap.liveBlocks()).toBe(live);
	});

	it("runs on Node.js: removes and adds items as splice does, start and count clamped", () => {
		const live = heap.liveBlocks();
		/** @type {[number, number, number[]][]} */
		const cases = [
			[1, 2, []],
			[-2, 1, []],
			[-9, 2, []],
			[4, 9, []],
			[9, 1, []],
			[2, -1, []],
			[1, 0, [7]],
			[1, 1, [7, 8, 9]],
			[-1, 0, [7, 8, 9, 20, 21]],
			[0, 4, [7]],
			[0, 0, [1, 2, 3, 4, 5, 6, 7, 8, 9, 20, 21, 22, 23, 24, 25]]
		];
		for (const slot of [4, 8]) {
			for (const [start, count, added] of cases) {
				const list = arrays.arrayNew(slot);
				const expected = [10, 11, 12, 13, 14, 15];
				for (const item of expected) {
					memory.store32(arrays.arrayPush(list, slot), item);
				}
				expected.splice(start, count, ...added);
				const opened = arrays.arraySplice(list, start, count, added.length);
				for (const [i, item] of added.entries()) {
					memory.store32(opened + i * slot, item);
				}
				/** @type {number[]} */
				const actual = [];
				for (let i = 0; i < arrays.arrayLength(list); i++) {
					actual.push(memory.load32(arrays.arraySlot(list, i, slot)));
				}
				expect(actual).toEqual(expected);
				arrays.arrayFree(list);
			}
		}
		expect(heap.liveBlocks()).toBe(live);
	});

	it("stops the program when the heap has no room for an array's items", () => {
		jest.isolateModules(() => {
			const real = jest.requireActual("../../../tooling/ironclad/heap");
			let left = 1;
			jest.doMock("../../../tooling/ironclad/heap", () => ({
				...real,
				allocate: (/** @type {number} */ size) =>
					left-- > 0 ? real.allocate(size) : 0
			}));
			const isolated = require("../../../tooling/ironclad/arrays");
			const list = isolated.arrayNew(4);
			expect(() => isolated.arrayPush(list, 4)).toThrow("unreachable");
		});
		jest.unmock("../../../tooling/ironclad/heap");
	});
});

describe("ironclad/regexps", () => {
	const fs = require("fs");
	const path = require("path");
	const regexps_ = require("../../../tooling/ironclad/regexps");
	const { regexpMatch } = regexps_;
	const {
		RegExpRefusal,
		regexpProgram
	} = require("../../../tooling/ironclad/regexp-program");
	const memory = require("../../../tooling/ironclad/memory");
	const heap = require("../../../tooling/ironclad/heap");
	const javascript = require("../../../lib/javascript/syntax");

	/**
	 * @param {RegExpExecArray} found a match of a regular expression with the `d` flag
	 * @returns {number[]} each capture's start and end, `-1` for one that did not take part
	 */
	const indicesOf = (found) =>
		/** @type {RegExpExecArray & { indices: ([number, number] | undefined)[] }} */ (
			found
		).indices.flatMap((pair) => (pair === undefined ? [-1, -1] : pair));

	/**
	 * @param {number[]} words a program
	 * @returns {number} where it is in memory
	 */
	const place = (words) => {
		const at = heap.allocate(words.length * 4);
		for (let i = 0; i < words.length; i++) memory.store32(at + i * 4, words[i]);
		return at;
	};

	it("runs on Node.js as RegExp does: every regular expression of the syntax layers, captures included", () => {
		const root = path.join(__dirname, "../../../lib");
		// Each language's syntax layer, its plugins too.
		const files = ["css", "html", "javascript"].flatMap((lang) =>
			fs
				.readdirSync(path.join(root, lang))
				.filter((name) => /^syntax-.+\.js$/.test(name))
				.sort()
				.map((name) => path.join(root, lang, name))
		);
		/** @type {RegExp[]} */
		const regexps = [];
		/** @type {string[]} */
		const sources = [];
		for (const file of files) {
			const source = fs.readFileSync(file, "utf8");
			sources.push(source);
			new javascript.SourceProcessor()
				.use({
					[javascript.parser.NodeType.Literal]: (site) => {
						const value = site.value(site.node);
						if (value instanceof RegExp) regexps.push(value);
					}
				})
				.process(source, { sourceType: "script" });
		}
		const corpus = sources.join("\n");
		let seed = 1;
		/**
		 * @param {number} below a bound
		 * @returns {number} a pseudo-random integer under it, the same each run
		 */
		const next = (below) => {
			seed = (seed * 1103515245 + 12345) & 0x7fffffff;
			return seed % below;
		};
		/** @type {string[]} */
		const differing = [];
		let refused = 0;
		for (const regexp of regexps) {
			/** @type {number[]} */
			let words;
			try {
				words = regexpProgram(regexp.source, regexp.flags);
			} catch (err) {
				if (!(err instanceof RegExpRefusal)) throw err;
				refused++;
				continue;
			}
			const program = place(words);
			const alphabet = [
				...regexp.source.replace(/\\./g, ""),
				..."aZ09 _-.\n\t\u00e9\u0130\u212a\u{1d400}"
			];
			/** @type {string[]} */
			const texts = [];
			for (let i = 0; i < 8; i++) {
				let text = "";
				for (let j = next(12); j > 0; j--)
					text += alphabet[next(alphabet.length)];
				texts.push(text);
			}
			for (let i = 0; i < 4; i++) {
				const start = next(corpus.length - 80);
				texts.push(corpus.slice(start, start + next(80)));
			}
			const flags = regexp.flags.replace(/[gy]/g, "");
			for (const text of texts) {
				for (const start of [0, 2]) {
					for (const sticky of [false, true]) {
						const native = new RegExp(
							regexp.source,
							`${flags}d${sticky ? "y" : "g"}`
						);
						native.lastIndex = start;
						const found = native.exec(text);
						const expected = found === null ? [-1, -1] : indicesOf(found);
						const slots = Array.from(regexpMatch(program, text, start, sticky));
						const actual = slots[0] === -1 ? [-1, -1] : slots;
						if (JSON.stringify(actual) !== JSON.stringify(expected)) {
							differing.push(
								`${regexp} ${JSON.stringify(text)} ${start} ${sticky}`
							);
						}
					}
				}
			}
			heap.release(program);
		}
		expect(differing).toEqual([]);
		expect(regexps.length).toBeGreaterThan(600);
		expect(refused).toBe(0);
	});

	// cspell:ignore aaab aaac abcb alet axxb
	it("runs each instruction's ways as RegExp does", () => {
		/** @type {[RegExp, string[]][]} */
		const cases = [
			[/a.$/, ["a", "a\n", "ab", "a\u2028"]],
			[/(?=(a+))a\1?c|(?=(b))bb/, ["aac", "aaac", "abb", "bb", "b"]],
			[/(a)?b\1/, ["b", "ab", "aba", "abab", "abac"]],
			[/(ab)\1/, ["aba", "abab"]],
			[/(?!a*b)\w+/, ["aab", "aac", "c"]],
			[/(?!(a)b)\w/, ["ab", "ac"]],
			[/a{1,3}?b|x{2,4}/, ["aaab", "ab", "xxxxx"]],
			[/[\D\S][^\W]/i, ["9a", " K", "\u017f1"]],
			[/(?<=(a)b)c|(?<!\d)x/, ["abc", "1x", "ax", "bc"]],
			[
				/(?<=(\w)\1)z|(?<=a.)q|(?<=[ab]|^)w/,
				["aaz", "abz", "a\nq", "axq", "bw", "w"]
			],
			[
				/^.$|\p{L}{2}|\P{L}\u{1F600}/u,
				["\u{1d400}", "\u00e9t", "1\u{1F600}", "a", "\n"]
			],
			[/(?<=\1(\w))z/, ["aaz", "abz"]],
			[/[^\d\p{Lu}]\D/u, ["\u{1d400}x", "Ax", "11"]],
			[/(a)\1|(\u00e9)\2|(1)\3/i, ["aA", "\u00e9\u00c9", "11", "1x"]]
		];
		/** @type {string[]} */
		const differing = [];
		for (const [regexp, texts] of cases) {
			const program = place(regexpProgram(regexp.source, regexp.flags));
			for (const text of texts) {
				const native = new RegExp(regexp.source, `${regexp.flags}dg`);
				const found = native.exec(text);
				const expected = found === null ? [-1, -1] : indicesOf(found);
				const slots = Array.from(regexpMatch(program, text, 0, false));
				const actual = slots[0] === -1 ? [-1, -1] : slots;
				if (JSON.stringify(actual) !== JSON.stringify(expected)) {
					differing.push(`${regexp} ${JSON.stringify(text)}`);
				}
			}
			heap.release(program);
		}
		expect(differing).toEqual([]);
		expect(() => regexpProgram("(?<a>x)|(?<a>y)\\k<a>", "")).toThrow(
			"a backreference to a name two groups share is not supported yet"
		);
	});

	it("replaces, splits and finds every match as String.prototype does, on Node.js", () => {
		const root = path.join(__dirname, "../../../lib");
		/** @type {RegExp[]} */
		const regexps = [];
		for (const file of ["css", "html"].flatMap((lang) =>
			["core", "parser"].map((part) => path.join(lang, `syntax-${part}.js`))
		)) {
			const source = fs.readFileSync(path.join(root, file), "utf8");
			new javascript.SourceProcessor()
				.use({
					[javascript.parser.NodeType.Literal]: (site) => {
						const value = site.value(site.node);
						if (value instanceof RegExp) regexps.push(value);
					}
				})
				.process(source, { sourceType: "script" });
		}
		const texts = ["", "a1 b22;c=3", "  x-y_z ", "url(#a) 10px,20%", "\n\t;"];
		/** @type {string[]} */
		const differing = [];
		let undefinedPieces = 0;
		for (const regexp of regexps) {
			/** @type {number[]} */
			let words;
			try {
				words = regexpProgram(regexp.source, regexp.flags);
			} catch (_err) {
				continue;
			}
			const program = place(words);
			const flags = regexp.flags.replace(/[gy]/g, "");
			for (const text of texts) {
				for (const global of [false, true]) {
					const native = new RegExp(regexp.source, flags + (global ? "g" : ""));
					for (const replacement of ["<$&>", "$1|$2$$", "x$`y$'z", "$0$9$12"]) {
						if (
							text.replace(native, replacement) !==
							regexps_.regexpReplace(program, text, replacement, global, false)
						) {
							differing.push(`replace ${native} ${JSON.stringify(text)}`);
						}
					}
				}
				const all = new RegExp(regexp.source, `${flags}g`);
				if (
					JSON.stringify(text.match(all) || []) !==
					JSON.stringify(regexps_.regexpAll(program, text, false))
				) {
					differing.push(`match ${all} ${JSON.stringify(text)}`);
				}
				for (const limit of [-1, 1]) {
					const pieces = text.split(
						new RegExp(regexp.source, flags),
						limit === -1 ? undefined : limit
					);
					// A group that did not take part is `undefined`, which the matcher refuses.
					if (
						pieces.includes(
							/** @type {string} */ (/** @type {unknown} */ (undefined))
						)
					) {
						undefinedPieces++;
						expect(() => regexps_.regexpSplit(program, text, limit)).toThrow(
							"unreachable"
						);
						continue;
					}
					if (
						JSON.stringify(pieces) !==
						JSON.stringify(regexps_.regexpSplit(program, text, limit))
					) {
						differing.push(`split ${regexp} ${JSON.stringify(text)}`);
					}
				}
			}
			heap.release(program);
		}
		expect(differing).toEqual([]);
		expect(undefinedPieces).toBeGreaterThan(0);
		expect(
			regexps_.regexpSplit(place(regexpProgram(",", "")), "a,b", 0)
		).toEqual([]);
	});

	it("replaces and splits as String.prototype does at the patterns' edges", () => {
		/** @type {[RegExp, string, string][]} */
		const replaced = [
			[/(a)/, "bab", "$x$"],
			[/(a)(b)(c)(d)(e)(f)(g)(h)(i)(j)(k)/, "abcdefghijk!", "[$11|$10|$1]"]
		];
		for (const [regexp, text, replacement] of replaced) {
			const program = place(regexpProgram(regexp.source, regexp.flags));
			expect(
				regexps_.regexpReplace(program, text, replacement, false, false)
			).toBe(text.replace(regexp, replacement));
			heap.release(program);
		}
		const program = place(regexpProgram("(,)", ""));
		expect(regexps_.regexpSplit(program, "a,b,c", 2)).toEqual(
			"a,b,c".split(/(,)/, 2)
		);
		heap.release(program);
		// Under `u`, an empty match moves on by a code point: a pair is never split.
		const points = place(regexpProgram("x*", "u"));
		const text = "a\u{1F600}b";
		expect(regexps_.regexpReplace(points, text, "-", true, false)).toBe(
			text.replace(/x*/gu, "-")
		);
		/**
		 * @param {string} whole the text
		 * @param {Int32Array} slots a match's slots
		 * @returns {string} the match in brackets
		 */
		const bracket = (whole, slots) => `[${whole.slice(slots[0], slots[1])}]`;
		expect(regexps_.regexpReplaceWith(points, text, bracket, true, false)).toBe(
			text.replace(/x*/gu, (match) => `[${match}]`)
		);
		expect(
			regexps_.regexpReplaceWith(points, text, bracket, false, false)
		).toBe(text.replace(/x*/u, (match) => `[${match}]`));
		const letters = place(regexpProgram("b", "g"));
		for (const subject of ["abcb", "none"]) {
			expect(
				regexps_.regexpReplaceWith(letters, subject, bracket, true, false)
			).toBe(subject.replace(/b/g, (match) => `[${match}]`));
		}
		heap.release(letters);
		expect(regexps_.regexpAll(points, text, false)).toEqual(text.match(/x*/gu));
		expect(regexps_.regexpSplit(points, text, -1)).toEqual(text.split(/x*/u));
		heap.release(points);
	});

	it("folds `new RegExp` when compiling, as Node.js loads the file, and finds what only it reads", () => {
		const {
			foldConstants
		} = require("../../../tooling/ironclad/regexp-program");
		const filename = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/made-regexps.js"
		);
		const { regexps, compileTimeOnly } = foldConstants(
			fs.readFileSync(filename, "utf8"),
			filename
		);
		expect(String(regexps.get("KEYWORD"))).toBe("/^(?:let|const|var)\\b/i");
		expect([...compileTimeOnly].sort()).toEqual([
			"KEYWORDS",
			"NAMES",
			"UNITS",
			"anyCase"
		]);
		// A constant two folds read, a whole module imported, one kept for what runs and
		// what it reads, a destructured one, and code that runs.
		const shared = foldConstants(
			[
				'const words = require("./made-regexps-words");',
				'const A = "a";',
				"const B = A + words.KEYWORDS[0];",
				"const ONE = new RegExp(B);",
				'const TWO = new RegExp(B + "!");',
				"const { length } = B;",
				"function runs() { return B + length; }"
			].join("\n"),
			filename
		);
		expect([...shared.regexps.values()].map(String)).toEqual([
			"/alet/",
			"/alet!/"
		]);
		// What runs reads `B`, so `A` and the import it reads are kept too.
		expect([...shared.compileTimeOnly]).toEqual([]);
	});

	it("stops at an instruction it does not know", () => {
		const program = place([2, 0, 0, 0, 99]);
		expect(() => regexpMatch(program, "a", 0, false)).toThrow("unreachable");
		heap.release(program);
	});
});

describe("ironclad/matches", () => {
	const matches = require("../../../tooling/ironclad/matches");
	const strings = require("../../../tooling/ironclad/strings");
	const memory = require("../../../tooling/ironclad/memory");
	const heap = require("../../../tooling/ironclad/heap");

	it("runs on Node.js: reads a match's groups, index and length, and frees it once", () => {
		const live = heap.liveBlocks();
		const text = strings.stringNew(4, 1);
		for (let i = 0; i < 4; i++) {
			memory.store8(text + strings.CHARACTERS + i, "a=1;".charCodeAt(i));
		}
		/**
		 * @param {number[]} values capture slots
		 * @returns {number} them as an `Int32Array` lays them out
		 */
		const slots = (values) => {
			const at = heap.allocate(4 + values.length * 4);
			memory.store32(at, values.length);
			for (let i = 0; i < values.length; i++) {
				memory.store32(at + 4 + i * 4, values[i]);
			}
			return at;
		};
		expect(matches.matchNew(text, slots([-1, -1]))).toBe(0);
		const match = matches.matchNew(text, slots([0, 3, 2, 3, -1, -1]));
		strings.stringRelease(text);
		expect([
			matches.matchIndex(match),
			matches.matchLength(match),
			matches.matchHas(match, 1),
			matches.matchHas(match, 2),
			matches.matchHas(match, 3),
			matches.matchHas(match, -1)
		]).toEqual([0, 3, true, false, false, false]);
		const group = matches.matchGroup(match, 1);
		expect(strings.stringLength(group)).toBe(1);
		expect(strings.stringCharCodeAt(group, 0)).toBe(49);
		strings.stringRelease(group);
		expect(() => matches.matchGroup(match, 2)).toThrow("unreachable");
		matches.matchFree(match);
		matches.matchFree(0);
		expect(heap.liveBlocks()).toBe(live);
	});

	it("stops the program when the heap has no room for a match", () => {
		jest.isolateModules(() => {
			const real = jest.requireActual("../../../tooling/ironclad/heap");
			jest.doMock("../../../tooling/ironclad/heap", () => ({
				...real,
				allocate: () => 0
			}));
			const isolated = require("../../../tooling/ironclad/matches");
			// A fresh memory reads `0`, not `-1`, as a found match's start.
			expect(() => isolated.matchNew(0, 64)).toThrow("unreachable");
		});
		jest.unmock("../../../tooling/ironclad/heap");
	});
});

describe("ironclad/numerals", () => {
	const numerals = require("../../../tooling/ironclad/numerals");
	const strings = require("../../../tooling/ironclad/strings");
	const memory = require("../../../tooling/ironclad/memory");

	/**
	 * @param {string} text a JavaScript string
	 * @returns {number} it in linear memory, two bytes a unit
	 */
	const made = (text) => {
		const address = strings.stringNew(text.length, 2);
		for (let i = 0; i < text.length; i++) {
			memory.store16(address + strings.CHARACTERS + i * 2, text.charCodeAt(i));
		}
		return address;
	};

	/**
	 * @param {number} address a string the runtime made
	 * @returns {string} it, released
	 */
	const taken = (address) => {
		let text = "";
		for (let i = 0; i < strings.stringLength(address); i++) {
			text += String.fromCharCode(strings.stringCharCodeAt(address, i));
		}
		strings.stringRelease(address);
		return text;
	};

	/**
	 * @param {number} seed where the sequence starts
	 * @returns {() => number} each next 32-bit number of a fixed sequence
	 */
	const sequence = (seed) => {
		let state = seed;
		return () => (state = (Math.imul(state, 1103515245) + 12345) >>> 0);
	};

	it("runs on Node.js: writes doubles as String, toFixed and toPrecision do, and integers", () => {
		const next = sequence(3);
		const bits = new Float64Array(1);
		const words = new Uint32Array(bits.buffer);
		const values = [0, -0, 0.5, 9.995, 1e21, 5e-324, Number.MAX_VALUE, 2 ** 53];
		values.push(
			Number.NaN,
			Infinity,
			-Infinity,
			1e-7,
			0.000001,
			123e-20,
			1e20 + 1
		);
		for (let i = 0; i < 3000; i++) {
			words[0] = next();
			words[1] = next();
			if (Number.isFinite(bits[0])) values.push(bits[0]);
			values.push((next() % 1000) * 10 ** ((next() % 40) - 20));
		}
		/** @type {string[]} */
		const wrong = [];
		for (const value of values) {
			const shortest = taken(numerals.stringFromNumber(value));
			if (shortest !== String(value))
				wrong.push(`String(${value}): ${shortest}`);
			for (const digits of [0, 1, 3, 20, 100]) {
				if (Math.abs(value) < 1e25 || Number.isNaN(value)) {
					const fixed = taken(numerals.stringFixed(value, digits));
					if (fixed !== value.toFixed(digits)) {
						wrong.push(`${value}.toFixed(${digits}): ${fixed}`);
					}
				}
				const precise = taken(numerals.stringPrecision(value, digits || 1));
				if (precise !== value.toPrecision(digits || 1)) {
					wrong.push(`${value}.toPrecision(${digits || 1}): ${precise}`);
				}
			}
		}
		for (const value of [
			0,
			-1,
			42,
			BigInt("-9223372036854775808"),
			BigInt("9223372036854775807")
		]) {
			const written = taken(numerals.stringFromInteger(BigInt(value)));
			if (written !== String(value)) wrong.push(`${value}: ${written}`);
		}
		expect(wrong).toEqual([]);
	});

	it("runs on Node.js: reads text as Number, parseFloat and parseInt do", () => {
		const next = sequence(5);
		const bits = new Float64Array(1);
		const words = new Uint32Array(bits.buffer);
		const texts = ["", " ", "-0", ".", ".5", "1.", "1e", "1e+", "1e-", "1E3"];
		texts.push(
			"0x1F",
			"0X1f",
			"0o17",
			"0b101",
			"0b2",
			"0x",
			"-0x1",
			"Infinity"
		);
		texts.push(
			"-Infinity",
			"+Infinity",
			"Infinite",
			"12abc",
			" 12 ",
			"\u3000-7\ufeff"
		);
		texts.push(
			"1.8e308",
			"1.7976931348623158e308",
			"4.9e-324",
			"2.4703282292062327e-324"
		);
		texts.push(
			"2.4703282292062328e-324",
			"9007199254740993",
			"1e-400",
			"1e99999999"
		);
		texts.push(
			"1".repeat(800),
			`1${"0".repeat(800)}`,
			`${"9".repeat(790)}e-500`
		);
		texts.push(
			`0.${"0".repeat(300)}1`,
			"2.2250738585072011e-308",
			"0.1",
			"100"
		);
		texts.push(
			"0x3fffffffffffff",
			"0x00ff",
			"0x00",
			"0x1g",
			"0b0111",
			"0o0777"
		);
		texts.push(`1.${"1".repeat(800)}`, `0.${"3".repeat(900)}e5`);
		for (let i = 0; i < 3000; i++) {
			words[0] = next();
			words[1] = next();
			if (Number.isFinite(bits[0])) {
				texts.push(String(bits[0]), bits[0].toExponential(next() % 25));
			}
			texts.push(`${next()}${next()}.${next()}e${(next() % 700) - 350}`);
		}
		/** @type {string[]} */
		const wrong = [];
		for (const text of texts) {
			const number = numerals.stringToNumber(made(text));
			if (!Object.is(number, Number(text))) wrong.push(`Number(${text})`);
			const float = numerals.parseDecimal(made(text));
			if (!Object.is(float, Number.parseFloat(text))) {
				wrong.push(`parseFloat(${text})`);
			}
			for (const radix of [0, 10, 16, 36, 1, 37]) {
				const integer = numerals.parseInteger(made(text), radix);
				if (!Object.is(integer, Number.parseInt(text, radix || undefined))) {
					wrong.push(`parseInt(${text}, ${radix})`);
				}
			}
		}
		expect(wrong).toEqual([]);
	});
});

describe("ironclad/maps", () => {
	const maps = require("../../../tooling/ironclad/maps");
	const strings = require("../../../tooling/ironclad/strings");
	const memory = require("../../../tooling/ironclad/memory");
	const heap = require("../../../tooling/ironclad/heap");

	/**
	 * @param {string} text the characters
	 * @param {number} width bytes per character, 1 or 2
	 * @returns {number} a new string of that width
	 */
	const stringOf = (text, width) => {
		const address = strings.stringNew(text.length, width);
		for (let i = 0; i < text.length; i++) {
			if (width === 1) {
				memory.store8(address + strings.CHARACTERS + i, text.charCodeAt(i));
			} else {
				memory.store16(
					address + strings.CHARACTERS + i * 2,
					text.charCodeAt(i)
				);
			}
		}
		return address;
	};

	it("runs on Node.js: keeps insertion order across growth and removals, and frees its blocks", () => {
		const live = heap.liveBlocks();
		const map = maps.mapNew(4, maps.BITS);
		expect(maps.mapFind(map, 1, 0)).toBe(0);
		maps.mapFree(maps.mapNew(0, maps.BITS));
		maps.mapFree(0);
		for (let i = 0; i < 20; i++) {
			memory.store32(
				maps.mapAdd(map, i, i & 1, maps.mapHash(map, i, i & 1)) + maps.VALUE,
				i * 10
			);
		}
		for (let i = 0; i < 20; i += 3)
			expect(maps.mapRemove(map, i, i & 1)).not.toBe(0);
		expect(maps.mapRemove(map, 0, 0)).toBe(0);
		expect(maps.mapFind(map, 1, 0)).toBe(0);
		memory.store32(
			maps.mapAdd(map, 100, 0, maps.mapHash(map, 100, 0)) + maps.VALUE,
			1000
		);
		/** @type {number[]} */
		const order = [];
		for (let i = 0; i < maps.mapUsed(map); i++) {
			const entry = maps.mapEntryAt(map, i);
			if (entry !== 0) order.push(memory.load32(entry + maps.VALUE));
		}
		expect(order).toEqual([
			10, 20, 40, 50, 70, 80, 100, 110, 130, 140, 160, 170, 190, 1000
		]);
		expect(maps.mapSize(map)).toBe(14);
		expect(memory.load32(maps.mapGet(map, 5, 1))).toBe(50);
		expect(() => maps.mapGet(map, 3, 1)).toThrow("unreachable");
		maps.mapClear(map);
		expect(maps.mapSize(map)).toBe(0);
		expect(maps.mapFind(map, 5, 1)).toBe(0);
		maps.mapFree(map);
		expect(heap.liveBlocks()).toBe(live);
	});

	it("runs on Node.js: finds a string key by its characters, whatever its width", () => {
		const live = heap.liveBlocks();
		const narrow = stringOf("key", 1);
		const wide = stringOf("key", 2);
		const other = stringOf("kez", 1);
		expect(strings.stringHash(narrow)).toBe(strings.stringHash(wide));
		const map = maps.mapNew(0, maps.STRING);
		maps.mapAdd(map, narrow, 0, maps.mapHash(map, narrow, 0));
		expect(maps.mapFind(map, wide, 0)).not.toBe(0);
		expect(maps.mapFind(map, other, 0)).toBe(0);
		maps.mapFree(map);
		for (const text of [narrow, wide, other]) strings.stringRelease(text);
		expect(heap.liveBlocks()).toBe(live);
	});
});

describe("ironclad/runtime linking", () => {
	const fs = require("fs");
	const path = require("path");
	const { compile, instantiate } = require("../../../tooling/ironclad/compile");

	const STRINGS = path.join(__dirname, "../../../tooling/ironclad/strings.js");
	const FILE = path.join(
		__dirname,
		"../../fixtures/ironclad-programs/first-code.js"
	);
	const FIRST_CODE = fs.readFileSync(FILE, "utf8");

	/**
	 * @returns {Promise<number>} what the compiled `firstCode("a")` gives
	 */
	const run = async () => {
		const compiled = instantiate(
			await compile(FIRST_CODE, "first-code.js", FILE)
		);
		return /** @type {(text: string) => number} */ (compiled.firstCode)("a");
	};

	afterEach(() => {
		jest.restoreAllMocks();
	});

	it("maps a module's code back to the lines of its statements, for a profiler", async () => {
		const { sourceMap } = await compile(FIRST_CODE, "first-code.js", FILE, {
			sourceMap: true
		});
		const map = JSON.parse(/** @type {string} */ (sourceMap));
		expect(map.sources).toContain(FILE);
		expect(map.mappings.length).toBeGreaterThan(0);
		expect(
			(await compile(FIRST_CODE, "first-code.js", FILE)).sourceMap
		).toBeUndefined();
	});

	it("links only the runtime functions a program reaches", async () => {
		const { functions } = await compile(FIRST_CODE, "first-code.js", FILE);
		// `unitAt` and `stringCharCodeAt` are reached too, then inlined by Binaryen.
		expect(
			functions.filter((name) => name.startsWith("ironclad.strings."))
		).toEqual(["ironclad.strings.stringNew", "ironclad.strings.stringRelease"]);
		expect(functions.some((name) => name.startsWith("ironclad.maps."))).toBe(
			false
		);
	});

	it("refuses top-level code in a runtime file", async () => {
		const ARRAYS = path.join(__dirname, "../../../tooling/ironclad/arrays.js");
		const LISTS = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/lists.js"
		);
		const readFileSync = fs.readFileSync;
		const changed = `${readFileSync(ARRAYS, "utf8")}\narrayNew(4);\n`;
		jest
			.spyOn(fs, "readFileSync")
			.mockImplementation((file, options) =>
				file === ARRAYS ? changed : readFileSync(file, options)
			);
		await expect(
			compile(readFileSync(LISTS, "utf8"), "lists.js", LISTS)
		).rejects.toThrow(
			`arrays.js:${changed.split("\n").length - 1}:1: ExpressionStatement is not supported yet`
		);
	});

	it("checks a runtime file again once its source changes", async () => {
		expect(await run()).toBe(97);
		const readFileSync = fs.readFileSync;
		const changed = readFileSync(STRINGS, "utf8").replace(
			"	if (index >>> 0 < length >>> 0) return unitAt(text, index);\n",
			"	if (index >>> 0 < length >>> 0) return unitAt(text, index) + 1;\n"
		);
		jest
			.spyOn(fs, "readFileSync")
			.mockImplementation((file, options) =>
				file === STRINGS ? changed : readFileSync(file, options)
			);
		expect(await run()).toBe(98);
		jest.restoreAllMocks();
		expect(await run()).toBe(97);
	});
});

describe("ironclad/HTML tokenizer", () => {
	const fs = require("fs");
	const path = require("path");
	const util = require("util");
	const { fixture } = require("../../helpers/fixture");
	const { compile, instantiate } = require("../../../tooling/ironclad/compile");

	const FILE = path.join(__dirname, "../../../lib/html/syntax-tokenizer.js");

	/**
	 * @param {unknown[][]} log where each token goes
	 * @returns {import("../../../lib/html/syntax-tokenizer").HtmlTokenCallbacks} callbacks recording each token, as a tree builder would get it
	 */
	const recording = (log) => ({
		openTag: (input, start, end, nameStart, nameEnd, selfClosing) => {
			log.push(["openTag", start, end, nameStart, nameEnd, selfClosing]);
			return end;
		},
		closeTag: (input, start, end, nameStart, nameEnd) => {
			log.push(["closeTag", start, end, nameStart, nameEnd]);
			return end;
		},
		text: (input, start, end) => {
			log.push(["text", input.slice(start, end)]);
			return end;
		},
		comment: (input, start, end, dataStart, dataEnd) => {
			log.push(["comment", start, end, dataStart, dataEnd]);
			return end;
		},
		doctype: (input, start, end, ...rest) => {
			log.push(["doctype", start, end, ...rest]);
			return end;
		},
		parseError: (input, code, start, end, severity) => {
			log.push(["parseError", code, start, end, severity]);
		}
	});

	it("compiles the whole file, keeping its table, enum and class inside, and tokenizes every HTML and XML fixture as Node.js does", async () => {
		const compiled = await compile(
			fs.readFileSync(FILE, "utf8"),
			"syntax-tokenizer.js",
			FILE
		);
		expect(compiled.unexported.map(({ name }) => name)).toEqual([
			"HTML_ENTITIES",
			"Quote",
			"Tokenizer"
		]);
		const wasm = instantiate(compiled);
		const javascript = require(FILE);
		const live = wasm["ironclad.liveBlocks"]();
		/** @type {string[]} */
		const differing = [];
		for (const [lang, run] of /** @type {const} */ ([
			["html", "tokenize"],
			["xml", "tokenizeXml"]
		])) {
			const root = path.join(__dirname, "../../fixtures", lang);
			for (const name of fs.readdirSync(root)) {
				if (!fs.existsSync(path.join(root, name, `index.${lang}`))) continue;
				const source = fixture(lang, name);
				/** @type {unknown[][]} */
				const expected = [];
				/** @type {unknown[][]} */
				const actual = [];
				const ended = javascript[run](source, 0, recording(expected));
				if (
					!util.isDeepStrictEqual(
						[wasm[run](source, 0, recording(actual)), actual],
						[ended, expected]
					)
				) {
					differing.push(`${lang}/${name}`);
				}
			}
		}
		expect(differing).toEqual([]);
		expect(wasm["ironclad.liveBlocks"]()).toBe(live);
	});

	it("gives every HTML and XML fixture Node.js's checksum, tokenizing it inside WebAssembly with a consumer in the subset", async () => {
		const consumer = path.join(
			__dirname,
			"../../fixtures/ironclad-programs/html-checksum.js"
		);
		// The consumer requires the tokenizer: both files link into one module.
		const source = fs.readFileSync(consumer, "utf8");
		const javascript = require(consumer);
		const wasm = instantiate(
			await compile(source, "html-checksum.js", consumer)
		);
		const live = wasm["ironclad.liveBlocks"]();
		/** @type {string[]} */
		const differing = [];
		for (const [lang, run] of /** @type {const} */ ([
			["html", "checksum"],
			["xml", "checksumXml"]
		])) {
			const root = path.join(__dirname, "../../fixtures", lang);
			for (const name of fs.readdirSync(root)) {
				if (!fs.existsSync(path.join(root, name, `index.${lang}`))) continue;
				const source = fixture(lang, name);
				if (wasm[run](source) !== javascript[run](source)) {
					differing.push(`${lang}/${name}`);
				}
			}
		}
		expect(differing).toEqual([]);
		expect(wasm["ironclad.liveBlocks"]()).toBe(live);
	}, 60000);

	it("refuses to hand on a module Binaryen finds invalid", async () => {
		const { default: binaryen } = await import("binaryen");
		const { Module } = binaryen;
		const create = jest.spyOn(binaryen, "Module").mockImplementation(() => {
			const module = new Module();
			module.validate = () => 0;
			return module;
		});
		try {
			await expect(
				compile(fs.readFileSync(FILE, "utf8"), "syntax-tokenizer.js", FILE)
			).rejects.toThrow(
				"syntax-tokenizer.js: ironclad built an invalid module"
			);
		} finally {
			create.mockRestore();
		}
	});
});
