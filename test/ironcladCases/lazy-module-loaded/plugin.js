"use strict";

// Module-level values, made once when this module loads: the module cache's.
const EMPTY_ARRAY = [];
const mergeCache = new WeakMap();
/** @type {InteriorMutable<Set<{ compiler: string }>>} */
const states = new Set();

/**
 * @param {MutablyBorrowed<{ name: string }>} compiler the compiler applying the plugin
 * @returns {unknown[]} its cached options, if any
 */
module.exports = (compiler) => {
	// A real leak: one entry per compiler, and nothing ever removes it.
	states.add({ compiler: compiler.name });
	return mergeCache.get(compiler) || EMPTY_ARRAY;
};
