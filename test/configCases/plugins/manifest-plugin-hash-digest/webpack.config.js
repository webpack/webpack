"use strict";

const {
	DefinePlugin,
	ManifestPlugin,
	SourceMapDevToolPlugin
} = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {{ hashDigest: "hex" | "base64url", sourceMapFilename?: string }[]} */
const cases = [
	{ hashDigest: "hex" },
	{ hashDigest: "base64url" },
	{ hashDigest: "base64url", sourceMapFilename: "[file].[contenthash].map" },
	{ hashDigest: "hex", sourceMapFilename: "[file].[fullhash].map" }
];

/** @type {Configuration[]} */
module.exports = cases.map(({ hashDigest, sourceMapFilename }, index) => ({
	entry: { [`main${index}`]: "./index.js" },
	devtool: sourceMapFilename ? false : "source-map",
	output: {
		filename: "[name].[contenthash].js",
		hashDigest
	},
	plugins: [
		...(sourceMapFilename
			? [new SourceMapDevToolPlugin({ filename: sourceMapFilename })]
			: []),
		new ManifestPlugin({ filename: `manifest${index}.json` }),
		new DefinePlugin({
			MANIFEST: JSON.stringify(`manifest${index}.json`),
			NAME: JSON.stringify(`main${index}`)
		})
	]
}));
