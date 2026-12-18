"use strict";

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

// every pattern holds a `..`: `fs.globSync` folds `<name>/..` as minimatch
// does and walks only `**/..` on disk
const PATTERNS = [
	"tree/src/../*.txt",
	"tree/src/*/../*.txt",
	"tree/src/**/../*.txt",
	"tree/src/**/../shared/*.txt",
	"tree/src/**/../**/*.txt",
	"tree/src/**/../../*.txt",
	"tree/src/sub/**/../*.txt",
	"tree/src/sub/**/../../*.txt",
	"tree/src/sub/deep/**/../*.txt",
	"tree/src/sub/deep/deeper/**/../../../*.txt",
	"tree/*/../*.txt",
	"tree/*/*/../*.txt",
	"tree/**/../*.txt",
	"tree/**/../../tree/*.txt",
	"tree/*/**/../*.txt",
	"tree/src/*/**/../*.txt",
	"tree/{src,lib}/**/../*.txt",
	"tree/src/*/../sub/*.txt",
	"tree/src/s*/../*.txt",
	"tree/src/{sub,shared}/../*.txt",
	"tree/src/{sub,shared}/**/../*.txt",
	"tree/src/**/deep/../*.txt",
	"tree/src/**/../deep/*.txt",
	"tree/src/**/../**/../*.txt",
	"tree/src/*/../*/*.txt",
	"tree/src/*/*/../*.txt",
	"tree/src/sub/*/../../*.txt",
	"tree/src/nope/../*.txt",
	"tree/src/*/nope/../*.txt",
	"tree/src/**/nope/../*.txt",
	"tree/src/**/../.hidden/*.txt",
	"tree/src/**/.hidden/../*.txt",
	"tree/flat/**/../*.txt",
	"tree/flat/*/../*.txt",
	"tree/lib/**/../*/*.txt",
	"tree/lib/x/**/../../*.txt",
	"tree/src/./**/../*.txt",
	"tree/src/**/./../*.txt",
	"tree/src//**/../*.txt",
	"tree/src/sub/**/../**/*.md",
	"tree/src/**/../sub/**/*.txt"
];

// what webpack copies where `fs.globSync` disagrees: Node.js climbs out of
// `**` only from a directory holding one, and before 26 it also dropped some
// `..` continuations its own walk reaches (the first three)
const DIVERGENCES = {
	"tree/src/**/../../*.txt": [
		"tree/a.txt",
		"tree/src/a.txt",
		"tree/src/sub/b.txt"
	],
	"tree/src/sub/**/../../*.txt": [
		"tree/a.txt",
		"tree/src/a.txt",
		"tree/src/sub/b.txt"
	],
	"tree/**/../../tree/*.txt": ["tree/a.txt"],
	"tree/flat/**/../*.txt": ["tree/a.txt"],
	"tree/src/sub/deep/deeper/**/../../../*.txt": ["tree/src/a.txt"],
	"tree/lib/x/**/../../*.txt": ["tree/a.txt"]
};

/**
 * @param {string} pattern glob
 * @returns {string[]} files `fs.globSync` matches, relative with `/` separators
 */
const globWithNode = (pattern) =>
	fs
		.globSync(pattern, { cwd: __dirname })
		.filter((file) => fs.statSync(path.join(__dirname, file)).isFile())
		.map((file) => path.normalize(file).split(path.sep).join("/"))
		.sort();

/** @type {Configuration} */
module.exports = {
	output: {
		copy: PATTERNS.map((from, index) => ({
			from,
			to: `p${index}`,
			// `fs.globSync` has no option for it and leaves dot files out
			globOptions: { dot: false }
		}))
	},
	plugins: [
		new webpack.DefinePlugin({
			PATTERNS: JSON.stringify(PATTERNS),
			DIVERGENCES: JSON.stringify(DIVERGENCES),
			// `fs.globSync` is Node.js >= 22, and Bun ships its own engine
			NODE_GLOB: JSON.stringify(
				typeof fs.globSync === "function" && !process.versions.bun
					? PATTERNS.map(globWithNode)
					: null
			)
		})
	]
};
