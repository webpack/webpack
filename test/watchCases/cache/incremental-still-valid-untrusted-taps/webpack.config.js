"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration, Dependency, Module } from "webpack" */

/** @type {Record<string, string>} */
const REQUESTED = { 0: "a", 1: "c", 2: "b" };

/** @type {Record<string, true>} */
const REQUESTED_BY = { a: true, b: true, c: true };

/**
 * Makes the barrel import in `index.js` request the export of the current step.
 * @param {Module} module a module
 */
const requestStepExport = (module) => {
	if (!/index\.js$/.test(module.identifier())) return;
	for (const dependency of module.dependencies) {
		if (dependency.type !== "harmony import specifier") continue;
		const specifier = /** @type {Dependency & { ids: string[] }} */ (
			dependency
		);
		if (specifier.ids[0] in REQUESTED_BY) {
			specifier.ids = [REQUESTED[`${currentWatchStep.step}`]];
		}
	}
};

/** @type {Configuration} */
module.exports = {
	mode: "development",
	module: { rules: [{ test: /[\\/]barrel[\\/]/, sideEffects: false }] },
	optimization: { concatenateModules: false },
	plugins: [
		(compiler) => {
			compiler.hooks.compilation.tap("RequestStepExport", (compilation) => {
				compilation.hooks.succeedModule.tap(
					"RequestStepExport",
					requestStepExport
				);
				if (currentWatchStep.step === "1") {
					// A tap that only shares the name of a webpack plugin is not trusted
					compilation.hooks.stillValidModule.tap(
						"APIPlugin",
						requestStepExport
					);
				} else if (currentWatchStep.step === "2") {
					// Nor is an interceptor, which `taps` does not list
					compilation.hooks.stillValidModule.intercept({
						call: requestStepExport
					});
				}
			});
		}
	]
};
