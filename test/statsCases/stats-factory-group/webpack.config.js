"use strict";

/** @import { Configuration, StatsChunk } from "../../../" */
/** @typedef {{ type: string, loading: string, children: StatsChunk[] }} ChunkLoadingGroup */

const PLUGIN = "GroupChunksByInitial";

/** @type {Configuration} */
module.exports = {
	mode: "none",
	entry: "./index.js",
	plugins: [
		(compiler) => {
			compiler.hooks.compilation.tap(PLUGIN, (compilation) => {
				compilation.hooks.statsFactory.tap(PLUGIN, (factory) => {
					factory.hooks.groupResults
						.for("compilation.chunks")
						.tap(PLUGIN, (groupConfigs) => {
							groupConfigs.push({
								getKeys: (chunk) => [chunk.initial ? "initial" : "async"],
								getOptions: () => ({ force: true }),
								createGroup: (key, children) => ({
									type: "chunks by loading",
									loading: key,
									children
								})
							});
						});
				});
				compilation.hooks.statsPrinter.tap(PLUGIN, (printer) => {
					printer.hooks.print
						.for("compilation.chunks")
						.tap(PLUGIN, (/** @type {ChunkLoadingGroup[]} */ groups) =>
							groups
								.map(
									(group) => `${group.loading} chunks: ${group.children.length}`
								)
								.join("\n")
						);
				});
			});
		}
	],
	stats: {
		all: false,
		chunks: true,
		ids: true
	}
};
