"use strict";

/**
 * @param {{ size: number }} input read, never kept
 * @returns {number} its size
 */
const measure = (input) => input.size;

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		measure(/** @borrow */ { size: i }); // freed
	}
};
