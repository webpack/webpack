"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	module: {
		rules: [
			{
				test: /\.txt$/,
				loader: "./binary-loader",
				oneOf: [
					{
						resourceQuery: /^\?auto-/,
						type: "asset",
						parser: { dataUrlCondition: { maxSize: Infinity } },
						generator: { dataUrl: { encoding: false } }
					},
					{
						resourceQuery: /^\?base64-/,
						type: "asset/inline"
					},
					{
						resourceQuery: /^\?custom-/,
						type: "asset/inline",
						generator: {
							dataUrl(content) {
								return `data:application/custom;base64,${Buffer.from(content).toString("base64")}`;
							}
						}
					},
					{
						resourceQuery: /^\?text-/,
						type: "asset/inline",
						generator: { binary: false, dataUrl: { encoding: false } }
					},
					{
						type: "asset/inline",
						generator: { dataUrl: { encoding: false } }
					}
				]
			},
			{
				test: /\.png$/,
				oneOf: [
					{ resourceQuery: /^\?bytes$/, type: "asset/bytes" },
					{
						type: "asset/inline",
						generator: { dataUrl: { encoding: false } }
					}
				]
			},
			{
				mimetype: "application/x-inline-test",
				type: "asset/inline",
				generator: { dataUrl: { encoding: false } }
			},
			{
				mimetype: "application/x-inline-changed",
				type: "asset/inline",
				loader: "./append-loader",
				generator: { dataUrl: { encoding: false } }
			}
		]
	}
};
