"use strict";

/** @type {import("../../../../").LoaderDefinition<{ slow: string }>} */
module.exports = function slowLoader(source) {
	const { slow } = this.getOptions();
	const callback = this.async();
	setTimeout(
		() => callback(null, source),
		this.resourcePath.endsWith(slow) ? 200 : 0
	);
};
