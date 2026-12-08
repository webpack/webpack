"use strict";

const fs = require("fs");

module.exports = {
	findBundle(index, options) {
		const chunks = fs
			.readdirSync(options.output.path)
			.filter((file) => file.endsWith(`.bundle${index}.js`))
			.sort();
		return [...chunks, `bundle${index}.js`].map((file) => `./${file}`);
	}
};
