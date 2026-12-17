"use strict";

// A `'static` borrow of a `'static` value may outlive the call.
/** @type {InteriorMutable<{ name: string }[], "static">} */
const registry = [];

/**
 * @param {Borrowed<{ name: string }, "static">} plugin lent for the life of the program
 */
const register = (plugin) => {
	registry.push(plugin);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		register({ name: `plugin-${i}` });
	}
};
