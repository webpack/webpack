"use strict";

// Declared `'static`, and kept for the life of the program: no leak.
/** @type {InteriorMutable<{ id: number }[], "static">} */
const registry = [];

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		registry.push({ id: i });
	}
};
