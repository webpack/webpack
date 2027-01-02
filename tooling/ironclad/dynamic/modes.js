/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Chooses by its types what each part of a program is compiled as. What is
 * typed with ownership, `Borrowed<T>` or a class that is owned somewhere, is
 * freed by its owner and compiled strict; the rest is plain JavaScript, which
 * the collector frees.
 *
 * A file with both is two: the owned part keeps the file's path and its lines,
 * so that types and errors still name it, and the dynamic part takes what is
 * owned from it. They call each other as a strict and a dynamic file do.
 */

const path = require("path");
const syntax = require("../../../lib/javascript/syntax");
const LocConverter = require("../../../lib/util/LocConverter");
const { compile } = require("../compile");
const { asModule } = require("../esm");
const {
	addEdited,
	isTypeScript,
	locationsOf,
	readImportedTypes,
	readSource,
	resolvePath
} = require("../externals");
const {
	NODE_ONLY_CLASS_REGEXP,
	OWNERSHIP_WRAPPER_REGEXP,
	braceEnd
} = require("../markers");
const { asStrict, tagProblems, taggedFile, withTags } = require("../tags");
const { MODULE_EXPORT, functionType } = require("../typecheck");
const { EditedSource } = require("../typescript/edits");
const {
	CAST_REGEXP,
	readStrict,
	requestOf,
	takeDynamic,
	takenBy
} = require("./boundary");
const { parseUnit } = require("./lower");
const { fieldOf, listOf } = require("./scopes");
const { NUMBER_TYPES, requestFor } = require("./surface");

const { Field, Flag, NodeType, Part } = syntax.parser;

/** @import { SyntaxTree } from "../../../lib/javascript/syntax-core.js" */
/** @import { ModuleLinks } from "../esm.js" */
/** @import { GraphFile } from "./graph.js" */
/** @import { ParsedUnit, Unit } from "./lower.js" */
/** @import { FileTrial, TrialCalls } from "../compile.js" */

/**
 * A statement of a file's top level.
 * @typedef {object} Item
 * @property {"directive" | "function" | "class" | "variable" | "literal" | "require" | "exports" | "code" | "statement" | "loader"} kind what it is, `code` for an export of something written in place, `loader` for a function that only requires a file once
 * @property {number} node its node, a function's own one
 * @property {number} start where it starts, its JSDoc included
 * @property {number} from where its code starts
 * @property {number} to where it ends
 * @property {string[]} names what it declares
 * @property {string[]} docs the JSDoc before it and in it
 * @property {Set<string>} uses the names of the file it reads or writes
 * @property {Needs} needs what it needs itself, a class without its members
 * @property {ClassMember[]} members a class's methods and accessors
 * @property {string} base the class or function that `C.name = value` gives a property, `""` for another statement
 * @property {string} gives the name it exports a value as that only an export holds, `""` for none
 * @property {boolean} isReached whether the program may run it
 * @property {boolean} isOwned whether it is compiled strict
 * @property {boolean} isHelper whether only its caller made it so: it takes and gives numbers, strings and booleans
 * @property {boolean} isRefused whether the strict compiler does not take it, so that it stays dynamic
 * @property {string} refusal what the strict compiler said then, `""` for nothing
 * @property {boolean} isFrozen whether its data may end up anywhere, so that dynamic code has a frozen copy
 * @property {boolean} isData whether it is data of literals nothing writes to, which both parts may have
 */

/**
 * Where a name of a file comes from.
 * @typedef {object} Source
 * @property {string} file the file's path
 * @property {string} name its name there, or `MODULE_EXPORT`
 */

/**
 * What a statement, or a method of a class, needs.
 * @typedef {object} Needs
 * @property {Set<string>} uses the names of the file it uses
 * @property {[string, string | null][]} requests the files it requires, each with the one name it takes: `null` for any, `""` for none
 * @property {[number, number][]} calls where each file it requires is required
 * @property {Set<string>} mentions the names it reads of anything, as `a.name` does
 * @property {string} types the types it writes
 */

/**
 * A method or accessor of a class.
 * @typedef {Needs & { name: string, node: number, from: number, to: number, isReached: boolean }} ClassMember
 */

/**
 * A file's two parts.
 * @typedef {object} FileModes
 * @property {"strict" | "dynamic" | "mixed"} mode what it is compiled as; `mixed` is both
 * @property {string} owned the source of its strict part, `""` for none
 * @property {string} dynamic the source of its dynamic part, `""` for none
 * @property {boolean=} isRewritten whether a strict one is not as it is written
 * @property {boolean=} isModule whether the dynamic part is an ES module, as the file is
 */

// What stands for a file that only code which never runs requires: nothing declares it.
const LEFT_OUT = "owned$left";
// What the dynamic part of a file requires its owned part by.
const OWNED_REQUEST = "ironclad:owned";
// What it leaves the functions in that its owned part calls.
const LENT_REQUEST = "ironclad:lent";
const COMMENT = /\/\*\*(?:[^*]|\*(?!\/))*\*\//g;
const JSDOC_BEFORE = /\/\*\*(?:[^*]|\*(?!\/))*\*\/(?=\s*(?:\/\/[^\n]*\n\s*)*$)/;
const OVERLOADS_BEFORE =
	/(?:\/\*\*(?:[^*@]|\*(?!\/))*@overload\b(?:[^*]|\*(?!\/))*\*\/\s*)+$/;
