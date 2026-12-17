"use strict";

// A string grown with `+=` on a module-level object is held as much as one
// stored with `=`.
/** @type {InteriorMutable<{ log: string; }>} */
const state = { log: "" };

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		state.log += `line-${i};`;
	}
};
