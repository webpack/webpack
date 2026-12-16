"use strict";

/** @type {import("../../../").LoaderDefinition} */
module.exports = function () {
	const fs = /** @type {import("../../../").InputFileSystem} */ (this.fs);
	return `${typeof fs.readJson}:${typeof fs.purge}`;
};
