"use strict";

/** @import { MultiStats, StatsAsset } from "../../../" */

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

module.exports = {
	/**
	 * @param {MultiStats} stats stats
	 * @returns {void}
	 */
	validate(stats) {
		expect(stats.stats.map((item) => item.compilation.name)).toEqual([
			"queries",
			"long-queries"
		]);
		for (const item of stats.stats) {
			const { assets } = item.toJson({
				all: false,
				assets: true,
				// Skipping emission marks the assets cached, so include them in grouping.
				cachedAssets: true,
				groupAssetsByPath: true,
				groupAssetsByExtension: true
			});
			const names = groupNames(/** @type {StatsAsset[]} */ (assets));
			expect(names).toContain("img/*.svg");
			expect(names.some((name) => name.includes("?"))).toBe(false);
		}
	}
};
