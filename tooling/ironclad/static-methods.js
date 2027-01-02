/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const syntax = require("../../lib/javascript/syntax");
const {
	currentRedirects,
	isExternal,
	keepsFiles,
	readSource
} = require("./externals");
const { withImplBlocks } = require("./impls");
const { assignedStaticsOf, requestOf } = require("./steps");
const { EditedSource } = require("./typescript/edits");

const { Field, Flag, NodeType, Part, parseProgram } = syntax.parser;
const JavascriptSourceProcessor = syntax.SourceProcessor;

/** @import { CollectedComment as Comment, JavascriptPath } from "../../lib/javascript/syntax-parser.js" */
/** @import { Edit } from "./typescript/edits.js" */

/**
 * Lowers each static method to a function of its module, as Rust's associated
 * function `A::make` is a plain `fn` in a namespace: `static make()` of `A`
 * becomes `function A$make()` past the file's end, and each `A.make` that names it
 * reads `A$make`. Every check of a function then holds for it.
 */

/**
 * A read of a member of a name, `A.make`, or of `super`.
 * @typedef {object} Use
 * @property {number} start where it starts
 * @property {number} end where it ends
 * @property {string} owner the name, the class around it for `super`
 * @property {string} member the member
 * @property {boolean} isSuper whether it is `super.make`
 * @property {boolean} isAtLoad whether it is outside every function, so runs as the file loads
 */

/**
 * A static method as it is written.
 * @typedef {object} StaticMethod
 * @property {number} docStart where the comments before it start, its own start for none
 * @property {number} docEnd where they end
 * @property {number} start where it starts
 * @property {number} parameters where its parameter list starts
 * @property {number} end where it ends
 * @property {string} keyword what makes a function of it, `function`, `async function` or `function*`
 * @property {Use[]} supers what it reads of `super`
 * @property {string} hidden a private name it reads, which only its class may, `""` for none
 */

/**
 * A class at a file's top level.
 * @typedef {object} StaticClass
 * @property {number} start where it starts
 * @property {string | null} parent the name it extends, `null` for none
 * @property {Map<string, StaticMethod>} methods its static methods, by name
 * @property {Map<string, string>} others each other static member, with what it is
 * @property {Set<string>} instance each method of its instances
 */

/**
 * A `require` naming what it takes.
 * @typedef {object} Taken
 * @property {string} filename the file it reads
 * @property {string} exported what it takes of that
 * @property {number} scope the list of statements it is in
 * @property {number} end where its statement ends
 */

/**
 * What a file has that a static method's name depends on.
 * @typedef {object} StaticFile
 * @property {string} code its source
 * @property {Map<string, StaticClass>} classes its classes
 * @property {Map<string, string>} aliases each top-level `const B = A`
 * @property {Map<string, Taken[]>} taken each name its `require`s give
 * @property {Map<string, string>} exports each name it exports, with its own for that
 * @property {Set<string>} shadowed each name something else declares too
 * @property {Set<string>} assigned each member given another value, `A.make = …`
 * @property {Set<string>} functions each of its functions a static method was lowered to
 * @property {Use[]} uses each read of a member of a name
 */

/**
 * Where a static method a name reaches is declared.
 * @typedef {object} Found
 * @property {string} filename its file
 * @property {string} className its class
 * @property {string} lowered the function it is lowered to
 * @property {string | null} reason why it is not lowered, `null` when it is
 * @property {string | null} taken the imported name it is reached through, `null` for a class of the file
 */

/**
 * A file with its static methods lowered.
 * @typedef {object} LoweredStatics
 * @property {string} code its source then
 * @property {InstanceType<typeof EditedSource> | null} edited where each place of that comes from, `null` when nothing changed
 * @property {{ start: number, message: string }[]} problems each read of a static member that is no function, by its place in `code`
 */

// Each function a static method was lowered to, `A$make`, as a program writes it, `A.make`.
/** @type {Map<string, string>} */
const loweredNames = new Map();