// A tag of its own, as a description may name CSS's `@import`.
const DECLARES_TYPE =
	/(?:^\/\*\*|\n\s*\*)\s*@(?:typedef\b|callback\b|import\b[^@]*\bfrom\s*["'])/;
const TYPE_TAG =
	/@(type|param|returns?|property|prop|satisfies|extends|augments|this|typedef)\s*(?=\{)/g;
// `import("./file").Name`, or a name that no `.` is before, no `:` after and no string holds.
const TYPE_WORD =
	/import\(\s*["']([^"']+)["']\s*\)\.([\w$]+)|"[^"]*"|'[^']*'|(?<![\w$.])[A-Za-z_$][\w$]*(?![\w$]|\s*\??:)/g;
// A file required as a function first runs, which the strict compiler reads.
const LOADER_REGEXP =
	/^const [\w$]+ = (?:memoize\(\s*)?\(\) =>\s*(?:[\w$]+ \|\| \([\w$]+ = )?require\("\.{1,2}\/[^"]+"\)(?:\.[\w$]+)?\s*\)?;$/;
/** @type {Set<number>} */
const FUNCTION_TYPES = new Set([
	NodeType.ArrowFunctionExpression,
	NodeType.FunctionDeclaration,
	NodeType.FunctionExpression
]);
const PRIMITIVE_WORDS = new Set([
	...NUMBER_TYPES,
	"boolean",
	"false",
	"null",
	"number",
	"string",
	"true",
	"undefined",
	"void"
]);
// What only reads what it is called on.
const READING_METHODS = new Set([
	"at",
	"concat",
	"entries",
	"every",
	"filter",
	"find",
	"findIndex",
	"flatMap",
	"forEach",
	"get",
	"has",
	"hasOwnProperty",
	"includes",
	"indexOf",
	"join",
	"keys",
	"lastIndexOf",
	"map",
	"reduce",
	"slice",
	"some",
	"values"
]);

// Built-in classes whose constructor runs nothing of the program, given its own tables.
const IDLE_CLASSES = new Set([
	"Map",
	"Set",
	"WeakMap",
	"WeakSet",
	...["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16"].map(
		(name) => `${name}Array`
	),
	...["Int32", "Uint32", "Float32", "Float64"].map((name) => `${name}Array`)
]);
/** @type {Set<string>} */
const NO_LOCALS = new Set();
// What a type takes of another file, `import("./tree").Tree`.
const IMPORTED_TYPE = /\bimport\(\s*["']([^"']+)["']\s*\)\.([\w$]+)/g;
// What reading runs nothing of the program.
const HOST_NAMES = new Set([
	"Error",
	"Math",
	"Number",
	"TextDecoder",
	"TextEncoder",
	"performance",
	"process",
	"queueMicrotask",
	"undefined"
]);
// A built-in module loaded where the host has one.
const BUILTIN_REGEXP =
	/^getNodeBuiltin\(\s*"([\w/]+)",\s*\(\) =>\s*require\("\1"\)\s*\)$/;
// An error made with no stack trace, the limit put back.
const NO_TRACE_REGEXP =
	/^\{\s*const (\w+) = Error\.stackTraceLimit;\s*Error\.stackTraceLimit = 0;\s*try \{\s*return new Error\(\w+\);\s*\} finally \{\s*Error\.stackTraceLimit = \1;\s*\}\s*\}$/;
// What makes another text of a text, given no function.
const TEXT_METHODS = new Set([
	"replace",
	"slice",
	"toLowerCase",
	"toUpperCase",
	"trim"
]);

/**
 * @param {string} text a JSDoc comment
 * @returns {{ tag: string, type: string, rest: string }[]} each type it writes, with the text after it
 */
const typesOf = (text) =>
	Array.from(text.matchAll(TYPE_TAG), (match) => {
		const open = match.index + match[0].length;
		const end = braceEnd(text, open);
		return end === -1
			? { tag: match[1], type: "", rest: "" }
			: {
					tag: match[1],
					type: text.slice(open + 1, end - 1).replace(/\n\s*\*/g, "\n"),
					rest: text.slice(end)
				};
	});

/**
 * @param {string} doc a function's JSDoc
 * @returns {{ parameters: { name: string, type: string, isOptional: boolean }[], returns: string | null }} its types, as written
 */
const signatureOf = (doc) => {
	/** @type {{ name: string, type: string, isOptional: boolean }[]} */
	const parameters = [];
	/** @type {string | null} */
	let returns = null;
	for (const { tag, type, rest } of typesOf(doc)) {
		if (tag === "param") {
			const named = /^\s*(\[?)\s*([A-Za-z_$][\w$]*)(\.?)/.exec(rest);
			if (named === null || named[3] !== "") continue;
			const text = type.trim();
			const isOptional = text.endsWith("=");
			parameters.push({
				name: named[2],
				type: isOptional ? text.slice(0, -1) : text,
				isOptional: isOptional || named[1] !== ""
			});
		} else if (tag === "returns" || tag === "return") {
			returns = type.trim();
		}
	}
	return { parameters, returns };
};

/**
 * One file, and which part each of its statements goes to.
 */
class FileParts {
	/**
	 * @param {string} file its path
	 * @param {string} code its source, as JavaScript with JSDoc
	 */
	constructor(file, code) {
		/** @type {string} */
		this.file = file;
		/** @type {string} */
		this.code = code;
		/** @type {boolean} whether it was an ES module, whose importers see each write of what it exports */
		this.isModule = false;
		const { site, root, analysis } = parseUnit({
			code,
			file,
			goal: "commonjs",
			isConverted: true
		});
		/** @type {SyntaxTree} */
		this.site = site;
		/** @type {number} */
		this.root = root;
		/** @type {ParsedUnit["analysis"]} */
		this.analysis = analysis;
		/** @type {Item[]} */
		this.items = [];
		/** @type {Map<string, Item>} */
		this.declared = new Map();
		// The comments that only declare types, which both parts have.
		/** @type {[number, number][]} */
		this.declarations = [];
		// What each name that comes from another file is there.
		/** @type {Map<string, Source>} */
		this.imports = new Map();
		// Each `@typedef`, and whether it is made of what is owned.
		/** @type {Map<string, { text: string, isOwned: boolean }>} */
		this.typedefs = new Map();
		// The names something is done with that may keep or change what they hold.
		/** @type {Set<string>} */
		this.changed = new Set();
		// The names of what is surely changed.
		/** @type {Set<string>} */
		this.written = new Set();
		// The names dynamic code uses, of any file.
		/** @type {Set<string>} */
		this.outer = new Set();
		// The names dynamic code takes of the file, `null` for any.
		/** @type {Set<string> | null} */
		this.taken = null;
		// Whether code may name what no reference shows.
		/** @type {boolean} */
		this.isOpen = false;
		/** @type {Map<number, number>} */
		this.parents = new Map();
		// The variables that hold a whole module, of which only names are read.
		/** @type {Set<string>} */
		this.followed = new Set();
		/** @type {ProgramModes | null} the program it is a file of */
		this.program = null;
		/** @type {Set<Item>} the functions being read for what calling them does */
		this.making = new Set();
		this.readItems();
		this.readUses();
		this.readNeeds();
		this.readTypes();
	}

	/**
	 * @param {number} start where in the file
	 * @param {string} message what is wrong
	 * @returns {Error} it, with its place
	 */
	problem(start, message) {
		const { line, column } = locationsOf(this.code, this.file).get(start);
		return new Error(`${this.file}:${line}:${column + 1}: ${message}`);
	}

	/**
	 * @param {number} node an initializer
	 * @param {boolean=} isInside whether it is in an array or object, which hands out what it holds
	 * @returns {boolean} whether it is a literal, or an array, object, `Set` or `Map` of literals
	 */
	isLiteralData(node, isInside = false) {
		const { site } = this;
		if (node === 0) return false;
		switch (site.type(node)) {
			case NodeType.Literal:
				return !(site.value(node) instanceof RegExp);
			case NodeType.UnaryExpression:
				return this.isLiteralData(fieldOf(site, Field.argument, node));
			case NodeType.TemplateLiteral:
				return listOf(site, Field.expressions, node).length === 0;
			case NodeType.ArrayExpression:
				return (
					!isInside &&
					listOf(site, Field.elements, node).every((item) =>
						this.isLiteralData(item, true)
					)
				);
			case NodeType.ObjectExpression:
				return (
					!isInside &&
					listOf(site, Field.properties, node).every(
						(property) =>
							site.type(property) === NodeType.Property &&
							!site.flag(Flag.computed, property) &&
							this.isLiteralData(fieldOf(site, Field.value, property), true)
					)
				);
			case NodeType.NewExpression: {
				const callee = fieldOf(site, Field.callee, node);
				if (isInside || site.type(callee) !== NodeType.Identifier) return false;
				const isMap = site.name(callee) === "Map";
				return (
					(isMap || site.name(callee) === "Set") &&
					listOf(site, Field.arguments, node).every((given) =>
						isMap && site.type(given) === NodeType.ArrayExpression
							? listOf(site, Field.elements, given).every((entry) =>
									this.isLiteralData(entry)
								)
							: this.isLiteralData(given)
					)
				);
			}
			default:
				return false;
		}
	}

	/**
	 * @param {number} node what is exported
	 * @returns {boolean} whether it only names what the file declares
	 */
	isPlainExport(node) {
		const { site } = this;
		switch (site.type(node)) {
			case NodeType.Identifier:
			case NodeType.Literal:
				return true;
			case NodeType.ObjectExpression:
				return listOf(site, Field.properties, node).every(
					(property) =>
						site.type(property) === NodeType.Property &&
						!site.flag(Flag.computed, property) &&
						this.isPlainExport(fieldOf(site, Field.value, property))
				);
			default:
				return false;
		}
	}

	/**
	 * @param {number} statement a statement
	 * @returns {Pick<Item, "kind" | "node" | "names">} what it is
	 */
	describe(statement) {
		const { site } = this;
		switch (site.type(statement)) {
			case NodeType.FunctionDeclaration:
			case NodeType.ClassDeclaration:
				return {
					kind:
						site.type(statement) === NodeType.ClassDeclaration
							? "class"
							: "function",
					node: statement,
					names: [site.name(fieldOf(site, Field.id, statement))]
				};
			case NodeType.ExpressionStatement: {
				if (site.textOf(Part.directive, statement) !== null) {
					return { kind: "directive", node: statement, names: [] };
				}
				let target = fieldOf(site, Field.expression, statement);
				if (site.type(target) !== NodeType.AssignmentExpression) break;
				target = fieldOf(site, Field.left, target);
				while (site.type(target) === NodeType.MemberExpression) {
					target = fieldOf(site, Field.object, target);
				}
				if (
					site.type(target) === NodeType.Identifier &&
					/^(?:exports|module)$/.test(site.name(target))
				) {
					return {
						kind: this.isPlainExport(
							fieldOf(
								site,
								Field.right,
								fieldOf(site, Field.expression, statement)
							)
						)
							? "exports"
							: "code",
						node: statement,
						names: []
					};
				}
				break;
			}
			case NodeType.VariableDeclaration: {
				const items = listOf(site, Field.declarations, statement);
				/** @type {string[]} */
				const names = [];
				for (const item of items) {
					const id = fieldOf(site, Field.id, item);
					if (site.type(id) === NodeType.Identifier) {
						names.push(site.name(id));
						continue;
					}
					const taken = takenBy(site, id);
					if (taken !== null) names.push(...taken.map(([, local]) => local));
				}
				const inits = items.map((item) => fieldOf(site, Field.init, item));
				const isConst = site.textOf(Part.kind, statement) === "const";
				const [init] = inits;
				if (
					LOADER_REGEXP.test(
						this.code.slice(site.start(statement), site.end(statement))
					)
				) {
					return { kind: "loader", node: statement, names };
				}
				const type = init === 0 ? 0 : site.type(init);
				if (inits.length === 1 && requestOf(site, init) !== null) {
					return { kind: "require", node: statement, names };
				}
				if (
					inits.length === 1 &&
					(type === NodeType.ArrowFunctionExpression ||
						type === NodeType.FunctionExpression)
				) {
					return { kind: "function", node: init, names };
				}
				const isLiteral =
					isConst &&
					inits.every(
						(item) =>
							this.isLiteralData(item) &&
							site.type(item) !== NodeType.ArrayExpression &&
							site.type(item) !== NodeType.ObjectExpression &&
							site.type(item) !== NodeType.NewExpression
					);
				return {
					kind: isLiteral ? "literal" : "variable",
					node: statement,
					names
				};
			}
		}
		return { kind: "statement", node: statement, names: [] };
	}

	/**
	 * Finds the statements and the comments between them.
	 * @returns {void}
	 */
	readItems() {
		const { site, code } = this;
		let end = 0;
		const keepTypes = (/** @type {number} */ to) => {
			for (const { 0: comment, index } of code
				.slice(end, to)
				.matchAll(COMMENT)) {
				if (DECLARES_TYPE.test(comment)) {
					this.declarations.push([end + index, end + index + comment.length]);
				}
			}
		};
		for (const statement of listOf(site, Field.body, this.root)) {
			const from = site.start(statement);
			const to = site.end(statement);
			const before = JSDOC_BEFORE.exec(code.slice(end, from));
			const isOwn = before !== null && !DECLARES_TYPE.test(before[0]);
			const documented = isOwn ? end + before.index : from;
			// Each overload is written before it, and goes with it.
			const overloads = OVERLOADS_BEFORE.exec(code.slice(end, documented));
			const start =
				isOwn && overloads !== null ? end + overloads.index : documented;
			keepTypes(from);
			/** @type {Item} */
			const item = {
				...this.describe(statement),
				start,
				from,
				to,
				docs: code.slice(documented, to).match(COMMENT) || [],
				uses: new Set(),
				needs: {
					uses: new Set(),
					requests: [],
					calls: [],
					mentions: new Set(),
					types: ""
				},
				members: [],
				base: "",
				gives: "",
				isReached: false,
				isOwned: false,
				isHelper: false,
				isRefused: false,
				refusal: "",
				isFrozen: false,
				isData: false
			};
			this.items.push(item);
			for (const name of item.names) this.declared.set(name, item);
			end = to;
		}
		keepTypes(code.length);
	}

	/**
	 * Finds which names of the file each statement uses, and what is only read.
	 * @returns {void}
	 */
	readUses() {
		const { site, analysis } = this;
		const { scope } = analysis.program;
		/** @type {Map<number, { name: string, isOutside: boolean }>} each use, and whether it only exports */
		const named = new Map();
		for (const [
			node,
			{ name, start, variable, isInitial }
		] of analysis.references) {
			if (variable === null || variable.scope !== scope || isInitial) continue;
			if (!this.declared.has(name)) continue;
			const item = this.items.find(
				({ from, to }) => from <= start && start < to
			);
			if (item === undefined || item === this.declared.get(name)) continue;
			item.uses.add(name);
			named.set(node, { name, isOutside: item.kind === "exports" });
		}
		// The names that are read where nothing can keep or change what they hold.
		/** @type {Set<number>} */
		const isRead = new Set();
		/** @type {Set<number>} */
		const isCalled = new Set();
		const objectOf = (/** @type {number} */ node) =>
			site.type(node) === NodeType.MemberExpression
				? fieldOf(site, Field.object, node)
				: 0;
		site.findNode(this.root, (node) => {
			const type = site.type(node);
			if (type === NodeType.CallExpression) {
				const callee = fieldOf(site, Field.callee, node);
				const object = objectOf(callee);
				if (
					object !== 0 &&
					!site.flag(Flag.computed, callee) &&
					READING_METHODS.has(site.name(fieldOf(site, Field.property, callee)))
				) {
					isRead.add(object);
				}
				if (
					object !== 0 &&
					site.type(object) === NodeType.Identifier &&
					site.name(object) === "Object" &&
					/^(?:entries|keys|values)$/.test(
						site.name(fieldOf(site, Field.property, callee))
					)
				) {
					isRead.add(listOf(site, Field.arguments, node)[0]);
				}
				// What else is called on it may change it.
				if (object !== 0 && !isRead.has(object)) isCalled.add(object);
			} else if (type === NodeType.MemberExpression) {
				isRead.add(fieldOf(site, Field.object, node));
			} else if (type === NodeType.ForOfStatement) {
				isRead.add(fieldOf(site, Field.right, node));
			}
			return undefined;
		});
		site.findNode(this.root, (node) => {
			const type = site.type(node);
			const target =
				type === NodeType.AssignmentExpression
					? fieldOf(site, Field.left, node)
					: type === NodeType.UpdateExpression ||
						  (type === NodeType.UnaryExpression &&
								site.textOf(Part.operator, node) === "delete")
						? fieldOf(site, Field.argument, node)
						: type === NodeType.CallExpression &&
							  site.type(fieldOf(site, Field.callee, node)) ===
									NodeType.MemberExpression &&
							  site.flag(Flag.computed, fieldOf(site, Field.callee, node))
							? fieldOf(site, Field.callee, node)
							: 0;
			if (target !== 0 && objectOf(target) !== 0) {
				isCalled.add(objectOf(target));
			}
			return undefined;
		});
		for (const [node, { name, isOutside }] of named) {
			if (isCalled.has(node)) this.written.add(name);
			else if (!isRead.has(node) && !isOutside) this.changed.add(name);
		}
		for (const item of this.items) {
			if (item.kind !== "variable") continue;
			const inits = listOf(site, Field.declarations, item.node).map(
				(declarator) => fieldOf(site, Field.init, declarator)
			);
			item.isData =
				site.textOf(Part.kind, item.node) === "const" &&
				!/\bMutable\s*</.test(this.typesIn(item)) &&
				item.names.every((name) => !this.written.has(name)) &&
				inits.every((init) => this.isLiteralData(init));
			for (const name of item.names) {
				if (this.changed.has(name)) this.freeze(item);
			}
		}
	}

	/**
	 * Notes that data goes where it may be changed: dynamic code has a copy of it
	 * that cannot be.
	 * @param {Item} item what declares it
	 * @returns {void}
	 */
	freeze(item) {
		if (item.isData) item.isFrozen = true;
	}

	/**
	 * @param {Item} item data that may end up anywhere
	 * @returns {string} what makes the dynamic part's copy of it refuse a change
	 */
	freezing(item) {
		const { site } = this;
		return listOf(site, Field.declarations, item.node)
			.map((declarator, i) => {
				const name = item.names[i];
				if (
					site.type(fieldOf(site, Field.init, declarator)) !==
					NodeType.NewExpression
				) {
					return ` Object.freeze(${name});`;
				}
				const message = JSON.stringify(
					`\`${name}\` is shared with owned code: it cannot be changed`
				);
				return ` for (const change of ["add", "set", "delete", "clear"]) { Object.defineProperty(${name}, change, { value() { throw new TypeError(${message}); } }); }`;
			})
			.join("");
	}

	/**
	 * @param {number} node a class
	 * @param {number} from where its statement starts, its comment left out
	 * @returns {ClassMember[]} its methods and accessors, each with the comment before it
	 */
	membersOf(node, from) {
		const { site, code } = this;
		const body = fieldOf(site, Field.body, node);
		let end = Math.max(from, site.start(body));
		/** @type {ClassMember[]} */
		const members = [];
		for (const member of listOf(site, Field.body, body)) {
			const to = site.end(member);
			if (site.type(member) === NodeType.MethodDefinition) {
				const key = fieldOf(site, Field.key, member);
				members.push({
					name:
						site.flag(Flag.computed, member) ||
						(site.type(key) !== NodeType.Identifier &&
							site.type(key) !== NodeType.PrivateIdentifier)
							? ""
							: site.name(key),
					node: member,
					from: end,
					to,
					uses: new Set(),
					requests: [],
					calls: [],
					mentions: new Set(),
					types: this.typesIn({
						docs: code.slice(end, to).match(COMMENT) || []
					}),
					isReached: false
				});
			}
			end = to;
		}
		return members;
	}

	/**
	 * @param {number} assignment an expression
	 * @returns {string} the function, class or variable made in this file whose field it sets, where that runs nothing, else `""`
	 */
	assignedBy(assignment) {
		const { site } = this;
		if (
			site.type(assignment) !== NodeType.AssignmentExpression ||
			site.textOf(Part.operator, assignment) !== "="
		) {
			return "";
		}
		const target = fieldOf(site, Field.left, assignment);
		const value = fieldOf(site, Field.right, assignment);
		if (
			site.type(target) !== NodeType.MemberExpression ||
			!(site.type(value) === NodeType.Identifier || this.isIdleValue(value))
		) {
			return "";
		}
		const object = fieldOf(site, Field.object, target);
		const name =
			site.type(object) === NodeType.Identifier ? site.name(object) : "";
		const item = this.declared.get(name);
		if (item === undefined) return "";
		if (site.flag(Flag.computed, target)) {
			const key = fieldOf(site, Field.property, target);
			return this.isFresh(item) && this.isIdleValue(key) ? name : "";
		}
		return item.kind === "function" ||
			this.isFresh(item) ||
			(item.kind === "class" &&
				!/\bstatic\s+set\b/.test(this.code.slice(item.start, item.to)))
			? name
			: "";
	}

	/**
	 * @param {Item} item a statement
	 * @returns {boolean} whether it is a variable of an object made there, with no setter, that no other name is for
	 */
	isFresh(item) {
		const { site } = this;
		if (item.kind !== "variable") return false;
		const declarators = listOf(site, Field.declarations, item.node);
		if (declarators.length !== 1) return false;
		let init = fieldOf(site, Field.init, declarators[0]);
		while (site.type(init) === NodeType.ParenthesizedExpression) {
			init = fieldOf(site, Field.expression, init);
		}
		return (
			(site.type(init) === NodeType.ObjectExpression ||
				site.type(init) === NodeType.ArrayExpression ||
				site.type(init) === NodeType.NewExpression) &&
			this.isIdleValue(init)
		);
	}

	/**
	 * @param {number} node a statement
	 * @returns {string} what `C.name = value` gives a property, where that runs nothing, else `""`
	 */
	baseOf(node) {
		const { site } = this;
		if (site.type(node) === NodeType.ForOfStatement) return this.filledBy(node);
		if (site.type(node) !== NodeType.ExpressionStatement) return "";
		const expression = fieldOf(site, Field.expression, node);
		if (site.type(expression) !== NodeType.CallExpression) {
			return this.assignedBy(expression);
		}
		// A function that only sets fields of one variable, called once it can.
		const callee = fieldOf(site, Field.callee, expression);
		const item =
			site.type(callee) === NodeType.Identifier
				? this.declared.get(site.name(callee))
				: undefined;
		if (
			item === undefined ||
			item.kind !== "function" ||
			site.type(item.node) === NodeType.FunctionDeclaration ||
			listOf(site, Field.arguments, expression).length > 0
		) {
			return "";
		}
		const [declarator] = listOf(site, Field.declarations, item.node);
		const fn = fieldOf(site, Field.init, declarator);
		const body = fieldOf(site, Field.body, fn);
		if (
			site.type(body) !== NodeType.BlockStatement ||
			site.flag(Flag.async, fn) ||
			site.flag(Flag.generator, fn)
		) {
			return "";
		}
		const names = new Set(
			listOf(site, Field.body, body).map((statement) =>
				site.type(statement) === NodeType.ExpressionStatement
					? this.assignedBy(fieldOf(site, Field.expression, statement))
					: ""
			)
		);
		const [name] = names;
		return names.size === 1 ? name : "";
	}

	/**
	 * @param {number} start a place in the code
	 * @returns {{ item: Item, needs: Needs } | null} the statement there, and what of it needs things there
	 */
	needsAt(start) {
		let low = 0;
		let high = this.items.length - 1;
		while (low < high) {
			const middle = (low + high + 1) >> 1;
			if (this.items[middle].start <= start) low = middle;
			else high = middle - 1;
		}
		const item = this.items[low];
		if (item === undefined || start < item.from || start >= item.to) {
			return null;
		}
		const member = item.members.find(
			({ from, to }) => from <= start && start < to
		);
		return { item, needs: member || item.needs };
	}

	/**
	 * Finds what each statement and method needs: what it names, reads and
	 * requires, and whether `eval` may name anything.
	 * @returns {void}
	 */
	readNeeds() {
		const { site, analysis } = this;
		for (const item of this.items) {
			if (item.kind === "class") {
				item.members = this.membersOf(item.node, item.from);
			} else if (item.kind === "statement") {
				item.base = this.baseOf(item.node);
			} else if (item.kind === "code") {
				item.gives = this.givenBy(item.node);
			}
			// A class's members write their own types.
			let text = "";
			let at = item.start;
			for (const { from, to } of item.members) {
				text += this.code.slice(at, from);
				at = to;
			}
			text += this.code.slice(at, item.to);
			item.needs.types = this.typesIn({ docs: text.match(COMMENT) || [] });
		}
		const { scope } = analysis.program;
		for (const reference of analysis.references.values()) {
			const { name, start, variable, isInitial } = reference;
			if (isInitial || variable === null || variable.scope !== scope) continue;
			const found = this.declared.has(name) ? this.needsAt(start) : null;
			if (found !== null) found.needs.uses.add(name);
		}
		/** @type {number[]} */
		const requests = [];
		/** @type {number[]} */
		const children = [];
		const nodes = [this.root];
		for (let node = nodes.pop(); node !== undefined; node = nodes.pop()) {
			site.pushChildren(node, children);
			for (const child of children) this.parents.set(child, node);
			nodes.push(...children);
			children.length = 0;
			const type = site.type(node);
			if (type === NodeType.MemberExpression || type === NodeType.Property) {
				const key = fieldOf(
					site,
					type === NodeType.Property ? Field.key : Field.property,
					node
				);
				if (
					type === NodeType.Property
						? site.type(key) === NodeType.Identifier
						: !site.flag(Flag.computed, node)
				) {
					const found = this.needsAt(site.start(key));
					if (found !== null) found.needs.mentions.add(site.name(key));
				}
			} else if (type === NodeType.WithStatement) {
				this.isOpen = true;
			} else if (type === NodeType.CallExpression) {
				const callee = fieldOf(site, Field.callee, node);
				if (
					site.type(callee) === NodeType.Identifier &&
					site.name(callee) === "eval"
				) {
					this.isOpen = true;
				}
				if (requestOf(site, node) !== null) requests.push(node);
			}
		}
		/** @type {Map<unknown, number[]>} */
		const references = new Map();
		for (const [node, { variable, isInitial }] of analysis.references) {
			if (variable === null || isInitial) continue;
			const known = references.get(variable);
			if (known === undefined) references.set(variable, [node]);
			else known.push(node);
		}
		for (const node of requests) {
			const request = /** @type {string} */ (requestOf(site, node));
			const found = this.needsAt(site.start(node));
			if (found === null) continue;
			found.needs.calls.push([site.start(node), site.end(node)]);
			/** @type {[number, string][]} */
			const taken = [];
			if (!this.follow(node, false, references, taken, new Set())) {
				found.needs.requests.push([request, null]);
				continue;
			}
			// It runs the file here, and takes each name where that is read.
			found.needs.requests.push([request, ""]);
			for (const [start, name] of taken) {
				const user = this.needsAt(start);
				// The names a `require` at the top declares count where they are used.
				if (user === null || user.item.kind === "require") continue;
				user.needs.requests.push([request, name]);
			}
			if (found.item.kind === "require") {
				const [declarator] = listOf(site, Field.declarations, found.item.node);
				const id = fieldOf(site, Field.id, declarator);
				// A name taken apart is one the file exports, used under that name.
				if (site.type(id) === NodeType.Identifier) {
					this.followed.add(site.name(id));
				}
			}
		}
	}

	/**
	 * Follows a required module to where names of it are read.
	 * @param {number} node an expression that gives it, or a function that does
	 * @param {boolean} isFunction whether it is such a function
	 * @param {Map<unknown, number[]>} references where each variable is named
	 * @param {[number, string][]} taken the names, each with the place that reads it
	 * @param {Set<unknown>} seen the variables followed already
	 * @returns {boolean} whether it goes nowhere else
	 */
	follow(node, isFunction, references, taken, seen) {
		const { site, parents, analysis } = this;
		const parent = parents.get(node) || 0;
		const again = (
			/** @type {number} */ next,
			/** @type {boolean} */ isNextFunction = isFunction
		) => this.follow(next, isNextFunction, references, taken, seen);
		/**
		 * @param {number} id a binding's name
		 * @returns {boolean} whether its variable goes nowhere else
		 */
		const followVariable = (id) => {
			const reference = analysis.references.get(id);
			const variable =
				reference === undefined ? null : reference.variable || null;
			if (variable === null) return false;
			if (seen.has(variable)) return true;
			seen.add(variable);
			return (references.get(variable) || []).every((each) => again(each));
		};
		switch (site.type(parent)) {
			case NodeType.ExpressionStatement:
				return true;
			case NodeType.ParenthesizedExpression:
			case NodeType.ConditionalExpression:
			case NodeType.LogicalExpression:
				return again(parent);
			case NodeType.BinaryExpression:
				return /^[!=]==?$/.test(site.textOf(Part.operator, parent) || "");
			case NodeType.UnaryExpression:
				return site.textOf(Part.operator, parent) === "typeof";
			case NodeType.MemberExpression: {
				if (
					isFunction ||
					site.flag(Flag.computed, parent) ||
					fieldOf(site, Field.object, parent) !== node
				) {
					return false;
				}
				const property = fieldOf(site, Field.property, parent);
				taken.push([site.start(property), site.name(property)]);
				return true;
			}
			case NodeType.AssignmentExpression: {
				const left = fieldOf(site, Field.left, parent);
				// What is written over holds it no more.
				if (left === node) return true;
				return (
					site.type(left) === NodeType.Identifier &&
					followVariable(left) &&
					again(parent)
				);
			}
			case NodeType.VariableDeclarator: {
				const id = fieldOf(site, Field.id, parent);
				if (site.type(id) === NodeType.Identifier) return followVariable(id);
				const names = isFunction ? null : takenBy(site, id);
				if (names === null) return false;
				for (const [name] of names) taken.push([site.start(id), name]);
				return true;
			}
			case NodeType.ReturnStatement:
			case NodeType.ArrowFunctionExpression: {
				if (isFunction) return false;
				let fn = parent;
				while (fn !== 0 && !FUNCTION_TYPES.has(site.type(fn))) {
					fn = parents.get(fn) || 0;
				}
				if (site.type(fn) === NodeType.FunctionDeclaration) {
					isFunction = true;
					return followVariable(fieldOf(site, Field.id, fn));
				}
				return fn !== 0 && again(fn, true);
			}
			case NodeType.CallExpression: {
				if (!isFunction) return false;
				const callee = fieldOf(site, Field.callee, parent);
				if (callee === node) return again(parent, false);
				return (
					site.type(callee) === NodeType.Identifier &&
					site.name(callee) === "memoize" &&
					again(parent)
				);
			}
			default:
				return false;
		}
	}

	/**
	 * @param {number} node a statement that exports a value made there
	 * @returns {string} the name it has, `""` for none
	 */
	givenBy(node) {
		const { site } = this;
		const assignment = fieldOf(site, Field.expression, node);
		if (site.type(assignment) !== NodeType.AssignmentExpression) return "";
		const target = fieldOf(site, Field.left, assignment);
		const [, name] =
			/^module\.exports\.([\w$]+)$/.exec(
				this.code.slice(site.start(target), site.end(target))
			) || [];
		return name || "";
	}

	/**
	 * @param {number} loop a `for (const key of Object.keys(table))` at the top of the file
	 * @returns {string} the one variable it fills, doing nothing else, `""` for none
	 */
	filledBy(loop) {
		const { site } = this;
		const left = fieldOf(site, Field.left, loop);
		const right = fieldOf(site, Field.right, loop);
		if (
			site.type(left) !== NodeType.VariableDeclaration ||
			!/^Object\.keys\([\w$]+\)$/.test(
				this.code.slice(site.start(right), site.end(right))
			) ||
			this.declared.has("Object")
		) {
			return "";
		}
		const [declarator] = listOf(site, Field.declarations, left);
		const key = fieldOf(site, Field.id, declarator);
		if (site.type(key) !== NodeType.Identifier) return "";
		const isKey = (/** @type {number} */ node) =>
			site.type(node) === NodeType.Identifier &&
			site.name(node) === site.name(key);
		const isRead = (/** @type {number} */ node) => {
			const item = this.declared.get(site.name(node));
			return (
				site.type(node) === NodeType.Identifier &&
				item !== undefined &&
				item.kind === "variable"
			);
		};
		/**
		 * @param {number} node an expression
		 * @returns {boolean} whether it is the key, a text made of it, or what a table holds by it
		 */
		const isPlain = (node) => {
			switch (site.type(node)) {
				case NodeType.Literal:
					return true;
				case NodeType.Identifier:
					return isKey(node);
				case NodeType.ParenthesizedExpression:
					return isPlain(fieldOf(site, Field.expression, node));
				case NodeType.MemberExpression:
					return (
						site.flag(Flag.computed, node) &&
						isRead(fieldOf(site, Field.object, node)) &&
						isPlain(fieldOf(site, Field.property, node))
					);
				case NodeType.CallExpression: {
					// A text's own methods: the key is one.
					let text = node;
					while (site.type(text) === NodeType.CallExpression) {
						const callee = fieldOf(site, Field.callee, text);
						if (
							site.type(callee) !== NodeType.MemberExpression ||
							site.flag(Flag.computed, callee) ||
							!TEXT_METHODS.has(
								site.name(fieldOf(site, Field.property, callee))
							) ||
							listOf(site, Field.arguments, text).some(
								(item) => !(site.type(item) === NodeType.Literal || isKey(item))
							)
						) {
							return false;
						}
						text = fieldOf(site, Field.object, callee);
					}
					return isKey(text);
				}
				default:
					return false;
			}
		};
		let filled = "";
		const body = fieldOf(site, Field.body, loop);
		const statements =
			site.type(body) === NodeType.BlockStatement
				? listOf(site, Field.body, body)
				: [body];
		for (const statement of statements) {
			if (site.type(statement) !== NodeType.ExpressionStatement) return "";
			const expression = fieldOf(site, Field.expression, statement);
			/** @type {number} */
			let target;
			/** @type {number[]} */
			let values;
			if (site.type(expression) === NodeType.CallExpression) {
				const callee = fieldOf(site, Field.callee, expression);
				if (
					site.type(callee) !== NodeType.MemberExpression ||
					!/^(?:add|set)$/.test(
						site.name(fieldOf(site, Field.property, callee))
					) ||
					site.flag(Flag.computed, callee)
				) {
					return "";
				}
				target = fieldOf(site, Field.object, callee);
				values = listOf(site, Field.arguments, expression);
			} else if (
				site.type(expression) === NodeType.AssignmentExpression &&
				site.textOf(Part.operator, expression) === "="
			) {
				const member = fieldOf(site, Field.left, expression);
				if (
					site.type(member) !== NodeType.MemberExpression ||
					!site.flag(Flag.computed, member)
				) {
					return "";
				}
				target = fieldOf(site, Field.object, member);
				values = [
					fieldOf(site, Field.property, member),
					fieldOf(site, Field.right, expression)
				];
			} else {
				return "";
			}
			if (!isRead(target) || !values.every(isPlain)) return "";
			const name = site.name(target);
			const item = /** @type {Item} */ (this.declared.get(name));
			if ((filled !== "" && filled !== name) || !this.isFresh(item)) return "";
			filled = name;
		}
		return filled;
	}

	/**
	 * @param {Item} item where a top-level variable is a required file
	 * @returns {string} the request it is required by, `""` for none
	 */
	requestOf({ node }) {
		const { site } = this;
		const [declarator] = listOf(site, Field.declarations, node);
		return requestOf(site, fieldOf(site, Field.init, declarator)) || "";
	}

	/**
	 * @param {Item} item a statement
	 * @returns {boolean} whether leaving it out changes nothing when nothing uses it
	 */
	isIdle({ kind, node, isData, base, gives }) {
		const { site } = this;
		if (
			base !== "" ||
			(gives !== "" &&
				this.isIdleValue(
					fieldOf(site, Field.right, fieldOf(site, Field.expression, node))
				)) ||
			kind === "function" ||
			kind === "literal" ||
			kind === "loader" ||
			isData
		) {
			return true;
		}
		if (kind === "class") {
			const parent = fieldOf(site, Field.superClass, node);
			return (
				(parent === 0 || site.type(parent) === NodeType.Identifier) &&
				listOf(site, Field.body, fieldOf(site, Field.body, node)).every(
					(member) =>
						site.type(member) === NodeType.MethodDefinition &&
						!site.flag(Flag.computed, member)
				)
			);
		}
		return (
			kind === "variable" &&
			listOf(site, Field.declarations, node).every((declarator) => {
				const init = fieldOf(site, Field.init, declarator);
				return this.isHost(init) || this.isIdleValue(init);
			})
		);
	}

	/**
	 * @param {number} node an initializer
	 * @param {Set<string>=} locals the names of the function around it
	 * @returns {boolean} whether making it runs nothing of the program
	 */
	isIdleValue(node, locals = NO_LOCALS) {
		const { site } = this;
		if (node === 0 || this.isLiteralData(node)) return true;
		const areIdle = (/** @type {number[]} */ values) =>
			values.every((value) => this.isIdleValue(value, locals));
		switch (site.type(node)) {
			case NodeType.Literal:
			case NodeType.ArrowFunctionExpression:
			case NodeType.FunctionExpression:
				return true;
			case NodeType.Identifier:
				return (
					this.isHost(node) ||
					locals.has(site.name(node)) ||
					this.declared.has(site.name(node))
				);
			case NodeType.ArrayExpression:
				return areIdle(listOf(site, Field.elements, node));
			case NodeType.SpreadElement:
				return this.isIdleValue(fieldOf(site, Field.argument, node), locals);
			case NodeType.ParenthesizedExpression:
				return this.isIdleValue(fieldOf(site, Field.expression, node), locals);
			case NodeType.ConditionalExpression:
				return areIdle([
					fieldOf(site, Field.test, node),
					fieldOf(site, Field.consequent, node),
					fieldOf(site, Field.alternate, node)
				]);
			case NodeType.LogicalExpression:
				return areIdle([
					fieldOf(site, Field.left, node),
					fieldOf(site, Field.right, node)
				]);
			case NodeType.UnaryExpression:
				return (
					site.textOf(Part.operator, node) !== "delete" &&
					this.isIdleValue(fieldOf(site, Field.argument, node), locals)
				);
			case NodeType.BinaryExpression:
				return (
					!(site.textOf(Part.operator, node) || "").startsWith("in") &&
					areIdle([
						fieldOf(site, Field.left, node),
						fieldOf(site, Field.right, node)
					])
				);
			case NodeType.TemplateLiteral:
				return areIdle(listOf(site, Field.expressions, node));
			case NodeType.MemberExpression: {
				return (
					(this.isHost(node) ||
						this.isTable(fieldOf(site, Field.object, node))) &&
					(!site.flag(Flag.computed, node) ||
						this.isIdleValue(fieldOf(site, Field.property, node), locals))
				);
			}
			case NodeType.ObjectExpression:
				return listOf(site, Field.properties, node).every((property) =>
					site.type(property) === NodeType.SpreadElement
						? this.isIdleValue(property, locals)
						: site.textOf(Part.kind, property) === "init" &&
							(!site.flag(Flag.computed, property) ||
								this.isIdleValue(fieldOf(site, Field.key, property), locals)) &&
							this.isIdleValue(fieldOf(site, Field.value, property), locals)
				);
			case NodeType.CallExpression: {
				if (this.isHost(node)) return true;
				const callee = fieldOf(site, Field.callee, node);
				const given = listOf(site, Field.arguments, node);
				if (site.type(callee) === NodeType.Identifier) {
					const name = site.name(callee);
					return (
						!locals.has(name) &&
						(name === "Symbol" && !this.declared.has(name)
							? areIdle(given)
							: this.onlyMakes(name) && areIdle(given))
					);
				}
				if (
					site.type(callee) === NodeType.MemberExpression &&
					!site.flag(Flag.computed, callee)
				) {
					const object = fieldOf(site, Field.object, callee);
					const method = site.name(fieldOf(site, Field.property, callee));
					if (site.type(object) === NodeType.Literal) {
						return (
							/^(?:charCodeAt|codePointAt|split)$/.test(method) &&
							given.every((item) => site.type(item) === NodeType.Literal)
						);
					}
					if (method === "map" && given.length === 1) {
						return this.isTable(object) && this.isIdleCall(given[0], NO_LOCALS);
					}
				}
				if (
					/^Object\.(?:assign|create)$/.test(
						this.code.slice(site.start(callee), site.end(callee))
					)
				) {
					// Into an object made there, so into no setter.
					const [into] = given;
					return (
						!this.declared.has("Object") &&
						into !== undefined &&
						/^(?:Object\.create\(null\)|\{\}|null)$/.test(
							this.code.slice(site.start(into), site.end(into))
						) &&
						(given.length === 1 ||
							site.name(fieldOf(site, Field.property, callee)) === "assign") &&
						areIdle(given)
					);
				}
				return (
					/^Object\.(?:entries|freeze|fromEntries|keys|values)$/.test(
						this.code.slice(site.start(callee), site.end(callee))
					) &&
					!this.declared.has("Object") &&
					areIdle(given)
				);
			}
			case NodeType.NewExpression: {
				const callee = fieldOf(site, Field.callee, node);
				return (
					site.type(callee) === NodeType.Identifier &&
					IDLE_CLASSES.has(site.name(callee)) &&
					!this.declared.has(site.name(callee)) &&
					areIdle(listOf(site, Field.arguments, node))
				);
			}
			default:
				return false;
		}
	}

	/**
	 * @param {number} node an expression
	 * @returns {boolean} whether it only reads what the host gives, as `process.versions.node` and a built-in module's class do
	 */
	isHost(node) {
		const { site } = this;
		switch (site.type(node)) {
			case NodeType.Identifier:
				return (
					HOST_NAMES.has(site.name(node)) && !this.declared.has(site.name(node))
				);
			case NodeType.ParenthesizedExpression:
				return this.isHost(fieldOf(site, Field.expression, node));
			case NodeType.MemberExpression:
				return (
					!site.flag(Flag.computed, node) &&
					this.isHost(fieldOf(site, Field.object, node))
				);
			case NodeType.LogicalExpression: {
				// `builtin || {}`
				const right = fieldOf(site, Field.right, node);
				return (
					this.isHost(fieldOf(site, Field.left, node)) &&
					this.code.slice(site.start(right), site.end(right)) === "{}"
				);
			}
			case NodeType.CallExpression:
				return BUILTIN_REGEXP.test(
					this.code.slice(site.start(node), site.end(node))
				);
			default:
				return false;
		}
	}

	/**
	 * @param {number} node an expression
	 * @returns {boolean} whether it names a table, whose fields are no getters
	 */
	isTable(node) {
		const { site } = this;
		if (site.type(node) !== NodeType.Identifier) return false;
		const item = this.declared.get(site.name(node));
		return (
			item !== undefined &&
			(item.isData ||
				(item.kind === "require" && this.readsFields(site.name(node))))
		);
	}

	/**
	 * @param {string} name a function, of this file or one it requires
	 * @returns {boolean} whether calling it only makes values, as `memoize` does
	 */
	onlyMakes(name) {
		const found =
			this.program === null ? null : this.program.resolve(this, name);
		const item = found && found.parts.declared.get(found.name);
		if (!found || !item || item.kind !== "function") return false;
		const { parts } = found;
		if (parts.making.has(item)) return false;
		parts.making.add(item);
		const { site } = parts;
		const [declarator] =
			site.type(item.node) === NodeType.FunctionDeclaration
				? []
				: listOf(site, Field.declarations, item.node);
		const isMaking = parts.isIdleCall(
			declarator === undefined
				? item.node
				: fieldOf(site, Field.init, declarator),
			NO_LOCALS
		);
		parts.making.delete(item);
		return isMaking;
	}

	/**
	 * @param {number} fn a function
	 * @param {Set<string>} around the local names around it
	 * @returns {boolean} whether calling it only makes values and fills its own
	 */
	isIdleCall(fn, around) {
		const { site } = this;
		if (
			!FUNCTION_TYPES.has(site.type(fn)) ||
			site.flag(Flag.async, fn) ||
			site.flag(Flag.generator, fn)
		) {
			return false;
		}
		const locals = new Set(around);
		for (const parameter of listOf(site, Field.params, fn)) {
			if (site.type(parameter) !== NodeType.Identifier) return false;
			locals.add(site.name(parameter));
		}
		const body = fieldOf(site, Field.body, fn);
		if (site.type(body) !== NodeType.BlockStatement) {
			return this.isIdleValue(body, locals);
		}
		if (
			NO_TRACE_REGEXP.test(this.code.slice(site.start(body), site.end(body)))
		) {
			return true;
		}
		/** @type {Set<string>} */
		const made = new Set();
		return listOf(site, Field.body, body).every((statement) => {
			switch (site.type(statement)) {
				case NodeType.VariableDeclaration:
					return listOf(site, Field.declarations, statement).every(
						(declarator) => {
							const id = fieldOf(site, Field.id, declarator);
							const init = fieldOf(site, Field.init, declarator);
							if (site.type(id) !== NodeType.Identifier) return false;
							const isIdle = this.isIdleValue(init, locals);
							locals.add(site.name(id));
							if (init !== 0 && site.type(init) !== NodeType.Identifier) {
								made.add(site.name(id));
							}
							return isIdle;
						}
					);
				case NodeType.ReturnStatement:
					return this.isIdleValue(
						fieldOf(site, Field.argument, statement),
						locals
					);
				case NodeType.ExpressionStatement: {
					// A field of what it just made.
					const assignment = fieldOf(site, Field.expression, statement);
					if (
						site.type(assignment) !== NodeType.AssignmentExpression ||
						site.textOf(Part.operator, assignment) !== "="
					) {
						return false;
					}
					const target = fieldOf(site, Field.left, assignment);
					if (
						site.type(target) !== NodeType.MemberExpression ||
						site.flag(Flag.computed, target)
					) {
						return false;
					}
					const object = fieldOf(site, Field.object, target);
					return (
						site.type(object) === NodeType.Identifier &&
						made.has(site.name(object)) &&
						this.isIdleValue(fieldOf(site, Field.right, assignment), locals)
					);
				}
				default:
					return false;
			}
		});
	}

	/**
	 * @param {string} name a variable another file gives
	 * @returns {boolean} whether it is a name that file exports, as an enum is, and no whole module
	 */
	readsFields(name) {
		const from = this.imports.get(name);
		return from !== undefined && from.name !== MODULE_EXPORT;
	}

	/**
	 * Leaves out what the program never runs, each character at its place.
	 * @param {Set<string> | null} taken the names other files take of it, `null` for any
	 * @returns {string} its source then
	 */
	withoutIdle(taken) {
		const { site } = this;
		/** @type {{ start: number, to: number, text: string }[]} */
		const changes = [];
		for (const item of this.items) {
			if (!item.isReached && this.isIdle(item)) {
				changes.push({ start: item.start, to: item.to, text: "" });
				continue;
			}
			for (const { isReached, name, node } of item.members) {
				if (isReached) continue;
				const body = fieldOf(
					site,
					Field.body,
					fieldOf(site, Field.value, node)
				);
				changes.push({
					start: site.start(body),
					to: site.end(body),
					text: `{ throw new TypeError(${JSON.stringify(`\`${item.names[0]}.${name}\` is left out: no code of the program names it`)}); }`
				});
			}
			if (item.kind === "exports") {
				changes.push(...this.withoutExports(item, taken));
			}
		}
		return changes.length === 0 ? this.code : withChanges(this.code, changes);
	}

	/**
	 * Leaves out of a statement that exports what nothing takes.
	 * @param {Item} item the statement
	 * @param {Set<string> | null} taken the names taken, `null` for any
	 * @returns {{ start: number, to: number, text: string }[]} what to write instead
	 */
	withoutExports(item, taken) {
		const { site } = this;
		/** @type {{ start: number, to: number, text: string }[]} */
		const changes = [];
		if (taken === null) return changes;
		const assignment = fieldOf(site, Field.expression, item.node);
		const target = fieldOf(site, Field.left, assignment);
		const value = fieldOf(site, Field.right, assignment);
		const isWhole =
			site.type(target) === NodeType.Identifier ||
			(site.type(fieldOf(site, Field.object, target)) === NodeType.Identifier &&
				site.name(fieldOf(site, Field.object, target)) === "module");
		if (!isWhole) {
			if (
				!site.flag(Flag.computed, target) &&
				!taken.has(site.name(fieldOf(site, Field.property, target)))
			) {
				changes.push({ start: item.start, to: item.to, text: "" });
			}
			return changes;
		}
		if (site.type(value) === NodeType.Identifier && taken.size === 0) {
			// What it names may be left out as well.
			changes.push({ start: item.start, to: item.to, text: "" });
		}
		if (site.type(value) !== NodeType.ObjectExpression) return changes;
		const properties = listOf(site, Field.properties, value);
		for (const [i, property] of properties.entries()) {
			const key = fieldOf(site, Field.key, property);
			if (site.type(key) !== NodeType.Identifier || taken.has(site.name(key))) {
				continue;
			}
			changes.push({
				start: site.start(property),
				to:
					i + 1 < properties.length
						? site.start(properties[i + 1])
						: site.end(value) - 1,
				text: ""
			});
		}
		return changes;
	}

	/**
	 * Finds what the file imports, and the types it declares.
	 * @returns {void}
	 */
	readTypes() {
		const { site, file, code } = this;
		const take = (
			/** @type {string} */ request,
			/** @type {string} */ name,
			/** @type {string} */ local
		) => {
			const target = resolvePath(file, request);
			if (target !== null) this.imports.set(local, { file: target, name });
		};
		for (const [start, end] of this.declarations) {
			const comment = code.slice(start, end).replace(/\n\s*\*/g, "\n");
			for (const [, names, request] of comment.matchAll(
				/@import\s*\{([^}]*)\}\s*from\s*["']([^"']+)["']/g
			)) {
				for (const item of names.split(",")) {
					const [name, local = name] = item.trim().split(/\s+as\s+/, 2);
					if (name !== "") take(request, name, local);
				}
			}
			for (const { tag, type, rest } of typesOf(code.slice(start, end))) {
				if (tag !== "typedef") continue;
				const named = /^\s*([A-Za-z_$][\w$]*)/.exec(rest);
				if (named === null) continue;
				const fields = typesOf(rest).map((field) => field.type);
				this.typedefs.set(named[1], {
					text: [type, ...fields].join("\n"),
					isOwned: false
				});
			}
		}
		for (const { kind, node } of this.items) {
			if (kind !== "require") continue;
			const [declarator] = listOf(site, Field.declarations, node);
			const id = fieldOf(site, Field.id, declarator);
			const request = /** @type {string} */ (
				requestOf(site, fieldOf(site, Field.init, declarator))
			);
			if (site.type(id) === NodeType.Identifier) {
				take(request, MODULE_EXPORT, site.name(id));
			}
			for (const [name, local] of takenBy(site, id) || []) {
				take(request, name, local);
			}
		}
	}

	/**
	 * @param {Pick<Item, "docs">} item a statement
	 * @returns {string} the types it writes
	 */
	typesIn({ docs }) {
		return docs
			.flatMap((doc) => typesOf(doc).map(({ type }) => type))
			.join("\n");
	}

	/**
	 * @param {number} fn a function
	 * @returns {boolean} whether it returns a value
	 */
	givesValue(fn) {
		const { site } = this;
		const body = fieldOf(site, Field.body, fn);
		if (site.type(body) !== NodeType.BlockStatement) return true;
		let isGiving = false;
		site.findNode(body, (node) => {
			if (
				site.type(node) === NodeType.ReturnStatement &&
				fieldOf(site, Field.argument, node) !== 0
			) {
				isGiving = true;
			}
			return undefined;
		});
		return isGiving;
	}

	/**
	 * @param {Item} item a function
	 * @returns {{ parameters: { name: string, type: string, isOptional: boolean }[], returns: string } | null} its types, `null` when one is missing
	 */
	signature({ node, docs, start, from }) {
		const given = listOf(this.site, Field.params, node);
		if (start === from || docs.length === 0) {
			// What takes and gives nothing needs no type.
			return given.length > 0 || this.givesValue(node)
				? null
				: { parameters: [], returns: "void" };
		}
		const { parameters, returns } = signatureOf(docs[0]);
		const count = given.length;
		// `@type {(a: i32) => string}` types a function as well.
		const typed = typesOf(docs[0]).find(({ tag }) => tag === "type");
		const written = typed === undefined ? null : functionType(typed.type);
		if (written !== null && written.parameters.length >= count) {
			return {
				parameters: written.parameters.map((type, i) => ({
					name:
						i < count && this.site.type(given[i]) === NodeType.Identifier
							? this.site.name(given[i])
							: `a${i}`,
					type,
					isOptional: false
				})),
				returns: written.returns
			};
		}
		if (parameters.length !== count) return null;
		if (returns !== null) return { parameters, returns };
		return this.givesValue(node) ? null : { parameters, returns: "void" };
	}

	/**
	 * @param {Item} item a function
	 * @returns {boolean} whether its types are written, in place or by a name
	 */
	isTyped(item) {
		return (
			this.signature(item) !== null ||
			(item.docs.length > 0 &&
				typesOf(item.docs[0]).some(({ tag }) => tag === "type"))
		);
	}

	/**
	 * @param {Item} item a statement
	 * @returns {Set<string>} the names it uses as it runs, not in a function it makes
	 */
	usedAtOnce(item) {
		const { site, parents, analysis } = this;
		/** @type {Set<string>} */
		const used = new Set();
		for (const [node, { name, start }] of analysis.references) {
			if (!item.uses.has(name) || start < item.from || start >= item.to) {
				continue;
			}
			let at = parents.get(node) || 0;
			while (at !== 0 && site.start(at) >= item.from) {
				const isCalled =
					site.type(parents.get(at) || 0) === NodeType.CallExpression;
				if (FUNCTION_TYPES.has(site.type(at)) && !isCalled) break;
				at = parents.get(at) || 0;
			}
			if (at === 0 || site.start(at) < item.from) used.add(name);
		}
		return used;
	}

	/**
	 * @param {Item} item a statement
	 * @returns {boolean} whether it is a function of `i32` or another number that TypeScript alone has no name for
	 */
	namesNumbers(item) {
		const signature = item.kind === "function" ? this.signature(item) : null;
		return (
			signature !== null &&
			[signature.returns, ...signature.parameters.map(({ type }) => type)].some(
				(type) =>
					(type.match(/[A-Za-z_$][\w$]*/g) || []).some((word) =>
						NUMBER_TYPES.includes(word)
					)
			)
		);
	}

	/**
	 * @param {Item} item a statement
	 * @returns {boolean} whether it is a function of numbers, strings and booleans alone
	 */
	isPrimitive(item) {
		if (item.kind !== "function") return false;
		const signature = this.signature(item);
		if (signature === null) return false;
		const text = [
			signature.returns,
			...signature.parameters.map(({ type }) => type)
		].join("\n");
		return (
			!/[[{(<]/.test(text) &&
			(text.match(/[A-Za-z_$][\w$]*/g) || []).every((word) =>
				PRIMITIVE_WORDS.has(word)
			)
		);
	}

	/**
	 * @param {Item} item a statement
	 * @returns {boolean} whether both parts may have it
	 */
	isShared({ kind, isData }) {
		return (
			kind === "directive" ||
			kind === "literal" ||
			kind === "loader" ||
			kind === "require" ||
			isData
		);
	}
}

/**
 * A program's files, and what of them is owned.
 */
class ProgramModes {
	/**
	 * @param {Map<string, FileParts>} files its files, by path
	 * @param {string[]=} stubs the functions that may be left out of what is owned
	 */
	constructor(files, stubs = []) {
		/** @type {Set<string>} */
		this.stubs = new Set(stubs);
		/** @type {Map<string, FileParts>} */
		this.files = files;
		/** @type {Map<FileParts, [string, string | null, number][]>} */
		this.exported = new Map();
		/** @type {Set<Item> | null} the dynamic statements that run, or that something uses, `null` before they are known */
		this.live = null;
		/** @type {Set<Needs> | null} the parts of owned code that run, `null` before they are known */
		this.running = null;
		/** @type {Set<FileParts>} the files dynamic code may take anything of */
		this.opened = new Set();
		/** @type {Set<string>} each name a file passes on from another to owned code, `file\0name` */
		this.passed = new Set();
		/** @type {Set<FileParts>} the files that run */
		this.loaded = new Set();
		/** @type {boolean} */
		this.isChanged = false;
		/** @type {boolean} whether the parts are written only to find what of them runs */
		this.isTrial = false;
		for (const parts of files.values()) parts.program = this;
		this.readData();
	}

	/**
	 * Data that another file may keep or change is no data.
	 * @returns {void}
	 */
	readData() {
		for (const parts of this.files.values()) {
			for (const [local, { file, name }] of parts.imports) {
				const from = this.files.get(file);
				if (from === undefined) continue;
				if (name === MODULE_EXPORT) {
					if (parts.followed.has(local)) continue;
					for (const item of from.items) from.freeze(item);
					continue;
				}
				const isWritten = parts.written.has(local);
				if (!isWritten && !parts.changed.has(local)) continue;
				const found = this.resolve(parts, local);
				const item = found && found.parts.declared.get(found.name);
				if (!found || !item) continue;
				if (isWritten) item.isData = false;
				else found.parts.freeze(item);
			}
		}
	}

	/**
	 * @param {FileParts} parts a file
	 * @param {string} name one of its names
	 * @param {Set<string> | null=} through where each name another file passes on is added, `file\0name`
	 * @returns {{ parts: FileParts, name: string } | null} the file that declares it, and its name there, `null` when no file here does
	 */
	resolve(parts, name, through = null) {
		/** @type {FileParts | undefined} */
		let at = parts;
		let local = name;
		const seen = new Set();
		while (at !== undefined && !seen.has(`${at.file}\0${local}`)) {
			seen.add(`${at.file}\0${local}`);
			const from = at.imports.get(local);
			if (through !== null && at !== parts && from !== undefined) {
				through.add(`${at.file}\0${local}`);
			}
			if (from === undefined) {
				return at.declared.has(local) || at.typedefs.has(local)
					? { parts: at, name: local }
					: null;
			}
			at = this.files.get(from.file);
			if (at === undefined) return null;
			const inside = at;
			const exported = this.exportsOf(at).find(
				([exportedName]) => exportedName === from.name
			);
			local =
				exported !== undefined && exported[1] !== null
					? exported[1]
					: inside.typedefs.has(from.name) || inside.declared.has(from.name)
						? from.name
						: "";
		}
		return null;
	}

	/**
	 * @param {FileParts} parts a file
	 * @returns {[string, string | null, number][]} what it exports, each with its name in the file
	 */
	exportsOf(parts) {
		let known = this.exported.get(parts);
		if (known === undefined) {
			known = readStrict(parts.code, parts.file).exports;
			this.exported.set(parts, known);
		}
		return known;
	}

	/**
	 * Finds what the program may run, from its first file on.
	 * @param {string} entry that file
	 * @param {Iterable<string>} open the files that others than these take anything of
	 * @returns {Map<string, Set<string> | null>} the names taken of each file that runs, `null` for any
	 */
	reach(entry, open) {
		/** @type {Map<string, Set<string> | null>} */
		const taken = new Map();
		/** @type {[FileParts, Needs][]} */
		const left = [];
		/** @type {Set<string>} */
		const mentioned = new Set();
		/** @type {Map<string, [FileParts, ClassMember][]>} the methods left out so far, by name */
		const waiting = new Map();
		const runMember = (
			/** @type {FileParts} */ parts,
			/** @type {ClassMember} */ member
		) => {
			if (member.isReached) return;
			member.isReached = true;
			left.push([parts, member]);
		};
		/** @type {Set<string>} */
		const seen = new Set();
		const runTypes = (
			/** @type {FileParts} */ parts,
			/** @type {string} */ text
		) => {
			for (const { parts: at, name } of this.namedIn(parts, text)) {
				const typedef = at.typedefs.get(name);
				if (typedef === undefined) {
					run(at, at.declared.get(name), true);
					continue;
				}
				const key = `${at.file}\0${name}`;
				if (seen.has(key)) continue;
				seen.add(key);
				runTypes(at, typedef.text);
			}
		};
		const run = (
			/** @type {FileParts} */ parts,
			/** @type {Item | undefined} */ item,
			/** @type {boolean} */ isType = false
		) => {
			if (item === undefined) return;
			if (!isType) {
				for (const member of item.members) {
					if (member.name === "constructor") runMember(parts, member);
				}
			}
			if (item.isReached) return;
			item.isReached = true;
			left.push([parts, item.needs]);
			for (const other of parts.items) {
				if (other.base !== "" && item.names.includes(other.base)) {
					run(parts, other);
				}
			}
			for (const member of item.members) {
				const { name } = member;
				if (name === "constructor") {
					// It says what the fields are, whoever makes one.
					runTypes(parts, member.types);
				} else if (
					!item.isOwned ||
					parts.isOpen ||
					name === "" ||
					mentioned.has(name)
				) {
					runMember(parts, member);
				} else {
					const others = waiting.get(name);
					if (others === undefined) waiting.set(name, [[parts, member]]);
					else others.push([parts, member]);
				}
			}
		};
		const load = (/** @type {string} */ file) => {
			const parts = this.files.get(file);
			if (parts === undefined || taken.has(file)) return parts;
			taken.set(file, new Set());
			for (const item of parts.items) {
				if (item.kind !== "exports" && (parts.isOpen || !parts.isIdle(item))) {
					run(parts, item);
				}
			}
			return parts;
		};
		const runName = (
			/** @type {FileParts} */ parts,
			/** @type {string} */ name
		) => {
			const from = parts.imports.get(name);
			if (from === undefined) run(parts, parts.declared.get(name));
			else if (!parts.followed.has(name)) take(from.file, from.name);
		};
		const take = (/** @type {string} */ file, /** @type {string} */ name) => {
			const parts = load(file);
			if (parts === undefined) return;
			const names = taken.get(file);
			if (names === null || names === undefined || names.has(name)) return;
			const exported = this.exportsOf(parts);
			const isAny =
				name === MODULE_EXPORT || exported.every((item) => item[0] !== name);
			if (isAny && !parts.typedefs.has(name)) taken.set(file, null);
			else names.add(name);
			for (const [other, local] of exported) {
				if (local !== null && (isAny || other === name)) runName(parts, local);
			}
			for (const item of parts.items) {
				if (item.gives !== "" && (isAny || item.gives === name)) {
					run(parts, item);
				}
			}
			// A type may name a class that is not exported.
			if (isAny) run(parts, parts.declared.get(name));
		};
		for (const file of [entry, ...open]) take(file, MODULE_EXPORT);
		const first = this.files.get(entry);
		if (first !== undefined) {
			for (const item of first.items) {
				if (item.base === "") run(first, item);
			}
		}
		for (let next = left.pop(); next !== undefined; next = left.pop()) {
			const [parts, { uses, requests, mentions, types }] = next;
			for (const name of uses) runName(parts, name);
			for (const [request, name] of requests) {
				const file = resolvePath(parts.file, request);
				if (file === null) continue;
				if (name === "") load(file);
				else take(file, name === null ? MODULE_EXPORT : name);
			}
			for (const name of mentions) {
				if (mentioned.has(name)) continue;
				mentioned.add(name);
				for (const [at, member] of waiting.get(name) || []) {
					runMember(at, member);
				}
			}
			runTypes(parts, types);
		}
		return taken;
	}

	/**
	 * Keeps what a file with owned code names as `import("file").Name`, where
	 * that file has it of a third.
	 * @param {FileParts} parts a file
	 * @returns {void}
	 */
	passTypes(parts) {
		if (parts.items.every((item) => !item.isOwned)) return;
		for (const [, request, name] of parts.code.matchAll(IMPORTED_TYPE)) {
			const target = resolvePath(parts.file, request);
			const at = target === null ? undefined : this.files.get(target);
			if (at === undefined || !at.imports.has(name)) continue;
			const found = this.resolve(at, name, this.passed);
			const item = found && found.parts.declared.get(found.name);
			if (item && item.isOwned) this.passed.add(`${at.file}\0${name}`);
		}
	}

	/**
	 * @param {FileParts} parts a file
	 * @param {string} text types it writes
	 * @returns {{ parts: FileParts, name: string }[]} the classes and types of the program they name
	 */
	namedIn(parts, text) {
		/** @type {{ parts: FileParts, name: string }[]} */
		const found = [];
		for (const [word, request, name] of text.matchAll(TYPE_WORD)) {
			if (request === undefined) {
				const at = /^["']/.test(word) ? null : this.resolve(parts, word);
				if (at !== null) found.push(at);
				continue;
			}
			const target = resolvePath(parts.file, request);
			const other = target === null ? undefined : this.files.get(target);
			const at = other === undefined ? null : this.resolve(other, name);
			if (at !== null) found.push(at);
		}
		return found;
	}

	/**
	 * @param {FileParts} parts a file
	 * @param {string} text types it writes
	 * @returns {boolean} whether they say who owns something
	 */
	saysOwner(parts, text) {
		return (
			OWNERSHIP_WRAPPER_REGEXP.test(text) ||
			this.namedIn(parts, text).some(({ parts: at, name }) => {
				const typedef = at.typedefs.get(name);
				if (typedef !== undefined) return typedef.isOwned;
				const item = at.declared.get(name);
				return item !== undefined && item.kind === "class" && item.isOwned;
			})
		);
	}

	/**
	 * Makes owned the classes that types name.
	 * @param {FileParts} parts the file that writes them
	 * @param {string} text the types
	 * @param {Set<string>=} seen the types read for this already
	 * @returns {void}
	 */
	ownTypes(parts, text, seen = new Set()) {
		for (const { parts: at, name } of this.namedIn(parts, text)) {
			const typedef = at.typedefs.get(name);
			if (typedef === undefined) {
				const item = at.declared.get(name);
				if (item !== undefined && item.kind === "class") this.own(at, item);
				continue;
			}
			const key = `${at.file}\0${name}`;
			if (seen.has(key)) continue;
			seen.add(key);
			this.ownTypes(at, typedef.text, seen);
		}
	}

	/**
	 * Makes a statement owned, and what it cannot do without.
	 * @param {FileParts} parts its file
	 * @param {Item} item the statement
	 * @returns {void}
	 */
	own(parts, item) {
		if (item.isOwned || item.isRefused) return;
		if (item.kind === "exports" || item.kind === "code") {
			throw parts.problem(
				item.from,
				"what has an ownership type is declared at the top of its file, then exported by its name"
			);
		}
		item.isOwned = true;
		this.isChanged = true;
		this.ownTypes(parts, parts.typesIn(item));
		this.ownUses(parts, item);
	}

	/**
	 * @param {FileParts} parts a file
	 * @param {Item} item one of its statements
	 * @param {(Needs[] | null)=} needs the parts of it that count, `null` for all
	 * @returns {{ parts: FileParts, name: string }[]} what it uses, by its name or by a `require` in it
	 */
	usedBy(parts, item, needs = null) {
		const uses =
			needs === null ? [...item.uses] : needs.flatMap((each) => [...each.uses]);
		const found = uses.map((name) => this.resolve(parts, name));
		if (item.kind !== "require") {
			for (const { requests } of needs || [item.needs, ...item.members]) {
				for (const [request, name] of requests) {
					const file = resolvePath(parts.file, request);
					const at = file === null ? undefined : this.files.get(file);
					const exported =
						at === undefined
							? undefined
							: this.exportsOf(at).find(
									([each]) => each === (name === null ? MODULE_EXPORT : name)
								);
					if (at === undefined || exported === undefined) continue;
					if (exported[1] !== null) found.push(this.resolve(at, exported[1]));
				}
			}
		}
		return found.flatMap((each) => (each === null ? [] : [each]));
	}

	/**
	 * @param {FileParts} parts the file of something owned
	 * @param {Item} item that
	 * @returns {void}
	 */
	ownUses(parts, item) {
		for (const found of this.usedBy(parts, item)) {
			const used = found.parts.declared.get(found.name);
			if (used === undefined || used === item) continue;
			const isValue = used.kind === "class" || used.kind === "variable";
			if (used.isOwned) {
				// What only helpers needed until now, and something owned for good does.
				if (isValue && used.isHelper && !item.isHelper) {
					used.isHelper = false;
					this.isChanged = true;
				}
				continue;
			}
			if (isValue) {
				used.isHelper = item.isHelper;
				this.own(found.parts, used);
			} else if (this.canHelp(found.parts, used)) {
				used.isHelper = true;
				this.own(found.parts, used);
			}
		}
	}

	/**
	 * @param {FileParts} parts a file
	 * @param {Item} item one of its statements
	 * @returns {boolean} whether it is a function owned code may take along: typed, and of no class the collector has
	 */
	canHelp(parts, item) {
		if (item.kind !== "function" || parts.signature(item) === null) {
			return false;
		}
		return this.hasOwnedClasses(parts, parts.typesIn(item), new Set());
	}

	/**
	 * @param {FileParts} parts a file
	 * @param {string} text types it writes
	 * @param {Set<string>} seen the types read for this already
	 * @returns {boolean} whether each class they name is owned
	 */
	hasOwnedClasses(parts, text, seen) {
		return this.namedIn(parts, text).every(({ parts: at, name }) => {
			const key = `${at.file}\0${name}`;
			if (seen.has(key)) return true;
			seen.add(key);
			const typedef = at.typedefs.get(name);
			if (typedef !== undefined) {
				return this.hasOwnedClasses(at, typedef.text, seen);
			}
			const item = at.declared.get(name);
			return item === undefined || item.kind !== "class" || item.isOwned;
		});
	}

	/**
	 * Finds everything that is owned.
	 * @returns {void}
	 */
	spread() {
		for (this.isChanged = true; this.isChanged;) {
			this.isChanged = false;
			for (const parts of this.files.values()) {
				for (const typedef of parts.typedefs.values()) {
					if (typedef.isOwned || !this.saysOwner(parts, typedef.text)) continue;
					typedef.isOwned = true;
					this.isChanged = true;
				}
				for (const item of parts.items) {
					if (item.isOwned) this.ownUses(parts, item);
					else if (this.isOwner(parts, item)) this.own(parts, item);
				}
			}
		}
	}

	/**
	 * What uses a variable of owned code is owned with it, for good when that is.
	 * @param {FileParts} parts a file
	 * @param {Item} item one of its statements
	 * @returns {boolean} whether it uses one
	 */
	usesKept(parts, item) {
		let isUsing = false;
		let isHelper = true;
		for (const name of item.uses) {
			const found = this.resolve(parts, name);
			if (found === null) continue;
			if (!this.isKept(found.parts, found.name)) {
				// A statement that runs owned code is tried with it, in its order.
				const used = found.parts.declared.get(found.name);
				if (
					item.kind === "statement" &&
					used !== undefined &&
					used.kind === "function" &&
					used.isOwned
				) {
					isUsing = true;
				}
				continue;
			}
			isUsing = true;
			const kept = /** @type {Item} */ (found.parts.declared.get(found.name));
			// What dynamic code can use as well leaves the choice.
			if (!kept.isHelper && this.sharingOf(found.parts, found.name) === null) {
				isHelper = false;
			}
		}
		if (
			!isUsing ||
			(isHelper && item.kind === "function" && !parts.isTyped(item))
		) {
			return false;
		}
		item.isHelper = isHelper;
		return true;
	}

	/**
	 * @param {FileParts} parts a file
	 * @param {string} name a name dynamic code keeps
	 * @returns {boolean} whether only helpers of the file use it, which now stay dynamic too
	 */
	refusesUsers({ items }, name) {
		const users = items.filter(
			({ isOwned, uses }) => isOwned && uses.has(name)
		);
		if (users.some(({ isHelper }) => !isHelper)) return false;
		for (const user of users) user.isRefused = true;
		return users.length > 0;
	}

	/**
	 * @param {FileParts} parts a file
	 * @param {Item} item one of its statements
	 * @returns {boolean} whether its own types make it owned, or what it is made of
	 */
	isOwner(parts, item) {
		const { kind, docs } = item;
		if (
			kind === "directive" ||
			kind === "literal" ||
			kind === "loader" ||
			kind === "require"
		) {
			return false;
		}
		const types = parts.typesIn(item);
		if (OWNERSHIP_WRAPPER_REGEXP.test(types)) {
			this.ownTypes(parts, types);
			return true;
		}
		if (kind === "function") {
			if (
				parts.signature(item) !== null &&
				this.saysOwner(parts, docs[0] || "")
			) {
				return true;
			}
			return this.usesKept(parts, item);
		}
		if (kind === "class") {
			const { site } = parts;
			const parent = fieldOf(site, Field.superClass, item.node);
			return (
				(parent !== 0 &&
					site.type(parent) === NodeType.Identifier &&
					this.isOwnedName(parts, site.name(parent))) ||
				this.usesKept(parts, item)
			);
		}
		if (kind === "variable") {
			const { site } = parts;
			const isInstance = listOf(site, Field.declarations, item.node).some(
				(declarator) => {
					const init = fieldOf(site, Field.init, declarator);
					if (init === 0 || site.type(init) !== NodeType.NewExpression) {
						return false;
					}
					const callee = fieldOf(site, Field.callee, init);
					return (
						site.type(callee) === NodeType.Identifier &&
						this.isOwnedName(parts, site.name(callee))
					);
				}
			);
			if (isInstance) return true;
		}
		if (item.base !== "") {
			const owner = parts.declared.get(item.base);
			if (owner === undefined || !owner.isOwned) return false;
			item.isHelper = true;
			return true;
		}
		// What fills an owned variable goes with it.
		return kind !== "exports" && kind !== "code" && this.usesKept(parts, item);
	}

	/**
	 * @param {FileParts} parts a file
	 * @param {string} name a name it imports
	 * @returns {boolean} whether the file it is of still exports it
	 */
	isExported(parts, name) {
		const from = parts.imports.get(name);
		const at = from && this.files.get(from.file);
		return (
			from !== undefined &&
			at !== undefined &&
			this.exportsOf(at).some(([exported]) => exported === from.name)
		);
	}

	/**
	 * @param {FileParts} parts a file
	 * @param {string} name one of its names
	 * @returns {boolean} whether what it names is owned
	 */
	isOwnedName(parts, name) {
		const found = this.resolve(parts, name);
		const item = found && found.parts.declared.get(found.name);
		return Boolean(item) && /** @type {Item} */ (item).isOwned;
	}

	/**
	 * @param {FileParts} parts a file
	 * @param {string} name one of its names
	 * @returns {boolean} whether that is a variable owned code alone has
	 */
	isKept(parts, name) {
		const item = parts.declared.get(name);
		return (
			item !== undefined &&
			item.kind === "variable" &&
			item.isOwned &&
			!item.isData
		);
	}

	/**
	 * @param {FileParts} parts a file
	 * @param {string} name a variable owned code has
	 * @returns {{ kind: "instance" | "value", type: string } | null} how dynamic code can use it too, `null` when it cannot
	 */
	sharingOf(parts, name) {
		const { site } = parts;
		const item = parts.declared.get(name);
		if (item === undefined || item.kind !== "variable") return null;
		const declarators = listOf(site, Field.declarations, item.node);
		if (declarators.length !== 1) return null;
		const init = fieldOf(site, Field.init, declarators[0]);
		const typed =
			item.docs.length === 0
				? undefined
				: typesOf(item.docs[0]).find(({ tag }) => tag === "type");
		let type = typed === undefined ? "" : typed.type.trim();
		const mutable = /^Mutable\s*<([^]*)>$/.exec(type);
		if (mutable !== null) type = mutable[1].trim();
		const initType = init === 0 ? 0 : site.type(init);
		if (type === "" && initType === NodeType.Literal) {
			const value = site.value(init);
			type =
				typeof value !== "number"
					? typeof value
					: Number.isInteger(value)
						? "i32"
						: "number";
		}
		if (type === "" && initType === NodeType.NewExpression) {
			const callee = fieldOf(site, Field.callee, init);
			if (site.type(callee) === NodeType.Identifier) type = site.name(callee);
		}
		const words = type.match(/[A-Za-z_$][\w$]*/g) || [];
		if (
			words.length > 0 &&
			/^[\w\s|$"']+$/.test(type) &&
			words.every((word) => PRIMITIVE_WORDS.has(word))
		) {
			return { kind: "value", type };
		}
		const named = this.resolve(parts, type);
		const held = named && named.parts.declared.get(named.name);
		return held &&
			held.kind === "class" &&
			held.isOwned &&
			site.textOf(Part.kind, item.node) === "const"
			? {
					kind: "instance",
					type: `${mutable === null ? "Borrowed" : "MutablyBorrowed"}<${type}>`
				}
			: null;
	}

	/**
	 * Finds what dynamic code uses of each file, and takes of its exports.
	 * @param {Set<FileParts>} open the files anything may be taken of
	 * @returns {void}
	 */
	findOuter(open) {
		for (const parts of this.files.values()) {
			parts.outer.clear();
			parts.taken = open.has(parts) || parts.isOpen ? null : new Set();
		}
		/** @type {[FileParts, Item][]} */
		const left = [];
		/** @type {Set<Item>} */
		const live = new Set();
		this.live = live;
		const run = (
			/** @type {FileParts} */ parts,
			/** @type {Item | undefined} */ item
		) => {
			if (item === undefined || live.has(item)) return;
			live.add(item);
			left.push([parts, item]);
			for (const other of parts.items) {
				if (
					other.base !== "" &&
					!other.isOwned &&
					item.names.includes(other.base)
				) {
					run(parts, other);
				}
			}
		};
		const useName = (
			/** @type {FileParts} */ parts,
			/** @type {string} */ name,
			/** @type {boolean} */ isExport
		) => {
			// Reading an export that dynamic code cannot have throws.
			if (
				isExport &&
				!parts.imports.has(name) &&
				this.isKept(parts, name) &&
				this.sharingOf(parts, name) === null
			) {
				return;
			}
			if (parts.outer.has(name)) return;
			parts.outer.add(name);
			const from = parts.imports.get(name);
			if (from !== undefined) {
				take(from.file, from.name);
				return;
			}
			const item = parts.declared.get(name);
			if (item !== undefined && (!item.isOwned || item.isData)) {
				run(parts, item);
			}
		};
		const exportName = (
			/** @type {FileParts} */ parts,
			/** @type {string | null} */ name
		) => {
			const exported = this.exportsOf(parts);
			const isAny = name === null || exported.every((item) => item[0] !== name);
			if (isAny) parts.taken = null;
			for (const [other, local] of exported) {
				if (local !== null && (isAny || other === name)) {
					useName(parts, local, true);
				}
			}
			for (const item of parts.items) {
				if (
					(isAny && item.kind === "exports") ||
					(item.gives !== "" && (isAny || item.gives === name))
				) {
					run(parts, item);
				}
			}
		};
		const take = (/** @type {string} */ file, /** @type {string} */ name) => {
			const parts = this.files.get(file);
			if (parts === undefined) return;
			if (parts.taken !== null) {
				if (parts.taken.has(name)) return;
				parts.taken.add(name);
			} else if (!this.opened.has(parts)) {
				this.opened.add(parts);
			} else {
				return;
			}
			exportName(parts, name);
		};
		this.opened.clear();
		const load = (/** @type {FileParts | undefined} */ parts) => {
			if (parts === undefined || this.loaded.has(parts)) return;
			this.loaded.add(parts);
			for (const item of parts.items) {
				if (item.kind === "require") {
					load(this.fileOf(parts, parts.requestOf(item)));
				}
			}
			for (const item of parts.items) {
				if (item.isOwned || item.kind === "code" || item.kind === "statement") {
					for (const needs of this.runningOf(item)) {
						for (const [request] of needs.requests) {
							load(this.fileOf(parts, request));
						}
					}
				}
				if (item.isOwned) {
					// What owned code calls of dynamic code is lent to it.
					for (const { parts: at, name } of this.usedBy(
						parts,
						item,
						this.runningOf(item)
					)) {
						const used = at.declared.get(name);
						if (used !== undefined && !used.isOwned && !at.isShared(used)) {
							useName(at, name, false);
							if (at === parts || at.taken === null) continue;
							// Another file has it of what this one exports.
							for (const [exported, local] of this.exportsOf(at)) {
								if (local === name) at.taken.add(exported);
							}
						}
					}
				} else if (
					item.kind !== "exports" &&
					!parts.isShared(item) &&
					(parts.isOpen || !parts.isIdle(item))
				) {
					run(parts, item);
				}
			}
		};
		this.loaded.clear();
		for (const parts of this.files.values()) {
			if (parts.taken !== null) continue;
			load(parts);
			this.opened.add(parts);
			exportName(parts, null);
		}
		for (let next = left.pop(); next !== undefined; next = left.pop()) {
			const [parts, item] = next;
			load(parts);
			for (const name of item.uses) {
				useName(parts, name, item.kind === "exports");
			}
			for (const { requests } of [item.needs, ...item.members]) {
				for (const [request, name] of requests) {
					const file = resolvePath(parts.file, request);
					if (file === null) continue;
					load(this.files.get(file));
					if (name !== "") take(file, name === null ? MODULE_EXPORT : name);
				}
			}
		}
	}

	/**
	 * Leaves out of a dynamic part what only owned code takes of it, and what it
	 * requires for that.
	 * @param {FileParts} parts the file
	 * @returns {{ start: number, to: number, text: string }[]} what to write instead
	 */
	withoutUntaken(parts) {
		const { site, items, taken, outer } = parts;
		if (parts.isOpen) return [];
		return items.flatMap((item) => {
			const { kind, names, node, start, to } = item;
			if (kind === "exports") return parts.withoutExports(item, taken);
			if (
				(item.base !== "" || (item.gives !== "" && parts.isIdle(item))) &&
				!item.isOwned &&
				!this.isLive(item)
			) {
				return { start, to, text: "" };
			}
			if (names.every((name) => outer.has(name))) {
				return [];
			}
			if (kind !== "require") {
				if (!item.isOwned && !this.isLive(item) && parts.isIdle(item)) {
					return { start, to, text: "" };
				}
				return (item.isData || kind === "literal" || kind === "loader") &&
					names.every((name) => !outer.has(name))
					? { start, to, text: "" }
					: [];
			}
			const [declarator] = listOf(site, Field.declarations, node);
			const required = takenBy(site, fieldOf(site, Field.id, declarator));
			const used = (required || []).filter(([, local]) => outer.has(local));
			if (used.length === 0 && names.some((name) => outer.has(name))) return [];
			const request = `require(${JSON.stringify(
				requestOf(site, fieldOf(site, Field.init, declarator))
			)});`;
			return {
				start,
				to,
				text:
					used.length === 0
						? request
						: `const { ${used
								.map(([name, local]) => `${name}: ${local}`)
								.join(", ")} } = ${request}`
			};
		});
	}

	/**
	 * Writes where the dynamic part uses a number, string or boolean of the
	 * owned one: each read asks for it, and each write gives it.
	 * @param {FileParts} parts the file
	 * @param {Set<string>} names the variables
	 * @param {Set<string>} live those a module exports, which has a variable of its own for each
	 * @returns {{ start: number, to: number, text: string }[]} what to write instead
	 */
	withAccess(parts, names, live) {
		const { site, analysis, parents } = parts;
		/** @type {{ start: number, to: number, text: string }[]} */
		const changes = [];
		for (const [
			node,
			{ name, start, variable, isInitial }
		] of analysis.references) {
			if (
				isInitial ||
				!names.has(name) ||
				variable === null ||
				variable.scope !== analysis.program.scope
			) {
				continue;
			}
			const found = parts.needsAt(start);
			if (found === null || found.item.isOwned) continue;
			const parent = parents.get(node) || 0;
			const type = site.type(parent);
			const get =
				found.item.kind === "exports" && live.has(name)
					? `owned$live$${name}`
					: `owned$get$${name}()`;
			const set = `owned$set$${name}(`;
			const to = site.end(node);
			if (
				type === NodeType.AssignmentExpression &&
				fieldOf(site, Field.left, parent) === node
			) {
				const operator = site.textOf(Part.operator, parent) || "=";
				const right = fieldOf(site, Field.right, parent);
				if (/^(?:&&|\|\||\?\?)=$/.test(operator)) {
					changes.push(
						{
							start,
							to: site.start(right),
							text: `(${get} ${operator.slice(0, -1)} ${set}`
						},
						{ start: site.end(parent), to: site.end(parent), text: "))" }
					);
					continue;
				}
				const isPlain = operator === "=";
				changes.push(
					{
						start,
						to: site.start(right),
						text: isPlain ? set : `${set}${get} ${operator.slice(0, -1)} (`
					},
					{
						start: site.end(parent),
						to: site.end(parent),
						text: isPlain ? ")" : "))"
					}
				);
			} else if (type === NodeType.UpdateExpression) {
				const sign = (site.textOf(Part.operator, parent) || "++")[0];
				const isPrefix = site.start(parent) < start;
				changes.push({
					start: site.start(parent),
					to: site.end(parent),
					text: `(${set}${get} ${sign} 1)${isPrefix ? "" : sign === "+" ? " - 1" : " + 1"})`
				});
			} else if (
				type === NodeType.Property &&
				site.flag(Flag.shorthand, parent)
			) {
				changes.push({ start, to, text: `${name}: ${get}` });
			} else if (
				type === NodeType.ForInStatement ||
				type === NodeType.ForOfStatement ||
				type === NodeType.ArrayPattern ||
				type === NodeType.RestElement ||
				type === NodeType.AssignmentPattern
			) {
				if (
					type !== NodeType.AssignmentPattern &&
					(type === NodeType.ArrayPattern ||
						type === NodeType.RestElement ||
						fieldOf(site, Field.left, parent) === node)
				) {
					throw parts.problem(
						start,
						`\`${name}\` is owned: dynamic code sets it by an assignment of its own`
					);
				}
				changes.push({ start, to, text: get });
			} else {
				changes.push({ start, to, text: get });
			}
		}
		return changes;
	}

	/**
	 * Owned code at the top of a file runs first: dynamic code there that changes
	 * what such code reads later would run too late.
	 * A helper that would run too early so goes back to the dynamic part.
	 * @param {FileParts} parts a file
	 * @returns {boolean} whether nothing had to go back
	 */
	isInOrder(parts) {
		/** @type {Set<Item>} */
		const isUsing = new Set();
		const isActive = (/** @type {Item} */ item) =>
			item.kind === "statement" ||
			item.kind === "code" ||
			(item.kind === "variable" && !parts.isIdle(item));
		/**
		 * @param {Item} item a statement
		 * @param {Set<Item>} seen those asked about, this one's among them
		 * @returns {boolean} whether it reads owned code as it runs
		 */
		const uses = (item, seen) =>
			[...(item.kind === "function" ? item.uses : parts.usedAtOnce(item))].some(
				(name) => {
					const used = parts.declared.get(name);
					if (used === undefined || seen.has(used)) return false;
					seen.add(used);
					return (
						(used.isOwned && used.kind !== "class" && !used.isData) ||
						(!used.isOwned && used.kind === "function" && uses(used, seen))
					);
				}
			);
		for (const item of parts.items) {
			if (!isActive(item)) continue;
			if (!item.isOwned) {
				if (uses(item, new Set())) isUsing.add(item);
			} else if (isUsing.size > 0) {
				if (item.isHelper) {
					item.isRefused = true;
					return false;
				}
				const [first] = isUsing;
				throw parts.problem(
					first.from,
					`this dynamic code uses owned code, and would run after the owned code of line ${parts.code.slice(0, item.from).split("\n").length}: move it there`
				);
			}
		}
		return true;
	}

	/**
	 * Has the owned part of a module hand on what it writes to a variable the
	 * module exports, whose importers see each write.
	 * @param {FileParts} parts the file
	 * @param {Set<string>} names the variables
	 * @returns {{ start: number, to: number, text: string }[]} what to write instead
	 */
	withHandedOn(parts, names) {
		const { site, code, analysis, parents } = parts;
		/** @type {{ start: number, to: number, text: string }[]} */
		const changes = [];
		for (const [
			node,
			{ name, start, variable, isInitial }
		] of analysis.references) {
			if (
				isInitial ||
				!names.has(name) ||
				variable === null ||
				variable.scope !== analysis.program.scope
			) {
				continue;
			}
			const found = parts.needsAt(start);
			if (found === null || !found.item.isOwned) continue;
			const parent = parents.get(node) || 0;
			const type = site.type(parent);
			const put = `owned$put$${name}(`;
			const from = site.start(parent);
			const to = site.end(parent);
			if (
				type === NodeType.AssignmentExpression &&
				fieldOf(site, Field.left, parent) === node
			) {
				changes.push(
					{ start: from, to: from, text: put },
					{ start: to, to, text: ")" }
				);
			} else if (type === NodeType.UpdateExpression) {
				const sign = code.slice(from, to).includes("++") ? "+" : "-";
				const around = parents.get(parent) || 0;
				const isRead =
					from === start &&
					site.type(around) !== NodeType.ExpressionStatement &&
					!(
						site.type(around) === NodeType.ForStatement &&
						fieldOf(site, Field.update, around) === parent
					);
				const back = sign === "+" ? "-" : "+";
				changes.push({
					start: from,
					to,
					text: `${isRead ? "(" : ""}${put}${name} ${sign}= 1)${isRead ? ` ${back} 1)` : ""}`
				});
			}
		}
		return changes;
	}

	/**
	 * Finds where a dynamic part exports a variable it does not have: reading
	 * that export throws there.
	 * @param {FileParts} parts the file
	 * @param {Item} item what exports
	 * @param {Map<string, unknown>} shares the variables it has a way to
	 * @returns {{ start: number, to: number, text: string }[]} what to write instead
	 */
	withoutKept(parts, item, shares) {
		const { site, code } = parts;
		const getter = (/** @type {number} */ node) =>
			`{ throw new TypeError(${JSON.stringify(`\`${site.name(node)}\` is owned, and dynamic code reads it`)}); }`;
		const isKept = (/** @type {number} */ node) =>
			site.type(node) === NodeType.Identifier &&
			!shares.has(site.name(node)) &&
			this.isKept(parts, site.name(node));
		const assignment = fieldOf(site, Field.expression, item.node);
		const target = fieldOf(site, Field.left, assignment);
		const value = fieldOf(site, Field.right, assignment);
		if (isKept(value)) {
			const object = fieldOf(site, Field.object, target);
			const property = fieldOf(site, Field.property, target);
			if (
				site.type(target) !== NodeType.MemberExpression ||
				site.flag(Flag.computed, target) ||
				(site.type(object) === NodeType.Identifier &&
					site.name(object) === "module")
			) {
				throw parts.problem(
					item.from,
					`\`${site.name(value)}\` is owned, and is all the file exports to dynamic code`
				);
			}
			return [
				{
					start: item.from,
					to: item.to,
					text: `Object.defineProperty(${code.slice(site.start(object), site.end(object))}, ${JSON.stringify(site.name(property))}, { enumerable: true, get() ${getter(value)} });`
				}
			];
		}
		/** @type {{ start: number, to: number, text: string }[]} */
		const changes = [];
		const visit = (/** @type {number} */ object) => {
			if (site.type(object) !== NodeType.ObjectExpression) return;
			for (const property of listOf(site, Field.properties, object)) {
				const given = fieldOf(site, Field.value, property);
				if (!isKept(given)) {
					visit(given);
					continue;
				}
				const key = fieldOf(site, Field.key, property);
				changes.push({
					start: site.start(property),
					to: site.end(property),
					text: `get ${code.slice(site.start(key), site.end(key))}() ${getter(given)}`
				});
			}
		};
		visit(value);
		return changes;
	}

	/**
	 * @param {Item} item a dynamic statement
	 * @returns {boolean} whether it runs, or something uses it
	 */
	isLive(item) {
		return this.live === null || this.live.has(item);
	}

	/**
	 * @param {FileParts} parts a file
	 * @returns {Item[]} what of it only the dynamic mode compiles
	 */
	dynamicItems(parts) {
		return parts.items.filter(
			(item) =>
				!item.isOwned &&
				item.kind !== "exports" &&
				!parts.isShared(item) &&
				this.isLive(item) &&
				!(
					item.kind === "class" &&
					NODE_ONLY_CLASS_REGEXP.test(item.docs.join("\n"))
				)
		);
	}

	/**
	 * A file where only functions of numbers and strings are left is strict whole.
	 * @returns {void}
	 */
	complete() {
		for (const parts of this.files.values()) {
			if (parts.items.every(({ isOwned }) => !isOwned)) continue;
			const left = this.dynamicItems(parts);
			for (const item of left) {
				if (
					!item.isRefused &&
					parts.namesNumbers(item) &&
					this.canHelp(parts, item)
				) {
					item.isHelper = true;
					this.own(parts, item);
				}
			}
			if (left.some((item) => !parts.isPrimitive(item) || item.isRefused)) {
				continue;
			}
			for (const item of left) {
				item.isHelper = true;
				this.own(parts, item);
			}
		}
	}

	/**
	 * @param {FileParts} parts a file
	 * @param {string} name a variable both parts use
	 * @returns {string} why what uses it is not owned as well, `""` when nothing was tried
	 */
	refusalOf({ items }, name) {
		const user = items.find(
			({ isOwned, refusal, uses }) =>
				!isOwned && refusal !== "" && uses.has(name)
		);
		return user === undefined
			? ""
			: `; \`${user.names[0]}\` is not owned: ${user.refusal}`;
	}

	/**
	 * @param {FileParts} parts a file
	 * @param {string} name one of its names
	 * @returns {boolean} whether owned code can have it of the dynamic part
	 */
	canLend(parts, name) {
		const item = parts.declared.get(name);
		return (
			item === undefined ||
			parts.isShared(item) ||
			(item.kind === "function" && parts.signature(item) !== null)
		);
	}

	/**
	 * Writes a function's types as a `require` is cast to them.
	 * @param {FileParts} parts its file
	 * @param {string} name its name there
	 * @param {FileParts} user the file whose owned code calls it
	 * @param {number} start where that does
	 * @returns {string} `name: (a: i32) => string`, without the name
	 */
	lentType(parts, name, user, start) {
		const item = parts.declared.get(name);
		const signature =
			item !== undefined && item.kind === "function"
				? parts.signature(item)
				: null;
		if (signature === null) {
			throw user.problem(
				start,
				item !== undefined && item.kind === "variable"
					? `owned code uses \`${name}\`, which dynamic code keeps`
					: `owned code calls \`${name}\`, which needs a type for each parameter and for what it returns`
			);
		}
		const parameters = signature.parameters.map(
			({ name: parameter, type, isOptional }) =>
				`${parameter}${isOptional ? "?" : ""}: ${type}`
		);
		return `(${parameters.join(", ")}) => ${signature.returns}`.replace(
			/\s+/g,
			" "
		);
	}

	/**
	 * Writes the `require` of an owned part again, for what it takes of dynamic files.
	 * @param {FileParts} parts the file
	 * @param {Item} item its `require`
	 * @param {Set<string>} used the names owned code uses
	 * @returns {string} what goes in its place, `""` for nothing
	 */
	writeRequire(parts, item, used) {
		const { site, code } = parts;
		const [declarator] = listOf(site, Field.declarations, item.node);
		const id = fieldOf(site, Field.id, declarator);
		const init = fieldOf(site, Field.init, declarator);
		const source = code.slice(item.start, item.to);
		const taken = takenBy(site, id);
		if (item.names.every((name) => !used.has(name))) return "";
		if (
			taken === null ||
			CAST_REGEXP.test(code.slice(site.end(id), site.start(init)))
		) {
			return source;
		}
		/** @type {string[]} */
		const owned = [];
		/** @type {string[]} */
		const lent = [];
		/** @type {string[]} */
		const types = [];
		for (const [name, local] of taken) {
			if (!used.has(local)) continue;
			const found = this.resolve(parts, local);
			const target =
				found === null ? undefined : found.parts.declared.get(found.name);
			if (
				found === null ||
				target === undefined ||
				target.isOwned ||
				target.kind === "literal" ||
				target.isData
			) {
				owned.push(`${name}: ${local}`);
				continue;
			}
			// What uses it is refused then, and runs or not.
			if (this.isTrial && !this.canLend(found.parts, found.name)) continue;
			lent.push(`${name}: ${local}`);
			types.push(
				`${name}: ${this.lentType(found.parts, found.name, parts, item.from)}`
			);
		}
		const request = JSON.stringify(requestOf(site, init));
		return [
			...(owned.length === 0
				? []
				: [`const { ${owned.join(", ")} } = require(${request});`]),
			...(lent.length === 0
				? []
				: [
						`const { ${lent.join(", ")} } = /** @type {{ ${types.join("; ")} }} */ (require(${request}));`
					])
		].join(" ");
	}

	/**
	 * @param {FileParts} parts a file
	 * @returns {FileModes | null} its two parts, `null` when a helper of it has just been refused
	 */
	write(parts) {
		const { code, items } = parts;
		const { isTrial } = this;
		const isMixed =
			this.dynamicItems(parts).length > 0 ||
			[...parts.outer].some((name) => {
				if (parts.imports.has(name)) {
					// One it passes on to dynamic code from a file's dynamic part.
					const found = this.resolve(parts, name);
					const passed = found && found.parts.declared.get(found.name);
					return Boolean(passed) && !(/** @type {Item} */ (passed).isOwned);
				}
				const item = parts.declared.get(name);
				return (
					item !== undefined &&
					item.kind === "variable" &&
					(item.isOwned || item.isData)
				);
			});
		for (const item of items) {
			if (
				isTrial ||
				item.isOwned ||
				item.kind === "exports" ||
				parts.isShared(item) ||
				!this.isLive(item)
			) {
				continue;
			}
			for (const name of item.uses) {
				const found = parts.imports.has(name)
					? this.resolve(parts, name)
					: null;
				if (found !== null && this.isKept(found.parts, found.name)) {
					const kept = /** @type {Item} */ (
						found.parts.declared.get(found.name)
					);
					if (this.sharingOf(found.parts, found.name) !== null) continue;
					if (kept.isHelper && !kept.isRefused) {
						kept.isRefused = true;
						return null;
					}
					throw parts.problem(
						item.from,
						`\`${name}\` is owned, and dynamic code uses it: ask for it through a function`
					);
				}
			}
		}
		// One that only passes on what other files own is owned with them.
		const isPassing = [...parts.imports.keys()].some((name) => {
			if (!this.passed.has(`${parts.file}\0${name}`)) return false;
			const found = this.resolve(parts, name);
			const item = found && found.parts.declared.get(found.name);
			return Boolean(item) && /** @type {Item} */ (item).isOwned;
		});
		if (!isPassing && items.every(({ isOwned }) => !isOwned)) {
			return {
				mode: "dynamic",
				owned: "",
				dynamic: withChanges(code, this.withoutUntaken(parts))
			};
		}
		/** @type {Set<string>} */
		const usedByOwned = new Set();
		/** @type {Set<string>} */
		const usedByDynamic = new Set(parts.outer);
		// What another file takes of this one, which has it of a third.
		for (const name of parts.imports.keys()) {
			if (this.passed.has(`${parts.file}\0${name}`)) usedByOwned.add(name);
		}
		// What a file with one part exports of another file is its to take.
		for (const [name, local] of isMixed ? [] : this.exportsOf(parts)) {
			if (
				local !== null &&
				parts.imports.has(local) &&
				(parts.taken === null || parts.taken.has(name))
			) {
				usedByOwned.add(local);
			}
		}
		for (const item of items) {
			if (item.isOwned) {
				for (const { uses } of this.runningOf(item)) {
					for (const name of uses) usedByOwned.add(name);
				}
			}
		}
		/** @type {{ start: number, to: number, text: string }[]} */
		const changes = [];
		/** @type {string[]} */
		const lent = [];
		/** @type {string[]} */
		const given = [];
		/** @type {string[]} */
		const exported = [];
		/** @type {Map<string, { kind: "instance" | "value", type: string }>} */
		const shares = new Map();
		for (const item of items) {
			const [name] = item.names;
			if (item.isOwned && !isTrial) {
				// A file only what never runs requires is left out: were it to run
				// after all, the strict compiler refuses the name put there.
				const running = new Set(this.runningOf(item));
				for (const needs of [item.needs, ...item.members]) {
					if (running.has(needs)) continue;
					for (const [start, to] of needs.calls) {
						changes.push({ start, to, text: LEFT_OUT });
					}
				}
			}
			if (item.kind === "require") {
				for (const local of item.names) {
					if (!usedByOwned.has(local)) continue;
					const found = this.resolve(parts, local);
					if (
						!isTrial &&
						found !== null &&
						!this.isOwnedName(parts, local) &&
						!this.canLend(found.parts, found.name) &&
						this.refusesUsers(parts, local)
					) {
						return null;
					}
				}
				let text = this.writeRequire(parts, item, usedByOwned);
				if (!isMixed && text === "" && !this.isIdleFile(parts, item)) {
					// It runs the file: any name of it will do.
					const local = item.names.find(
						(each) =>
							this.isOwnedName(parts, each) && this.isExported(parts, each)
					);
					text =
						local === undefined
							? code.slice(item.start, item.to)
							: this.writeRequire(parts, item, new Set([local]));
				}
				changes.push({ start: item.start, to: item.to, text });
				continue;
			}
			if (item.kind === "loader") {
				if (!usedByOwned.has(name)) {
					changes.push({ start: item.start, to: item.to, text: "" });
				}
				continue;
			}
			if (item.isOwned || !isMixed) {
				if (!item.isOwned) continue;
				if (item.kind === "function" || item.kind === "class") {
					if (usedByDynamic.has(name)) given.push(name);
				} else if (isMixed) {
					const shared = item.names.find((each) => usedByDynamic.has(each));
					const sharing =
						shared === undefined || item.isData
							? null
							: this.sharingOf(parts, shared);
					if (shared !== undefined && sharing !== null) {
						shares.set(shared, sharing);
						continue;
					}
					if (shared !== undefined && !item.isData && !isTrial) {
						// A helper that needs it stays with the plain code around it.
						if (this.refusesUsers(parts, shared)) return null;
						throw parts.problem(
							item.from,
							`owned and dynamic code both use \`${shared}\`: let one of them keep it, and the other ask it through a function${this.refusalOf(parts, shared)}`
						);
					}
				}
				continue;
			}
			if (parts.isShared(item)) continue;
			let text = "";
			const called = item.names.find((each) => usedByOwned.has(each));
			if (called !== undefined) {
				if (!this.canLend(parts, called)) {
					if (isTrial) {
						changes.push({ start: item.start, to: item.to, text });
						continue;
					}
					if (this.refusesUsers(parts, called)) return null;
				}
				lent.push(called);
				text = `const { ${called} } = /** @type {{ ${called}: ${this.lentType(
					parts,
					called,
					parts,
					item.from
				)} }} */ (require(${JSON.stringify(requestFor(parts.file, parts.file))}));`;
			}
			changes.push({ start: item.start, to: item.to, text });
		}
		if (!isMixed) {
			return {
				mode: "strict",
				owned: withChanges(code, changes),
				isRewritten: changes.length > 0,
				dynamic: ""
			};
		}
		for (const [name, local] of this.exportsOf(parts)) {
			if (local === null) continue;
			const found = this.resolve(parts, local);
			const item = found && found.parts.declared.get(found.name);
			if (!item || !(item.isOwned || item.kind === "literal" || item.isData)) {
				continue;
			}
			// What the owned part has no use for itself, it does not take either.
			if (parts.imports.has(local) && !usedByOwned.has(local)) continue;
			exported.push(
				name === MODULE_EXPORT
					? `module.exports = ${local};`
					: `module.exports.${name} = ${local};`
			);
		}
		/** @type {string[]} */
		const accessors = [];
		/** @type {string[]} */
		const held = [];
		/** @type {Set<string>} */
		const values = new Set();
		// What another file reads of a module's variable is its value then, so
		// the dynamic part has one the owned part writes too.
		/** @type {Set<string>} */
		const live = new Set();
		/** @type {Map<string, string>} */
		const handedOn = new Map();
		if (parts.isModule) {
			for (const [, local] of this.exportsOf(parts)) {
				const share = local === null ? undefined : shares.get(local);
				if (local !== null && share !== undefined && share.kind === "value") {
					live.add(local);
				}
			}
		}
		for (const [name, { kind, type }] of shares) {
			accessors.push(
				`/** @returns {${type}} it */\nconst owned$get$${name} = () => ${name};\nmodule.exports.owned$get$${name} = owned$get$${name};`
			);
			if (kind === "instance") {
				held.push(
					`const ${name} = require(${JSON.stringify(OWNED_REQUEST)}).owned$get$${name}();`
				);
				continue;
			}
			values.add(name);
			held.push(
				`const { owned$get$${name} } = require(${JSON.stringify(OWNED_REQUEST)});`
			);
			const item = /** @type {Item} */ (parts.declared.get(name));
			const isConstant = parts.site.textOf(Part.kind, item.node) === "const";
			if (live.has(name)) {
				held.push(
					`${isConstant ? "const " : ""}owned$live$${name} = owned$get$${name}();`
				);
				if (!isConstant) handedOn.set(name, type);
			}
			if (isConstant) continue;
			const written = `${name} = value`;
			accessors.push(
				`/** @param {${type}} value it from now on\n * @returns {${type}} it */\nconst owned$set$${name} = (value) => {\n${live.has(name) ? `owned$put$${name}(${written})` : written};\nreturn value;\n};\nmodule.exports.owned$set$${name} = owned$set$${name};`
			);
			held.push(
				`const { owned$set$${name} } = require(${JSON.stringify(OWNED_REQUEST)});`
			);
		}
		const head = [
			...[...handedOn.keys()].map(
				(name) =>
					`var owned$live$${name}; require(${JSON.stringify(LENT_REQUEST)}).owned$put$${name} = (value) => (owned$live$${name} = value);`
			),
			...lent.map(
				(name) =>
					`require(${JSON.stringify(LENT_REQUEST)}).${name} = (...given) => ${name}(...given);`
			),
			given.length === 0
				? `require(${JSON.stringify(OWNED_REQUEST)});`
				: `const { ${given
						.map((name) => `owned$${name}: ${name}`)
						.join(", ")} } = require(${JSON.stringify(OWNED_REQUEST)});`,
			...held
		].join(" ");
		const firstItem = items.find(({ kind }) => kind !== "directive");
		/** @type {Item | undefined} */
		let lastDirective;
		for (const item of items) {
			if (item.kind === "directive") lastDirective = item;
		}
		const at =
			lastDirective === undefined
				? /** @type {Item} */ (firstItem).start
				: lastDirective.to;
		const untaken = this.withoutUntaken(parts);
		const isTaken = (/** @type {{ start: number }} */ { start }) =>
			untaken.every((change) => !(change.start <= start && start < change.to));
		return {
			mode: "mixed",
			owned: `${withChanges(code, [
				...(handedOn.size === 0
					? []
					: [
							{
								start: at,
								to: at,
								text: ` const { ${[...handedOn.keys()]
									.map((name) => `owned$put$${name}`)
									.join(", ")} } = /** @type {{ ${[...handedOn]
									.map(
										([name, type]) =>
											`owned$put$${name}: (value: ${type}) => ${type}`
									)
									.join(", ")} }} */ (require(${JSON.stringify(
									requestFor(parts.file, parts.file)
								)})); `
							}
						]),
				...changes,
				...this.withHandedOn(parts, new Set(handedOn.keys()))
			])}\n${[
				...exported.sort(
					(a, b) =>
						Number(b.startsWith("module.exports =")) -
						Number(a.startsWith("module.exports ="))
				),
				...given.map((name) => `module.exports.owned$${name} = ${name};`),
				...accessors
			].join("\n")}\n`,
			dynamic: withChanges(code, [
				{ start: at, to: at, text: ` ${head} ` },
				...items
					.filter((item) => item.isOwned && !item.isData)
					.map(({ start, to }) => ({ start, to, text: "" })),
				...items
					.filter(({ kind }) => kind === "exports")
					.flatMap((item) => this.withoutKept(parts, item, shares))
					.filter(isTaken),
				...untaken,
				...this.withAccess(parts, values, live),
				...items
					.filter(
						({ isOwned, isData, isFrozen }) => isOwned && isData && isFrozen
					)
					.filter(isTaken)
					.map((item) => ({
						start: item.to,
						to: item.to,
						text: parts.freezing(item)
					}))
			])
		};
	}

	/**
	 * Finds the two parts of each file. A function that only its caller made
	 * owned goes back to the dynamic part when the strict compiler refuses it.
	 * @param {Iterable<string>} open the files anything may be taken of
	 * @returns {Promise<Map<string, FileModes>>} them, by path
	 */
	async split(open) {
		const outside = new Set(
			[...open].flatMap((file) => {
				const parts = this.files.get(file);
				return parts === undefined ? [] : [parts];
			})
		);
		this.spread();
		for (;;) {
			this.live = null;
			this.complete();
			this.spread();
			this.running = null;
			this.isTrial = true;
			this.passed.clear();
			for (const parts of this.files.values()) {
				for (const item of parts.items) {
					if (!item.isOwned) continue;
					for (const name of item.uses) {
						this.resolve(parts, name, this.passed);
					}
				}
				this.passTypes(parts);
			}
			this.findOuter(outside);
			let isRefused = await this.refuseHelpers(
				new Map(
					[...this.files].map(([file, parts]) => [
						file,
						/** @type {FileModes} */ (this.write(parts))
					])
				),
				outside
			);
			this.isTrial = false;
			/** @type {Map<string, FileModes>} */
			const made = new Map();
			for (const [file, parts] of isRefused ? [] : this.files) {
				const modes = this.write(parts);
				if (modes === null) isRefused = true;
				else made.set(file, modes);
			}
			if (!isRefused) {
				for (const parts of this.files.values()) {
					if (!this.isInOrder(parts)) isRefused = true;
				}
			}
			if (!isRefused) return made;
			for (const { items, typedefs } of this.files.values()) {
				for (const item of items) {
					item.isOwned = false;
					item.isHelper = false;
				}
				for (const typedef of typedefs.values()) typedef.isOwned = false;
			}
			this.spread();
		}
	}

	/**
	 * @param {Map<string, FileModes>} made the parts of each file
	 * @returns {Unit[]} the strict ones, and after them what they take of dynamic ones
	 */
	ownedUnits(made) {
		/** @type {Unit[]} */
		const units = [];
		/** @type {Map<string, number>} */
		const places = new Map();
		for (const [file, { owned: code }] of made) {
			if (code === "") continue;
			places.set(file, units.length);
			units.push({
				code,
				file,
				goal: "commonjs",
				isStrict: true,
				isRewritten: true,
				requires: new Map()
			});
		}
		const { length } = units;
		for (let i = 0; i < length; i++) {
			const unit = units[i];
			for (const { request, type } of readStrict(unit.code, unit.file)
				.requires) {
				const target = resolvePath(unit.file, request);
				if (target === null) continue;
				const place = type === null ? places.get(target) : undefined;
				/** @type {Map<string, number>} */ (unit.requires).set(
					request,
					place === undefined
						? units.push({ code: "", file: target, goal: "commonjs" }) - 1
						: place
				);
			}
		}
		return units;
	}

	/**
	 * @param {FileParts} parts a file
	 * @param {string} request what it requires
	 * @returns {FileParts | undefined} the file that is, `undefined` for none of these
	 */
	fileOf(parts, request) {
		const file = request === "" ? null : resolvePath(parts.file, request);
		return file === null ? undefined : this.files.get(file);
	}

	/**
	 * @param {FileParts} parts a file
	 * @param {Item} item where its top requires another
	 * @returns {boolean} whether running that one does nothing else, as it only declares
	 */
	isIdleFile(parts, item) {
		const at = this.fileOf(parts, parts.requestOf(item));
		return (
			at !== undefined &&
			!at.isOpen &&
			at.items.every(
				(each) =>
					each.kind === "directive" ||
					each.kind === "exports" ||
					at.isIdle(each)
			)
		);
	}

	/**
	 * @returns {[string, string][]} the owned functions and classes that other code than owned uses, each with its file
	 */
	rootsOf() {
		/** @type {[string, string][]} */
		const roots = [];
		for (const parts of this.files.values()) {
			for (const name of parts.outer) {
				const found = this.resolve(parts, name);
				if (found !== null && this.isOwnedName(parts, name)) {
					roots.push([found.parts.file, found.name]);
				}
			}
		}
		return roots;
	}

	/**
	 * @param {Item} item an owned statement
	 * @returns {Needs[]} the parts of it that run: itself, and methods of a class
	 */
	runningOf(item) {
		const needs = [item.needs, ...item.members];
		const { running } = this;
		return running === null ||
			(item.kind !== "function" && item.kind !== "class")
			? needs
			: needs.filter((each) => running.has(each));
	}

	/**
	 * Follows what runs through owned and dynamic code alike.
	 * @param {TrialCalls} calls what each owned function calls
	 * @param {Set<FileParts>} open the files dynamic code may take anything of
	 * @returns {Map<Item, string>} the owned statements that run and are refused, each with why
	 */
	settle({ files, calls, always, refused }, open) {
		/** @type {Map<string, string[]>} each function's own functions and methods, by its name in the module */
		const inside = new Map();
		for (const name of calls.keys()) {
			const [owner] = /** @type {RegExpExecArray} */ (
				/^(?:[^]*:)?[^.#@]*/.exec(name)
			);
			const known = inside.get(owner);
			if (known === undefined) inside.set(owner, [name]);
			else known.push(name);
		}
		const prefixes = new Map(
			[...files].map(([prefix, file]) => [file, prefix])
		);
		/** @type {Map<Item, string>} */
		const stopped = new Map();
		/** @type {Set<Needs>} */
		const running = new Set();
		this.running = running;
		/** @type {Set<string>} */
		const seen = new Set();
		/** @type {string[]} */
		const left = [];
		const run = (/** @type {string} */ name) => {
			if (seen.has(name)) return;
			seen.add(name);
			left.push(name);
		};
		this.findOuter(open);
		for (let size = -1; size !== seen.size;) {
			size = seen.size;
			for (const name of always) {
				const file = files.get(name.slice(0, name.lastIndexOf(":") + 1)) || "";
				const parts = this.files.get(file);
				if (parts === undefined || this.loaded.has(parts)) run(name);
			}
			for (let name = left.pop(); name !== undefined; name = left.pop()) {
				// One refused is a trap, which calls nothing.
				for (const called of refused.has(name) ? [] : calls.get(name) || []) {
					run(called);
				}
				const at = name.lastIndexOf(":") + 1;
				const parts = this.files.get(files.get(name.slice(0, at)) || "");
				const [owner, ...within] = name.slice(at).split(/[^\w$]+/);
				const item = parts && parts.declared.get(owner);
				if (item === undefined) continue;
				running.add(item.needs);
				for (const member of item.members) {
					if (member.name === "" || within.includes(member.name)) {
						running.add(member);
					}
				}
				const why = refused.get(name);
				if (why !== undefined && !this.stubs.has(name.slice(at))) {
					stopped.set(item, why);
				}
			}
			this.findOuter(open);
			for (const [file, name] of this.rootsOf()) {
				for (const each of inside.get(`${prefixes.get(file)}${name}`) || []) {
					run(each);
				}
			}
		}
		return stopped;
	}

	/**
	 * Compiles the owned parts for what is refused of them alone.
	 * @param {Map<string, FileModes>} made each file's two parts
	 * @param {Set<FileParts>} open the files dynamic code may take anything of
	 * @returns {Promise<boolean>} whether a helper is refused, which is then dynamic
	 */
	async refuseHelpers(made, open) {
		const helping = [...this.files.values()].filter(({ items }) =>
			items.some(({ isOwned }) => isOwned)
		);
		const units = this.ownedUnits(made);
		const strict = new Map(
			units.flatMap(({ isStrict, code, file }) =>
				isStrict === true ? [[file, readStrict(code, file)]] : []
			)
		);
		for (const { isStrict, code, file } of units) {
			if (isStrict === true) readImportedTypes(code, file);
		}
		// All owned code is tried: a refused function counts where that reaches it.
		const files = [...this.files.values()].flatMap(({ file }) =>
			(made.get(file) || { owned: "" }).owned === "" ? [] : file
		);
		const entry = path.join(path.dirname(files[0]), "ironclad modes.js");
		const trial = {
			files: new Set(files),
			/** @type {Map<string, FileTrial>} */
			found: new Map(),
			/** @type {TrialCalls} */
			calls: {
				files: new Map(),
				calls: new Map(),
				always: [],
				refused: new Map()
			}
		};
		try {
			await compile(
				files
					.map(
						(file, i) =>
							`const file${i} = require(${JSON.stringify(requestFor(entry, file))});`
					)
					.join("\n"),
				path.basename(entry),
				entry,
				{
					trial,
					// What cannot be declared is refused as the program compiles.
					redirects: takeDynamic(units, strict, () => {}).redirects
				}
			);
		} catch (_err) {
			// What stops a program is no helper's: compiling it says what.
		}
		/** @type {Map<Item, string>} */
		const refused = new Map();
		for (const { file, code, items } of helping) {
			const tried = trial.found.get(file);
			if (tried === undefined) continue;
			const { owned } = /** @type {FileModes} */ (made.get(file));
			const ownedLines = new LocConverter(owned, "javascript");
			const found = [
				...tried.problems,
				...tried.refused.map(({ start, text }) => ({
					...ownedLines.get(start),
					message: text
				}))
			];
			const written = new LocConverter(code, "javascript");
			for (const item of items) {
				if (!item.isOwned || !item.isHelper) continue;
				const first = written.get(item.start).line;
				const last = written.get(item.to - 1).line;
				const wrong = found.find(({ line }) => first <= line && line <= last);
				if (wrong !== undefined) refused.set(item, wrong.message);
			}
		}
		let isChanged = false;
		const refuse = (/** @type {Item | undefined} */ item) => {
			const why = item === undefined ? undefined : refused.get(item);
			if (item === undefined || why === undefined || item.isRefused) return;
			item.isRefused = true;
			item.refusal = why;
			isChanged = true;
		};
		if (trial.calls.always.length === 0) {
			for (const item of refused.keys()) refuse(item);
			return isChanged;
		}
		for (const item of this.settle(trial.calls, open).keys()) {
			refuse(item);
			const parts = [...this.files.values()].find(({ items }) =>
				items.includes(item)
			);
			if (parts === undefined) continue;
			// What it is refused for may be a helper it uses.
			for (const { parts: at, name } of this.usedBy(
				parts,
				item,
				this.runningOf(item)
			)) {
				refuse(at.declared.get(name));
			}
		}
		// Code at the top of a file runs, whatever else does.
		for (const item of refused.keys()) {
			if (item.kind === "statement") refuse(item);
		}
		return isChanged;
	}
}

