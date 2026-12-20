"use strict";

module.exports = {
	// The case reads the stylesheet webpack generates.
	unminified: true,
	setupDocument(document, { options }) {
		const link = document.createElement("link");
		link.rel = "stylesheet";
		link.href = options.output.filename.replace("js", "css");
		document.head.appendChild(link);
	}
};
