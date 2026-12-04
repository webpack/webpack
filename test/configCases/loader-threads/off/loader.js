"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {import("../../../../").LoaderDefinition<{ value: number }>} */
module.exports = function () {
	// The worker context carries a compiler snapshot; the main thread has the full one.
	const ranInWorker = onPoolThread();

	if (ranInWorker) {
		throw new Error("loader should run on the main thread when threads are off");
	}

	const options = this.getOptions();

	return `module.exports = ${JSON.stringify(`main:${options.value}`)};`;
};
