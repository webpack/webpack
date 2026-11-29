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
