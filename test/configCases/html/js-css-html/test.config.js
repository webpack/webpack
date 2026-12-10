"use strict";

const exposeMinimizeFlag = require("../_helpers/exposeMinimizeFlag");

module.exports = {
	moduleScope: exposeMinimizeFlag,
	setupDocument(document, { index }) {
		const link = document.createElement("link");
		link.rel = "stylesheet";
		link.href = `bundle${index}.css`;
		document.head.appendChild(link);
	}
};
