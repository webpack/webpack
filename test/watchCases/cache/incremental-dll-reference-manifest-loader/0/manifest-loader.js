"use strict";

const fs = require("fs");
const path = require("path");

/** @type {import("../../../../../").LoaderDefinition} */
module.exports = function manifestLoader() {
	const file = path.join(this.context, "manifest.json");
	this.addDependency(file);
	const manifest = JSON.parse(fs.readFileSync(file, "utf8"));
	return `export default ${JSON.stringify(manifest.content["./item.js"].id)};`;
};
