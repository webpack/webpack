"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/**
 * @type {import("../../../../").LoaderDefinition}
 * @param {string} source resource source
 * @returns {string} module source
 */
module.exports = function loader(source) {
	return `module.exports = ${JSON.stringify({
		source: String(source),
		thread: onPoolThread()
	})};`;
};
