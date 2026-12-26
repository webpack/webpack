"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	// a restored module keeps the import its barrel connected after make
	cache: { type: "filesystem" },
	optimization: { concatenateModules: false }
};
