"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Stats } from "fs" */
/** @import { Configuration, ConfigurationEnv } from "../../../../" */

const PLUGIN_NAME = "BuildSymlinkedTreePlugin";

/**
 * Removes the tree, unlinking a symbolic link rather than descending into what
 * it points at. `fs.rmSync` is newer than the Node version a fixture runs on.
 * @param {string} target path to remove
 * @returns {void}
 */
const removeTree = (target) => {
	/** @type {Stats} */
	let stats;
	try {
		stats = fs.lstatSync(target);
	} catch (_err) {
		return;
	}
	if (stats.isSymbolicLink()) {
		try {
			fs.unlinkSync(target);
		} catch (_err) {
			// a junction on Windows unlinks as a directory
			fs.rmdirSync(target);
		}
		return;
	}
	if (stats.isDirectory()) {
		for (const entry of fs.readdirSync(target)) {
			removeTree(path.join(target, entry));
		}
		fs.rmdirSync(target);
		return;
	}
	fs.unlinkSync(target);
};

/**
 * Builds `real/a.txt`, a `link` to that directory, a `loop` inside it pointing
 * back at the base, and a relative link to the file.
 * @param {string} source where the tree is built
 * @returns {void}
 */
const buildTree = (source) => {
	removeTree(source);
	fs.mkdirSync(path.join(source, "real"), { recursive: true });
	fs.writeFileSync(path.join(source, "real/a.txt"), "a");
	fs.symlinkSync(
		path.join(source, "real"),
		path.join(source, "link"),
		"junction"
	);
	fs.symlinkSync(source, path.join(source, "real/loop"), "junction");
	// relative, so it still resolves once the link and its target are copied
	fs.symlinkSync("real/a.txt", path.join(source, "relative.txt"), "file");
};

/**
 * Builds `a/x.txt` and `b/y.txt`, each beside a `link` to the same `shared`.
 * @param {string} source where the tree is built
 * @returns {void}
 */
const buildAliasTree = (source) => {
	removeTree(source);
	for (const [name, file] of [
		["a", "x.txt"],
		["b", "y.txt"],
		["shared", "s.md"]
	]) {
		fs.mkdirSync(path.join(source, name), { recursive: true });
		fs.writeFileSync(path.join(source, name, file), name);
	}
	for (const name of ["a", "b"]) {
		fs.symlinkSync(
			path.join(source, "shared"),
			path.join(source, name, "link"),
			"junction"
		);
	}
};

/**
 * The tree carries symlinks, so it is built outside the repository, next to the
 * suite's own output: two suites rebuild it while the other may be copying it.
 * @type {(env: ConfigurationEnv | undefined, argv: { testPath: string }) => Configuration}
 */
module.exports = (env, { testPath }) => {
	const source = `${testPath}-source`;
	const aliasSource = `${testPath}-alias`;
	return {
		output: {
			copy: [
				{ from: source },
				{
					from: source,
					globOptions: { followSymlinks: false },
					to: "no-follow"
				},
				// `stat` reports a file link as a plain file, so nothing but `lstat`
				// says a `from` naming it names a link
				{
					from: path.join(source, "relative.txt"),
					globOptions: { followSymlinks: false },
					to: "named-link"
				},
				{ from: path.join(source, "relative.txt"), to: "named-followed" },
				// `**` enters `link` but not `loop`, which leads back to `source`
				{ from: `${source}/**/../real/*.txt`, to: "parent-link" },
				// two links to one directory are two branches, not a cycle
				{ from: `${aliasSource}/*/**/../*.txt`, to: "alias-parent" },
				// as `fs.globSync`, each path to a file is a match of its own
				{ from: aliasSource, to: "alias-all" },
				// the walk from `aliasSource` covers `a` and `b`, both links included
				{ from: `${aliasSource}/*/**/../**/*.md`, to: "alias-overlap" },
				// `**` does not enter `loop`, but `..` still leaves it
				{ from: `${source}/real/**/../*.txt`, to: "loop-parent" },
				{
					// `ignore` is resolved from the context, which the tree is outside of
					context: source,
					from: source,
					globOptions: { followSymlinks: false, ignore: ["**/relative.txt"] },
					to: "ignored-link"
				}
			]
		},
		plugins: [
			(compiler) => {
				compiler.hooks.environment.tap(PLUGIN_NAME, () => {
					buildTree(source);
					buildAliasTree(aliasSource);
				});
			}
		]
	};
};
