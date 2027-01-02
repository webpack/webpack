/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait

	Wraps every allocation that is provably an object in a call that
	registers it with a FinalizationRegistry, so a run says which allocation
	sites produce objects the collector never reclaims.

	  node tooling/ironclad/instrument.js --run <entry> [--details] [--coverage]
	  node tooling/ironclad/instrument.js --emit <file>

	Instrumented code allocates differently from the real program — wrapping an
	object makes it escape, so V8 can no longer elide it. Read the survival
	counts, never the timings.
*/

"use strict";

const fs = require("fs");
const Module = require("module");
const path = require("path");
const { fileURLToPath, pathToFileURL } = require("url");
const syntax = require("../../lib/javascript/syntax");
const FileCache = require("./cache");
const coverage = require("./coverage");
const { Definitions, link } = require("./definitions");
const { mayBeModule } = require("./esm");
const { keepFiles } = require("./externals");
const { isDisposeSymbol } = require("./impls");
const {
	DROP_TAG_REGEXP,
	OBJECT_SITE_TYPES,
	STATIC_LIFETIME,
	fieldMarker,
	lifetimeOf,
	namedMarkers,
	removedMarkers,
	typeFieldMarker,
	typeLifetime,
	typeMarker,
	typeMarkers,
	withoutOwnership
} = require("./markers");
const { mutatingMethodsOf } = require("./mutability");
const runtime = require("./runtime");
const {
	isTagged,
	placesOf,
	tagProblems,
	taggedFile,
	withTags
} = require("./tags");
const types = require("./types");

const { Field, Flag, NodeType, Part, parseProgram } = syntax.parser;
const { analyzeScope } = syntax.scopes;
const JavascriptSourceProcessor = syntax.SourceProcessor;

/** @import { CollectedComment as Comment, JavascriptPath } from "../../lib/javascript/syntax-parser.js" */
/** @typedef {ReturnType<typeof syntax.scopes.analyzeScope>} ScopeAnalysis */
/** @typedef {ScopeAnalysis["globalScope"]} Scope */
/** @typedef {Record<number, (site: JavascriptPath) => void>} VisitorMap */
/** @typedef {{ position: number, text: string, depth: number, open: boolean }} Insertion */
/** @import { CoveragePlan } from "./coverage.js" */
/** @import { Instrumented } from "./definitions.js" */
/** @typedef {{ _compile(code: string, filename: string): void }} Compilable */
/** @typedef {{ line: number, column: number }} Location */

const RUNTIME_GLOBAL = "__ironclad";
// Holds the borrows one call takes, so they end when it returns or settles.
const CALL_FRAME = "__ironcladCall";

// What the last source was read as, which each step of its rewriting asks.
/** @type {{ code: string, type: "commonjs" | "module" }} */
let lastType = { code: "", type: "commonjs" };

/**
 * @param {string} code a source
 * @returns {"commonjs" | "module"} what it is read as: an ES module when it is none of the other and has an `import` or `export`
 */
const sourceTypeOf = (code) => {
	if (!mayBeModule(code)) return "commonjs";
	if (lastType.code === code) return lastType.type;
	/** @type {"commonjs" | "module"} */
	let type = "commonjs";
	try {
		parseProgram(code, 0, { sourceType: "commonjs" });
	} catch (_err) {
		type = "module";
	}
	lastType = { code, type };
	return type;
};

// What the file being instrumented is described with.
let definitions = new Definitions();

/**
 * Each node type's name, by its number.
 * @type {string[]}
 */
const TYPE_NAMES = [];
for (const name of Object.keys(NodeType)) {
	TYPE_NAMES[NodeType[/** @type {keyof typeof NodeType} */ (name)]] = name;
}

/**
 * @param {JavascriptPath} site the path
 * @param {number} node a node
 * @param {number} field the `Field` holding a single node
 * @returns {number} that node, `0` for none
 */
const child = (site, node, field) => site.field(0, field, node);

/**
 * @param {JavascriptPath} site the path
 * @param {number} node a node
 * @param {number} field the `Field` holding a list
 * @returns {number[]} the list's nodes, holes left out
 */
const listOf = (site, node, field) => {
	/** @type {number[]} */
	const items = [];
	const count = site.fieldCount(field, node);
	for (let i = 0; i < count; i++) {
		const item = site.field(i, field, node);
		if (item !== 0) items.push(item);
	}
	return items;
};

/**
 * @param {JavascriptPath} site the path
 * @param {number | null} parent a node, `0` or null for none
 * @param {number} field one of its `Field`s
 * @param {number} node another node
 * @returns {boolean} whether `node` is what `field` of `parent` holds
 */
const isIn = (site, parent, field, node) =>
	parent !== 0 && parent !== null && child(site, parent, field) === node;

/**
 * A method's body cannot be wrapped: `class C { m() {} }` has no place to put a
 * call around `m() {}`.
 * @param {JavascriptPath} site path at a function expression
 * @returns {boolean} true when wrapping it would not parse
 */
const isMethodBody = (site) => {
	const parent = site.parent;
	if (parent === null || !isIn(site, parent, Field.value, site.node)) {
		return false;
	}
	const type = site.type(parent);
	if (type === NodeType.MethodDefinition) return true;
	if (type !== NodeType.Property) return false;
	return (
		site.flag(Flag.method, parent) || site.textOf(Part.kind, parent) !== "init"
	);
};

/** @typedef {{ declared: string | null, lifetime: string | null, mutable: boolean }} Annotation */
/** @typedef {{ name: string, borrowed: Set<string>, borrowedMut: Set<string>, lentFrom: number | null, mutableSelf: boolean }} FunctionContract what a function's JSDoc says about its parameters and `this`, and where the first parameter a built-in lends its callback starts */

/**
 * @param {string} code source
 * @param {Comment[]} comments its comments, in source order
 * @param {number} position offset the site starts at
 * @returns {string} the text of every comment run up against it
 */
