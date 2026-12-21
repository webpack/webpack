/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { RawSource } = require("webpack-sources");

/** @import { ReplaceSource, Source } from "webpack-sources" */
/** @import { GenerateContext } from "../module/Generator.js" */
/** @import InitFragment from "../template/InitFragment.js" */

/**
 * A declaration a generator writes: its kind, the name, and whether it is
 * initialized, which a `const` always is. Every other name it writes is a read.
 * @typedef {[InsertedDeclarationKind, string, boolean]} InsertedName
 */

/** @typedef {"var" | "let" | "const" | "function"} InsertedDeclarationKind */

/**
 * What a generator wrote into one source: each text, where its replacement
 * starts, and the declarations it holds, in the order they appear.
 * @typedef {object} InsertedTexts
 * @property {number[]} starts where each replacement starts, floored
 * @property {string[]} texts the text it put there
 * @property {InsertedName[][]} names the declarations that text holds
 */

/**
 * The texts logged init fragments put before a module's code, in the order
 * the fragments were added, with the declarations each holds.
 * @typedef {object} PrefixTexts
 * @property {string[]} texts each fragment's text
 * @property {InsertedName[][]} names the declarations that text holds
 */

/** @type {WeakMap<ReplaceSource, InsertedTexts>} */
const insertedTexts = new WeakMap();

/** @type {WeakMap<InitFragment<GenerateContext>, InsertedName[]>} */
const fragmentNames = new WeakMap();

/** @type {WeakMap<Source, PrefixTexts>} */
const prefixTexts = new WeakMap();

/** @type {WeakMap<Source, InsertedName[]>} */
const generatedNames = new WeakMap();

/**
 * @param {ReplaceSource} source the source a generator edits
 * @param {number} start where the replacement starts
 * @param {string} text the text it puts there
 * @param {InsertedName[]} names the declarations the text holds, in order
 * @returns {void}
 */
const record = (source, start, text, names) => {
	let inserted = insertedTexts.get(source);
	if (inserted === undefined) {
		inserted = { starts: [], texts: [], names: [] };
		insertedTexts.set(source, inserted);
	}
	inserted.starts.push(Math.floor(start));
	inserted.texts.push(text);
	inserted.names.push(names);
};

/**
 * Replaces a range of a generated source and logs the declarations the text
 * holds, so a scope analysis of the code reads them without parsing it again.
 * @param {ReplaceSource} source the source a generator edits
 * @param {number} start where the replacement starts
 * @param {number} end where it ends, inclusive
 * @param {string} text the text to put there
 * @param {InsertedName[]} names every declaration the text holds, in order
 * @returns {void}
 */
const replaceLogged = (source, start, end, text, names) => {
	source.replace(start, end, text);
	record(source, start, text, names);
};

/**
 * Inserts text into a generated source and logs the declarations it holds,
 * as `replaceLogged` does.
 * @param {ReplaceSource} source the source a generator edits
 * @param {number} position where to insert
 * @param {string} text the text to insert
 * @param {InsertedName[]} names every declaration the text holds, in order
 * @returns {void}
 */
const insertLogged = (source, position, text, names) => {
	source.insert(position, text);
	record(source, position, text, names);
};

/**
 * @param {ReplaceSource} source a generated source
 * @returns {InsertedTexts | undefined} what generators logged into it
 */
const insertedTextsOf = (source) => insertedTexts.get(source);

/**
 * Logs the declarations an init fragment's text holds, as `replaceLogged`
 * does for text put into the source.
 * @param {InitFragment<GenerateContext>} fragment the fragment
 * @param {InsertedName[]} names every declaration its text holds, in order
 * @returns {InitFragment<GenerateContext>} the fragment
 */
const logFragment = (fragment, names) => {
	fragmentNames.set(fragment, names);
	return fragment;
};

/**
 * Keeps, for the source init fragments wrapped a module's code in, the text
 * of each logged fragment, so a scope analysis reads its declarations.
 * @param {Source} source the source `InitFragment.addToSource` returned
 * @param {InitFragment<GenerateContext>[]} initFragments the fragments it added
 * @param {GenerateContext} context the context their content is made in
 * @returns {void}
 */
const recordFragments = (source, initFragments, context) => {
	/** @type {PrefixTexts | undefined} */
	let recorded;
	for (const fragment of initFragments) {
		const names = fragmentNames.get(fragment);
		if (names === undefined) continue;
		const content = fragment.getContent(context);
		if (content === undefined) continue;
		const text = typeof content === "string" ? content : content.source();
		if (typeof text !== "string") continue;
		if (recorded === undefined) {
			recorded = { texts: [], names: [] };
			prefixTexts.set(source, recorded);
		}
		recorded.texts.push(text);
		recorded.names.push(names);
	}
};

/**
 * @param {Source} source a source init fragments wrapped a module's code in
 * @returns {PrefixTexts | undefined} the texts logged fragments put in it
 */
const prefixTextsOf = (source) => prefixTexts.get(source);

/**
 * Logs the declarations a source a generator wrote whole holds, for a module
 * no parse built, so a scope analysis reads them without parsing it.
 * @template {Source} T
 * @param {T} source the source
 * @param {InsertedName[]} names every declaration its text holds, in order
 * @returns {T} the source
 */
const logGenerated = (source, names) => {
	generatedNames.set(source, names);
	return source;
};

/**
 * @param {Source} source a source a generator wrote whole
 * @returns {InsertedName[] | undefined} the declarations it logged for it
 */
const generatedNamesOf = (source) => generatedNames.get(source);

/**
 * The whole code of a module that declares one name for a value, logged.
 * @param {"const" | "let" | "var"} kind how it declares the name
 * @param {string} name the name
 * @param {string} value the value's code
 * @returns {RawSource} the source
 */
const declarationSource = (kind, name, value) =>
	logGenerated(new RawSource(`${kind} ${name} = ${value};`), [
		[kind, name, true]
	]);

module.exports.declarationSource = declarationSource;
module.exports.generatedNamesOf = generatedNamesOf;
module.exports.insertLogged = insertLogged;
module.exports.insertedTextsOf = insertedTextsOf;
module.exports.logFragment = logFragment;
module.exports.logGenerated = logGenerated;
module.exports.prefixTextsOf = prefixTextsOf;
module.exports.recordFragments = recordFragments;
module.exports.replaceLogged = replaceLogged;
