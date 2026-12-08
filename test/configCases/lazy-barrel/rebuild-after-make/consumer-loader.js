"use strict";

const rebuilt = require("./rebuilt");

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function consumerLoader(source) {
	const compilation = this._compilation;
	return compilation !== undefined && rebuilt.has(compilation)
		? 'import { c, d } from "./other";\nimport { s, e, f } from "./star";\n\nexport const value = c + d + s + e + f;\n'
		: source;
};
