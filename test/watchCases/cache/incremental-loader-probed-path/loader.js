"use strict";

const path = require("path");

/** @type {import("webpack").LoaderDefinition} */
module.exports = function probeLoader() {
	const callback = this.async();
	// the path `./b` resolves to before trying an extension
	const file = path.resolve(this.context, "b");
	this.fs.stat(file, (error) => {
		if (error) this.addMissingDependency(file);
		else this.addDependency(file);
		const value = error ? "missing" : "found";
		callback(null, `export const data = ${JSON.stringify(value)};\n`);
	});
};
