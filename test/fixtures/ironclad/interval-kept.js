"use strict";

// An interval holds its callback, and everything it closes over, until cleared.
const timers = [];

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const state = { i }; // kept
		timers.push(
			setInterval(() => { // kept
				state.i++;
			}, 60000)
		);
	}
};

module.exports.dispose = () => {
	for (const timer of timers) clearInterval(timer);
};
