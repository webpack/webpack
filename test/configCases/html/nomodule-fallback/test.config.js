"use strict";

module.exports = {
	/**
	 * The page is the entry, so the assertions run from an asset emitted beside
	 * it, in each build's own directory.
	 * @param {number} i the build's index
	 * @param {{ name: string }} options the build's options
	 * @returns {string[]} the bundles to run
	 */
	findBundle(i, options) {
		return [`./${options.name}/test.js`];
	},
	// `nomodule: false` writes ES modules for targets including ie 11, as asked.
	ecmaConformanceExpected: [
		/AutoPublicPathRuntimeModule: \d+:\d+ MetaProperty needs output\.environment\.module/,
		/AutoPublicPathRuntimeModule: not ES2015/
	]
};
