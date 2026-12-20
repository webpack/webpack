"use strict";

const fs = require("fs");
const path = require("path");

// The asset bytes stay the same; only what the `publicPath` callback reads changes.
/** @type {import("../../../../").RawLoaderDefinition} */
const prefixLoader = function prefixLoader(content) {
	const module = /** @type {import("../../../../").NormalModule} */ (
		this._module
	);
	const prefixFile = path.resolve(this.context, "prefix.txt");
	this.addDependency(prefixFile);
	/** @type {import("../../../../").BuildInfo} */ (module.buildInfo).assetPrefix =
		fs.readFileSync(prefixFile, "utf8").trim();
	return content;
};

prefixLoader.raw = true;

module.exports = prefixLoader;
