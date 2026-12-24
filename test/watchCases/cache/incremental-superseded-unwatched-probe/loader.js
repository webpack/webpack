"use strict";

const path = require("path");

/** @type {import("webpack").LoaderDefinition} */
module.exports = function dataLoader() {
	const callback = this.async();
	const file = path.resolve(this.context, "data.txt");
	this.addDependency(file);
	this.fs.readFile(file, (error, content) => {
		if (error || content === undefined) return callback(error);
		callback(null, `export default ${JSON.stringify(String(content).trim())};\n`);
	});
};
