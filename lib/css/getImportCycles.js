/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import Module from "../module/Module.js" */

// The routes the exact search may walk before it gives up for the estimate
const MAX_ROUTE_STATES = 100000;

/**
 * The imports some route from a root takes that passes through no copy of the
 * imported stylesheet: each route counts, so one that already repeats a
 * stylesheet keeps nothing. A route is the module and the stylesheets on it.
 * @param {Module[]} roots the stylesheets the routes start at
 * @param {Map<Module, Set<Module>>} imports the stylesheets each one imports
 * @param {Map<Module, string>} bases each stylesheet's identifier without conditions
 * @param {Set<string>} checked the bases an import of which can be a cycle
 * @returns {{ kept: Map<Module, Set<Module>>, reached: Set<Module>, repeats: boolean } | undefined} the imports taken, the modules reached and whether some route reached a stylesheet again, `undefined` past the limit
 */
const walkRoutes = (roots, imports, bases, checked) => {
	/** @type {Map<string, bigint>} */
	const bits = new Map();
	let next = BigInt(1);
	for (const base of checked) {
		bits.set(base, next);
		next <<= BigInt(1);
	}
	const none = BigInt(0);
	/** @type {Map<Module, Set<Module>>} */
	const kept = new Map();
	/** @type {Set<Module>} */
	const reached = new Set();
	/** @type {Map<Module, Set<bigint>>} */
	const seen = new Map();
	/** @type {[Module, bigint][]} */
	const stack = Array.from(roots, (root) => [
		root,
		bits.get(/** @type {string} */ (bases.get(root))) || none
	]);
	let states = 0;
	let repeats = false;
	while (stack.length > 0) {
		const [module, route] = /** @type {[Module, bigint]} */ (stack.pop());
		let routes = seen.get(module);
		if (routes === undefined) seen.set(module, (routes = new Set()));
		if (routes.has(route)) continue;
		if (++states > MAX_ROUTE_STATES) return;
		routes.add(route);
		reached.add(module);
		const targets = imports.get(module);
		if (targets === undefined) continue;
		for (const target of targets) {
			const bit = bits.get(/** @type {string} */ (bases.get(target)));
			if (bit !== undefined && (route & bit) !== none) {
				repeats = true;
				continue;
			}
			let set = kept.get(module);
			if (set === undefined) kept.set(module, (set = new Set()));
			set.add(target);
			stack.push([target, bit === undefined ? route : route | bit]);
		}
	}
	return { kept, reached, repeats };
};

/**
 * The `@import`s that are cycles on every path from the roots to their
 * importer: those a browser skips, as an import of a stylesheet a copy of
 * which every such path already passes through.
 * @param {Module[]} roots the stylesheets the paths start at
 * @param {Map<Module, Set<Module>>} imports the stylesheets each one imports
 * @param {Map<Module, string>} bases each stylesheet's identifier without conditions
 * @param {boolean=} everyImport check imports of a stylesheet with no other copy too, which only end a cycle through the same copy
 * @returns {{ cycles: Map<Module, Set<Module>>, all: Set<Module>, reached: Set<Module>, repeats: boolean }} per importer the imports to skip, the modules reached, those reached through no skipped import, and whether a route reaches a stylesheet again
 */
