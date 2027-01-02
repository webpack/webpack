"use strict";

// A value whose class has a method tagged `@drop`, let go without calling it.

class Watcher {
	/** @drop */
	close() {}
}

/**
 * @param {boolean} isEarly whether to leave without dropping it
 * @returns {number} a number
 */
const main = (isEarly) => {
	const watcher = new Watcher();
	if (isEarly) return 1;
	watcher.close();
	return 2;
};

module.exports = { main };
