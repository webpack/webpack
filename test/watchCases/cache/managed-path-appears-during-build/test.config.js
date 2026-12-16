"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Compiler } from "../../../../" */

module.exports = {
	/**
	 * Allows intermediate missing probes until the new package's notification triggers a rebuild.
	 * @param {Error} error intermediate comparison failure
	 * @param {Compiler} compiler watched compiler
	 * @returns {void}
	 */
	watchError(error, compiler) {
		if (!("matcherResult" in error)) throw error;
		expect(currentWatchStep.step).toBe("1");
		const directory = path.join(
			compiler.context,
			"node_modules/foo/node_modules"
		);
		const missing =
			/** @type {Error & { matcherResult: { actual: string[] } }} */ (error)
				.matcherResult.actual;
		expect(missing.length).toBeGreaterThan(0);
		expect(
			missing.every(
				(dependency) =>
					dependency === directory ||
					dependency.startsWith(directory + path.sep)
			)
		).toBe(true);
	}
};
