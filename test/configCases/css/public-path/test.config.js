"use strict";

module.exports = {
	// The case reads the stylesheet webpack generates.
	unminified: true,
	setupDocument(document, { options }) {
		const link = document.createElement("link");
		link.rel = "stylesheet";
		link.href = `bundle${options.name}.css`;
		document.head.appendChild(link);
	}
};
