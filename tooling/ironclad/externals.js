/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The files of a program that exist only while it compiles: the entry of one
 * that mixes strict and dynamic files, and, for each dynamic file a strict one
 * requires, a file declaring the functions it takes with the types the strict
 * one gives them. Those functions are imports of the module.
 */

const fs = require("fs");

/** @type {Map<string, string>} each such file's source by its path, which its source alone decides */
const sources = new Map();

/** @type {Set<string>} */
const externals = new Set();

/** @type {Map<string, string>} */
let redirects = new Map();

/**
 * @param {string} filename a file's absolute path
 * @returns {string} its source, of one on disk or of one made for this compilation
 */
const readSource = (filename) => {
	const added = redirects.get(redirectKey("", filename));
	const made = added === undefined ? sources.get(filename) : added;
	return made === undefined ? fs.readFileSync(filename, "utf8") : made;
};

/**
 * @param {string} filename the absolute path of a file that requires another
 * @param {string} required the other's
 * @returns {string} what `redirectOf` finds that by
 */
const redirectKey = (filename, required) => `${filename}\0${required}`;

/**
 * @param {string} filename the absolute path of a file that requires another
 * @param {string} required the other's
 * @returns {string | undefined} the file declaring what it takes of a dynamic one
 */
const redirectOf = (filename, required) =>
	redirects.get(redirectKey(filename, required));

/**
 * @param {string} filename a file's absolute path
 * @returns {boolean} whether its functions are a dynamic file's, imported by the module
 */
const isExternal = (filename) => externals.has(filename);

/**
 * @param {string} filename the path of a file no disk has
 * @param {string} source its source
 * @param {boolean} hasImports whether its functions are imports of the module
 * @returns {void}
 */
const addSource = (filename, source, hasImports) => {
	sources.set(filename, source);
	if (hasImports) externals.add(filename);
};

/**
 * @template T
 * @param {Map<string, string>} used by `redirectKey`, the file read in place of a dynamic one; from no file, the source read in place of a file's
 * @param {() => T} run what reads them
 * @returns {T} what it returned
 */
const withRedirects = (used, run) => {
	const before = redirects;
	redirects = used;
	try {
		return run();
	} finally {
		redirects = before;
	}
};

module.exports = {
	addSource,
	isExternal,
	readSource,
	redirectKey,
	redirectOf,
	withRedirects
};
