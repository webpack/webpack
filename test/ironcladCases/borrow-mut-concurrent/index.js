"use strict";

// Two async calls hold `&mut state` at once: the second borrow starts before
// the first one has settled, the data race Rust's aliasing rule forbids.

/**
 * @param {MutablyBorrowed<{ count: number }>} state lent mutably until the call settles
 * @returns {Promise<void>} settles once the update is written
 */
const update = async (state) => {
	const next = state.count + 1;
	await new Promise((resolve) => {
		setTimeout(resolve, 0);
	});
	state.count = next;
};

module.exports.run = async () => {
	for (let i = 0; i < 3; i++) {
		/** @type {Mutable<{ count: number; }>} */
		const state = { count: 0 };
		await Promise.all([update(state), update(state)]);
	}
};
