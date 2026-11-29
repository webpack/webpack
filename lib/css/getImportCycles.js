/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import Module from "../module/Module.js" */

/**
 * The `@import`s that are cycles on every path from the roots to their
 * importer: those a browser skips, as an import of a stylesheet a copy of
 * which every such path already passes through.
 * @param {Module[]} roots the stylesheets the paths start at
 * @param {Map<Module, Set<Module>>} imports the stylesheets each one imports
 * @param {Map<Module, string>} bases each stylesheet's identifier without conditions
 * @param {boolean=} everyImport check imports of a stylesheet with no other copy too, which only end a cycle through the same copy
 * @returns {{ cycles: Map<Module, Set<Module>>, all: Set<Module>, reached: Set<Module> }} per importer the imports to skip, the modules reached, and those reached through no skipped import
 */
const getImportCycles = (roots, imports, bases, everyImport = false) => {
	/** @type {Map<string, number>} */
	const copies = new Map();
	for (const base of bases.values()) {
		copies.set(base, (copies.get(base) || 0) + 1);
	}
	/** @type {Map<Module, Set<Module>>} */
	const cycles = new Map();
	/**
	 * The modules reached from the roots, through no import found a cycle.
	 * @param {string=} avoided a base whose copies the paths may not pass through
	 * @returns {Set<Module>} the reached modules
	 */
	const reach = (avoided) => {
		/** @type {Set<Module>} */
		const reached = new Set();
		for (const root of roots) {
			if (avoided === undefined || bases.get(root) !== avoided) {
				reached.add(root);
			}
		}
		for (const module of reached) {
			const targets = imports.get(module);
			if (targets === undefined) continue;
			const skipped = cycles.get(module);
			for (const target of targets) {
				if (skipped !== undefined && skipped.has(target)) continue;
				if (avoided !== undefined && bases.get(target) === avoided) continue;
				reached.add(target);
			}
		}
		return reached;
	};
	const all = reach();
	const rootSet = new Set(roots);
	// Skipping one cycle can make another path to an importer go away, so
	// repeat until no more imports are found to be cycles.
	let changed = true;
	while (changed) {
		changed = false;
		/** @type {Map<string, [Module, Module][]>} */
		const byBase = new Map();
		for (const [origin, targets] of imports) {
			if (!all.has(origin)) continue;
			const skipped = cycles.get(origin);
			for (const target of targets) {
				const base = bases.get(target);
				// Only an import of a stylesheet with another copy here can be a cycle
				// that changes which stylesheets are reached.
				if (
					base === undefined ||
					(!everyImport && /** @type {number} */ (copies.get(base)) < 2)
				) {
					continue;
				}
				if (skipped !== undefined && skipped.has(target)) continue;
				// A path starts at a root, so its import of another base is no cycle
				if (rootSet.has(origin) && bases.get(origin) !== base) continue;
				let edges = byBase.get(base);
				if (edges === undefined) byBase.set(base, (edges = []));
				edges.push([origin, target]);
			}
		}
		// One reached set at a time, so they are not all held at once
		for (const [base, edges] of byBase) {
			const reached = reach(base);
			for (const [origin, target] of edges) {
				if (reached.has(origin)) continue;
				let skipped = cycles.get(origin);
				if (skipped === undefined) cycles.set(origin, (skipped = new Set()));
				skipped.add(target);
				changed = true;
			}
		}
	}
	return { cycles, all, reached: cycles.size === 0 ? all : reach() };
};

module.exports = getImportCycles;
