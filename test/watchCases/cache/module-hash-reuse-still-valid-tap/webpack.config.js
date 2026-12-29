"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration, Module } from "webpack" */

/** @type {Configuration[]} */
module.exports = ["tap", "interceptor"].map((kind) => ({
	mode: "development",
	cache: { type: "memory" },
	plugins: [
		(compiler) => {
			const { ConstDependency } = compiler.webpack.dependencies;
			compiler.hooks.compilation.tap("StillValidTap", (compilation) => {
				/**
				 * Gives the kept module a webpack dependency printing the watch step, from step 2 on.
				 * @param {Module} module module
				 * @returns {void}
				 */
				const printStep = (module) => {
					const { resource } = /** @type {{ resource?: string }} */ (module);
					if (resource === undefined || !/kept\.js$/.test(resource)) return;
					if (Number(currentWatchStep.step) < 2) return;
					const dependencies = module.presentationalDependencies || [];
					const index = dependencies.findIndex(
						(dependency) => dependency instanceof ConstDependency
					);
					// step 1 found its hash reusable, so only this tap changes it
					const dependency = new ConstDependency(
						`var __step = ${JSON.stringify(currentWatchStep.step)};\n`,
						0
					);
					if (index === -1) {
						module.addPresentationalDependency(dependency);
					} else {
						dependencies[index] = dependency;
					}
				};
				compilation.hooks.succeedModule.tap("StillValidTap", printStep);
				if (kind === "tap") {
					compilation.hooks.stillValidModule.tap("StillValidTap", printStep);
				} else {
					compilation.hooks.stillValidModule.intercept({ call: printStep });
				}
			});
		}
	]
}));
