"use strict";

// Rust's `fn run<F: FnOnce()>(done: F)` may call `done` once; calling it again
// is what `FnOnce` forbids.

/**
 * @once done
 * @param {boolean} failed whether the work failed
 * @param {(error: Error | null) => void} done called when the work ends
 */
const work = (failed, done) => {
	if (failed) done(new Error("failed"));
	done(null);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		work(i === 1, () => {});
	}
};
