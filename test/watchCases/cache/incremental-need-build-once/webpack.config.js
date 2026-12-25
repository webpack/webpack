"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration, Module } from "webpack" */

/**
 * @param {Module} module a module
 * @returns {boolean} whether it is `b.js`
 */
const isB = (module) => (module.nameForCondition() || "").endsWith("b.js");

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: { concatenateModules: false },
	plugins: [
		(compiler) => {
			// per build, as the system may report one write twice and cause another build
			let builds = 0;
			compiler.hooks.compilation.tap("NeedBuildOnce", (compilation) => {
				if (!compiler.watchMode || currentWatchStep.step !== "1") return;
				builds = 0;
				let asked = false;
				// answers once per build, as a tap tracking an outside change may
				compiler.webpack.NormalModule.getCompilationHooks(
					compilation
				).needBuild.tap("NeedBuildOnce", (module) => {
					if (asked || !isB(module)) return;
					asked = true;
					return true;
				});
				compilation.hooks.buildModule.tap("NeedBuildOnce", (module) => {
					if (isB(module)) builds++;
				});
			});
			compiler.hooks.done.tap("NeedBuildOnce", () => {
				if (compiler.watchMode && currentWatchStep.step === "1") {
					expect(builds).toBe(1);
				}
			});
		}
	]
};
