"use strict";

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

// every pattern holds a `..`: `fs.globSync` folds `<name>/..` as minimatch
// does and walks only `**/..` on disk, while `exclude` folds both as text
/** @type {(string | { from: string, ignore: string[] })[]} */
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
	"tree/src/**/../sub/**/*.txt",
	// `exclude` prunes every directory it names, the ones `from` names too
	{ from: "tree/src/sub/deep/*.txt", ignore: ["tree/src/sub"] },
	{ from: "tree/src/sub/b.txt", ignore: ["tree/src/sub"] },
	{ from: "tree/src/sub/deep", ignore: ["tree/src/sub"] },
	{ from: "tree/src/sub/**/../*.txt", ignore: ["tree/src"] },
	{ from: "tree/**/../*.txt", ignore: ["tree/src"] },
	{ from: "tree/src/**/*.txt", ignore: ["tree/src/sub/**/../*.txt"] },
	{ from: "tree/src/**/*.txt", ignore: ["tree/src/*/../sub/*.txt"] }
];

// what webpack copies where `fs.globSync` before Node.js 24 disagrees: it
// dropped some `..` continuations its own walk reaches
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
	"tree/**/../../tree/*.txt": ["tree/a.txt"]
};

/**
 * @param {string | { from: string, ignore: string[] }} pattern glob, or one with globs to exclude
 * @returns {string[]} files `fs.globSync` matches, relative with `/` separators
 */
const globWithNode = (pattern) =>
	fs
		.globSync(typeof pattern === "string" ? pattern : pattern.from, {
			cwd: __dirname,
			exclude: typeof pattern === "string" ? undefined : pattern.ignore
		})
		.filter((file) => fs.statSync(path.join(__dirname, file)).isFile())
		.map((file) => path.normalize(file).split(path.sep).join("/"))
		.sort();

/** @type {Configuration} */
module.exports = {
	output: {
		copy: PATTERNS.map((pattern, index) => ({
			from: typeof pattern === "string" ? pattern : pattern.from,
			to: `p${index}`,
			// `fs.globSync` has no option for it and leaves dot files out
			globOptions: {
				dot: false,
				ignore: typeof pattern === "string" ? undefined : pattern.ignore
			}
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
