"use strict";

// The engine words what it threw its own way, so only the asset is matched
// there. A cached minify result restores its errors without `file`, so the
// message's `<file> from minimizer-webpack-plugin` names it.
module.exports = [
	/^handler\.throws\.html from minimizer-webpack-plugin\n[\s\S]*renderer throws/,
	/^embedded-code\.html from minimizer-webpack-plugin\n/,
	/^embedded-code\.html from minimizer-webpack-plugin\n/
];
