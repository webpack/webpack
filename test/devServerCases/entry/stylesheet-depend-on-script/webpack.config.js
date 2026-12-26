"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	// The stylesheet's entry point runs on the script's runtime.
	entry: {
		main: "./index.js",
		style: { import: "./style.css", dependOn: "main" }
	},
	experiments: { css: true }
};