const getImportCycles = (roots, imports, bases, everyImport = false) => {
	/** @type {Mutable<Map<string, number>>} */
	const copies = new Map();
	for (const base of bases.values()) {
		copies.set(base, (copies.get(base) || 0) + 1);
	}
	/** @type {Mutable<Map<Module, Set<Module>>>} */
	const cycles = new Map();
	/**
	 * The modules reached from the roots, through no import found a cycle.
	 * @param {string=} avoided a base whose copies the paths may not pass through
	 * @returns {Set<Module>} the reached modules
	 */
	const reach = (avoided) => {
		/** @type {Mutable<Set<Module>>} */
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
	/** @type {Mutable<Set<string>>} */
	const checked = new Set();
	for (const [base, count] of copies) {
		if (everyImport || count > 1) checked.add(base);
	}
	if (checked.size === 0) return { cycles, all, reached: all, repeats: false };
	// A cycle is decided per route: an import some route takes without
	// repeating a stylesheet is kept, and no other route can keep it for it.
	const routes = walkRoutes(roots, imports, bases, checked);
	if (routes !== undefined) {
		for (const [origin, targets] of imports) {
			if (!all.has(origin)) continue;
			const kept = routes.kept.get(origin);
			for (const target of targets) {
				if (!checked.has(/** @type {string} */ (bases.get(target)))) continue;
				if (kept !== undefined && kept.has(target)) continue;
				let skipped = cycles.get(origin);
				if (skipped === undefined) cycles.set(origin, (skipped = new Set()));
				skipped.add(target);
			}
		}
		return { cycles, all, reached: routes.reached, repeats: routes.repeats };
	}
	// Too many routes to walk: estimate by base instead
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
	return {
		cycles,
		all,
		reached: cycles.size === 0 ? all : reach(),
		repeats: cycles.size > 0
	};
};

/**
 * The order of the stylesheets along the routes a browser takes: each one at
 * the end of its first visit on a route that repeats no stylesheet, as the
 * imports of each are written.
 * @param {Module[]} roots the stylesheets the routes start at, in order
 * @param {(module: Module) => Module[]} getImports the stylesheets one imports, in order
 * @param {Map<Module, string>} bases each stylesheet's identifier without conditions
 * @returns {Map<Module, number> | undefined} each reached module's place, `undefined` past the limit
 */
const getRouteOrder = (roots, getImports, bases) => {
	// Only a stylesheet with several copies can repeat on a route without
	// repeating its module, which the modules on the stack stop
	/** @type {Map<string, number>} */
	const copies = new Map();
	for (const base of bases.values()) {
		copies.set(base, (copies.get(base) || 0) + 1);
	}
	/** @type {Map<string, bigint>} */
	const bits = new Map();
	let next = BigInt(1);
	for (const [base, count] of copies) {
		if (count < 2) continue;
		bits.set(base, next);
		next <<= BigInt(1);
	}
	const none = BigInt(0);
	/** @type {Map<Module, number>} */
	const order = new Map();
	/** @type {Map<Module, Set<bigint>>} */
	const seen = new Map();
	let states = 0;
	/** @type {{ module: Module, route: bigint, imports: Module[], index: number }[]} */
	const stack = [];
	/** @type {Set<Module>} */
	const onStack = new Set();
	/**
	 * Enters a module on a route, unless it was entered on that route before.
	 * @param {Module} module the module
	 * @param {bigint} route the stylesheets on the route, the module's included
	 * @returns {boolean} false past the limit
	 */
	const enter = (module, route) => {
		let routes = seen.get(module);
		if (routes === undefined) seen.set(module, (routes = new Set()));
		if (routes.has(route)) return true;
		if (++states > MAX_ROUTE_STATES) return false;
		routes.add(route);
		onStack.add(module);
		stack.push({ module, route, imports: getImports(module), index: 0 });
		return true;
	};
	for (const root of roots) {
		if (
			!enter(root, bits.get(/** @type {string} */ (bases.get(root))) || none)
		) {
			return;
		}
		while (stack.length > 0) {
			const frame = stack[stack.length - 1];
			if (frame.index < frame.imports.length) {
				const target = frame.imports[frame.index++];
				const bit = bits.get(/** @type {string} */ (bases.get(target)));
				if (bit !== undefined && (frame.route & bit) !== none) continue;
				if (onStack.has(target)) continue;
				if (
					!enter(target, bit === undefined ? frame.route : frame.route | bit)
				) {
					return;
				}
				continue;
			}
			stack.pop();
			onStack.delete(frame.module);
			if (!order.has(frame.module)) order.set(frame.module, order.size);
		}
	}
	return order;
};

getImportCycles.getRouteOrder = getRouteOrder;

module.exports = getImportCycles;
