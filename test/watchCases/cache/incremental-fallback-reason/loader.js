"use strict";

const path = require("path");

/** @type {import("webpack").LoaderDefinition} */
module.exports = function optionsLoader() {
	const callback = this.async();
	const file = path.resolve(this.context, "options.txt");
	// an optional file: `b.js` exports "default" once it is gone
	this.addDependency(file);
	this.fs.readFile(file, (error, content) => {
		const value = error ? "default" : String(content).trim();
		callback(null, `export const b = ${JSON.stringify(value)};\n`);
	});
};
