"use strict";

// A timer holds its callback only until it has run.
module.exports.run = () =>
	new Promise((resolve) => {
		/** @type {Mutable<number>} */
		let pending = 3;
		for (let i = 0; i < 3; i++) {
			/** @type {Mutable<{ i: number; }>} */
			const state = { i };
			setTimeout(
				/** @type {MoveClosure<() => void>} */ (
					() => {
						state.i++;
						if (--pending === 0) resolve();
					}
				),
				0
			);
		}
	});
