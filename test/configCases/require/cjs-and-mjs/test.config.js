"use strict";

module.exports = {
	// ts-loader builds a TypeScript program per entry, which a Deno run with
	// every CPU busy takes past the defaults
	compileTimeout: 120000,
	findBundle() {
		return ["./js.js", "./ts.js", "./dynamic.js"];
	}
};
