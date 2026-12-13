"use strict";

module.exports = {
	// The case reads the module exports webpack generates in the bundle.
	unminified: true,
	findBundle(i) {
		return [`bundle${i}.js`];
	},
	setupDocument(document) {
		const link = document.createElement("link");
		link.rel = "stylesheet";
		link.href = "bundle0.css";
		document.head.appendChild(link);
	}
};
