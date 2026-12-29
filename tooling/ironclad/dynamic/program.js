/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Finds the files of a CommonJS program: what it requires by name, and what
 * those require, each found as Node.js finds it.
 */

const fs = require("fs");
const { createRequire } = require("module");
const syntax = require("../../../lib/javascript/syntax");

const { Field, NodeType } = syntax.parser;

/** @import { Unit } from "./lower.js" */

// A file that asks for a mode itself, before its first statement.
const PRAGMA =
	/^(?:#!.*\n)?(?:\s|\/\/.*\n|\/\*(?:[^*]|\*(?!\/))*\*\/)*?\/\*\*\s*@ironclad\s+(dynamic|strict)\b/;

/**
 * @param {string} code a file's source
 * @returns {string} the mode it opens with, `@ironclad dynamic` or `@ironclad strict`, `""` for none
 */
const modeOf = (code) => {
	const found = PRAGMA.exec(code);
	return found === null ? "" : found[1];
};

/**
 * @param {string} code a file's source
 * @returns {Set<string>} what it requires by a literal
 */
const requestsOf = (code) => {
	/** @type {Set<string>} */
	const requests = new Set();
	new syntax.SourceProcessor()
		.use({
			[NodeType.CallExpression]: (site) => {
				const callee = site.field(0, Field.callee, site.node);
				const request = site.field(0, Field.arguments, site.node);
				if (
					site.type(callee) === NodeType.Identifier &&
					site.name(callee) === "require" &&
					site.fieldCount(Field.arguments, site.node) === 1 &&
					site.type(request) === NodeType.Literal &&
					typeof site.value(request) === "string"
				) {
					requests.add(String(site.value(request)));
				}
			}
		})
		.process(code, { sourceType: "script" });
	return requests;
};

/**
 * @param {string} file a program's absolute path
 * @param {boolean=} isDynamic whether a file that asks for no mode is dynamic; true by default
 * @returns {Unit[]} its files, itself first; what cannot be found throws when it is required
 */
const programUnits = (file, isDynamic = true) => {
	/** @type {Map<string, number>} */
	const places = new Map([[file, 0]]);
	/** @type {Unit[]} */
	const units = [];
	// The map grows as its files are read, and is read in that order.
	for (const name of places.keys()) {
		const text = fs.readFileSync(name, "utf8");
		if (name.endsWith(".json")) {
			units.push({
				code: `module.exports = ${text};`,
				file: name,
				goal: "commonjs"
			});
			continue;
		}
		const { resolve } = createRequire(name);
		/** @type {Map<string, number>} */
		const requires = new Map();
		const mode = modeOf(text);
		const isStrict = isDynamic ? mode === "strict" : mode !== "dynamic";
		for (const request of requestsOf(text)) {
			// A strict file links those of its own program only.
			if (isStrict && !request.startsWith(".")) continue;
			/** @type {string} */
			let found;
			try {
				found = resolve(request);
			} catch (_err) {
				continue;
			}
			// A module of Node.js itself has no file to compile.
			if (!fs.existsSync(found)) continue;
			let place = places.get(found);
			if (place === undefined) {
				place = places.size;
				places.set(found, place);
			}
			requires.set(request, place);
		}
		units.push({
			code: text,
			file: name,
			goal: "commonjs",
			requires,
			isStrict
		});
	}
	return units;
};

module.exports = { programUnits, requestsOf };
