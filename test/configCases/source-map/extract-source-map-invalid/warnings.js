"use strict";

module.exports = [
	{
		moduleName: /\.\/mappings-array\.js/,
		message:
			/Failed to parse source map\. The "mappings" field must be a string\./
	},
	{
		moduleName: /\.\/mappings-null\.js/,
		message:
			/Failed to parse source map\. The "mappings" field must be a string\./
	},
	{
		moduleName: /\.\/names-number\.js/,
		message:
			/Failed to parse source map\. The "names" field must be an array of strings\./
	}
];
