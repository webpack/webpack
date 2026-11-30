"use strict";

module.exports = {
	setupDocument(document) {
		// a `<img name="baseURI">` overrides `document.baseURI` by named access
		document.baseURI = document.createElement("img");
	}
};
