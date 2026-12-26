"use strict";

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: {
		// a reused seal reports this optimization warning again, without the
		// first build's call sites that would keep that build alive
		splitChunks: { chunks: "async", minSize: 100, maxSize: 50 }
	}
};
