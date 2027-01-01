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
const {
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
const { MODULE_EXPORT, functionType } = require("../typecheck");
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
/** @import { GraphFile } from "./graph.js" */
/** @import { ParsedUnit, Unit } from "./lower.js" */
/** @import { FileTrial } from "../compile.js" */

/**
 * A statement of a file's top level.
 * @typedef {object} Item
 * @property {"directive" | "function" | "class" | "variable" | "literal" | "require" | "exports" | "code" | "statement"} kind what it is, `code` for an export of something written in place
 * @property {number} node its node, a function's own one
 * @property {number} start where it starts, its JSDoc included
 * @property {number} from where its code starts
 * @property {number} to where it ends
 * @property {string[]} names what it declares
 * @property {string[]} docs the JSDoc before it and in it
 * @property {Set<string>} uses the names of the file it reads or writes
 * @property {boolean} isOwned whether it is compiled strict
 * @property {boolean} isHelper whether only its caller made it so: it takes and gives numbers, strings and booleans
 * @property {boolean} isRefused whether the strict compiler does not take it, so that it stays dynamic
 * @property {string} refusal what the strict compiler said then, `""` for nothing
 * @property {boolean} isData whether it is data of literals nothing writes to, which both parts may have
 */

/**
 * Where a name of a file comes from.
 * @typedef {object} Source
 * @property {string} file the file's path
 * @property {string} name its name there, or `MODULE_EXPORT`
 */

/**
 * A file's two parts.
 * @typedef {object} FileModes
 * @property {"strict" | "dynamic" | "mixed"} mode what it is compiled as; `mixed` is both
 * @property {string} owned the source of its strict part, `""` for none
 * @property {string} dynamic the source of its dynamic part, `""` for none
 * @property {boolean=} isRewritten whether a strict one is not as it is written
 */

// What the dynamic part of a file requires its owned part by.
const OWNED_REQUEST = "ironclad:owned";
// What it leaves the functions in that its owned part calls.
const LENT_REQUEST = "ironclad:lent";
const COMMENT = /\/\*\*(?:[^*]|\*(?!\/))*\*\//g;
const JSDOC_BEFORE = /\/\*\*(?:[^*]|\*(?!\/))*\*\/(?=\s*(?:\/\/[^\n]*\n\s*)*$)/;
// A tag of its own, as a description may name CSS's `@import`.
const DECLARES_TYPE =
	/(?:^\/\*\*|\n\s*\*)\s*@(?:typedef\b|callback\b|import\b[^@]*\bfrom\s*["'])/;
const TYPE_TAG =
	/@(type|param|returns?|property|prop|satisfies|extends|augments|this|typedef)\s*(?=\{)/g;
// `import("./file").Name`, or a name that no `.` is before and no string holds.
const TYPE_WORD =
	/import\(\s*["']([^"']+)["']\s*\)\.([\w$]+)|"[^"]*"|'[^']*'|(?<![\w$.])[A-Za-z_$][\w$]*/g;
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
	"get",
	"has",
	"includes",
	"indexOf",
	"lastIndexOf"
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
		const { site, root, analysis } = parseUnit({
			code,
			file,
			goal: "commonjs"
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
		this.readItems();
		this.readUses();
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
			const start = isOwn ? end + before.index : from;
			keepTypes(from);
			/** @type {Item} */
			const item = {
				...this.describe(statement),
				start,
				from,
				to,
				docs: code.slice(start, to).match(COMMENT) || [],
				uses: new Set(),
				isOwned: false,
				isHelper: false,
				isRefused: false,
				refusal: "",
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
			if (target !== 0) isRead.delete(objectOf(target));
			return undefined;
		});
		for (const [node, { name, isOutside }] of named) {
			if ((!isRead.has(node) || isCalled.has(node)) && !isOutside) {
				this.changed.add(name);
			}
		}
		for (const item of this.items) {
			if (item.kind !== "variable") continue;
			item.isData =
				site.textOf(Part.kind, item.node) === "const" &&
				item.names.every((name) => !this.changed.has(name)) &&
				listOf(site, Field.declarations, item.node).every((declarator) =>
					this.isLiteralData(fieldOf(site, Field.init, declarator))
				);
		}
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
	 * @param {Item} item a statement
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
			kind === "directive" || kind === "literal" || kind === "require" || isData
		);
	}
}

/**
 * A program's files, and what of them is owned.
 */
class ProgramModes {
	/**
	 * @param {Map<string, FileParts>} files its files, by path
	 */
	constructor(files) {
		/** @type {Map<string, FileParts>} */
		this.files = files;
		/** @type {Map<FileParts, [string, string | null, number][]>} */
		this.exported = new Map();
		/** @type {boolean} */
		this.isChanged = false;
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
					for (const item of from.items) item.isData = false;
					continue;
				}
				if (!parts.changed.has(local)) continue;
				const found = this.resolve(parts, local);
				const item = found && found.parts.declared.get(found.name);
				if (item) item.isData = false;
			}
		}
	}

	/**
	 * @param {FileParts} parts a file
	 * @param {string} name one of its names
	 * @returns {{ parts: FileParts, name: string } | null} the file that declares it, and its name there, `null` when no file here does
	 */
	resolve(parts, name) {
		/** @type {FileParts | undefined} */
		let at = parts;
		let local = name;
		const seen = new Set();
		while (at !== undefined && !seen.has(`${at.file}\0${local}`)) {
			seen.add(`${at.file}\0${local}`);
			const from = at.imports.get(local);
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
	 * @param {FileParts} parts the file of something owned
	 * @param {Item} item that
	 * @returns {void}
	 */
	ownUses(parts, item) {
		for (const name of item.uses) {
			const found = this.resolve(parts, name);
			if (found === null) continue;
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
		const kept = [...item.uses].flatMap((name) => {
			const found = this.resolve(parts, name);
			return found !== null && this.isKept(found.parts, found.name)
				? [/** @type {Item} */ (found.parts.declared.get(found.name))]
				: [];
		});
		if (kept.length === 0) return false;
		item.isHelper = kept.every(({ isHelper }) => isHelper);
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
		if (kind === "directive" || kind === "literal" || kind === "require") {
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
		// What fills an owned variable goes with it.
		return kind !== "exports" && kind !== "code" && this.usesKept(parts, item);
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
	 * Finds where a dynamic part exports a variable it does not have: reading
	 * that export throws there.
	 * @param {FileParts} parts the file
	 * @param {Item} item what exports
	 * @returns {{ start: number, to: number, text: string }[]} what to write instead
	 */
	withoutKept(parts, item) {
		const { site, code } = parts;
		const getter = (/** @type {number} */ node) =>
			`{ throw new TypeError(${JSON.stringify(`\`${site.name(node)}\` is owned, and dynamic code reads it`)}); }`;
		const isKept = (/** @type {number} */ node) =>
			site.type(node) === NodeType.Identifier &&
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
	 * @param {FileParts} parts a file
	 * @returns {Item[]} what of it only the dynamic mode compiles
	 */
	dynamicItems(parts) {
		return parts.items.filter(
			(item) =>
				!item.isOwned &&
				item.kind !== "exports" &&
				!parts.isShared(item) &&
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
		const isMixed = this.dynamicItems(parts).length > 0;
		for (const item of items) {
			if (item.isOwned || item.kind === "exports" || parts.isShared(item)) {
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
		if (items.every(({ isOwned }) => !isOwned)) {
			return { mode: "dynamic", owned: "", dynamic: code };
		}
		/** @type {Set<string>} */
		const usedByOwned = new Set();
		/** @type {Set<string>} */
		const usedByDynamic = new Set();
		for (const item of items) {
			if (item.isOwned) {
				for (const name of item.uses) usedByOwned.add(name);
			} else if (!parts.isShared(item)) {
				for (const name of item.uses) {
					if (item.kind !== "exports" || !this.isKept(parts, name)) {
						usedByDynamic.add(name);
					}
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
		for (const item of items) {
			const [name] = item.names;
			if (item.kind === "require") {
				for (const local of item.names) {
					if (!usedByOwned.has(local)) continue;
					const found = this.resolve(parts, local);
					if (
						found !== null &&
						!this.isOwnedName(parts, local) &&
						!this.canLend(found.parts, found.name) &&
						this.refusesUsers(parts, local)
					) {
						return null;
					}
				}
				const text = this.writeRequire(parts, item, usedByOwned);
				if (isMixed || text !== "") {
					changes.push({ start: item.start, to: item.to, text });
				}
				continue;
			}
			if (item.isOwned || !isMixed) {
				if (!item.isOwned) continue;
				if (item.kind === "function" || item.kind === "class") {
					if (usedByDynamic.has(name)) given.push(name);
				} else if (isMixed) {
					const shared = item.names.find((each) => usedByDynamic.has(each));
					if (shared !== undefined && !item.isData) {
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
				if (!this.canLend(parts, called) && this.refusesUsers(parts, called)) {
					return null;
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
		const head = [
			...lent.map(
				(name) =>
					`require(${JSON.stringify(LENT_REQUEST)}).${name} = (...given) => ${name}(...given);`
			),
			given.length === 0
				? `require(${JSON.stringify(OWNED_REQUEST)});`
				: `const { ${given
						.map((name) => `owned$${name}: ${name}`)
						.join(", ")} } = require(${JSON.stringify(OWNED_REQUEST)});`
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
		return {
			mode: "mixed",
			owned: `${withChanges(code, changes)}\n${[
				...exported.sort(
					(a, b) =>
						Number(b.startsWith("module.exports =")) -
						Number(a.startsWith("module.exports ="))
				),
				...given.map((name) => `module.exports.owned$${name} = ${name};`)
			].join("\n")}\n`,
			dynamic: withChanges(code, [
				{ start: at, to: at, text: ` ${head} ` },
				...items
					.filter((item) => item.isOwned && !item.isData)
					.map(({ start, to }) => ({ start, to, text: "" })),
				...items
					.filter(({ kind }) => kind === "exports")
					.flatMap((item) => this.withoutKept(parts, item))
			])
		};
	}

	/**
	 * Finds the two parts of each file. A function that only its caller made
	 * owned goes back to the dynamic part when the strict compiler refuses it.
	 * @returns {Promise<Map<string, FileModes>>} them, by path
	 */
	async split() {
		this.spread();
		for (;;) {
			this.complete();
			this.spread();
			/** @type {Map<string, FileModes>} */
			const made = new Map();
			let isRefused = false;
			for (const [file, parts] of this.files) {
				const modes = this.write(parts);
				if (modes === null) isRefused = true;
				else made.set(file, modes);
			}
			if (!isRefused && !(await this.refuseHelpers(made))) return made;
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
	 * Compiles the owned parts for what is refused of them alone.
	 * @param {Map<string, FileModes>} made the parts of each file
	 * @returns {Promise<boolean>} whether the strict compiler refused a helper in one
	 */
	async refuseHelpers(made) {
		const helping = [...this.files.values()].filter(({ items }) =>
			items.some(({ isOwned, isHelper }) => isOwned && isHelper)
		);
		if (helping.length === 0) return false;
		const units = this.ownedUnits(made);
		const strict = new Map(
			units.flatMap(({ isStrict, code, file }) =>
				isStrict === true ? [[file, readStrict(code, file)]] : []
			)
		);
		for (const { isStrict, code, file } of units) {
			if (isStrict === true) readImportedTypes(code, file);
		}
		const files = helping.map(({ file }) => file);
		const entry = path.join(path.dirname(files[0]), "ironclad modes.js");
		const trial = {
			files: new Set(files),
			/** @type {Map<string, FileTrial>} */
			found: new Map()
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
		let isChanged = false;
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
				if (wrong !== undefined) {
					item.isRefused = true;
					item.refusal = wrong.message;
					isChanged = true;
				}
			}
		}
		return isChanged;
	}
}

/**
 * @param {string} code a source
 * @param {{ start: number, to: number, text: string }[]} changes what goes in the place of parts of it
 * @returns {string} it with those, each line where it was
 */
const withChanges = (code, changes) => {
	let result = "";
	let end = 0;
	for (const { start, to, text } of [...changes].sort(
		(a, b) => a.start - b.start
	)) {
		const blank = code.slice(start, to).replace(/[^\n]/g, " ");
		result += `${code.slice(end, start)}${text}${blank.slice(
			Math.min(text.length, blank.search(/\n|$/))
		)}`;
		end = to;
	}
	return result + code.slice(end);
};

/**
 * @param {Iterable<GraphFile>} graph a program's own files
 * @returns {Promise<Map<GraphFile, FileModes>>} what each that has something owned is compiled as
 */
const modesOf = async (graph) => {
	const files = [...graph].filter(({ kind }) => kind !== "json");
	/** @type {Map<GraphFile, FileModes>} */
	const modes = new Map();
	const isOwning = (/** @type {GraphFile} */ { code }) =>
		OWNERSHIP_WRAPPER_REGEXP.test(code);
	if (!files.some(isOwning)) return modes;
	/** @type {Map<string, FileParts>} */
	const read = new Map();
	for (const file of files) {
		const isConverted = isTypeScript(file.file);
		if (file.kind === "module" && !isConverted) {
			if (!isOwning(file)) continue;
			throw new Error(
				`${file.file}: a JavaScript module has no ownership types: write it as CommonJS or as TypeScript`
			);
		}
		/** @type {FileParts} */
		let parts;
		try {
			parts = new FileParts(
				file.file,
				isConverted ? readSource(file.file) : file.code
			);
		} catch (err) {
			if (isOwning(file)) throw err;
			// Compiling the program says what is wrong with it.
			continue;
		}
		read.set(file.file, parts);
	}
	const made = await new ProgramModes(read).split();
	for (const file of files) {
		const found = made.get(file.file);
		if (found !== undefined && found.mode !== "dynamic") modes.set(file, found);
	}
	for (const { site } of read.values()) site.release();
	return modes;
};

module.exports = { LENT_REQUEST, OWNED_REQUEST, modesOf };
