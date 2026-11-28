"use strict";

/** @import { Compilation, Module } from "../../../../" */

/**
 * Tells whether b.css's import of a.css is in the module graph yet.
 * @param {Compilation} compilation the compilation
 * @returns {boolean} true once b.css connects to a.css
 */
const isCycleConnected = (compilation) => {
	for (const module of compilation.modules) {
		const resource = /** @type {{ resource?: string }} */ (module).resource;
		if (!resource || !resource.endsWith("b.css")) continue;
		for (const connection of compilation.moduleGraph.getOutgoingConnections(
			module
		)) {
			const target = /** @type {Module & { resource?: string }} */ (
				connection.module
			);
			if (target && target.resource && target.resource.endsWith("a.css")) {
				return true;
			}
		}
	}
	return false;
};

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function delayLoader(source) {
	const callback = this.async();
	const compilation = /** @type {Compilation} */ (this._compilation);
	const started = Date.now();
	// Holds c.css back until a.css → b.css → a.css is in the graph, so c.css
	// imports b.css last, as a slow file system ordered it.
	const wait = () => {
		if (isCycleConnected(compilation)) {
			callback(null, source);
		} else if (Date.now() - started > 10000) {
			callback(new Error("b.css never imported a.css, so the order is untested"));
		} else {
			setTimeout(wait, 5);
		}
	};
	wait();
};
