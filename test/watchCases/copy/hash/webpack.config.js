"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	output: {
		copy: [
			{
				from: "static/data.txt",
				to: "copied",
				filename: "[name].[fullhash][ext]"
			}
		]
	}
};
