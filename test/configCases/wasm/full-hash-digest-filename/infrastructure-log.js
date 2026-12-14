"use strict";

module.exports = (configs) => {
	const cached = configs[0].cache && configs[0].cache.type === "filesystem";
	const minimized = configs.some(
		(config) => config.optimization && config.optimization.minimize
	);
	const debug = configs.some(
		(config) => config.output && config.output.hashFunction === "debug"
	);
	// WHY: a debug hash records where each update came from, so a fresh asset
	// and the same asset restored from the cache hash differently; the minimizer
	// keyed on that hash stores its result again.
	return cached && minimized && debug
		? [/Pack got invalid because of write to: TerserWebpackPlugin\|/]
		: [];
};
