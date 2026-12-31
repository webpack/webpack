"use strict";

const lost = /\n {2}\.\/lost\.js \(.*losing-loader\.js\)/;
const linked = /\n {2}css \.\/linked\.css \(.*losing-loader\.js\)/;
const both = [
	[/missing source maps: 2 modules were transformed/, lost, linked]
];

module.exports = [
	both,
	both,
	[[/missing source maps: 1 module was transformed/, lost]],
	both
];
