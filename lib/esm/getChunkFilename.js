/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const {
	getChunkFilenameTemplate
} = require("../javascript/JavascriptModulesPlugin");
const getChunkAliasPathData = require("./getChunkAliasPathData");

/** @import Chunk from "../graph/Chunk.js" */
/** @import Compilation from "../Compilation.js" */

/**
 * Returns the file name of a chunk's JavaScript, relative to `output.path`, or the alias `output.chunkImportMap` maps to it.
 * An alias takes the same template with every hash swapped for one that stays put when the content changes.
 * @param {Compilation} compilation the compilation instance
 * @param {Chunk} chunk the chunk
 * @param {boolean} alias true for the alias other chunks import the chunk by
 * @returns {string} the file name
 */
const getChunkFilename = (compilation, chunk, alias) => {
	const { outputOptions } = compilation;
	const template = getChunkFilenameTemplate(chunk, outputOptions);
	if (!alias) {
		return compilation.getPath(template, {
			chunk,
			runtime: chunk.runtime,
			contentHashType: "javascript"
		});
	}
	return compilation.getPath(
		template,
		getChunkAliasPathData(compilation, chunk)
	);
};

module.exports = getChunkFilename;
