"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {import("../../../../").LoaderDefinition<{}, { pluginFn: () => string }>} */
module.exports = function (source) {
	return `module.exports = ${JSON.stringify(
		`${source.trim()}:${this.pluginFn()}:${onPoolThread() ? "thread" : "main"}`
	)};`;
};
