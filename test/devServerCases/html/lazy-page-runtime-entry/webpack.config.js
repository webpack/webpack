"use strict";

const webpack = require("../../../../");

/** @type {import("../../../../").Configuration} */
module.exports = {
	entry: { index: "./index.html" },
	experiments: { html: true },
	plugins: [new webpack.RuntimeEntryPlugin(__dirname, "./client.js")]
};