const commentsBefore = (code, comments, position) => {
	let text = "";
	let edge = position;
	for (let index = comments.length - 1; index >= 0; index--) {
		const comment = comments[index];
		if (comment.end > edge) continue;
		if (!/^[\s(]*$/.test(code.slice(comment.end, edge))) break;
		text = `${comment.value} ${text}`;
		edge = comment.start;
	}
	return text;
};

/**
 * @param {string} text a JSDoc comment's text
 * @param {"param" | "type"} tag the tag to read
 * @param {string | null} name the parameter `@param` names, `null` for `@type`
 * @returns {string | null} the type it writes, when it has no braces inside
 */
const jsdocType = (text, tag, name) => {
	const regexp =
		name === null
			? /@type\s+\{([^{}]*)\}/
			: new RegExp(`@param\\s+\\{([^{}]*)\\}\\s+\\[?${name}\\b`);
	const match = regexp.exec(text);
	return match ? withoutOwnership(match[1].trim()) : null;
};

/**
 * @param {string} code source
 * @param {Comment[]} comments its comments, in source order
 * @param {number} position offset the site starts at
 * @param {string=} field a destructured name's field: only the wrapper of its type in the declaration's
 * @returns {Annotation | null} marker and lifetime written immediately before it
 */
const annotationAt = (code, comments, position, field) => {
	// Every comment run up against the site counts, not the closest alone.
	let text = "";
	let edge = position;
	for (let index = comments.length - 1; index >= 0; index--) {
		const comment = comments[index];
		if (comment.end > edge) continue;
		// Only whitespace and grouping parens may sit between the two.
		if (!/^[\s(]*$/.test(code.slice(comment.end, edge))) break;
		text = `${comment.value} ${text}`;
		edge = comment.start;
	}
	if (field !== undefined) {
		const own = fieldMarker(text, field);
		return own === null
			? null
			: {
					declared: own === "mut" ? null : own,
					lifetime: null,
					mutable: own === "mut"
				};
	}
	// `/** @type {Mutable<T>} */`: the marker its type's wrapper stands for.
	const markers = typeMarkers(text);
	// `/** @type {RefCell<T, "static">} */`: the lifetime its type names.
	const lifetime = typeLifetime(text);
	if (markers.length === 0 && lifetime === null) return null;
	return {
		declared: markers.find((name) => name !== "mut") || null,
		lifetime,
		mutable: markers.includes("mut")
	};
};

/**
 * @param {string} text a JSDoc comment's text
 * @returns {boolean} whether it types the function itself `Move<F>`, Rust's `move ||`
 */
const hasMoveMarker = (text) => typeMarker(text) === "move";

// The drop method's key as written, Rust's `impl Drop`.
const DISPOSE_KEY = "[Symbol.dispose]";

/**
 * @param {JavascriptPath} site path at a function expression
 * @returns {{ start: number, node: number, method: string, kind: string } | null} the class it is a method of, and its name, `[Symbol.dispose]` for the drop, and kind
 */
const classOfMethod = (site) => {
	const definition = site.parent;
	if (
		definition === null ||
		site.type(definition) !== NodeType.MethodDefinition ||
		!isIn(site, definition, Field.value, site.node)
	) {
		return null;
	}
	const key = child(site, definition, Field.key);
	const owner = site.ancestor(2);
	const computed = site.flag(Flag.computed, definition);
	if (
		!owner ||
		(site.type(owner) !== NodeType.ClassDeclaration &&
			site.type(owner) !== NodeType.ClassExpression) ||
		(computed
			? !isDisposeSymbol(site, key)
			: site.type(key) !== NodeType.Identifier)
	) {
		return null;
	}
	return {
		start: site.start(owner),
		node: owner,
		method: computed ? DISPOSE_KEY : site.name(key),
		kind: /** @type {string} */ (site.textOf(Part.kind, definition))
	};
};

/**
 * A type before `const a = {}`, `Mutable<T>`, marks the statement, not the
 * expression, so the declaration is where the marker has to be looked for as well.
 * @param {JavascriptPath} site path at an allocation
 * @returns {number} offset of the declaration that introduces it, else its own
 */
const statementStart = (site) => {
	const declarator = site.parent;
	const declaration = site.ancestor(1);
	if (
		!isIn(site, declarator, Field.init, site.node) ||
		declaration === 0 ||
		site.type(declaration) !== NodeType.VariableDeclaration
	) {
		return site.start();
	}
	return site.start(declaration);
};

/** @type {Set<string>} what coverage counts as a function */
const FUNCTION_TYPES = new Set([
	"ArrowFunctionExpression",
	"FunctionDeclaration",
	"FunctionExpression"
]);

/** @type {Set<string>} loops whose head may declare a binding */
const FOR_TYPES = new Set(["ForInStatement", "ForOfStatement", "ForStatement"]);

/** What coverage counts: each function, and each statement but a block. */
const COVERED_TYPES = [
	...FUNCTION_TYPES,
	"BreakStatement",
	"ClassDeclaration",
	"ContinueStatement",
	"DebuggerStatement",
	"DoWhileStatement",
	"ExportAllDeclaration",
	"ExportDefaultDeclaration",
	"ExportNamedDeclaration",
	"ExpressionStatement",
	...FOR_TYPES,
	"IfStatement",
	"ImportDeclaration",
	"LabeledStatement",
	"ReturnStatement",
	"SwitchStatement",
	"ThrowStatement",
	"TryStatement",
	"VariableDeclaration",
	"WhileStatement",
	"WithStatement"
];

// Nodes a function's JSDoc may sit in front of instead of the function itself.
/** @type {Set<number>} */
const FUNCTION_HOLDERS = new Set([
	NodeType.AssignmentExpression,
	NodeType.ExportDefaultDeclaration,
	NodeType.ExportNamedDeclaration,
	NodeType.ExpressionStatement,
	NodeType.MethodDefinition,
	NodeType.Property,
	NodeType.PropertyDefinition,
	NodeType.VariableDeclaration,
	NodeType.VariableDeclarator
]);
const RETURNS_REGEXP = /@returns?\b([^\n]*)/g;

/**
 * @param {RegExp} regexp a global regexp
 * @param {string} text text to search
 * @returns {RegExpExecArray[]} every match
 */
const allMatches = (regexp, text) => {
	/** @type {RegExpExecArray[]} */
	const matches = [];
	regexp.lastIndex = 0;
	let match = regexp.exec(text);
	while (match !== null) {
		matches.push(match);
		match = regexp.exec(text);
	}
	return matches;
};

/**
 * @param {string} code source
 * @param {Comment[]} comments its comments, in source order
 * @param {JavascriptPath} site path at a function
 * @returns {Comment | null} the block comment documenting it
 */
const docOf = (code, comments, site) => {
	const positions = [site.start()];
	for (let level = 0; level < 4; level++) {
		const holder = site.ancestor(level);
		if (!holder || !FUNCTION_HOLDERS.has(site.type(holder))) break;
		positions.push(site.start(holder));
	}
	for (const position of positions) {
		for (let index = comments.length - 1; index >= 0; index--) {
			const comment = comments[index];
			if (comment.end > position) continue;
			if (
				comment.type === "Block" &&
				/^[\s(]*$/.test(code.slice(comment.end, position))
			) {
				return comment;
			}
			break;
		}
	}
	return null;
};

/**
 * The marker a value's cast gives its binding: the wrapper of its type.
 * @param {string} code source
 * @param {Comment[]} comments its comments, in source order
 * @param {number} position where the value starts
 * @returns {Annotation | null} the marker, or null for none
 */
const castAnnotation = (code, comments, position) => {
	for (let index = comments.length - 1; index >= 0; index--) {
		const comment = comments[index];
		if (comment.end > position) continue;
		if (!/^[\s(]*$/.test(code.slice(comment.end, position))) return null;
		const typed = typeMarker(comment.value);
		if (typed === null) return null;
		return {
			declared: typed === "mut" ? null : typed,
			lifetime: null,
			mutable: typed === "mut"
		};
	}
	return null;
};

/**
 * @param {string} code source
 * @param {number} start where a destructured name starts
 * @param {string} name the name
 * @returns {string} the field it takes: `b` of `{ a: b }` is `a`'s, a shorthand its own, and one of `[a, b]` its index
 */
const destructuredKey = (code, start, name) => {
	// In an array pattern a name is its element: its index.
	let depth = 0;
	let commas = 0;
	for (let index = start - 1; index >= 0; index--) {
		const char = code[index];
		if (char === ")" || char === "]" || char === "}") {
			depth++;
		} else if (char === "(" || char === "[" || char === "{") {
			if (depth === 0) {
				if (char === "[") return String(commas);
				break;
			}
			depth--;
		} else if (char === "," && depth === 0) {
			commas++;
		}
	}
	const renamed = /([A-Za-z_$][\w$]*)\s*:\s*$/.exec(
		code.slice(Math.max(0, start - 80), start)
	);
	return renamed === null ? name : renamed[1];
};

/**
 * @param {FunctionContract | undefined} contract what a function's JSDoc says of its parameters
 * @param {string | null} written the `@param` type of the pattern the name is in, if any
 * @param {string} key the field that name takes
 * @param {number} start where the name starts
 * @param {string} name a parameter's name, or one its pattern binds
 * @returns {boolean} whether the caller keeps what it names and lends it only to be read, so a write through it is refused here: a `Borrowed<T>` name is its proxy's to check
 */
const isLentParameter = (contract, written, key, start, name) => {
	if (contract === undefined) return false;
	if (contract.borrowed.has(name) || contract.borrowedMut.has(name)) {
		return false;
	}
	const own = written === null ? null : typeFieldMarker(written, key);
	if (own === "borrowMut") return false;
	const whole = written === null ? null : typeMarker(`@type {${written}}`);
	if (own === "borrow" || whole === "borrow") return true;
	if (whole === "borrowMut") return false;
	return contract.lentFrom !== null && start >= contract.lentFrom;
};

/**
 * @param {JavascriptPath} site path at a function
 * @returns {string | null} its name as `mutatingMethods` gives it: `Class.method`, `Class.get:name`, or a function's own
 */
const qualifiedName = (site) => {
	const parent = site.parent;
	if (parent !== null && site.type(parent) === NodeType.MethodDefinition) {
		const owner = site.ancestor(2);
		const id = owner === 0 ? 0 : child(site, owner, Field.id);
		const key = child(site, parent, Field.key);
		if (id === 0 || site.type(key) !== NodeType.Identifier) return null;
		const kind = site.textOf(Part.kind, parent);
		const prefix = kind === "get" || kind === "set" ? `${kind}:` : "";
		return `${site.name(id)}.${prefix}${site.name(key)}`;
	}
	if (site.type() === NodeType.FunctionDeclaration) {
		const id = child(site, site.node, Field.id);
		return id === 0 ? null : site.name(id);
	}
	return null;
};

/**
 * @param {JavascriptPath} site path at a function
 * @returns {string} the name a report can call it by
 */
const functionName = (site) => {
	const id = child(site, site.node, Field.id);
	if (id !== 0) return site.name(id);
	const parent = site.parent;
	if (parent === null) return "<anonymous>";
	const type = site.type(parent);
	if (type === NodeType.VariableDeclarator) {
		const declared = child(site, parent, Field.id);
		if (site.type(declared) === NodeType.Identifier) return site.name(declared);
	}
	if (
		(type === NodeType.CallExpression || type === NodeType.NewExpression) &&
		listOf(site, parent, Field.arguments).includes(site.node)
	) {
		const callee = site.source(child(site, parent, Field.callee));
		return `${type === NodeType.NewExpression ? "new " : ""}${callee} callback`;
	}
	if (type === NodeType.AssignmentExpression) {
		return site.source(child(site, parent, Field.left));
	}
	if (
		(type === NodeType.Property ||
			type === NodeType.MethodDefinition ||
			type === NodeType.PropertyDefinition) &&
		!site.flag(Flag.computed, parent)
	) {
		return site.source(child(site, parent, Field.key));
	}
	return "<anonymous>";
};

/**
 * The `=>` of a concise arrow, found by scanning from its last parameter so a
 * comment before the body — a JSDoc cast, say — cannot hold a false match.
 * @param {string} code source
 * @param {JavascriptPath} site path at an arrow function
 * @returns {number} the offset just past its `=>`
 */
const arrowEnd = (code, site) => {
	const params = listOf(site, site.node, Field.params);
	let index =
		params.length > 0 ? site.end(params[params.length - 1]) : site.start();
	while (index < code.length) {
		if (code.startsWith("/*", index)) {
			index = code.indexOf("*/", index + 2) + 2;
		} else if (code.startsWith("//", index)) {
			index = code.indexOf("\n", index + 2);
		} else if (code.startsWith("=>", index)) {
			return index + 2;
		} else {
			index++;
		}
	}
	return index;
};

/**
 * @param {JavascriptPath} site the path
 * @param {number} node an expression
 * @returns {number} the node a chain of member accesses starts from, else the node
 */
const baseOf = (site, node) => {
	let current = node;
	while (site.type(current) === NodeType.MemberExpression) {
		current = child(site, current, Field.object);
	}
	return current;
};

// `==` and `!=` compare objects by identity too.
const IDENTITY_OPERATORS = new Set(["===", "!==", "==", "!="]);
// The built-in lookups by identity, and how many leading arguments they compare.
const IDENTITY_LOOKUPS = new Map([
	["get", 1],
	["has", 1],
	["delete", 1],
	["indexOf", 1],
	["lastIndexOf", 1],
	["includes", 1]
]);

/**
 * @param {JavascriptPath} site the path
 * @param {number} operand an expression
 * @returns {boolean} whether it can evaluate to a borrowed object
 */
const mayBeBorrowed = (site, operand) => {
	// A sequence is left alone: a wrapper would turn `(a, b)` into two arguments.
	switch (site.type(operand)) {
		case NodeType.Literal:
		case NodeType.TemplateLiteral:
		case NodeType.UnaryExpression:
		case NodeType.BinaryExpression:
		case NodeType.UpdateExpression:
		case NodeType.SequenceExpression:
		case NodeType.SpreadElement:
			return false;
		case NodeType.Identifier:
			return site.name(operand) !== "undefined";
		default:
			return true;
	}
};

/**
 * @param {JavascriptPath} site the path
 * @param {number} callee a call's callee
 * @returns {number} how many leading arguments the call compares by identity
 */
const identityArguments = (site, callee) => {
	if (site.type(callee) !== NodeType.MemberExpression) return 0;
	if (site.flag(Flag.computed, callee)) return 0;
	const property = child(site, callee, Field.property);
	if (site.type(property) !== NodeType.Identifier) return 0;
	const name = site.name(property);
	const object = child(site, callee, Field.object);
	if (
		name === "is" &&
		site.type(object) === NodeType.Identifier &&
		site.name(object) === "Object"
	) {
		return 2;
	}
	return IDENTITY_LOOKUPS.get(name) || 0;
};

/**
 * Each name a binding pattern declares: `a`, `{ a, b: [c] }`, `...rest`, `a = 1`.
 * @param {JavascriptPath} site the path
 * @param {number} pattern a pattern
 * @param {number[]} names where to collect each identifier
 * @returns {number[]} `names`
 */
const patternNames = (site, pattern, names = []) => {
	if (pattern === 0) return names;
	switch (site.type(pattern)) {
		case NodeType.Identifier:
			names.push(pattern);
			break;
		case NodeType.ObjectPattern:
			for (const property of listOf(site, pattern, Field.properties)) {
				patternNames(
					site,
					site.type(property) === NodeType.Property
						? child(site, property, Field.value)
						: property,
					names
				);
			}
			break;
		case NodeType.ArrayPattern:
			for (const element of listOf(site, pattern, Field.elements)) {
				patternNames(site, element, names);
			}
			break;
		case NodeType.AssignmentPattern:
			patternNames(site, child(site, pattern, Field.left), names);
			break;
		case NodeType.RestElement:
			patternNames(site, child(site, pattern, Field.argument), names);
			break;
	}
	return names;
};

/**
 * What declares a name: a parameter of a function, or a `const`, `let` or
 * `var` — Rust's `let` — with the declaration and its initializer.
 * @typedef {{ kind: "parameter", function: number } | { kind: "variable", declaration: number, declarationKind: "const" | "let" | "var" | "using" | "await using", init: number | null, destructured: boolean }} Declared
 */

/**
 * @typedef {object} FieldMoveSource
 * @property {string} path the member path moved, as `resolve` or `output.path`
 * @property {boolean} fromThis whether the path is read off `this`
 * @property {number} baseStart where the identifier the path is read off starts
 * @property {string} destination where the value goes
 * @property {string} text the moved expression as written
 * @property {number} start where the moved expression starts
 */

/**
 * `x.cache.set(…)` and `this.cache[k] = …` reach `x` through `cache`.
 * @param {JavascriptPath} site the path
 * @param {number} node a member expression
 * @returns {string | null} the field right after its base, when it is named
 */
const firstField = (site, node) => {
	/** @type {string | null} */
	let field = null;
	let current = node;
	while (site.type(current) === NodeType.MemberExpression) {
		const property = child(site, current, Field.property);
		field =
			!site.flag(Flag.computed, current) &&
			site.type(property) === NodeType.Identifier
				? site.name(property)
				: null;
		current = child(site, current, Field.object);
	}
	return field;
};

/**
 * @param {JavascriptPath} site the path
 * @param {number} node an expression
 * @returns {{ base: number, path: string } | null} a plain member chain's base and dotted path
 */
const memberPath = (site, node) => {
	/** @type {string[]} */
	const segments = [];
	let current = node;
	while (site.type(current) === NodeType.MemberExpression) {
		const property = child(site, current, Field.property);
		if (
			site.flag(Flag.computed, current) ||
			site.type(property) !== NodeType.Identifier
		) {
			return null;
		}
		segments.unshift(site.name(property));
		current = child(site, current, Field.object);
	}
	if (segments.length === 0) return null;
	const type = site.type(current);
	if (type !== NodeType.Identifier && type !== NodeType.ThisExpression) {
		return null;
	}
	return { base: current, path: segments.join(".") };
};

/**
 * @param {JavascriptPath} site the path
 * @param {number} node a member expression
 * @returns {string} what identifies it, since a chain's members share a start
 */
const memberKey = (site, node) => `${site.start(node)}:${site.end(node)}`;

/**
 * What the first pass reads off the tree, by source offset, for the scope
 * analysis to be read against.
 * @typedef {object} ProgramFacts
 * @property {Map<number, Declared>} declared what declares each name, by where its identifier starts
 * @property {Map<number, number>} writes where each identifier an assignment or update writes starts, to where the write has happened
 * @property {[number, number, number][]} updates where each `for` loop's update clause starts and ends, and where the loop does
 * @property {Map<number, [number, number]>} loopUpdates each `for` loop's update clause, by where its declaration starts
 * @property {Map<number, FunctionContract>} contracts each function's JSDoc contract, by where the function starts
 * @property {Map<number, string>} moveSources identifier offset of each `b = a` source, to the name of `b`
 * @property {Map<string, FieldMoveSource>} fieldMoveSources each `b = x.path` source, by member key
 * @property {Set<number>} arguments where each identifier passed as a call's argument starts
 * @property {Map<number, BorrowDeclaration>} borrowDeclarations each `const b = x.path` marked `Borrowed<T>`, and each `b = f(x)`, by where `b` starts
 * @property {[number, number][]} loops where what each loop repeats starts and ends
 * @property {[number, number, number, number][]} arms each branch arm, `[group, arm, start, end]`: an `if`'s or `?:`'s two sides, a `switch`'s cases
 * @property {[number, number][]} exits where each `return` and `throw` starts and ends
 * @property {[number, number][]} functions where each function starts and ends
 * @property {Map<number, number>} blockEnds where each node that can open a scope ends, by where it starts
 * @property {Map<number, number[]>} thisExpressions where each `this` starts, by the method it belongs to
 * @property {Map<number, string>} callbacks each function passed straight to a built-in callback method, to that call's range
 * @property {Set<number>} moveClosures where each function marked `Move<F>`, Rust's `move ||`, starts
 * @property {Map<number, string>} dropMethods each class with a `[Symbol.dispose]()` method, by where the class starts, to that method's key
 * @property {Set<number>} unassigned where each `let` declared without a value starts, Rust's `let x;`
 * @property {Set<number>} compoundWrites where each identifier `x += …` or `x++` both reads and writes starts
 * @property {Map<number, ClassMembers>} classMembers each class declaring a `_` member or a `RefCell<T>` field, by where it starts
 * @property {Set<number>} errorParameters where each callback's first parameter named `err` or `error` starts
 * @property {Set<number>} writtenThrough where each name a member assignment, update or `delete` writes through starts
 * @property {Set<number>} calledThrough where each name a method call is made through starts
 * @property {Map<number, string>} declaredTypes each JSDoc type a parameter or declared name is given, by where the name starts
 * @property {{ start: number, end: number, type: string }[]} patternParameters each pattern parameter's span and the `@param` type written for it
 * @property {number[]} switches where each `switch` whose cases are all string literals, with no `default`, starts
 */

/**
 * A class's members named `_x`, private by webpack's convention: Rust's
 * fields and methods without `pub`; and its fields declared `RefCell<T>`.
 * @typedef {object} ClassMembers
 * @property {Map<string, "field" | "method">} instance private on its instances
 * @property {Map<string, "field" | "method">} statics private on the class itself
 * @property {Set<string>} cells its instances' fields declared `RefCell<T>`
 */

/**
 * `const b = x.path` typed `Borrowed<T>`, Rust's `let b = &x.path;` — or `b = f(x)`,
 * which borrows `x` when `f` hands back a borrow of it.
 * @typedef {object} BorrowDeclaration
 * @property {{ start: number, path: string, method: number }[]} owners each `x` it may borrow from, the path, and for `this` the method it is in (-1 otherwise)
 * @property {boolean} mutable whether it is `MutablyBorrowed<T>`, Rust's `&mut`
 * @property {string} text the borrowed expression as written
 * @property {number} end where the declaration or assignment ends, and the borrow begins
 * @property {string} call the call's range as `start:end`, empty for a `Borrowed<T>` declaration
 */

/**
 * @typedef {object} MoveRoles
 * @property {Map<number, { id: number, destination: string }>} moves identifier offset of each `b = a` source, to the moved binding and where it went
 * @property {Map<number, number>} uses identifier offset of each plain read of a moved binding
 * @property {Map<number, number>} declared identifier offset of each moved binding's declaration
 * @property {Map<number, number>} assigned identifier offset of each reassignment target
 * @property {Map<number, number>} passes identifier offset of each argument that moves if the callee takes it by value
 * @property {Map<string, { site: number, base: number | null, path: string }>} fieldMoves each `b = x.path` source, by member key
 */

/**
 * @param {Scope} scope a scope
 * @param {Scope[]} scopes where to collect it and every scope inside it
 * @returns {Scope[]} `scopes`
 */
const scopesOf = (scope, scopes = []) => {
	scopes.push(scope);
	for (const inner of scope.childScopes) scopesOf(inner, scopes);
	return scopes;
};

/**
 * Every `const`, `let`, `var` and parameter without `Mutable<T>`, keyed by the
 * offset of each identifier that refers to one; and, as Rust's `let b = a;`
 * moves `a`'s value and `let b = x.path;` moves that path out of `x`, every
 * binding something is moved out of, with the references that move it, read
 * it, and give it a value again.
 * @param {string} code source
 * @param {Comment[]} comments all of its comments
 * @param {ScopeAnalysis} analysis its scopes, every binding's references recorded
 * @param {ProgramFacts} facts what the first pass read off the tree
 * @param {string} file name to report bindings under
 * @param {Map<Variable, [number, number][]>} movedIntoClosures each binding a `move` closure captures, with where those closures are
 * @param {string} filename its absolute path, which the JSDoc types it imports resolve from
 * @returns {{ byReference: Map<number, number>, moves: MoveRoles, byMutable: Map<number, number> }} reference offset to binding id, where values move, and reference offset to each `Mutable<T>` binding whose need for it only a run tells
 */
const resolveBindings = (
	code,
	comments,
	analysis,
	facts,
	file,
	movedIntoClosures,
	filename
) => {
	const { declared, writes, loopUpdates, contracts, moveSources } = facts;
	const passed = facts.arguments;
	/** @type {Map<number, number>} */
	const byMutable = new Map();
	/**
	 * A `Mutable<T>` binding, Rust's `let mut`: unless the source writes through it, passes
	 * it on or calls a method through it, it never needed `mut` (`unused_mut`).
	 * @param {{ start: number }} name where it is declared
	 * @param {string} bindingName its name
	 * @param {number[]} references where it is used
	 */
	const defineMutable = (name, bindingName, references) => {
		// The tag `@mut` is Rust's own `mut`, which giving another value needs too.
		const isTag = isTagged(code);
		const evidence = references.some(
			(start) =>
				passed.has(start) ||
				facts.writtenThrough.has(start) ||
				(isTag && writes.has(start))
		);
		const callSites = references.filter((start) =>
			facts.calledThrough.has(start)
		);
		const id = definitions.add("defineMutable", {
			...locate(name.start),
			callSites: callSites.length,
			file,
			name: bindingName,
			needed: evidence
		});
		if (evidence) return;
		for (const start of callSites) byMutable.set(start, id);
	};
	const locations = placesOf(code);
	/**
	 * @param {number} start an offset
	 * @returns {{ line: number, column: number }} its 1-based line and column
	 */
	const locate = (start) => {
		const location = locations.get(start);
		return { line: location.line, column: location.column + 1 };
	};
	/** @type {Map<number, number>} */
	const byReference = new Map();
	/** @type {MoveRoles} */
	const moves = {
		moves: new Map(),
		uses: new Map(),
		declared: new Map(),
		assigned: new Map(),
		passes: new Map(),
		fieldMoves: new Map()
	};
	/**
	 * @param {FieldMoveSource} source the move
	 * @returns {number} its site id
	 */
	const defineFieldMove = (source) =>
		definitions.add("defineFieldMove", {
			...locate(source.start),
			destination: source.destination,
			file,
			fromThis: source.fromThis,
			text: source.text
		});
	/** @type {Map<number, [string, FieldMoveSource]>} */
	const fieldBases = new Map();
	for (const [key, source] of facts.fieldMoveSources) {
		if (source.fromThis) {
			moves.fieldMoves.set(key, {
				site: defineFieldMove(source),
				base: null,
				path: source.path
			});
		} else {
			fieldBases.set(source.baseStart, [key, source]);
		}
	}
	/** @type {Set<string> | undefined} */
	let templates;
	/**
	 * @returns {Set<string>} every type parameter a `@template` in the file names
	 */
	const templateNames = () => {
		if (templates === undefined) {
			templates = new Set();
			for (const comment of comments) {
				const regexp =
					/@template\s+(?:\{[^}]*\}\s*)?([A-Za-z_$][\w$]*(?:\s*,\s*[A-Za-z_$][\w$]*)*)/g;
				for (
					let match = regexp.exec(comment.value);
					match !== null;
					match = regexp.exec(comment.value)
				) {
					for (const name of match[1].split(",")) templates.add(name.trim());
				}
			}
		}
		return templates;
	};
	/**
	 * @param {number} position an offset
	 * @returns {number} where the innermost function holding it starts, `-1` at the top level
	 */
	const functionOf = (position) => {
		let found = -1;
		let size = Infinity;
		for (const [start, end] of facts.functions) {
			if (start <= position && position < end && end - start < size) {
				found = start;
				size = end - start;
			}
		}
		return found;
	};
	/**
	 * @param {number} position an offset
	 * @returns {string[]} each branch arm holding it, as `group:arm`
	 */
	const armsOf = (position) =>
		facts.arms
			.filter(([, , start, end]) => start <= position && position < end)
			.map(([group, arm]) => `${group}:${arm}`);
	/**
	 * @param {number} from where a value moves
	 * @param {number} to a later offset in the same function
	 * @returns {boolean} whether a `return` or `throw` the move always reaches ends its path before `to`
	 */
	const cutBetween = (from, to) => {
		const fromArms = new Set(armsOf(from));
		const home = functionOf(from);
		// A `return` or `throw` holding the use runs the use first.
		return facts.exits.some(
			([start, end]) =>
				start > from &&
				end <= to &&
				functionOf(start) === home &&
				armsOf(start).every((arm) => fromArms.has(arm))
		);
	};
	/**
	 * @param {number} position an offset
	 * @returns {number} one that sorts as it runs: a `for` loop's update after its body, still inside the loop
	 */
	const runsAt = (position) => {
		for (const [start, end, loopEnd] of facts.updates) {
			if (start <= position && position <= end) {
				return loopEnd - 1 + (position - start + 1) / (end - start + 2);
			}
		}
		return position;
	};
	/**
	 * @param {number} a an offset
	 * @param {number} b another
	 * @returns {boolean} whether they sit on different sides of one branch
	 */
	const exclusive = (a, b) => {
		const armsOfA = armsOf(a);
		return armsOf(b).some((armOfB) => {
			const group = armOfB.slice(0, armOfB.indexOf(":"));
			return armsOfA.some(
				(armOfA) => armOfA !== armOfB && armOfA.startsWith(`${group}:`)
			);
		});
	};
	/**
	 * @param {Variable} variable a binding
	 * @param {Declared} declaration how it is declared
	 * @returns {boolean} whether it holds an object, which moves, rather than a value Rust copies
	 */
	const holdsObject = (variable, declaration) => {
		if (declaration.kind === "variable" && declaration.init !== null) {
			return /^(?:\{|\[|new\s)/.test(
				code.slice(declaration.init, declaration.init + 4)
			);
		}
		const type = facts.declaredTypes.get(variable.identifiers[0].start);
		if (type === undefined) return false;
		const members = types.members(type, filename);
		// a `@template` type may be anything, a function or a number included
		if (members.some((member) => templateNames().has(member))) return false;
		return members.every(
			(member) =>
				member === "undefined" ||
				member === "null" ||
				(!COPY_TYPES.has(member) &&
					!/^(?:["'`\d-]|true$|false$|\()/.test(member) &&
					!member.includes("=>"))
		);
	};
	/**
	 * Rust's move check covers every path: a value moved by `b = a` or
	 * `x.f = a`, then used on a path the move reaches, without a new value in
	 * between, is E0382 whether that path ran or not.
	 * @param {Variable} variable a binding
	 * @param {Declared} declaration how it is declared
	 * @returns {{ line: number, column: number, destination: string } | null} the first use a move reaches
	 */
	const staticUseAfterMove = (variable, declaration) => {
		if (!holdsObject(variable, declaration)) return null;
		// `Rc<T>` is as in Rust: handing it on clones it.
		const annotation =
			declaration.kind === "variable"
				? annotationAt(code, comments, declaration.declaration)
				: null;
		if (annotation && annotation.declared === "shared") return null;
		const home = variable.scope.variableScope;
		const own = variable.references.filter(
			(reference) => reference.from.variableScope === home
		);
		const starts = own.map((reference) => reference.identifier.start);
		/** @type {number[]} */
		const written = [];
		for (const start of starts) {
			const end = writes.get(start);
			if (end !== undefined && !moveSources.has(start)) {
				written.push(runsAt(end));
			}
		}
		const declaredAt = variable.identifiers[0].start;
		for (const from of starts) {
			const destination = moveSources.get(from);
			if (destination === undefined) continue;
			for (const to of starts) {
				if (writes.has(to)) continue;
				let reached = false;
				const movedAt = runsAt(from);
				const usedAt = runsAt(to);
				if (usedAt > movedAt) {
					reached =
						!exclusive(from, to) &&
						!cutBetween(from, usedAt) &&
						written.every((write) => write <= movedAt || write > usedAt);
				} else {
					// moved on one turn of a loop, used again on the next
					const loop = facts.loops.find(
						([start, end]) => start <= to && from < end && declaredAt < start
					);
					reached =
						loop !== undefined &&
						!cutBetween(from, loop[1]) &&
						written.every(
							(write) =>
								(write <= movedAt || write > loop[1]) &&
								(write < loop[0] || write > usedAt)
						);
				}
				if (reached) return { ...locate(to), destination };
			}
		}
		return null;
	};
	for (const scope of scopesOf(analysis.globalScope)) {
		for (const variable of scope.variables) {
			if (variable.identifiers.length === 0) continue;
			const name = variable.identifiers[0];
			const declaration = declared.get(name.start);
			if (declaration === undefined) continue;
			// A declaration's own occurrence is a reference only to its initializer's write.
			const declaring = new Set(
				variable.identifiers.map((identifier) => identifier.start)
			);
			const references = variable.references
				.map((reference) => reference.identifier.start)
				.filter((start) => !declaring.has(start));

			// Moves out of the binding, by `b = a`, `b = a.path`, `f(a)` or a `move` closure.
			const closures = movedIntoClosures.get(variable);
			if (
				closures !== undefined ||
				references.some(
					(start) =>
						moveSources.has(start) || fieldBases.has(start) || passed.has(start)
				)
			) {
				const id = definitions.add("defineMovable", {
					...locate(name.start),
					file,
					name: variable.name
				});
				moves.declared.set(name.start, id);
				for (const start of references) {
					// Inside a `move` closure it is the closure's own copy.
					if (
						closures !== undefined &&
						closures.some(([from, to]) => start >= from && start < to)
					) {
						continue;
					}
					const destination = moveSources.get(start);
					const field = fieldBases.get(start);
					if (destination !== undefined) {
						moves.moves.set(start, { id, destination });
					} else if (field !== undefined) {
						moves.fieldMoves.set(field[0], {
							site: defineFieldMove(field[1]),
							base: id,
							path: field[1].path
						});
					} else if (passed.has(start)) {
						moves.passes.set(start, id);
					} else if (writes.has(start)) {
						moves.assigned.set(start, id);
					} else {
						moves.uses.set(start, id);
					}
				}
				const after = staticUseAfterMove(variable, declaration);
				if (after !== null) definitions.add("defineStaticMove", id, after);
			}

			// The binding itself: written only with `Mutable<T>`, as Rust's `let mut`; a
			// parameter when the function takes its value over, or is lent it to write.
			if (declaration.kind === "parameter") {
				const contract = contracts.get(declaration.function);
				const pattern = facts.patternParameters.find(
					({ start, end }) => start <= name.start && name.start < end
				);
				if (
					!isLentParameter(
						contract,
						pattern === undefined ? null : pattern.type,
						pattern === undefined
							? ""
							: destructuredKey(code, name.start, variable.name),
						name.start,
						variable.name
					)
				) {
					continue;
				}
				const id = definitions.addBinding({
					...locate(name.start),
					destructured: false,
					file,
					kind: "parameter",
					name: variable.name,
					owner: contract ? contract.name : "<anonymous>"
				});
				for (const start of references) byReference.set(start, id);
				continue;
			}
			// `Mutable<T>` on the declaration covers every name in it; one in front of a
			// destructured name covers that name, as `let (a, mut b)` does. Rust
			// puts `mut` on the binding, never on the value.
			// `const err = /** @type {Mutable<T>} */ (…)`: the cast's wrapper marks the binding.
			const annotation =
				annotationAt(code, comments, declaration.declaration) ||
				(declaration.init === null
					? null
					: castAnnotation(code, comments, declaration.init));
			const own = declaration.destructured
				? annotationAt(code, comments, name.start) ||
					annotationAt(
						code,
						comments,
						declaration.declaration,
						destructuredKey(code, name.start, variable.name)
					)
				: null;
			// `Rc<T>` is as in Rust: no binding may write its data, `mut` only
			// lets the binding itself be given another value.
			const shared = Boolean(annotation && annotation.declared === "shared");
			// `RefCell<T>` is Rust's `RefCell`, or a `static` behind a `Mutex`: written freely.
			if (annotation && annotation.declared === "cell") continue;
			// A module's own binding is Rust's `static`; `Mutable<T>` on it is `static
			// mut`, which Rust lets code change only in `unsafe` (E0133).
			const moduleLevel =
				scope.variableScope.type === "module" ||
				scope.variableScope.type === "global";
			const mutable = Boolean(
				(annotation && annotation.mutable) || (own && own.mutable)
			);
			const staticMut = moduleLevel && mutable && !shared;
			const lentMutably = Boolean(
				(annotation && annotation.declared === "borrowMut") ||
				(own && own.declared === "borrowMut")
			);
			// `MutablyBorrowed<T>` holds `&mut`: written through without `let mut`, as Rust's `let b = &mut x`.
			if (!shared && !staticMut && (mutable || lentMutably)) {
				if (mutable && !lentMutably) {
					defineMutable(name, variable.name, references);
				}
				continue;
			}
			const id = definitions.addBinding({
				...locate(name.start),
				destructured: declaration.destructured,
				file,
				owner: null,
				// A `using` binding is never assigned again, as a `const` is.
				kind:
					declaration.declarationKind === "using" ||
					declaration.declarationKind === "await using"
						? "const"
						: declaration.declarationKind,
				name: variable.name,
				shared,
				moduleLevel,
				staticMut
			});
			// `for (let i = 0; …; i++)` is Rust's `for i in 0..n`: the loop steps it.
			const update = loopUpdates.get(declaration.declaration);
			for (const start of references) {
				if (update && start >= update[0] && start < update[1]) continue;
				byReference.set(start, id);
			}
		}
	}
	return { byReference, moves, byMutable };
};

/** @typedef {Scope["variables"][number]} Variable */

/**
 * @param {ScopeAnalysis} analysis its scopes, every binding's references recorded
 * @param {ProgramFacts} facts what the first pass read off the tree
 * @returns {Map<number, number[]>} where each parameter is referenced, by where it is declared
 */
const resolveParameterReferences = (analysis, facts) => {
	/** @type {Map<number, number[]>} */
	const references = new Map();
	for (const scope of scopesOf(analysis.globalScope)) {
		for (const variable of scope.variables) {
			if (variable.identifiers.length === 0) continue;
			const start = variable.identifiers[0].start;
			const declared = facts.declared.get(start);
			if (declared === undefined || declared.kind !== "parameter") continue;
			references.set(
				start,
				variable.references.map((reference) => reference.identifier.start)
			);
		}
	}
	return references;
};

/**
 * Where each borrow is checked: the owner's references while it lives, the
 * binding's references once the owner's scope has ended, and the calls whose
 * result may be a borrow.
 * @typedef {object} BorrowRoles
 * @property {Map<number, { id: number, path: string, mutable: boolean }[]>} conflicts each owner reference while a borrow of it lives
 * @property {Map<number, number[]>} outlived each binding reference after an owner it may borrow went out of scope
 * @property {Map<string, { ids: number[], owners: string[] }>} results each call whose result may borrow its arguments, by its range
 * @property {Map<number, number>} lastUses each borrow's last use, mapped to where the borrow is declared
 */

/**
 * A borrow lives until the last use of its binding, as Rust's non-lexical
 * lifetimes do, and through the end of any loop that uses it again.
 * @param {string} code source
 * @param {ScopeAnalysis} analysis its scopes, every binding's references recorded
 * @param {ProgramFacts} facts what the first pass read off the tree
 * @param {string} file name to report borrows under
 * @returns {BorrowRoles} where to check each borrow
 */
const resolveBorrows = (code, analysis, facts, file) => {
	/** @type {BorrowRoles} */
	const roles = {
		conflicts: new Map(),
		outlived: new Map(),
		results: new Map(),
		lastUses: new Map()
	};
	if (facts.borrowDeclarations.size === 0) return roles;
	/** @type {Map<number, Variable>} */
	const variableAt = new Map();
	for (const scope of scopesOf(analysis.globalScope)) {
		for (const variable of scope.variables) {
			for (const identifier of variable.identifiers) {
				variableAt.set(identifier.start, variable);
			}
			for (const reference of variable.references) {
				variableAt.set(reference.identifier.start, variable);
			}
		}
	}
	/**
	 * @template K, V
	 * @param {Map<K, V[]>} map lists by key
	 * @param {K} key a key
	 * @param {V} value what to add to its list
	 */
	const add = (map, key, value) => {
		const list = map.get(key);
		if (list === undefined) map.set(key, [value]);
		else list.push(value);
	};
	const locations = placesOf(code);
	/** @type {Set<Variable>} */
	const lastUseSeen = new Set();
	const loops = [...facts.loops].sort((a, b) => a[0] - b[0]);
	for (const [start, borrow] of facts.borrowDeclarations) {
		const variable = variableAt.get(start);
		if (variable === undefined) continue;
		const uses = variable.references
			.map((reference) => reference.identifier)
			.filter((identifier) => identifier.start > borrow.end);
		let end = borrow.end;
		// A borrow set again inside a loop still lives across its iterations
		// when the binding was declared outside it.
		const declared = variable.identifiers[0].start;
		// A loop that starts after the declaration does not hold it.
		let firstLoop = 0;
		for (let after = loops.length; firstLoop < after;) {
			const middle = (firstLoop + after) >> 1;
			if (loops[middle][0] > declared) after = middle;
			else firstLoop = middle + 1;
		}
		for (const identifier of uses) {
			let until = identifier.end;
			for (let index = firstLoop; index < loops.length; index++) {
				const [loopStart, loopEnd] = loops[index];
				if (loopStart > identifier.start) break;
				if (identifier.start < loopEnd) until = Math.max(until, loopEnd);
			}
			end = Math.max(end, until);
		}
		// Never used, so it ends where it begins.
		if (end === borrow.end) continue;
		// Rust's borrow ends at its last use: dropped there, unless a loop
		// reaches it again, a closure may read it later or it is a write.
		const last = uses.reduce((latest, identifier) =>
			identifier.start > latest.start ? identifier : latest
		);
		if (
			!lastUseSeen.has(variable) &&
			end === last.end &&
			!facts.writes.has(last.start) &&
			variable.references.every(
				(reference) =>
					reference.from.variableScope === variable.scope.variableScope
			)
		) {
			roles.lastUses.set(last.start, variable.identifiers[0].start);
		}
		lastUseSeen.add(variable);
		const location = locations.get(start);
		/** @type {number[]} */
		const ids = [];
		/** @type {string[]} */
		const owners = [];
		for (const { start: ownerStart, path, method } of borrow.owners) {
			// `this` is no binding: its references are the method's own `this`.
			const owner = method === -1 ? variableAt.get(ownerStart) : undefined;
			if (method === -1 && (owner === undefined || owner === variable)) {
				continue;
			}
			const id = definitions.add("defineBorrow", {
				column: location.column + 1,
				file,
				line: location.line,
				mutable: borrow.mutable,
				name: variable.name,
				owner: owner === undefined ? "this" : owner.name,
				result: borrow.call !== "",
				text: borrow.text
			});
			ids.push(id);
			const references =
				owner === undefined
					? facts.thisExpressions.get(method) || []
					: owner.references.map((reference) => reference.identifier.start);
			for (const at of references) {
				if (at > borrow.end && at < end) {
					add(roles.conflicts, at, { id, path, mutable: borrow.mutable });
				}
			}
			if (owner === undefined) continue;
			owners.push(owner.name);
			// Dropped at the end of its scope while the binding still borrows it.
			const scopeEnd = facts.blockEnds.get(owner.scope.blockStart);
			if (
				scopeEnd !== undefined &&
				scopeEnd < end &&
				variable.scope !== owner.scope
			) {
				for (const identifier of uses) {
					// Assigning afresh ends the borrow, as in Rust.
					if (
						identifier.start >= scopeEnd &&
						!facts.writes.has(identifier.start)
					) {
						add(roles.outlived, identifier.start, id);
					}
				}
			}
		}
		if (borrow.call !== "" && ids.length > 0) {
			roles.results.set(borrow.call, { ids, owners });
		}
	}
	return roles;
};

// Scopes whose end drops their bindings: the module's are `'static`.
/**
 * @typedef {object} UnassignedRoles
 * @property {Map<number, number>} declared each `let x;`, by where `x` starts, to its id
 * @property {Map<number, number>} reads each reference that only reads one, to its id
 * @property {Map<number, number>} writes each reference that writes one, to its id
 */

/**
 * `let x;`, Rust's `let x;`: it holds no value until it is assigned, and a
 * read before that is E0381; the first assignment is no reassignment.
 * @param {string} code the source
 * @param {ScopeAnalysis} analysis its scopes
 * @param {ProgramFacts} facts what the first walk read
 * @param {string} file name to report under
 * @returns {UnassignedRoles} each such binding and its references
 */
const resolveUnassigned = (code, analysis, facts, file) => {
	/** @type {UnassignedRoles} */
	const roles = { declared: new Map(), reads: new Map(), writes: new Map() };
	if (facts.unassigned.size === 0) return roles;
	const locations = placesOf(code);
	for (const scope of scopesOf(analysis.globalScope)) {
		for (const variable of scope.variables) {
			if (variable.identifiers.length !== 1) continue;
			const declaration = variable.identifiers[0].start;
			if (!facts.unassigned.has(declaration)) continue;
			const location = locations.get(declaration);
			const id = definitions.add("defineUnassigned", {
				column: location.column + 1,
				file,
				line: location.line,
				name: variable.name
			});
			roles.declared.set(declaration, id);
			for (const reference of variable.references) {
				const start = reference.identifier.start;
				if (start === declaration) continue;
				(facts.writes.has(start) ? roles.writes : roles.reads).set(start, id);
			}
		}
	}
	return roles;
};

/**
 * @param {ScopeAnalysis} analysis the scopes
 * @param {ProgramFacts} facts what the first walk read
 * @returns {Map<number, string>} the JSDoc type of what each reference names, by where it starts
 */
const resolveDeclaredTypes = (analysis, facts) => {
	/** @type {Map<number, string>} */
	const byReference = new Map();
	if (facts.switches.length === 0) return byReference;
	for (const scope of scopesOf(analysis.globalScope)) {
		for (const variable of scope.variables) {
			if (variable.identifiers.length !== 1) continue;
			const type = facts.declaredTypes.get(variable.identifiers[0].start);
			if (type === undefined) continue;
			for (const reference of variable.references) {
				byReference.set(reference.identifier.start, type);
			}
		}
	}
	return byReference;
};

// A callback's first parameter by these names is the error it is handed.
const ERROR_PARAMETER_NAMES = new Set(["err", "error"]);

/**
 * A callback that never reads the error it is handed drops it unseen, as an
 * unused `Result` Rust warns about (`#[must_use]`); `_err` ignores it on purpose.
 * @param {string} code the source
 * @param {ScopeAnalysis} analysis its scopes
 * @param {ProgramFacts} facts what the first walk read
 * @param {string} file name to report under
 * @returns {void}
 */
const reportIgnoredErrors = (code, analysis, facts, file) => {
	if (facts.errorParameters.size === 0) return;
	const locations = placesOf(code);
	for (const scope of scopesOf(analysis.globalScope)) {
		for (const variable of scope.variables) {
			if (
				variable.identifiers.length !== 1 ||
				!facts.errorParameters.has(variable.identifiers[0].start) ||
				variable.references.some(
					(reference) =>
						reference.identifier.start !== variable.identifiers[0].start
				)
			) {
				continue;
			}
			const location = locations.get(variable.identifiers[0].start);
			definitions.add("defineIgnoredError", {
				column: location.column + 1,
				file,
				line: location.line,
				name: variable.name
			});
		}
	}
};

const DROPPING_SCOPE_TYPES = new Set([
	"function",
	"block",
	"catch",
	"for",
	"switch",
	"class-static-block"
]);

/**
 * Every closure that borrows locals of an enclosing function, with the
 * functions it borrows from and what: Rust rejects one outliving them (E0373).
 * A module's own bindings are `'static`, and function and class declarations
 * are Rust's `fn` items, so neither is borrowed.
 * @param {ScopeAnalysis} analysis its scopes, every binding's references recorded
 * @param {ProgramFacts} facts what the first pass read off the tree
 * @returns {{ closures: Map<number, Map<number, Set<string>>>, captured: Map<number, Set<Variable>> }} by closure start, the names it borrows by where each owning function starts, and the bindings themselves
 */
const resolveClosures = (analysis, facts) => {
	/** @type {Map<number, Map<number, Set<string>>>} */
	const closures = new Map();
	/** @type {Map<number, Set<Variable>>} */
	const captured = new Map();
	for (const scope of scopesOf(analysis.globalScope)) {
		const home = scope.variableScope;
		if (home.type !== "function") continue;
		for (const variable of scope.variables) {
			if (
				variable.identifiers.length === 0 ||
				variable.identifiers.some(
					(identifier) =>
						scope.type !== "catch" && !facts.declared.has(identifier.start)
				)
			) {
				continue;
			}
			for (const reference of variable.references) {
				// Every function between the reference and the binding borrows it.
				for (
					let inner = reference.from.variableScope;
					inner !== home;
					inner = /** @type {Scope} */ (inner.upper).variableScope
				) {
					if (inner.type !== "function") continue;
					let owners = closures.get(inner.blockStart);
					if (owners === undefined) {
						owners = new Map();
						closures.set(inner.blockStart, owners);
					}
					let names = owners.get(home.blockStart);
					if (names === undefined) {
						names = new Set();
						owners.set(home.blockStart, names);
					}
					names.add(variable.name);
					let variables = captured.get(inner.blockStart);
					if (variables === undefined) {
						variables = new Set();
						captured.set(inner.blockStart, variables);
					}
					variables.add(variable);
				}
			}
		}
	}
	return { closures, captured };
};

// Built-in methods that call their callback before they return and keep no
// reference to it, so a closure passed to one cannot outlive its scope.
const CALLBACK_METHODS = new Set([
	"every",
	"filter",
	"find",
	"findIndex",
	"findLast",
	"findLastIndex",
	"flatMap",
	"forEach",
	"map",
	"reduce",
	"reduceRight",
	"some",
	"sort"
]);

/**
 * @typedef {object} Drop
 * @property {string[]} guards the ranges of the calls whose callbacks capture the binding: it is dropped only if each was the built-in
 * @property {number[]} references where each reference to it starts
 * @property {number} declared where its first declaration starts
 */

/**
 * Rust drops a binding when its scope ends. The bindings set to `undefined`
 * there: a closure may capture one only if it is passed straight to a
 * built-in callback method, so it cannot outlive the scope; function and
 * class declarations stay, as Rust's `fn` items are `'static`.
 * @param {ScopeAnalysis} analysis its scopes, every binding's references recorded
 * @param {ProgramFacts} facts what the first pass read off the tree
 * @returns {Map<string, Map<string, Drop>>} what each scope drops, keyed by `<type>@<start>`
 */
const resolveDrops = (analysis, facts) => {
	/** @type {Map<string, Map<string, Drop>>} */
	const drops = new Map();
	for (const scope of scopesOf(analysis.globalScope)) {
		if (!DROPPING_SCOPE_TYPES.has(scope.type)) continue;
		/** @type {Map<string, Drop>} */
		const names = new Map();
		for (const variable of scope.variables) {
			if (
				variable.identifiers.length === 0 ||
				variable.identifiers.some(
					(identifier) =>
						scope.type !== "catch" && !facts.declared.has(identifier.start)
				)
			) {
				continue;
			}
			/** @type {Set<string>} */
			const guards = new Set();
			let escapes = false;
			for (const reference of variable.references) {
				if (reference.from.variableScope === scope.variableScope) continue;
				// The function, directly inside the binding's, that the reference sits in.
				let inner = reference.from.variableScope;
				while (
					inner.upper !== null &&
					inner.upper.variableScope !== scope.variableScope
				) {
					inner = inner.upper.variableScope;
				}
				const call = facts.callbacks.get(inner.blockStart);
				if (call === undefined) {
					escapes = true;
					break;
				}
				guards.add(call);
			}
			if (escapes) continue;
			const declaring = new Set(
				variable.identifiers.map((identifier) => identifier.start)
			);
			names.set(variable.name, {
				declared: variable.identifiers[0].start,
				guards: [...guards],
				references: variable.references
					.map((reference) => reference.identifier.start)
					.filter((start) => !declaring.has(start))
			});
		}
		if (names.size > 0) drops.set(`${scope.type}@${scope.blockStart}`, names);
	}
	return drops;
};

/**
 * @param {string} borrowed a borrowed member path, empty for the whole value
 * @param {string} used a member path written or called through
 * @returns {boolean} whether one contains the other, so they cannot both be held
 */
const overlaps = (borrowed, used) =>
	borrowed === "" ||
	used === "" ||
	borrowed === used ||
	borrowed.startsWith(`${used}.`) ||
	used.startsWith(`${borrowed}.`);

/**
 * Reports each ownership tag, and bare lifetime, a type has replaced.
 * @param {string} code source
 * @param {Comment[]} comments all of its comments
 * @param {string} file name to report under
 */
const reportRemovedMarkers = (code, comments, file) => {
	/** @type {ReturnType<typeof placesOf> | undefined} */
	let locations;
	for (const comment of comments) {
		if (!code.startsWith("/**", comment.start)) continue;
		for (const { tag, at, hint } of removedMarkers(comment.value)) {
			if (locations === undefined) {
				locations = placesOf(code);
			}
			const location = locations.get(comment.start + 2 + at);
			definitions.add("defineRemoved", {
				column: location.column + 1,
				file,
				hint,
				line: location.line,
				marker: tag
			});
		}
	}
};

/**
 * Reports each ownership tag that says nothing where it stands.
 * @param {string} filename the file's absolute path
 * @param {string} file name to report under
 */
const reportMisplacedTags = (filename, file) => {
	const tagged = taggedFile(filename);
	if (tagged === undefined) return;
	for (const { message, written } of tagProblems(tagged)) {
		definitions.add("defineRemoved", {
			column: written.column,
			file,
			hint: null,
			line: written.line,
			marker: message
		});
	}
};

// JSDoc types whose values Rust copies rather than moves.
const COPY_TYPES = new Set([
	"string",
	"number",
	"boolean",
	"bigint",
	"symbol",
	"any",
	"unknown",
	"*",
	"EXPECTED_ANY",
	"Function",
	"EXPECTED_FUNCTION",
	"i8",
	"i16",
	"i32",
	"i64",
	"NonZeroI32",
	"u8",
	"u16",
	"u32",
	"u64",
	"isize",
	"usize",
	"f32",
	"f64"
]);

/**
 * What a collection keeps of the arguments its methods take, Rust's
 * `Vec::push`, `HashSet::insert` and `HashMap::insert`.
 * @param {string} method the method called
 * @param {number} index which argument
 * @param {number} count how many it is given
 * @returns {boolean} whether that argument is kept; a `set`'s key stays its caller's
 */
const keepsArgument = (method, index, count) => {
	switch (method) {
		case "push":
		case "unshift":
			return true;
		case "splice":
			return index >= 2;
		case "add":
			return index === 0;
		case "set":
			return count === 2 && index === 1;
		default:
			return false;
	}
};

/**
 * @param {JavascriptPath} site path at an identifier
 * @param {number} identifier the identifier
 * @returns {string | undefined} the method, when it is an argument a collection's method keeps
 */
const storingMethod = (site, identifier) => {
	const call = site.parent;
	if (call === null || site.type(call) !== NodeType.CallExpression) return;
	const args = listOf(site, call, Field.arguments);
	const index = args.indexOf(identifier);
	if (index === -1) return;
	const callee = child(site, call, Field.callee);
	if (
		site.type(callee) !== NodeType.MemberExpression ||
		site.flag(Flag.computed, callee)
	) {
		return;
	}
	const method = site.name(child(site, callee, Field.property));
	return keepsArgument(method, index, args.length) ? method : undefined;
};

/**
 * @param {string} file the file being instrumented
 * @param {unknown} err what was thrown
 * @returns {Error} an error naming the file: a source that parses yet fails here is a bug in this tool
 */
const instrumentationError = (file, err) =>
	new Error(
		`ironclad failed to instrument ${file}, a bug in ironclad: ${
			err instanceof Error ? err.stack : String(err)
		}`
	);

/**
 * @param {Instrumented} instrumented a file
 * @param {string} file name to report sites under
 * @returns {{ code: string, plan: CoveragePlan | null }} the program to run in its place, and what was instrumented in it
 */
const linked = (instrumented, file) => {
	try {
		return link(instrumented);
	} catch (err) {
		throw instrumentationError(file, err);
	}
};

/**
 * @param {Insertion[]} insertions what to put into a source, left sorted from its end backwards
 * @returns {{ positions: number[], texts: string[] }} where text goes into it, ascending, and all that goes there
 */
const placedOf = (insertions) => {
	// WHY: every position is an offset into the original source. They sort from
	// the end backwards and are joined in reverse, so text sorted later at one
	// position lands in front: at a shared position openings sort innermost first
	// and closings outermost first, and closings — which end what came before —
	// land in front of openings.
	insertions.sort(
		(a, b) =>
			b.position - a.position ||
			Number(b.open) - Number(a.open) ||
			(a.open ? b.depth - a.depth : a.depth - b.depth)
	);
	/** @type {number[]} */
	const positions = [];
	/** @type {string[]} */
	const texts = [];
	for (let index = insertions.length - 1; index >= 0; index--) {
		const { position, text } = insertions[index];
		if (positions[positions.length - 1] === position) {
			texts[texts.length - 1] += text;
		} else {
			positions.push(position);
			texts.push(text);
		}
	}
	return { positions, texts };
};

/**
 * @param {string} code a source
 * @param {{ positions: number[], texts: string[] }} placed what to put in it
 * @returns {string} the source with each in place
 */
const withTexts = (code, { positions, texts }) => {
	/** @type {string[]} */
	const pieces = [];
	let from = 0;
	for (const [index, position] of positions.entries()) {
		pieces.push(code.slice(from, position), texts[index]);
		from = position;
	}
	pieces.push(code.slice(from));
	return pieces.join("");
};

/**
 * Counts what each allocation makes and nothing else, which `--leaks` needs: one
 * pass over the file, and the program runs as written, with no borrow stood in for.
 * @param {string} code source to instrument
 * @param {string} file name to report sites under
 * @returns {Instrumented} the same program, with each allocation counted
 */
const readAllocations = (code, file) => {
	definitions = new Definitions();
	/** @type {Insertion[]} */
	const insertions = [];
	const sourceType = sourceTypeOf(code);
	let depth = 0;
	/**
	 * @param {JavascriptPath} site path at an allocation
	 */
	const count = (site) => {
		// A method's function is its class's or object literal's.
		if (site.type() === NodeType.FunctionExpression && isMethodBody(site)) {
			return;
		}
		const [line, column] = site.loc(site.node);
		const id = definitions.add("defineSite", {
			column: column + 1,
			declared: null,
			file,
			kind: TYPE_NAMES[site.type()],
			lifetime: null,
			line
		});
		depth++;
		insertions.push(
			{
				depth,
				open: true,
				position: site.start(),
				text: `${RUNTIME_GLOBAL}.count(`
			},
			{ depth, open: false, position: site.end(), text: `, ${id})` }
		);
	};
	/** @type {VisitorMap} */
	const visitors = {
		[NodeType.Literal]: (site) => {
			const raw = site.textOf(Part.raw);
			if (raw !== null && raw.startsWith("/")) count(site);
		}
	};
	for (const type of OBJECT_SITE_TYPES) {
		visitors[NodeType[/** @type {keyof typeof NodeType} */ (type)]] = count;
	}
	try {
		new JavascriptSourceProcessor().use(visitors).process(code, { sourceType });
	} catch (err) {
		throw instrumentationError(file, err);
	}
	return {
		code,
		...placedOf(insertions),
		isModule: sourceType === "module",
		plan: null,
		definitions: definitions.list
	};
};

/**
 * @param {string} code source to instrument
 * @param {string} file name to report sites under
 * @returns {string} the same program, with each allocation counted
 */
const instrumentAllocations = (code, file) =>
	linked(readAllocations(code, file), file).code;

/**
 * @param {string} filename a file's absolute path
 * @param {string} file name to report sites under
 * @param {boolean} allocationsOnly whether to count allocations and check nothing else
 * @param {FileCache<Instrumented> | null} cache the files instrumented before, if they are kept
 * @returns {Instrumented} the file, instrumented
 */
const instrumentedOf = (filename, file, allocationsOnly, cache) => {
	const source = fs.readFileSync(filename, "utf8");
	const read = () => {
		const code = withTags(source, filename);
		return allocationsOnly
			? readAllocations(code, file)
			: readFile(code, file, filename);
	};
	return cache === null ? read() : cache.get(filename, source, read);
};

/**
 * @param {string} source source to instrument
 * @param {string} file name to report sites under
 * @param {string} filename its absolute path, which the JSDoc types it imports resolve from
 * @returns {Instrumented} the same program, with each allocation registered
 */
const readFile = (source, file, filename) => {
	definitions = new Definitions();
	/** @type {CoveragePlan} */
	const plan = {
		statements: [],
		functions: [],
		drops: [],
		callbacks: [],
		positions: [],
		shifts: []
	};
	const code = withTags(source, filename);
	// The file's own places, where its tags were written as types.
	const places = code === source && !isTagged(code) ? null : placesOf(code);
	// A field a `@typedef` types `Cell<T>` or `RefCell<T>`, as a class's.
	for (const record of types.cellRecords(filename)) {
		definitions.add("defineCellRecord", record);
		for (const cell of record.cells) definitions.add("defineCell", cell);
	}
	const sourceType = sourceTypeOf(code);
	const mutating = mutatingMethodsOf(code, filename);
	/** @type {Comment[]} */
	const comments = [];
	/**
	 * @param {string} text a declaration's JSDoc
	 * @returns {boolean} whether its `@type` lets the value be `undefined`, Rust's `Option`
	 */
	const declaredOption = (text) => {
		const type = types.tagType(text, "type");
		return type !== null && types.allowsUndefined(type, filename);
	};
	/** @type {ProgramFacts} */
	const facts = {
		declared: new Map(),
		writes: new Map(),
		updates: [],
		loopUpdates: new Map(),
		contracts: new Map(),
		moveSources: new Map(),
		fieldMoveSources: new Map(),
		arguments: new Set(),
		borrowDeclarations: new Map(),
		loops: [],
		arms: [],
		exits: [],
		functions: [],
		blockEnds: new Map(),
		thisExpressions: new Map(),
		callbacks: new Map(),
		moveClosures: new Set(),
		dropMethods: new Map(),
		unassigned: new Set(),
		compoundWrites: new Set(),
		classMembers: new Map(),
		errorParameters: new Set(),
		writtenThrough: new Set(),
		calledThrough: new Set(),
		declaredTypes: new Map(),
		patternParameters: [],
		switches: []
	};
	/** @type {ScopeAnalysis | undefined} */
	let analysis;
	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} source the expression a value is moved out of
	 * @param {string} destination where it goes
	 */
	const recordMove = (site, source, destination) => {
		if (site.type(source) === NodeType.Identifier) {
			facts.moveSources.set(site.start(source), destination);
			return;
		}
		const chain = memberPath(site, source);
		if (!chain) return;
		facts.fieldMoveSources.set(memberKey(site, source), {
			baseStart: site.start(chain.base),
			destination,
			fromThis: site.type(chain.base) === NodeType.ThisExpression,
			path: chain.path,
			start: site.start(source),
			text: site.source(source)
		});
	};
	/**
	 * @param {JavascriptPath} site path at a function
	 */
	const readFunction = (site) => {
		const doc = docOf(code, comments, site);
		/** @type {FunctionContract} */
		const contract = {
			name: functionName(site),
			borrowed: new Set(),
			borrowedMut: new Set(),
			lentFrom: null,
			mutableSelf: false
		};
		if (doc) {
			for (const { kind, name } of namedMarkers(doc.value)) {
				// `this` typed `MutablyBorrowed<T>` is Rust's `&mut self`.
				if (kind === "borrowMut" && name === "this") {
					contract.mutableSelf = true;
				} else if (kind === "borrowMut") {
					contract.borrowedMut.add(name);
				} else if (kind === "borrow") {
					contract.borrowed.add(name);
				}
			}
		}
		// A method that writes `this` takes it as `&mut self`, written or not.
		if (!contract.mutableSelf && mutating.size > 0) {
			const qualified = qualifiedName(site);
			if (qualified !== null && mutating.has(qualified)) {
				contract.mutableSelf = true;
			}
		}
		const start = site.start();
		facts.contracts.set(start, contract);
		if (doc) {
			// Each `@param` type in order, for a pattern parameter that names none.
			/** @type {string[]} */
			const written = [];
			for (const tag of doc.value.matchAll(/@param\s*\{/g)) {
				let depth = 1;
				let end = tag.index + tag[0].length;
				for (; end < doc.value.length && depth > 0; end++) {
					if (doc.value[end] === "{") depth++;
					else if (doc.value[end] === "}") depth--;
				}
				written.push(doc.value.slice(tag.index + tag[0].length, end - 1));
			}
			for (const [index, parameter] of listOf(
				site,
				site.node,
				Field.params
			).entries()) {
				const pattern =
					site.type(parameter) === NodeType.AssignmentPattern
						? child(site, parameter, Field.left)
						: parameter;
				if (
					index < written.length &&
					(site.type(pattern) === NodeType.ObjectPattern ||
						site.type(pattern) === NodeType.ArrayPattern)
				) {
					facts.patternParameters.push({
						start: site.start(pattern),
						end: site.end(pattern),
						type: written[index]
					});
				}
			}
			for (const parameter of listOf(site, site.node, Field.params)) {
				if (site.type(parameter) !== NodeType.Identifier) continue;
				const type = jsdocType(doc.value, "param", site.name(parameter));
				if (type !== null) facts.declaredTypes.set(site.start(parameter), type);
			}
		}
		// `items.forEach(/** @param {MutablyBorrowed<T>} item *\/ …)` is `iter_mut`: it writes through `items`.
		const call = site.parent;
		if (
			call !== null &&
			site.type(call) === NodeType.CallExpression &&
			isIn(site, call, Field.arguments, site.node)
		) {
			const callee = child(site, call, Field.callee);
			const method =
				site.type(callee) === NodeType.MemberExpression &&
				!site.flag(Flag.computed, callee)
					? site.name(child(site, callee, Field.property))
					: "";
			// What a built-in hands its callback stays in the list, but for `reduce`'s accumulator.
			if (CALLBACK_METHODS.has(method)) {
				const first = listOf(site, site.node, Field.params)[
					method.startsWith("reduce") ? 1 : 0
				];
				if (first !== undefined) contract.lentFrom = site.start(first);
			}
			if (
				contract.borrowedMut.size > 0 &&
				site.type(callee) === NodeType.MemberExpression
			) {
				const base = baseOf(site, child(site, callee, Field.object));
				if (site.type(base) === NodeType.Identifier) {
					facts.writtenThrough.add(site.start(base));
				}
			}
		}
		if (doc && hasMoveMarker(doc.value)) facts.moveClosures.add(start);
		// `[Symbol.dispose]() {…}` is the class's `impl Drop`.
		const holder = classOfMethod(site);
		if (
			holder !== null &&
			(holder.method === DISPOSE_KEY ||
				(doc && DROP_TAG_REGEXP.test(doc.value)))
		) {
			facts.dropMethods.set(holder.start, holder.method);
		}
		for (const parameter of listOf(site, site.node, Field.params)) {
			for (const name of patternNames(site, parameter)) {
				facts.declared.set(site.start(name), {
					kind: "parameter",
					function: start
				});
			}
		}
	};
	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} target what an assignment, update or loop writes
	 * @param {number=} end where it is written: an assignment's end, as its right side runs first
	 */
	const recordWrite = (site, target, end = site.end()) => {
		for (const name of patternNames(site, target)) {
			facts.writes.set(site.start(name), end);
		}
		recordWrittenThrough(site, target);
	};
	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} target what an assignment, update or `delete` writes
	 */
	const recordWrittenThrough = (site, target) => {
		if (site.type(target) !== NodeType.MemberExpression) return;
		const base = baseOf(site, target);
		if (site.type(base) === NodeType.Identifier) {
			facts.writtenThrough.add(site.start(base));
		}
	};
	/**
	 * @param {JavascriptPath} site path at an `if` or a `?:`
	 * @param {number[]} fields the fields holding its sides
	 */
	const recordArms = (site, fields) => {
		for (const [arm, field] of fields.entries()) {
			const side = child(site, site.node, field);
			if (side !== 0) {
				facts.arms.push([site.start(), arm, site.start(side), site.end(side)]);
			}
		}
	};
	/**
	 * @param {JavascriptPath} site path at a loop
	 * @param {number=} start where what it repeats starts
	 */
	const recordLoop = (site, start = site.start()) => {
		facts.loops.push([start, site.end()]);
		recordBlock(site);
	};
	/**
	 * @param {JavascriptPath} site path at a node that can open a scope
	 */
	const recordBlock = (site) => {
		facts.blockEnds.set(site.start(), site.end());
	};
	/**
	 * `b = f(x, …)` may borrow each identifier argument: whether it does is
	 * known once `f` hands back what it returns.
	 * @param {JavascriptPath} site the path
	 * @param {number} binding the identifier `b`
	 * @param {number} value what is assigned to it
	 * @param {number} end where the borrow begins
	 */
	const recordResult = (site, binding, value, end) => {
		// `b = x?.f(a)` is the call inside its chain.
		const call =
			site.type(value) === NodeType.ChainExpression
				? child(site, value, Field.expression)
				: value;
		// `b = new P(x)` borrows `x` when `P` keeps it, as `struct P<'a>` does.
		if (
			site.type(call) !== NodeType.CallExpression &&
			site.type(call) !== NodeType.NewExpression
		) {
			return;
		}
		const owners = listOf(site, call, Field.arguments)
			.filter((argument) => site.type(argument) === NodeType.Identifier)
			.map((argument) => ({
				start: site.start(argument),
				path: "",
				method: -1
			}));
		if (owners.length === 0) return;
		facts.borrowDeclarations.set(site.start(binding), {
			owners,
			text: site.source(value),
			end,
			call: memberKey(site, call),
			mutable: false
		});
	};
	/**
	 * @param {number} owner where a class starts
	 * @returns {ClassMembers} what it declares, recorded so far
	 */
	const membersOf = (owner) => {
		let members = facts.classMembers.get(owner);
		if (members === undefined) {
			members = { instance: new Map(), statics: new Map(), cells: new Set() };
			facts.classMembers.set(owner, members);
		}
		return members;
	};
	/**
	 * A member named `_x` of the class starting at `owner`.
	 * @param {number} owner where the class starts
	 * @param {number} key the member's name
	 * @param {JavascriptPath} site the path
	 * @param {"field" | "method"} kind what it is
	 * @param {boolean} isStatic whether it sits on the class itself
	 */
	const recordPrivate = (owner, key, site, kind, isStatic) => {
		if (site.type(key) !== NodeType.Identifier) return;
		const name = site.name(key);
		if (name.length < 2 || name[0] !== "_") return;
		const members = membersOf(owner);
		const list = isStatic ? members.statics : members.instance;
		if (!list.has(name)) list.set(name, kind);
	};
	/**
	 * The class whose `this` the walk is at, through arrow functions.
	 * @param {JavascriptPath} site the path
	 * @returns {{ start: number, isStatic: boolean } | null} where it starts, and whether `this` is the class itself
	 */
	const classOfThis = (site) => {
		for (let level = 0; ; level++) {
			const ancestor = site.ancestor(level);
			if (!ancestor) return null;
			const type = site.type(ancestor);
			if (
				type === NodeType.FunctionDeclaration ||
				type === NodeType.FunctionExpression
			) {
				const definition = site.ancestor(level + 1);
				const owner = site.ancestor(level + 3);
				if (
					!definition ||
					!owner ||
					site.type(definition) !== NodeType.MethodDefinition
				) {
					return null;
				}
				return {
					start: site.start(owner),
					isStatic: site.flag(Flag.static, definition)
				};
			}
			if (
				type === NodeType.PropertyDefinition ||
				type === NodeType.StaticBlock
			) {
				const owner = site.ancestor(level + 2);
				if (!owner) return null;
				return {
					start: site.start(owner),
					isStatic:
						type === NodeType.StaticBlock || site.flag(Flag.static, ancestor)
				};
			}
		}
	};
	/**
	 * @param {JavascriptPath} site the path
	 * @returns {number} where the function whose `this` the walk sees starts, -1 at the top level
	 */
	const methodOf = (site) => {
		for (let level = 0; ; level++) {
			const ancestor = site.ancestor(level);
			if (!ancestor) return -1;
			const type = site.type(ancestor);
			if (
				type === NodeType.FunctionDeclaration ||
				type === NodeType.FunctionExpression
			) {
				return site.start(ancestor);
			}
		}
	};
	/**
	 * The node to wrap for the call the walk is at: the `?.` chain it is the
	 * spine of, else the call itself.
	 * @param {JavascriptPath} site path at a call
	 * @returns {number} the node
	 */
	const chainOf = (site) => {
		let current = site.node;
		for (let level = 0; ; level++) {
			const ancestor = site.ancestor(level);
			if (!ancestor) return site.node;
			const type = site.type(ancestor);
			if (type === NodeType.ChainExpression) return ancestor;
			if (
				(type === NodeType.MemberExpression &&
					isIn(site, ancestor, Field.object, current)) ||
				(type === NodeType.CallExpression &&
					isIn(site, ancestor, Field.callee, current))
			) {
				current = ancestor;
				continue;
			}
			return site.node;
		}
	};
	/**
	 * `this.cache = new Map();` as a statement declares a field: `RefCell<T>` before
	 * it is Rust's `RefCell`, which `&self` may write through.
	 * @param {JavascriptPath} site path at an assignment
	 * @param {number} left what it assigns
	 */
	const readField = (site, left) => {
		const statement = site.parent;
		if (
			statement === null ||
			site.type(statement) !== NodeType.ExpressionStatement ||
			site.type(left) !== NodeType.MemberExpression ||
			site.flag(Flag.computed, left) ||
			site.type(child(site, left, Field.object)) !== NodeType.ThisExpression
		) {
			return;
		}
		const annotation = annotationAt(code, comments, site.start(statement));
		if (annotation && annotation.declared === "cell") {
			const name = site.name(child(site, left, Field.property));
			definitions.add("defineCell", name);
			const owner = classOfThis(site);
			if (owner !== null && !owner.isStatic) {
				membersOf(owner.start).cells.add(name);
			}
		}
	};

	/**
	 * `f(a)` and `new F(a)` move `a` into the callee, if it takes it by value.
	 * @param {JavascriptPath} site path at a call
	 */
	const readArguments = (site) => {
		const called = child(site, site.node, Field.callee);
		if (site.type(called) === NodeType.MemberExpression) {
			const base = baseOf(site, child(site, called, Field.object));
			if (site.type(base) === NodeType.Identifier) {
				facts.calledThrough.add(site.start(base));
			}
		}
		for (const argument of listOf(site, site.node, Field.arguments)) {
			const type = site.type(argument);
			if (type === NodeType.Identifier) {
				facts.arguments.add(site.start(argument));
			} else if (
				type === NodeType.ArrowFunctionExpression ||
				type === NodeType.FunctionExpression
			) {
				// `(err, result) => …`: the error a callback is handed, Rust's `Result`.
				const [first] = listOf(site, argument, Field.params);
				if (
					first !== undefined &&
					site.type(first) === NodeType.Identifier &&
					ERROR_PARAMETER_NAMES.has(site.name(first))
				) {
					facts.errorParameters.add(site.start(first));
				}
			}
		}
		// `list.map(() => …)`: the closure ends with the call, if `map` is the built-in.
		const callee = child(site, site.node, Field.callee);
		if (
			chainOf(site) !== site.node ||
			site.type(callee) !== NodeType.MemberExpression ||
			site.flag(Flag.computed, callee) ||
			site.flag(Flag.optional, callee) ||
			site.flag(Flag.optional) ||
			site.type(child(site, callee, Field.object)) === NodeType.Super
		) {
			return;
		}
		const property = child(site, callee, Field.property);
		if (!CALLBACK_METHODS.has(site.name(property))) return;
		for (const argument of listOf(site, site.node, Field.arguments)) {
			const type = site.type(argument);
			if (
				type === NodeType.ArrowFunctionExpression ||
				type === NodeType.FunctionExpression
			) {
				facts.callbacks.set(site.start(argument), memberKey(site, site.node));
			}
		}
	};
	try {
		// First every comment, so a binding's `Mutable<T>` is known before its first use.
		parseProgram(code, 0, { sourceType, comments });
	} catch (_err) {
		// Not JavaScript the parser reads: left as written.
		return {
			code,
			positions: [],
			texts: [],
			isModule: sourceType === "module",
			plan: null,
			definitions: definitions.list
		};
	}
	try {
		new JavascriptSourceProcessor()
			.use({
				[NodeType.Program]: {
					// Once the walk has read every declaration and write.
					exit: (site) => {
						analysis = analyzeScope(site.node, true);
					}
				},
				[NodeType.FunctionDeclaration]: (site) => {
					recordBlock(site);
					facts.functions.push([site.start(), site.end()]);
					readFunction(site);
				},
				[NodeType.FunctionExpression]: (site) => {
					recordBlock(site);
					facts.functions.push([site.start(), site.end()]);
					readFunction(site);
				},
				[NodeType.CallExpression]: readArguments,
				[NodeType.NewExpression]: readArguments,
				[NodeType.ArrowFunctionExpression]: (site) => {
					recordBlock(site);
					facts.functions.push([site.start(), site.end()]);
					readFunction(site);
				},
				// `const b = a`, `b = a` and `x.f = a` move `a`'s value; `const b = x.f`
				// moves `f` out of `x`. A declaration marked `Borrowed<T>` or `MutablyBorrowed<T>` borrows instead.
				[NodeType.VariableDeclarator]: (site) => {
					const declarator = site.node;
					const declaration = /** @type {number} */ (site.parent);
					const id = child(site, declarator, Field.id);
					const init = child(site, declarator, Field.init);
					const destructured = site.type(id) !== NodeType.Identifier;
					for (const name of patternNames(site, id)) {
						facts.declared.set(site.start(name), {
							kind: "variable",
							declaration: site.start(declaration),
							declarationKind:
								/** @type {"const" | "let" | "var" | "using" | "await using"} */ (
									site.textOf(Part.kind, declaration)
								),
							init: init === 0 ? null : site.start(init),
							destructured
						});
					}
					if (!destructured) {
						const type = jsdocType(
							commentsBefore(code, comments, site.start(declaration)),
							"type",
							null
						);
						if (type !== null) facts.declaredTypes.set(site.start(id), type);
					}
					// `let x;` holds no value yet, unless it is a `for…in`/`for…of` head
					// or its `@type` allows `undefined`: then it starts as `None`.
					const loop = site.ancestor(1);
					if (
						init === 0 &&
						!destructured &&
						site.textOf(Part.kind, declaration) === "let" &&
						!declaredOption(
							commentsBefore(code, comments, site.start(declaration))
						) &&
						!(
							loop &&
							(site.type(loop) === NodeType.ForInStatement ||
								site.type(loop) === NodeType.ForOfStatement) &&
							isIn(site, loop, Field.left, declaration)
						)
					) {
						facts.unassigned.add(site.start(id));
					}
					if (destructured || init === 0) return;
					const annotation =
						annotationAt(code, comments, site.start(declaration)) ||
						castAnnotation(code, comments, site.start(init));
					if (
						annotation &&
						(annotation.declared === "borrow" ||
							annotation.declared === "borrowMut")
					) {
						const chain =
							site.type(init) === NodeType.Identifier
								? { base: init, path: "" }
								: memberPath(site, init);
						const baseType = chain ? site.type(chain.base) : -1;
						if (
							chain &&
							(baseType === NodeType.Identifier ||
								baseType === NodeType.ThisExpression)
						) {
							facts.borrowDeclarations.set(site.start(id), {
								owners: [
									{
										start: site.start(chain.base),
										path: chain.path,
										method:
											baseType === NodeType.ThisExpression ? methodOf(site) : -1
									}
								],
								text: site.source(init),
								end: site.end(declarator),
								call: "",
								mutable: annotation.declared === "borrowMut"
							});
						}
						return;
					}
					recordResult(site, id, init, site.end(declarator));
					recordMove(site, init, site.name(id));
				},
				[NodeType.AssignmentExpression]: (site) => {
					const left = child(site, site.node, Field.left);
					readField(site, left);
					// `this._x = …` in a class declares a private field of it.
					if (
						site.type(left) === NodeType.MemberExpression &&
						site.type(child(site, left, Field.object)) ===
							NodeType.ThisExpression &&
						!site.flag(Flag.computed, left)
					) {
						const owner = classOfThis(site);
						if (owner !== null) {
							recordPrivate(
								owner.start,
								child(site, left, Field.property),
								site,
								"field",
								owner.isStatic
							);
						}
					}
					recordWrite(site, left);
					if (site.textOf(Part.operator) !== "=") {
						if (site.type(left) === NodeType.Identifier) {
							facts.compoundWrites.add(site.start(left));
						}
						return;
					}
					const right = child(site, site.node, Field.right);
					const leftType = site.type(left);
					if (leftType === NodeType.Identifier) {
						recordResult(site, left, right, site.end());
						recordMove(site, right, site.name(left));
					} else if (
						leftType === NodeType.MemberExpression &&
						site.type(right) === NodeType.Identifier &&
						// Exporting is Rust's `pub`: the module still has what it exports.
						!/^(?:module\s*\.\s*)?exports\b/.test(site.source(left))
					) {
						facts.moveSources.set(site.start(right), site.source(left));
					}
				},
				[NodeType.UnaryExpression]: (site) => {
					if (site.textOf(Part.operator) === "delete") {
						recordWrittenThrough(site, child(site, site.node, Field.argument));
					}
				},
				[NodeType.UpdateExpression]: (site) => {
					const argument = child(site, site.node, Field.argument);
					recordWrite(site, argument);
					if (site.type(argument) === NodeType.Identifier) {
						facts.compoundWrites.add(site.start(argument));
					}
				},
				[NodeType.ForInStatement]: (site) => {
					recordLoop(site);
					const left = child(site, site.node, Field.left);
					if (site.type(left) !== NodeType.VariableDeclaration) {
						recordWrite(site, left, site.end(left));
					}
				},
				[NodeType.ForOfStatement]: (site) => {
					recordLoop(site);
					const left = child(site, site.node, Field.left);
					if (site.type(left) !== NodeType.VariableDeclaration) {
						recordWrite(site, left, site.end(left));
					}
				},
				[NodeType.ThisExpression]: (site) => {
					const method = methodOf(site);
					const list = facts.thisExpressions.get(method);
					if (list === undefined) {
						facts.thisExpressions.set(method, [site.start()]);
					} else {
						list.push(site.start());
					}
				},
				// `cache = new Map();` in a class body.
				[NodeType.MethodDefinition]: (site) => {
					const owner = site.ancestor(1);
					if (!owner || site.flag(Flag.computed)) return;
					const kind = site.textOf(Part.kind);
					recordPrivate(
						site.start(owner),
						child(site, site.node, Field.key),
						site,
						kind === "method" ? "method" : "field",
						site.flag(Flag.static)
					);
				},
				[NodeType.PropertyDefinition]: (site) => {
					const key = child(site, site.node, Field.key);
					const owner = site.ancestor(1);
					if (owner && !site.flag(Flag.computed)) {
						recordPrivate(
							site.start(owner),
							key,
							site,
							"field",
							site.flag(Flag.static)
						);
					}
					const annotation = annotationAt(code, comments, site.start());
					if (
						annotation &&
						annotation.declared === "cell" &&
						site.type(key) === NodeType.Identifier &&
						!site.flag(Flag.computed)
					) {
						definitions.add("defineCell", site.name(key));
						const owner = site.ancestor(1);
						if (owner && !site.flag(Flag.static)) {
							membersOf(site.start(owner)).cells.add(site.name(key));
						}
					}
				},
				// What the static move check needs of the control flow: the branches
				// a value takes one side of, and where a path ends.
				[NodeType.IfStatement]: (site) => {
					recordArms(site, [Field.consequent, Field.alternate]);
				},
				[NodeType.ConditionalExpression]: (site) => {
					recordArms(site, [Field.consequent, Field.alternate]);
				},
				[NodeType.ReturnStatement]: (site) => {
					facts.exits.push([site.start(), site.end()]);
				},
				[NodeType.ThrowStatement]: (site) => {
					facts.exits.push([site.start(), site.end()]);
				},
				[NodeType.WhileStatement]: (site) => recordLoop(site),
				[NodeType.DoWhileStatement]: (site) => recordLoop(site),
				[NodeType.BlockStatement]: recordBlock,
				[NodeType.SwitchStatement]: (site) => {
					recordBlock(site);
					const cases = listOf(site, site.node, Field.cases);
					for (const [arm, switchCase] of cases.entries()) {
						facts.arms.push([
							site.start(),
							arm,
							site.start(switchCase),
							site.end(switchCase)
						]);
					}
					if (
						site.type(child(site, site.node, Field.discriminant)) ===
							NodeType.Identifier &&
						cases.every((switchCase) => {
							const test = child(site, switchCase, Field.test);
							return (
								test !== 0 &&
								site.type(test) === NodeType.Literal &&
								typeof site.value(test) === "string"
							);
						})
					) {
						facts.switches.push(site.start());
					}
				},
				[NodeType.CatchClause]: recordBlock,
				[NodeType.StaticBlock]: recordBlock,
				[NodeType.ForStatement]: (site) => {
					const init = child(site, site.node, Field.init);
					// What its head declares is made once, and lives across every turn.
					recordLoop(site, init === 0 ? site.start() : site.end(init));
					const update = child(site, site.node, Field.update);
					if (update !== 0) {
						facts.updates.push([
							site.start(update),
							site.end(update),
							site.end()
						]);
					}
					if (init !== 0 && update !== 0) {
						facts.loopUpdates.set(site.start(init), [
							site.start(update),
							site.end(update)
						]);
					}
				}
			})
			.process(code, { sourceType });
	} catch (err) {
		throw instrumentationError(file, err);
	}
	reportRemovedMarkers(code, comments, file);
	reportMisplacedTags(filename, file);
	const { contracts } = facts;
	/** @type {Map<number, number>} */
	let bindingOf;
	/** @type {Map<number, number>} */
	let mutableOf = new Map();
	/** @type {Map<number, string>} */
	let declaredTypeOf = new Map();
	/** @type {MoveRoles} */
	let moves;
	/** @type {BorrowRoles} */
	let borrows;
	/** @type {Map<number, number[]>} */
	let parameterReferences;
	/** @type {Map<string, Map<string, Drop>>} */
	let drops = new Map();
	/** @type {UnassignedRoles} */
	let unassigned;
	/** @type {Map<number, Map<number, Set<string>>>} */
	let closureBorrows = new Map();
	/** @type {Map<number, Set<Variable>>} */
	let closureCaptures = new Map();
	// What a `move` closure captures moves into it when it is made, as Rust's `move ||`.
	/** @type {Map<Variable, [number, number][]>} */
	const movedIntoClosures = new Map();
	try {
		drops = resolveDrops(/** @type {ScopeAnalysis} */ (analysis), facts);
		for (const names of drops.values()) {
			for (const drop of names.values()) plan.drops.push(drop.declared);
		}
		({ closures: closureBorrows, captured: closureCaptures } = resolveClosures(
			/** @type {ScopeAnalysis} */ (analysis),
			facts
		));
		for (const start of facts.moveClosures) {
			const end = /** @type {number} */ (facts.blockEnds.get(start));
			for (const variable of closureCaptures.get(start) || []) {
				const ranges = movedIntoClosures.get(variable);
				if (ranges === undefined) {
					movedIntoClosures.set(variable, [[start, end]]);
				} else {
					ranges.push([start, end]);
				}
			}
		}
		parameterReferences = resolveParameterReferences(
			/** @type {ScopeAnalysis} */ (analysis),
			facts
		);
		borrows = resolveBorrows(
			code,
			/** @type {ScopeAnalysis} */ (analysis),
			facts,
			file
		);
		({
			byReference: bindingOf,
			moves,
			byMutable: mutableOf
		} = resolveBindings(
			code,
			comments,
			/** @type {ScopeAnalysis} */ (analysis),
			facts,
			file,
			movedIntoClosures,
			filename
		));
		unassigned = resolveUnassigned(
			code,
			/** @type {ScopeAnalysis} */ (analysis),
			facts,
			file
		);
		reportIgnoredErrors(
			code,
			/** @type {ScopeAnalysis} */ (analysis),
			facts,
			file
		);
		declaredTypeOf = resolveDeclaredTypes(
			/** @type {ScopeAnalysis} */ (analysis),
			facts
		);
	} catch (err) {
		throw instrumentationError(file, err);
	}

	// Functions whose locals a closure borrows, and where each one's body starts.
	/** @type {Set<number>} */
	const closureOwners = new Set();
	for (const owners of closureBorrows.values()) {
		for (const owner of owners.keys()) closureOwners.add(owner);
	}
	/** @type {Map<number, number>} */
	const frameBodies = new Map();
	// The drop of each class with a `[Symbol.dispose]()` method, by where the class starts.
	/** @type {Map<number, number>} */
	const dropIds = new Map();

	/**
	 * Registers a class with a `[Symbol.dispose]()` method once it exists: after a
	 * declaration, around an expression.
	 * @param {JavascriptPath} site the path
	 * @param {number} node the class
	 * @param {number} drop its drop
	 */
	const registerDropType = (site, node, drop) => {
		if (site.type(node) === NodeType.ClassDeclaration) {
			const name = site.name(child(site, node, Field.id));
			insertions.push({
				depth: -Infinity,
				open: false,
				position: site.end(node),
				text: `\n${RUNTIME_GLOBAL}.dropType(${name}, ${drop});`
			});
			return;
		}
		surround(site, node, `${RUNTIME_GLOBAL}.dropType(`, `, ${drop})`);
	};

	/**
	 * @param {JavascriptPath} site the path
	 * @param {number=} node a node, the current one by default
	 * @returns {Location} where it starts, line from 1 and column from 0
	 */
	const locationOf = (site, node = site.node) => {
		if (places !== null) return places.get(site.start(node));
		const [line, column] = site.loc(node);
		return { line, column };
	};

	/** @type {Map<number, number | null>} */
	const selfBindings = new Map();
	/**
	 * `this` of the method a write sits in, as a binding: Rust's `&self`, unless
	 * it writes `this`, `&mut self`. Arrow functions share their method's `this`; a
	 * constructor or a field initializer builds the value, so it may write.
	 * @param {JavascriptPath} site path at the write
	 * @returns {number | undefined} the binding, or undefined when `this` may be written
	 */
	const selfBinding = (site) => {
		for (let level = 0; ; level++) {
			const ancestor = site.ancestor(level);
			if (!ancestor) return undefined;
			const type = site.type(ancestor);
			if (
				type === NodeType.PropertyDefinition ||
				type === NodeType.StaticBlock
			) {
				return undefined;
			}
			if (
				type !== NodeType.FunctionDeclaration &&
				type !== NodeType.FunctionExpression
			) {
				continue;
			}
			const start = site.start(ancestor);
			const cached = selfBindings.get(start);
			if (cached !== undefined) return cached === null ? undefined : cached;
			const holder = site.ancestor(level + 1);
			const holderType = holder === 0 ? -1 : site.type(holder);
			const contract = contracts.get(start);
			const isConstructor =
				holderType === NodeType.MethodDefinition &&
				site.textOf(Part.kind, holder) === "constructor";
			/** @type {number | null} */
			let id = null;
			if (!isConstructor && !(contract && contract.mutableSelf)) {
				const named =
					holderType === NodeType.MethodDefinition ||
					holderType === NodeType.Property
						? child(site, holder, Field.key)
						: ancestor;
				const location = locationOf(site, named);
				id = definitions.addBinding({
					column: location.column + 1,
					destructured: false,
					file,
					kind: "self",
					line: location.line,
					name: "this",
					owner: contract ? contract.name : "<anonymous>"
				});
			}
			selfBindings.set(start, id);
			return id === null ? undefined : id;
		}
	};

	/**
	 * @param {JavascriptPath} site path at the expression using it
	 * @param {number} node an expression
	 * @returns {number | undefined} the immutable binding its member chain starts from
	 */
	const immutableBase = (site, node) => {
		const base = baseOf(site, node);
		const type = site.type(base);
		if (type === NodeType.ThisExpression) return selfBinding(site);
		return type === NodeType.Identifier
			? bindingOf.get(site.start(base))
			: undefined;
	};

	/** @type {Insertion[]} */
	const insertions = [];
	let depth = 0;
	/**
	 * Surrounds `node` with `before` and `after`, nested inside whatever
	 * surrounds it already.
	 * @param {JavascriptPath} site the path
	 * @param {number} node what to surround
	 * @param {string} before text in front of it
	 * @param {string} after text behind it
	 */
	const surround = (site, node, before, after) => {
		depth++;
		insertions.push({
			depth,
			open: true,
			position: site.start(node),
			text: before
		});
		insertions.push({
			depth,
			open: false,
			position: site.end(node),
			text: after
		});
	};

	/**
	 * @param {JavascriptPath} site path at a provable object
	 */
	const record = (site) => {
		const node = site.node;
		const location = locationOf(site);
		// Only a declaration says what its value is: `/** @type {RefCell<T, "static">} */ const cache`,
		// Rust's `static CACHE`. A move is the callee's to say, in its signature.
		const declaration = statementStart(site);
		const written =
			declaration === site.start()
				? null
				: annotationAt(code, comments, declaration);
		const annotation = {
			declared:
				written &&
				(written.declared === "once" || written.declared === "shared")
					? written.declared
					: null,
			lifetime: written ? written.lifetime : null
		};
		const type = site.type();
		const id = definitions.add("defineSite", {
			column: location.column + 1,
			declared: annotation.declared,
			file,
			kind: TYPE_NAMES[type],
			lifetime: annotation.lifetime,
			line: location.line
		});
		// A function made `FnOnce<F>` is handed out behind a call counter.
		const wrapper =
			annotation.declared === "once" &&
			(type === NodeType.FunctionExpression ||
				type === NodeType.ArrowFunctionExpression)
				? "onceSite"
				: "track";
		surround(site, node, `${RUNTIME_GLOBAL}.${wrapper}(`, `, ${id})`);
	};

	/** @type {Map<number, { id: number, parameters: { id: number, identifier: number, named: boolean }[] }>} */
	const returnsOf = new Map();
	/**
	 * The wrapper a returned value of a borrowing function goes through, naming
	 * the borrowed parameters a returned closure captures without their lifetime.
	 * @param {JavascriptPath} site the path
	 * @param {number} functionStart where the returning function starts
	 * @param {number} value what is returned
	 * @returns {{ open: string, close: string } | null} the wrapper, or null when the function borrows nothing
	 */
	const returnHook = (site, functionStart, value) => {
		const returns = returnsOf.get(functionStart);
		if (returns === undefined) return null;
		const type = site.type(value);
		/** @type {string[]} */
		const captured = [];
		if (
			type === NodeType.ArrowFunctionExpression ||
			type === NodeType.FunctionExpression
		) {
			const start = site.start(value);
			const end = site.end(value);
			for (const parameter of returns.parameters) {
				if (parameter.named) continue;
				const references =
					parameterReferences.get(site.start(parameter.identifier)) || [];
				if (references.some((at) => at >= start && at < end)) {
					captured.push(site.name(parameter.identifier));
				}
			}
		}
		return {
			open: `${RUNTIME_GLOBAL}.returned(`,
			close: `, ${returns.id}, [${captured.join(", ")}])`
		};
	};

	/**
	 * Rebinds every parameter to what its JSDoc says it is — borrowed, or taken
	 * by value — first thing in its body.
	 * @param {JavascriptPath} site path at a function
	 * @param {number} ownDepth depth of the function's own `track(` call, if any
	 */
	const lendParameters = (site, ownDepth) => {
		const doc = docOf(code, comments, site);
		const node = site.node;
		/** @type {Set<string>} */
		const returnLifetimes = new Set();
		// `Borrowed<T, "a: b">`, Rust's `'a: 'b`.
		/** @type {[string, string][]} */
		const bounds = [];
		/** @type {Map<string, { kind: string, lifetime: string | null }>} */
		const declared = new Map();
		if (doc) {
			for (const returns of allMatches(RETURNS_REGEXP, doc.value)) {
				// `@returns {Borrowed<T, "a">}`: the lifetime its type names.
				const typed = /^\s*\{(.*)\}/.exec(returns[1]);
				const named = typed === null ? null : lifetimeOf(typed[1]);
				if (named !== null) returnLifetimes.add(named);
			}
			// `@param {Borrowed<T, "a: b">} p`: Rust's `<'a: 'b>`, the bound where `'a` is.
			for (const { lifetime, outlives } of namedMarkers(doc.value)) {
				if (lifetime !== null && outlives !== null) {
					bounds.push([lifetime, outlives]);
				}
			}
			for (const { kind, name, lifetime } of namedMarkers(doc.value)) {
				if (
					kind === "borrow" ||
					kind === "borrowMut" ||
					kind === "move" ||
					kind === "once"
				) {
					declared.set(name, { kind, lifetime });
				}
			}
		}
		// A lifetime `@returns` names, and every one that outlives it, may be handed back.
		const returnable = new Set(returnLifetimes);
		for (let grew = true; grew;) {
			grew = false;
			for (const [longer, shorter] of bounds) {
				if (returnable.has(shorter) && !returnable.has(longer)) {
					returnable.add(longer);
					grew = true;
				}
			}
		}
		/** @type {number[]} */
		const identifiers = [];
		for (const parameter of listOf(site, node, Field.params)) {
			const identifier =
				site.type(parameter) === NodeType.AssignmentPattern
					? child(site, parameter, Field.left)
					: parameter;
			if (site.type(identifier) === NodeType.Identifier) {
				identifiers.push(identifier);
			}
		}
		/** @type {string[]} */
		const statements = [];
		let borrows = false;
		/** @type {{ id: number, identifier: number, named: boolean, lifetime: string | null, name: string }[]} */
		const borrowedParameters = [];
		// Rust's `impl<'a> P<'a> { fn new(h: &'a H) }`: a constructor's named
		// lifetime lets the instance keep that parameter.
		const parent = site.parent;
		const constructor =
			parent !== null &&
			site.type(parent) === NodeType.MethodDefinition &&
			site.textOf(Part.kind, parent) === "constructor";
		for (const identifier of identifiers) {
			const name = site.name(identifier);
			const explicit = declared.get(name);
			// As in Rust, a parameter that says nothing is taken by value — a
			// callback's included.
			const contract = explicit || { kind: "move", lifetime: null };
			// Reported where the parameter is declared, next to what its JSDoc says.
			const location = locationOf(site, identifier);
			const lifetime = contract.lifetime;
			const id = definitions.add("defineLoan", {
				callee: functionName(site),
				column: location.column + 1,
				file,
				implicit: !explicit,
				kind: /** @type {"borrow" | "borrowMut" | "move" | "once"} */ (
					contract.kind
				),
				lifetime,
				line: location.line,
				outlivesCall:
					lifetime !== null &&
					(lifetime === STATIC_LIFETIME ||
						returnable.has(lifetime) ||
						constructor),
				holdsBorrow: constructor && lifetime !== null,
				parameter: name
			});
			if (contract.kind === "move") {
				statements.push(`${name} = ${RUNTIME_GLOBAL}.take(${name}, ${id});`);
			} else if (contract.kind === "once") {
				// Rust's `F: FnOnce`: taken by value, and callable once.
				statements.push(
					`${name} = ${RUNTIME_GLOBAL}.once(${RUNTIME_GLOBAL}.take(${name}, ${id}), ${id});`
				);
			} else {
				borrows = true;
				borrowedParameters.push({
					id,
					identifier,
					named:
						lifetime !== null &&
						(lifetime === STATIC_LIFETIME || returnable.has(lifetime)),
					lifetime,
					name
				});
				statements.push(
					`${name} = ${RUNTIME_GLOBAL}.borrow(${name}, ${id}, ${CALL_FRAME});`
				);
			}
		}
		if (borrowedParameters.length > 0) {
			// Rust's elision: one borrowed input lends its lifetime to the output,
			// unless a method's `&self` does; otherwise it has to be named.
			const method =
				site.type() === NodeType.FunctionExpression && isMethodBody(site);
			const elided =
				!method && borrowedParameters.length === 1
					? borrowedParameters[0].id
					: -1;
			const location = locationOf(site);
			const others = borrowedParameters.filter(
				(parameter) => !parameter.named && parameter.id !== elided
			);
			const [named] = returnLifetimes;
			// rustc: E0106 when no lifetime is named, E0621 when the one handed back
			// has none, and no code when it has another the named one is not bound to.
			/** @type {{ code: "E0106" | "E0621" | null, hint: string | null }} */
			const reason = method
				? { code: null, hint: null }
				: named === undefined
					? { code: "E0106", hint: null }
					: others.every((parameter) => parameter.lifetime === null)
						? {
								code: "E0621",
								hint: `give ${others
									.map((parameter) => `\`${parameter.name}\``)
									.join(
										", "
									)} the lifetime \`${named}\`: \`@param {Borrowed<T, "${named.slice(
									1
								)}">} ${others[0] ? others[0].name : "p"}\``
							}
						: {
								code: null,
								hint: `${others
									.map((parameter) => `\`${parameter.lifetime}\``)
									.join(
										", "
									)} may not live as long as \`${named}\`; say it does, \`Borrowed<T, "${(
									(others[0] && others[0].lifetime) ||
									"'a"
								).slice(1)}: ${named.slice(1)}">\`, or give both one lifetime`
							};
			returnsOf.set(site.start(), {
				id: definitions.add("defineReturn", {
					allowed: borrowedParameters
						.filter((parameter) => parameter.named || parameter.id === elided)
						.map((parameter) => parameter.id),
					callee: functionName(site),
					code: reason.code,
					hint: reason.hint,
					column: location.column + 1,
					file,
					line: location.line,
					loans: borrowedParameters.map((parameter) => parameter.id)
				}),
				parameters: borrowedParameters
			});
		}
		// A parameter that is moved out of owns its argument from entry.
		for (const identifier of identifiers) {
			const movable = moves.declared.get(site.start(identifier));
			if (movable !== undefined) {
				statements.push(
					`${RUNTIME_GLOBAL}.claim(${site.name(identifier)}, ${movable});`
				);
			}
		}
		// A closure borrowing locals of a function that already returned: E0373,
		// unless it says `Move<F>`, Rust's `move ||`, and owns them.
		const borrowedFrom = closureBorrows.get(site.start());
		if (borrowedFrom !== undefined && !(doc && hasMoveMarker(doc.value))) {
			const location = locationOf(site);
			for (const [owner, names] of borrowedFrom) {
				const body = frameBodies.get(owner);
				// A default parameter's closure is made before the frame exists.
				if (body === undefined || site.start() < body) continue;
				const ownerContract = contracts.get(owner);
				const id = definitions.add("defineClosure", {
					captures: [...names],
					column: location.column + 1,
					file,
					line: location.line,
					owner: ownerContract ? ownerContract.name : "<anonymous>"
				});
				statements.unshift(
					`${RUNTIME_GLOBAL}.closureCalled(${RUNTIME_GLOBAL}Frame${owner}, ${id});`
				);
			}
		}
		// A function whose locals a closure borrows marks when its call ends.
		const ownsBorrows = closureOwners.has(site.start());
		if (ownsBorrows) {
			frameBodies.set(site.start(), site.start(child(site, node, Field.body)));
		}
		const frameName = `${RUNTIME_GLOBAL}Frame${site.start()}`;
		// A class with a `[Symbol.dispose]()` method, Rust's `impl Drop`: its drop runs once,
		// and nothing else of it runs after.
		const holder = classOfMethod(site);
		const dropMethod =
			holder === null ? undefined : facts.dropMethods.get(holder.start);
		if (holder !== null && dropMethod !== undefined) {
			let drop = dropIds.get(holder.start);
			if (drop === undefined) {
				const location = locationOf(site, holder.node);
				const classId = child(site, holder.node, Field.id);
				const className = classId === 0 ? null : site.name(classId);
				drop = definitions.add("defineDrop", {
					className: className || "<anonymous>",
					column: location.column + 1,
					file,
					line: location.line,
					method: dropMethod
				});
				dropIds.set(holder.start, drop);
				registerDropType(site, holder.node, drop);
			}
			if (holder.method === dropMethod) {
				statements.unshift(`${RUNTIME_GLOBAL}.dropRan(this, ${drop});`);
			} else if (holder.kind !== "constructor") {
				statements.unshift(
					`${RUNTIME_GLOBAL}.notDropped(this, ${drop}, ${JSON.stringify(holder.method)});`
				);
			}
		}
		// A method taking `&mut self` checks how it was reached.
		const contract = contracts.get(site.start());
		if (
			contract &&
			contract.mutableSelf &&
			site.type() !== NodeType.ArrowFunctionExpression
		) {
			statements.unshift(
				`${RUNTIME_GLOBAL}.mutableSelf(this, ${JSON.stringify(contract.name)});`
			);
		}
		const body = child(site, node, Field.body);
		// `(x) => f(x)` drops `x` when its body ends, by a value or a throw; a
		// parameter a callback captures has no scope flag to wait on here.
		const conciseDrops =
			site.type(body) === NodeType.BlockStatement
				? []
				: [...(drops.get(`function@${site.start()}`) || [])]
						.filter(([, drop]) => drop.guards.length === 0)
						.map(([name]) => name);
		const dropping =
			conciseDrops.length > 0
				? ` finally { ${conciseDrops.join(" = ")} = void 0; }`
				: "";
		if (statements.length === 0 && !ownsBorrows) {
			if (dropping === "") return;
			insertions.push(
				{
					depth: ownDepth + 0.5,
					open: true,
					position: arrowEnd(code, site),
					text: " { try { return ("
				},
				{
					depth: ownDepth + 0.5,
					open: false,
					position: site.end(),
					text: `); }${dropping} }`
				}
			);
			return;
		}
		// Only a borrow and a borrowed frame have an end, so only then is the body wrapped.
		const wrapped = borrows || ownsBorrows;
		const prologue = `${
			ownsBorrows
				? `const ${frameName} = ${RUNTIME_GLOBAL}.frame(); try { `
				: ""
		}${
			borrows
				? `const ${CALL_FRAME} = ${RUNTIME_GLOBAL}.enter(); ${statements.join(
						" "
					)} try {`
				: statements.join(" ")
		}`;
		const epilogue = `${
			borrows ? `} finally { ${RUNTIME_GLOBAL}.leave(${CALL_FRAME}); }` : ""
		}${
			ownsBorrows
				? ` } finally { ${RUNTIME_GLOBAL}.endFrame(${frameName}); }`
				: ""
		}`;
		// Inside the function's own `track(`, around everything its body holds.
		const innerDepth = ownDepth + 0.5;
		if (site.type(body) === NodeType.BlockStatement) {
			// After any directive, or `"use strict"` would stop being one.
			let position = site.start(body) + 1;
			for (const statement of listOf(site, body, Field.body)) {
				if (
					site.type(statement) !== NodeType.ExpressionStatement ||
					site.textOf(Part.directive, statement) === null
				) {
					break;
				}
				position = site.end(statement);
			}
			// In an empty body a closing at the same position would land first.
			if (wrapped && position === site.end(body) - 1) {
				insertions.push({
					depth: innerDepth,
					open: true,
					position,
					text: ` ${prologue} ${epilogue} `
				});
				return;
			}
			insertions.push({
				depth: innerDepth,
				open: true,
				position,
				text: ` ${prologue}`
			});
			if (wrapped) {
				insertions.push({
					depth: innerDepth,
					open: false,
					position: site.end(body) - 1,
					text: ` ${epilogue} `
				});
			}
			return;
		}
		// `x => expr` becomes `x => { … try { return (expr); } finally { … } }`.
		const handedBack = returnHook(site, site.start(), body);
		insertions.push({
			depth: innerDepth,
			open: true,
			position: arrowEnd(code, site),
			text: ` { ${prologue} ${dropping ? "try { " : ""}return ${
				handedBack ? handedBack.open : ""
			}(`
		});
		insertions.push({
			depth: innerDepth,
			open: false,
			position: site.end(),
			text: `)${handedBack ? handedBack.close : ""}; ${
				dropping ? `}${dropping} ` : ""
			}${wrapped ? `${epilogue} ` : ""}}`
		});
	};

	/**
	 * @param {JavascriptPath} site the path
	 * @returns {boolean} whether it sits in a function, not in its module's top-level code
	 */
	const insideFunction = (site) => {
		for (let level = 0; ; level++) {
			const ancestor = site.ancestor(level);
			if (!ancestor) return false;
			const type = site.type(ancestor);
			if (
				type === NodeType.FunctionDeclaration ||
				type === NodeType.FunctionExpression ||
				type === NodeType.ArrowFunctionExpression
			) {
				return true;
			}
		}
	};

	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} node a member chain starting at a binding or `this`
	 * @returns {string} that start, as code
	 */
	const baseText = (site, node) => site.source(baseOf(site, node));

	/**
	 * @param {string | null} field the first field of a written path
	 * @param {string} base what the path starts at, as code
	 * @returns {string} the arguments telling the runtime whether that field is a `RefCell<T>` of its class
	 */
	const cellArguments = (field, base) =>
		field === null ? "" : `, ${JSON.stringify(field)}, ${base}`;

	/**
	 * @param {JavascriptPath} site the path
	 * @returns {Set<string>} the `RefCell<T>` fields of the class whose `this` the walk sees
	 */
	const ownCells = (site) => {
		const owner = classOfThis(site);
		const members =
			owner === null || owner.isStatic
				? undefined
				: facts.classMembers.get(owner.start);
		return members === undefined ? new Set() : members.cells;
	};

	/**
	 * A write through an immutable binding: an assignment, update or `delete`
	 * whose target is reached from it.
	 * @param {JavascriptPath} site path at the writing expression
	 * @param {number} target what it writes
	 */
	const checkWrite = (site, target) => {
		const type = site.type(target);
		if (type === NodeType.Identifier) {
			const id = bindingOf.get(site.start(target));
			// A `let` may be given another value, as Rust's `let mut`; only a
			// `static mut` may not.
			if (id === undefined || !definitions.isStaticMut(id)) return;
			// Only a run tells a `let x;`'s first assignment from a second one.
			if (unassigned.writes.has(site.start(target))) {
				surround(
					site,
					site.node,
					`(${RUNTIME_GLOBAL}.rebound(${id}, ${site.name(target)}), `,
					")"
				);
				return;
			}
			if (insideFunction(site)) definitions.add("noteWriteSite", id, true);
			surround(site, site.node, `(${RUNTIME_GLOBAL}.rebound(${id}), `, ")");
			return;
		}
		if (type !== NodeType.MemberExpression) return;
		const id = immutableBase(site, target);
		if (id !== undefined) {
			const field = firstField(site, target);
			// Where a `RegExp` searches from next is its own state, as a `Cell`.
			if (field === "lastIndex") return;
			// Through a `RefCell<T>` field, Rust's `RefCell`, `&self` may write.
			const base = baseText(site, target);
			if (field !== null && base === "this" && ownCells(site).has(field)) {
				return;
			}
			// A `static mut` is built while its module loads; only later writes count.
			if (insideFunction(site) || !definitions.isStaticMut(id)) {
				definitions.addWriteSite(id, field);
			}
			surround(
				site,
				site.node,
				`(${RUNTIME_GLOBAL}.wrote(${id}${cellArguments(field, base)}), `,
				")"
			);
		}
	};

	/**
	 * Hands identity the borrowed object instead of its proxy, unless the
	 * operand cannot be one.
	 * @param {JavascriptPath} site the path
	 * @param {number} operand what is compared or looked up
	 */
	const unwrapOperand = (site, operand) => {
		if (!mayBeBorrowed(site, operand)) return;
		surround(site, operand, `${RUNTIME_GLOBAL}.unwrap(`, ")");
	};

	/**
	 * Whether wrapping `node` would cut it out of a `?.` chain: it holds a `?.`
	 * link of its own and is not the chain's whole expression.
	 * @param {JavascriptPath} site the path
	 * @param {number} node a member, call or other expression
	 * @param {number | null} parent the node holding it
	 * @returns {boolean} true when a wrapper would break the chain's short circuit
	 */
	const cutsChain = (site, node, parent) => {
		if (parent !== null && site.type(parent) === NodeType.ChainExpression) {
			return false;
		}
		for (let current = node; ;) {
			const type = site.type(current);
			if (type === NodeType.MemberExpression) {
				if (site.flag(Flag.optional, current)) return true;
				current = child(site, current, Field.object);
			} else if (type === NodeType.CallExpression) {
				if (site.flag(Flag.optional, current)) return true;
				current = child(site, current, Field.callee);
			} else {
				return false;
			}
		}
	};

	/**
	 * The member path used off the identifier the walk is at, and how.
	 * @param {JavascriptPath} site path at an identifier
	 * @returns {{ segments: string[], write: boolean, call: boolean }} the path, whether it is written, and whether its last member is called
	 */
	const memberUse = (site) => {
		const identifier = site.node;
		/** @type {string[]} */
		const segments = [];
		let top = identifier;
		for (let level = 0; ; level++) {
			const ancestor = site.ancestor(level);
			const type = ancestor ? site.type(ancestor) : -1;
			if (
				type === NodeType.MemberExpression &&
				isIn(site, ancestor, Field.object, top) &&
				!site.flag(Flag.computed, ancestor)
			) {
				const property = child(site, ancestor, Field.property);
				if (site.type(property) === NodeType.Identifier) {
					segments.push(site.name(property));
					top = ancestor;
					continue;
				}
			}
			const write =
				top !== identifier &&
				((type === NodeType.AssignmentExpression &&
					isIn(site, ancestor, Field.left, top)) ||
					(type === NodeType.UpdateExpression &&
						isIn(site, ancestor, Field.argument, top)) ||
					(type === NodeType.UnaryExpression &&
						site.textOf(Part.operator, ancestor) === "delete"));
			const call =
				top !== identifier &&
				type === NodeType.CallExpression &&
				isIn(site, ancestor, Field.callee, top);
			return { segments, write, call };
		}
	};

	/**
	 * A use of an owner while a borrow of it lives: assigning the borrowed path
	 * is E0506, a writing method on it E0502, and moving the owner E0505.
	 * @param {JavascriptPath} site path at the owner's identifier
	 * @param {{ id: number, path: string, mutable: boolean }} borrow the live borrow
	 */
	const checkBorrowed = (site, borrow) => {
		const { segments, write, call } = memberUse(site);
		const name = site.type() === NodeType.ThisExpression ? "this" : site.name();
		// While `&mut` lives, even reading what it covers is E0502.
		const read = (/** @type {string} */ what) => {
			surround(
				site,
				site.node,
				`(${RUNTIME_GLOBAL}.borrowedRead(`,
				`, ${borrow.id}, ${JSON.stringify(what)}))`
			);
		};
		if (segments.length === 0) {
			const start = site.start();
			// `b = x` moves now; `f(x)` moves if `f` takes it by value.
			const how = facts.moveSources.has(start)
				? "borrowedMove"
				: facts.arguments.has(start)
					? "borrowedPass"
					: null;
			if (how !== null) {
				surround(
					site,
					site.node,
					`(${RUNTIME_GLOBAL}.${how}(`,
					`, ${borrow.id}, ${JSON.stringify(name)}))`
				);
			} else if (borrow.mutable) {
				read(name);
			}
			return;
		}
		if (write) {
			const path = segments.join(".");
			if (!overlaps(borrow.path, path)) return;
			surround(
				site,
				site.node,
				`(${RUNTIME_GLOBAL}.borrowedWrite(`,
				`, ${borrow.id}, ${JSON.stringify(`${name}.${path}`)}))`
			);
			return;
		}
		if (!call) {
			const path = segments.join(".");
			if (borrow.mutable && overlaps(borrow.path, path)) {
				read(`${name}.${path}`);
			}
			return;
		}
		const path = segments.slice(0, -1).join(".");
		if (!overlaps(borrow.path, path)) return;
		surround(
			site,
			site.node,
			`(${RUNTIME_GLOBAL}.borrowedCall(`,
			`, ${borrow.id}, ${JSON.stringify(name)}, ${JSON.stringify(
				path
			)}, ${JSON.stringify(segments[segments.length - 1])}))`
		);
	};

	/**
	 * `const a = …;` becomes `/*const*\/;(a = …);`, its names declared at the
	 * top of the block by `let`, so its `finally` can drop them.
	 * @param {JavascriptPath} site the path
	 * @param {number} statement a `let` or `const` declaration
	 * @param {string} kind its keyword
	 */
	const undeclare = (site, statement, kind) => {
		const start = site.start(statement);
		const end = site.end(statement);
		// Right against the keyword, inside whatever else opens here.
		insertions.push(
			{ depth: Infinity, open: true, position: start, text: "/*" },
			{
				depth: Infinity,
				open: true,
				position: start + kind.length,
				text: "*/;("
			},
			{
				depth: -Infinity,
				open: false,
				position: code[end - 1] === ";" ? end - 1 : end,
				text: ")"
			}
		);
	};

	// Where a closure capturing a binding is passed: the scopes whose flag says
	// whether the method there was the built-in, keyed by the call's range.
	/** @type {Map<string, string[]>} */
	const guardFrames = new Map();
	let frameCount = 0;
	// References that may run before their binding's declaration: its name.
	/** @type {Map<number, string>} */
	const deadZone = new Map();
	// Shorthand properties `{ a }` already spelled out as `{ a: a }`.
	/** @type {Set<number>} */
	const expandedShorthands = new Set();

	/**
	 * Wraps a scope's code in `try { … } finally { a = b = void 0; }`: Rust's
	 * drop at the end of a scope, on `return`, `break`, `continue` and `throw`
	 * alike. A binding a callback captures drops only if no callback escaped.
	 * @param {number} open where the scope's code starts
	 * @param {number} close where it ends
	 * @param {string[]} hoisted the declarations to put in front of it
	 * @param {Map<string, Drop>} dropped the names to drop
	 * @param {[string, string]=} braces text around it all, for a body that is no block
	 */
	const dropAtEnd = (open, close, hoisted, dropped, braces = ["", ""]) => {
		const plain = [...dropped.keys()].filter(
			(name) => /** @type {Drop} */ (dropped.get(name)).guards.length === 0
		);
		const guarded = [...dropped.keys()].filter(
			(name) => /** @type {Drop} */ (dropped.get(name)).guards.length > 0
		);
		const declarations = [...hoisted];
		let ending = plain.length > 0 ? ` ${plain.join(" = ")} = void 0;` : "";
		if (guarded.length > 0) {
			const frame = `${RUNTIME_GLOBAL}Scope${frameCount++}`;
			declarations.unshift(`${frame} = { escaped: false }`);
			for (const name of guarded) {
				for (const call of /** @type {Drop} */ (dropped.get(name)).guards) {
					const frames = guardFrames.get(call);
					if (frames === undefined) guardFrames.set(call, [frame]);
					else if (!frames.includes(frame)) frames.push(frame);
				}
			}
			ending += ` if (!${frame}.escaped) { ${guarded.join(" = ")} = void 0; }`;
		}
		const before = `${braces[0]}${
			declarations.length > 0 ? ` let ${declarations.join(", ")};` : ""
		} try { `;
		const after = ` } finally {${ending} }${braces[1]}`;
		// In an empty block a closing at the same position would land first;
		// after whatever else opens there, it drops once that has ended.
		if (open === close) {
			insertions.push({
				depth: Infinity,
				open: true,
				position: open,
				text: `${before}${after}`
			});
			return;
		}
		insertions.push(
			{ depth: -Infinity, open: true, position: open, text: before },
			{ depth: -Infinity, open: false, position: close, text: after }
		);
	};

	// Declarations turned into assignments, so their bindings can be written.
	/** @type {Set<number>} */
	const undeclared = new Set();

	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} declaration a variable declaration
	 * @returns {string[]} every name it declares
	 */
	const declaredNames = (site, declaration) =>
		listOf(site, declaration, Field.declarations).flatMap((declarator) =>
			patternNames(site, child(site, declarator, Field.id)).map((name) =>
				site.name(name)
			)
		);

	/**
	 * Turns the scope's `let` and `const` statements into assignments, for
	 * names declared at its top; one name that escapes keeps its whole statement.
	 * A name read before its declaration can run starts uninitialized, and those
	 * reads check it, so they still throw a `ReferenceError`.
	 * @param {JavascriptPath} site the path
	 * @param {number[]} statements the scope's statements
	 * @param {Map<string, Drop>} dropped the names to drop, less those kept
	 * @param {Map<number, number>=} caseOf for a `switch`, the case each statement sits in, by its start
	 * @returns {string[]} the declarations to put at the top
	 */
	const hoist = (site, statements, dropped, caseOf) => {
		/** @type {string[]} */
		const hoisted = [];
		for (const statement of statements) {
			if (site.type(statement) !== NodeType.VariableDeclaration) continue;
			const kind = /** @type {string} */ (site.textOf(Part.kind, statement));
			if (kind === "var") continue;
			const names = declaredNames(site, statement);
			// `using` keeps its statement: JavaScript disposes it at the scope's end.
			if (kind.endsWith("using") || names.some((name) => !dropped.has(name))) {
				for (const name of names) dropped.delete(name);
				continue;
			}
			undeclare(site, statement, kind);
			undeclared.add(site.start(statement));
			const end = site.end(statement);
			const switchCase =
				caseOf === undefined ? undefined : caseOf.get(site.start(statement));
			for (const name of names) {
				// Only a later statement of the same block, or case, follows the declaration.
				const early = /** @type {Drop} */ (dropped.get(name)).references.filter(
					(start) =>
						start < end ||
						(switchCase !== undefined &&
							(start < site.start(switchCase) || start >= site.end(switchCase)))
				);
				for (const start of early) deadZone.set(start, name);
				hoisted.push(
					early.length > 0 ? `${name} = ${RUNTIME_GLOBAL}.uninitialized` : name
				);
			}
		}
		return hoisted;
	};

	/**
	 * @param {string[]} keys scopes, as `<type>@<start>`
	 * @returns {Map<string, Drop>} the names they drop
	 */
	const droppedBy = (keys) => {
		/** @type {Map<string, Drop>} */
		const dropped = new Map();
		for (const key of keys) {
			for (const [name, drop] of drops.get(key) || []) dropped.set(name, drop);
		}
		return dropped;
	};

	/**
	 * @param {JavascriptPath} site path at a statement
	 * @returns {number} it with every label on it, so `continue label` still finds its loop
	 */
	const labeled = (site) => {
		let outer = site.node;
		for (let level = 0; ; level++) {
			const ancestor = site.ancestor(level);
			if (!ancestor || site.type(ancestor) !== NodeType.LabeledStatement) {
				return outer;
			}
			outer = ancestor;
		}
	};

	/**
	 * @param {JavascriptPath} site path at a block
	 */
	const dropBlock = (site) => {
		const node = site.node;
		const parent = /** @type {number} */ (site.parent);
		const parentType = site.type(parent);
		const keys = [`block@${site.start()}`];
		let position = site.start() + 1;
		if (
			(parentType === NodeType.FunctionDeclaration ||
				parentType === NodeType.FunctionExpression ||
				parentType === NodeType.ArrowFunctionExpression) &&
			child(site, parent, Field.body) === node
		) {
			keys.push(`function@${site.start(parent)}`);
			// After any directive, or `"use strict"` would stop being one.
			for (const statement of listOf(site, node, Field.body)) {
				if (
					site.type(statement) !== NodeType.ExpressionStatement ||
					site.textOf(Part.directive, statement) === null
				) {
					break;
				}
				position = site.end(statement);
			}
		} else if (parentType === NodeType.CatchClause) {
			keys.push(`catch@${site.start(parent)}`);
		}
		const dropped = droppedBy(keys);
		if (dropped.size === 0) return;
		const hoisted = hoist(site, listOf(site, node, Field.body), dropped);
		if (dropped.size === 0) return;
		dropAtEnd(position, site.end() - 1, hoisted, dropped);
	};

	/**
	 * @param {JavascriptPath} site path at a class static block
	 */
	const dropStaticBlock = (site) => {
		const dropped = droppedBy([`class-static-block@${site.start()}`]);
		if (dropped.size === 0) return;
		const hoisted = hoist(site, listOf(site, site.node, Field.body), dropped);
		if (dropped.size === 0) return;
		dropAtEnd(
			code.indexOf("{", site.start()) + 1,
			site.end() - 1,
			hoisted,
			dropped
		);
	};

	/**
	 * A `switch` drops what its cases declare once it ends.
	 * @param {JavascriptPath} site path at a `switch`
	 */
	const dropSwitch = (site) => {
		const dropped = droppedBy([`switch@${site.start()}`]);
		if (dropped.size === 0) return;
		/** @type {Map<number, number>} */
		const caseOf = new Map();
		for (const switchCase of listOf(site, site.node, Field.cases)) {
			for (const statement of listOf(site, switchCase, Field.consequent)) {
				caseOf.set(site.start(statement), switchCase);
			}
		}
		const hoisted = hoist(
			site,
			listOf(site, site.node, Field.cases).flatMap((switchCase) =>
				listOf(site, switchCase, Field.consequent)
			),
			dropped,
			caseOf
		);
		if (dropped.size === 0) return;
		const outer = labeled(site);
		dropAtEnd(site.start(outer), site.end(outer), hoisted, dropped, [
			"{",
			" }"
		]);
	};

	/**
	 * `for (let i = 0; …; i++)` drops `i` once the loop ends. Each pass copies
	 * `i` into the next, but only a closure could tell, and none captures it.
	 * @param {JavascriptPath} site path at a `for` loop
	 */
	const dropForHead = (site) => {
		const names = drops.get(`for@${site.start()}`);
		if (names === undefined) return;
		const init = child(site, site.node, Field.init);
		if (init === 0 || site.type(init) !== NodeType.VariableDeclaration) return;
		const kind = /** @type {string} */ (site.textOf(Part.kind, init));
		const declared = declaredNames(site, init);
		if (
			kind === "var" ||
			kind.endsWith("using") ||
			declared.some((name) => !names.has(name))
		) {
			return;
		}
		const start = site.start(init);
		insertions.push(
			{ depth: Infinity, open: true, position: start, text: "/*" },
			{
				depth: Infinity,
				open: true,
				position: start + kind.length,
				text: "*/("
			},
			{ depth: -Infinity, open: false, position: site.end(init), text: ")" }
		);
		undeclared.add(start);
		const outer = labeled(site);
		dropAtEnd(
			site.start(outer),
			site.end(outer),
			declared,
			new Map(
				declared.map((name) => [name, /** @type {Drop} */ (names.get(name))])
			),
			["{", " }"]
		);
	};

	/**
	 * `for (const x of xs)` drops `x` at the end of each pass.
	 * @param {JavascriptPath} site path at a `for…of` or `for…in` loop
	 */
	const dropLoopHead = (site) => {
		const names = drops.get(`for@${site.start()}`);
		if (names === undefined) return;
		const left = child(site, site.node, Field.left);
		if (site.type(left) !== NodeType.VariableDeclaration) return;
		const kind = /** @type {string} */ (site.textOf(Part.kind, left));
		const declared = declaredNames(site, left);
		if (
			kind === "var" ||
			kind.endsWith("using") ||
			declared.some((name) => !names.has(name))
		) {
			return;
		}
		if (kind === "const") {
			const start = site.start(left);
			undeclared.add(start);
			insertions.push(
				{ depth: Infinity, open: true, position: start, text: "/*" },
				{
					depth: Infinity,
					open: true,
					position: start + kind.length,
					text: "*/let"
				}
			);
		}
		const body = child(site, site.node, Field.body);
		dropAtEnd(
			site.start(body),
			site.end(body),
			[],
			new Map(
				declared.map((name) => [name, /** @type {Drop} */ (names.get(name))])
			),
			["{", " }"]
		);
	};

	/**
	 * A `switch` over a union of string literals its JSDoc declares, with no
	 * `default`, is Rust's `match`: a member it misses is E0004.
	 * @param {JavascriptPath} site path at a `switch`
	 */
	const checkExhaustive = (site) => {
		if (!facts.switches.includes(site.start())) return;
		const discriminant = child(site, site.node, Field.discriminant);
		const type = declaredTypeOf.get(site.start(discriminant));
		if (type === undefined) return;
		const members = types.literalUnion(type, filename);
		if (members === null) return;
		const handled = new Set(
			listOf(site, site.node, Field.cases).map((switchCase) =>
				site.value(child(site, switchCase, Field.test))
			)
		);
		const missing = members.filter((member) => !handled.has(member));
		if (missing.length === 0) return;
		const location = locationOf(site);
		definitions.add("defineNonExhaustive", {
			column: location.column + 1,
			declared: type,
			file,
			line: location.line,
			missing,
			name: site.name(discriminant)
		});
	};

	/**
	 * `x += 1` or `x++` reads `x` first: a `let x;` still unassigned is E0381
	 * there, and holds `undefined` for the write, as it does in JavaScript.
	 * @param {JavascriptPath} site path at the assignment or update
	 * @param {number} target what it writes
	 */
	const readBeforeWrite = (site, target) => {
		if (site.type(target) !== NodeType.Identifier) return;
		const start = site.start(target);
		const id = unassigned.writes.get(start);
		if (id === undefined || !facts.compoundWrites.has(start)) return;
		const name = site.name(target);
		surround(
			site,
			site.node,
			`(${name} = ${RUNTIME_GLOBAL}.assigned(${name}, ${id}), `,
			")"
		);
	};

	/**
	 * A reference that may run before its declaration: a read checks the
	 * binding, and a write checks it before the assignment it sits in.
	 * @param {JavascriptPath} site path at the identifier
	 * @param {string} name its binding
	 */
	const checkInitialized = (site, name) => {
		if (!facts.writes.has(site.start())) {
			surround(
				site,
				site.node,
				`(${RUNTIME_GLOBAL}.initialized(`,
				`, ${JSON.stringify(name)}))`
			);
			return;
		}
		const check = `${RUNTIME_GLOBAL}.initialized(${name}, ${JSON.stringify(name)})`;
		for (let level = 0; ; level++) {
			const ancestor = site.ancestor(level);
			if (!ancestor) return;
			const type = site.type(ancestor);
			if (
				type === NodeType.AssignmentExpression ||
				type === NodeType.UpdateExpression
			) {
				surround(site, ancestor, `(${check}, `, ")");
				return;
			}
		}
	};

	/**
	 * A closure cast `Move<F>`, `() => x`, takes `x` when it is made, as Rust's `move ||`:
	 * reading `x` afterwards is a use after move, unless it holds a `Copy` value.
	 * @param {JavascriptPath} site path at a function expression
	 */
	const moveCaptures = (site) => {
		if (!facts.moveClosures.has(site.start())) return;
		const parts = [];
		for (const variable of closureCaptures.get(site.start()) || []) {
			const id = moves.declared.get(variable.identifiers[0].start);
			if (id === undefined) continue;
			parts.push(
				`${RUNTIME_GLOBAL}.moveOut(${variable.name}, ${id}, "a move closure")`
			);
		}
		if (parts.length === 0) return;
		surround(site, site.node, `(${parts.join(", ")}, `, ")");
	};

	let tryCount = 0;
	/**
	 * A call that throws never lets go of its arguments, so a `catch` does, back
	 * to where its `try` began. A generator may resume under other calls.
	 * @param {JavascriptPath} site path at a `try`
	 */
	const forgetThrown = (site) => {
		const handler = child(site, site.node, Field.handler);
		if (handler === 0) return;
		for (let level = 0; ; level++) {
			const ancestor = site.ancestor(level);
			if (!ancestor) break;
			if (!FUNCTION_TYPES.has(TYPE_NAMES[site.type(ancestor)])) continue;
			if (site.flag(Flag.generator, ancestor)) return;
			break;
		}
		const start = `${RUNTIME_GLOBAL}Try${tryCount++}`;
		surround(
			site,
			site.node,
			`{ const ${start} = ${RUNTIME_GLOBAL}.mark(); `,
			" }"
		);
		insertions.push({
			depth,
			open: true,
			position: site.start(child(site, handler, Field.body)) + 1,
			text: ` ${RUNTIME_GLOBAL}.caught(${start});`
		});
	};

	/** @type {VisitorMap} */
	const visitors = {
		[NodeType.TryStatement]: forgetThrown,
		[NodeType.BlockStatement]: dropBlock,
		[NodeType.StaticBlock]: dropStaticBlock,
		[NodeType.ForStatement]: dropForHead,
		[NodeType.ForInStatement]: dropLoopHead,
		[NodeType.Literal]: (site) => {
			const value = site.value();
			if (typeof value === "string") definitions.add("literal", value);
			const raw = site.textOf(Part.raw);
			if (raw !== null && raw.startsWith("/")) record(site);
		},
		[NodeType.FunctionExpression]: (site) => {
			if (!isMethodBody(site)) {
				record(site);
				moveCaptures(site);
			}
			lendParameters(site, depth);
		},
		[NodeType.ArrowFunctionExpression]: (site) => {
			record(site);
			moveCaptures(site);
			lendParameters(site, depth);
		},
		[NodeType.FunctionDeclaration]: (site) => {
			lendParameters(site, ++depth);
		},
		[NodeType.ThisExpression]: (site) => {
			for (const borrow of borrows.conflicts.get(site.start()) || []) {
				checkBorrowed(site, borrow);
			}
		},
		[NodeType.ReturnStatement]: (site) => {
			const value = child(site, site.node, Field.argument);
			if (value === 0) return;
			for (let level = 0; ; level++) {
				const ancestor = site.ancestor(level);
				if (!ancestor) return;
				const type = site.type(ancestor);
				if (
					type !== NodeType.FunctionDeclaration &&
					type !== NodeType.FunctionExpression &&
					type !== NodeType.ArrowFunctionExpression
				) {
					continue;
				}
				const hook = returnHook(site, site.start(ancestor), value);
				if (hook !== null) surround(site, value, hook.open, hook.close);
				return;
			}
		},
		[NodeType.MemberExpression]: (site) => {
			const member = site.node;
			const move = moves.fieldMoves.get(memberKey(site, member));
			if (move === undefined || cutsChain(site, member, site.parent)) return;
			if (move.base === null) {
				surround(
					site,
					member,
					`(${RUNTIME_GLOBAL}.moveFromThis(`,
					`, ${move.site}))`
				);
				return;
			}
			const chain = /** @type {{ base: number, path: string }} */ (
				memberPath(site, member)
			);
			surround(
				site,
				member,
				`(${RUNTIME_GLOBAL}.moveField(${site.name(chain.base)}, ${move.base}, ${
					move.site
				}, ${JSON.stringify(move.path)}, `,
				"))"
			);
		},
		[NodeType.VariableDeclarator]: (site) => {
			const id = child(site, site.node, Field.id);
			const init = child(site, site.node, Field.init);
			if (unassigned.declared.has(site.start(id))) {
				// Innermost, so it lands in front of a `)` that `undeclare` closes there.
				insertions.push({
					depth: Infinity,
					open: false,
					position: site.end(id),
					text: ` = ${RUNTIME_GLOBAL}.unassigned`
				});
			}
			if (site.type(id) !== NodeType.Identifier || init === 0) return;
			const movable = moves.declared.get(site.start(id));
			if (movable !== undefined) {
				surround(site, init, `${RUNTIME_GLOBAL}.claim(`, `, ${movable})`);
			}
		},
		[NodeType.Identifier]: (site) => {
			const identifier = site.node;
			const start = site.start();
			const conflicts = borrows.conflicts.get(start);
			const outlived = borrows.outlived.get(start);
			const move = moves.moves.get(start);
			const passes = moves.passes.get(start);
			const use = moves.uses.get(start);
			const lastUseOf = borrows.lastUses.get(start);
			const uninitialized = deadZone.get(start);
			if (
				conflicts === undefined &&
				outlived === undefined &&
				move === undefined &&
				use === undefined &&
				passes === undefined &&
				lastUseOf === undefined &&
				uninitialized === undefined
			) {
				return;
			}
			const parent = site.parent;
			const inProperty =
				parent !== null && site.type(parent) === NodeType.Property;
			// A shorthand property's key sits where its value does, but is no read.
			if (inProperty && isIn(site, parent, Field.key, identifier)) return;
			// `{ a }` only reads `a` as its value, which has to be spelled out to wrap it.
			const shorthand = inProperty && site.flag(Flag.shorthand, parent);
			if (shorthand) {
				surround(site, identifier, `${site.name()}: `, "");
				expandedShorthands.add(site.start());
			}
			if (uninitialized !== undefined) checkInitialized(site, uninitialized);
			if (lastUseOf !== undefined && !shorthand) {
				// A `const` or `using` still declared as one cannot be dropped.
				const declared = facts.declared.get(lastUseOf);
				if (
					declared === undefined ||
					declared.kind === "parameter" ||
					(declared.declarationKind !== "const" &&
						!declared.declarationKind.endsWith("using")) ||
					undeclared.has(declared.declaration)
				) {
					surround(
						site,
						identifier,
						`(${RUNTIME_GLOBAL}.dropped(`,
						`, ${site.name()} = void 0))`
					);
				}
			}
			for (const borrow of conflicts || []) checkBorrowed(site, borrow);
			if (outlived !== undefined) {
				surround(
					site,
					identifier,
					`(${RUNTIME_GLOBAL}.outlived(`,
					`, [${outlived.join(", ")}]))`
				);
			}
			if (move === undefined && use === undefined && passes === undefined) {
				return;
			}
			let after = `, ${use}))`;
			let open = "usePath";
			if (move !== undefined) {
				open = "moveOut";
				after = `, ${move.id}, ${JSON.stringify(move.destination)}))`;
			} else if (passes !== undefined) {
				open = "pass";
				after = `, ${passes}))`;
				const method = storingMethod(site, identifier);
				if (method !== undefined) {
					open = `into(${RUNTIME_GLOBAL}.pass`;
					after = `, ${passes}), ${passes}, ${JSON.stringify(method)}))`;
				}
			} else {
				const { segments, write } = memberUse(site);
				after = `, ${use}, ${JSON.stringify(segments.join("."))}, ${write}))`;
			}
			surround(site, identifier, `(${RUNTIME_GLOBAL}.${open}(`, after);
		},
		[NodeType.AssignmentExpression]: (site) => {
			const left = child(site, site.node, Field.left);
			// Stored into a `'static` object, the value becomes `'static`.
			if (
				site.textOf(Part.operator) === "=" &&
				site.type(left) === NodeType.MemberExpression
			) {
				const container = child(site, left, Field.object);
				const type = site.type(container);
				if (type === NodeType.Identifier || type === NodeType.ThisExpression) {
					surround(
						site,
						child(site, site.node, Field.right),
						`${RUNTIME_GLOBAL}.storedIn(${
							type === NodeType.ThisExpression ? "this" : site.name(container)
						}, `,
						")"
					);
				}
			}
			// Reassigning a moved binding gives it a value of its own again.
			if (site.type(left) === NodeType.Identifier) {
				const movable = moves.assigned.get(site.start(left));
				if (movable !== undefined) {
					surround(
						site,
						site.node,
						`${RUNTIME_GLOBAL}.claim(`,
						`, ${movable})`
					);
				}
			}
			checkWrite(site, left);
			readBeforeWrite(site, left);
		},
		[NodeType.UpdateExpression]: (site) => {
			const argument = child(site, site.node, Field.argument);
			checkWrite(site, argument);
			readBeforeWrite(site, argument);
		},
		// Identity sees through a borrow: `a === b`, `switch`, `Object.is` and lookups.
		[NodeType.BinaryExpression]: (site) => {
			// `#x in other` brand-checks the real object too.
			if (
				site.textOf(Part.operator) === "in" &&
				site.type(child(site, site.node, Field.left)) ===
					NodeType.PrivateIdentifier
			) {
				surround(
					site,
					child(site, site.node, Field.right),
					`${RUNTIME_GLOBAL}.unwrap(`,
					")"
				);
				return;
			}
			if (
				!IDENTITY_OPERATORS.has(
					/** @type {string} */ (site.textOf(Part.operator))
				)
			) {
				return;
			}
			unwrapOperand(site, child(site, site.node, Field.left));
			unwrapOperand(site, child(site, site.node, Field.right));
		},
		[NodeType.SwitchStatement]: (site) => {
			checkExhaustive(site);
			dropSwitch(site);
			unwrapOperand(site, child(site, site.node, Field.discriminant));
		},
		[NodeType.SwitchCase]: (site) => {
			const test = child(site, site.node, Field.test);
			if (test !== 0) unwrapOperand(site, test);
		},
		[NodeType.UnaryExpression]: (site) => {
			if (site.textOf(Part.operator) !== "delete") return;
			checkWrite(site, child(site, site.node, Field.argument));
		},
		// `for (x of v)` borrows `v` until the loop ends, as Rust's `for x in &v`.
		[NodeType.ForOfStatement]: (site) => {
			dropLoopHead(site);
			if (site.flag(Flag.await)) return;
			const right = child(site, site.node, Field.right);
			const location = locationOf(site, right);
			const id = definitions.add("defineIteration", {
				column: location.column + 1,
				file,
				line: location.line,
				text: site.source(right)
			});
			surround(site, right, `${RUNTIME_GLOBAL}.iterate(`, `, ${id})`);
		},
		[NodeType.NewExpression]: (site) => {
			const result = borrows.results.get(memberKey(site, site.node));
			if (result !== undefined) {
				surround(
					site,
					site.node,
					`${RUNTIME_GLOBAL}.bindResult(`,
					`, [${result.ids.join(", ")}], [${result.owners.join(", ")}])`
				);
			}
			const passes = listOf(site, site.node, Field.arguments).some((argument) =>
				moves.passes.has(site.start(argument))
			);
			if (passes) {
				surround(
					site,
					site.node,
					`${RUNTIME_GLOBAL}.called(${RUNTIME_GLOBAL}.mark(), `,
					")"
				);
			}
		},
		[NodeType.CallExpression]: (site) => {
			const call = site.node;
			// What wraps the call: inside `a?.b()`, the whole chain, or its short circuit breaks.
			const whole = chainOf(site);
			/** @type {[number, number][]} */
			const tagged = [];
			for (const argument of listOf(site, call, Field.arguments)) {
				if (site.type(argument) !== NodeType.Identifier) continue;
				const id = bindingOf.get(site.start(argument));
				if (id !== undefined) tagged.push([argument, id]);
			}
			const callee = child(site, call, Field.callee);
			const lookup = identityArguments(site, callee);
			const callArguments = listOf(site, call, Field.arguments);
			for (
				let index = 0;
				index < Math.min(lookup, callArguments.length);
				index++
			) {
				unwrapOperand(site, callArguments[index]);
			}
			const property =
				site.type(callee) === NodeType.MemberExpression &&
				!site.flag(Flag.computed, callee)
					? child(site, callee, Field.property)
					: 0;
			const method =
				property !== 0 && site.type(property) === NodeType.Identifier
					? site.name(property)
					: null;
			const receiver =
				method === null ? null : child(site, callee, Field.object);
			const receiverId =
				receiver === null ? undefined : immutableBase(site, receiver);
			const passes = listOf(site, call, Field.arguments).some((argument) =>
				moves.passes.has(site.start(argument))
			);
			const base = baseOf(site, callee);
			// A `Mutable<T>` binding a method is called through: the run tells if it writes.
			const mutableId =
				receiver === null || site.type(base) !== NodeType.Identifier
					? undefined
					: mutableOf.get(site.start(base));
			const throughBorrowed =
				((site.type(base) === NodeType.Identifier ||
					site.type(base) === NodeType.ThisExpression) &&
					borrows.conflicts.has(site.start(base))) ||
				listOf(site, call, Field.arguments).some((argument) =>
					borrows.conflicts.has(site.start(argument))
				);
			const result = borrows.results.get(memberKey(site, call));
			if (result !== undefined) {
				surround(
					site,
					whole,
					`${RUNTIME_GLOBAL}.bindResult(`,
					`, [${result.ids.join(", ")}], [${result.owners.join(", ")}])`
				);
			}
			// The tags on arguments, receiver and borrowed owner, and moves no callee took, last until the call returns.
			if (
				tagged.length > 0 ||
				receiverId !== undefined ||
				mutableId !== undefined ||
				passes ||
				throughBorrowed
			) {
				surround(
					site,
					whole,
					`${RUNTIME_GLOBAL}.called(${RUNTIME_GLOBAL}.mark(), `,
					")"
				);
			}
			if (
				receiver !== null &&
				mutableId !== undefined &&
				!cutsChain(site, receiver, callee)
			) {
				surround(
					site,
					receiver,
					`${RUNTIME_GLOBAL}.mutableVia(`,
					`, ${mutableId}, ${JSON.stringify(method)})`
				);
			}
			for (const [argument, id] of tagged) {
				surround(site, argument, `${RUNTIME_GLOBAL}.lent(`, `, ${id})`);
			}
			if (
				receiver !== null &&
				receiverId !== undefined &&
				!cutsChain(site, receiver, callee)
			) {
				const field = firstField(site, receiver);
				surround(
					site,
					receiver,
					`${RUNTIME_GLOBAL}.via(`,
					`, ${receiverId}, ${JSON.stringify(method)}${cellArguments(
						field,
						baseText(site, receiver)
					)})`
				);
			}
		}
	};
	/**
	 * Each instance method's signature as its JSDoc writes it, Rust's `fn`
	 * in an `impl`: `&self` or `&mut self`, then how each parameter is taken.
	 * @param {JavascriptPath} site path at a class
	 * @returns {import("./runtime").MethodSignature[]} its methods
	 */
	const methodSignatures = (site) => {
		/** @type {import("./runtime").MethodSignature[]} */
		const methods = [];
		const body = child(site, site.node, Field.body);
		for (const member of listOf(site, body, Field.body)) {
			if (
				site.type(member) !== NodeType.MethodDefinition ||
				site.textOf(Part.kind, member) !== "method" ||
				site.flag(Flag.static, member) ||
				site.flag(Flag.computed, member)
			) {
				continue;
			}
			const key = child(site, member, Field.key);
			const value = child(site, member, Field.value);
			const contract = contracts.get(site.start(value));
			if (site.type(key) !== NodeType.Identifier || contract === undefined) {
				continue;
			}
			const location = locationOf(site, key);
			methods.push({
				column: location.column + 1,
				line: location.line,
				name: site.name(key),
				parameters: listOf(site, value, Field.params).map((parameter) => {
					const names = patternNames(site, parameter);
					const name = names.length === 1 ? site.name(names[0]) : "";
					return contract.borrowed.has(name)
						? "&T"
						: contract.borrowedMut.has(name)
							? "&mut T"
							: "T";
				}),
				self: contract.mutableSelf ? "&mut self" : "&self"
			});
		}
		return methods;
	};
	const described = definitions;
	// A class with methods, `_` members or `RefCell<T>` fields, registered once it exists.
	for (const nodeType of [
		NodeType.ClassDeclaration,
		NodeType.ClassExpression
	]) {
		const own = visitors[nodeType];
		/**
		 * @param {JavascriptPath} site path at a class
		 */
		const registerPrivate = (site) => {
			const members = facts.classMembers.get(site.start());
			const methods = methodSignatures(site);
			if (members === undefined && methods.length === 0) return;
			const classId = child(site, site.node, Field.id);
			const name = classId === 0 ? null : site.name(classId);
			const location = locationOf(site);
			const id = described.add("defineClass", {
				column: location.column + 1,
				file,
				cells: members ? [...members.cells] : [],
				instance: members ? [...members.instance] : [],
				line: location.line,
				methods,
				name: name || "<anonymous>",
				statics: members ? [...members.statics] : []
			});
			if (site.type() === NodeType.ClassDeclaration) {
				if (name === null) return;
				insertions.push({
					depth: -Infinity,
					open: false,
					position: site.end(),
					text: `\n${RUNTIME_GLOBAL}.registerClass(${name}, ${id});`
				});
				return;
			}
			surround(site, site.node, `${RUNTIME_GLOBAL}.registerClass(`, `, ${id})`);
		};
		visitors[nodeType] =
			typeof own === "function"
				? (site) => {
						own(site);
						registerPrivate(site);
					}
				: registerPrivate;
	}
	// `x._y` from outside `this`: Rust's private field or method, reachable only
	// from the module, the file, its class is declared in.
	const ownMember = visitors[NodeType.MemberExpression];
	visitors[NodeType.MemberExpression] = (site) => {
		ownMember(site);
		const property = child(site, site.node, Field.property);
		// `other.#x` brand-checks the real object, which a borrow's proxy is not.
		if (site.type(property) === NodeType.PrivateIdentifier) {
			const object = child(site, site.node, Field.object);
			if (
				site.type(object) === NodeType.ThisExpression ||
				cutsChain(site, object, site.node)
			) {
				return;
			}
			const parent = site.parent;
			const written =
				parent !== null &&
				((site.type(parent) === NodeType.AssignmentExpression &&
					isIn(site, parent, Field.left, site.node)) ||
					site.type(parent) === NodeType.UpdateExpression);
			surround(
				site,
				object,
				`${RUNTIME_GLOBAL}.privateField(`,
				`, ${written})`
			);
			return;
		}
		if (
			site.flag(Flag.computed) ||
			site.type(property) !== NodeType.Identifier
		) {
			return;
		}
		const name = site.name(property);
		if (name.length < 2 || name[0] !== "_") return;
		const object = child(site, site.node, Field.object);
		const objectType = site.type(object);
		if (
			objectType === NodeType.ThisExpression ||
			objectType === NodeType.Super ||
			cutsChain(site, object, site.node)
		) {
			return;
		}
		const location = locationOf(site, property);
		const id = definitions.add("definePrivateAccess", {
			column: location.column + 1,
			file,
			line: location.line,
			name
		});
		surround(site, object, `${RUNTIME_GLOBAL}.reach(`, `, ${id})`);
	};
	// A read of a `let x;`: innermost, so every other wrapper sees its value.
	const ownIdentifier = visitors[NodeType.Identifier];
	visitors[NodeType.Identifier] = (site) => {
		ownIdentifier(site);
		const id = unassigned.reads.get(site.start());
		if (id === undefined) return;
		const parent = site.parent;
		if (parent !== null && site.type(parent) === NodeType.Property) {
			if (isIn(site, parent, Field.key, site.node)) return;
			if (
				site.flag(Flag.shorthand, parent) &&
				!expandedShorthands.has(site.start())
			) {
				surround(site, site.node, `${site.name()}: `, "");
			}
		}
		surround(site, site.node, `${RUNTIME_GLOBAL}.assigned(`, `, ${id})`);
	};
	// `list.map(() => …)` with a capture to drop: was `map` the built-in? Inside
	// the wrappers the call put around its receiver, outside its receiver's own.
	const ownCall = visitors[NodeType.CallExpression];
	visitors[NodeType.CallExpression] = (site) => {
		ownCall(site);
		const frames = guardFrames.get(memberKey(site, site.node));
		if (frames === undefined) return;
		plan.callbacks.push(site.start());
		const member = child(site, site.node, Field.callee);
		const method = site.name(child(site, member, Field.property));
		for (const frame of frames) {
			surround(
				site,
				child(site, member, Field.object),
				`${RUNTIME_GLOBAL}.receiver(`,
				`, ${JSON.stringify(method)}, ${frame})`
			);
		}
	};
	for (const type of OBJECT_SITE_TYPES) {
		if (type === "FunctionExpression" || type === "ArrowFunctionExpression") {
			continue;
		}
		const nodeType = NodeType[/** @type {keyof typeof NodeType} */ (type)];
		const own = visitors[nodeType];
		visitors[nodeType] =
			typeof own === "function"
				? (site) => {
						record(site);
						own(site);
					}
				: record;
	}

	for (const type of COVERED_TYPES) {
		const nodeType = NodeType[/** @type {keyof typeof NodeType} */ (type)];
		const list = FUNCTION_TYPES.has(type) ? plan.functions : plan.statements;
		const own = visitors[nodeType];
		/**
		 * @param {JavascriptPath} site the path
		 */
		const cover = (site) => {
			// A `for` head's declaration runs with its loop, not as a statement.
			if (
				type !== "VariableDeclaration" ||
				!FOR_TYPES.has(
					TYPE_NAMES[site.type(/** @type {number} */ (site.parent))]
				)
			) {
				list.push(site.start());
			}
		};
		visitors[nodeType] =
			typeof own === "function"
				? (site) => {
						cover(site);
						own(site);
					}
				: cover;
	}

	try {
		new JavascriptSourceProcessor().use(visitors).process(code, { sourceType });
	} catch (err) {
		throw instrumentationError(file, err);
	}
	if (sourceType === "module" && insertions.length > 0) {
		// Nothing calls an ES module, so it says itself when its own code runs.
		const hashbang = /^#![^\n]*\n?/.exec(code);
		insertions.push(
			{
				depth: -1,
				open: true,
				position: hashbang === null ? 0 : hashbang[0].length,
				text: `${RUNTIME_GLOBAL}.startModule(); `
			},
			{
				depth: Infinity,
				open: false,
				position: code.length,
				text: `\n;${RUNTIME_GLOBAL}.endModule();`
			}
		);
	}

	const placed = placedOf(insertions);
	// What the source parsed as must still parse once instrumented.
	try {
		parseProgram(withTexts(code, placed), 0, { sourceType });
	} catch (err) {
		throw instrumentationError(file, err);
	}
	return {
		code,
		...placed,
		isModule: sourceType === "module",
		plan,
		definitions: definitions.list
	};
};

