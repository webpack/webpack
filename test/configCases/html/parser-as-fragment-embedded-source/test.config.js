"use strict";

module.exports = {
	// WORKAROUND(minimizer-webpack-plugin): its renderEmbeddedSource drops
	// `info.as`, so it minifies the fragment as a whole document.
	unminified: true
};
