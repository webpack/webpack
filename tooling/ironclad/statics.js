/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const syntax = require("../../lib/javascript/syntax");

const { Field, Flag, NodeType, parseProgram } = syntax.parser;
const JavascriptSourceProcessor = syntax.SourceProcessor;

/** @import { JavascriptPath } from "../../lib/javascript/syntax-parser.js" */

/** @type {Set<number>} */
const FUNCTIONS = new Set([
	NodeType.FunctionDeclaration,
	NodeType.FunctionExpression,
	NodeType.ArrowFunctionExpression
]);

/**
 * @param {JavascriptPath} site the path, at a node
 * @returns {string | null} `""` when no function encloses the node; the name of
 * the top-level function that does, directly; `null` for any other function
 */
const enclosingFunction = (site) => {
	for (let level = 0; ; level++) {
		const node = site.ancestor(level);
		if (node === 0) return "";
		if (!FUNCTIONS.has(site.type(node))) continue;
		const outer = site.ancestor(level + 1);
		if (site.type(node) === NodeType.FunctionDeclaration) {
			return site.type(outer) === NodeType.Program
				? site.name(site.field(0, Field.id, node))
				: null;
		}
		// `const f = (…) => …` at the top level.
		if (
			site.type(outer) === NodeType.VariableDeclarator &&
			site.type(site.ancestor(level + 3)) === NodeType.Program
		) {
			const id = site.field(0, Field.id, outer);
			return site.type(id) === NodeType.Identifier ? site.name(id) : null;
		}
		return null;
	}
};

/**
 * @param {JavascriptPath} site the path, at an identifier
 * @returns {boolean} whether it names a property, not a binding: `o.name`, `{ name: v }`
 */
const isPropertyName = (site) => {
	const parent = /** @type {number} */ (site.parent);
	if (site.flag(Flag.computed, parent)) return false;
	switch (site.type(parent)) {
		case NodeType.MemberExpression:
			return site.field(0, Field.property, parent) === site.node;
		case NodeType.Property:
			return (
				!site.flag(Flag.shorthand, parent) &&
				site.field(0, Field.key, parent) === site.node
			);
		case NodeType.PropertyDefinition:
		case NodeType.MethodDefinition:
			return site.field(0, Field.key, parent) === site.node;
		default:
			return false;
	}
};

/**
 * @param {JavascriptPath} site the path, at an identifier
 * @returns {boolean} whether it is the name a declaration gives
 */
const isDeclared = (site) => {
	const parent = /** @type {number} */ (site.parent);
	switch (site.type(parent)) {
		case NodeType.VariableDeclarator:
		case NodeType.FunctionDeclaration:
		case NodeType.ClassDeclaration:
			return site.field(0, Field.id, parent) === site.node;
		default:
			return false;
	}
};

/**
 * Which classes only the program's loading makes: each `new C` outside every
 * function, or in a top-level function only called outside every function. Their instances
 * live as long as the program, as Rust's `&'static` values do.
 * @param {{ code: string }[]} sources every file of the program
 * @returns {Set<string>} those classes
 */
const loadTimeClasses = (sources) => {
	// Each class by where each `new` of it runs, as `enclosingFunction` names it.
	/** @type {Map<string, Set<string | null>>} */
	const made = new Map();
	// Each name read inside a function: a function so named runs after loading.
	/** @type {Set<string>} */
	const readLater = new Set();
	for (const { code } of sources) {
		try {
			parseProgram(code, 0, { sourceType: "script" });
		} catch (_err) {
			// A source that does not parse makes nothing: its checker says why.
			continue;
		}
		new JavascriptSourceProcessor()
			.use({
				[NodeType.NewExpression]: (site) => {
					const callee = site.field(0, Field.callee, site.node);
					if (site.type(callee) !== NodeType.Identifier) return;
					const name = site.name(callee);
					let where = made.get(name);
					if (where === undefined) made.set(name, (where = new Set()));
					where.add(enclosingFunction(site));
				},
				[NodeType.Identifier]: (site) => {
					if (isPropertyName(site) || isDeclared(site)) return;
					const parent = /** @type {number} */ (site.parent);
					const called =
						site.type(parent) === NodeType.CallExpression &&
						site.field(0, Field.callee, parent) === site.node;
					// A function exported or passed on may run any time.
					if (!called || enclosingFunction(site) !== "") {
						readLater.add(site.name());
					}
				}
			})
			.process(code, { sourceType: "script" });
	}
	/** @type {Set<string>} */
	const classes = new Set();
	for (const [name, where] of made) {
		if (
			[...where].every(
				(function_) =>
					function_ === "" || (function_ !== null && !readLater.has(function_))
			)
		) {
			classes.add(name);
		}
	}
	return classes;
};

module.exports = { loadTimeClasses };