/**
 * @param {string} source source to instrument
 * @param {string} file name to report sites under
 * @param {string=} filename its absolute path, which the JSDoc types it imports resolve from
 * @returns {{ code: string, plan: CoveragePlan | null }} the same program, with each allocation registered, and what was instrumented in it, `null` when it was left as written
 */
const instrument = (source, file, filename = path.resolve(file)) =>
	linked(readFile(source, file, filename), file);

/**
 * @param {string} code source to instrument
 * @param {string} file name to report sites under
 * @returns {string} the same program, with each allocation registered
 */
const transform = (code, file) => instrument(code, file).code;

/** @typedef {{ format?: string | null, source?: string | NodeJS.ArrayBufferView | ArrayBuffer }} LoadedModule */
/** @typedef {{ load: (url: string, context: { format?: string | null }, nextLoad: (url: string, context: { format?: string | null }) => LoadedModule) => LoadedModule }} LoadHooks */
/** @typedef {{ registerHooks?: (hooks: LoadHooks) => void }} ModuleHooks */

/**
 * @typedef {object} ModuleLoader
 * @property {Record<string, NodeModule | undefined>} _cache
 * @property {NodeJS.RequireExtensions} _extensions
 * @property {(request: string, parent: NodeModule) => string} _resolveFilename
 */