/**
 * @param {string} code a source
 * @param {{ start: number, to: number, text: string }[]} changes what goes in the place of parts of it
 * @returns {string} it with those, each line where it was
 */
const withChanges = (code, changes) =>
	addEdited(
		new EditedSource(
			code,
			changes.map(({ start, to, text }) => {
				const blank = code.slice(start, to).replace(/[^\n]/g, " ");
				return {
					start,
					end: to,
					pieces: [
						text,
						blank.slice(Math.min(text.length, blank.search(/\n|$/)))
					]
				};
			})
		)
	);

const NODE_MODULES_REGEXP = /[\\/]node_modules[\\/]/;

/**
 * @param {Iterable<GraphFile>} graph a program's own files
 * @param {string[]=} stubs the functions that may be left out of what is owned
 * @returns {Promise<Map<GraphFile, FileModes>>} what each that has something owned is compiled as
 */
const modesOf = async (graph, stubs = []) => {
	const files = [...graph].filter(({ kind }) => kind !== "json");
	/** @type {Map<GraphFile, FileModes>} */
	const modes = new Map();
	// A package's tags may mean anything: only the program's own files have ours.
	const isOurs = (/** @type {GraphFile} */ { file }) =>
		isTypeScript(file) || !NODE_MODULES_REGEXP.test(file);
	const isOwning = (/** @type {GraphFile} */ file) =>
		OWNERSHIP_WRAPPER_REGEXP.test(
			isOurs(file) && !isTypeScript(file.file)
				? withTags(file.code, file.file)
				: file.code
		);
	// A file as the strict mode reads it, which has no `import` or `export`.
	const sourceOf = (/** @type {GraphFile} */ file) =>
		isTypeScript(file.file)
			? readSource(file.file)
			: isOurs(file)
				? asStrict(file.code, file.file)
				: file.code;
	/** @type {Map<string, ModuleLinks>} */
	const links = new Map();
	// A JavaScript file's tags are read with it, so this comes first.
	const owning = new Set(files.filter(isOwning));
	for (const { file } of files) {
		const tagged = taggedFile(file);
		/** @type {{ rule: string, message: string, written?: { line: number, column: number } }[]} */
		let problems = [];
		if (isTypeScript(file)) {
			problems = require("../typescript")
				.problemsOf(file, readSource(file))
				.filter(({ rule }) => rule === "removed-marker");
		} else if (tagged !== undefined) {
			problems = tagProblems(tagged);
		}
		// Nothing would hold to such a tag, and nothing would say so.
		if (problems.length > 0) {
			throw new Error(
				problems
					.map(({ rule, message, written }) => {
						const { line, column } =
							/** @type {{ line: number, column: number }} */ (written);
						return `${file}:${line}:${column}: ${message} (${rule})`;
					})
					.join("\n")
			);
		}
	}
	if (owning.size === 0) return modes;
	/** @type {Map<string, FileParts>} */
	const read = new Map();
	for (const file of files) {
		if (file.kind === "module" && !isOurs(file)) continue;
		/** @type {FileParts} */
		let parts;
		try {
			const code = sourceOf(file);
			const made = isTypeScript(file.file)
				? require("../typescript").convertedFile(file.file, true)
				: taggedFile(file.file);
			parts = new FileParts(file.file, code);
			if (made !== undefined && made.links) {
				links.set(file.file, made.links);
				parts.isModule = true;
			}
		} catch (err) {
			if (isOwning(file)) throw err;
			// Compiling the program says what is wrong with it.
			continue;
		}
		read.set(file.file, parts);
	}
	// What runs of each, and no more: the strict compiler leaves the rest out too.
	const [{ file: entry }] = files;
	const open = files.flatMap(({ file, requests }) =>
		read.has(file)
			? []
			: requests.flatMap(({ target }) =>
					typeof target === "string" ? [] : target.file
				)
	);
	const whole = new ProgramModes(read);
	whole.spread();
	const taken = whole.reach(entry, open);
	/** @type {Map<string, FileParts>} */
	const running = new Map();
	for (const [name, names] of taken) {
		const parts = /** @type {FileParts} */ (read.get(name));
		const code = parts.withoutIdle(names);
		if (code === parts.code) {
			running.set(name, parts);
			continue;
		}
		parts.site.release();
		const kept = new FileParts(name, code);
		kept.isModule = parts.isModule;
		read.set(name, kept);
		running.set(name, kept);
	}
	const made = await new ProgramModes(running, stubs).split([entry, ...open]);
	for (const file of files) {
		const found = made.get(file.file);
		if (
			found !== undefined &&
			(found.mode !== "dynamic" ||
				// A module that only the collector frees is taken as it is written.
				(file.kind !== "module" && found.dynamic !== sourceOf(file)))
		) {
			const link = links.get(file.file);
			const dynamic =
				found.mode === "mixed" && link !== undefined
					? asModule(found.dynamic, link)
					: null;
			modes.set(
				file,
				dynamic === null ? found : { ...found, dynamic, isModule: true }
			);
		}
	}
	for (const { site } of read.values()) site.release();
	return modes;
};

module.exports = { LENT_REQUEST, OWNED_REQUEST, modesOf };
