"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function () {
	const ranInWorker = onPoolThread();

	return `module.exports = ${JSON.stringify(
		ranInWorker ? "worker" : "main"
	)};`;
};
