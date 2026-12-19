"use strict";

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function loader() {
	const callback = this.async();
	this.importModule("./throws.js", {}, (err) => {
		callback(err || new Error("should have failed"));
	});
};
