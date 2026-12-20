"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {Set<{ presets: string[] }>} */
const seen = new Set();

/** @type {import("../../../../").LoaderDefinition<{ presets: string[] }>} */
module.exports = function loader() {
	// Loaders cache what they build from their options by the object, as
	// babel-loader does; every job of the rule must bring the same one
	seen.add(this.getOptions());
	return `module.exports = ${JSON.stringify({
		optionObjects: seen.size,
		thread: onPoolThread()
	})};`;
};
