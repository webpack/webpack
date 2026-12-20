"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");
const state = require("./state");

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function () {
	// not `isMainThread`: under `jest --workerThreads` (the Bun job) the test itself runs on a thread
	if (onPoolThread()) throw new Error("ran on a pool thread");
	if (!state.intercepted) {
		throw new Error("readResource interceptor did not run");
	}
	return "module.exports = 'hooked';";
};
