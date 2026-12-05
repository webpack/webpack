"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function (source) {
	// not `isMainThread`: under `jest --workerThreads` (the Bun job) the test itself runs on a thread
	if (onPoolThread()) throw new Error("ran on a pool thread");
	return source;
};
