"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	// The stylesheet's entry point and the script's share one runtime chunk.
	entry: { style: "./style.css", main: "./index.js" },
	optimization: { runtimeChunk: "single" },
	experiments: { css: true }
};
