"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	devtool: "source-map",
	entry: { main: "./index.js", a: "./a.js", b: "./b.js" },
	output: { filename: "[name].js" },
	experiments: { threads: { max: 1 } }
};