/**
 * Keeps the source files this tool itself loaded to it: the program gets copies
 * of its own, which are checked and whose state no instrumenting touches.
 * @param {ModuleLoader} loader Node.js's module loader
 * @returns {(filename: string) => boolean} whether a file is being loaded for this tool
 */
const keepOwnModules = (loader) => {
	const tool = path.join(__dirname, path.sep);
	/**
	 * @param {string} filename a resolved request
	 * @returns {boolean} whether the tool and the program each have a copy
	 */
	const copied = (filename) =>
		path.isAbsolute(filename) &&
		!filename.includes(`${path.sep}node_modules${path.sep}`) &&
		!filename.startsWith(tool);
	/** @type {Map<string, NodeModule>} */
	const own = new Map();
	for (const [filename, loaded] of Object.entries(loader._cache)) {
		if (loaded === undefined || !copied(filename)) continue;
		own.set(filename, loaded);
		delete loader._cache[filename];
	}
	const callers = new Set(own.values());
	/** @type {string | null} */
	let loadingOwn = null;
	const { require: original } = Module.prototype;
	/**
	 * @this {NodeModule} the module requiring
	 * @param {string} request what it requires
	 * @returns {ReturnType<NodeJS.Require>} its exports
	 */
	Module.prototype.require = function require(request) {
		if (
			!callers.has(this) &&
			!(this.filename && this.filename.startsWith(tool))
		) {
			return original.call(this, request);
		}
		const filename = loader._resolveFilename(request, this);
		const kept = own.get(filename);
		if (kept !== undefined) return kept.exports;
		if (!copied(filename)) return original.call(this, request);
		const programs = loader._cache[filename];
		const outer = loadingOwn;
		delete loader._cache[filename];
		loadingOwn = filename;
		try {
			return original.call(this, request);
		} finally {
			loadingOwn = outer;
			if (programs === undefined) delete loader._cache[filename];
			else loader._cache[filename] = programs;
		}
	};
	return (filename) => {
		if (loadingOwn !== filename) return false;
		const loaded = /** @type {NodeModule} */ (loader._cache[filename]);
		own.set(filename, loaded);
		callers.add(loaded);
		return true;
	};
};

