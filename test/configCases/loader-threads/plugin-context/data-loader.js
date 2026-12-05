"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {import("../../../../").LoaderDefinition<{}, { pluginData: { value: number } }>} */
module.exports = function (source) {
	// Plain data a plugin added reaches the thread as a copy
	return `module.exports = ${JSON.stringify(
		`${source.trim()}:${this.pluginData.value}:${onPoolThread() ? "thread" : "main"}`
	)};`;
};
