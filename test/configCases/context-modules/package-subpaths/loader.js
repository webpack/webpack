"use strict";

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function loader(source) {
	return `${source}\nmodule.exports += ${JSON.stringify(` loader${this.resourceQuery}`)};`;
};
