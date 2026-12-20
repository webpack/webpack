"use strict";

const fs = require("fs");

module.exports = {
	// The case reads the runtime and specifiers webpack generates.
	unminified: true,
	findBundle(index, options) {
		const dir = /** @type {string} */ (options.output.path);
		return `./${fs.readdirSync(dir).find((name) => !name.endsWith(".LICENSE.txt") && name.startsWith("bundle0."))}`;
	}
};
