"use strict";

// Never leaves the function that made it.
module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		/** @type {Mutable<{ x: number; }>} */
		const point = { x: i };
		point.x++;
	}
};
