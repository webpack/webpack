/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Writes a TypeScript file as the JavaScript with JSDoc that means the same:
 * its types as tags, its own forms (enums, namespaces, parameter properties) as
 * TypeScript emits them, and for the strict mode, which has neither modules nor
 * class fields, those as `require`, `module.exports` and writes of a constructor.
 */

const syntax = require("../../../lib/javascript/syntax");
const { headOf, isModule, unnamedClass } = require("../esm");
const { writtenTags } = require("../markers");
const { literalOf, membersOf, typeOfMembers } = require("./enums");
const { TypePrinter } = require("./types");

const { Field, Flag, NodeType, Part } = syntax.parser;

/** @import { CollectedComment as Comment } from "../../../lib/javascript/syntax-parser.js" */
/** @import { SyntaxTree } from "../../../lib/javascript/syntax-core.js" */
/** @import { ModuleLinks } from "../esm.js" */
/** @import { Edit, Piece, Range } from "./edits.js" */
/** @import { EnumMember, EnumValue, KnownEnums } from "./enums.js" */

/**
 * What a file gives those that import it, as far as its top level tells.
 * @typedef {object} ModuleNames
 * @property {boolean} isModule whether it has an `import` or `export` of a value
 * @property {Set<string>} values the values it exports, `default` too
 * @property {Set<string>} types the names it exports that are types alone
 * @property {Set<string>} enums the enums it exports
 * @property {Map<string, Map<string, EnumValue | null>>} constants the members of each `const enum` it exports
 * @property {Map<string, string>} functions the type of each function it exports that the types of `ironclad.d.ts` and TypeScript's own say
 * @property {Map<string, string>} classes the own name of each class it exports, by the name it does, `""` for one without
 * @property {Map<string, { request: string, name: string }>} forwards what it exports of other files, by the name it does
 * @property {string[]} all the files it exports all of
 */

/**
 * What stands in a file that the mode it is compiled in has no way to say.
 * @typedef {object} TypeScriptProblem
 * @property {"removed-marker" | "typescript-syntax" | "typescript-type"} rule which kind
 * @property {number} at where in the file
 * @property {number} owner where the declaration it is about stands, which the result has too
 * @property {string} message what is wrong
 */

/**
 * @typedef {object} ConvertOptions
 * @property {boolean} isStrict whether the strict mode reads the result
 * @property {string} filename its path, which names a default class without a name
 * @property {(request: string) => ModuleNames | null} namesOf what a file it imports gives, `null` for one that is no TypeScript
 */

/** @typedef {{ edits: Edit[], links: ModuleLinks | null, problems: TypeScriptProblem[], requests: Set<string> }} Converted what to change, what it imported and exported when it is a module for the strict mode, what that has no way to say, and the files it imports */

// The language's own generics, whose types the checker reads where they go.
const BUILT_IN_GENERICS = new Set([
	"Array",
	"Map",
	"Promise",
	"Set",
	"WeakMap",
	"WeakSet"
]);

// The types `ironclad.d.ts` declares are known by name in every file.
const DECLARATIONS = /(?:^|\/)ironclad(?:\.d\.ts)?$/;
const MODIFIERS_KEPT = new Set(["async", "get", "set", "static"]);
const WORD = /[\w$]/;

/** @type {Set<number>} */
const FUNCTION_TYPES = new Set([
	NodeType.ArrowFunctionExpression,
	NodeType.FunctionDeclaration,
	NodeType.FunctionExpression
]);

// What a statement in a declaration file, or after `declare`, is: nothing that runs.
/** @type {Set<number>} */
const TYPE_STATEMENTS = new Set([
	NodeType.TSDeclareFunction,
	NodeType.TSInterfaceDeclaration,
	NodeType.TSNamespaceExportDeclaration,
	NodeType.TSTypeAliasDeclaration
]);

/**
 * @param {string} type a type
 * @returns {string} the type of what may be left out, as JSDoc writes it
 */
const leftOut = (type) =>
	type.startsWith("(") && type.includes("=>") ? `(${type})=` : `${type}=`;

/**
 * @typedef {object} ImportedName
 * @property {string} name its name there, `*` for all of it
 * @property {string} request the file
 * @property {boolean} isType whether it is written `import type`
 * @property {number} at where it is imported
 */

/**
 * A namespace being written.
 * @typedef {object} NamespaceScope
 * @property {string} name its name
 */

/**
 * Converts one file.
 */
class Converter {
	/**
	 * @param {SyntaxTree} site the file's tree
	 * @param {number} root its program
	 * @param {string} source its source
	 * @param {Comment[]} comments its comments, in order
	 * @param {ConvertOptions} options how to convert it
	 */
	constructor(site, root, source, comments, { isStrict, filename, namesOf }) {
		/** @type {SyntaxTree} */
		this.site = site;
		/** @type {number} */
		this.root = root;
		/** @type {string} */
		this.source = source;
		/** @type {Comment[]} */
		this.comments = comments;
		/** @type {Map<number, number>} where each comment ends, by its start */
		this.commentEnds = new Map(comments.map(({ start, end }) => [start, end]));
		/** @type {boolean} */
		this.isStrict = isStrict;
		/** @type {string} */
		this.filename = filename;
		/** @type {(request: string) => ModuleNames | null} */
		this.namesOf = namesOf;
		/** @type {Edit[]} */
		this.edits = [];
		/** @type {TypeScriptProblem[]} */
		this.problems = [];
		/** @type {Map<string, ImportedName>} */
		this.imports = new Map();
		/** @type {Set<string>} the names read as values */
		this.valueNames = new Set();
		/** @type {Set<string>} the names types are made of */
		this.typeNames = new Set();
		/** @type {Set<string>} the names of the file's own types */
		this.ownTypes = new Set();
		/** @type {Set<string>} the names the file declares values by */
		this.ownValues = new Set();
		/** @type {KnownEnums} */
		this.enums = new Map();
		/** @type {KnownEnums} the ones that are `const`, at the top level */
		this.constants = new Map();
		/** @type {Map<string, Set<string>>} what each namespace met so far exports, by its path */
		this.namespaces = new Map();
		/** @type {NamespaceScope[]} the namespaces around what is visited */
		this.around = [];
		/** @type {string} the class around what is visited */
		this.className = "";
		/** @type {Set<string>} the file's types and enums, each after the namespaces around it */
		this.declared = new Set();
		/** @type {Map<string, string[]>} the JSDoc of each signature of a function not met yet, by its name */
		this.overloads = new Map();
		/** @type {string} the namespace the one visited next is exported from, `""` for none */
		this.exportedFrom = "";
		/** @type {boolean} whether what is visited is part of an optional chain */
		this.isInChain = false;
		/** @type {{ name: string, local: string, at: number }[]} what the strict mode's `module.exports` gives */
		this.exports = [];
		/** @type {Map<number, { at: number, isLine: boolean }>} where the JSDoc of a function goes, by the function */
		this.docPlaces = new Map();
		/** @type {Map<string, number[]>} the interfaces of each name, declared more than once or not */
		this.interfaces = new Map();
		/** @type {Set<number>} the `satisfies` a variable's JSDoc already says */
		this.satisfied = new Set();
		/** @type {Map<string, number>} each `import a = …`, by its name */
		this.aliases = new Map();
		/** @type {Map<string, { name: string, request: string }>} the types read off an import, by the name each gets */
		this.typeImports = new Map();
		/** @type {Map<string, { name: string, member: string, local: string, at: number }>} the members read of each `import * as` */
		this.wholeUses = new Map();
		/** @type {Map<string, string>} the own name of each class imported under another */
		this.classNames = new Map();
		/** @type {Set<string>} the classes required so far */
		this.classes = new Set();
		/** @type {ModuleLinks} what `require` took the place of */
		this.links = { imports: new Map(), bare: new Map(), unnamed: "" };
		/** @type {ReturnType<typeof headOf>} */
		this.head = headOf(site, root, source);
		/** @type {Set<string> | undefined} every name the file has, once one is asked for */
		this.names = undefined;
		/** @type {InstanceType<typeof TypePrinter>} */
		this.printer = new TypePrinter(site, source, {
			print: (names) => this.typeName(names),
			self: ""
		});
	}

	/**
	 * @param {number} field a field that is a list
	 * @param {number} node its node
	 * @returns {number[]} what it holds
	 */
	list(field, node) {
		return this.printer.list(field, node);
	}

	/**
	 * @param {number} field a field of one node
	 * @param {number} node its node
	 * @returns {number} what it holds, `0` for nothing
	 */
	at(field, node) {
		return this.site.field(0, field, node);
	}

	/**
	 * @param {number} start where a range starts
	 * @param {number} end where it ends
	 * @param {Piece[]} pieces what comes there
	 * @returns {void}
	 */
	replace(start, end, ...pieces) {
		this.edits.push({ start, end, pieces });
	}

	/**
	 * @param {TypeScriptProblem["rule"]} rule which kind
	 * @param {number} at where
	 * @param {string} message what is wrong
	 * @param {number=} owner where the declaration it is about stands
	 * @returns {void}
	 */
	refuse(rule, at, message, owner = at) {
		this.problems.push({ rule, at, owner, message });
	}

	/**
	 * Writes what links another file, where the files before it are linked:
	 * imports run first, wherever they stand.
	 * @param {number} node an import, or an export of another file
	 * @param {Piece[]} pieces what it becomes
	 * @returns {void}
	 */
	linkFile(node, ...pieces) {
		const { site, head } = this;
		const start = site.start(node);
		if (!head.hasStarted(node)) {
			this.replace(start, site.end(node), ...pieces);
			return;
		}
		this.replace(head.pos, head.pos, ...pieces);
		this.replace(start, site.end(node));
	}

	/**
	 * @param {string} local the name what is imported has in the file
	 * @param {string} name its name there
	 * @param {number} from where the file is named
	 * @param {number} end where the import ends
	 * @param {boolean=} isStar whether the file has no name for it
	 * @returns {void}
	 */
	noteImport(local, name, from, end, isStar = false) {
		const request = String(this.site.value(from));
		const tail = this.source
			.slice(this.site.start(from), end)
			.replace(/;$/, "");
		if (this.links.imports.has(local)) {
			// A class imported again has its name already: that file only runs.
			this.links.bare.set(request, tail);
			return;
		}
		this.links.imports.set(local, {
			name,
			request,
			tail,
			whole: "",
			isStar
		});
	}

	/**
	 * @param {number} pos a place
	 * @returns {number} the next one that is no space and in no comment
	 */
	skip(pos) {
		const { source, commentEnds } = this;
		for (;;) {
			const end = commentEnds.get(pos);
			if (end !== undefined) pos = end;
			else if (pos < source.length && source[pos].trim() === "") pos++;
			else return pos;
		}
	}

	/**
	 * @param {number} pos a place
	 * @returns {string} the word there, `""` for none
	 */
	wordAt(pos) {
		const { source } = this;
		let end = pos;
		while (end < source.length && WORD.test(source[end])) end++;
		return source.slice(pos, end);
	}

	/**
	 * @param {number} pos a place past an expression, perhaps before the parentheses around it close
	 * @param {string} token what comes after it
	 * @param {number} limit where to stop
	 * @returns {number} where that starts, `-1` when it is not there
	 */
	find(pos, token, limit) {
		for (
			let at = this.skip(pos);
			at < limit && at < this.source.length;
			at = this.skip(at)
		) {
			const word = this.wordAt(at);
			if (word === "" ? this.source.startsWith(token, at) : word === token) {
				return at;
			}
			at += word.length || 1;
		}
		return -1;
	}

	/**
	 * @param {number} node an identifier
	 * @returns {number} where its name ends, before its type
	 */
	nameEnd(node) {
		const { site, source } = this;
		const start = site.start(node);
		const name = site.name(node);
		if (source.startsWith(name, start)) return start + name.length;
		// It has an escape, which its name has not.
		let end = start;
		while (end < site.end(node) && !/[\s:?!/]/.test(source[end])) end++;
		return end;
	}

	/**
	 * @param {string[]} names a type's name, by its parts
	 * @returns {string} what the JSDoc of this file calls it
	 */
	typeName(names) {
		const [first, ...rest] = names;
		this.typeNames.add(first);
		for (let depth = this.around.length; depth >= 0; depth--) {
			const outer = this.around.slice(0, depth).map((scope) => scope.name);
			// A member of an enum is of the enum's type, so the longest name declared is it.
			for (let length = names.length; length > 0; length--) {
				const name = [...outer, ...names.slice(0, length)].join("$");
				if (this.declared.has(name)) return name;
			}
		}
		const imported = this.imports.get(first);
		if (rest.length === 0) return this.ownName(first);
		if (imported !== undefined) {
			const { name, request } = imported;
			const there = this.namesOf(request);
			if (there !== null && name !== "*" && there.enums.has(name)) return first;
			if (there !== null && name === "*" && there.enums.has(rest[0])) {
				rest.length = 1;
			}
			if (there === null && DECLARATIONS.test(request)) return rest.join("$");
			// JSDoc has no namespaces, so each type read off one is imported by itself.
			const member = [...(name === "*" ? [] : [name]), ...rest].join("$");
			const local = `${first}$${rest.join("$")}`;
			this.typeImports.set(local, { name: member, request });
			return local;
		}
		return names.join(this.namespaces.has(first) ? "$" : ".");
	}

	/**
	 * @param {string} name a type a namespace may declare
	 * @returns {string} its name in the JSDoc, which has no namespaces
	 */
	declaredName(name) {
		return [...this.around.map((scope) => scope.name), name].join("$");
	}

	/**
	 * @param {number} node a type
	 * @param {number} owner where the declaration it is of stands
	 * @returns {string} it, for a tag
	 */
	type(node, owner) {
		if (this.isStrict) {
			const found = this.printer.inexpressible(node);
			if (found !== null) {
				this.refuse(
					"typescript-type",
					this.site.start(found.node),
					`${found.name} has no meaning in strict code: write the type its values have`,
					owner
				);
			}
		}
		return this.printer.print(node);
	}

