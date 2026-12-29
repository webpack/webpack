"use strict";

const path = require("path");

/** @import { LoaderContext } from "../../../../" */

/**
 * Points an observer at the shape in its query. Each observer gets its own
 * instance of the barrel, as one whole use turns inlining off for every other.
 * @this {LoaderContext<Record<string, never>>}
 * @param {string} source source
 * @returns {string} code
 */
module.exports = function observerLoader(source) {
	const shape = this.resourceQuery.slice(1).split("&")[0];
	const observer = path.basename(this.resourcePath, ".js");
	return source.replace("SHAPE", `../shapes/${shape}?${observer}`);
};
