"use strict";

/** @type {import("webpack").Configuration} */
const config = {
	mode: "production",
	target: "web",
	devtool: false,
	externals: { fs: "commonjs fs", path: "commonjs path" },
	node: { __dirname: false },
	entry: { test: "./test.js", page: "./page.html" },
	output: {
		filename: "[name].js",
		htmlFilename: "[name].[contenthash:base64url:8].html"
	},
	experiments: { html: true, css: true },
	module: {
		generator: { "css/module": { localIdentName: "scoped-[local]" } }
	},
	optimization: { minimize: false }
};

module.exports = [
	config,
	{
		...config,
		output: {
			...config.output,
			htmlFilename: () => "[name].[contenthash:base64url:8].html"
		}
	},
	{
		...config,
		output: {
			...config.output,
			/**
			 * @param {import("webpack").PathData} pathData path data
			 * @returns {string} the filename
			 */
			htmlFilename: (pathData) => `page.${pathData.contentHash}.html`
		}
	},
	{
		...config,
		output: {
			...config.output,
			/**
			 * @param {import("webpack").PathData} pathData path data
			 * @returns {string} the filename
			 */
			htmlFilename: (pathData) => {
				const descriptor = Object.getOwnPropertyDescriptor(
					pathData,
					"contentHash"
				);
				if (!descriptor) throw new Error("Missing content hash");
				return `page.${descriptor.value}.html`;
			}
		}
	},
	{
		...config,
		output: {
			...config.output,
			htmlFilename: () => "[name].[hash:8].html"
		}
	}
];
