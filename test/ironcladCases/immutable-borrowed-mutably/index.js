"use strict";

// Rust's "cannot borrow `stats` as mutable, as it is not declared as mutable".

/**
 * @borrowMut stats
 * @param {{ built: number }} stats written
 */
const bump = (stats) => {
	stats.built++;
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const stats = { built: 0 };
		bump(stats);
	}
};
