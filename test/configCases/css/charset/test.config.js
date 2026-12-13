"use strict";

module.exports = {
	// The case reads the `@charset` and stylesheets webpack generates.
	unminified: true,
	setupDocument(document) {
		const link = document.createElement("link");
		link.rel = "stylesheet";
		link.href = "bundle0.css";
		document.head.appendChild(link);
	}
};
