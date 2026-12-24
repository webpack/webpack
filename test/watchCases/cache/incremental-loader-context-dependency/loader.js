"use strict";

const path = require("path");

/** @type {import("webpack").LoaderDefinition} */
module.exports = function listLoader() {
	const callback = this.async();
	const directory = path.resolve(this.context, "choices");
	this.addContextDependency(directory);
	this.fs.readdir(directory, (error, files) => {
		if (error || files === undefined) return callback(error);
		callback(null, `export const count = ${files.length};\n`);
	});
};
