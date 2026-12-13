"use strict";

module.exports = {
	// The case reads the stylesheets webpack generates.
	unminified: true,
	setupDocument(document, { index }) {
		const link = document.createElement("link");
		link.rel = "stylesheet";
		link.href = `bundle${index}.css`;
		document.head.appendChild(link);
	}
};
