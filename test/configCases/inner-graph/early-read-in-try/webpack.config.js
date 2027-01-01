"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	// The minifier drops a read nothing uses, so only webpack's own answer shows.
	optimization: { minimize: false, innerGraph: true }
};
