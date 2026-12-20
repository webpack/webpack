"use strict";

/** @import { Configuration } from "../../../../" */

// a minimizer turns `/*!` pathinfo comments into a license banner that names
// the bundle, and so changes the content hashes compared here
/** @type {Configuration[]} */
module.exports = [
	{
		output: {
			filename: "bundle0.[contenthash].a.js",
			pathinfo: false,
			assetModuleFilename: "img/[name].a.[contenthash][ext]"
		},
		optimization: {
			moduleIds: "size"
		},
		module: {
			rules: [
				{
					test: /\.jpg$/,
					type: "asset/resource"
				}
			]
		}
	},
	{
		output: {
			filename: "bundle1.[contenthash].b.js",
			pathinfo: false,
			assetModuleFilename: "img/[name].a.[contenthash][ext]"
		},
		optimization: {
			moduleIds: "size"
		},
		module: {
			rules: [
				{
					test: /\.jpg$/,
					type: "asset/resource"
				}
			]
		}
	}
];
