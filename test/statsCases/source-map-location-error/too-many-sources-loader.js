"use strict";

const { dropBlankLines } = require("./drop-blank-lines-loader");

/** @type {import("../../../").LoaderDefinition} */
module.exports = function loader(source) {
	const [code, map] = dropBlankLines(source, [
		this.resourcePath,
		`${this.resourcePath}.extra`
	]);
	this.callback(null, code, map);
};
