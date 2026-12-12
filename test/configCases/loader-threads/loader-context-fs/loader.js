"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function loader(source) {
	return `module.exports = ${JSON.stringify({
		source: String(source),
		thread: onPoolThread()
	})};`;
};
