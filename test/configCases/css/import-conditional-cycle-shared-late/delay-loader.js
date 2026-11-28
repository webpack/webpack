"use strict";

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function delayLoader(source) {
	const callback = this.async();
	// Lets a.css import b.css and b.css import a.css before c.css imports b.css
	setTimeout(() => callback(null, source), 200);
};
