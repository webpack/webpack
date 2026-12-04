"use strict";

// A `'static` borrow outlives the call by contract, so keeping it is allowed.
const registry = [];

/**
 * @param {{ name: string }} plugin lent for the life of the program
 */
const register = (plugin) => {
	registry.push(plugin);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		register(/** @borrow 'static */ { name: `plugin-${i}` });
	}
};
