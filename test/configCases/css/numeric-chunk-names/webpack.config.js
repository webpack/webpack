"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	target: "web",
	mode: "development",
	experiments: { css: true },
	optimization: { chunkIds: "named" }
};
