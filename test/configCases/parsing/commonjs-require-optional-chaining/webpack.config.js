"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [
	{
		mode: "development",
		target: "node14"
	},
	...[false, true].flatMap((concatenateModules) =>
		[false, true].map(
			(minimize) =>
				/** @type {Configuration} */ ({
					mode: "production",
					target: "node14",
					optimization: {
						concatenateModules,
						mangleExports: "size",
						minimize,
						sideEffects: true,
						usedExports: true
					}
				})
		)
	)
];
