"use strict";

const path = require("path");
const { EntryPlugin } = require("../../../../");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	output: { filename: "[name].js" },
	plugins: [
		(compiler) => {
			compiler.hooks.make.tapAsync("NewEntry", (compilation, callback) => {
				if (currentWatchStep.step !== "1") return callback();
				compilation.addEntry(
					compiler.context,
					EntryPlugin.createDependency("./x.js", { name: "x" }),
					{ name: "x" },
					(error) => callback(error)
				);
			});
			compiler.hooks.done.tap("NewEntry", ({ compilation }) => {
				if (currentWatchStep.step !== "1") return;
				const x = [...compilation.modules].find(
					(module) => path.basename(module.nameForCondition() || "") === "x.js"
				);
				expect(x).toBeDefined();
				// an entry module has no issuer, as in a fresh build
				const issuer = compilation.moduleGraph.getIssuer(
					/** @type {NonNullable<typeof x>} */ (x)
				);
				expect(issuer && issuer.identifier()).toBeNull();
			});
		}
	]
};
