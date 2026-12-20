"use strict";

module.exports = {
	// The case reads the stylesheet webpack generates.
	unminified: true,
	findBundle() {
		return ["reexport_modules_css.bundle0.js", "bundle0.js"];
	},
	setupDocument(document) {
		const link = document.createElement("link");
		link.rel = "stylesheet";
		link.href = "bundle0.css";
		document.head.appendChild(link);
	}
};
