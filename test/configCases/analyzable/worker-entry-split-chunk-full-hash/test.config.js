"use strict";

const fs = require("fs");

module.exports = {
	findBundle(i, options) {
		// A worker entry's chunks are all named by `workerChunkFilename`.
		return fs
			.readdirSync(options.output.path)
			.filter((file) => /^[0-9a-f]+\.main\.js$/.test(file))
			.map((file) => `./${file}`);
	}
};
