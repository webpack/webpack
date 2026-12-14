"use strict";

module.exports = {
	// The case snapshots the CSS webpack generates.
	unminified: true,
	setupDocument(document) {
		const link = document.createElement("link");
		link.rel = "stylesheet";
		link.href = "bundle0.css";
		document.head.appendChild(link);
	}
};
