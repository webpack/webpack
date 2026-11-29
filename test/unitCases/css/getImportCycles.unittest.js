"use strict";

const getImportCycles = require("../../../lib/css/getImportCycles");

/** @typedef {import("../../../lib/module/Module")} Module */

/**
 * @param {string} name the module name
 * @returns {Module} a stand-in module
 */
const mod = (name) => /** @type {Module} */ (/** @type {unknown} */ ({ name }));

/**
 * A map of bases that counts its reads.
 * @extends {Map<Module, string>}
 */
class CountingMap extends Map {
	constructor() {
		super();
		this.reads = 0;
	}

	/**
	 * @param {Module} key the module
	 * @returns {string | undefined} its base
	 */
	get(key) {
		this.reads++;
		return super.get(key);
	}
}

describe("getImportCycles", () => {
	it("should find an import back to a stylesheet the path started at", () => {
		const a = mod("a");
		const b = mod("b");
		const aPrint = mod("a print");
		const bases = new CountingMap();
		bases.set(a, "a");
		bases.set(b, "b");
		bases.set(aPrint, "a");
		const imports = new Map([
			[a, new Set([b])],
			[b, new Set([aPrint])]
		]);
		const { cycles, all, reached } = getImportCycles([a], imports, bases);
		expect([...cycles]).toEqual([[b, new Set([aPrint])]]);
		expect(all.has(aPrint)).toBe(true);
		expect(reached.has(aPrint)).toBe(false);
	});

	it("should keep no import a route takes after repeating a stylesheet", () => {
		// r -> a, b; a -> y, b; b -> y, x; y -> a screen: every route to
		// `b screen` and `x screen` repeats a stylesheet, one to `a screen` does not
		const names = ["r", "a", "b", "y", "x"];
		/** @type {Record<string, Module>} */
		const m = {};
		const bases = new Map();
		for (const name of names) {
			m[name] = mod(name);
			bases.set(m[name], name);
			if (name !== "r") {
				m[`${name}S`] = mod(`${name} screen`);
				bases.set(m[`${name}S`], name);
			}
		}
		const imports = new Map([
			[m.r, new Set([m.a, m.b])],
			[m.a, new Set([m.y, m.b])],
			[m.b, new Set([m.y, m.x])],
			[m.y, new Set([m.aS])],
			[m.aS, new Set([m.yS, m.bS])],
			[m.bS, new Set([m.yS, m.xS])],
			[m.yS, new Set([m.aS])]
		]);
		const { cycles, reached } = getImportCycles([m.r], imports, bases);
		expect(reached.has(m.aS)).toBe(true);
		expect(reached.has(m.bS)).toBe(false);
		expect(reached.has(m.xS)).toBe(false);
		expect(reached.has(m.yS)).toBe(false);
		expect(cycles.get(m.aS)).toEqual(new Set([m.yS, m.bS]));
		expect(cycles.has(m.y)).toBe(false);
	});

	it("should not walk the graph for each import of a root", () => {
		const root = mod("root");
		const bases = new CountingMap();
		bases.set(root, "root");
		/** @type {Set<Module>} */
		const targets = new Set();
		for (let i = 0; i < 1000; i++) {
			for (const media of ["screen", "print"]) {
				const leaf = mod(`${i} ${media}`);
				bases.set(leaf, `leaf${i}`);
				targets.add(leaf);
			}
		}
		const imports = new Map([[root, targets]]);
		bases.reads = 0;
		const { cycles } = getImportCycles([root], imports, bases);
		expect(cycles.size).toBe(0);
		expect(bases.reads).toBeLessThan(20000);
	});
});
