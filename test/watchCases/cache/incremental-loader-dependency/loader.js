"use strict";

const path = require("path");

/** @type {import("webpack").LoaderDefinition} */
module.exports = function dataLoader() {
	const callback = this.async();
	const file = path.resolve(this.context, "data.txt");
	this.fs.readFile(file, (error, content) => {
		// an optional file, as a Sass partial a loader probes for
		if (error) {
			this.addMissingDependency(file);
			return callback(null, 'export const data = "default";\n');
		}
		this.addDependency(file);
		const value = String(content).trim();
		callback(null, `export const data = ${JSON.stringify(value)};\n`);
	});
};
