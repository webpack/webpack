"use strict";

const { WebpackParser } = require("../lib/javascript/syntax");
const instrument = require("../tooling/ironclad/instrument");
const ironcladRuntime = require("../tooling/ironclad/runtime");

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
			WebpackParser.parse(wrap(code), {
				ecmaVersion: "latest",
				sourceType: "script"
			});
		}).not.toThrow();
	});

	it("records the marker written on the allocation or its declaration", () => {
		wrap("const a = /** @move */ {};");
		expect(
			ironcladRuntime.sites[ironcladRuntime.sites.length - 1].declared
		).toBe("move");
		wrap("/** @mut */\nconst b = {};");
		expect(
			ironcladRuntime.sites[ironcladRuntime.sites.length - 1].declared
		).toBe("borrowMut");
		wrap("const c = {};");
		expect(
			ironcladRuntime.sites[ironcladRuntime.sites.length - 1].declared
		).toBe(null);
	});

	it("leaves a file it cannot parse untouched", () => {
		expect(wrap("const = ;")).toBe("const = ;");
	});
});

// What survives is V8's answer (closures share a context there); Bun and Deno
// also run unit tests, and neither collects the way these cases pin down.
const describeOnNode =
	"Bun" in globalThis || "Deno" in globalThis ? describe.skip : describe;

describeOnNode("ironclad/lifetimes", () => {
	const fs = require("fs");
	const path = require("path");
	const vm = require("vm");

	const FIXTURES = path.join(__dirname, "fixtures/ironclad");
	// A trailing tag states, for every allocation on its line, what the collector
	// must do with it, or that the contract check must report it.
	const TAG_REGEXP = /\/\/ (freed|kept|violation)\s*$/;

	/** @typedef {{ run: () => unknown, dispose?: () => void }} Fixture */

	/**
	 * @param {string} name fixture file
	 * @returns {Fixture} its exports, with every allocation tracked
	 */
	const load = (name) => {
		const code = fs.readFileSync(path.join(FIXTURES, name), "utf8");
		const loaded = { exports: /** @type {Fixture} */ ({ run: () => {} }) };
		vm.compileFunction(instrument.transform(code, name), [
			"module",
			"exports",
			"require",
			"__ironclad"
		])(loaded, loaded.exports, require, ironcladRuntime);
		return loaded.exports;
	};

	/**
	 * @param {import("../tooling/ironclad/runtime").Violation[]} found violations
	 * @returns {string[]} one readable line each
	 */
	const describeViolations = (found) =>
		found.map(
			({ site, rule }) =>
				`${site.file}:${site.line}:${site.column} ${site.kind} ${rule}`
		);

	for (const name of fs.readdirSync(FIXTURES).sort()) {
		it(name.replace(/\.js$/, ""), async () => {
			const lines = fs
				.readFileSync(path.join(FIXTURES, name), "utf8")
				.split("\n");
			/** @type {Map<number, string>} */
			const tags = new Map();
			for (const [index, line] of lines.entries()) {
				const match = TAG_REGEXP.exec(line);
				if (match) tags.set(index + 1, match[1]);
			}
			const fixture = load(name);
			let disposed = false;
			try {
				const baseline = ironcladRuntime.checkpoint();
				await fixture.run();
				await ironcladRuntime.settle();
				const sites = ironcladRuntime.sites.filter(
					(site) => site.file === name
				);
				for (const [line, tag] of tags) {
					if (tag === "violation") continue;
					const onLine = sites.filter((site) => site.line === line);
					expect(onLine.length).toBeGreaterThan(0);
					for (const site of onLine) {
						const where = `${name}:${site.line}:${site.column} ${site.kind}`;
						expect(site.allocated).toBeGreaterThan(0);
						expect({ where, finalized: site.finalized }).toEqual({
							where,
							finalized: tag === "freed" ? site.allocated : 0
						});
					}
				}

				// `// kept` acknowledges a survivor, so it is no leak.
				const found = ironcladRuntime
					.violations(baseline, "run")
					.filter(
						({ site, rule }) =>
							site.file === name &&
							!(rule === "leak" && tags.get(site.line) === "kept")
					);
				if (fixture.dispose) {
					fixture.dispose();
					disposed = true;
					await ironcladRuntime.settle();
					for (const violation of ironcladRuntime.violations(
						baseline,
						"dispose"
					)) {
						if (violation.site.file === name) found.push(violation);
					}
				}
				const expected = sites.filter(
					(site) => tags.get(site.line) === "violation"
				);
				expect(describeViolations(found).sort()).toEqual(
					expected
						.map((site) => {
							const match = found.find((violation) => violation.site === site);
							return `${site.file}:${site.line}:${site.column} ${site.kind} ${match ? match.rule : "(none reported)"}`;
						})
						.sort()
				);
				expect(tags.size).toBeGreaterThan(0);
			} finally {
				if (fixture.dispose && !disposed) fixture.dispose();
			}
		});
	}
});
