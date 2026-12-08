"use strict";

const rebuilt = require("./rebuilt");

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function consumerLoader(source) {
	const compilation = this._compilation;
	return compilation !== undefined && rebuilt.has(compilation)
		? 'import { c, d } from "./other";\n\nexport const value = c + d;\n'
		: source;
};
