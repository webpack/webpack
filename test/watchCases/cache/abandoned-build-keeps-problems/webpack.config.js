"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "../../../../" */

/** @type {Record<string, string>} */
const failingHooks = { 1: "finishMake", 3: "finishModules" };

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: {
		concatenateModules: false,
		innerGraph: true,
		sideEffects: true,
		usedExports: true
	},
	plugins: [
		(compiler) => {
			/** @type {Set<string>} */
			const failed = new Set();
			/**
			 * Fails the first build of a step, so the next one starts from what it built.
			 * @param {string} hook the current hook
			 * @returns {void}
			 */
			const fail = (hook) => {
				const { step } = currentWatchStep;
				if (
					!compiler.watchMode ||
					step === undefined ||
					failingHooks[step] !== hook ||
					failed.has(step)
				) {
					return;
				}
				failed.add(step);
				throw new Error(`Injected plugin failure in ${hook}`);
			};
			compiler.hooks.finishMake.tap("Test", () => fail("finishMake"));
			compiler.hooks.compilation.tap("Test", (compilation) => {
				// before the taps that read what parsing recorded
				compilation.hooks.finishModules.tap(
					{ name: "Test", stage: -1000 },
					() => fail("finishModules")
				);
			});
		}
	]
};
