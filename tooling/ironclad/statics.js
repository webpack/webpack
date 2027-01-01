/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const syntax = require("../../lib/javascript/syntax");

const { typeMarkers } = require("./markers");

const { Field, Flag, NodeType, Part, parseProgram } = syntax.parser;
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

/**
 * @param {string} code a file's code
 * @param {number} start where a declaration, or what it gives, starts
 * @returns {string} the JSDoc right before it, past a cast's `(`, or `""`
 */
const jsdocBefore = (code, start) => {
	const from = code.lastIndexOf("/**", start);
	const doc = from === -1 ? "" : code.slice(from, start).replace(/[\s(]+$/, "");
	return doc.indexOf("*/") === doc.length - 2 ? doc : "";
};

/**
 * @param {JavascriptPath} site the path
 * @param {number} pattern a parameter, or what a declaration declares
 * @param {Set<string>} names where to put each name it binds
 */
const bindPattern = (site, pattern, names) => {
	switch (site.type(pattern)) {
		case NodeType.Identifier:
			names.add(site.name(pattern));
			break;
		case NodeType.Property:
			bindPattern(site, site.field(0, Field.value, pattern), names);
			break;
		case NodeType.AssignmentPattern:
			bindPattern(site, site.field(0, Field.left, pattern), names);
			break;
		default:
			for (const child of site.children(pattern)) {
				bindPattern(site, child, names);
			}
	}
};

/**
 * @param {JavascriptPath} site the path
 * @param {number} scope a block, a loop, a `catch` or a function
 * @returns {Set<string>} the names it declares itself, not in a block inside
 */
const declaredIn = (site, scope) => {
	/** @type {Set<string>} */
	const names = new Set();
	if (FUNCTIONS.has(site.type(scope))) {
		for (let i = 0; i < site.fieldCount(Field.params, scope); i++) {
			bindPattern(site, site.field(i, Field.params, scope), names);
		}
		if (site.type(scope) === NodeType.FunctionExpression) {
			bindPattern(site, site.field(0, Field.id, scope), names);
		}
	} else if (site.type(scope) === NodeType.CatchClause) {
		bindPattern(site, site.field(0, Field.param, scope), names);
	} else if (site.type(scope) !== NodeType.Program) {
		for (const child of site.children(scope)) {
			const type = site.type(child);
			if (type === NodeType.VariableDeclaration) {
				for (const declarator of site.children(child)) {
					bindPattern(site, site.field(0, Field.id, declarator), names);
				}
			} else if (
				type === NodeType.FunctionDeclaration ||
				type === NodeType.ClassDeclaration
			) {
				bindPattern(site, site.field(0, Field.id, child), names);
			}
		}
	}
	return names;
};

/**
 * What a file's module-level `FnOnce<F>` functions are, and where each is read:
 * Rust's `static`, which nothing moves out of but `main`, the top-level code.
 * @typedef {object} OnceStatics
 * @property {Map<string, number>} names each one, with what it is given
 * @property {{ name: string, start: number, isInside: boolean }[]} uses each place naming one, and whether a function holds it
 * @property {{ name: string, start: number }[]} unwrapped each given to a name typed as a function called again
 */

/**
 * @param {JavascriptPath} site the path, at the program
 * @param {string} code the file's code
 * @returns {OnceStatics} its `FnOnce<F>` functions
 */
const onceStatics = (site, code) => {
	/** @type {OnceStatics} */
	const found = { names: new Map(), uses: [], unwrapped: [] };
	const { names, uses, unwrapped } = found;
	if (!code.includes("FnOnce<")) return found;
	for (const statement of site.children(site.node)) {
		if (site.type(statement) !== NodeType.VariableDeclaration) continue;
		const doc = jsdocBefore(code, site.start(statement));
		for (const declarator of site.children(statement)) {
			const id = site.field(0, Field.id, declarator);
			const init = site.field(0, Field.init, declarator);
			if (init === 0 || site.type(id) !== NodeType.Identifier) continue;
			const given =
				site.type(init) === NodeType.Identifier && names.has(site.name(init));
			const isTyped = /@(?:type|param|returns)\b/.test(doc);
			if (
				typeMarkers(doc).includes("once") ||
				typeMarkers(jsdocBefore(code, site.start(init))).includes("once") ||
				(given && !isTyped)
			) {
				names.set(site.name(id), init);
			} else if (given) {
				unwrapped.push({ name: site.name(init), start: site.start(init) });
			}
		}
	}
	/**
	 * @param {number} node a node
	 * @param {Set<string>} hidden the names declared around it, past the module's
	 * @param {boolean} isInside whether a function holds it
	 */
	const visit = (node, hidden, isInside) => {
		const type = site.type(node);
		if (type === NodeType.Identifier) {
			const name = site.name(node);
			if (names.has(name) && !hidden.has(name)) {
				uses.push({ name, start: site.start(node), isInside });
			}
			return;
		}
		// What a name is not: a property's key, or the name a declaration gives.
		let left = 0;
		if (type === NodeType.MemberExpression && !site.flag(Flag.computed, node)) {
			left = site.field(0, Field.property, node);
		} else if (
			(type === NodeType.Property ||
				type === NodeType.PropertyDefinition ||
				type === NodeType.MethodDefinition) &&
			!site.flag(Flag.computed, node)
		) {
			left = site.field(0, Field.key, node);
			if (left === site.field(0, Field.value, node)) left = 0;
		} else if (
			type === NodeType.VariableDeclarator &&
			site.type(site.field(0, Field.id, node)) === NodeType.Identifier
		) {
			left = site.field(0, Field.id, node);
		} else if (
			type === NodeType.AssignmentExpression &&
			site.textOf(Part.operator, node) === "=" &&
			site.type(site.field(0, Field.left, node)) === NodeType.Identifier
		) {
			left = site.field(0, Field.left, node);
		}
		const own = declaredIn(site, node);
		const inner = own.size === 0 ? hidden : new Set([...hidden, ...own]);
		const within =
			isInside ||
			FUNCTIONS.has(type) ||
			type === NodeType.PropertyDefinition ||
			type === NodeType.StaticBlock;
		for (const child of site.children(node)) {
			if (child !== left) visit(child, inner, within);
		}
	};
	if (names.size > 0) visit(site.node, new Set(), false);
	return found;
};

module.exports = { jsdocBefore, loadTimeClasses, onceStatics };
