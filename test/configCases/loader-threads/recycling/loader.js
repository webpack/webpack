"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {import("webpack").LoaderDefinition} */
module.exports = function (source) {
	if (!onPoolThread()) throw new Error("loader ran on the main thread");
	return source;
};
