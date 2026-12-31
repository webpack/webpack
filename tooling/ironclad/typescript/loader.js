/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Gives webpack, which finds a program's files, each TypeScript one as the
 * dynamic mode compiles it.
 */

const { convert } = require("../externals");

/** @import { LoaderContext } from "../../../" */

/**
 * @this {LoaderContext<never>}
 * @param {string} source a file's source
 * @returns {string} it as JavaScript with JSDoc
 */
module.exports = function typescriptLoader(source) {
	// A configuration with a loader of its own has made it JavaScript already.
	return this.loaders.length > 1
		? source
		: convert(source, this.resourcePath, false).code;
};
