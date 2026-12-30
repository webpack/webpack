"use strict";

/** @import { Compilation, Compiler, LoaderDefinition } from "../../../../" */

/** @type {WeakSet<Compiler>} */
const builtBefore = new WeakSet();

/**
 * @param {Compilation} compilation a rebuild, which prefetches the modules of the build before
 * @returns {boolean} whether the prefetch has added `a`, `b` and `c`
 */
const isPrefetched = ({ modules, moduleGraph }) =>
	[...modules].filter(
		(module) =>
			/[\\/]foo[\\/][abc]\.js$/.test(module.identifier()) &&
			moduleGraph.getIssuer(module) !== undefined
	).length === 3;

/** @type {LoaderDefinition} */
module.exports = async function delayed(source) {
	expect(source).toMatch(/^\}\)\]/);
	this.cacheable(false);
	const compiler = /** @type {Compiler} */ (this._compiler);
	// The first build has nothing to prefetch
	if (builtBefore.has(compiler)) {
		const compilation = /** @type {Compilation} */ (this._compilation);
		// Gives up after about ten seconds, so a missing prefetch fails the test
		for (let tries = 0; tries < 1000 && !isPrefetched(compilation); tries++) {
			await new Promise((resolve) => {
				setTimeout(resolve, 10);
			});
		}
	}
	builtBefore.add(compiler);
	return "module.exports = require('./foo/' + WATCH_STEP);";
};
