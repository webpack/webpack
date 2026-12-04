"use strict";

// `set` writes to a shared borrow's internal slots.

/**
 * @borrow lookup
 * @param {Map<string, number>} lookup lent for the call
 */
const remember = (lookup) => {
	lookup.set("seen", 1);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		remember(new Map());
	}
};
