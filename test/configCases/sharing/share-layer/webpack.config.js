"use strict";

const { SharePlugin } = require("../../../../").sharing;

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	experiments: {
		layers: true
	},
	module: {
		rules: [
			{
				test: /rsc-entry\.js$/,
				layer: "rsc"
			},
			{
				test: /(?:shared-pkg|rsc-only|lib[/\\]a|local)(?:[/\\]index)?\.js$/,
				issuerLayer: "rsc",
				loader: "./tag-loader.js",
				options: {
					value: "rsc"
				}
			},
			{
				test: /forced-layer-pkg[/\\]index\.js$/,
				issuerLayer: "custom-layer",
				loader: "./tag-loader.js",
				options: {
					value: "custom-layer"
				}
			}
		]
	},
	plugins: [
		new SharePlugin({
			shared: [
				{
					"shared-pkg": {
						singleton: true
					},
					"forced-layer-pkg": {
						layer: "custom-layer",
						shareScope: "custom",
						singleton: true
					},
					"lib/": {
						shareScope: "default"
					},
					"./local": {
						version: "1.0.0",
						shareScope: "default"
					}
				},
				{
					"shared-pkg": {
						issuerLayer: "rsc",
						shareScope: "rsc",
						singleton: true
					},
					"rsc-only": {
						issuerLayer: "rsc",
						shareScope: "rsc"
					},
					"lib/": {
						issuerLayer: "rsc",
						shareScope: "rsc"
					},
					"./local": {
						version: "1.0.0",
						issuerLayer: "rsc",
						shareScope: "rsc"
					}
				}
			]
		})
	]
};
