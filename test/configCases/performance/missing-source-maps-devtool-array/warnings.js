"use strict";

module.exports = [
	[/^embedded source maps: 'devtool: "inline-source-map"'/],
	[
		/missing source maps: 1 module was transformed by a loader that returned no source map/,
		/\n {2}css \.\/linked\.css \(.*losing-loader\.js\)/
	]
];
