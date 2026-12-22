"use strict";

const fs = require("fs");
const path = require("path");
const { Compilation, sources } = require("../../../../");
const { mode, mtime } = require("./attributes");

/** @import { AssetInfo, Compiler, Configuration } from "../../../../" */

/** @type {Record<string, AssetInfo>} */
const ASSETS = {
	"times.txt": { timestamps: { atime: mtime, mtime } },
	"permissions.txt": { mode },
	"immutable.txt": { immutable: true }
};

/** @typedef {{ emitted: string[], compared: string[] }} EmitResult */

/** @type {EmitResult} */
const firstBuild = { emitted: [], compared: [] };

const existingFilesPlugin = {
	firstBuild,
	/**
	 * @param {Compiler} compiler the compiler
	 * @returns {void}
	 */
	apply(compiler) {
		let first = true;
		// the content the build emits is on disk already, with attributes of its
		// own, so only the attributes are left to set
		compiler.hooks.beforeRun.tap("Test", () => {
			if (!first) return;
			for (const name of Object.keys(ASSETS)) {
				const file = path.join(compiler.outputPath, name);
				fs.writeFileSync(file, name);
				fs.chmodSync(file, 0o644);
				fs.utimesSync(file, 1, 1);
			}
		});
		// the cache suite runs one compiler twice, and only its first build reads
		// the files, as the next one knows what it wrote
		compiler.hooks.afterEmit.tap("Test", (compilation) => {
			if (!first) return;
			first = false;
			firstBuild.emitted = [...compilation.emittedAssets];
			firstBuild.compared = [...compilation.comparedForEmitAssets];
		});
		compiler.hooks.thisCompilation.tap("Test", (compilation) => {
			compilation.hooks.processAssets.tap(
				{
					name: "Test",
					stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL
				},
				() => {
					for (const [name, info] of Object.entries(ASSETS)) {
						compilation.emitAsset(name, new sources.RawSource(name), info);
					}
				}
			);
		});
	}
};

/** @type {Configuration} */
module.exports = {
	node: {
		__dirname: false
	},
	plugins: [existingFilesPlugin]
};
