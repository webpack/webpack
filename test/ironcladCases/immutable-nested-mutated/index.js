"use strict";

// Immutability is deep, as it is for a Rust value: what is reached through an
// immutable binding is immutable too.
module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const options = { output: { path: `/dist-${i}/` } };
		options.output.path = options.output.path.slice(0, -1);
	}
};
