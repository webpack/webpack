"use strict";

module.exports = [true, false].map((usedExports) => ({
	mode: "production",
	optimization: {
		concatenateModules: true,
		minimize: false,
		usedExports
	}
}));
