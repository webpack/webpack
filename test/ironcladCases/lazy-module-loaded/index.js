"use strict";

// Like webpack, which loads most of itself during the first build: the plugin
// module is required inside the run, yet what it makes at load time is not
// the run's — only what grows per call is.
module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const apply = require("./plugin");
		apply(/** @mut */ { name: `compiler-${i}` });
	}
};