/**
 * Instruments each ES module as Node.js loads it, where Node.js lets it.
 * @param {string} root the directory names are reported from
 * @param {(filename: string) => boolean} inScope whether a file gets instrumented
 * @param {boolean} allocationsOnly whether to count allocations and check nothing else
 * @param {FileCache<Instrumented> | null} cache the files instrumented before, if they are kept
 * @returns {void}
 */
const installModules = (root, inScope, allocationsOnly, cache) => {
	const { registerHooks } = /** @type {ModuleHooks} */ (
		/** @type {unknown} */ (Module)
	);
	if (registerHooks === undefined) return;
	registerHooks({
		load: (url, context, nextLoad) => {
			const loaded = nextLoad(url, context);
			if (loaded.format !== "module" || !url.startsWith("file:")) return loaded;
			const filename = fileURLToPath(url);
			if (!inScope(filename)) return loaded;
			const file = path.relative(root, filename);
			const instrumented = instrumentedOf(
				filename,
				file,
				allocationsOnly,
				cache
			);
			const { code: source, plan } = linked(instrumented, file);
			if (plan !== null) {
				coverage.defineScript(file, filename, instrumented.code, plan);
				// A stack names an ES module by its address.
				runtime.defineSource(url, file, instrumented.code, source, plan);
			}
			return { ...loaded, source };
		}
	});
};

