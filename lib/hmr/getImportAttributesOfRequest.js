/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const isDependencyKind = require("../graph/isDependencyKind");

/** @import DependenciesBlock from "../graph/DependenciesBlock.js" */
/** @import { ImportAttributes } from "../javascript/JavascriptParser.js" */
/** @import Module from "../module/Module.js" */

/**
 * Returns the attributes the module's own imports of a request pass, so a hot
 * request names the module `import a from "./a.txt" with { type: "text" }` creates.
 * @param {Module} module the module
 * @param {string} request the request
 * @returns {ImportAttributes | undefined} the attributes, or `undefined` when no import passes any or one imports the request without them
 */
const getImportAttributesOfRequest = (module, request) => {
	/** @type {ImportAttributes | undefined} */
	let found;
	/** @type {DependenciesBlock[]} */
	const blocks = [module];
	for (let i = 0; i < blocks.length; i++) {
		const block = blocks[i];
		for (const dep of block.dependencies) {
			/** @type {ImportAttributes | undefined} */
			let attributes;
			if (
				isDependencyKind(dep, "esm-import") ||
				isDependencyKind(dep, "dynamic-import")
			) {
				attributes = dep.attributes;
			} else if (!isDependencyKind(dep, "commonjs-require")) {
				continue;
			}
			if (dep.request !== request) continue;
			// A plain import of the request makes the JavaScript module the one meant.
			if (!attributes) return;
			if (found === undefined) found = attributes;
		}
		for (const child of block.blocks) blocks.push(child);
	}
	return found;
};

module.exports = getImportAttributesOfRequest;
