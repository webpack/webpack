"use strict";

module.exports = (options) => {
	// WHY: the plugin writes what the parser saw into the asset, and a build
	// restored from the cache parses nothing, so the minimizer is handed another
	// asset and stores its result again.
	if (
		options.cache &&
		options.cache.type === "filesystem" &&
		options.optimization &&
		options.optimization.minimize
	) {
		return [/Pack got invalid because of write to: TerserWebpackPlugin\|/];
	}

	return [];
};
