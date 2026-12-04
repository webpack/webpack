"use strict";

// Declared `'static`, and kept for the life of the program: no leak.
const registry = /** @mut */ [];

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		registry.push(/** 'static */ { id: i });
	}
};
