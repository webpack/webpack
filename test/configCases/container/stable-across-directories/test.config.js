"use strict";

module.exports = {
	findBundle(i, options) {
		return options.entry && options.output.filename === "main.js"
			? "./main.js"
			: [];
	}
};
