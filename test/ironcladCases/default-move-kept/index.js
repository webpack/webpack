"use strict";

// No annotation, so `remember` takes `item` by value, as Rust would — and its
// owner never lets go.
/** @type {InteriorMutable<{ id: number }[]>} */
const remembered = [];

/**
 * @param {{ id: number }} item what to remember
 */
function remember(item) {
	remembered.push(item);
}

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		remember({ id: i });
	}
};

module.exports.dispose = () => {};
