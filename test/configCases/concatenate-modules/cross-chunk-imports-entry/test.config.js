"use strict";

const fs = require("fs");

module.exports = {
	// The case reads the code webpack generates.
	unminified: true,
	findBundle(i, options) {
		if (i !== 2) return [`./bundle${i}.mjs`];
		const name = fs
			.readdirSync(options.output.path)
			.find((file) => /^bundle2\..+\.mjs$/.test(file));
		return [`./${name}`];
	}
};
