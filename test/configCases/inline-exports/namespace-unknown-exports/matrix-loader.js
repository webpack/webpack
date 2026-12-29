"use strict";

const fs = require("fs");
const path = require("path");

/** @import { LoaderContext } from "../../../../" */

/**
 * @param {string} directory directory name
 * @returns {string[]} names of the files in it, without extension
 */
const list = (directory) =>
	fs
		.readdirSync(path.join(__dirname, directory))
		.map((file) => path.basename(file, ".js"));

/**
 * Exports `[shape, observer name, observe]` for each barrel shape and way to observe it.
 * @this {LoaderContext<Record<string, never>>}
 * @returns {string} code
 */
module.exports = function matrixLoader() {
	const chunk = this.resourceQuery.slice(1);
	/** @type {string[]} */
	const imports = [];
	/** @type {string[]} */
	const cases = [];
	for (const shape of list("shapes")) {
		for (const observer of list("observers")) {
			const name = `observe${imports.length}`;
			imports.push(
				`import { observe as ${name} } from "./observers/${observer}?${shape}&${chunk}";\n`
			);
			cases.push(`\t["${shape}", "${observer}", ${name}]`);
		}
	}
	return `${imports.join("")}\nexport const cases = [\n${cases.join(",\n")}\n];\n`;
};
