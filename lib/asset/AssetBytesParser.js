/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const Parser = require("../module/Parser");

/** @import { ParserState, PreparsedAst } from "../module/Parser.js" */
/** @import { AssetNormalModule } from "./AssetModule.js" */

/**
 * @extends {Parser<AssetNormalModule>}
 */
class AssetBytesParser extends Parser {
	/**
	 * Parses the provided source and updates the parser state.
	 * @param {string | Buffer | PreparsedAst} source the source to parse
	 * @param {ParserState<AssetNormalModule>} state the parser state
	 * @returns {ParserState<AssetNormalModule>} the parser state
	 */
	parse(source, state) {
		if (typeof source === "object" && !Buffer.isBuffer(source)) {
			throw new Error("AssetBytesParser doesn't accept preparsed AST");
		}
		const { buildInfo, buildMeta } = state.module;
		buildInfo.strict = true;
		buildMeta.exportsType = "default";
		buildMeta.defaultObject = false;

		return state;
	}
}

module.exports = AssetBytesParser;
