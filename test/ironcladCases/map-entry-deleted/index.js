"use strict";

/** @cell */
const registry = new Map();

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		registry.set(i, { id: i });
	}
	for (let i = 0; i < 3; i++) registry.delete(i);
};
