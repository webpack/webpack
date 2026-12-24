"use strict";

const fs = require("fs");
const path = require("path");
const { IgnorePlugin } = require("../../../../");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: { concatenateModules: false },
	experiments: { cacheUnaffected: true },
	plugins: [
		// once `t.js` is removed, `./t` resolves to no module
		new IgnorePlugin({
			checkResource: (resource, context) =>
				resource === "./t" && !fs.existsSync(path.join(context, "t.js"))
		})
	]
};
