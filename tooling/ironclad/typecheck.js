/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The start of ironclad's own type checker: reads the type each declaration is
 * written with in JSDoc and the compiler's number type it stands for, across
 * `@typedef` and `@import`. Checking what the types allow comes next.
 */

const syntax = require("../../lib/javascript/syntax");
const LocConverter = require("../../lib/util/LocConverter");
const types = require("./types");

const { Field, Flag, NodeType, Part, parseProgram } = syntax.parser;
const JavascriptSourceProcessor = syntax.SourceProcessor;

/** @import { CollectedComment as Comment, JavascriptPath } from "../../lib/javascript/syntax-parser.js" */

/**
 * @typedef {object} Declaration
 * @property {"variable" | "parameter" | "return"} kind what is declared
 * @property {string} name the variable's or parameter's name, the function's for a return
 * @property {number} line where its name is, 1-based
 * @property {number} column where its name is, 1-based
 * @property {string | null} written the JSDoc type it is written with, `null` for none
 * @property {string | null} type the number type that stands for, `null` for none
 */

/**
 * @param {string} code source
 * @param {Comment[]} comments its comments, in source order
 * @param {number} position where a declaration starts
 * @returns {string} the text of the block comment right before it, or `""`
 */
const docBefore = (code, comments, position) => {
	for (let index = comments.length - 1; index >= 0; index--) {
		const comment = comments[index];
		if (comment.end > position) continue;
		return comment.type === "Block" &&
			/^\s*$/.test(code.slice(comment.end, position))
			? code.slice(comment.start, comment.end)
			: "";
	}
	return "";
};

/**
 * @param {string} doc a JSDoc comment's text
 * @param {string} name a parameter's name
 * @returns {string | null} the type its `@param` tag writes
 */
