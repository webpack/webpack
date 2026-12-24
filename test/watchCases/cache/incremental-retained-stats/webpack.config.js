"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration, Stats } from "webpack" */

/**
 * @typedef {object} ModuleReport
 * @property {string | undefined} name module name
 * @property {number | null | undefined} depth depth from the entry
 * @property {string | null | undefined} issuerName name of the issuer
 * @property {boolean | string[] | null | undefined} usedExports used exports
 * @property {{ moduleName: string | null, type: string | null, active: boolean }[]} reasons reasons
 */

/**
 * @param {Stats} stats stats of a build
 * @returns {ModuleReport[]} what a report of `a.js` shows
 */
const describeA = (stats) =>
	(
		stats.toJson({
			all: false,
			modules: true,
			// A doubled file event builds again with nothing changed.
			cachedModules: true,
			reasons: true,
			depth: true,
			usedExports: true
		}).modules || []
	)
		.filter((module) => module.name === "./a.js")
		.map((module) => ({
			name: module.name,
			depth: module.depth,
			issuerName: module.issuerName,
			usedExports: module.usedExports,
			reasons: (module.reasons || []).map((reason) => ({
				moduleName: reason.moduleName,
				type: reason.type,
				active: reason.active
			}))
		}));

/** @type {Configuration} */
module.exports = {
	mode: "development",
	cache: { type: "memory" },
	optimization: {
		sideEffects: false,
		concatenateModules: false,
		usedExports: true
	},
	plugins: [
		(compiler) => {
			/** @type {{ stats: Stats, report: ModuleReport[] }[]} */
			const delivered = [];
			/** @type {string | undefined} */
			let lastStep;
			compiler.hooks.done.tap("RetainStats", (stats) => {
				if (!compiler.watchMode) return;
				const { step } = currentWatchStep;
				// Windows may report one write twice, and the second build changes nothing.
				if (step === lastStep) return;
				lastStep = step;
				if (step !== "0") {
					const log = (stats.toJson({ all: false, logging: "log" }).logging ||
						{})["webpack.Incremental"];
					expect(log && log.entries.map((entry) => entry.message)).toEqual([
						"Reusing the module graph"
					]);
				}
				// a report of an earlier build stays as it was delivered
				for (const { stats: earlier, report } of delivered) {
					expect(describeA(earlier)).toEqual(report);
				}
				const report = describeA(stats);
				if (step === "0" || step === "1") {
					expect(report).toEqual([
						expect.objectContaining({
							depth: 1,
							issuerName: "./index.js",
							usedExports: [step === "0" ? "foo" : "bar"]
						})
					]);
				}
				delivered.push({ stats, report });
			});
		}
	]
};
