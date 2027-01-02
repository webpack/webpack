/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Lets the strict mode, which links files by `require` and `module.exports`,
 * read an ES module: each `import` and `export` is rewritten as those, the lines
 * where they were. The part of a file the collector frees is made a module
 * again, so that its exports stay live and files may import each other.
 */

const path = require("path");
const syntax = require("../../lib/javascript/syntax");
const { addEdited, resolvePath } = require("./externals");
const { EditedSource } = require("./typescript/edits");

const { Field, Flag, NodeType, Part } = syntax.parser;

/** @import { SyntaxTree } from "../../lib/javascript/syntax-core.js" */
/** @import { ModuleNames } from "./typescript/convert.js" */
/** @import { Edit, Piece } from "./typescript/edits.js" */

/**
 * What a name of a file is, which an import gave it.
 * @typedef {object} ImportLink
 * @property {string} name its name there, `*` for all of it
 * @property {string} request the file it asks for
 * @property {string} tail the import from that on, `"./data.json" with { type: "json" }`
 * @property {string} whole for a member read of an `import * as`, the name of that, else `""`
 * @property {boolean} isStar whether an `export * from` gave it, which the file has no name for
 */

/**
 * What the imports and exports of a file were, before `require` took their place.
 * @typedef {object} ModuleLinks
 * @property {Map<string, ImportLink>} imports by the name each has in the file
 * @property {Map<string, string>} bare the tail of each file imported for what it does, by its request
 * @property {string} unnamed the name a default export without one got, `""` for none
 */

/**
 * What makes a CommonJS file of a module.
 * @typedef {object} ReadModule
 * @property {Edit[]} edits what to change
 * @property {ModuleLinks} links what was imported and exported
 * @property {Map<string, string>} renamed the own name of each class imported under another
 * @property {Edit[]} renames where a JSDoc type has such another name
 */

// The start of an `import` or `export`, which any module this has to read has.
const MODULE_REGEXP = /(?:^|[;}/\s])(?:import|export)\b/;
const NAME_REGEXP = /^[A-Za-z_$][\w$]*$/;

/**
 * Why an ES module has no meaning for the strict mode.
 */
class ModuleError extends Error {
	/**
	 * @param {number} at where in the file
	 * @param {string} message why
	 */
	constructor(at, message) {
		super(message);
		/** @type {number} */
		this.at = at;
	}
}

/**
 * @param {SyntaxTree} site a tree
 * @param {number} field a field that is a list
 * @param {number} node its node
 * @returns {number[]} what it holds
 */
const listOf = (site, field, node) =>
	Array.from({ length: site.fieldCount(field, node) }, (_, i) =>
		site.field(i, field, node)
	);

/**
 * @param {SyntaxTree} site a tree
 * @param {number} node an identifier or a string
 * @returns {string} the name it writes
 */
const nameOf = (site, node) =>
	site.type(node) === NodeType.Identifier
		? site.name(node)
		: String(site.value(node));

/**
 * @param {SyntaxTree} site a tree
 * @param {number} root its program
 * @returns {boolean} whether it imports or exports, as only a module does
 */
const isModule = (site, root) =>
	listOf(site, Field.body, root).some((node) => {
		const type = site.type(node);
		return (
			type === NodeType.ImportDeclaration ||
			type === NodeType.ExportAllDeclaration ||
			type === NodeType.ExportDefaultDeclaration ||
			type === NodeType.ExportNamedDeclaration
		);
	});

/**
 * @param {SyntaxTree} site a module's tree
 * @param {number} root its program
 * @param {string} source its source
 * @returns {{ pos: number, hasStarted: (node: number) => boolean }} where an import that stands after other code goes, as imports run first, and whether one does
 */
const headOf = (site, root, source) => {
	const hashbang = /^#![^\n]*\n?/.exec(source);
	let pos = hashbang === null ? 0 : hashbang[0].length;
	for (const node of listOf(site, Field.body, root)) {
		const isHead =
			site.type(node) === NodeType.ImportDeclaration ||
			((site.type(node) === NodeType.ExportNamedDeclaration ||
				site.type(node) === NodeType.ExportAllDeclaration) &&
				site.field(0, Field.source, node) !== 0) ||
			(site.type(node) === NodeType.ExpressionStatement &&
				site.textOf(Part.directive, node) !== null);
		if (!isHead) break;
		pos = site.end(node);
	}
	return { pos, hasStarted: (node) => site.start(node) >= pos };
};

