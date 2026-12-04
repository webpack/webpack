"use strict";

// A `Proxy` cannot stand in for a `Map`, so the borrow is only counted.
const kept = [];

/**
 * @borrow lookup
 * @param {Map<string, number>} lookup lent for the call
 */
const remember = (lookup) => {
	kept.push(lookup);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		remember(new Map([["i", i]]));
	}
};

module.exports.dispose = () => {
	kept.length = 0;
};
