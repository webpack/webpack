"use strict";

// Rust's `let config = …; config.mode = …;`: a binding is immutable unless it
// says `mut`.
module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const config = { mode: "development" };
		config.mode = "production";
	}
};
