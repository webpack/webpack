"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function (source) {
	this.emitFile("emitted.txt", source);
	return `module.exports = ${JSON.stringify(
		`${source.trim()}:${onPoolThread() ? "thread" : "main"}`
	)};`;
};
