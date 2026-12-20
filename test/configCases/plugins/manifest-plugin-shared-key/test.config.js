"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	findBundle(index, options) {
		const dir = /** @type {string} */ (options.output.path);
		const manifest = JSON.parse(
			fs.readFileSync(path.join(dir, `manifest${index}.json`), "utf8")
		);
		return `./${manifest.assets["main.js"].file}`;
	}
};
