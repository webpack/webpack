"use strict";

// A timer holds its callback only until it has run.
module.exports.run = () =>
	new Promise((resolve) => {
		/** @mut */
		let pending = 3;
		for (let i = 0; i < 3; i++) {
			/** @mut */
			const state = { i };
			setTimeout(/** @move */ () => {
				state.i++;
				if (--pending === 0) resolve();
			}, 0);
		}
	});
