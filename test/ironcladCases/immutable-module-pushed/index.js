"use strict";

// A module-level list written to on every call: Rust would need `static mut`.
const seen = [];

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		seen.push(i);
	}
	seen.length = 0;
};
