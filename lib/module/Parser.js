/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

/**
 * @import {
 * 	WebpackOptionsNormalizedWithDefaults as WebpackOptions
 * } from "../config/defaults.js"
 */
/** @import Compilation from "../Compilation.js" */
/** @import NormalModule from "./NormalModule.js" */
/** @import { Built } from "./Module.js" */
/** @import { Comment } from "../javascript/JavascriptParser.js" */
/** @import { JsonObject, JsonValue } from "../fs/fs.js" */

/**
 * The sources a loader can hand webpack already parsed, as `webpackAST`, by the parser that reads them.
 * A plugin adds its parser's by declaration merging: `declare module "webpack" { interface KnownPreparsedAsts { myParser: MyAst } }`.
 * @augmentable
 * @typedef {object} KnownPreparsedAsts
 * @property {{ type: "Program", comments?: Comment[] }} javascript the ESTree program `JavascriptParser` walks (acorn's included), with its comments
 * @property {JsonObject | JsonValue[]} json the data `JsonParser` reads
 */

/** @typedef {KnownPreparsedAsts[keyof KnownPreparsedAsts]} PreparsedAst */

/**
 * The fields of every parser's state, besides the module it parses.
 * A plugin types its own fields by declaration merging: `declare module "webpack" { interface KnownParserState { myField?: MyType } }`.
 * @augmentable
 * @typedef {object} KnownParserState
 * @property {string | Buffer} source
 * @property {NormalModule} current
 * @property {Compilation} compilation
 * @property {WebpackOptions} options
 */

/**
 * Defines the parser state base type used by this module.
 * @template {NormalModule} [TModule=NormalModule]
 * @typedef {KnownParserState & { module: Built<TModule> }} ParserStateBase
 */

// TODO in the next major release: drop the `Record<string, EXPECTED_ANY>` fallback; fields go in `KnownParserState`
// types-coverage-ignore any: a plugin may set a field `KnownParserState` does not declare until then
/**
 * @template {NormalModule} [TModule=NormalModule]
 * @typedef {ParserStateBase<TModule> & Record<string, EXPECTED_ANY>} ParserState
 */

/**
 * @template {NormalModule} [TModule=NormalModule] the module class this parser parses
 */
class Parser {
	/* istanbul ignore next */
	/**
	 * Parses the provided source and updates the parser state.
	 * Returns the state, or a promise of it when parsing is asynchronous.
	 * @abstract
	 * @param {string | Buffer | PreparsedAst} source the source to parse
	 * @param {ParserState<TModule>} state the parser state
	 * @returns {ParserState<TModule> | Promise<ParserState<TModule>>} the parser state, or a promise of it
	 */
	parse(source, state) {
		const AbstractMethodError = require("../errors/AbstractMethodError");

		throw new AbstractMethodError();
	}

	/**
	 * Whether this parser reads its source as text, so a source fetched with a declared
	 * charset (as a `data:` URI's) is decoded to UTF-8 for it rather than kept as bytes.
	 * @returns {boolean | undefined} true for text, false for bytes, undefined when not stated
	 */
	readsText() {
		return undefined;
	}
}

module.exports = Parser;
