/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import Compilation from "../Compilation.js" */

/**
 * A compilation followed by every child compilation below it. Children share
 * the root's configuration, so a setting only one of them uses is still used.
 * @param {Compilation} compilation the root compilation
 * @returns {Compilation[]} the compilation and its descendants
 */
const getCompilationTree = (compilation) => {
	const tree = [compilation];

	// The array grows while it is walked, which reaches children of children.
	for (const current of tree) {
		for (const child of current.children) tree.push(child);
	}

	return tree;
};

module.exports = getCompilationTree;
