"use strict";

// A borrowed `Map` is kept: its methods run through the proxy, so this is seen.
/** @type {InteriorMutable<Map<string, number>[]>} */
const kept = [];

/**
 * @param {Borrowed<Map<string, number>>} lookup lent for the call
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
