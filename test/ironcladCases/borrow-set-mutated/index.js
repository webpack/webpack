"use strict";

// `add` writes to a shared borrow.

/**
 * @borrow names
 * @param {Set<string>} names lent for the call
 * @returns {boolean} whether `main` was there
 */
const ensureMain = (names) => {
	const had = names.has("main");
	names.add("main");
	return had;
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		ensureMain(new Set());
	}
};