const FILES_KEPT = 1024;

/**
 * @param {string} name a function's name
 * @returns {string | undefined} the static method it was, `A.make`, `undefined` for a plain function
 */
const staticMethodNamed = (name) => loweredNames.get(name);

/**
 * @param {string} text a message
 * @returns {string} it with each lowered static method named as it is written
 */
const explainStatics = (text) =>
	loweredNames.size === 0
		? text
		: text.replace(/[\w$]+/g, (name) => loweredNames.get(name) || name);

/**
 * @param {string} code a file's source
 * @param {Comment[]} comments its comments, in source order
 * @param {number} position where a method starts
 * @returns {{ docStart: number, docEnd: number }} the run of comments right before it
 */
const commentsBefore = (code, comments, position) => {
	let docStart = position;
	let docEnd = position;
	for (let i = comments.length - 1; i >= 0; i--) {
		const { start, end } = comments[i];
		if (start >= docStart) continue;
		if (end > docStart || code.slice(end, docStart).trim() !== "") break;
		if (docEnd === position) docEnd = end;
		docStart = start;
	}
	return { docStart, docEnd };
};

/**
 * @param {JavascriptPath} site the path
 * @param {number} pattern what binds names, a parameter or a declaration
 * @param {(name: string) => void} add called with each name it binds
 * @returns {void}
 */
const eachBound = (site, pattern, add) => {
	if (pattern === 0) return;
	switch (site.type(pattern)) {
		case NodeType.Identifier:
			add(site.name(pattern));
			break;
		case NodeType.AssignmentPattern:
			eachBound(site, site.field(0, Field.left, pattern), add);
			break;
		case NodeType.Property:
			eachBound(site, site.field(0, Field.value, pattern), add);
			break;
		default:
			for (const child of site.children(pattern)) eachBound(site, child, add);
	}
};

/**
 * @param {JavascriptPath} site the path
 * @param {number} node a static member of a class
 * @returns {string} what it is, of those no function is
 */
const kindOfMember = (site, node) => {
	if (site.type(node) !== NodeType.MethodDefinition) return "a static field";
	return site.textOf(Part.kind, node) === "method"
		? "a static method with no plain name"
		: "a static accessor";
};

/**
 * @param {string} code a file's source
 * @param {string} filename its absolute path
 * @returns {StaticFile} what it has of static members
 */
