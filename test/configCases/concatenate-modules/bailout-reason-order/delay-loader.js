"use strict";

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function delayLoader(source) {
	const callback = this.async();
	// Finishes after `select2.js`, so its connection to `uuid.js` comes last.
	setTimeout(() => callback(null, source), 100);
};
