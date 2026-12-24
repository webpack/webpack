"use strict";

const path = require("path");
const reusesModuleGraph = require("../../../helpers/reusesModuleGraph");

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
			/** @type {number | undefined} */
			let issuersSet;
			/** @type {string | null | undefined} */
			let firstIssuer;
			/** @type {(() => void) | undefined} */
			let restore;
			compiler.hooks.make.tap("KeptConnections", (compilation) => {
				const { moduleGraph } = compilation;
				const setIssuer = moduleGraph.setIssuer;
				issuersSet = 0;
				// pruning sets the issuer of every module it reaches
				moduleGraph.setIssuer = (module, issuer) => {
					/** @type {number} */ (issuersSet)++;
					setIssuer.call(moduleGraph, module, issuer);
				};
				restore = () => {
					moduleGraph.setIssuer = setIssuer;
				};
			});
			// tapped once: a tap per build would keep every build's graph alive
			compiler.hooks.finishMake.tap("KeptConnections", () => {
				if (restore !== undefined) restore();
				restore = undefined;
			});
			compiler.hooks.done.tap("KeptConnections", ({ compilation }) => {
				if (!compiler.watchMode) return;
				const { moduleGraph, modules } = compilation;
				const x = moduleOf(modules, "x.js");
				const issuer = moduleGraph.getIssuer(x);
				const name = issuer ? issuer.nameForCondition() : undefined;
				if (!reusesModuleGraph(compilation)) {
					firstIssuer = name;
					return;
				}
				expect(issuersSet).toBe(0);
				// the module that first imported it, as in a fresh build
				expect(name).toBe(firstIssuer);
			});
		}
	]
};
