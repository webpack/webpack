"use strict";

// A strict function that holds a borrow while a dynamic one runs: what may end
// that borrow runs before and after, and from within throws (`refused/misuse.js`).

const { fill, visit } = require("./files/pool");

exports.filled = () => {
	const seen = [];
	fill(1);
	seen.push(visit((value) => seen.push(value)));
	fill(2);
	try {
		visit(() => {
			throw new RangeError("stopped");
		});
	} catch (err) {
		seen.push(err.message);
	}
	fill(3);
	seen.push(visit((value) => seen.push(visit(() => {}) + value)));
	return seen;
};
