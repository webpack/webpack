"use strict";

const TERSER_WRITE =
	/^Pack got invalid because of write to: TerserWebpackPlugin\|/;

module.exports = (options, run) => {
	if (!options[2].cache || options[2].cache.type !== "filesystem") return [];
	// WHY: a debug hash records where each update came from, so a restored asset
	// hashes differently from a fresh one: on the second build the minimizer stores
	// one asset per compiler again (which one first depends on timing).
	if (options[2].optimization.minimize && run === 2) {
		return [TERSER_WRITE, TERSER_WRITE, TERSER_WRITE];
	}
	return [
		/^Pack got invalid because of write to: RealContentHashPlugin\|analyse\|debug2\./
	];
};
