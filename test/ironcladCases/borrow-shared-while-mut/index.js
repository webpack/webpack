"use strict";

// While `update` holds `&mut state`, a callback reaches the same object by
// its original name and borrows it again.

/**
 * @borrow state
 * @param {{ count: number }} state read
 * @returns {string} a description
 */
const describe = (state) => `count ${state.count}`;

/**
 * @borrowMut state
 * @param {{ count: number }} state lent mutably for the call
 * @param {() => string} report called mid-update
 * @returns {string} the report
 */
const update = (state, report) => {
	state.count++;
	return report();
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		/** @mut */
		const state = { count: 0 };
		update(state, () => describe(state));
	}
};