	/**
	 * @param {string[]} tags a JSDoc's tags
	 * @param {boolean} isLine whether it goes on one line, as where no line may end
	 * @returns {string} the JSDoc, `""` for no tags
	 */
	doc(tags, isLine) {
		if (tags.length === 0) return "";
		// A string of a type may hold what ends a comment.
		const safe = tags.map((tag) => tag.replace(/\*\//g, "*\\/"));
		return isLine
			? `/** ${safe.join(" ")} */ `
			: safe.length === 1
				? `/** ${safe[0]} */\n`
				: `/**\n${safe.map((tag) => ` * ${tag}\n`).join("")} */\n`;
	}

	/**
	 * @returns {Converted} the file's edits, and what the mode has no way to say
	 */
	convert() {
		this.collect(this.root);
		if (this.isStrict) this.nameClasses();
		for (const statement of this.list(Field.body, this.root)) {
			this.visit(statement);
		}
		this.convertImports();
		if (this.isStrict) this.writeExports();
		// Last: one at the start of what is gone is gone with it.
		this.convertComments();
		return {
			edits: this.edits,
			links:
				this.isStrict && isModule(this.site, this.root) ? this.links : null,
			problems: this.problems,
			requests: this.readRequests()
		};
	}

	/**
	 * @returns {Set<string>} the files this one imports, for types too
	 */
	readRequests() {
		const { site } = this;
		/** @type {Set<string>} */
		const requests = new Set();
		const nodes = [this.root];
		for (let node = nodes.pop(); node !== undefined; node = nodes.pop()) {
			const type = site.type(node);
			if (
				type === NodeType.ImportDeclaration ||
				type === NodeType.ExportNamedDeclaration ||
				type === NodeType.ExportAllDeclaration ||
				type === NodeType.TSImportType
			) {
				const from = this.at(Field.source, node);
				if (from !== 0) requests.add(String(site.value(from)));
			}
			site.pushChildren(node, nodes);
		}
		return requests;
	}

	/**
	 * A JSDoc of a TypeScript file documents: it types nothing, nor says ownership.
	 * @returns {void}
	 */
	convertComments() {
		for (const { start, end, type } of this.comments) {
			const text = this.source.slice(start, end);
			if (type !== "Block" || !text.startsWith("/**")) continue;
			for (const { tag, at, hint } of writtenTags(text)) {
				this.problems.push({
					rule: "removed-marker",
					at: start + at,
					owner: start,
					message: `\`${tag}\` says nothing in TypeScript: ${hint}`
				});
			}
			this.replace(start, end, text.includes("\n") ? "/*\n*/" : "/* */");
		}
	}

	/**
	 * Notes what a list of statements declares, before any type is printed.
	 * @param {number} block what holds them
	 * @returns {void}
	 */
	collect(block) {
		const { site } = this;
		for (const outer of this.list(Field.body, block)) {
			const type = site.type(outer);
			if (type === NodeType.ImportDeclaration) {
				this.collectImport(outer);
				continue;
			}
			const isExport =
				type === NodeType.ExportNamedDeclaration ||
				type === NodeType.ExportDefaultDeclaration;
			const node = isExport ? this.at(Field.declaration, outer) : outer;
			if (node === 0) continue;
			const id =
				site.type(node) === NodeType.VariableDeclaration
					? 0
					: this.at(Field.id, node);
			const name =
				id !== 0 && site.type(id) === NodeType.Identifier ? site.name(id) : "";
			switch (site.type(node)) {
				case NodeType.TSInterfaceDeclaration: {
					this.ownTypes.add(name);
					const key = this.declaredName(name);
					this.declared.add(key);
					this.interfaces.set(key, [...(this.interfaces.get(key) || []), node]);
					break;
				}
				case NodeType.TSTypeAliasDeclaration:
					this.ownTypes.add(name);
					this.declared.add(this.declaredName(name));
					break;
				case NodeType.TSEnumDeclaration:
					this.declared.add(this.declaredName(name));
					membersOf(site, node, this.enums);
					if (site.flag(Flag.const, node) && this.around.length === 0) {
						this.constants.set(
							name,
							/** @type {Map<string, EnumValue | null>} */ (
								this.enums.get(name)
							)
						);
					}
					this.ownValues.add(name);
					break;
				case NodeType.TSModuleDeclaration: {
					const [head] =
						name === "" && id !== 0 ? this.printer.parts(id) : [name];
					if (!this.namespaces.has(head)) this.namespaces.set(head, new Set());
					const body = this.at(Field.body, node);
					if (body !== 0 && !site.flag(Flag.global, node)) {
						if (this.isInstantiated(node)) this.ownValues.add(head);
						const depth = this.around.length;
						for (const part of this.printer.parts(id)) {
							this.around.push({ name: part });
						}
						this.collect(body);
						this.around.length = depth;
					}
					break;
				}
				default:
					if (name !== "") this.ownValues.add(name);
					for (const declarator of site.type(node) ===
					NodeType.VariableDeclaration
						? this.list(Field.declarations, node)
						: []) {
						for (const bound of this.boundNames(
							this.at(Field.id, declarator)
						)) {
							this.ownValues.add(bound);
						}
					}
			}
		}
	}

	/**
	 * @param {number} node an import
	 * @returns {void}
	 */
	collectImport(node) {
		const { site } = this;
		const request = String(site.value(this.at(Field.source, node)));
		const isType = site.textOf(Part.importKind, node) === "type";
		for (const specifier of this.list(Field.specifiers, node)) {
			const type = site.type(specifier);
			const imported =
				type === NodeType.ImportSpecifier
					? this.moduleName(this.at(Field.imported, specifier))
					: type === NodeType.ImportDefaultSpecifier
						? "default"
						: "*";
			this.imports.set(site.name(this.at(Field.local, specifier)), {
				name: imported,
				request,
				isType:
					isType ||
					(type === NodeType.ImportSpecifier &&
						site.textOf(Part.importKind, specifier) === "type"),
				at: site.start(specifier)
			});
		}
	}

	/**
	 * @returns {Set<string>} each name something in the file declares, its imports left out
	 */
	readBound() {
		const { site } = this;
		/** @type {Set<string>} */
		const bound = new Set();
		const nodes = [this.root];
		for (let node = nodes.pop(); node !== undefined; node = nodes.pop()) {
			const type = site.type(node);
			if (type === NodeType.ImportDeclaration) continue;
			/** @type {number[]} */
			let patterns = [];
			if (FUNCTION_TYPES.has(type) || type === NodeType.FunctionDeclaration) {
				patterns = this.list(Field.params, node);
			} else if (type === NodeType.CatchClause) {
				patterns = [this.at(Field.param, node)];
			}
			if (
				type === NodeType.VariableDeclarator ||
				type === NodeType.FunctionDeclaration ||
				type === NodeType.FunctionExpression ||
				type === NodeType.ClassDeclaration ||
				type === NodeType.ClassExpression
			) {
				patterns = [...patterns, this.at(Field.id, node)];
			}
			for (const pattern of patterns) {
				for (const each of this.boundNames(pattern)) bound.add(each);
			}
			site.pushChildren(node, nodes);
		}
		return bound;
	}

	/**
	 * Strict code knows a class by its own name alone, so each imported under
	 * another is called that, unless the file has another use for it.
	 * @returns {void}
	 */
	nameClasses() {
		/** @type {Set<string> | undefined} */
		let bound;
		for (const [local, { name, request }] of this.imports) {
			if (name === "*") continue;
			const own = this.classNamed(request, name, local);
			if (own === local) continue;
			if (bound === undefined) bound = this.readBound();
			if (!bound.has(local)) this.classNames.set(local, own);
		}
	}

	/**
	 * @param {string} local a name of the file
	 * @returns {string} what strict code calls it
	 */
	ownName(local) {
		return this.classNames.get(local) || local;
	}

	/**
	 * @param {string} request a file
	 * @param {string} name a name it exports
	 * @param {string} local what that would be called here
	 * @returns {string} the class's own name when it is one and the file has no other use for that, else `local`
	 */
	classNamed(request, name, local) {
		const there = this.isStrict ? this.namesOf(request) : null;
		const own = there === null ? undefined : there.classes.get(name);
		if (own === undefined || own === local) return local;
		if (this.names === undefined) this.names = this.readNames();
		return this.names.has(own) ? local : own;
	}

	/**
	 * @param {string} request a file
	 * @param {string} name a name it exports
	 * @param {string} local what that is called here
	 * @returns {boolean} whether it is a class this file has required already, which has one name however often it is imported
	 */
	isTaken(request, name, local) {
		const there = this.namesOf(request);
		if (there === null || there.classes.get(name) !== local) return false;
		if (this.classes.has(local)) return true;
		this.classes.add(local);
		return false;
	}

	/**
	 * @param {number} node a name of an import or export, perhaps a string
	 * @returns {string} it
	 */
	moduleName(node) {
		return this.site.type(node) === NodeType.Identifier
			? this.site.name(node)
			: String(this.site.value(node));
	}

	/**
	 * @param {number} node a pattern
	 * @returns {string[]} the names it binds
	 */
	boundNames(node) {
		const { site } = this;
		if (node === 0) return [];
		switch (site.type(node)) {
			case NodeType.Identifier:
				return [site.name(node)];
			case NodeType.ObjectPattern:
				return this.list(Field.properties, node).flatMap((item) =>
					this.boundNames(
						site.type(item) === NodeType.Property
							? this.at(Field.value, item)
							: item
					)
				);
			case NodeType.ArrayPattern:
				return this.list(Field.elements, node).flatMap((item) =>
					this.boundNames(item)
				);
			case NodeType.AssignmentPattern:
				return this.boundNames(this.at(Field.left, node));
			case NodeType.RestElement:
				return this.boundNames(this.at(Field.argument, node));
			case NodeType.TSParameterProperty:
				return this.boundNames(this.at(Field.parameter, node));
			default:
				return [];
		}
	}

	/**
	 * @param {number} node a namespace
	 * @returns {boolean} whether it has anything that runs
	 */
	isInstantiated(node) {
		const { site } = this;
		if (site.flag(Flag.declare, node)) return false;
		const body = this.at(Field.body, node);
		return (
			body !== 0 &&
			this.list(Field.body, body).some((outer) => {
				const inner =
					site.type(outer) === NodeType.ExportNamedDeclaration
						? this.at(Field.declaration, outer)
						: outer;
				if (inner === 0 || TYPE_STATEMENTS.has(site.type(inner))) return false;
				return site.type(inner) === NodeType.TSModuleDeclaration
					? this.isInstantiated(inner)
					: !this.isAmbient(inner);
			})
		);
	}

	/**
	 * @param {number} node a declaration
	 * @returns {boolean} whether it only says what is there
	 */
	isAmbient(node) {
		const type = this.site.type(node);
		return (
			TYPE_STATEMENTS.has(type) ||
			((type === NodeType.VariableDeclaration ||
				type === NodeType.ClassDeclaration ||
				type === NodeType.FunctionDeclaration ||
				type === NodeType.TSEnumDeclaration ||
				type === NodeType.TSModuleDeclaration) &&
				this.site.flag(Flag.declare, node))
		);
	}

	/**
	 * @param {number} node a node
	 * @returns {void}
	 */
	visitChildren(node) {
		/** @type {number[]} */
		const children = [];
		this.site.pushChildren(node, children);
		for (const child of children.sort(
			(a, b) => this.site.start(a) - this.site.start(b)
		)) {
			this.visit(child);
		}
	}

	/**
	 * Ends a statement: what its type stood between may read on into the next one.
	 * @param {number} node a statement or a field
	 * @returns {void}
	 */
	end(node) {
		const end = this.site.end(node);
		if (this.source[end - 1] !== ";") this.replace(end, end, ";");
	}

	/**
	 * @param {number} node a node of the tree, no type
	 * @returns {void}
	 */
	visit(node) {
		if (node === 0) return;
		const { site } = this;
		const type = site.type(node);
		if (FUNCTION_TYPES.has(type)) return this.visitFunction(node);
		switch (type) {
			case NodeType.Identifier:
				this.visitIdentifier(node);
				return;
			case NodeType.ExpressionStatement: {
				const expression = this.at(Field.expression, node);
				const start = site.start(node);
				if (
					site.type(expression) === NodeType.AssignmentExpression &&
					FUNCTION_TYPES.has(site.type(this.at(Field.right, expression)))
				) {
					this.docPlaces.set(this.at(Field.right, expression), {
						at: start,
						isLine: false
					});
				}
				this.visit(expression);
				this.end(node);
				return;
			}
			case NodeType.ReturnStatement:
			case NodeType.ThrowStatement:
				this.visitChildren(node);
				this.end(node);
				return;
			case NodeType.IfStatement:
				this.visit(this.at(Field.test, node));
				this.visitBody(this.at(Field.consequent, node));
				this.visitBody(this.at(Field.alternate, node));
				return;
			case NodeType.DoWhileStatement:
			case NodeType.WhileStatement:
				this.visitBody(this.at(Field.body, node));
				this.visit(this.at(Field.test, node));
				return;
			case NodeType.ForStatement:
				this.visitHead(this.at(Field.init, node));
				this.visit(this.at(Field.test, node));
				this.visit(this.at(Field.update, node));
				this.visitBody(this.at(Field.body, node));
				return;
			case NodeType.ForInStatement:
			case NodeType.ForOfStatement:
				this.visitHead(this.at(Field.left, node));
				this.visit(this.at(Field.right, node));
				this.visitBody(this.at(Field.body, node));
				return;
			case NodeType.VariableDeclaration:
				this.visitVariables(node, false);
				return;
			case NodeType.CatchClause:
				this.visitPattern(this.at(Field.param, node));
				this.visit(this.at(Field.body, node));
				return;
			case NodeType.ClassDeclaration:
			case NodeType.ClassExpression:
				this.visitClass(node);
				return;
			case NodeType.MemberExpression:
				this.visitMember(node);
				return;
			case NodeType.Property:
				this.visitProperty(node);
				return;
			case NodeType.LabeledStatement:
				this.visitBody(this.at(Field.body, node));
				return;
			case NodeType.BreakStatement:
			case NodeType.ContinueStatement:
			case NodeType.MetaProperty:
				return;
			case NodeType.CallExpression:
			case NodeType.NewExpression:
			case NodeType.TaggedTemplateExpression:
			case NodeType.TSInstantiationExpression:
				this.visitTypeArguments(node);
				for (const field of [
					Field.callee,
					Field.tag,
					Field.quasi,
					Field.expression
				]) {
					this.visit(this.at(field, node));
				}
				for (const argument of this.list(Field.arguments, node)) {
					this.visit(argument);
				}
				return;
			case NodeType.TSAsExpression:
			case NodeType.TSSatisfiesExpression:
			case NodeType.TSTypeAssertion:
				this.visitCast(node);
				return;
			case NodeType.TSNonNullExpression:
				this.visitNonNull(node);
				return;
			case NodeType.ChainExpression: {
				const outer = this.isInChain;
				this.isInChain = true;
				this.visitChildren(node);
				this.isInChain = outer;
				return;
			}
			case NodeType.ImportDeclaration:
				return;
			case NodeType.ExportNamedDeclaration:
				this.visitExport(node);
				return;
			case NodeType.ExportDefaultDeclaration:
				this.visitDefault(node);
				return;
			case NodeType.ExportAllDeclaration:
				this.visitExportAll(node);
				return;
			case NodeType.TSExportAssignment:
				this.replace(
					site.start(node),
					site.start(this.at(Field.expression, node)),
					"module.exports = "
				);
				this.visit(this.at(Field.expression, node));
				this.end(node);
				return;
			case NodeType.TSImportEqualsDeclaration:
				this.visitImportEquals(node);
				return;
			case NodeType.TSInterfaceDeclaration:
				this.visitInterface(node);
				return;
			case NodeType.TSTypeAliasDeclaration:
				this.visitAlias(node);
				return;
			case NodeType.TSDeclareFunction:
				this.noteOverload(node);
				this.erase(node);
				return;
			case NodeType.TSNamespaceExportDeclaration:
				this.erase(node);
				return;
			case NodeType.TSEnumDeclaration:
				this.visitEnum(node, node, false);
				return;
			case NodeType.TSModuleDeclaration:
				this.visitNamespace(node, node, false);
				return;
			case NodeType.BlockStatement:
				this.collectLocals(node);
				this.visitChildren(node);
				return;
			default:
				this.visitChildren(node);
		}
	}

	/**
	 * @param {number} node the statement another one runs, `0` for none
	 * @returns {void}
	 */
	visitBody(node) {
		if (node === 0) return;
		this.visit(node);
		// Where one has to stand, a type leaves an empty one.
		if (this.isAmbient(node)) {
			this.replace(this.site.end(node), this.site.end(node), ";");
		}
	}

	/**
	 * @param {number} node a signature of a function that comes after it
	 * @returns {void}
	 */
	noteOverload(node) {
		const { site } = this;
		if (site.flag(Flag.declare, node)) return;
		const id = this.at(Field.id, node);
		const name = id === 0 ? "" : site.name(id);
		this.overloads.set(name, [
			...(this.overloads.get(name) || []),
			this.doc(["@overload", ...this.functionTags(node)], false)
		]);
	}

	/**
	 * @param {number} block a block of statements
	 * @returns {void}
	 */
	collectLocals(block) {
		const { site } = this;
		for (const node of this.list(Field.body, block)) {
			const type = site.type(node);
			if (type === NodeType.TSInterfaceDeclaration) {
				const name = site.name(this.at(Field.id, node));
				this.ownTypes.add(name);
				this.declared.add(name);
				const known = this.interfaces.get(name) || [];
				if (!known.includes(node)) this.interfaces.set(name, [...known, node]);
			} else if (type === NodeType.TSTypeAliasDeclaration) {
				const name = site.name(this.at(Field.id, node));
				this.ownTypes.add(name);
				this.declared.add(name);
			} else if (type === NodeType.TSEnumDeclaration) {
				this.declared.add(site.name(this.at(Field.id, node)));
				membersOf(site, node, this.enums);
			}
		}
	}

	/**
	 * @param {number} node a node that is only a type, `0` for none
	 * @returns {void}
	 */
	erase(node) {
		if (node !== 0) this.replace(this.site.start(node), this.site.end(node));
	}

	/**
	 * @param {number} node a name read as a value
	 * @returns {void}
	 */
	visitIdentifier(node) {
		const name = this.site.name(node);
		this.valueNames.add(name);
		const imported = this.imports.get(name);
		if (this.classNames.has(name)) {
			this.replace(
				this.site.start(node),
				this.nameEnd(node),
				this.ownName(name)
			);
		}
		if (this.isStrict && imported !== undefined && imported.name === "*") {
			this.refuse(
				"typescript-syntax",
				this.site.start(node),
				`\`${name}\` is a whole module, which strict code reads only members of: \`${name}.member\``
			);
		}
	}

	/**
	 * @param {number} node a member of a value
	 * @returns {void}
	 */
	visitMember(node) {
		const { site } = this;
		const object = this.at(Field.object, node);
		const property = this.at(Field.property, node);
		const isComputed = site.flag(Flag.computed, node);
		if (
			this.isStrict &&
			!isComputed &&
			site.type(object) === NodeType.Identifier
		) {
			const name = site.name(object);
			const member = site.name(property);
			const constant = this.constantOf(name, member);
			if (constant !== null) {
				this.replace(
					site.start(node),
					site.end(node),
					typeof constant === "string" || constant >= 0
						? literalOf(constant)
						: `(${literalOf(constant)})`
				);
				return;
			}
			const imported = this.imports.get(name);
			if (imported !== undefined && imported.name === "*") {
				// Strict code has no object for a module: each member is imported by itself.
				const use = `${name}.${member}`;
				const known = this.wholeUses.get(use);
				const local =
					known === undefined
						? this.localOf(name, member, imported.request)
						: known.local;
				if (known === undefined) {
					const at = site.start(node);
					this.wholeUses.set(use, { name, member, local, at });
				}
				this.replace(site.start(node), site.end(node), local);
				return;
			}
		}
		this.visit(object);
		if (isComputed) this.visit(property);
	}

	/**
	 * @param {string} name what may be a `const enum`
	 * @param {string} member a member of it
	 * @returns {EnumValue | null} its value, which TypeScript writes in its place, `null` for none
	 */
	constantOf(name, member) {
		const imported = this.imports.get(name);
		const there =
			imported === undefined ? null : this.namesOf(imported.request);
		const members =
			imported === undefined
				? this.constants.get(name)
				: there === null
					? undefined
					: there.constants.get(imported.name);
		const value = members === undefined ? undefined : members.get(member);
		return value === undefined ? null : value;
	}

	/**
	 * Strict code knows a class by its own name alone, so a member keeps that where it can.
	 * @param {string} name the local name of an `import * as`
	 * @param {string} member a member of it
	 * @param {string} request the file it names
	 * @returns {string} the name the member is imported by
	 */
	localOf(name, member, request) {
		const stem = request.replace(/\.[cm]?[jt]s$/, "");
		for (const [local, imported] of this.imports) {
			if (
				imported.name === member &&
				imported.request.replace(/\.[cm]?[jt]s$/, "") === stem &&
				!this.ownValues.has(local)
			) {
				this.valueNames.add(local);
				return local;
			}
		}
		const own = this.classNamed(request, member, "");
		if (own !== "") return own;
		if (this.names === undefined) this.names = this.readNames();
		return this.names.has(member) || member === "default"
			? `${name}$${member}`
			: member;
	}

	/**
	 * @returns {Set<string>} every name in the file but those read off a value
	 */
	readNames() {
		const { site } = this;
		/** @type {Set<string>} */
		const names = new Set();
		const nodes = [this.root];
		for (let node = nodes.pop(); node !== undefined; node = nodes.pop()) {
			if (site.type(node) === NodeType.ImportDeclaration) continue;
			if (site.type(node) === NodeType.Identifier) names.add(site.name(node));
			if (
				site.type(node) === NodeType.MemberExpression &&
				!site.flag(Flag.computed, node)
			) {
				nodes.push(this.at(Field.object, node));
			} else {
				site.pushChildren(node, nodes);
			}
		}
		return names;
	}

	/**
	 * @param {number} node a property of an object literal
	 * @returns {void}
	 */
	visitProperty(node) {
		const { site } = this;
		const value = this.at(Field.value, node);
		if (site.flag(Flag.computed, node)) this.visit(this.at(Field.key, node));
		if (FUNCTION_TYPES.has(site.type(value))) {
			this.docPlaces.set(value, { at: site.start(node), isLine: true });
		}
		const imported = site.flag(Flag.shorthand, node)
			? this.imports.get(site.name(this.at(Field.key, node)))
			: undefined;
		if (imported === undefined) {
			this.visit(value);
			return;
		}
		const name = site.name(value);
		this.valueNames.add(name);
		if (this.classNames.has(name)) {
			this.replace(
				site.start(node),
				site.end(node),
				`${name}: ${this.ownName(name)}`
			);
		}
	}

	/**
	 * What a call is given in `<…>` goes; strict code casts `new Stack<number>()`
	 * to that `Stack<number>`, as no argument may tell which it is.
	 * @param {number} node a call, a `new` or a tagged template
	 * @returns {void}
	 */
	visitTypeArguments(node) {
		const { site } = this;
		const given = this.at(Field.typeArguments, node);
		if (given === 0) return;
		const callee =
			site.type(node) === NodeType.NewExpression
				? this.at(Field.callee, node)
				: 0;
		if (
			this.isStrict &&
			callee !== 0 &&
			site.type(callee) === NodeType.Identifier &&
			!BUILT_IN_GENERICS.has(site.name(callee))
		) {
			const type = `${this.ownName(site.name(callee))}${this.printer.args(node)}`;
			this.replace(
				site.start(node),
				site.start(node),
				`${this.doc([`@type {${type}}`], true)}(`
			);
			this.replace(site.end(node), site.end(node), ")");
		}
		this.erase(given);
	}

	/**
	 * @param {number} node an `as`, a `satisfies` or a `<T>` before a value
	 * @returns {void}
	 */
	visitCast(node) {
		const { site } = this;
		const start = site.start(node);
		const end = site.end(node);
		const expression = this.at(Field.expression, node);
		const target = this.at(Field.typeAnnotation, node);
		const type = site.type(node);
		if (this.satisfied.has(node)) {
			this.visit(expression);
			this.replace(this.find(site.end(expression), "satisfies", end), end);
			return;
		}
		const isConst =
			site.type(target) === NodeType.TSTypeReference &&
			this.printer.text(target) === "const";
		const written = isConst ? "const" : this.printer.print(target);
		const tag = type === NodeType.TSSatisfiesExpression ? "satisfies" : "type";
		// No line may end after `return`, so the comment has none.
		const from =
			type === NodeType.TSTypeAssertion
				? this.skip(this.find(site.end(target), ">", end) + 1)
				: start;
		// Its own parentheses are those of a cast.
		const isWrapped =
			this.source[from] === "(" &&
			this.skip(from + 1) === site.start(expression) &&
			this.source[this.skip(site.end(expression))] === ")";
		const [open, close] = isWrapped ? ["", ""] : ["(", ")"];
		const cast = `${this.doc([`@${tag} {${written}}`], true)}${open}`;
		if (type === NodeType.TSTypeAssertion) {
			this.replace(start, from, cast);
			this.visit(expression);
			this.replace(end, end, close);
			return;
		}
		this.replace(start, start, cast);
		this.visit(expression);
		const word = this.find(
			site.end(expression),
			type === NodeType.TSAsExpression ? "as" : "satisfies",
			end
		);
		this.replace(word, end, close);
	}

	/**
	 * @param {number} node a value with a `!`
	 * @returns {void}
	 */
	visitNonNull(node) {
		const { site } = this;
		const end = site.end(node);
		const expression = this.at(Field.expression, node);
		// In a chain, parentheses would end what `?.` leaves out.
		if (!this.isStrict || this.isInChain) {
			this.visit(expression);
			this.replace(end - 1, end);
			return;
		}
		// The checker knows which type that is: this only says to leave `undefined` out.
		this.replace(
			site.start(node),
			site.start(node),
			"/** @type {NonNullable} */ ("
		);
		this.visit(expression);
		this.replace(end - 1, end, ")");
	}

	/**
	 * @param {number} node what a loop declares or writes to
	 * @returns {void}
	 */
	visitHead(node) {
		if (this.site.type(node) === NodeType.VariableDeclaration) {
			this.visitVariables(node, true);
		} else {
			this.visit(node);
		}
	}

	/**
	 * @param {number} node a declaration of variables
	 * @param {boolean} isHead whether it is a loop's
	 * @returns {string[]} the names it declares
	 */
	visitVariables(node, isHead) {
		const { site } = this;
		const known = this.docPlaces.get(node);
		const start = known === undefined ? site.start(node) : known.at;
		if (site.flag(Flag.declare, node)) {
			this.erase(node);
			return [];
		}
		const declarators = this.list(Field.declarations, node);
		const typed = declarators.filter(
			(declarator) =>
				this.at(Field.typeAnnotation, this.at(Field.id, declarator)) !== 0
		);
		const isSplit =
			!isHead &&
			declarators.length > 1 &&
			(typed.length > 0 ||
				declarators.some((declarator) =>
					FUNCTION_TYPES.has(site.type(this.at(Field.init, declarator)))
				));
		if (isHead && declarators.length > 1 && typed.length > 1) {
			const [first] = typed.map((declarator) =>
				this.printer.print(
					this.at(Field.typeAnnotation, this.at(Field.id, declarator))
				)
			);
			for (const declarator of typed) {
				const id = this.at(Field.id, declarator);
				if (
					this.isStrict &&
					this.printer.print(this.at(Field.typeAnnotation, id)) !== first
				) {
					this.refuse(
						"typescript-type",
						site.start(id),
						"the variables of one loop share a type: declare this one before it"
					);
				}
			}
		}
		const kind = String(site.textOf(Part.kind, node));
		for (const [i, declarator] of declarators.entries()) {
			const id = this.at(Field.id, declarator);
			const init = this.at(Field.init, declarator);
			const annotation = this.at(Field.typeAnnotation, id);
			let place = start;
			if (isSplit && i > 0) {
				const previous = site.end(declarators[i - 1]);
				place = site.start(declarator);
				this.replace(previous, place, "; ");
			}
			const isFunction = FUNCTION_TYPES.has(site.type(init));
			const signatures = isFunction ? this.signaturesOf(annotation) : [];
			if (signatures.length > 1 && !isHead) {
				for (const signature of signatures) {
					const tags = ["@overload", ...this.functionTags(signature)];
					this.replace(place, place, this.doc(tags, false));
				}
				this.docPlaces.set(init, { at: place, isLine: false });
			} else if (
				annotation !== 0 &&
				!(isFunction && this.isTyped(init)) &&
				(!isHead || declarator === typed[0])
			) {
				this.replace(
					place,
					place,
					this.doc([`@type {${this.type(annotation, site.start(id))}}`], isHead)
				);
				this.docPlaces.set(init, { at: -1, isLine: false });
			} else if (isFunction && !isHead) {
				this.docPlaces.set(init, { at: place, isLine: false });
			} else if (
				!isHead &&
				site.type(init) === NodeType.TSSatisfiesExpression
			) {
				// JSDoc says it of the variable, which it marks: `@satisfies {Mutable<T>}`.
				const tag = `@satisfies {${this.printer.print(this.at(Field.typeAnnotation, init))}}`;
				this.replace(place, place, this.doc([tag], false));
				this.satisfied.add(init);
			}
			if (isFunction && !isHead) this.writeFunctionDoc(init);
			if (isSplit && i > 0) this.replace(place, place, `${kind} `);
			this.visitPattern(id);
			this.visit(init);
		}
		if (!isHead) this.end(node);
		return declarators.flatMap((declarator) =>
			this.boundNames(this.at(Field.id, declarator))
		);
	}

	/**
	 * @param {number} annotation the type of a variable, `0` for none
	 * @returns {number[]} the calls an object type of only those takes, `{ (a: A): B; (c: C): D }`
	 */
	signaturesOf(annotation) {
		const { site } = this;
		const type =
			annotation === 0 ? 0 : this.at(Field.typeAnnotation, annotation);
		if (type === 0 || site.type(type) !== NodeType.TSTypeLiteral) return [];
		const members = this.list(Field.members, type);
		return members.every(
			(member) => site.type(member) === NodeType.TSCallSignatureDeclaration
		)
			? members
			: [];
	}

	/**
	 * @param {number} fn a function
	 * @returns {boolean} whether it says itself what it takes and returns
	 */
	isTyped(fn) {
		const { site } = this;
		return (
			this.at(Field.returnType, fn) !== 0 &&
			this.list(Field.params, fn).every((written) => {
				const parameter =
					site.type(written) === NodeType.AssignmentPattern
						? this.at(Field.left, written)
						: written;
				return this.at(Field.typeAnnotation, parameter) !== 0;
			})
		);
	}

	/**
	 * Leaves of a pattern, or of a parameter, what binds.
	 * @param {number} node it
	 * @returns {void}
	 */
	visitPattern(node) {
		if (node === 0) return;
		const { site } = this;
		const annotation = this.at(Field.typeAnnotation, node);
		switch (site.type(node)) {
			case NodeType.Identifier:
				if (this.nameEnd(node) < site.end(node)) {
					this.replace(this.nameEnd(node), site.end(node));
				}
				return;
			case NodeType.TSParameterProperty: {
				const parameter = this.at(Field.parameter, node);
				this.replace(site.start(node), site.start(parameter));
				this.visitPattern(parameter);
				return;
			}
			case NodeType.AssignmentPattern:
				this.visitPattern(this.at(Field.left, node));
				this.visit(this.at(Field.right, node));
				return;
			case NodeType.RestElement:
				this.visitPattern(this.at(Field.argument, node));
				this.erase(annotation);
				return;
			case NodeType.ObjectPattern:
				for (const item of this.list(Field.properties, node)) {
					if (site.type(item) !== NodeType.Property) {
						this.visitPattern(item);
						continue;
					}
					if (site.flag(Flag.computed, item)) {
						this.visit(this.at(Field.key, item));
					}
					this.visitPattern(this.at(Field.value, item));
				}
				break;
			case NodeType.ArrayPattern:
				for (const item of this.list(Field.elements, node)) {
					this.visitPattern(item);
				}
				break;
			default:
				this.visit(node);
				return;
		}
		if (annotation === 0 && !site.flag(Flag.optional, node)) return;
		const isObject = site.type(node) === NodeType.ObjectPattern;
		const items = this.list(
			isObject ? Field.properties : Field.elements,
			node
		).filter((item) => item !== 0);
		const last = items[items.length - 1];
		const close = this.find(
			last === undefined ? site.start(node) + 1 : site.end(last),
			isObject ? "}" : "]",
			site.end(node)
		);
		this.replace(close + 1, site.end(node));
	}

	/**
	 * @param {number} fn a function, or a signature of one
	 * @returns {string[]} the tags that say what it takes and returns
	 */
	functionTags(fn) {
		const { site } = this;
		const tags = this.templateTags(fn);
		for (const [i, outer] of this.list(Field.params, fn).entries()) {
			const written =
				site.type(outer) === NodeType.TSParameterProperty
					? this.at(Field.parameter, outer)
					: outer;
			const isDefault = site.type(written) === NodeType.AssignmentPattern;
			const parameter = isDefault ? this.at(Field.left, written) : written;
			const annotation = this.at(Field.typeAnnotation, parameter);
			const isRest = site.type(parameter) === NodeType.RestElement;
			const named = isRest ? this.at(Field.argument, parameter) : parameter;
			const isNamed = site.type(named) === NodeType.Identifier;
			const name = isNamed ? site.name(named) : `parameter${i}`;
			const type =
				annotation !== 0
					? this.type(annotation, site.start(named))
					: isDefault && isNamed
						? this.literalType(this.at(Field.right, written))
						: "";
			if (type === "") continue;
			if (isNamed && name === "this") {
				tags.push(`@this {${type}}`);
			} else if (isRest) {
				tags.push(`@param {...${this.elementType(annotation, type)}} ${name}`);
			} else {
				const isOptional = isDefault || site.flag(Flag.optional, parameter);
				tags.push(`@param {${isOptional ? leftOut(type) : type}} ${name}`);
			}
		}
		const returns = this.at(Field.returnType, fn);
		if (returns !== 0) {
			tags.push(`@returns {${this.type(returns, site.start(fn))}}`);
		}
		return tags;
	}

	/**
	 * @param {number} node the default of a parameter that has no type of its own
	 * @returns {string} the one TypeScript gives it for a literal, `""` for any other
	 */
	literalType(node) {
		const { site } = this;
		const value =
			site.type(node) === NodeType.UnaryExpression
				? this.at(Field.argument, node)
				: node;
		if (site.type(value) !== NodeType.Literal) return "";
		const type = typeof site.value(value);
		return type === "number" ||
			(value === node && (type === "string" || type === "boolean"))
			? type
			: "";
	}

	/**
	 * @param {number} annotation the type of a rest parameter
	 * @param {string} type it, printed
	 * @returns {string} the type of each argument, which JSDoc writes
	 */
	elementType(annotation, type) {
		const { site } = this;
		let node = this.at(Field.typeAnnotation, annotation);
		if (
			site.type(node) === NodeType.TSTypeOperator &&
			site.textOf(Part.operator, node) === "readonly"
		) {
			node = this.at(Field.typeAnnotation, node);
		}
		if (site.type(node) === NodeType.TSArrayType) {
			return this.printer.print(this.at(Field.elementType, node));
		}
		if (
			site.type(node) === NodeType.TSTypeReference &&
			/^(?:Readonly)?Array$/.test(
				this.printer.text(this.at(Field.typeName, node))
			)
		) {
			const args = this.at(Field.typeArguments, node);
			if (args !== 0) return this.printer.print(this.at(Field.params, args));
		}
		return `${type}[number]`;
	}

	/**
	 * @param {number} node what declares type parameters
	 * @returns {string[]} a tag for each
	 */
	templateTags(node) {
		const declared = this.at(Field.typeParameters, node);
		if (declared === 0) return [];
		return this.list(Field.params, declared).map((parameter) => {
			const name = this.printer.text(this.at(Field.name, parameter));
			const constraint = this.at(Field.constraint, parameter);
			const otherwise = this.at(Field.default, parameter);
			// Strict code reads the default, or else the bound.
			const bound =
				constraint === 0 ||
				(this.isStrict &&
					(otherwise !== 0 || this.printer.inexpressible(constraint) !== null))
					? ""
					: `{${this.printer.print(constraint)}} `;
			return `@template ${bound}${
				otherwise === 0 ? name : `[${name}=${this.printer.print(otherwise)}]`
			}`;
		});
	}

	/**
	 * @param {number} fn a function
	 * @returns {void}
	 */
	writeFunctionDoc(fn) {
		const place = this.docPlaces.get(fn);
		if (place === undefined) return;
		this.docPlaces.set(fn, { ...place, at: -1 });
		if (place.at === -1) return;
		const tags = this.functionTags(fn);
		const id = this.at(Field.id, fn);
		const name = id === 0 ? "" : this.site.name(id);
		const overloads =
			this.site.type(fn) === NodeType.FunctionDeclaration
				? this.overloads.get(name) || []
				: [];
		if (overloads.length > 0) this.overloads.delete(name);
		this.replace(
			place.at,
			place.at,
			...overloads,
			this.doc(tags, place.isLine)
		);
	}

	/**
	 * @param {number} node a function
	 * @returns {void}
	 */
	visitFunction(node) {
		const { site } = this;
		const type = site.type(node);
		if (!this.docPlaces.has(node)) {
			this.docPlaces.set(node, {
				at: site.start(node),
				isLine: type !== NodeType.FunctionDeclaration
			});
		}
		this.writeFunctionDoc(node);
		const templates = this.at(Field.typeParameters, node);
		if (templates !== 0) {
			// Nor may a line end after `async` or `return`.
			this.replace(site.start(templates), this.skip(site.end(templates)));
		}
		const params = this.list(Field.params, node);
		for (const [i, parameter] of params.entries()) {
			if (
				i === 0 &&
				site.type(parameter) === NodeType.Identifier &&
				site.name(parameter) === "this"
			) {
				const comma = this.skip(site.end(parameter));
				this.replace(
					site.start(parameter),
					this.source[comma] === "," ? comma + 1 : site.end(parameter)
				);
				continue;
			}
			this.visitPattern(parameter);
		}
		const returns = this.at(Field.returnType, node);
		if (returns !== 0) {
			// No line may end before the arrow.
			let start = site.start(returns);
			while (this.source[start - 1].trim() === "") start--;
			this.replace(
				start,
				type === NodeType.ArrowFunctionExpression
					? this.skip(site.end(returns))
					: site.end(returns),
				" "
			);
		}
		const body = this.at(Field.body, node);
		this.visit(body);
	}

	/**
	 * @param {number} start where a declaration starts
	 * @param {number} end where its name does, or `class`
	 * @returns {void}
	 */
	dropModifiers(start, end) {
		for (let at = this.skip(start); at < end; at = this.skip(at)) {
			const word = this.wordAt(at);
			if (word === "") {
				at++;
				continue;
			}
			if (!MODIFIERS_KEPT.has(word)) {
				this.replace(at, this.skip(at + word.length));
			}
			at += word.length;
		}
	}

	/**
	 * @param {number} node a class
	 * @returns {void}
	 */
	visitClass(node) {
		const { site } = this;
		const start = site.start(node);
		if (site.flag(Flag.declare, node)) {
			this.erase(node);
			return;
		}
		const id = this.at(Field.id, node);
		const outerName = this.className;
		this.className = id === 0 ? "" : site.name(id);
		this.printer.names.self = this.isStrict ? this.className : "";
		const superClass = this.at(Field.superClass, node);
		const superArgs = this.at(Field.superTypeArguments, node);
		const interfaces = this.list(Field.implements, node);
		const body = this.at(Field.body, node);
		const tags = this.templateTags(node);
		if (superArgs !== 0 && site.type(superClass) === NodeType.Identifier) {
			tags.push(
				`@extends {${this.ownName(site.name(superClass))}${this.printer.args(node, Field.superTypeArguments)}}`
			);
		}
		for (const item of interfaces) {
			tags.push(`@implements {${this.printer.print(item)}}`);
		}
		if (site.type(node) === NodeType.ClassDeclaration) {
			const place = this.docPlaces.get(node);
			const at = place === undefined ? start : place.at;
			this.replace(at, at, this.doc(tags, false));
		}
		this.dropModifiers(start, this.find(start, "class", site.start(body)));
		this.erase(this.at(Field.typeParameters, node));
		this.visit(superClass);
		this.erase(superArgs);
		if (interfaces.length > 0) {
			const word = this.find(
				superArgs !== 0
					? site.end(superArgs)
					: superClass !== 0
						? site.end(superClass)
						: this.find(start, "class", site.start(body)) + 5,
				"implements",
				site.start(body)
			);
			this.replace(word, site.end(interfaces[interfaces.length - 1]));
		}
		this.visitClassBody(node, body, superClass !== 0);
		this.className = outerName;
		this.printer.names.self = this.isStrict ? outerName : "";
	}

	/**
	 * @param {number} node a class
	 * @param {number} body its body
	 * @param {boolean} isDerived whether it extends another
	 * @returns {void}
	 */
	visitClassBody(node, body, isDerived) {
		const { site } = this;
		const members = this.list(Field.body, body);
		const constructor = members.find(
			(member) =>
				site.type(member) === NodeType.MethodDefinition &&
				site.textOf(Part.kind, member) === "constructor" &&
				this.at(Field.body, this.at(Field.value, member)) !== 0
		);
		const fn =
			constructor === undefined ? 0 : this.at(Field.value, constructor);
		/** @type {number[]} */
		const properties =
			fn === 0
				? []
				: this.list(Field.params, fn).filter(
						(parameter) => site.type(parameter) === NodeType.TSParameterProperty
					);
		/** @type {Piece[]} what the strict mode's constructor writes first */
		const writes = [];
		if (!this.isStrict && properties.length > 0) {
			const names = properties.flatMap((parameter) =>
				this.boundNames(parameter)
			);
			this.replace(
				site.start(body) + 1,
				site.start(body) + 1,
				names.map((name) => ` ${name};`).join("")
			);
		}
		for (const parameter of properties) {
			const inner = this.at(Field.parameter, parameter);
			const named =
				site.type(inner) === NodeType.AssignmentPattern
					? this.at(Field.left, inner)
					: inner;
			const annotation = this.at(Field.typeAnnotation, named);
			const name = site.name(named);
			const tag =
				annotation === 0
					? ""
					: this.doc([`@type {${this.printer.print(annotation)}}`], true);
			writes.push({
				text: `\n${tag}this.${name} = ${name};`,
				at: site.start(named)
			});
		}
		/** @type {string[]} */
		let overloads = [];
		for (const member of members) {
			const type = site.type(member);
			const value =
				type === NodeType.StaticBlock ? 0 : this.at(Field.value, member);
			const start = site.start(member);
			if (type === NodeType.StaticBlock) {
				this.visitChildren(member);
			} else if (
				type === NodeType.TSIndexSignature ||
				type === NodeType.TSAbstractPropertyDefinition ||
				(type === NodeType.PropertyDefinition &&
					site.flag(Flag.declare, member))
			) {
				this.erase(member);
			} else if (type === NodeType.TSAbstractMethodDefinition) {
				this.visitAbstract(member, value);
			} else if (type === NodeType.PropertyDefinition) {
				if (this.isStrict && !site.flag(Flag.static, member)) {
					writes.push(...this.moveField(member, fn));
				} else {
					this.visitField(member);
				}
			} else if (site.type(value) === NodeType.TSEmptyBodyFunctionExpression) {
				overloads.push(
					this.doc(["@overload", ...this.functionTags(value)], false)
				);
				this.erase(member);
			} else {
				this.docPlaces.set(value, { at: start, isLine: false });
				for (const doc of overloads) this.replace(start, start, doc);
				overloads = [];
				this.writeFunctionDoc(value);
				this.visitKey(member);
				this.visit(value);
			}
		}
		if (writes.length === 0) return;
		if (fn === 0) {
			if (isDerived) {
				this.refuse(
					"typescript-syntax",
					site.start(node),
					"a strict class with fields that extends another needs its constructor written"
				);
				return;
			}
			const at = site.start(body) + 1;
			this.replace(at, at, "\nconstructor() {", ...writes, "\n}\n");
			return;
		}
		const block = this.at(Field.body, fn);
		let at = site.start(block) + 1;
		for (const statement of isDerived ? this.list(Field.body, block) : []) {
			const call =
				site.type(statement) === NodeType.ExpressionStatement
					? this.at(Field.expression, statement)
					: 0;
			if (
				call !== 0 &&
				site.type(call) === NodeType.CallExpression &&
				site.type(this.at(Field.callee, call)) === NodeType.Super
			) {
				at = site.end(statement);
			}
		}
		this.replace(at, at, ...writes);
	}

	/**
	 * @param {number} member a member of a class
	 * @returns {void}
	 */
	visitKey(member) {
		const { site } = this;
		const key = this.at(Field.key, member);
		this.dropModifiers(
			site.start(member),
			site.flag(Flag.computed, member)
				? this.find(site.start(member), "[", site.start(key))
				: site.start(key)
		);
		if (site.flag(Flag.computed, member)) this.visit(key);
		if (
			site.flag(Flag.optional, member) &&
			site.type(member) === NodeType.MethodDefinition
		) {
			const mark = this.find(site.end(key), "?", site.end(member));
			this.replace(mark, mark + 1);
		}
	}

	/**
	 * @param {number} member an abstract method
	 * @param {number} value its signature
	 * @returns {void}
	 */
	visitAbstract(member, value) {
		const { site } = this;
		if (!this.isStrict) {
			this.erase(member);
			return;
		}
		// Strict code calls what a class has: this one no instance is without.
		const names = this.list(Field.params, value).map((parameter, i) =>
			site.type(parameter) === NodeType.Identifier
				? site.name(parameter)
				: `parameter${i}`
		);
		const name = this.printer.text(this.at(Field.key, member));
		this.replace(
			site.start(member),
			site.end(member),
			this.doc(this.functionTags(value), false),
			{
				text: name,
				at: site.start(this.at(Field.key, member))
			},
			`(${names.join(", ")}) { throw new Error(${JSON.stringify(
				`${this.className}.${name} is abstract`
			)}); }`
		);
	}

	/**
	 * @param {number} member a field of a class
	 * @returns {number} where its initializer starts, `-1` for none
	 */
	initializerOf(member) {
		const { site } = this;
		const value = this.at(Field.value, member);
		if (value === 0) return -1;
		const annotation = this.at(Field.typeAnnotation, member);
		const from = site.end(
			annotation === 0 ? this.at(Field.key, member) : annotation
		);
		return this.skip(this.find(from, "=", site.start(value)) + 1);
	}

	/**
	 * @param {number} member a field of a class that stays one
	 * @returns {void}
	 */
	visitField(member) {
		const { site } = this;
		const start = site.start(member);
		const key = this.at(Field.key, member);
		const value = this.at(Field.value, member);
		const annotation = this.at(Field.typeAnnotation, member);
		if (this.isStrict) {
			this.refuse(
				"typescript-syntax",
				site.start(key),
				"strict classes have no static fields: make it a `const` of the module"
			);
		}
		if (annotation !== 0) {
			const type = this.printer.print(annotation, 0);
			this.replace(
				start,
				start,
				this.doc(
					[
						`@type {${
							site.flag(Flag.optional, member) ? `(${type}) | undefined` : type
						}}`
					],
					false
				)
			);
		} else if (FUNCTION_TYPES.has(site.type(value))) {
			this.docPlaces.set(value, { at: start, isLine: false });
			this.writeFunctionDoc(value);
		}
		this.visitKey(member);
		const from =
			this.skip(site.end(key)) + (site.flag(Flag.computed, member) ? 1 : 0);
		const initializer = this.initializerOf(member);
		if (initializer !== -1) {
			this.replace(from, initializer, " = ");
			this.visit(value);
		} else if (annotation !== 0) {
			this.replace(from, site.end(annotation));
		} else if (site.flag(Flag.optional, member)) {
			this.replace(from, from + 1);
		}
		this.end(member);
	}

	/**
	 * Makes a field a write of the constructor, which is all strict classes have.
	 * @param {number} member a field of a class
	 * @param {number} fn the constructor, `0` for none
	 * @returns {Piece[]} what the constructor does for it first
	 */
	moveField(member, fn) {
		const { site } = this;
		const key = this.at(Field.key, member);
		const value = this.at(Field.value, member);
		const annotation = this.at(Field.typeAnnotation, member);
		const at = site.start(key);
		this.replace(site.start(member), site.end(member));
		if (
			site.type(key) !== NodeType.Identifier ||
			site.flag(Flag.computed, member)
		) {
			this.refuse(
				"typescript-syntax",
				at,
				"a field of a strict class has a plain name"
			);
			return [];
		}
		const name = site.name(key);
		const isOptional = site.flag(Flag.optional, member);
		const printed = annotation === 0 ? "" : this.type(annotation, at);
		const doc =
			annotation === 0
				? ""
				: this.doc(
						[`@type {${isOptional ? `(${printed}) | undefined` : printed}}`],
						true
					);
		if (value !== 0) {
			this.checkInitializer(member, fn);
			const place = this.initializerOf(member);
			this.visit(value);
			const end = site.end(member);
			return [
				{ text: `\n${doc}this.${name} = `, at },
				[place, this.source[end - 1] === ";" ? end - 1 : end],
				";"
			];
		}
		// What the constructor writes there first says the field's type.
		for (const statement of fn === 0
			? []
			: this.list(Field.body, this.at(Field.body, fn))) {
			const write =
				site.type(statement) === NodeType.ExpressionStatement
					? this.at(Field.expression, statement)
					: 0;
			if (write === 0 || site.type(write) !== NodeType.AssignmentExpression) {
				continue;
			}
			const left = this.at(Field.left, write);
			if (
				site.type(left) === NodeType.MemberExpression &&
				!site.flag(Flag.computed, left) &&
				site.type(this.at(Field.object, left)) === NodeType.ThisExpression &&
				site.name(this.at(Field.property, left)) === name
			) {
				this.replace(site.start(statement), site.start(statement), doc);
				return [];
			}
		}
		if (isOptional) {
			return [{ text: `\n${doc}this.${name} = undefined;`, at }];
		}
		this.refuse(
			"typescript-syntax",
			at,
			`\`${name}\` is given no value: give it one here, or by a statement of its own in the constructor`
		);
		return [];
	}

	/**
	 * In the constructor, a name its parameters or variables have is theirs.
	 * @param {number} member a field with a value
	 * @param {number} fn the constructor, `0` for none
	 * @returns {void}
	 */
	checkInitializer(member, fn) {
		if (fn === 0) return;
		const { site } = this;
		const bound = new Set(
			this.list(Field.params, fn).flatMap((parameter) =>
				this.boundNames(parameter)
			)
		);
		for (const statement of this.list(Field.body, this.at(Field.body, fn))) {
			if (site.type(statement) !== NodeType.VariableDeclaration) continue;
			for (const declarator of this.list(Field.declarations, statement)) {
				for (const name of this.boundNames(this.at(Field.id, declarator))) {
					bound.add(name);
				}
			}
		}
		const nodes = [this.at(Field.value, member)];
		for (let node = nodes.pop(); node !== undefined; node = nodes.pop()) {
			if (
				site.type(node) === NodeType.Identifier &&
				bound.has(site.name(node))
			) {
				this.refuse(
					"typescript-syntax",
					site.start(node),
					`\`${site.name(node)}\` is also a name of the constructor, where strict code writes this field: rename one`
				);
			}
			if (
				site.type(node) === NodeType.MemberExpression &&
				!site.flag(Flag.computed, node)
			) {
				nodes.push(this.at(Field.object, node));
			} else {
				site.pushChildren(node, nodes);
			}
		}
	}

	/**
	 * @param {string} name a type's name
	 * @param {string[]} templates its type parameters' tags
	 * @param {number[]} members its members
	 * @returns {string} the JSDoc declaring it
	 */
	objectTypedef(name, templates, members) {
		const read = members.map((member) => this.printer.member(member));
		if (
			members.length === 0 ||
			read.some((member) => member === null || !member.isPlain)
		) {
			return this.doc(
				[
					...templates,
					`@typedef {${this.printer.objectType(members)}} ${name}`
				],
				false
			);
		}
		return this.doc(
			[
				...templates,
				`@typedef {object} ${name}`,
				...read.map((member) => {
					const { key, optional, type } =
						/** @type {NonNullable<typeof member>} */ (member);
					return `@property {${optional ? leftOut(type) : type}} ${key}`;
				})
			],
			false
		);
	}

	/**
	 * @param {number} node an interface
	 * @returns {void}
	 */
	visitInterface(node) {
		const { site } = this;
		const name = this.declaredName(site.name(this.at(Field.id, node)));
		const all = this.interfaces.get(name) || [node];
		if (all[0] !== node) {
			this.erase(node);
			return;
		}
		const members = all.flatMap((item) =>
			this.list(Field.body, this.at(Field.body, item))
		);
		const bases = all.flatMap((item) => this.list(Field.extends, item));
		const templates = this.templateTags(node);
		const text =
			bases.length === 0
				? this.objectTypedef(name, templates, members)
				: this.doc(
						[
							...templates,
							`@typedef {${[
								...bases.map((base) => this.printer.print(base)),
								...(members.length === 0
									? []
									: [this.printer.objectType(members)])
							].join(" & ")}} ${name}`
						],
						false
					);
		this.replace(site.start(node), site.end(node), text);
	}

	/**
	 * @param {number} node a type alias
	 * @returns {void}
	 */
	visitAlias(node) {
		const { site } = this;
		const name = this.declaredName(site.name(this.at(Field.id, node)));
		const type = this.at(Field.typeAnnotation, node);
		const templates = this.templateTags(node);
		this.replace(
			site.start(node),
			site.end(node),
			site.type(type) === NodeType.TSTypeLiteral
				? this.objectTypedef(name, templates, this.list(Field.members, type))
				: this.doc(
						[...templates, `@typedef {${this.printer.print(type)}} ${name}`],
						false
					)
		);
	}

	/**
	 * @param {number} node an enum
	 * @param {number} outer it, or the `export` around it
	 * @param {boolean} isExported whether it is exported from the module
	 * @returns {void}
	 */
	visitEnum(node, outer, isExported) {
		const { site } = this;
		const start = site.start(outer);
		const end = site.end(outer);
		const id = this.at(Field.id, node);
		const name = site.name(id);
		/** @type {KnownEnums} */
		const known = new Map(this.enums);
		known.delete(name);
		const members = membersOf(site, node, known);
		const type = typeOfMembers(members, this.isStrict);
		const isAmbient = site.flag(Flag.declare, node);
		if (type === null) {
			this.refuse(
				"typescript-type",
				site.start(id),
				`\`${name}\` mixes numbers and strings, which no strict type holds: make two enums of it`
			);
		}
		const doc = this.doc(
			[`@typedef {${type || "never"}} ${this.declaredName(name)}`],
			false
		);
		if (isAmbient) {
			this.replace(start, end, doc);
			return;
		}
		if (this.isStrict) {
			if (isExported) {
				this.exports.push({ name, local: name, at: site.start(id) });
			}
			this.replace(
				start,
				end,
				doc,
				"const ",
				{ text: name, at: site.start(id) },
				" = { ",
				...this.enumEntries(members),
				" };"
			);
			return;
		}
		const isFirst = this.declareOnce(node, name);
		const isWhole =
			isFirst &&
			!this.isMerged(node, name) &&
			members.every(({ value }) => value !== null) &&
			members.every((member) => member.name !== "__proto__");
		const kind = this.list(Field.body, this.root).includes(outer)
			? "var"
			: "let";
		const exported = isExported ? "export " : "";
		if (isWhole) {
			this.replace(
				start,
				end,
				doc,
				`${exported}${kind} `,
				{ text: name, at: site.start(id) },
				" = { ",
				...members.flatMap((member, i) => this.reversedEntry(member, i)),
				" };"
			);
			return;
		}
		/** @type {Piece[]} */
		const writes = [];
		for (const { node: member, name: key, value } of members) {
			const text = JSON.stringify(key);
			const initializer = this.at(Field.initializer, member);
			const at = site.start(member);
			if (value !== null) {
				writes.push({
					text:
						typeof value === "string"
							? `${name}[${text}] = ${literalOf(value)}; `
							: `${name}[${name}[${text}] = ${literalOf(value)}] = ${text}; `,
					at
				});
				continue;
			}
			this.nameMembers(
				initializer,
				name,
				new Set(members.map((item) => item.name))
			);
			this.visit(initializer);
			writes.push(
				{ text: `${name}[${name}[${text}] = `, at },
				[
					this.valueStart(this.at(Field.id, member), initializer),
					site.end(member)
				],
				`] = ${text}; `
			);
		}
		this.replace(
			start,
			end,
			doc,
			isFirst ? `${exported}${kind} ${name}; ` : "",
			`(function (${name}) { `,
			...writes,
			`})(${name} || (${name} = {}));`
		);
	}

	/**
	 * @param {number} target what is given a value, with its type
	 * @param {number} value the value
	 * @returns {number} where it starts, the parentheses around it too
	 */
	valueStart(target, value) {
		const { site } = this;
		return this.skip(this.find(site.end(target), "=", site.start(value)) + 1);
	}

	/**
	 * @param {EnumMember[]} members an enum's members
	 * @returns {Piece[]} them, as the properties of a strict object of constants
	 */
	enumEntries(members) {
		return members.map(({ node, name, value }, i) => {
			const at = this.site.start(node);
			if (value === null) {
				this.refuse(
					"typescript-syntax",
					at,
					`\`${name}\` is known only once the program runs: strict enums hold constants`
				);
			}
			const key = /^[A-Za-z_$][\w$]*$/.test(name) ? name : JSON.stringify(name);
			return {
				text: `${i === 0 ? "" : ", "}${key}: ${value === null ? 0 : literalOf(value)}`,
				at
			};
		});
	}

	/**
	 * @param {EnumMember} member a member of an enum
	 * @param {number} i its place
	 * @returns {Piece[]} it, and the name of its number, as an object's properties
	 */
	reversedEntry({ node, name, value }, i) {
		const key = JSON.stringify(name);
		const known = /** @type {string | number} */ (value);
		return [
			{
				text: `${i === 0 ? "" : ", "}${key}: ${literalOf(known)}${
					typeof known === "number"
						? `, ${JSON.stringify(String(known))}: ${key}`
						: ""
				}`,
				at: this.site.start(node)
			}
		];
	}

	/**
	 * Reads a member another is computed from off the enum, which has no variables.
	 * @param {number} node what computes it
	 * @param {string} name the enum
	 * @param {Set<string>} members its members
	 * @returns {void}
	 */
	nameMembers(node, name, members) {
		const { site } = this;
		if (site.type(node) === NodeType.Identifier) {
			if (members.has(site.name(node))) {
				this.replace(site.start(node), site.start(node), `${name}.`);
			}
			return;
		}
		/** @type {number[]} */
		const children = [];
		site.pushChildren(node, children);
		for (const child of children) {
			if (
				site.type(node) !== NodeType.MemberExpression ||
				site.flag(Flag.computed, node) ||
				child !== this.at(Field.property, node)
			) {
				this.nameMembers(child, name, members);
			}
		}
	}

	/**
	 * @param {number} node an enum or a namespace
	 * @param {string} name its name
	 * @returns {number[]} the declarations of a value of that name around it
	 */
	namesakes(node, name) {
		const { site } = this;
		const start = site.start(node);
		/** @type {number[]} */
		let siblings = [];
		// The innermost list of statements it is in.
		const blocks = [this.root];
		for (let block = blocks.pop(); block !== undefined; block = blocks.pop()) {
			if (site.start(block) > start || site.end(block) <= start) continue;
			const type = site.type(block);
			if (
				type === NodeType.Program ||
				type === NodeType.BlockStatement ||
				type === NodeType.TSModuleBlock
			) {
				siblings = this.list(Field.body, block);
			}
			site.pushChildren(block, blocks);
		}
		return siblings
			.map((outer) =>
				site.type(outer) === NodeType.ExportNamedDeclaration ||
				site.type(outer) === NodeType.ExportDefaultDeclaration
					? this.at(Field.declaration, outer)
					: outer
			)
			.filter((inner) => {
				if (inner === 0) return false;
				const type = site.type(inner);
				if (
					type !== NodeType.TSEnumDeclaration &&
					type !== NodeType.TSModuleDeclaration &&
					type !== NodeType.ClassDeclaration &&
					type !== NodeType.FunctionDeclaration
				) {
					return false;
				}
				if (
					type === NodeType.TSModuleDeclaration &&
					!this.isInstantiated(inner)
				) {
					return false;
				}
				const id = this.at(Field.id, inner);
				return id !== 0 && this.printer.parts(id)[0] === name;
			});
	}

	/**
	 * @param {number} node an enum or a namespace
	 * @param {string} name its name
	 * @returns {boolean} whether it is the first to declare that value
	 */
	declareOnce(node, name) {
		return this.namesakes(node, name)[0] === node;
	}

	/**
	 * @param {number} node an enum or a namespace
	 * @param {string} name its name
	 * @returns {boolean} whether another declaration adds to it
	 */
	isMerged(node, name) {
		return this.namesakes(node, name).length > 1;
	}

	/**
	 * @param {number} node a namespace
	 * @param {number} outer it, or the `export` around it
	 * @param {boolean} isExported whether it is exported from the module
	 * @returns {void}
	 */
	visitNamespace(node, outer, isExported) {
		const { site } = this;
		const start = site.start(outer);
		const end = site.end(outer);
		const id = this.at(Field.id, node);
		const body = this.at(Field.body, node);
		if (
			body === 0 ||
			site.flag(Flag.declare, node) ||
			site.flag(Flag.global, node)
		) {
			this.erase(outer);
			return;
		}
		const names = this.printer.parts(id);
		const [first] = names;
		const depth = this.around.length;
		if (!this.isInstantiated(node)) {
			// It holds types alone, which stay as they are declared.
			for (const name of names) this.around.push({ name });
			this.replace(start, site.start(body) + 1);
			for (const statement of this.list(Field.body, body)) {
				const inner =
					site.type(statement) === NodeType.ExportNamedDeclaration
						? this.at(Field.declaration, statement)
						: statement;
				if (inner === 0) {
					this.erase(statement);
					continue;
				}
				this.replace(site.start(statement), site.start(inner));
				this.visit(inner);
			}
			this.around.length = depth;
			this.replace(end - 1, end);
			return;
		}
		if (this.isStrict) {
			this.visitStrictNamespace(node, outer, isExported);
			return;
		}
		const from = this.exportedFrom;
		this.exportedFrom = "";
		const isFirst = this.declareOnce(node, first);
		const kind = isExported ? "export var" : depth === 0 ? "var" : "let";
		let head = isFirst ? `${kind} ${first}; ` : "";
		let tail = "";
		for (const [i, name] of names.entries()) {
			const path = names.slice(i - 1, i + 1).join(".");
			head += i === 0 ? "" : `let ${name}; `;
			head += `(function (${name}) { `;
			tail = ` })(${
				i === 0
					? from === ""
						? `${name} || (${name} = {})`
						: `${name} = ${from}.${name} || (${from}.${name} = {})`
					: `${name} = ${path} || (${path} = {})`
			});${tail}`;
			this.around.push({ name });
		}
		const path = this.around.map((scope) => scope.name).join(".");
		const known = this.namespaces.get(path) || new Set();
		this.namespaces.set(path, known);
		this.replace(start, site.start(body) + 1, {
			text: head,
			at: site.start(id)
		});
		// What another block of it exports is read off it here.
		const own = new Set(
			this.list(Field.body, body).flatMap((statement) =>
				this.declaredNames(statement)
			)
		);
		const shared = [...known].filter((name) => !own.has(name));
		if (shared.length > 0) {
			const at = site.start(body) + 1;
			this.replace(
				at,
				at,
				`const { ${shared.join(", ")} } = ${names[names.length - 1]};`
			);
		}
		for (const statement of this.list(Field.body, body)) {
			this.visitNamespaceStatement(statement, names[names.length - 1], known);
		}
		this.replace(end - 1, end, tail);
		this.around.length = depth;
	}

	/**
	 * @param {number} statement a statement, perhaps an export
	 * @returns {string[]} the values it declares
	 */
	declaredNames(statement) {
		const { site } = this;
		const inner =
			site.type(statement) === NodeType.ExportNamedDeclaration
				? this.at(Field.declaration, statement)
				: statement;
		if (inner === 0) return [];
		const type = site.type(inner);
		if (type === NodeType.VariableDeclaration) {
			return this.list(Field.declarations, inner).flatMap((declarator) =>
				this.boundNames(this.at(Field.id, declarator))
			);
		}
		if (
			type === NodeType.TSEnumDeclaration ||
			type === NodeType.TSModuleDeclaration ||
			type === NodeType.ClassDeclaration ||
			type === NodeType.FunctionDeclaration
		) {
			const id = this.at(Field.id, inner);
			return id === 0 ? [] : [this.printer.parts(id)[0]];
		}
		return [];
	}

	/**
	 * @param {number} statement a statement of a namespace
	 * @param {string} name the namespace
	 * @param {Set<string>} known what it exports, to which this adds
	 * @returns {void}
	 */
	visitNamespaceStatement(statement, name, known) {
		const { site } = this;
		if (site.type(statement) !== NodeType.ExportNamedDeclaration) {
			this.visit(statement);
			return;
		}
		const inner = this.at(Field.declaration, statement);
		if (inner === 0) {
			this.erase(statement);
			return;
		}
		const end = site.end(statement);
		const names = this.isAmbient(inner) ? [] : this.declaredNames(statement);
		this.replace(site.start(statement), site.start(inner));
		if (
			site.type(inner) === NodeType.TSModuleDeclaration &&
			!this.isInstantiated(inner)
		) {
			names.length = 0;
		}
		// A later write of a `let` shows on the namespace.
		const isWritten =
			site.type(inner) === NodeType.VariableDeclaration &&
			site.textOf(Part.kind, inner) !== "const";
		const isNested = site.type(inner) === NodeType.TSModuleDeclaration;
		if (isNested && names.length > 0) this.exportedFrom = name;
		this.visit(inner);
		for (const item of names) {
			known.add(item);
			if (isNested) continue;
			this.replace(
				end,
				end,
				isWritten
					? ` Object.defineProperty(${name}, ${JSON.stringify(item)}, { configurable: true, enumerable: true, get: () => ${item}, set: ($value) => { ${item} = $value; } });`
					: ` ${name}.${item} = ${item};`
			);
		}
	}

	/**
	 * A namespace of constants is an object of them, as strict code has.
	 * @param {number} node a namespace
	 * @param {number} outer it, or the `export` around it
	 * @param {boolean} isExported whether it is exported from the module
	 * @returns {void}
	 */
	visitStrictNamespace(node, outer, isExported) {
		const { site } = this;
		const id = this.at(Field.id, node);
		const [name, ...rest] = this.printer.parts(id);
		/** @type {Piece[]} */
		const entries = [];
		let isPlain = rest.length === 0 && !this.isMerged(node, name);
		/** @type {Range[]} */
		const types = [];
		this.around.push({ name });
		for (const statement of this.list(Field.body, this.at(Field.body, node))) {
			const isExport = site.type(statement) === NodeType.ExportNamedDeclaration;
			const inner = isExport
				? this.at(Field.declaration, statement)
				: statement;
			if (inner !== 0 && TYPE_STATEMENTS.has(site.type(inner))) {
				if (isExport) this.replace(site.start(statement), site.start(inner));
				this.visit(inner);
				types.push([site.start(statement), site.end(statement)]);
				continue;
			}
			if (
				!isExport ||
				inner === 0 ||
				site.type(inner) !== NodeType.VariableDeclaration ||
				site.textOf(Part.kind, inner) !== "const"
			) {
				isPlain = false;
				continue;
			}
			for (const declarator of this.list(Field.declarations, inner)) {
				const key = this.at(Field.id, declarator);
				const init = this.at(Field.init, declarator);
				if (
					site.type(key) !== NodeType.Identifier ||
					FUNCTION_TYPES.has(site.type(init))
				) {
					isPlain = false;
					continue;
				}
				this.visit(init);
				entries.push(
					{
						text: `${entries.length === 0 ? "" : ", "}${site.name(key)}: `,
						at: site.start(key)
					},
					[this.valueStart(key, init), site.end(declarator)]
				);
			}
		}
		this.around.pop();
		if (!isPlain) {
			this.refuse(
				"typescript-syntax",
				site.start(id),
				`the namespace \`${name}\` holds more than constants, which strict code has no object for: export them from a file`
			);
			this.erase(outer);
			return;
		}
		if (isExported) {
			this.exports.push({ name, local: name, at: site.start(id) });
		}
		this.replace(
			site.start(outer),
			site.end(outer),
			...types,
			"const ",
			{ text: name, at: site.start(id) },
			" = { ",
			...entries,
			" };"
		);
	}

	/**
	 * @param {number} node an export of names or of a declaration
	 * @returns {void}
	 */
	visitExport(node) {
		const { site } = this;
		const start = site.start(node);
		const inner = this.at(Field.declaration, node);
		if (inner === 0) {
			this.visitExportList(node);
			return;
		}
		if (
			this.isAmbient(inner) &&
			site.type(inner) !== NodeType.TSEnumDeclaration
		) {
			this.replace(start, site.start(inner));
			this.visit(inner);
			return;
		}
		const type = site.type(inner);
		if (type === NodeType.TSEnumDeclaration) {
			this.visitEnum(inner, node, true);
			return;
		}
		if (type === NodeType.TSModuleDeclaration) {
			this.visitNamespace(inner, node, this.isInstantiated(inner));
			return;
		}
		if (type === NodeType.TSImportEqualsDeclaration) {
			this.replace(start, site.start(inner));
			this.visitImportEquals(inner);
			if (site.textOf(Part.importKind, inner) === "type") return;
			const id = this.at(Field.id, inner);
			const name = site.name(id);
			this.valueNames.add(name);
			if (this.isStrict) {
				this.exports.push({ name, local: name, at: site.start(id) });
			} else {
				const end = site.end(node);
				this.replace(end, end, ` export { ${name} };`);
			}
			return;
		}
		if (this.isStrict) {
			this.replace(start, site.start(inner));
		} else {
			this.docPlaces.set(inner, { at: start, isLine: false });
		}
		/** @type {{ name: string, at: number }[]} */
		let names;
		if (type === NodeType.VariableDeclaration) {
			const declarators = this.list(Field.declarations, inner);
			if (!this.isStrict && declarators.length > 1) {
				// Each becomes a statement of its own, and so an export of its own.
				this.splitExport(inner, start);
				return;
			}
			names = declarators.flatMap((declarator) => {
				const id = this.at(Field.id, declarator);
				return this.boundNames(id).map((name) => ({
					name,
					at: site.start(id)
				}));
			});
			this.visitVariables(inner, false);
		} else {
			const id = this.at(Field.id, inner);
			names = [{ name: site.name(id), at: site.start(id) }];
			this.visit(inner);
		}
		if (!this.isStrict) return;
		for (const { name, at } of names) {
			this.exports.push({ name, local: name, at });
		}
	}

	/**
	 * @param {number} node a declaration of several variables that is exported
	 * @param {number} exportStart where the `export` is
	 * @returns {void}
	 */
	splitExport(node, exportStart) {
		const { site } = this;
		this.docPlaces.delete(node);
		this.replace(exportStart, site.start(node));
		const names = this.visitVariables(node, false);
		const end = site.end(node);
		this.replace(end, end, ` export { ${names.join(", ")} };`);
	}

	/**
	 * @param {number} node an export of names
	 * @returns {void}
	 */
	visitExportList(node) {
		const { site } = this;
		const from = this.at(Field.source, node);
		const request = from === 0 ? "" : String(site.value(from));
		const there = from === 0 ? null : this.namesOf(request);
		const isTypes = site.textOf(Part.exportKind, node) === "type";
		/** @type {string[]} */
		const docs = [];
		/** @type {{ local: string, name: string, at: number }[]} */
		const kept = [];
		for (const specifier of this.list(Field.specifiers, node)) {
			const local = this.moduleName(this.at(Field.local, specifier));
			const name = this.moduleName(this.at(Field.exported, specifier));
			const imported = this.imports.get(local);
			const isType =
				isTypes ||
				site.textOf(Part.exportKind, specifier) === "type" ||
				(there !== null && there.types.has(local)) ||
				(from === 0 &&
					(imported === undefined
						? this.ownTypes.has(local) && !this.ownValues.has(local)
						: this.isTypeImport(imported)));
			if (from !== 0) {
				docs.push(
					`@import { ${local === name ? name : `${local} as ${name}`} } from ${JSON.stringify(request)}`
				);
			} else if (
				local !== name &&
				(isType || this.ownTypes.has(local) || this.enums.has(local))
			) {
				docs.push(`@typedef {${local}} ${name}`);
			}
			if (isType) {
				this.typeNames.add(local);
				continue;
			}
			if (from === 0) this.valueNames.add(local);
			kept.push({ local, name, at: site.start(specifier) });
		}
		const start = site.start(node);
		const end = site.end(node);
		const doc = docs.map((tag) => this.doc([tag], false)).join("");
		if (kept.length === 0) {
			// Only `export {}` says no more than that this is a module.
			const isEmpty = this.list(Field.specifiers, node).length === 0;
			this.replace(
				start,
				end,
				doc,
				isEmpty && !this.isStrict ? "export {};" : ""
			);
			return;
		}
		const quoted = (/** @type {string} */ name) =>
			/^[\w$]+$/.test(name) ? name : JSON.stringify(name);
		if (!this.isStrict) {
			this.replace(
				start,
				end,
				doc,
				`export { ${kept
					.map(({ local, name }) =>
						local === name
							? quoted(name)
							: `${quoted(local)} as ${quoted(name)}`
					)
					.join(", ")} }`,
				...(from === 0
					? [";"]
					: [" from ", /** @type {Range} */ ([site.start(from), end]), ";"])
			);
			return;
		}
		if (from === 0) {
			this.exports.push(
				...kept.map((item) => ({ ...item, local: this.ownName(item.local) }))
			);
			this.replace(start, end, doc);
			return;
		}
		const names = kept.map(({ local, name, at }) => ({
			local: this.classNamed(request, local, `${name}$${this.exports.length}`),
			from: local,
			name,
			at
		}));
		this.exports.push(
			...names.map(({ name, local, at }) => ({ name, local, at }))
		);
		for (const { local, from: there } of names) {
			this.noteImport(local, there, from, end);
		}
		this.linkFile(
			node,
			doc,
			`const { ${names
				.filter(
					({ from: there, local }) => !this.isTaken(request, there, local)
				)
				.map(({ from: there, local }) => `${there}: ${local}`)
				.join(", ")} } = require(`,
			[site.start(from), site.end(from)],
			");"
		);
	}

	/**
	 * @param {number} node an export of all of another file
	 * @returns {void}
	 */
	visitExportAll(node) {
		const { site } = this;
		const start = site.start(node);
		const end = site.end(node);
		const from = this.at(Field.source, node);
		const request = String(site.value(from));
		const isType = site.textOf(Part.exportKind, node) === "type";
		const exported = this.at(Field.exported, node);
		const there = this.namesOf(request);
		const types =
			there === null || exported !== 0
				? []
				: [...there.types, ...there.enums].filter(
						(name) => !this.ownTypes.has(name)
					);
		const doc =
			types.length === 0
				? ""
				: this.doc(
						[`@import { ${types.join(", ")} } from ${JSON.stringify(request)}`],
						false
					);
		if (!this.isStrict || isType) {
			this.replace(start, isType ? end : start, doc);
			this.end(node);
			return;
		}
		if (exported !== 0 || there === null) {
			this.refuse(
				"typescript-syntax",
				start,
				exported === 0
					? "strict code exports all of a TypeScript file only: name what this one gives"
					: "strict code has no object for a module: export its members by name"
			);
			this.erase(node);
			return;
		}
		const names = [...there.values]
			.filter((name) => name !== "default" && !this.ownValues.has(name))
			.map((name) => ({
				name,
				local: this.classNamed(request, name, `${name}$${this.exports.length}`)
			}));
		this.exports.push(...names.map((item) => ({ ...item, at: start })));
		for (const { name, local } of names) {
			this.noteImport(local, name, from, end, true);
		}
		if (names.length === 0 && there.isModule) {
			this.links.bare.set(request, JSON.stringify(request));
		}
		this.linkFile(
			node,
			doc,
			names.length === 0
				? there.isModule
					? `const {} = require(${JSON.stringify(request)});`
					: ""
				: `const { ${names
						.filter(({ name, local }) => !this.isTaken(request, name, local))
						.map(({ name, local }) => `${name}: ${local}`)
						.join(", ")} } = require(${JSON.stringify(request)});`
		);
	}

	/**
	 * @param {number} node an `export default`
	 * @returns {void}
	 */
	visitDefault(node) {
		const { site } = this;
		const start = site.start(node);
		const inner = this.at(Field.declaration, node);
		const type = site.type(inner);
		if (this.isAmbient(inner)) {
			this.replace(start, site.start(inner));
			this.visit(inner);
			if (type === NodeType.TSInterfaceDeclaration) {
				const own = site.name(this.at(Field.id, inner));
				const end = site.end(node);
				this.replace(end, end, this.doc([`@typedef {${own}} default`], false));
			}
			return;
		}
		const isDeclaration =
			type === NodeType.FunctionDeclaration ||
			type === NodeType.ClassDeclaration;
		const id = isDeclaration ? this.at(Field.id, inner) : 0;
		if (
			type === NodeType.Identifier &&
			this.ownTypes.has(site.name(inner)) &&
			!this.ownValues.has(site.name(inner))
		) {
			this.replace(
				start,
				site.end(node),
				this.doc([`@typedef {${site.name(inner)}} default`], false)
			);
			return;
		}
		if (!this.isStrict) {
			if (isDeclaration || FUNCTION_TYPES.has(type)) {
				this.docPlaces.set(inner, { at: start, isLine: false });
			}
			this.visit(inner);
			if (!isDeclaration) this.end(node);
			return;
		}
		const unnamed =
			type === NodeType.ClassDeclaration
				? unnamedClass(this.filename)
				: "default$";
		let local = unnamed;
		if (id !== 0) local = site.name(id);
		else if (type === NodeType.Identifier) local = site.name(inner);
		if (local === unnamed) this.links.unnamed = local;
		this.exports.push({
			name: "default",
			local: this.ownName(local),
			at: start
		});
		if (type === NodeType.Identifier) {
			this.valueNames.add(local);
			this.replace(
				start,
				site.end(node),
				this.enums.has(local) || this.ownTypes.has(local)
					? this.doc([`@typedef {${local}} default`], false)
					: ""
			);
			return;
		}
		this.replace(start, site.start(inner));
		if (isDeclaration && id === 0) {
			// It needs a name to be exported by.
			const word =
				type === NodeType.ClassDeclaration
					? this.find(site.start(inner), "class", site.end(inner)) + 5
					: this.find(site.start(inner), "function", site.end(inner)) + 8;
			this.visit(inner);
			this.replace(word, word, ` ${local}`);
			return;
		}
		if (!isDeclaration) {
			const at = site.start(inner);
			if (FUNCTION_TYPES.has(type)) {
				this.docPlaces.set(inner, { at, isLine: false });
				this.writeFunctionDoc(inner);
			}
			this.replace(at, at, `const ${local} = `);
		}
		this.visit(inner);
		if (!isDeclaration) this.end(node);
	}

	/**
	 * @param {number} node an `import a = …`
	 * @returns {void}
	 */
	visitImportEquals(node) {
		const { site } = this;
		const reference = this.at(Field.moduleReference, node);
		const id = this.at(Field.id, node);
		const name = site.name(id);
		if (site.textOf(Part.importKind, node) === "type") {
			this.erase(node);
			return;
		}
		this.aliases.set(name, node);
		if (site.type(reference) === NodeType.TSExternalModuleReference) {
			const request = this.at(Field.expression, reference);
			this.replace(
				site.start(node),
				site.start(request),
				`const ${name} = require(`
			);
			this.replace(site.end(request), site.end(node), ");");
			return;
		}
		const [first, ...rest] = this.printer.parts(reference);
		this.valueNames.add(first);
		this.replace(
			site.start(node),
			site.end(node),
			`const ${name} = ${[first, ...rest].join(".")};`
		);
	}

	/**
	 * @param {ImportedName} imported a name the file imports
	 * @returns {boolean} whether it surely is a type
	 */
	isTypeImport({ name, request, isType }) {
		if (isType) return true;
		const there = this.namesOf(request);
		return there !== null && there.types.has(name) && !there.values.has(name);
	}

	/**
	 * Leaves of the imports what is read as a value, as TypeScript does.
	 * @returns {void}
	 */
	convertImports() {
		const { site } = this;
		for (const node of this.list(Field.body, this.root)) {
			if (site.type(node) !== NodeType.ImportDeclaration) continue;
			this.convertImport(node);
		}
		for (const [name, node] of this.aliases) {
			if (this.valueNames.has(name)) continue;
			// Before what was written in its place, which goes with it.
			this.edits.unshift({
				start: site.start(node),
				end: site.end(node),
				pieces: []
			});
		}
	}

	/**
	 * @param {number} node an import
	 * @returns {void}
	 */
	convertImport(node) {
		const { site } = this;
		const start = site.start(node);
		const end = site.end(node);
		const from = this.at(Field.source, node);
		const request = String(site.value(from));
		const specifiers = this.list(Field.specifiers, node);
		if (specifiers.length === 0) {
			if (site.textOf(Part.importKind, node) === "type") {
				this.erase(node);
			} else if (this.isStrict) {
				this.links.bare.set(
					request,
					this.source.slice(site.start(from), end).replace(/;$/, "")
				);
				this.linkFile(
					node,
					// Strict code has no `require` for its effect alone.
					this.isStrict ? "const {} = require(" : "require(",
					[site.start(from), site.end(from)],
					");"
				);
			} else {
				this.end(node);
			}
			return;
		}
		/** @type {string[]} */
		const types = [];
		/** @type {{ name: string, local: string, at: number }[]} */
		const values = [];
		for (const specifier of specifiers) {
			const local = site.name(this.at(Field.local, specifier));
			const imported = /** @type {ImportedName} */ (this.imports.get(local));
			const isValue =
				this.valueNames.has(local) ||
				[...this.wholeUses.values()].some(
					(use) => use.name === local && !this.imports.has(use.local)
				);
			const isType = this.typeNames.has(local);
			if (
				(isType || imported.isType) &&
				imported.name !== "*" &&
				(!DECLARATIONS.test(request) || this.namesOf(request) !== null)
			) {
				const own = this.ownName(local);
				types.push(imported.name === own ? own : `${imported.name} as ${own}`);
			}
			if (isValue && !this.isTypeImport(imported)) {
				values.push({ name: imported.name, local, at: imported.at });
			}
		}
		for (const [local, { name, request: named }] of this.typeImports) {
			if (
				named === request &&
				specifiers.some((specifier) =>
					local.startsWith(`${site.name(this.at(Field.local, specifier))}$`)
				)
			) {
				types.push(`${name} as ${local}`);
			}
		}
		const doc = types
			.map((item) =>
				this.doc([`@import { ${item} } from ${JSON.stringify(request)}`], false)
			)
			.join("");
		/** @type {Range} */
		const written = [site.start(from), site.end(from)];
		if (values.length === 0) {
			this.replace(start, end, doc);
			return;
		}
		if (!this.isStrict) {
			this.replace(
				start,
				end,
				doc,
				...this.writeImport(values),
				[written[0], end],
				";"
			);
			return;
		}
		this.linkFile(node, doc, ...this.writeRequire(values, request, written));
		for (const { name, local } of values) {
			if (name !== "*") {
				this.noteImport(this.ownName(local), name, from, end);
				continue;
			}
			for (const use of this.wholeUses.values()) {
				if (use.name !== local || this.imports.has(use.local)) continue;
				this.noteImport(use.local, use.member, from, end);
			}
		}
	}

	/**
	 * @param {{ name: string, local: string, at: number }[]} values what an import gives that is read
	 * @returns {Piece[]} the import, up to the file it names
	 */
	writeImport(values) {
		/** @type {Piece[]} */
		const heads = [];
		/** @type {Piece[]} */
		const named = [];
		for (const { name, local, at } of values) {
			if (name === "default" || name === "*") {
				heads.push({
					text: `${heads.length === 0 ? "" : ", "}${name === "*" ? `* as ${local}` : local}`,
					at
				});
				continue;
			}
			const key = /^[\w$]+$/.test(name) ? name : JSON.stringify(name);
			named.push({
				text: `${named.length === 0 ? "" : ", "}${name === local ? local : `${key} as ${local}`}`,
				at
			});
		}
		return [
			"import ",
			...heads,
			...(named.length === 0
				? []
				: [heads.length === 0 ? "{ " : ", { ", ...named, " }"]),
			" from "
		];
	}

	/**
	 * @param {{ name: string, local: string, at: number }[]} values what an import gives that is read
	 * @param {string} request the file it names
	 * @param {Range} written where that is written
	 * @returns {Piece[]} the `require`s of it
	 */
	writeRequire(values, request, written) {
		const there = this.namesOf(request);
		/** @type {Piece[]} */
		const pieces = [];
		/** @type {Piece[]} */
		const named = [];
		const add = (
			/** @type {string} */ name,
			/** @type {string} */ local,
			/** @type {number} */ at
		) => {
			if (this.isTaken(request, name, local)) return;
			named.push({
				text: `${named.length === 0 ? "" : ", "}${name === local ? local : `${name}: ${local}`}`,
				at
			});
		};
		for (const { name, local, at } of values) {
			if (name === "*") {
				for (const use of this.wholeUses.values()) {
					if (use.name !== local || this.imports.has(use.local)) continue;
					add(use.member, use.local, use.at);
				}
			} else if (name === "default" && (there === null || !there.isModule)) {
				// All that a CommonJS file exports is its default.
				pieces.push(
					"const ",
					{ text: local, at },
					" = require(",
					written,
					");\n"
				);
			} else {
				add(name, this.ownName(local), at);
			}
		}
		if (named.length === 0) {
			// All it gives has a name here already: it only runs.
			return pieces.length > 0
				? pieces
				: ["const {} = require(", written, ");"];
		}
		return [
			...pieces,
			"const { ",
			...named,
			" } = ",
			...this.writeTyped(values, there, written)
		];
	}

	/**
	 * Strict code takes a function of a dynamic file with its type, which that
	 * file tells here; one of a strict file has its own.
	 * @param {{ name: string }[]} values what is imported
	 * @param {ModuleNames | null} there what the file gives
	 * @param {Range} written where the file is named
	 * @returns {Piece[]} the `require` of it
	 */
	writeTyped(values, there, written) {
		const typed = values
			.filter(({ name }) => there !== null && there.functions.has(name))
			.map(
				({ name }) =>
					`${name}: ${/** @type {ModuleNames} */ (there).functions.get(name)}`
			);
		return typed.length === 0
			? ["require(", written, ");"]
			: [`/** @type {{ ${typed.join(", ")} }} */ (require(`, written, "));"];
	}

	/**
	 * @returns {void}
	 */
	writeExports() {
		if (this.exports.length === 0) return;
		const { length } = this.source;
		this.replace(
			length,
			length,
			"\nmodule.exports = { ",
			...this.exports.map(({ name, local, at }, i) => ({
				text: `${i === 0 ? "" : ", "}${name === local ? name : `${name}: ${local}`}`,
				at
			})),
			" };\n"
		);
	}
}

// The types any file names, and what they mean there.
const KNOWN_TYPE = /^(?:[iu](?:8|16|32|64|size)|f(?:32|64)|NonZeroI32)$/;

/**
 * @param {Converter} converter what reads the file
 * @param {number} node a declaration it exports
 * @param {Map<string, string>} functions where the type of each function goes, by its name
 * @returns {void}
 */
const addFunctions = (converter, node, functions) => {
	const { printer, site, typeNames } = converter;
	/** @type {[string, number][]} */
	const found = [];
	if (site.type(node) === NodeType.FunctionDeclaration) {
		found.push([site.name(converter.at(Field.id, node)), node]);
	} else if (site.type(node) === NodeType.VariableDeclaration) {
		for (const declarator of converter.list(Field.declarations, node)) {
			const id = converter.at(Field.id, declarator);
			const init = converter.at(Field.init, declarator);
			if (
				site.type(id) === NodeType.Identifier &&
				FUNCTION_TYPES.has(site.type(init))
			) {
				found.push([site.name(id), init]);
			}
		}
	}
	for (const [name, fn] of found) {
		if (
			converter.at(Field.typeParameters, fn) !== 0 ||
			!converter.isTyped(fn) ||
			converter
				.list(Field.params, fn)
				.some((parameter) => site.type(parameter) !== NodeType.Identifier)
		) {
			continue;
		}
		typeNames.clear();
		const type = printer.functionType(fn);
		if ([...typeNames].every((item) => KNOWN_TYPE.test(item))) {
			functions.set(name, type);
		}
	}
};

/**
 * @param {SyntaxTree} site a file's tree
 * @param {number} root its program
 * @returns {ModuleNames} what the file gives those that import it
 */
const readModuleNames = (site, root) => {
	/** @type {ModuleNames} */
	const names = {
		isModule: false,
		values: new Set(),
		types: new Set(),
		enums: new Set(),
		constants: new Map(),
		functions: new Map(),
		classes: new Map(),
		forwards: new Map(),
		all: []
	};
	/** @type {Map<string, { request: string, name: string }>} */
	const imports = new Map();
	/** @type {Set<string>} */
	const ownClasses = new Set();
	const nameOf = (/** @type {number} */ node) =>
		site.type(node) === NodeType.Identifier
			? site.name(node)
			: String(site.value(node));
	/** @type {Set<string>} */
	const ownTypes = new Set();
	/** @type {Set<string>} */
	const ownEnums = new Set();
	/** @type {KnownEnums} */
	const members = new Map();
	const count = site.fieldCount(Field.body, root);
	const converter = new Converter(site, root, "", [], {
		isStrict: false,
		filename: "",
		namesOf: () => null
	});
	for (let i = 0; i < count; i++) {
		const outer = site.field(i, Field.body, root);
		const type = site.type(outer);
		const inner =
			type === NodeType.ExportNamedDeclaration
				? site.field(0, Field.declaration, outer)
				: outer;
		if (type === NodeType.ImportDeclaration) {
			const request = String(site.value(site.field(0, Field.source, outer)));
			for (let j = 0; j < site.fieldCount(Field.specifiers, outer); j++) {
				const specifier = site.field(j, Field.specifiers, outer);
				const of = site.type(specifier);
				if (of === NodeType.ImportNamespaceSpecifier) continue;
				imports.set(site.name(site.field(0, Field.local, specifier)), {
					request,
					name:
						of === NodeType.ImportDefaultSpecifier
							? "default"
							: nameOf(site.field(0, Field.imported, specifier))
				});
			}
			continue;
		}
		if (inner === 0) continue;
		const isExported = inner !== outer;
		const innerType = site.type(inner);
		if (innerType === NodeType.ClassDeclaration) {
			const name = site.name(site.field(0, Field.id, inner));
			ownClasses.add(name);
			if (isExported) names.classes.set(name, name);
		}
		if (
			innerType === NodeType.TSInterfaceDeclaration ||
			innerType === NodeType.TSTypeAliasDeclaration
		) {
			const name = site.name(site.field(0, Field.id, inner));
			ownTypes.add(name);
			if (isExported) names.types.add(name);
			continue;
		}
		if (innerType === NodeType.TSEnumDeclaration) {
			const name = site.name(site.field(0, Field.id, inner));
			ownEnums.add(name);
			membersOf(site, inner, members);
			if (isExported && site.flag(Flag.const, inner)) {
				names.constants.set(
					name,
					/** @type {Map<string, EnumValue | null>} */ (members.get(name))
				);
			}
			if (isExported) {
				names.enums.add(name);
				names.values.add(name);
				names.isModule = true;
			}
			continue;
		}
		if (!isExported) continue;
		if (
			innerType === NodeType.TSModuleDeclaration &&
			!converter.isInstantiated(inner)
		) {
			names.types.add(
				converter.printer.parts(site.field(0, Field.id, inner))[0]
			);
			continue;
		}
		names.isModule = true;
		for (const name of converter.declaredNames(outer)) names.values.add(name);
		addFunctions(converter, inner, names.functions);
	}
	for (let i = 0; i < count; i++) {
		const outer = site.field(i, Field.body, root);
		const type = site.type(outer);
		if (type === NodeType.ImportDeclaration) {
			if (site.textOf(Part.importKind, outer) !== "type") names.isModule = true;
		} else if (type === NodeType.ExportDefaultDeclaration) {
			names.isModule = true;
			names.values.add("default");
			const inner = site.field(0, Field.declaration, outer);
			const innerType = site.type(inner);
			if (innerType === NodeType.ClassDeclaration) {
				const id = site.field(0, Field.id, inner);
				names.classes.set("default", id === 0 ? "" : site.name(id));
			} else if (innerType === NodeType.Identifier) {
				const local = site.name(inner);
				const from = imports.get(local);
				if (ownClasses.has(local)) names.classes.set("default", local);
				else if (from !== undefined) names.forwards.set("default", from);
			}
		} else if (type === NodeType.ExportAllDeclaration) {
			names.isModule = true;
			const exported = site.field(0, Field.exported, outer);
			if (exported === 0) {
				names.all.push(String(site.value(site.field(0, Field.source, outer))));
			} else {
				names.values.add(nameOf(exported));
			}
		} else if (type === NodeType.ExportNamedDeclaration) {
			const isTypes = site.textOf(Part.exportKind, outer) === "type";
			if (!isTypes) names.isModule = true;
			const source = site.field(0, Field.source, outer);
			for (let j = 0; j < site.fieldCount(Field.specifiers, outer); j++) {
				const specifier = site.field(j, Field.specifiers, outer);
				const local = nameOf(site.field(0, Field.local, specifier));
				const name = nameOf(site.field(0, Field.exported, specifier));
				if (
					isTypes ||
					site.textOf(Part.exportKind, specifier) === "type" ||
					ownTypes.has(local)
				) {
					names.types.add(name);
				} else {
					names.values.add(name);
					const from =
						source === 0
							? imports.get(local)
							: { request: String(site.value(source)), name: local };
					if (from !== undefined) names.forwards.set(name, from);
					else if (ownClasses.has(local)) names.classes.set(name, local);
					if (ownEnums.has(local)) names.enums.add(name);
				}
			}
		}
	}
	return names;
};

module.exports = { Converter, readModuleNames };
