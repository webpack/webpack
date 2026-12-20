"use strict";

/** @import { Stats, StatsChunk } from "../../../" */

module.exports = {
	/**
	 * @param {Stats} stats stats
	 * @returns {void}
	 */
	validate(stats) {
		const json = stats.toJson({ all: false, chunks: true, ids: true });
		// The groups replace the chunk items even without a registered group type.
		const groups = /** @type {StatsChunk[]} */ (json.chunks);
		expect(groups.map((group) => [group.type, group.loading])).toEqual([
			["chunks by loading", "initial"],
			["chunks by loading", "async"]
		]);
		for (const group of groups) {
			expect(group.children).toHaveLength(1);
		}
	}
};
