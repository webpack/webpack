"use strict";

/** @type {import("../../../../").Configuration[]} */
module.exports = ["request", "index"].map((placeholder) => ({
	mode: "production",
	entry: `./${placeholder}.js`,
	target: "node",
	output: { chunkFilename: "[name].js" }
}));
