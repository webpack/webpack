"use strict";

const moduleGraphReuse = require("./moduleGraphReuse");

/** @import { Compilation } from "../../" */

/**
 * Whether a watch build kept the previous build's module graph, as its log says.
 * @param {Compilation} compilation a build
 * @returns {boolean} true, when the build reused the module graph
 */
module.exports = (compilation) => moduleGraphReuse(compilation) === true;