const parameterType = (doc, name) => {
	const regexp = /@param\s*(?=\{)/g;
	for (let match = regexp.exec(doc); match !== null; match = regexp.exec(doc)) {
		const type = types.tagType(doc.slice(match.index), "param");
		if (type === null) continue;
		const after = doc.slice(match.index + match[0].length + type.length + 2);
		const written = /^\s*\[?([A-Za-z_$][\w$]*)/.exec(after);
		if (written !== null && written[1] === name) {
			return type.replace(/[=]$/, "");
		}
	}
	return null;
};

/**
 * @param {string} code a JavaScript file's source
 * @param {string} filename its absolute path, to follow `@import` from
 * @returns {Declaration[]} every variable, parameter and return it declares, in source order
 */
const declarationTypes = (code, filename) => {
	/** @type {Comment[]} */
	const comments = [];
	parseProgram(code, 0, { sourceType: "script", comments });
	const locations = new LocConverter(code, "javascript");
	/** @type {(Declaration & { start: number })[]} */
	const declarations = [];

	/**
	 * @param {Declaration["kind"]} kind what is declared
	 * @param {string} name its name
	 * @param {number} start where the name is
	 * @param {string | null} written its JSDoc type
	 */
	const add = (kind, name, start, written) => {
		const { line, column } = locations.get(start);
		declarations.push({
			kind,
			name,
			line,
			column: column + 1,
			written,
			type: written === null ? null : types.numberType(written, filename),
			start
		});
	};

	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} fn a function node
	 * @param {string} name what to call it
	 * @param {number} start where its name is
	 * @param {string} doc the JSDoc documenting it
	 */
	const addFunction = (site, fn, name, start, doc) => {
		const count = site.fieldCount(Field.params, fn);
		for (let i = 0; i < count; i++) {
			let parameter = site.field(i, Field.params, fn);
			if (site.type(parameter) === NodeType.AssignmentPattern) {
				parameter = site.field(0, Field.left, parameter);
			} else if (site.type(parameter) === NodeType.RestElement) {
				parameter = site.field(0, Field.argument, parameter);
			}
			if (site.type(parameter) !== NodeType.Identifier) continue;
			const parameterName = site.name(parameter);
			add(
				"parameter",
				parameterName,
				site.start(parameter),
				parameterType(doc, parameterName)
			);
		}
		add(
			"return",
			name,
			start,
			types.tagType(doc, "returns") || types.tagType(doc, "return")
		);
	};

	new JavascriptSourceProcessor()
		.use({
			[NodeType.FunctionDeclaration]: (site) => {
				const id = site.field(0, Field.id, site.node);
				addFunction(
					site,
					site.node,
					site.name(id),
					site.start(id),
					docBefore(code, comments, site.start())
				);
			},
			[NodeType.VariableDeclaration]: (site) => {
				const doc = docBefore(code, comments, site.start());
				const count = site.fieldCount(Field.declarations, site.node);
				for (let i = 0; i < count; i++) {
					const declarator = site.field(i, Field.declarations, site.node);
					const id = site.field(0, Field.id, declarator);
					if (site.type(id) !== NodeType.Identifier) continue;
					const init = site.field(0, Field.init, declarator);
					const initType = init === 0 ? 0 : site.type(init);
					if (
						initType === NodeType.ArrowFunctionExpression ||
						initType === NodeType.FunctionExpression
					) {
						addFunction(site, init, site.name(id), site.start(id), doc);
					} else {
						add(
							"variable",
							site.name(id),
							site.start(id),
							types.tagType(doc, "type")
						);
					}
				}
			}
		})
		.process(code, { sourceType: "script" });
	return declarations
		.sort((a, b) => a.start - b.start)
		.map(({ start: _start, ...declaration }) => declaration);
};

/**
 * @typedef {object} Problem
 * @property {string} rule the broken rule's id, as `SUBSET.md` names it
 * @property {number} line where, 1-based
 * @property {number} column where, 1-based
 * @property {string} message what is wrong
 */

// Each rule `checkSubset` enforces, by id, with the message it reports.
const RULES = {
	"typed-parameter": "a parameter needs a `@param` type",
	"typed-return":
		"a function needs a `@returns` type, `void` when it returns nothing",
	"no-var": "`var` is function-scoped; declare it with `let` or `const`",
	"strict-equality": "`==` and `!=` convert their operands; use `===` or `!==`",
	"no-for-in":
		"`for…in` walks the prototype chain; iterate `Object.keys` or a `Map`",
	"no-with": "`with` makes names resolve at run time",
	"no-delete":
		"`delete` changes an object's layout; set the field to `undefined`",
	"no-arguments": "`arguments` has no fixed type; use a rest parameter",
	"no-eval": "code built at run time cannot be compiled ahead",
	"no-this": "`this` outside a class method has no type",
	"no-accessor":
		"a getter or setter runs code where a field is read or written",
	"no-proxy": "a `Proxy` runs code on every access"
};

/** @typedef {keyof typeof RULES} Rule */

/**
 * @param {JavascriptPath} site path at an identifier
 * @returns {boolean} whether it names a property, not a binding
 */
const isPropertyName = (site) => {
	const parent = site.parent;
	if (parent === null || site.flag(Flag.computed, parent)) return false;
	const type = site.type(parent);
	if (type === NodeType.MemberExpression) {
		return site.field(0, Field.property, parent) === site.node;
	}
	return (
		(type === NodeType.Property || type === NodeType.MethodDefinition) &&
		site.field(0, Field.key, parent) === site.node
	);
};

/**
 * @param {string} code a JavaScript file's source
 * @param {string} filename its absolute path, to follow `@import` from
 * @returns {Problem[]} each place it breaks a rule of ironclad's subset, in source order
 */
const checkSubset = (code, filename) => {
	const locations = new LocConverter(code, "javascript");
	/** @type {Problem[]} */
	const problems = [];

	/**
	 * @param {Rule} rule the broken rule
	 * @param {number} start where
	 */
	const report = (rule, start) => {
		const { line, column } = locations.get(start);
		problems.push({ rule, line, column: column + 1, message: RULES[rule] });
	};

	for (const declaration of declarationTypes(code, filename)) {
		if (declaration.written !== null || declaration.kind === "variable") {
			continue;
		}
		/** @type {Rule} */
		const rule =
			declaration.kind === "parameter" ? "typed-parameter" : "typed-return";
		const { line, column } = declaration;
		problems.push({ rule, line, column, message: RULES[rule] });
	}

	/**
	 * @param {JavascriptPath} site path at a call or `new`
	 */
	const checkCallee = (site) => {
		const callee = site.field(0, Field.callee, site.node);
		if (site.type(callee) !== NodeType.Identifier) return;
		const name = site.name(callee);
		if (name === "eval" || name === "Function") report("no-eval", site.start());
		if (name === "Proxy" && site.type() === NodeType.NewExpression) {
			report("no-proxy", site.start());
		}
	};

	/**
	 * @param {JavascriptPath} site path at a property or method
	 */
	const checkAccessor = (site) => {
		const kind = site.textOf(Part.kind);
		if (kind === "get" || kind === "set") report("no-accessor", site.start());
	};

	new JavascriptSourceProcessor()
		.use({
			[NodeType.VariableDeclaration]: (site) => {
				if (site.textOf(Part.kind) === "var") report("no-var", site.start());
			},
			[NodeType.BinaryExpression]: (site) => {
				const operator = site.textOf(Part.operator);
				if (operator === "==" || operator === "!=") {
					report("strict-equality", site.start());
				}
			},
			[NodeType.ForInStatement]: (site) => report("no-for-in", site.start()),
			[NodeType.WithStatement]: (site) => report("no-with", site.start()),
			[NodeType.UnaryExpression]: (site) => {
				if (site.textOf(Part.operator) === "delete") {
					report("no-delete", site.start());
				}
			},
			[NodeType.Identifier]: (site) => {
				if (site.name() === "arguments" && !isPropertyName(site)) {
					report("no-arguments", site.start());
				}
			},
			[NodeType.CallExpression]: checkCallee,
			[NodeType.NewExpression]: checkCallee,
			[NodeType.ThisExpression]: (site) => {
				if (!site.within(NodeType.MethodDefinition)) {
					report("no-this", site.start());
				}
			},
			[NodeType.Property]: checkAccessor,
			[NodeType.MethodDefinition]: checkAccessor
		})
		.process(code, { sourceType: "script" });
	return problems.sort((a, b) => a.line - b.line || a.column - b.column);
};

module.exports = { RULES, checkSubset, declarationTypes };
