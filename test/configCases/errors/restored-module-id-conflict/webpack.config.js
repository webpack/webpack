"use strict";

const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	plugins: [
		new webpack.experiments.ids.SyncModuleIdsPlugin({
			path: path.resolve(__dirname, "module-ids.json"),
			mode: "read"
		})
	]
};
