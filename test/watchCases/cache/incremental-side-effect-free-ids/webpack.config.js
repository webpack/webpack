"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration, Dependency, Module } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	module: { rules: [{ test: /[\\/]barrel[\\/]/, sideEffects: false }] },
	optimization: { concatenateModules: false },
	plugins: [
		(compiler) => {
			compiler.hooks.compilation.tap("RequestOtherExport", (compilation) => {
				/**
				 * Makes the barrel import of `a` request `c` from step 1 on, in fresh and rebuilt modules alike.
				 * @param {Module} module a module
				 */
				const requestOtherExport = (module) => {
					if (currentWatchStep.step === "0") return;
					if (!/index\.js$/.test(module.identifier())) return;
					for (const dependency of module.dependencies) {
						if (dependency.type !== "harmony import specifier") continue;
						const specifier = /** @type {Dependency & { ids: string[] }} */ (
							dependency
						);
						if (specifier.ids[0] === "a") specifier.ids = ["c"];
					}
				};
				compilation.hooks.succeedModule.tap(
					"RequestOtherExport",
					requestOtherExport
				);
				compilation.hooks.stillValidModule.tap(
					"RequestOtherExport",
					requestOtherExport
				);
			});
		}
	]
};
