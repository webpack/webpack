"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	entry: {
		shared: "./shared.js",
		main: { import: "./index.js", dependOn: "shared" }
	}
};
