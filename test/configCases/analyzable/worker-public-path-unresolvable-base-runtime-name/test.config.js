"use strict";

module.exports = {
	// The case reads the worker url webpack generates.
	unminified: true,
	// The baked url carries the worker public path, so it names where the chunk is
	// served rather than where it was emitted: no literal here reaches the file.
	analyzableConformanceExpected: [
		/no literal specifier reaches [^,\s]*worker_js\.mjs/
	],
	findBundle() {
		return ["./bundle0.mjs"];
	}
};
