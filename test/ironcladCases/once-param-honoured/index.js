"use strict";

// One call per call of `work`, on every path: what `FnOnce` allows.

/**
 * @o done
 * @param {boolean} failed whether the work failed
 * @param {(error: Error | null) => void} done called when the work ends
 */
const work = (failed, done) => {
	if (failed) return done(new Error("failed"));
	done(null);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		work(i === 1, () => {});
	}
};
