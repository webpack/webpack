"use strict";

// V8 gives every closure of a scope one shared context: `payload` is only read
// by `describe`, which is dropped, yet the kept `size` holds it alive.
/** @type {InteriorMutable<(() => number)[]>} */
const retained = [];

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const payload = { rows: new Array(8).fill(i) };
		const describe = () => payload.rows.length;
		describe();
		retained.push(() => i);
	}
};
