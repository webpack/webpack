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
	// A trailing `// freed` or `// kept` states what the collector must do with
	// every allocation on that line.
	const EXPECTATION_REGEXP = /\/\/ (freed|kept)\s*$/;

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

	for (const name of fs.readdirSync(FIXTURES).sort()) {
		it(name.replace(/\.js$/, ""), async () => {
			const lines = fs
				.readFileSync(path.join(FIXTURES, name), "utf8")
				.split("\n");
			const fixture = load(name);
			try {
				await fixture.run();
				await ironcladRuntime.settle();
				const sites = ironcladRuntime.sites.filter(
					(site) => site.file === name
				);
				let checked = 0;
				for (const [index, line] of lines.entries()) {
					const match = EXPECTATION_REGEXP.exec(line);
					if (!match) continue;
					const onLine = sites.filter((site) => site.line === index + 1);
					expect(onLine.length).toBeGreaterThan(0);
					for (const site of onLine) {
						const where = `${name}:${site.line}:${site.column} ${site.kind}`;
						expect(site.allocated).toBeGreaterThan(0);
						expect({ where, finalized: site.finalized }).toEqual({
							where,
							finalized: match[1] === "freed" ? site.allocated : 0
						});
						checked++;
					}
				}
				expect(checked).toBeGreaterThan(0);
			} finally {
				if (fixture.dispose) fixture.dispose();
			}
		});
	}
});
