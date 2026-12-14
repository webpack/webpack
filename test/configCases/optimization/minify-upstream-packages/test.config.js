"use strict";

const path = require("path");

module.exports = {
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
