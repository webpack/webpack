/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// Fails `yarn lint` when two classes under lib/ share a name `generate-types.js`
// cannot tell apart by directory: it publishes such classes in `types.d.ts` as
// `<Directory><Name>`, and otherwise falls back to names that renumber.

const fs = require("fs");
const path = require("path");

const LIB_ROOT = path.resolve(__dirname, "../lib");
const CLASS_DECLARATION_REGEXP = /^class ([A-Za-z_$][\w$]*)/gm;
// A language's syntax layer, the only place a class name may repeat: its
// namespace (`webpack.css.syntax.parser`) already names the language.
const SYNTAX_LAYER_REGEXP =
	/^(?:css|html|javascript|markdown)\/syntax[^/]*\.js$/;

/**
 * Maps every top-level class declared under a directory to the files declaring it.
 * @param {string} directory directory to walk
 * @param {Map<string, string[]>} declarations class name to its files, relative to `LIB_ROOT`
 * @returns {Map<string, string[]>} the same map, for chaining
 */
const collectClassDeclarations = (directory, declarations = new Map()) => {
	for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
		const absolute = path.join(directory, entry.name);

		if (entry.isDirectory()) {
			collectClassDeclarations(absolute, declarations);
			continue;
		}

		if (!entry.name.endsWith(".js")) continue;

		const file = path.relative(LIB_ROOT, absolute).replace(/\\/g, "/");

		for (const [, name] of fs
			.readFileSync(absolute, "utf8")
			.matchAll(CLASS_DECLARATION_REGEXP)) {
			const files = declarations.get(name);

			if (files) {
				files.push(file);
			} else {
				declarations.set(name, [file]);
			}
		}
	}

	return declarations;
};

/**
 * The name `generate-types.js` gives a class whose bare name clashes.
 * @param {string} name the class name
 * @param {string} file its file, relative to `LIB_ROOT`
 * @returns {string | undefined} `<Directory><Name>`, undefined for a file in `lib/` itself
 */
const qualifiedName = (name, file) => {
	const parts = file.split("/");
	if (parts.length < 2) return undefined;
	const directory = parts[parts.length - 2]
		.split(/[^A-Za-z0-9]+/)
		.map((word) => `${word.charAt(0).toUpperCase()}${word.slice(1)}`)
		.join("");
	return `${directory}${name}`;
};

const declarations = collectClassDeclarations(LIB_ROOT);
const collisions = [...declarations]
	.filter(([name, files]) => {
		if (files.length < 2) return false;
		if (files.some((file) => !SYNTAX_LAYER_REGEXP.test(file))) return true;
		const qualified = files.map((file) => qualifiedName(name, file));
		return (
			qualified.some(
				(other) => other === undefined || declarations.has(other)
			) || new Set(qualified).size !== qualified.length
		);
	})
	.sort(([a], [b]) => a.localeCompare(b));

if (collisions.length > 0) {
	for (const [name, files] of collisions) {
		console.error(`\`${name}\` is declared in ${files.join(" and ")}`);
	}

	console.error(
		`Rename ${
			collisions.length === 1 ? "it" : "each"
		}: only a syntax layer's classes (lib/{css,html,javascript,markdown}/syntax*.js) may share a name, one per directory, and none may be another class's name with the directory in front (see "Naming" in docs/code-style.md).`
	);
	process.exitCode = 1;
} else {
	console.log(
		`lib/ declares ${declarations.size} class names, each one types.d.ts can tell apart`
	);
}
