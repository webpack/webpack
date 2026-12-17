"use strict";

// An interval holds its callback, and everything it closes over, until cleared.
/** @type {InteriorMutable<ReturnType<typeof setInterval>[]>} */
const timers = [];

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		/** @type {Mutable<{ i: number; }>} */
		const state = { i };
		timers.push(
			setInterval(() => {
				state.i++;
			}, 60000)
		);
	}
};

module.exports.dispose = () => {
	for (const timer of timers) clearInterval(timer);
};
