"use strict";

/** @import { Configuration } from "../../../../" */

// A URL reads `%41` as `A` and a file path keeps `?` and `#`, so each loader must
// reach the emitted update files its own way.
/** @type {Configuration} */
module.exports = {
	output: {
		hotUpdateChunkFilename: "hot%41 d/[id].[fullhash].hot-update.js?v=1",
		hotUpdateMainFilename: "hot%41 d/[runtime].[fullhash].hot-update.json#m"
	}
};
