/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { allowsSequences } = require("./terser-option-names");

/** @import { GivenCompressOptions } from "./syntax-printer.js" */

/**
 * Keeps the authored variable groups of a declaration setup when joining is
 * not explicitly enabled. Repeating those groups can save gzip despite raw growth.
 * @param {GivenCompressOptions} options the compressor options
 * @param {number} program the program
 * @param {boolean} asciiNames whether the names print as ASCII escapes
 * @returns {boolean} whether its variable setup stays separated
 */
const keepsVariableSetup = (options, program, asciiNames) => {
	if (options.defaults !== false || options.joinVars === true) return false;

	const { A, Field, NodeType, Part } = require("./syntax-parser");

	const count = A.fieldCount(Field.body, program);
	let names = 0;
	let previous = 0;
	let prefix = "";
	let repeatedPrefix = false;
	let assignedTail = false;
	for (let i = 0; i < count; i++) {
		const statement = A.field(i, Field.body, program);
		if (
			A.type(statement) === NodeType.VariableDeclaration &&
			A.textOf(Part.kind, statement) === "var"
		) {
			const size = A.fieldCount(Field.declarations, statement);
			for (let j = 0; j < size; j++) {
				if (
					A.type(
						A.field(0, Field.id, A.field(j, Field.declarations, statement))
					) !== NodeType.Identifier
				) {
					return false;
				}
			}
			const name = A.name(
				A.field(0, Field.id, A.field(0, Field.declarations, statement))
			);
			if (name.length >= 3 || (asciiNames && name.charCodeAt(0) > 127)) {
				const nextPrefix =
					asciiNames && name.charCodeAt(0) > 127 ? "\\u" : name.slice(0, 3);
				repeatedPrefix = repeatedPrefix || prefix === nextPrefix;
				prefix = nextPrefix;
			}
			names += size;
			previous = statement;
			continue;
		}
		if (
			i !== count - 1 ||
			previous === 0 ||
			A.type(statement) !== NodeType.ExpressionStatement
		) {
			return false;
		}
		const assignment = A.field(0, Field.expression, statement);
		const target = A.field(0, Field.left, assignment);
		if (
			A.type(assignment) !== NodeType.AssignmentExpression ||
			A.textOf(Part.operator, assignment) !== "=" ||
			A.type(target) !== NodeType.Identifier
		) {
			return false;
		}
		let matched = false;
		for (let j = 0; j < A.fieldCount(Field.declarations, previous); j++) {
			const declarator = A.field(j, Field.declarations, previous);
			if (A.field(0, Field.init, declarator) !== 0) return false;
			if (A.name(A.field(0, Field.id, declarator)) === A.name(target)) {
				matched = true;
			}
		}
		if (!matched || allowsSequences(options) || options.sideEffects !== true) {
			return false;
		}
		assignedTail = true;
	}
	return names > 1 && (repeatedPrefix || assignedTail);
};

module.exports = keepsVariableSetup;
