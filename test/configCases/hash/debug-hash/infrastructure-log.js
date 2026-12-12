"use strict";

module.exports = (configs) => {
	const options = Array.isArray(configs) ? configs[0] : configs;
	// WHY: a debug hash records where each update came from, so a fresh asset
	// and the same asset restored from the cache hash differently; the minimizer
	// keyed on that hash stores its result again.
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
