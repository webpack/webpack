"use strict";

/** @type {import("../../../../").Configuration[]} */
module.exports = [true, false].map((usedExports) => ({
	mode: "production",
	target: "node",
	optimization: {
		concatenateModules: true,
		minimize: false,
		usedExports
	}
}));
