"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration, Module } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	entry: { main: "./index.js", trigger: "./tick.js" },
	output: { filename: "[name].js" },
	plugins: [
		(compiler) => {
			const importer = path.join(compiler.context, "importer.js");
			const target = path.join(compiler.context, "target.js");
			/**
			 * @param {Module} module a module built or kept
			 * @returns {void}
			 */
			const setMeta = (module) => {
				const name = module.nameForCondition();
				if (!module.buildMeta) return;
				if (name === target) {
					module.buildMeta.exportsType = "default";
					module.buildMeta.defaultObject = "redirect-warn";
				} else if (name === importer) {
					// importer.js isn't built again, but reads target.js as its strictness has it
					module.buildMeta.strictHarmonyModule = currentWatchStep.step !== "1";
				}
			};
			compiler.hooks.compilation.tap("Strictness", (compilation) => {
				compilation.hooks.succeedModule.tap("Strictness", setMeta);
				compilation.hooks.stillValidModule.tap("Strictness", setMeta);
			});
		}
	]
};