/**
 * @param {string} filename a file's path
 * @returns {string} what its default class is called when it has no name: strict code knows each by its own
 */
const unnamedClass = (filename) =>
	`default$${path.basename(filename).replace(/[^\w$]/g, "$")}`;

/**
 * @param {string} name a name
 * @returns {RegExp} what finds it in types, read off nothing
 */
const nameRegExp = (name) =>
	new RegExp(`(?<![\\w$.])${name.replace(/\$/g, "\\$")}(?![\\w$])`, "g");

/**
 * Finds where a name a file's top level declares is used.
 * @param {SyntaxTree} site a module's tree
 * @param {number} root its program
 * @param {string} name the name
 * @returns {number[]} the identifiers, its declaration left out
 */
const usesOf = (site, root, name) => {
	const { analyze } = require("./dynamic/scopes");

	const { program, references } = analyze(site, root, {
		goal: "module",
		parameters: []
	});
	return [...references]
		.filter(
			([node, { variable, isInitial }]) =>
				variable !== null &&
				!isInitial &&
				variable.name === name &&
				variable.scope === program.scope &&
				site.type(node) === NodeType.Identifier
		)
		.map(([node]) => node);
};

/**
 * Rewrites one module.
 */
class ModuleReader {
	/**
	 * @param {SyntaxTree} site its tree
	 * @param {number} root its program
	 * @param {string} source its source
	 * @param {string | undefined} filename its absolute path
	 */
	constructor(site, root, source, filename) {
		/** @type {SyntaxTree} */
		this.site = site;
		/** @type {number} */
		this.root = root;
		/** @type {string} */
		this.source = source;
		/** @type {string | undefined} */
		this.filename = filename;
		/** @type {Edit[]} */
		this.edits = [];
		/** @type {{ name: string, local: string, at: number }[]} */
		this.exports = [];
		/** @type {ModuleLinks} */
		this.links = { imports: new Map(), bare: new Map(), unnamed: "" };
		/** @type {ReturnType<typeof headOf>} */
		this.head = headOf(site, root, source);
		/** @type {Set<string>} the classes imported so far */
		this.classes = new Set();
		/** @type {Edit[]} where a JSDoc type has such another name */
		this.renames = [];
		/** @type {Map<string, string>} the own name of each class imported under another */
		this.renamed = new Map();
		/** @type {string} the source, its imports left out */
		this.withoutImports = listOf(site, Field.body, root)
			.filter((node) => site.type(node) !== NodeType.ImportDeclaration)
			.map((node) => source.slice(site.start(node), site.end(node)))
			.join("\n");
		/** @type {Set<number>} where each `{ name }` of an object starts */
		this.shorthands = new Set();
		site.findNode(root, (node) => {
			if (
				site.type(node) === NodeType.Property &&
				site.flag(Flag.shorthand, node)
			) {
				this.shorthands.add(site.start(node));
			}
			return undefined;
		});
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
	 * Writes what links another file, where the files before it are linked.
	 * @param {number} node an import, or an export of another file
	 * @param {Piece[]} pieces what it becomes
	 * @returns {void}
	 */
	link(node, pieces) {
		const { site, source, head } = this;
		const start = site.start(node);
		const end = site.end(node);
		const lines = source.slice(start, end).replace(/[^\n]/g, "");
		if (!head.hasStarted(node)) {
			this.replace(start, end, ...pieces, lines);
			return;
		}
		this.replace(head.pos, head.pos, ...pieces);
		this.replace(start, end, lines);
	}

	/**
	 * @param {string} name a name
	 * @returns {string} it, or one like it that the file does not have
	 */
	unusedName(name) {
		let found = name.replace(/[^\w$]/g, "$");
		while (this.source.includes(found) || this.links.imports.has(found)) {
			found += "$";
		}
		return found;
	}

	/**
	 * @param {string} local the name what is imported has in the file
	 * @param {ImportLink} link where it is from
	 * @returns {void}
	 */
	note(local, link) {
		const { imports, bare } = this.links;
		// A class imported again has its name already: that file only runs.
		if (imports.has(local)) bare.set(link.request, link.tail);
		else imports.set(local, link);
	}

	/**
	 * Writes a class's own name where a JSDoc type has another.
	 * @param {string} local what the types call it
	 * @param {string} own its own name
	 * @returns {void}
	 */
	renameTypes(local, own) {
		const name = nameRegExp(local);
		for (const { 0: doc, index } of this.source.matchAll(
			/\/\*\*[\s\S]*?\*\//g
		)) {
			let depth = 0;
			for (let i = 0, from = 0; i < doc.length; i++) {
				if (doc[i] === "{" && depth++ === 0) from = i;
				if (doc[i] !== "}" || depth === 0 || --depth > 0) continue;
				for (const { index: at } of doc.slice(from, i).matchAll(name)) {
					const start = index + from + at;
					this.renames.push({
						start,
						end: start + local.length,
						pieces: [own]
					});
				}
			}
		}
	}

	/**
	 * Strict code knows a class by its own name alone, so it keeps that here.
	 * @param {ModuleNames | null} there what a file gives
	 * @param {string} name a name it exports
	 * @param {string} local what that is called here
	 * @returns {string} the class's own name when it is one and the file has no other use for that, else `local`
	 */
	classNamed(there, name, local) {
		const own = there === null ? undefined : there.classes.get(name);
		if (own === undefined || own === local) return local;
		return nameRegExp(own).test(this.withoutImports) ? local : own;
	}

	/**
	 * @param {number} node an import, or an export of another file
	 * @returns {{ request: string, tail: string, there: ModuleNames | null, isModule: boolean }} the file it names, and what that gives, `null` for one not known
	 */
	targetOf(node) {
		const { site, source, filename } = this;
		const from = site.field(0, Field.source, node);
		const request = String(site.value(from));
		const tail = source
			.slice(site.start(from), site.end(node))
			.replace(/;$/, "");
		const target =
			filename === undefined ? null : resolvePath(filename, request);
		const there =
			target === null ? null : require("./typescript").namesOfModule(target);
		return {
			request,
			tail,
			there,
			isModule:
				(there !== null && there.isModule) ||
				(target !== null && /\.m[jt]s$/.test(target))
		};
	}

	/**
	 * @param {number} whole the identifier an `import * as` declares
	 * @param {string} request the file
	 * @param {string} tail the import from that on
	 * @param {ModuleNames | null} there what the file gives
	 * @returns {{ taken: [string, string, number][], isWhole: boolean }} each member read, with the name it gets, and whether the module is used in any other way
	 */
	membersOf(whole, request, tail, there) {
		const { site, root } = this;
		const name = site.name(whole);
		/** @type {Map<number, number>} */
		const parents = new Map();
		/** @type {Set<number>} */
		const written = new Set();
		site.findNode(root, (node) => {
			const type = site.type(node);
			if (
				type === NodeType.MemberExpression &&
				!site.flag(Flag.computed, node)
			) {
				parents.set(site.field(0, Field.object, node), node);
			}
			if (type === NodeType.AssignmentExpression) {
				written.add(site.field(0, Field.left, node));
			}
			if (
				type === NodeType.UpdateExpression ||
				(type === NodeType.UnaryExpression &&
					site.textOf(Part.operator, node) === "delete")
			) {
				written.add(site.field(0, Field.argument, node));
			}
			return undefined;
		});
		/** @type {Map<string, [string, string, number]>} */
		const taken = new Map();
		let isWhole = false;
		for (const node of usesOf(site, root, name)) {
			const start = site.start(node);
			const member = parents.get(node);
			if (member === undefined || written.has(member)) {
				isWhole = true;
				continue;
			}
			const property = site.field(0, Field.property, member);
			const key = nameOf(site, property);
			let known = taken.get(key);
			if (known === undefined) {
				const own = this.classNamed(there, key, "");
				known = [
					key,
					own === "" ? this.unusedName(`${name}$${key}`) : own,
					start
				];
				taken.set(key, known);
				this.note(known[1], {
					name: key,
					request,
					tail,
					whole: name,
					isStar: false
				});
			}
			this.replace(site.start(member), site.end(member), known[1]);
		}
		return { taken: [...taken.values()], isWhole };
	}

	/**
	 * @param {number} node an import
	 * @returns {void}
	 */
	readImport(node) {
		const { site, root, links } = this;
		const phase = site.textOf(Part.phase, node);
		if (phase !== null && phase !== "" && phase !== "evaluation") {
			throw new ModuleError(
				site.start(node),
				`\`import ${phase}\` has no meaning for code with ownership: import it as any other file`
			);
		}
		const {
			request,
			tail,
			there,
			isModule: isFromModule
		} = this.targetOf(node);
		const written = JSON.stringify(request);
		const specifiers = listOf(site, Field.specifiers, node);
		if (specifiers.length === 0) {
			links.bare.set(request, tail);
			this.link(node, [`const {} = require(${written});`]);
			return;
		}
		/** @type {Piece[]} */
		const pieces = [];
		/** @type {Piece[]} */
		const named = [];
		const add = (
			/** @type {string} */ name,
			/** @type {string} */ local,
			/** @type {number} */ at
		) => {
			named.push({
				text: `${named.length === 0 ? "" : ", "}${name === local ? local : `${NAME_REGEXP.test(name) ? name : JSON.stringify(name)}: ${local}`}`,
				at
			});
		};
		const take = (
			/** @type {string} */ name,
			/** @type {string} */ local,
			/** @type {number} */ at
		) => {
			// A class has one name, however often it is imported.
			if (this.classes.has(local)) return;
			if (there !== null && there.classes.get(name) === local) {
				this.classes.add(local);
			}
			add(name, local, at);
		};
		for (const specifier of specifiers) {
			const id = site.field(0, Field.local, specifier);
			let local = site.name(id);
			const at = site.start(specifier);
			const type = site.type(specifier);
			const name =
				type === NodeType.ImportNamespaceSpecifier
					? "*"
					: type === NodeType.ImportDefaultSpecifier
						? "default"
						: nameOf(site, site.field(0, Field.imported, specifier));
			const own = this.classNamed(there, name, local);
			if (own !== local) {
				for (const use of usesOf(site, root, local)) {
					const isKey = this.shorthands.has(site.start(use));
					this.replace(
						site.start(use),
						site.end(use),
						isKey ? `${local}: ${own}` : own
					);
				}
				this.renamed.set(local, own);
				this.renameTypes(local, own);
				local = own;
			}
			this.note(local, {
				name,
				request,
				tail,
				whole: "",
				isStar: false
			});
			if (name === "*" && isFromModule) {
				const { taken, isWhole } = this.membersOf(id, request, tail, there);
				for (const [member, given] of taken) take(member, given, at);
				if (!isWhole && taken.length > 0) continue;
			} else if (name !== "*" && (name !== "default" || isFromModule)) {
				take(name, local, at);
				continue;
			}
			// All that a CommonJS file exports is its default.
			pieces.push("const ", { text: local, at }, ` = require(${written}); `);
		}
		if (named.length > 0) {
			pieces.push("const { ", ...named, ` } = require(${written});`);
		} else if (pieces.every((piece) => typeof piece !== "object")) {
			pieces.push(`const {} = require(${written});`);
		}
		this.link(node, pieces);
	}

	/**
	 * @param {number} node an export of names, or of a declaration
	 * @returns {void}
	 */
	readNamed(node) {
		const { site, links } = this;
		const start = site.start(node);
		const declaration = site.field(0, Field.declaration, node);
		if (declaration !== 0) {
			const { namesOf } = require("./dynamic/scopes");

			const names =
				site.type(declaration) === NodeType.VariableDeclaration
					? listOf(site, Field.declarations, declaration).flatMap((item) =>
							namesOf(site, site.field(0, Field.id, item))
						)
					: [site.field(0, Field.id, declaration)];
			for (const id of names) {
				const name = site.name(id);
				this.exports.push({ name, local: name, at: site.start(id) });
			}
			this.replace(start, site.start(declaration));
			return;
		}
		const kept = listOf(site, Field.specifiers, node).map((specifier) => ({
			local: nameOf(site, site.field(0, Field.local, specifier)),
			name: nameOf(site, site.field(0, Field.exported, specifier)),
			at: site.start(specifier)
		}));
		if (site.field(0, Field.source, node) === 0) {
			this.exports.push(...kept);
			this.replace(
				start,
				site.end(node),
				this.source.slice(start, site.end(node)).replace(/[^\n]/g, "")
			);
			return;
		}
		const {
			request,
			tail,
			there: given,
			isModule: isFromModule
		} = this.targetOf(node);
		const written = JSON.stringify(request);
		if (kept.length === 0) {
			links.bare.set(request, tail);
			this.link(node, [`const {} = require(${written});`]);
			return;
		}
		/** @type {Piece[]} */
		const pieces = [];
		/** @type {string[]} */
		const named = [];
		for (const { local: there, name, at } of kept) {
			const local = this.classNamed(
				given,
				there,
				this.unusedName(`${name}$from`)
			);
			this.note(local, {
				name: there,
				request,
				tail,
				whole: "",
				isStar: false
			});
			this.exports.push({ name, local, at });
			if (this.classes.has(local)) continue;
			if (given !== null && given.classes.get(there) === local) {
				this.classes.add(local);
			}
			if (there === "default" && !isFromModule) {
				pieces.push(`const ${local} = require(${written}); `);
			} else {
				named.push(
					`${NAME_REGEXP.test(there) ? there : JSON.stringify(there)}: ${local}`
				);
			}
		}
		if (named.length > 0) {
			pieces.push(`const { ${named.join(", ")} } = require(${written});`);
		}
		this.link(node, pieces);
	}

	/**
	 * @param {number} node an export of all of another file
	 * @returns {void}
	 */
	readAll(node) {
		const { site, links } = this;
		const start = site.start(node);
		const { request, tail, there } = this.targetOf(node);
		const written = JSON.stringify(request);
		const exported = site.field(0, Field.exported, node);
		if (exported !== 0) {
			const name = nameOf(site, exported);
			const local = this.unusedName(`${name}$from`);
			this.note(local, {
				name: "*",
				request,
				tail,
				whole: "",
				isStar: false
			});
			this.exports.push({ name, local, at: start });
			this.link(node, [`const ${local} = require(${written});`]);
			return;
		}
		if (there === null) {
			throw new ModuleError(
				start,
				"code with ownership exports all of a module of its program only: name what this one gives"
			);
		}
		/** @type {string[]} */
		const named = [];
		for (const name of there.values) {
			if (name === "default") continue;
			const local = this.classNamed(
				there,
				name,
				this.unusedName(`${name}$from`)
			);
			this.note(local, {
				name,
				request,
				tail,
				whole: "",
				isStar: true
			});
			this.exports.push({ name, local, at: start });
			if (this.classes.has(local)) continue;
			if (there.classes.get(name) === local) this.classes.add(local);
			named.push(
				`${NAME_REGEXP.test(name) ? name : JSON.stringify(name)}: ${local}`
			);
		}
		if (named.length === 0) {
			links.bare.set(request, tail);
			this.link(node, [`const {} = require(${written});`]);
			return;
		}
		this.link(node, [`const { ${named.join(", ")} } = require(${written});`]);
	}

	/**
	 * @param {number} node an `export default`
	 * @returns {void}
	 */
	readDefault(node) {
		const { site, source, links } = this;
		const start = site.start(node);
		const inner = site.field(0, Field.declaration, node);
		const type = site.type(inner);
		const isClass = type === NodeType.ClassDeclaration;
		const isDeclaration = isClass || type === NodeType.FunctionDeclaration;
		const id = isDeclaration ? site.field(0, Field.id, inner) : 0;
		if (id !== 0 || type === NodeType.Identifier) {
			const local = site.name(id === 0 ? inner : id);
			this.exports.push({ name: "default", local, at: start });
			if (id === 0) {
				this.replace(
					start,
					site.end(node),
					source.slice(start, site.end(node)).replace(/[^\n]/g, "")
				);
			} else {
				this.replace(start, site.start(inner));
			}
			return;
		}
		const local = this.unusedName(
			isClass ? unnamedClass(this.filename || "") : "default$"
		);
		links.unnamed = local;
		this.exports.push({ name: "default", local, at: start });
		if (!isDeclaration) {
			this.replace(
				start,
				start +
					/** @type {RegExpExecArray} */ (
						/^export\s+default/.exec(source.slice(start))
					)[0].length,
				`const ${local} =`
			);
			return;
		}
		// It needs a name to be exported by.
		const at = site.start(inner);
		const word = /** @type {RegExpExecArray} */ (
			(isClass ? /^class/ : /^(?:async\s+)?function\s*\*?/).exec(
				source.slice(at)
			)
		)[0].length;
		this.replace(start, at);
		this.replace(at + word, at + word, ` ${local}`);
	}

	/**
	 * @returns {ReadModule} what to change, and what was imported and exported
	 */
	read() {
		const { site, root, source } = this;
		const statements = listOf(site, Field.body, root);
		for (const node of statements) {
			switch (site.type(node)) {
				case NodeType.ImportDeclaration:
					this.readImport(node);
					break;
				case NodeType.ExportNamedDeclaration:
					this.readNamed(node);
					break;
				case NodeType.ExportAllDeclaration:
					this.readAll(node);
					break;
				case NodeType.ExportDefaultDeclaration:
					this.readDefault(node);
			}
		}
		for (const item of this.exports) {
			item.local = this.renamed.get(item.local) || item.local;
		}
		// What the file exports by name goes before what it exports all of.
		/** @type {Map<string, { name: string, local: string, at: number }[]>} */
		const byName = new Map();
		for (const item of this.exports) {
			byName.set(item.name, [...(byName.get(item.name) || []), item]);
		}
		/** @type {{ name: string, local: string, at: number }[]} */
		const given = [];
		for (const items of byName.values()) {
			const own = items.find(({ local }) => {
				const link = this.links.imports.get(local);
				return link === undefined || !link.isStar;
			});
			given.push(own === undefined ? items[0] : own);
		}
		if (given.length > 0) {
			this.replace(
				source.length,
				source.length,
				"\nmodule.exports = { ",
				...given.map(({ name, local, at }, i) => ({
					text: `${i === 0 ? "" : ", "}${name === local ? name : `${NAME_REGEXP.test(name) ? name : JSON.stringify(name)}: ${local}`}`,
					at
				})),
				" };\n"
			);
		}
		const { edits, links, renamed, renames } = this;
		return { edits, links, renamed, renames };
	}
}

/**
 * @param {SyntaxTree} site a JavaScript file's tree
 * @param {number} root its program
 * @param {string} source its source
 * @param {string=} filename its absolute path
 * @returns {ReadModule | null} what makes it a CommonJS file, `null` when it is no module; what has no such form is thrown
 */
const readModule = (site, root, source, filename) =>
	isModule(site, root)
		? new ModuleReader(site, root, source, filename).read()
		: null;

/**
 * Makes the part the collector frees of a module one again.
 * @param {string} code that part, which requires and exports as CommonJS does
 * @param {ModuleLinks} links what the file imported and exported
 * @returns {string} it as a module, its lines kept
 */
const asModule = (code, links) => {
	/** @type {Edit[]} */
	const edits = [];
	const root = /** @type {number} */ (
		/** @type {unknown} */ (
			syntax.parser.parseProgram(code, 0, {
				sourceType: "module",
				importPhases: true
			})
		)
	);
	const site = /** @type {SyntaxTree} */ (syntax.parser.takeParsedTree());

	const { requestOf } = require("./dynamic/boundary");

	const replace = (/** @type {number} */ node, /** @type {string} */ text) => {
		const start = site.start(node);
		const end = site.end(node);
		const lines = code.slice(start, end).replace(/[^\n]/g, "");
		edits.push({ start, end, pieces: [`${text}${lines}`] });
	};
	/**
	 * @param {ImportLink} link an import
	 * @param {string} local its name here
	 * @returns {string} the import of it
	 */
	const importOf = ({ name, tail }, local) =>
		name === "*"
			? `import * as ${local} from ${tail};`
			: name === "default"
				? `import ${local} from ${tail};`
				: `import { ${NAME_REGEXP.test(name) ? name : JSON.stringify(name)} as ${local} } from ${tail};`;
	const tailOf = (/** @type {string} */ request) => {
		const named = [...links.imports.values()].find(
			(link) => link.request === request
		);
		return named === undefined ? links.bare.get(request) : named.tail;
	};
	try {
		/** @type {Map<string, string>} each member of an `import * as`, by the name it got */
		const members = new Map();
		/** @type {Set<string>} */
		const wholes = new Set();
		// Whether a default export without a name is made here, not taken.
		let isUnnamedHere = false;
		for (const statement of listOf(site, Field.body, root)) {
			const type = site.type(statement);
			if (type === NodeType.VariableDeclaration) {
				const [declarator] = listOf(site, Field.declarations, statement);
				const id = site.field(0, Field.id, declarator);
				let init = site.field(0, Field.init, declarator);
				if (
					init !== 0 &&
					site.type(id) === NodeType.Identifier &&
					site.name(id) === links.unnamed &&
					links.unnamed !== ""
				) {
					isUnnamedHere = true;
					edits.push({
						start: site.start(statement),
						end: site.start(init),
						pieces: [
							`export default ${code
								.slice(site.start(statement), site.start(init))
								.replace(/^[^=]*=/, "")
								.trimStart()}`
						]
					});
					continue;
				}
				while (
					init !== 0 &&
					site.type(init) === NodeType.ParenthesizedExpression
				) {
					init = site.field(0, Field.expression, init);
				}
				const request = requestOf(site, init);
				if (request === null) continue;
				const locals =
					site.type(id) === NodeType.Identifier
						? [site.name(id)]
						: listOf(site, Field.properties, id).map((property) => {
								const value = site.field(0, Field.value, property);
								return value !== 0 && site.type(value) === NodeType.Identifier
									? site.name(value)
									: "";
							});
				if (locals.length === 0) {
					const tail = tailOf(request);
					if (tail !== undefined) replace(statement, `import ${tail};`);
					continue;
				}
				const found = locals.map((local) => links.imports.get(local));
				if (
					found.length === 0 ||
					found.some((link) => link === undefined || link.request !== request)
				) {
					continue;
				}
				/** @type {Set<string>} */
				const written = new Set();
				for (const [i, local] of locals.entries()) {
					const link = /** @type {ImportLink} */ (found[i]);
					if (link.whole !== "" || link.name === "*") {
						const whole = link.whole === "" ? local : link.whole;
						if (link.whole !== "") members.set(local, `${whole}.${link.name}`);
						// Its members may be taken apart from it.
						if (wholes.has(whole)) continue;
						wholes.add(whole);
						written.add(`import * as ${whole} from ${link.tail};`);
					} else if (link.isStar) {
						written.add(`export * from ${link.tail};`);
					} else {
						written.add(importOf(link, local));
					}
				}
				replace(statement, [...written].join(" "));
				continue;
			}
			if (
				(type === NodeType.FunctionDeclaration ||
					type === NodeType.ClassDeclaration) &&
				links.unnamed !== ""
			) {
				const id = site.field(0, Field.id, statement);
				if (site.name(id) !== links.unnamed) continue;
				isUnnamedHere = true;
				const start = site.start(statement);
				edits.push(
					{ start, end: start, pieces: ["export default "] },
					{ start: site.start(id), end: site.end(id), pieces: [] }
				);
				continue;
			}
			if (type !== NodeType.ExpressionStatement) continue;
			const expression = site.field(0, Field.expression, statement);
			const request = requestOf(site, expression);
			if (request !== null) {
				const tail = tailOf(request);
				if (tail !== undefined) replace(statement, `import ${tail};`);
				continue;
			}
			if (site.type(expression) !== NodeType.AssignmentExpression) continue;
			const target = site.field(0, Field.left, expression);
			if (
				code.slice(site.start(target), site.end(target)) !== "module.exports"
			) {
				continue;
			}
			const given = site.field(0, Field.right, expression);
			/** @type {string[]} */
			const names = [];
			for (const property of listOf(site, Field.properties, given)) {
				const value = site.field(0, Field.value, property);
				// What only owned code has is no export here: importing it says so.
				if (site.type(value) !== NodeType.Identifier) continue;
				const local = site.name(value);
				const link = links.imports.get(local);
				if (
					(link !== undefined && link.isStar) ||
					(isUnnamedHere && local === links.unnamed)
				) {
					continue;
				}
				const name = nameOf(site, site.field(0, Field.key, property));
				names.push(
					name === local
						? name
						: `${local} as ${NAME_REGEXP.test(name) ? name : JSON.stringify(name)}`
				);
			}
			replace(statement, `export { ${names.join(", ")} };`);
		}
		if (members.size > 0) {
			site.findNode(root, (node) => {
				if (site.type(node) !== NodeType.Identifier) return undefined;
				const member = members.get(site.name(node));
				if (member !== undefined) {
					edits.push({
						start: site.start(node),
						end: site.end(node),
						pieces: [member]
					});
				}
				return undefined;
			});
		}
	} finally {
		site.release();
	}
	return addEdited(new EditedSource(code, edits));
};

/**
 * @param {string} source a JavaScript file's source
 * @returns {boolean} whether it may be a module
 */
const mayBeModule = (source) => MODULE_REGEXP.test(source);

module.exports = {
	ModuleError,
	asModule,
	headOf,
	isModule,
	mayBeModule,
	nameRegExp,
	readModule,
	unnamedClass,
	usesOf
};
