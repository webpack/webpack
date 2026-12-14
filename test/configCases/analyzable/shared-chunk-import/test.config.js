"use strict";

module.exports = {
	// The case reads the runtime and specifiers webpack generates.
	unminified: true,
	// `runtimeChunk: "single"` splits the entry, so the runtime has to run first.
	findBundle() {
		return ["./runtime.mjs", "./main.mjs"];
	}
};
