"use strict";

const { ModuleFederationPlugin } = require("../../../../").container;
const { ConsumeSharedPlugin, ProvideSharedPlugin } =
	require("../../../../").sharing;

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
				test: /server-entry\.js$/,
				layer: "server"
			},
			{
				test: /(?:auto-pkg|direct-rel|mf-pkg)(?:[/\\]index)?\.js$/,
				issuerLayer: "server",
				loader: "./tag-loader.js",
				options: {
					value: "server"
				}
			}
		]
	},
	plugins: [
		new ConsumeSharedPlugin({
			consumes: [
				{
					"auto-pkg": {
						shareScope: "client"
					}
				},
				{
					"auto-pkg": {
						issuerLayer: "server",
						shareScope: "server"
					}
				}
			]
		}),
		new ProvideSharedPlugin({
			provides: [
				{
					"./direct-rel": {
						shareKey: "rel",
						version: "1.0.0",
						shareScope: "client"
					}
				},
				{
					"./direct-rel": {
						shareKey: "rel",
						version: "1.0.0",
						shareScope: "server",
						layer: "server"
					}
				}
			]
		}),
		new ModuleFederationPlugin({
			name: "mf_layer_test",
			shared: [
				{
					"mf-pkg": {
						shareScope: "client"
					}
				},
				{
					"mf-pkg": {
						issuerLayer: "server",
						shareScope: "server"
					}
				}
			]
		})
	]
};
