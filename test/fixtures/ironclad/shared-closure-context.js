"use strict";

// V8 gives every closure of a scope one shared context: `payload` is only read
// by `describe`, which is dropped, yet the kept `size` holds it alive.
const retained = [];

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const payload = { rows: new Array(8).fill(i) }; // kept
		const describe = () => payload.rows.length; // freed
		describe();
		retained.push(() => i); // kept
	}
};
