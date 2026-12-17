"use strict";

// `describe` only reads its argument, but says nothing, so it takes it by
// value; the caller keeping it afterwards is a use after move.
/** @type {InteriorMutable<{ id: number }[]>} */
const items = [];

/**
 * @param {{ id: number }} item what to describe
 * @returns {string} a description
 */
const describe = (item) => `item ${item.id}`;

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const item = { id: i };
		describe(item);
		items.push(item);
	}
};

module.exports.dispose = () => {};
