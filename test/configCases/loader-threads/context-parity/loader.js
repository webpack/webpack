"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {import("webpack").LoaderDefinition} */
module.exports = function () {
	const fs = /** @type {import("webpack").InputFileSystem} */ (this.fs);
	return `module.exports = ${JSON.stringify({
		thread: onPoolThread(),
		hot: this.hot === undefined ? "undefined" : this.hot,
		readJson: typeof fs.readJson,
		purge: typeof fs.purge
	})};`;
};
