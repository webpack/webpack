"use strict";

const path = require("path");

/** @type {import("../../../../").Configuration} */
module.exports = {
	// The runner builds a copy of the case, where `webpack` resolves to nothing.
	resolve: { alias: { webpack: path.resolve(__dirname, "../../../..") } }
};
