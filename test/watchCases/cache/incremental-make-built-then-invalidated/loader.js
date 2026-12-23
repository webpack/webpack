"use strict";

const state = require("./state");

/** @type {import("webpack").LoaderDefinition} */
module.exports = function importLoader(source) {
	return state.addImport ? `export { c } from "./c";\n${source}` : source;
};
