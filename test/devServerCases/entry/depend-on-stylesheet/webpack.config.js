"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	// The stylesheet's entry point holds the runtime the script runs on.
	entry: {
		style: "./style.css",
		main: { import: "./index.js", dependOn: "style" }
	},
	experiments: { css: true }
};
