"use strict";

const path = require("path");

/** @import { Configuration, Module } from "webpack" */

/**
 * @param {Iterable<Module>} modules modules of a build
 * @param {string} file a file name
 * @returns {Module} the module of the file
 */
const moduleOf = (modules, file) => {
	const found = [...modules].find(
		(module) => path.basename(module.nameForCondition() || "") === file
	);
	expect(found).toBeDefined();
	return /** @type {Module} */ (found);
};

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: { concatenateModules: false },
	plugins: [
		(compiler) => {
			compiler.hooks.done.tap("KeptConnectionsAdded", ({ compilation }) => {
				const { moduleGraph, modules } = compilation;
				const index = moduleOf(modules, "index.js");
				const x = moduleOf(modules, "x.js");
				const importsX = [...moduleGraph.getOutgoingConnections(index)].some(
					(connection) => connection.module === x
				);
				const issuer = moduleGraph.getIssuer(x);
				// the entry, once it imports it, as a fresh build sets
				expect(issuer && path.basename(issuer.nameForCondition() || "")).toBe(
					importsX ? "index.js" : "a.js"
				);
			});
		}
	]
};
