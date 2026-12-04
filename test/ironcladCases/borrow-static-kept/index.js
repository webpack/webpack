"use strict";

// A `'static` borrow of a `'static` value may outlive the call.
const registry = /** @mut */ [];

/**
 * @borrow plugin 'static
 * @param {{ name: string }} plugin lent for the life of the program
 */
const register = (plugin) => {
	registry.push(plugin);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		register(/** 'static */ { name: `plugin-${i}` });
	}
};
