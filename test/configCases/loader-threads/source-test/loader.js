"use strict";

const { isMainThread } = require("worker_threads");

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function (source) {
	if (!isMainThread) throw new Error("ran on a thread");
	return source;
};