/**
 * @param {string} directory root whose files get instrumented
 * @param {{ allocationsOnly?: boolean, isCached?: boolean }=} options whether to count allocations and check nothing else, and whether instrumented files are kept on disk, as by default
 * @returns {void}
 */
const install = (
	directory,
	{ allocationsOnly = false, isCached = true } = {}
) => {
	const root = path.resolve(directory);
	const cache = isCached
		? new FileCache(root, allocationsOnly ? "leaks" : "run")
		: null;
	const self = path.join(__dirname, path.sep);
	// WHY: a CommonJS `require` hook, the only way to rewrite a module's source
	// synchronously before Node compiles it on every supported Node version.
	const loader = /** @type {ModuleLoader} */ (/** @type {unknown} */ (Module));
	const extensions = loader._extensions;
	const original = extensions[".js"];
	/**
	 * @param {string} filename a file's absolute path
	 * @returns {boolean} whether it gets instrumented
	 */
	const inScope = (filename) =>
		filename.startsWith(root + path.sep) &&
		!filename.includes(`${path.sep}node_modules${path.sep}`) &&
		!filename.startsWith(self);
	const isOwn = keepOwnModules(loader);
	keepFiles();
	extensions[".js"] = (loaded, filename) => {
		if (isOwn(filename) || !inScope(filename)) {
			original(loaded, filename);
			return;
		}
		const file = path.relative(root, filename);
		const instrumented = instrumentedOf(filename, file, allocationsOnly, cache);
		if (instrumented.isModule) {
			// Node.js loads it as it does one that is imported: the hook below sees it.
			original(loaded, filename);
			return;
		}
		const { code, plan } = linked(instrumented, file);
		if (allocationsOnly) {
			/** @type {Compilable} */ (/** @type {unknown} */ (loaded))._compile(
				code,
				filename
			);
			return;
		}
		if (plan !== null) {
			coverage.defineScript(file, filename, instrumented.code, plan);
			runtime.defineSource(filename, file, instrumented.code, code, plan);
		}
		runtime.evaluate(() =>
			/** @type {Compilable} */ (/** @type {unknown} */ (loaded))._compile(
				code,
				filename
			)
		);
	};
	installModules(root, inScope, allocationsOnly, cache);
};

