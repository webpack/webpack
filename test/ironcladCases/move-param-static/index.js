"use strict";

// Moved into a store that lives as long as the program does.
const plugins = /** @mut */ [];

/**
 * @move plugin 'static
 * @param {{ name: string }} plugin owned by the program from now on
 */
const install = (plugin) => {
	plugins.push(plugin);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		install(/** 'static */ { name: `plugin-${i}` });
	}
};