const readFile = (code, filename) => {
	const { exportsOf, importOf } = require("./typecheck");

	/** @type {Comment[]} */
	const comments = [];
	parseProgram(code, 0, { sourceType: "script", comments });
	/** @type {StaticFile} */
	const found = {
		code,
		classes: new Map(),
		aliases: new Map(),
		taken: new Map(),
		exports: new Map(),
		shadowed: new Set(),
		assigned: new Set(),
		functions: new Set(),
		uses: []
	};
	const shadow = (/** @type {string} */ name) => {
		found.shadowed.add(name);
	};

	/**
	 * What is around a node.
	 * @typedef {object} Around
	 * @property {number} scope the innermost list of statements
	 * @property {boolean} isInFunction whether a function is around it
	 * @property {{ className: string, fn: number, supers: Use[], hidden: string } | null} member the static method whose `super` it would read
	 */

	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} node a class at the top level
	 * @param {Around} around what is around it
	 * @returns {void}
	 */
	const readClass = (site, node, around) => {
		const className = site.name(site.field(0, Field.id, node));
		const parent = site.field(0, Field.superClass, node);
		/** @type {StaticClass} */
		const own = {
			start: site.start(node),
			parent:
				parent !== 0 && site.type(parent) === NodeType.Identifier
					? site.name(parent)
					: null,
			methods: new Map(),
			others: new Map(),
			instance: new Set()
		};
		if (found.classes.has(className)) shadow(className);
		found.classes.set(className, own);
		if (parent !== 0) visit(site, parent, around);
		const body = site.field(0, Field.body, node);
		for (let i = 0; i < site.fieldCount(Field.body, body); i++) {
			const member = site.field(i, Field.body, body);
			if (site.type(member) === NodeType.StaticBlock) {
				visit(site, member, around);
				continue;
			}
			const isStatic = site.flag(Flag.static, member);
			const fn = site.field(0, Field.value, member);
			const reads = {
				className,
				fn,
				supers: /** @type {Use[]} */ ([]),
				hidden: ""
			};
			visit(site, member, isStatic ? { ...around, member: reads } : around);
			const key = site.field(0, Field.key, member);
			const name = site.source(site.start(key), site.end(key));
			if (!isStatic) {
				if (site.type(member) === NodeType.MethodDefinition) {
					own.instance.add(name);
				}
				continue;
			}
			if (
				site.type(member) !== NodeType.MethodDefinition ||
				site.textOf(Part.kind, member) !== "method" ||
				site.flag(Flag.computed, member) ||
				site.type(key) !== NodeType.Identifier
			) {
				own.others.set(name, kindOfMember(site, member));
				continue;
			}
			const isAsync = site.flag(Flag.async, fn) ? "async " : "";
			if (own.methods.has(name)) {
				own.others.set(name, "declared twice");
			}
			own.methods.set(name, {
				...commentsBefore(code, comments, site.start(member)),
				start: site.start(member),
				parameters: site.start(fn),
				end: site.end(member),
				keyword: `${isAsync}function${site.flag(Flag.generator, fn) ? "*" : ""}`,
				supers: reads.supers,
				hidden: reads.hidden
			});
		}
	};

	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} node a declaration of variables
	 * @param {Around} around what is around it
	 * @returns {void}
	 */
	const readVariables = (site, node, around) => {
		const count = site.fieldCount(Field.declarations, node);
		for (let i = 0; i < count; i++) {
			const declarator = site.field(i, Field.declarations, node);
			const id = site.field(0, Field.id, declarator);
			const init = site.field(0, Field.init, declarator);
			const imported = importOf(site, declarator, filename);
			if (imported !== null) {
				for (const [exported, local] of imported.names) {
					const known = found.taken.get(local) || [];
					known.push({
						filename: imported.filename,
						exported,
						scope: around.scope,
						end: site.end(node)
					});
					found.taken.set(local, known);
				}
			} else if (
				!around.isInFunction &&
				site.type(id) === NodeType.Identifier &&
				init !== 0 &&
				site.type(init) === NodeType.Identifier &&
				site.textOf(Part.kind, node) === "const"
			) {
				found.aliases.set(site.name(id), site.name(init));
			} else {
				eachBound(site, id, shadow);
			}
		}
	};

	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} node a member expression
	 * @param {Around} around what is around it
	 * @returns {Use | null} what it reads, `null` for anything but `A.make` and `super.make`
	 */
	const useOf = (site, node, { isInFunction, member }) => {
		const object = site.field(0, Field.object, node);
		const property = site.field(0, Field.property, node);
		const isSuper = site.type(object) === NodeType.Super;
		if (isSuper ? member === null : site.type(object) !== NodeType.Identifier) {
			return null;
		}
		const isPlain =
			!site.flag(Flag.computed, node) && !site.flag(Flag.optional, node);
		return {
			start: site.start(node),
			end: site.end(node),
			owner: isSuper && member !== null ? member.className : site.name(object),
			member: isPlain ? site.name(property) : "",
			isSuper,
			isAtLoad: !isInFunction
		};
	};

	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} node a node
	 * @param {Around} around what is around it
	 * @returns {void}
	 */
	const visit = (site, node, around) => {
		let within = around;
		switch (site.type(node)) {
			case NodeType.ClassDeclaration:
				if (site.type(around.scope) === NodeType.Program) {
					readClass(site, node, around);
					return;
				}
				eachBound(site, site.field(0, Field.id, node), shadow);
				within = { ...around, member: null };
				break;
			case NodeType.ClassExpression:
				eachBound(site, site.field(0, Field.id, node), shadow);
				within = { ...around, member: null };
				break;
			case NodeType.FunctionDeclaration:
			case NodeType.FunctionExpression:
			case NodeType.ArrowFunctionExpression:
				if (site.type(node) !== NodeType.ArrowFunctionExpression) {
					eachBound(site, site.field(0, Field.id, node), (name) => {
						(loweredNames.has(name) ? found.functions : found.shadowed).add(
							name
						);
					});
				}
				for (let i = 0; i < site.fieldCount(Field.params, node); i++) {
					eachBound(site, site.field(i, Field.params, node), shadow);
				}
				// An arrow reads the `super` around it, any other function its own.
				within = {
					...around,
					isInFunction: true,
					member:
						around.member !== null &&
						(around.member.fn === node ||
							site.type(node) === NodeType.ArrowFunctionExpression)
							? around.member
							: null
				};
				break;
			case NodeType.CatchClause:
				eachBound(site, site.field(0, Field.param, node), shadow);
				break;
			case NodeType.PrivateIdentifier:
				if (around.member !== null) {
					around.member.hidden = site.source(site.start(node), site.end(node));
				}
				break;
			case NodeType.BlockStatement:
				within = { ...around, scope: node };
				break;
			case NodeType.VariableDeclaration:
				readVariables(site, node, around);
				break;
			case NodeType.AssignmentExpression: {
				const left = site.field(0, Field.left, node);
				const use =
					site.type(left) === NodeType.MemberExpression
						? useOf(site, left, around)
						: null;
				if (use !== null && use.member !== "") {
					found.assigned.add(`${use.owner}.${use.member}`);
					visit(site, site.field(0, Field.right, node), around);
					return;
				}
				if (site.type(left) !== NodeType.MemberExpression) {
					eachBound(site, left, shadow);
				}
				break;
			}
			case NodeType.MemberExpression: {
				const use = useOf(site, node, around);
				if (use === null) break;
				if (use.isSuper && around.member !== null) {
					around.member.supers.push(use);
				} else if (use.member !== "") {
					found.uses.push(use);
				}
				break;
			}
		}
		for (const child of site.children(node)) visit(site, child, within);
	};

	new JavascriptSourceProcessor()
		.use({
			[NodeType.Program]: (site) => {
				for (let i = 0; i < site.fieldCount(Field.body, site.node); i++) {
					const statement = site.field(i, Field.body, site.node);
					for (const [name, local] of exportsOf(site, statement) || []) {
						if (local !== null) found.exports.set(name, local);
					}
					visit(site, statement, {
						scope: site.node,
						isInFunction: false,
						member: null
					});
				}
			}
		})
		.process(code, { sourceType: "script" });
	return found;
};

