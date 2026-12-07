/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Compiles a JavaScript file in ironclad's subset to a WebAssembly module, with
 * Binaryen as the backend. It reads the file with webpack's own parser and, for
 * now, accepts only a program with no statements: each construct joins as the
 * compiler learns it, and anything else is refused with its location.
 */

const fs = require("fs");
const path = require("path");
const syntax = require("../../lib/javascript/syntax");
const LocConverter = require("../../lib/util/LocConverter");

const { Field, NodeType, Part } = syntax.parser;
const JavascriptSourceProcessor = syntax.SourceProcessor;

/** @import { JavascriptPath } from "../../lib/javascript/syntax-parser.js" */

/** @type {Map<number, string>} */
const NODE_TYPE_NAMES = new Map(
	Object.keys(NodeType).map((name) => [
		NodeType[/** @type {keyof typeof NodeType} */ (name)],
		name
	])
);

/**
 * @param {JavascriptPath} site the path at the program
 * @returns {number[]} the program's statements, directives left out
 */
const statementsOf = (site) => {
	const program = site.node;
	/** @type {number[]} */
	const statements = [];
	const count = site.fieldCount(Field.body, program);
	for (let i = 0; i < count; i++) {
		const statement = site.field(i, Field.body, program);
		if (statement !== 0 && site.textOf(Part.directive, statement) === null) {
			statements.push(statement);
		}
	}
	return statements;
};

/**
 * @param {string} code the source
 * @param {string} file its name, for messages
 * @returns {Promise<Uint8Array<ArrayBuffer>>} the WebAssembly module
 */
const compile = async (code, file) => {
	/** @type {{ type: string, start: number }[]} */
	const refused = [];
	new JavascriptSourceProcessor()
		.use({
			[NodeType.Program]: (site) => {
				for (const statement of statementsOf(site)) {
					refused.push({
						type: NODE_TYPE_NAMES.get(site.type(statement)) || "statement",
						start: site.start(statement)
					});
				}
			}
		})
		.process(code, { sourceType: "script" });
	if (refused.length > 0) {
		const locations = new LocConverter(code, "javascript");
		throw new Error(
			refused
				.map(({ type, start }) => {
					const { line, column } = locations.get(start);
					return `${file}:${line}:${column + 1}: ${type} is not supported yet`;
				})
				.join("\n")
		);
	}
	const { default: binaryen } = await import("binaryen");
	const module = new binaryen.Module();
	try {
		// Binaryen copies the binary out of its own memory into a fresh buffer.
		return /** @type {Uint8Array<ArrayBuffer>} */ (module.emitBinary());
	} finally {
		module.dispose();
	}
};

/**
 * @param {string[]} args the command line after the script
 * @returns {Promise<void>} once the module is written
 */
const main = async (args) => {
	const outputIndex = args.indexOf("-o");
	const input = args.find(
		(arg, index) => index !== outputIndex + 1 && arg !== "-o"
	);
	if (!input || outputIndex === -1 || !args[outputIndex + 1]) {
		throw new Error("usage: compile.js <file> -o <module.wasm>");
	}
	const file = path.resolve(input);
	const binary = await compile(fs.readFileSync(file, "utf8"), input);
	fs.writeFileSync(path.resolve(args[outputIndex + 1]), binary);
};

module.exports = { compile };

if (require.main === module) {
	main(process.argv.slice(2)).catch((err) => {
		console.error(err.message);
		process.exitCode = 1;
	});
}
