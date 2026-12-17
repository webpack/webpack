"use strict";

// Moved into a store that lives as long as the program does.
/** @type {InteriorMutable<{ name: string }[], "static">} */
const plugins = [];

/**
 * @param {Owned<{ name: string }, "static">} plugin owned by the program from now on
 */
const install = (plugin) => {
	plugins.push(plugin);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		install({ name: `plugin-${i}` });
	}
};
