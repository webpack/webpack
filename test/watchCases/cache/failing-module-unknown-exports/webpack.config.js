"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	optimization: {
		concatenateModules: false,
		sideEffects: true,
		usedExports: true
	}
};
