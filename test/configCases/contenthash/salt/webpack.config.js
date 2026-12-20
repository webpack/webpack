"use strict";

/** @import { Configuration } from "../../../../" */

// a minimizer turns `/*!` pathinfo comments into a license banner that names
// the bundle, and so changes the content hashes compared here
/** @type {Configuration[]} */
module.exports = [
	{
		output: {
			filename: "bundle0.[contenthash].js",
			pathinfo: false,
			assetModuleFilename: "[name].[contenthash][ext]",
			hashSalt: "1"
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
			filename: "bundle1.[contenthash].js",
			pathinfo: false,
			assetModuleFilename: "[name].[contenthash][ext]",
			hashSalt: "1"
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
			filename: "bundle2.[contenthash].js",
			pathinfo: false,
			assetModuleFilename: "[name].[contenthash][ext]",
			hashSalt: "2"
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
