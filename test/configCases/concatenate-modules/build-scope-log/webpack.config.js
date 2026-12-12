"use strict";

const { DefinePlugin } = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	devtool: false,
	optimization: {
		concatenateModules: true,
		minimize: false
	},
	plugins: [
		new DefinePlugin({
			DEFINED_MEMBER: "Math.max",
			DEFINED_STRING: JSON.stringify('it\'s "quoted"'),
			DEFINED_NUMBER: "1.5e3",
			DEFINED_TYPEOF: "typeof Math",
			DEFINED_COMMENT: "/* one */ 1",
			DEFINED_LINE_COMMENT: "1 // one\n",
			DEFINED_SPREAD: "[...[1, 2]]",
			DEFINED_DIVISION: "4 / 2",
			DEFINED_OBJECT: "{ a: 1 }",
			DEFINED_FUNCTION: "function () { return 1; }",
			DEFINED_ARROW: "() => 1",
			DEFINED_ARROW_PARAMETER: "x => x",
			DEFINED_NAME_BEFORE_COLON: "Math ? Math : 1",
			DEFINED_ESCAPE: '"\\u0041"'
		})
	]
};