// How many runs after the first `--leaks` compares: noise does not grow in each.
const LEAK_ROUNDS = 3;

/**
 * @returns {Promise<void>} resolves once the report is printed
 */
const main = async () => {
	const args = process.argv.slice(2);
	/**
	 * @param {string} name flag to read
	 * @returns {string | null} its value
	 */
	const valueOf = (name) => {
		const index = args.indexOf(name);
		return index === -1 ? null : args[index + 1];
	};
	const emit = valueOf("--emit");
	if (emit) {
		const code = fs.readFileSync(emit, "utf8");
		process.stdout.write(transform(code, path.basename(emit)));
		return;
	}
	const entry = valueOf("--run");
	if (!entry) {
		process.stdout.write(
			"usage: instrument.js --run <entry> [--include <dir>] [--details] [--coverage] [--leaks] [--no-cache] | --emit <file>\n"
		);
		process.exitCode = 1;
		return;
	}
	const resolved = path.resolve(entry);
	if (args.includes("--coverage")) coverage.start();
	install(valueOf("--include") || path.dirname(resolved), {
		allocationsOnly: args.includes("--leaks"),
		isCached: !args.includes("--no-cache")
	});
	/** @type {Record<string, unknown>} */ (/** @type {unknown} */ (globalThis))[
		RUNTIME_GLOBAL
	] = runtime;

	const isModule = sourceTypeOf(fs.readFileSync(resolved, "utf8")) === "module";
	if (isModule && !("registerHooks" in Module)) {
		throw new Error(
			`${resolved}: this Node.js has no \`module.registerHooks\`, which checking an ES module takes: use 22.15 or later`
		);
	}
	// Required from outside this tool, whose own files are kept apart from the program's.
	const namespace = isModule
		? await import(pathToFileURL(resolved).href)
		: Module.createRequire(resolved)(resolved);
	const exported =
		isModule && typeof namespace.default === "function"
			? namespace.default
			: namespace;

	/** @type {import("./runtime").Owner} */
	const owner =
		typeof exported === "function"
			? { run: exported }
			: {
					run: exported.run || (() => {}),
					dispose: exported.dispose
				};
	if (args.includes("--leaks")) {
		const growth = await runtime.auditGrowth(owner, LEAK_ROUNDS);
		if (growth.length > 0) {
			process.stdout.write(`${runtime.formatGrowth(growth)}\n`);
			process.exitCode = 1;
		}
		return;
	}
	const result = await runtime.audit(owner);
	const problems = runtime.formatProblems({ ...result, file: null });
	if (problems) process.stdout.write(`${problems}\n`);
	if (args.includes("--details")) {
		process.stdout.write(
			`${problems ? "\n" : ""}${runtime.formatAudit({
				...result,
				file: null
			})}\n`
		);
	}
	if (args.includes("--coverage")) {
		const tallies = await coverage.take();
		const separator = problems || args.includes("--details") ? "\n" : "";
		process.stdout.write(`${separator}${coverage.format(tallies)}\n`);
	}
	if (result.violations.some((violation) => !runtime.isWarning(violation))) {
		process.exitCode = 1;
	}
};

module.exports = { install, instrument, instrumentAllocations, transform };

if (require.main === module) {
	main().catch((err) => {
		process.stdout.write(`${err.stack}\n`);
		process.exitCode = 1;
	});
}