// What each file has, by its path, while its source stays the same.
/** @type {Map<string, StaticFile>} */
const files = new Map();

/**
 * @param {string} filename an absolute path
 * @returns {string | null} the source of a file a program may take a class of, `null` for none
 */
const sourceOf = (filename) => {
	if (filename.endsWith(".json") || isExternal(filename)) return null;
	try {
		return withImplBlocks(readSource(filename));
	} catch (_err) {
		return null;
	}
};

/** Finds the static methods names stand for, following each file's `require`s. */
class StaticReader {
	/**
	 * @param {string} filename the file read, by its absolute path
	 * @param {StaticFile} file what it has
	 */
	constructor(filename, file) {
		/** @type {Map<string, StaticFile | null>} */
		this.files = new Map([[filename, file]]);
		/** @type {Map<string, string | null>} */
		this.sources = new Map();
		/** @type {Set<string>} */
		this.asked = new Set();
	}

	/**
	 * @param {string} filename an absolute path
	 * @returns {StaticFile | null} what that file has, `null` when it cannot be read
	 */
	fileOf(filename) {
		let file = this.files.get(filename);
		if (file !== undefined) return file;
		const code = sourceOf(filename);
		this.sources.set(filename, code);
		const known = files.get(filename);
		if (known !== undefined && known.code === code) {
			file = known;
		} else {
			file = null;
			// One with no class has no static method, and gives none on without an import.
			if (code !== null && /\bclass\b|\brequire\(/.test(code)) {
				try {
					file = readFile(code, filename);
				} catch (_err) {
					// One that does not parse declares nothing: its checker says why.
				}
			}
			if (file !== null) {
				if (files.size === FILES_KEPT) files.clear();
				files.set(filename, file);
			}
		}
		this.files.set(filename, file);
		return file;
	}

	/**
	 * @param {string} filename a file
	 * @param {string} name a name there
	 * @param {string} member a member read of it
	 * @param {number=} depth how many names were followed to it
	 * @returns {Found | null} the static member it is, `null` for anything else
	 */
	find(filename, name, member, depth = 0) {
		const file = this.fileOf(filename);
		if (file === null || depth > 64) return null;
		const own = file.classes.get(name);
		const taken = file.taken.get(name);
		const alias = file.aliases.get(name);
		/** @type {Found | null} */
		let found = null;
		if (own !== undefined) {
			const lowered = `${name}$${member}`;
			const other = own.others.get(member);
			const method = own.methods.get(member);
			if (other !== undefined || method !== undefined) {
				return {
					filename,
					className: name,
					lowered,
					reason:
						other !== undefined
							? `\`${name}.${member}\` is ${other}: a static member that compiles is a method declared once, so make it a \`const\` or a function of the module`
							: this.reasonOf(filename, file, name, member),
					taken: null
				};
			}
			if (file.functions.has(lowered)) {
				found = {
					filename,
					className: name,
					lowered,
					reason: null,
					taken: null
				};
			} else if (own.parent !== null) {
				found = this.find(filename, own.parent, member, depth + 1);
			}
			if (found === null && own.instance.has(member)) {
				found = {
					filename,
					className: name,
					lowered,
					reason: `\`${name}.${member}\` is a method of its instances, and the class is none: call it on one, or make it \`static\``,
					taken: null
				};
			}
		} else if (taken !== undefined) {
			const [{ filename: from, exported }] = taken;
			const theirs = this.fileOf(from);
			const local = theirs === null ? undefined : theirs.exports.get(exported);
			if (
				local !== undefined &&
				taken.every(
					(other) => other.filename === from && other.exported === exported
				)
			) {
				found = this.find(from, local, member, depth + 1);
			}
			if (found !== null) found = { ...found, taken: name };
		} else if (alias !== undefined) {
			found = this.find(filename, alias, member, depth + 1);
		}
		if (found === null || found.reason !== null) return found;
		if (found.taken !== null && file.code.includes(found.lowered)) {
			found.reason = `\`${name}.${member}\` is compiled under its two names joined by \`$\`, a name this file has already: rename that`;
		} else if (file.assigned.has(`${name}.${member}`)) {
			found.reason = `\`${name}.${member}\` is given another value: a static method keeps the function it is declared with`;
		} else if (file.shadowed.has(name)) {
			found.reason = `\`${name}\` names something else in this file too: rename that, so \`${name}.${member}\` is one function`;
		}
		return found;
	}

	/**
	 * @param {string} filename a file
	 * @param {StaticFile} file what it has
	 * @param {string} className a class of it
	 * @param {string} member a static method of that
	 * @returns {string | null} why it stays in its class, `null` when it is lowered
	 */
	reasonOf(filename, file, className, member) {
		const { supers, hidden } = /** @type {StaticMethod} */ (
			/** @type {StaticClass} */ (file.classes.get(className)).methods.get(
				member
			)
		);
		const written = `${className}.${member}`;
		if (file.assigned.has(written)) {
			return `\`${written}\` is given another value: a static method keeps the function it is declared with`;
		}
		if (file.shadowed.has(className)) {
			return `\`${className}\` names something else in its file too: rename that, so \`${written}\` is one function`;
		}
		const lowered = `${className}$${member}`;
		// `A$b.c` and `A.b$c` would be one function.
		const isShared = [...file.classes].some(
			([name, { methods }]) =>
				name !== className &&
				lowered.startsWith(`${name}$`) &&
				methods.has(lowered.slice(name.length + 1))
		);
		if (isShared || file.code.includes(lowered)) {
			return `\`${written}\` is compiled under its two names joined by \`$\`, a name its file has already`;
		}
		if (hidden !== "") {
			return `\`${written}\` reads the private name \`${hidden}\`, which a function of the module cannot`;
		}
		const key = `${filename}\0${written}`;
		// One that reaches itself through `super` cannot.
		if (this.asked.has(key)) return null;
		this.asked.add(key);
		const unknown = supers.find((use) => {
			const above = this.above(filename, className, use.member);
			return above === null || above.reason !== null;
		});
		this.asked.delete(key);
		return unknown === undefined
			? null
			: `\`${written}\` reads of \`super\` what is no static method of a class above it`;
	}

	/**
	 * @param {string} filename a file
	 * @param {string} className a class of it
	 * @param {string} member a member read of `super` in a static method of that
	 * @returns {Found | null} the static member it is
	 */
	above(filename, className, member) {
		const file = /** @type {StaticFile} */ (this.fileOf(filename));
		const { parent } = /** @type {StaticClass} */ (file.classes.get(className));
		return parent === null || member === ""
			? null
			: this.find(filename, parent, member, 1);
	}
}

/**
 * @param {string} code a file's source
 * @param {string} filename its absolute path
 * @param {StaticFile} file what it has
 * @param {StaticReader} reader what finds each name's static methods
 * @returns {LoweredStatics} it with its static methods lowered
 */
const lowerFile = (code, filename, file, reader) => {
	/** @type {Edit[]} */
	const edits = [];
	/** @type {{ start: number, message: string }[]} */
	const problems = [];
	// Each function another file declares, by the list of statements it is taken in.
	/** @type {Set<string>} */
	const imported = new Set();
	/**
	 * @param {Use} use what names a static method
	 * @param {Found} found that method
	 */
	const rename = ({ start, end }, found) => {
		edits.push({
			start,
			end,
			pieces: [{ text: found.lowered, at: start }]
		});
		loweredNames.set(
			found.lowered,
			`${found.className}.${found.lowered.slice(found.className.length + 1)}`
		);
		if (found.taken === null) return;
		const places = /** @type {Taken[]} */ (file.taken.get(found.taken));
		for (const { scope, end: at } of places) {
			const key = `${scope}\0${found.lowered}`;
			if (imported.has(key)) continue;
			imported.add(key);
			edits.push({
				start: at,
				end: at,
				pieces: [
					` const { ${found.lowered} } = require("${requestOf(filename, found.filename)}");`
				]
			});
		}
	};
	/** @type {([number, number] | string | { text: string, at: number })[]} */
	const tail = [];
	for (const [className, { methods, others }] of file.classes) {
		for (const [name, method] of methods) {
			if (
				others.has(name) ||
				reader.reasonOf(filename, file, className, name) !== null
			) {
				continue;
			}
			const { docStart, docEnd, start, parameters, end, supers } = method;
			for (const use of supers) {
				rename(
					use,
					/** @type {Found} */ (reader.above(filename, className, use.member))
				);
			}
			const lowered = `${className}$${name}`;
			loweredNames.set(lowered, `${className}.${name}`);
			// Blank where it was, so every place after it stays.
			edits.push({
				start: docStart,
				end,
				pieces: [
					{
						text: code.slice(docStart, end).replace(/[^\n]/g, " "),
						at: docStart
					}
				]
			});
			tail.push(
				"\n",
				[docStart, docEnd],
				{ text: `\n${method.keyword} ${lowered}`, at: start },
				[parameters, end],
				"\n"
			);
		}
	}
	for (const use of file.uses) {
		const found = reader.find(filename, use.owner, use.member);
		if (found === null) continue;
		let { reason } = found;
		const own = file.classes.get(use.owner);
		if (reason === null && use.isAtLoad && own && use.start < own.start) {
			reason = `\`${use.owner}\` is read before its class is declared, which throws a \`ReferenceError\` in Node.js`;
		}
		if (reason === null) rename(use, found);
		else problems.push({ start: use.start, message: reason });
	}
	if (edits.length === 0) return { code, edited: null, problems };
	if (tail.length > 0) {
		edits.push({ start: code.length, end: code.length, pieces: tail });
	}
	const edited = new EditedSource(code, edits);
	return {
		code: edited.code,
		edited,
		problems: problems.map(({ start, message }) => ({
			start: edited.placeOf(start),
			message
		}))
	};
};

/**
 * @param {string} code a file's source
 * @param {string} filename its absolute path
 * @returns {boolean} whether it may declare or name a static member
 */
const mayHaveStatics = (code, filename) => {
	if (/\bstatic\b/.test(code)) return true;
	if (!/\bclass\b|\brequire\(/.test(code)) return false;
	for (const [, taken] of code.matchAll(
		/\bconst\s+(\{[^}]*\}|[\w$]+)\s*=\s*require\(\s*"\./g
	)) {
		for (const [name] of taken.matchAll(/[\w$]+/g)) {
			if (/^[A-Z]/.test(name) && code.includes(`${name}.`)) return true;
		}
	}
	return assignedStaticsOf(filename).size > 0;
};

/**
 * What a file was lowered to, and what that depends on.
 * @typedef {object} KnownStatics
 * @property {string} source what was lowered
 * @property {Map<string, string | null>} sources the sources of the other files read for it
 * @property {Map<string, string>} redirects what files were read in place of others then
 * @property {number} program the program it was last asked for by, whose files stay the same, `0` for none
 * @property {LoweredStatics} lowered what it was lowered to
 */

// What each file was lowered to, by its path, the last first.
/** @type {Map<string, KnownStatics[]>} */
const known = new Map();

/**
 * @param {string} code a file's source, its impl blocks and steps linked
 * @param {string} filename its absolute path
 * @param {number} program the number of the program being compiled, `0` for none
 * @returns {LoweredStatics} it with each static method a function of the module, `A$make`, and each `A.make` naming one
 */
const lowerStatics = (code, filename, program) => {
	const redirects = currentRedirects();
	const before = known.get(filename) || [];
	for (const entry of before) {
		if (entry.source !== code || entry.redirects !== redirects) continue;
		if (!keepsFiles() && (program === 0 || entry.program !== program)) {
			if ([...entry.sources].some(([name, text]) => sourceOf(name) !== text)) {
				continue;
			}
			entry.program = program;
		}
		return entry.lowered;
	}
	/** @type {LoweredStatics} */
	let lowered = { code, edited: null, problems: [] };
	/** @type {Map<string, string | null>} */
	let sources = new Map();
	if (mayHaveStatics(code, filename)) {
		/** @type {StaticFile | null} */
		let file = null;
		try {
			file = readFile(code, filename);
		} catch (_err) {
			// One that does not parse is refused by what reads it next.
		}
		if (file !== null) {
			for (const name of assignedStaticsOf(filename)) file.assigned.add(name);
			const reader = new StaticReader(filename, file);
			lowered = lowerFile(code, filename, file, reader);
			({ sources } = reader);
		}
	}
	// The file as written, as lowered, and with the copies of its generics.
	known.set(filename, [
		{ source: code, sources, redirects, program, lowered },
		...before.filter(({ source }) => source !== code).slice(0, 2)
	]);
	return lowered;
};

module.exports = { explainStatics, lowerStatics, staticMethodNamed };
