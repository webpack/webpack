"use strict";

/** @import { Configuration } from "../../../../../" */

/** @type {Configuration[]} */
module.exports = [undefined, "web", ["web", "es2015"], ["web", "es5"]].map(
	(target, i) => ({
		// The minimizer webpack uses by default reads the `ecma` of the target.
		mode: "production",
		...(target && { target }),
		output: { filename: `bundle${i}.js` },
		optimization: { minimize: true, minimizer: ["..."] }
	})
);
