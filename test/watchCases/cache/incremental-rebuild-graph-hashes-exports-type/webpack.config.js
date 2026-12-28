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
			const target = path.join(compiler.context, "target.js");
			/**
			 * @param {Module} module a module built or kept
			 * @returns {void}
			 */
			const setExportsType = (module) => {
				if (module.nameForCondition() !== target || !module.buildMeta) {
					return;
				}
				// target.js isn't built again, but a strict importer reads it differently
				module.buildMeta.exportsType = "default";
				module.buildMeta.defaultObject =
					currentWatchStep.step === "1" ? "redirect-warn" : "redirect";
			};
			compiler.hooks.compilation.tap("ExportsType", (compilation) => {
				compilation.hooks.succeedModule.tap("ExportsType", setExportsType);
				compilation.hooks.stillValidModule.tap("ExportsType", setExportsType);
			});
		}
	]
};
