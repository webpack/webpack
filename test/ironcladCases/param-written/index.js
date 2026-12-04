"use strict";

// Rust's `fn reset(entry: Entry)` cannot write `entry` without `mut entry`.

/**
 * @param {{ state: string, result: unknown }} entry what to reset
 */
const reset = (entry) => {
	entry.state = "idle";
	entry.result = undefined;
};

/**
 * @param {number} retries how many retries are left
 * @returns {number} one fewer
 */
function retry(retries) {
	retries--;
	return retries;
}

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		reset({ state: "done", result: i });
		retry(3);
	}
};
