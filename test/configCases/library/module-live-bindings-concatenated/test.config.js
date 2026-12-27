"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	findBundle(index, options) {
		const runtime = `runtime-${index}.mjs`;
		const main = `main-${index}.mjs`;
		return fs.existsSync(path.join(options.output.path, runtime))
			? [runtime, main]
			: main;
	}
};
