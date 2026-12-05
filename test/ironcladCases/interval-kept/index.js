"use strict";

// An interval holds its callback, and everything it closes over, until cleared.
const timers = /** @mut */ [];

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const state = /** @mut */ { i };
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
