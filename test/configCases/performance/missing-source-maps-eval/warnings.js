"use strict";

module.exports = [
	[
		/missing source maps: 2 modules were transformed by a loader that returned no source map/,
		/\n {2}\.\/lost\.js \(.*losing-loader\.js\)/,
		/\n {2}css \.\/text-imported\.css .*losing-loader\.js\)/
	]
];
