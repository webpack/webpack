"use strict";

// A timer holds its callback only until it has run.
module.exports.run = () =>
	new Promise((resolve) => {
		let pending = /** @mut */ 3;
		for (let i = 0; i < 3; i++) {
			const state = /** @mut */ { i };
			setTimeout(() => {
				state.i++;
				if (--pending === 0) resolve();
			}, 0);
		}
	});
