"use strict";

const webpack = require("../../../");
const ProvideSharedModule = require("../../../lib/sharing/ProvideSharedModule");

/** @import { Configuration } from "../../../" */

const { ModuleFederationPlugin } = webpack.container;

/** @type {Map<string | number, string>} */
const chunkIdChunkNameMap = new Map();
/** @type {Set<string>} */
const usedSharedModuleNames = new Set();

/** @type {Configuration} */
module.exports = {
	entry: {
		main: "./"
	},
	mode: "production",
	optimization: {
		splitChunks: {
			cacheGroups: {
				defaultVendors: false,
				main: {
					name: "main",
					enforce: true,
					minChunks: 3
				}
			}
		}
	},
	output: {
		chunkFilename(pathData) {
			const { chunk } = pathData;
			if (chunk && "groupsIterable" in chunk) {
				for (const group of chunk.groupsIterable) {
					for (const origin of group.origins || []) {
						if (origin.module instanceof ProvideSharedModule && chunk.id) {
							if (chunkIdChunkNameMap.has(chunk.id)) {
								return `${chunkIdChunkNameMap.get(chunk.id)}.js`;
							}

							const sharedModuleName = origin.module._name;
							const chunkName = `${sharedModuleName}-${chunk.id}--shared`;
							usedSharedModuleNames.add(sharedModuleName);
							chunkIdChunkNameMap.set(chunk.id, chunkName);

							return `${chunkName}.js`;
						}
					}
				}
			}
			return "[id]--chunk.js";
		}
	},
	plugins: [
		new ModuleFederationPlugin({
			shared: {
				table: {
					requiredVersion: "=1.0.0"
				},
				cell: {
					requiredVersion: "=1.0.0"
				},
				row: {
					requiredVersion: "=1.0.0"
				},
				templater: {
					requiredVersion: "=1.0.0"
				}
			}
		}),
		new webpack.optimize.MergeDuplicateChunksPlugin({
			stage: 10
		})
	],
	stats: {
		assets: true
	}
};
