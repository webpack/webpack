/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { ReplaceSource } from "webpack-sources" */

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

/** @type {WeakMap<ReplaceSource, InsertedTexts>} */
const insertedTexts = new WeakMap();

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

module.exports.insertLogged = insertLogged;
module.exports.insertedTextsOf = insertedTextsOf;
module.exports.replaceLogged = replaceLogged;
