/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { dirname, join } = require("../fs/fs");

/** @import { InputFileSystem } from "../fs/fs.js" */

/**
 * @typedef {object} SubpathMapping
 * @property {string} key subpath relative to the context, with at most one `*`
 * @property {string[]} targets paths relative to the package root, every `*` standing for the `*` of `key`
 */

/**
 * Files a context reaches through the `exports` or `imports` field of a package.json.
 * @typedef {object} ContextSubpaths
 * @property {string} context directory the request is resolved from
 * @property {string} request the request of the context without loaders, query and fragment
 * @property {string} root root directory of the package
 * @property {SubpathMapping[]} mappings subpaths below the context by priority
 * @property {string[]} directories plain directories an alias tries before the package
 */

/**
 * @param {string} pattern subpath with at most one `*`
 * @param {string} subpath subpath
 * @returns {boolean} true, when the pattern matches the subpath
 */
const matchesSubpath = (pattern, subpath) => {
	const index = pattern.indexOf("*");
	if (index === -1) return pattern === subpath;
	return (
		subpath.length >= pattern.length &&
		subpath.startsWith(pattern.slice(0, index)) &&
		subpath.endsWith(pattern.slice(index + 1))
	);
};

/**
 * @param {string} target target with at least one `*`, all standing for the same text
 * @param {string} file path of a file relative to the package root
 * @returns {string | undefined} text the `*` stands for, when the target matches the file
 */
const matchTarget = (target, file) => {
	const parts = target.split("*");
	const stars = parts.length - 1;
	const length = (file.length - (target.length - stars)) / stars;
	if (length < 1 || !Number.isInteger(length)) return undefined;
	const text = file.slice(parts[0].length, parts[0].length + length);
	return parts.join(text) === file ? text : undefined;
};

/**
 * Returns the directories to search for the files of the subpaths.
 * @param {InputFileSystem} fs file system
 * @param {ContextSubpaths} subpaths subpaths
 * @returns {string[]} directories, none inside of another one
 */
const getSubpathDirectories = (fs, { root, mappings }) => {
	/** @type {Set<string>} */
	const directories = new Set();
	for (const { targets } of mappings) {
		for (const target of targets) {
			const index = target.indexOf("*");
			if (index === -1) continue;
			const end = target.lastIndexOf("/", index);
			directories.add(join(fs, root, target.slice(0, end)));
		}
	}
	return [...directories].filter((directory) => {
		for (
			let child = directory, parent = dirname(fs, child);
			parent !== child;
			child = parent, parent = dirname(fs, child)
		) {
			if (directories.has(parent)) return false;
		}
		return true;
	});
};

/**
 * Returns the subpaths that lead to a file.
 * @param {ContextSubpaths} subpaths subpaths
 * @param {string} file path of the file relative to the package root, e.g. `./dir/file.js`
 * @returns {string[]} subpaths
 */
const getSubpathsOfFile = ({ mappings }, file) => {
	/** @type {string[]} */
	const result = [];
	for (const mapping of mappings) {
		for (const target of mapping.targets) {
			/** @type {string} */
			let subpath;
			if (target.includes("*")) {
				const text = matchTarget(target, file);
				if (text === undefined) continue;
				subpath = mapping.key.split("*").join(text);
			} else {
				if (target !== file) continue;
				subpath = mapping.key;
			}
			// A more specific key takes the subpath, or excludes it
			if (
				mappings.find(({ key }) => matchesSubpath(key, subpath)) === mapping
			) {
				result.push(subpath);
			}
		}
	}
	return result;
};

module.exports.getSubpathDirectories = getSubpathDirectories;
module.exports.getSubpathsOfFile = getSubpathsOfFile;
