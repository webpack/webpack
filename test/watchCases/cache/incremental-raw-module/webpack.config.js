"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	target: "web",
	// `fs: false` makes the import an ignored module, a RawModule
	resolve: { fallback: { fs: false } }
};
