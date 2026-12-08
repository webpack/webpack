"use strict";

const { DefinePlugin, ManifestPlugin } = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = /** @type {("hex" | "base64url")[]} */ ([
	"hex",
	"base64url"
]).map((hashDigest, index) => ({
	entry: { main: "./index.js", other: "./other.js" },
	devtool: "source-map",
	output: {
		filename: `bundle${index}.[contenthash].js`,
		hashDigest
	},
	plugins: [
		new ManifestPlugin({ filename: `manifest${index}.json`, prefix: "" }),
		new DefinePlugin({ MANIFEST: JSON.stringify(`manifest${index}.json`) })
	]
}));
