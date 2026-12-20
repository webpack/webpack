"use strict";

const path = require("path");

module.exports = {
	// Each preset picks its own minimizer options; a forced default would drop
	// the `keep_fnames` the Events suite needs for its public function names.
	unminified: true,
	compileTimeout: 120000,
	findBundle(index) {
		return `bundle${index}-index.js`;
	},
	moduleScope(scope, options) {
		scope.upstreamRunner = path.resolve(
			__dirname,
			"../../../helpers/runMinifiedUpstream.cjs"
		);
		scope.upstreamOutput = options.output.path;
		scope.upstreamPrefix = options.output.filename.replace("[name].js", "");
	}
};
