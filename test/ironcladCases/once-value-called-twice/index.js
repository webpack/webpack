"use strict";

// Modelled on `Compiler#run`: its `finalCallback` must run once per run. The
// error path calls it and falls through to the success path, which calls it
// again.

/**
 * @param {boolean} failed whether the run fails
 * @param {(error: Error | null) => void} callback the caller's callback
 */
const run = (failed, callback) => {
	/** @type {FnOnce<(error: Error | null) => void>} */
	const finalCallback = (/** @type {Error | null} */ error) =>
		callback(error);
	if (failed) finalCallback(new Error("compile failed"));
	finalCallback(null);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		run(i !== 1, () => {});
	}
};
