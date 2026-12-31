"use strict";

const reported = /missing source maps: 2 modules were transformed/;
const text = /\n {2}css \.\/text\.css .*losing-loader\.js\)/;

module.exports = [
	[[reported, /\n {2}\.\/lost\.js \(.*losing-loader\.js\)/, text]],
	[[reported, /\n {2}css \.\/linked\.css \(.*losing-loader\.js\)/, text]]
];
