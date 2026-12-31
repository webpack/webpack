"use strict";

module.exports = [
	[
		/missing source maps: 3 modules were transformed by a loader that returned no source map/,
		/\n {2}\.\/custom-type\.js \(.*losing-loader\.js\)/,
		/\n {2}\.\/emitted\.css \(.*losing-loader\.js\)/,
		/\n {2}\.\/lost\.js \(.*losing-loader\.js\)/
	]
];
