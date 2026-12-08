"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	entry: ["./a.js", "./b.js"],
	optimization: {
		avoidEntryIife: true,
		usedExports: false
	}
};
