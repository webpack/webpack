"use strict";

const path = require("path");
const { Compilation, container, optimize, sources } = require("../../../../");

/** @import { Compiler, Configuration } from "../../../../" */
/** @typedef {NonNullable<import("../../../../").Compilation["records"]>} Records */

const PLUGIN_NAME = "ReportPlugin";

/** Emits every asset and the portable records of a build as one report. */
class ReportPlugin {
	/**
	 * @param {string} filename name of the report
	 */
	constructor(filename) {
		this.filename = filename;
	}

	/**
	 * @param {Compiler} compiler the compiler
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			compilation.hooks.processAssets.tap(
				{ name: PLUGIN_NAME, stage: Compilation.PROCESS_ASSETS_STAGE_REPORT },
				(assets) => {
					/** @type {Record<string, string>} */
					const contents = {};
					for (const name of Object.keys(assets).sort()) {
						contents[name] = assets[name].source().toString();
					}
					const { modules, chunks } = /** @type {Records} */ (
						compilation.records
					);
					const entry = [...compilation.modules]
						.map((module) => module.identifier())
						.find((identifier) => identifier.startsWith("container entry"));
					compilation.emitAsset(
						this.filename,
						new sources.RawSource(
							JSON.stringify({ contents, records: { modules, chunks }, entry })
						)
					);
				}
			);
		});
	}
}

/** @type {Record<string, Configuration["optimization"]>} */
const variants = {
	deterministic: {},
	named: { moduleIds: "named", chunkIds: "named" },
	natural: { moduleIds: "natural", chunkIds: "natural" },
	"max-size": {
		chunkIds: "named",
		splitChunks: { chunks: "all", minSize: 0, maxSize: 1 }
	},
	aggressive: { chunkIds: "natural" }
};

/**
 * @param {string} variant name of the variant
 * @param {string} directory directory to build in
 * @returns {Configuration} configuration of the remote
 */
const createRemote = (variant, directory) => {
	const context = path.join(__dirname, directory);
	return {
		name: `${variant}-${directory}`,
		context,
		mode: "production",
		entry: {},
		output: {
			filename: `${variant}/[name].[chunkhash].js`,
			chunkFilename: `${variant}/[id].[chunkhash].js`,
			uniqueName: "remote"
		},
		optimization: {
			minimize: false,
			portableRecords: true,
			...variants[variant]
		},
		plugins: [
			new container.ModuleFederationPlugin({
				name: "remote",
				filename: `${variant}/remote.[chunkhash].js`,
				exposes: { "./module": path.join(context, "module.js") },
				shared: {
					"./dep": { import: path.join(context, "dep.js"), singleton: true }
				}
			}),
			...(variant === "aggressive"
				? [
						new optimize.AggressiveSplittingPlugin({
							minSize: 1,
							maxSize: 50,
							chunkOverhead: 0,
							entryChunkMultiplicator: 1
						})
					]
				: []),
			new ReportPlugin(`${variant}/${directory}.json`)
		]
	};
};

/** @type {Configuration[]} */
module.exports = [
	...Object.keys(variants).map((variant) => createRemote(variant, "first")),
	...Object.keys(variants).map((variant) => createRemote(variant, "second")),
	{ entry: "./index.js", output: { filename: "main.js" }, node: false }
];
