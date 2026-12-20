"use strict";

/** @type {import("../../../../").Configuration[]} */
module.exports = [
	{ mode: "development", optimization: { inlineExports: false } },
	{
		mode: "production",
		optimization: { inlineExports: true, minimize: false }
	},
	{ mode: "production", optimization: { inlineExports: true, minimize: true } }
];
