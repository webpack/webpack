"use strict";

/** @import { WebpackPluginInstance, Compiler, Compilation, Configuration } from "../../../../" */

const WAIT = 300;

/**
 * @param {[number, number]} start what `process.hrtime()` returned
 * @returns {number} milliseconds since then
 */
const msSince = (start) => {
	const [seconds, nanoseconds] = process.hrtime(start);

	return seconds * 1000 + nanoseconds / 1e6;
};

// How long webpack held the main thread once the plugin stopped waiting.
let heldAfterWaiting = 0;

// Holds `make` open without running any code of its own: wall time would call
// it the build's slowest plugin, self time tells waiting from working.
/** @type {WebpackPluginInstance} */
const waiting = {
	/**
	 * @param {Compiler} compiler the compiler
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.make.tapAsync(
			"WaitingPlugin",
			/**
			 * @param {Compilation} compilation the compilation
			 * @param {(err?: Error) => void} callback signals this tap is done
			 * @returns {void}
			 */
			(compilation, callback) => {
				setTimeout(() => {
					const start = process.hrtime();

					callback();
					heldAfterWaiting = msSince(start);
				}, WAIT);
			}
		);
	}
};

/** @type {Configuration} */
module.exports = {
	mode: "development",
	performance: {
		hints: "warning",
		hotspots: true
	},
	plugins: [waiting],
	// WHY: a loaded runner can hold the thread longer than the hint's floor, in
	// webpack's own plugins or in what runs on once WaitingPlugin calls back. Only
	// the wait itself must stay out of the time WaitingPlugin is charged.
	ignoreWarnings: [
		(warning) => {
			if (warning.name !== "HotspotsWarning") return false;

			const charged = /WaitingPlugin \((\d+) ms/.exec(warning.message);

			return (
				charged === null || Number(charged[1]) < heldAfterWaiting + WAIT / 2
			);
		}
	]
};
