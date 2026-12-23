"use strict";

const { requireEsmPackage } = require("./requireEsmPackage");

const fc = requireEsmPackage("fast-check");

/**
 * Runs a property and hands back how it went where `fc.assert` alone rejects,
 * so a caller can search on past a failure.
 * @template T
 * @param {import("fast-check").Property<T>} property the property to run
 * @param {{ seed: number, numRuns: number }} params the seed to replay and how many values to try
 * @returns {Promise<import("fast-check").RunDetails<T>>} the finished run
 */
const runProperty = async (property, params) => {
	/** @type {import("fast-check").RunDetails<T> | undefined} */
	let details;
	await fc.assert(property, {
		...params,
		noDefaultPlugins: true,
		plugins: [
			() => ({
				onAllRunsComplete: (finished) => {
					details = finished;
				}
			})
		]
	});
	if (details === undefined) {
		throw new Error("fast-check reported no run");
	}
	return details;
};

module.exports = { runProperty };
