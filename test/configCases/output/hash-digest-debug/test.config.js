"use strict";

const fs = require("fs");

module.exports = {
	findBundle(index, options) {
		const directory = /** @type {string} */ (options.output.path);
		return `./${fs.readdirSync(directory).find((name) => !name.endsWith(".LICENSE.txt") && name.startsWith(`debug${index}`))}`;
	}
};
