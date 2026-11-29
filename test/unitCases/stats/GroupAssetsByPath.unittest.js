"use strict";

require("../../helpers/warmup-webpack");

const path = require("path");
const { createFsFromVolume, Volume } = require("memfs");
const webpack = require("../../..");

/** @import { Stats, StatsAsset } from "../../../" */

const PLUGIN = "EmitQueryAssets";

/**
 * Builds the fixture and emits extra assets whose names hold a query.
 * @param {string[]} names asset names to emit
 * @returns {Promise<Stats>} the stats
 */
const build = (names) =>
	new Promise((resolve, reject) => {
		const compiler = webpack({
			context: path.resolve(__dirname, "../../fixtures/stats-grouping"),
			mode: "none",
			entry: "./index.js",
			plugins: [
				(compiler) => {
					compiler.hooks.thisCompilation.tap(PLUGIN, (compilation) => {
						compilation.hooks.processAssets.tap(PLUGIN, () => {
							for (const name of names) {
								compilation.emitAsset(
									name,
									new compiler.webpack.sources.RawSource("<svg/>")
								);
							}
						});
					});
				}
			]
		});
		compiler.outputFileSystem =
			/** @type {import("../../../").OutputFileSystem} */ (
				/** @type {unknown} */ (createFsFromVolume(new Volume()))
			);
		compiler.run((err, stats) => {
			if (err) return reject(err);
			compiler.close((closeErr) => {
				if (closeErr) return reject(closeErr);
				resolve(/** @type {Stats} */ (stats));
			});
		});
	});

/**
 * Collects the names of the "assets by path" groups.
 * @param {StatsAsset[]} assets stats assets
 * @param {string[]} names collected names
 * @returns {string[]} the group names
 */
const groupNames = (assets, names = []) => {
	for (const asset of assets) {
		if (asset.type === "assets by path") names.push(asset.name);
		if (asset.children) {
			groupNames(/** @type {StatsAsset[]} */ (asset.children), names);
		}
	}
	return names;
};

describe("groupAssetsByPath", () => {
	it("groups by the path part of an asset name and ignores its query", async () => {
		const stats = await build(["img/a.svg?v=1", "img/b.svg?x/y/z"]);
		const { assets } = stats.toJson({
			all: false,
			assets: true,
			groupAssetsByPath: true,
			groupAssetsByExtension: true
		});
		const names = groupNames(
			/** @type {StatsAsset[]} */ (/** @type {unknown} */ (assets))
		);
		expect(names).toContain("img/*.svg");
		expect(names.some((name) => name.includes("?"))).toBe(false);
	});

	it("stays fast on a long query in an asset name", async () => {
		const stats = await build([
			`pixel.svg?${"a".repeat(40000)}`,
			`img/pixel.svg?${"b/".repeat(20000)}`,
			"img/other.svg"
		]);
		const start = Date.now();
		const { assets } = stats.toJson({
			all: false,
			assets: true,
			groupAssetsByPath: true,
			groupAssetsByExtension: true
		});
		expect(Date.now() - start).toBeLessThan(500);
		expect(
			groupNames(/** @type {StatsAsset[]} */ (/** @type {unknown} */ (assets)))
		).toContain("img/*.svg");
	});
});
