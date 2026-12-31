/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const crypto = require("crypto");
const syntax = require("../../lib/javascript/syntax");
const { explainStatics, lowerStatics } = require("./static-methods");

const { Field, Flag, NodeType, Part, parseProgram } = syntax.parser;

/** @import { CollectedComment as Comment, JavascriptPath } from "../../lib/javascript/syntax-parser.js" */
/** @import { HostMember } from "./typecheck.js" */
/** @import { Edit, EditedSource } from "./typescript/edits.js" */

/**
 * Compiles a generic, a function or class with `@template T`, as Rust does:
 * one copy for each set of types the program uses it with. A copy is written
 * into its file's source as a person would write it, the template replaced and
 * each call naming its copy, so nothing after this knows of generics.
 *
 * The checker finds which copies there are: it asks for one where a call or a
 * type gives a generic its types. Each round checks the sources with the
 * copies found so far, until a round asks for none.
 */

/**
 * @typedef {object} Template
 * @property {string} name its name
 * @property {string | null} bound what it extends, `{Module}` of `@template {Module} T`
 * @property {string | null} fallback what it is where nothing says, `Node` of `[T=Node]`
 */

/**
 * A function or class with templates.
 * @typedef {object} Generic
 * @property {"function" | "class" | "method"} kind what it is
 * @property {string} name its name in its file, `Class.method` for a method
 * @property {string} owner a method's class as it is compiled, a copy of a generic one too; `""` for any other
 * @property {string} segment the copy of a class a method is in, `""` for none
 * @property {string} filename the file declaring it
 * @property {Template[]} templates its templates, in order
 * @property {boolean} isBounded whether a bound is a type for each of them, which it is compiled for as it is written
 * @property {string} doc the JSDoc of the function, or of the class's constructor
 * @property {string[]} parameters the names of its parameters, or of the constructor's, `""` for one taken apart
 * @property {boolean} hasRest whether the last one is a rest parameter
 * @property {number} start where its JSDoc starts
 * @property {number} end where it ends
 * @property {[number, number, string]} heading what is replaced to name a copy: from where to where, and what comes before the name
 * @property {[number, number][]} comments each comment in it
 * @property {[number, number][]} aliases each `const other = first;` naming it so
 */

/**
 * A type a template stands for, as every file can read it.
 * @typedef {object} Given
 * @property {string} type the type
 * @property {[string, string][]} classes each class it names, with the file declaring it
 * @property {[string, [string, string | null][]][]} records each record it holds, with its fields
 * @property {[string, string][]} families each form of a record family it holds, with the family's record
 * @property {[string, Map<string, HostMember>][]} hosts each host object type it holds
 * @property {string} shape the type written without numbers that depend on the order files are read
 * @property {number} depth how deep its types nest
 */

/**
 * @typedef {object} Copy
 * @property {string} name its name
 * @property {Generic} generic what it is a copy of
 * @property {string[]} types the type each template stands for
 * @property {string[]} aliases the name each is written by
 * @property {Given[]} given those types, as every file reads them
 * @property {[string, string][]} containers each parameter written `Iterable<T>` or `ArrayLike<T>` a call gives something else than an array, with the name of its type
 * @property {[string, Given][]} held those types, as every file reads them
 */

/**
 * A file's source and what goes in it.
 * @typedef {object} GenericFile
 * @property {string} source its source
 * @property {Map<string, Generic>} generics those it declares, by name
 * @property {Map<string, Map<string, Generic>>} methods the generic methods of each class it declares, by its name and theirs
 * @property {Map<string, Copy>} copies the copies of them, by name, a method's as `Class.method`
 * @property {Map<string, string>} sites each name replaced by a copy's: by the copy it is in and its place in the source
 * @property {Map<string, { name: string, from: string }>} imports each copy it takes of another file, by its name here, with its own and that file
 * @property {Set<string>} exported each copy another file takes
 * @property {Set<string>} kept each generic something names as it is written
 * @property {Set<string>} overriding each generic method that overrides one that is no generic, which stays for a call of that to find
 * @property {Written | null} written the source with what earlier rounds asked for, `null` when it is to be made
 * @property {boolean} isStale whether this round asked for more
 */

/**
 * @typedef {object} Part
 * @property {number} out where it starts in the result
 * @property {number} at where its text starts in the source
 * @property {string} owner the copy it is, `""` for the file's own code
 * @property {InstanceType<typeof EditedSource>} edited its text
 */

/** @typedef {{ code: string, parts: Part[] }} Written */

// How deep a type may nest before a generic that calls itself with a deeper one is refused.
const DEPTH_LIMIT = 64;

// How many copies one file's generics may have, for one whose types only ever change.
const COPY_LIMIT = 1000;

// The longest a type's readable part of a copy's name gets.
const NAME_LENGTH = 32;

const GIVEN_MARK = "of$";

const TEMPLATE_TAG_REGEXP = /@template\b[^\n@]*?(?=\*\/|\n|@|$)/g;

/**
 * @param {string} text a text
 * @param {number} start where a bracket opens
 * @returns {number} where what it opens ends, past its closing bracket, or the text's end
 */
const closingOf = (text, start) => {
	let depth = 0;
	for (let at = start; at < text.length; at++) {
		if ("{[(<".includes(text[at])) {
			depth++;
		} else if (
			("}])".includes(text[at]) ||
				(text[at] === ">" && text[at - 1] !== "=")) &&
			--depth === 0
		) {
			return at + 1;
		}
	}
	return text.length;
};

/**
 * @param {string} doc a JSDoc comment
 * @returns {Template[]} each template it declares, in order
 */
const readTemplates = (doc) => {
	/** @type {Template[]} */
	const templates = [];
	for (const { index, 0: tag } of doc.matchAll(/@template\s+/g)) {
		let at = index + tag.length;
		/** @type {string | null} */
		let bound = null;
		if (doc[at] === "{") {
			const end = closingOf(doc, at);
			bound = doc
				.slice(at + 1, end - 1)
				.replace(/\n\s*\*/g, " ")
				.trim();
			at = doc.length - doc.slice(end).trimStart().length;
		}
		if (doc[at] === "[") {
			const inner = doc.slice(at + 1, closingOf(doc, at) - 1);
			const equals = inner.indexOf("=");
			templates.push({
				name: (equals === -1 ? inner : inner.slice(0, equals)).trim(),
				bound,
				fallback: equals === -1 ? null : inner.slice(equals + 1).trim()
			});
			continue;
		}
		const names = /^[A-Za-z_$][\w$]*(?:\s*,\s*[A-Za-z_$][\w$]*)*/.exec(
			doc.slice(at)
		);
		for (const name of names === null ? [] : names[0].split(/\s*,\s*/)) {
			templates.push({ name, bound, fallback: null });
		}
	}
	return templates;
};

/**
 * @param {string[]} names names
 * @returns {RegExp} what finds each where it names a type, not a field
 */
const namesRegExp = (names) =>
	new RegExp(
		`(?<![\\w$"']|(?:^|[^.])\\.)(?:${names
			.map((name) => name.replace(/\$/g, "\\$"))
			.join("|")})(?![\\w$"'(]|\\??:)`,
		"g"
	);

/**
 * @param {string} bound what a template extends
 * @returns {boolean} whether no one type is laid out as it, so that each type given is
 */
const isOpenBound = (bound) =>
	/^(?:object|unknown|any|\{[^]*\})$/.test(bound.trim());

/**
 * @param {JavascriptPath} site the path
 * @param {number} fn a function
 * @param {string} doc its JSDoc
 * @returns {{ parameters: string[], hasRest: boolean }} its parameters' names, one taken apart by the name its tag gives it
 */
const readParameters = (site, fn, doc) => {
	const tagged = require("./typecheck").taggedNames(doc);

	/** @type {string[]} */
	const parameters = [];
	let hasRest = false;
	for (let i = 0; i < site.fieldCount(Field.params, fn); i++) {
		let parameter = site.field(i, Field.params, fn);
		if (site.type(parameter) === NodeType.AssignmentPattern) {
			parameter = site.field(0, Field.left, parameter);
		} else if (site.type(parameter) === NodeType.RestElement) {
			hasRest = true;
			parameter = site.field(0, Field.argument, parameter);
		}
		parameters.push(
			site.type(parameter) === NodeType.Identifier
				? site.name(parameter)
				: tagged.length === site.fieldCount(Field.params, fn)
					? tagged[i]
					: ""
		);
	}
	return { parameters, hasRest };
};

/**
 * @param {string} source a file's source
 * @param {string} filename its absolute path
 * @returns {{ generics: Map<string, Generic>, methods: Map<string, Map<string, Generic>> }} each generic function and class it declares, by name, and each class's generic methods
 */
const readGenerics = (source, filename) => {
	/** @type {Map<string, Generic>} */
	const generics = new Map();
	/** @type {Map<string, Map<string, Generic>>} */
	const methods = new Map();
	if (!source.includes("@template")) return { generics, methods };

	const {
		docBefore,
		exportedFunction,
		overloadsBefore
	} = require("./typecheck");

	/** @type {Comment[]} */
	const comments = [];
	parseProgram(source, 0, { sourceType: "script", comments });
	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} statement a top-level statement, or a method
	 * @param {"function" | "class" | "method"} kind what it declares
	 * @param {string} name its name
	 * @param {number} fn the function, a class's constructor, `0` for none
	 * @param {[number, number, string]} heading what names a copy
	 * @param {Map<string, Generic>=} into where it goes, by default with the file's own
	 */
	const add = (site, statement, kind, name, fn, heading, into = generics) => {
		const start = site.start(statement);
		const doc = docBefore(source, comments, start);
		// One with `@overload`s is copied for each of those instead.
		const templates =
			/@typedef\b/.test(doc) ||
			overloadsBefore(source, comments, start).length > 0
				? []
				: readTemplates(doc);
		const end = site.end(statement);
		let open = templates
			.filter(
				({ bound, fallback }) =>
					(fallback === null || kind === "class") &&
					(bound === null || isOpenBound(bound))
			)
			.map((template) => template.name);
		const isBounded =
			open.length === 0 &&
			kind !== "class" &&
			templates.length > 0 &&
			templates.every(({ fallback }) => fallback === null);
		if (isBounded) open = templates.map((template) => template.name);
		if (open.length === 0) return;
		const docStart = source.lastIndexOf(doc, start);
		/** @type {[number, number][]} */
		const inside = comments
			.filter((comment) => comment.start >= docStart && comment.end <= end)
			.map((comment) => [comment.start, comment.end]);
		// One no type mentions is no different for any type.
		if (
			(kind === "class" ? inside : [[docStart, start]]).every(
				([from, to]) =>
					!namesRegExp(open).test(
						source
							.slice(from, to)
							.replace(TEMPLATE_TAG_REGEXP, "")
							.replace(/@typedef[^]*/, "")
					)
			)
		) {
			return;
		}
		const dot = name.indexOf(".");
		into.set(kind === "method" ? name.slice(dot + 1) : name, {
			kind,
			name,
			owner: kind === "method" ? name.slice(0, dot) : "",
			segment: "",
			filename,
			templates,
			isBounded,
			doc:
				kind !== "class"
					? doc
					: fn === 0
						? ""
						: docBefore(source, comments, fn),
			...(kind !== "class"
				? readParameters(site, fn, doc)
				: fn === 0
					? { parameters: [], hasRest: false }
					: constructorOf(site, statement)),
			start: docStart,
			end,
			heading,
			comments: inside,
			aliases: []
		});
	};
	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} node a class
	 * @returns {{ parameters: string[], hasRest: boolean, start: number }} what its constructor takes, and where it starts, `0` for none
	 */
	const constructorOf = (site, node) => {
		const body = site.field(0, Field.body, node);
		for (let i = 0; i < site.fieldCount(Field.body, body); i++) {
			const member = site.field(i, Field.body, body);
			if (
				site.type(member) === NodeType.MethodDefinition &&
				site.type(site.field(0, Field.key, member)) === NodeType.Identifier &&
				site.name(site.field(0, Field.key, member)) === "constructor"
			) {
				return {
					...readParameters(
						site,
						site.field(0, Field.value, member),
						docBefore(source, comments, site.start(member))
					),
					start: site.start(member)
				};
			}
		}
		return { parameters: [], hasRest: false, start: 0 };
	};
	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} node a class
	 * @param {string} className its name
	 */
	const addMethods = (site, node, className) => {
		/** @type {Map<string, Generic>} */
		const own = new Map();
		const body = site.field(0, Field.body, node);
		for (let i = 0; i < site.fieldCount(Field.body, body); i++) {
			const member = site.field(i, Field.body, body);
			const key = site.field(0, Field.key, member);
			if (
				site.type(member) !== NodeType.MethodDefinition ||
				site.textOf(Part.kind, member) !== "method" ||
				site.flag(Flag.static, member) ||
				site.flag(Flag.computed, member) ||
				site.type(key) !== NodeType.Identifier
			) {
				continue;
			}
			add(
				site,
				member,
				"method",
				`${className}.${site.name(key)}`,
				site.field(0, Field.value, member),
				[site.start(key), site.end(key), ""],
				own
			);
		}
		if (own.size > 0) methods.set(className, own);
	};
	new syntax.SourceProcessor()
		.use({
			[NodeType.Program]: (site) => {
				for (let i = 0; i < site.fieldCount(Field.body, site.node); i++) {
					const statement = site.field(i, Field.body, site.node);
					const type = site.type(statement);
					if (
						type === NodeType.FunctionDeclaration ||
						type === NodeType.ClassDeclaration
					) {
						const id = site.field(0, Field.id, statement);
						const isClass = type === NodeType.ClassDeclaration;
						add(
							site,
							statement,
							isClass ? "class" : "function",
							site.name(id),
							isClass ? constructorOf(site, statement).start : statement,
							[site.start(id), site.end(id), ""]
						);
						if (isClass) addMethods(site, statement, site.name(id));
						continue;
					}
					if (
						type === NodeType.VariableDeclaration &&
						site.fieldCount(Field.declarations, statement) === 1
					) {
						const declarator = site.field(0, Field.declarations, statement);
						const id = site.field(0, Field.id, declarator);
						const init = site.field(0, Field.init, declarator);
						if (
							site.type(id) === NodeType.Identifier &&
							(site.type(init) === NodeType.ArrowFunctionExpression ||
								site.type(init) === NodeType.FunctionExpression)
						) {
							add(site, statement, "function", site.name(id), init, [
								site.start(id),
								site.end(id),
								""
							]);
						}
						// `const other = first;`: the same generic by another name.
						const named =
							site.type(init) === NodeType.Identifier
								? generics.get(site.name(init))
								: undefined;
						if (site.type(id) === NodeType.Identifier && named !== undefined) {
							generics.set(site.name(id), named);
							named.aliases.push([site.start(statement), site.end(statement)]);
						}
						continue;
					}
					// `module.exports.first = (list) => …`: its copy is a `const`.
					const exported = exportedFunction(site, statement);
					if (exported !== null) {
						const expression = site.field(0, Field.expression, statement);
						const left = site.field(0, Field.left, expression);
						add(site, statement, "function", exported.name, exported.fn, [
							site.start(left),
							site.end(left),
							"const "
						]);
					}
				}
			}
		})
		.process(source, { sourceType: "script" });
	return { generics, methods };
};

/**
 * @param {string} doc a JSDoc comment of a generic
 * @param {boolean} isOwn whether it is the one declaring the templates
 * @param {string[]} names the templates
 * @param {string[]} aliases what each stands for in a copy
 * @returns {string} it in the copy
 */
const copiedDoc = (doc, isOwn, names, aliases) => {
	const blank = (/** @type {string} */ text) => text.replace(/[^\n]/g, " ");
	// A type a generic declares is read where it is written.
	if (/@typedef\b/.test(doc)) return blank(doc);
	const shadowed = isOwn ? [] : readTemplates(doc).map(({ name }) => name);
	const seen = names.filter((name) => !shadowed.includes(name));
	const text = isOwn ? doc.replace(TEMPLATE_TAG_REGEXP, blank) : doc;
	return seen.length === 0
		? text
		: text.replace(namesRegExp(seen), (name) => aliases[names.indexOf(name)]);
};

/**
 * @param {string} doc the JSDoc of a generic function
 * @param {[string, string][]} containers each parameter given another type than it writes, with that type's name
 * @returns {string} it with the `Iterable<T>` or `ArrayLike<T>` of each replaced
 */
const withContainers = (doc, containers) => {
	let text = doc;
	for (const [parameter, alias] of containers) {
		for (const { index, 0: tag } of text.matchAll(/@param\s*(?=\{)/g)) {
			const start = index + tag.length;
			const end = closingOf(text, start);
			const [, name] = /^\s*\[?([\w$]*)/.exec(text.slice(end)) || [];
			const written = /\b(?:Iterable|ArrayLike)(?=<)/.exec(
				text.slice(start, end)
			);
			if (name !== parameter || written === null) continue;
			const from = start + written.index;
			const to = closingOf(text, from + written[0].length);
			text = text.slice(0, from) + alias + text.slice(to);
			break;
		}
	}
	return text;
};

/**
 * @param {Given} given a type
 * @returns {string} what names it in a copy's name, the same in every run
 */
const nameOfGiven = ({ shape }) => {
	if (/^[\w$]+$/.test(shape) && shape.length <= NAME_LENGTH) return shape;
	const readable = shape
		.replace(/[^\w$]+/g, "_")
		.replace(/^_|_$/g, "")
		.slice(0, NAME_LENGTH);
	const hash = crypto.createHash("sha1").update(shape).digest("hex");
	return `${readable}_${hash.slice(0, 8)}`;
};

/**
 * @param {Given} known a type
 * @param {Given} given one written the same
 * @returns {boolean} whether a class one names is another one of that name in the other
 */
const namesOthers = (known, given) =>
	known.classes.some(([name, filename]) =>
		given.classes.some(
			([other, declared]) => other === name && declared !== filename
		)
	);

/**
 * Adds what another file knows of a type: a file read halfway knows less of it.
 * @param {Given} known what is known of it
 * @param {Given} given what that file knows
 * @returns {boolean} whether that was more
 */
const completeGiven = (known, given) => {
	let isMore = false;
	/**
	 * @template V
	 * @param {[string, V][]} into what is known, by name
	 * @param {[string, V][]} from what the other file knows
	 * @param {(value: V) => number} measure how much one says
	 */
	const add = (into, from, measure) => {
		for (const [name, value] of from) {
			const own = into.find(([other]) => other === name);
			if (own === undefined) {
				into.push([name, value]);
				isMore = true;
			} else if (measure(value) > measure(own[1])) {
				own[1] = value;
				isMore = true;
			}
		}
	};
	add(known.classes, given.classes, () => 0);
	add(known.families, given.families, () => 0);
	add(known.hosts, given.hosts, () => 0);
	add(
		known.records,
		given.records,
		(fields) => fields.filter(([, type]) => type !== null).length
	);
	return isMore;
};

// How many programs were compiled so far, which numbers each.
let programCount = 0;

/**
 * The generics of one program, and the copies found of them.
 */
class Generics {
	constructor() {
		/** @type {number} */
		this.number = ++programCount;
		/** @type {Map<string, GenericFile>} */
		this.files = new Map();
		/** @type {Map<string, Given>} */
		this.given = new Map();
		// Which copy a class named so is, whichever file declares it.
		/** @type {Map<string, Copy>} */
		this.classes = new Map();
		// Each class a file read declares that extends one, by name.
		/** @type {Map<string, { parent: string, filename: string }>} */
		this.parents = new Map();
		// Each method of a class's copy, by its class and name: read with that's types.
		/** @type {Map<string, Generic>} */
		this.copiedMethods = new Map();
		// The name of each generic method of the files read.
		/** @type {Set<string>} */
		this.methodNames = new Set();
		// Each file that asked, since the last round, for what no source holds yet.
		/** @type {Set<string>} */
		this.askers = new Set();
		// Each file with a copy given a type of which more is known now.
		/** @type {Set<string>} */
		this.retyped = new Set();
		// Each name a template's default stands for, by file, till a round asks for nothing else.
		/** @type {Map<string, Map<string, { offset: number, copy: Copy }>>} */
		this.defaults = new Map();
		// Each generic a file's check named as it is written, by that file.
		/** @type {Map<string, Set<Generic>>} */
		this.kept = new Map();
		// What lowering its static methods changed in each file, by its path.
		/** @type {Map<string, InstanceType<typeof EditedSource>>} */
		this.lowered = new Map();
	}

	/**
	 * @param {string} source a file's source, as the compiler reads it
	 * @param {string} filename its absolute path
	 * @returns {string} it with the copies of its generics, and each call of one naming its copy
	 */
	expand(source, filename) {
		let file = this.files.get(filename);
		if (
			file !== undefined &&
			file.written !== null &&
			file.written.code === source
		) {
			return source;
		}
		if (file === undefined || file.source !== source) {
			const read = readGenerics(source, filename);
			for (const own of read.methods.values()) {
				for (const name of own.keys()) this.methodNames.add(name);
			}
			file = {
				source,
				...read,
				copies: new Map(),
				sites: new Map(),
				imports: new Map(),
				exported: new Set(),
				kept: new Set(),
				overriding: new Set(),
				written: null,
				isStale: false
			};
			this.files.set(filename, file);
		}
		if (file.written === null) file.written = this.write(file, filename);
		return file.written.code;
	}

	/**
	 * @param {GenericFile} file a file
	 * @param {string} filename its absolute path
	 * @returns {Written} its source with its copies
	 */
	write(file, filename) {
		const { source, copies, sites } = file;
		if (copies.size === 0 && sites.size === 0) {
			return { code: source, parts: [] };
		}

		const { requestOf } = require("./steps");
		const { EditedSource } = require("./typescript/edits");

		/** @type {Part[]} */
		const parts = [];
		let code = "";
		/**
		 * @param {number} from where it starts in the source
		 * @param {number} to where it ends
		 * @param {string} owner the copy it is
		 * @param {Edit[]} edits what changes in it but the names of copies
		 */
		const add = (from, to, owner, edits) => {
			const own = edits.filter(({ start, end }) => start >= from && end <= to);
			for (const [key, name] of sites) {
				const mark = key.lastIndexOf("@");
				const at = Number(key.slice(mark + 1));
				if (key.slice(0, mark) !== owner || at < from || at >= to) continue;
				const [replaced] = /** @type {RegExpExecArray} */ (
					/^[\w$]+/.exec(source.slice(at))
				);
				own.push({ start: at, end: at + replaced.length, pieces: [name] });
			}
			const edited = new EditedSource(
				source.slice(from, to),
				own.map(({ start, end, pieces }) => ({
					start: start - from,
					end: end - from,
					pieces
				}))
			);
			parts.push({ out: code.length, at: from, owner, edited });
			code += edited.code;
		};
		let at = 0;
		const used = new Map(
			[...copies.values()].flatMap(({ generic }) =>
				generic.kind === "method" ? [] : [[generic.start, generic]]
			)
		);
		const inOrder = [...copies.values()].sort((a, b) =>
			a.name < b.name ? -1 : 1
		);
		/**
		 * @param {Copy} copy a copy
		 * @param {Copy=} inside the copy of a class it is in
		 * @returns {Edit[]} what makes it of the text of its generic
		 */
		const editsOf = ({ name, generic, aliases, containers }, inside) => {
			const { start, heading, comments, templates } = generic;
			/** @type {Edit[]} */
			const edits = [
				{
					start: heading[0],
					end: heading[1],
					pieces: [heading[2] + name]
				}
			];
			for (const [from, to] of comments) {
				const doc = source.slice(from, to);
				const isOwn = from === start;
				const read =
					inside === undefined
						? doc
						: copiedDoc(
								doc,
								false,
								inside.generic.templates.map((template) => template.name),
								inside.aliases
							);
				const copied = copiedDoc(
					isOwn ? withContainers(read, containers) : read,
					isOwn,
					templates.map((template) => template.name),
					aliases
				);
				if (copied !== doc) {
					edits.push({ start: from, end: to, pieces: [copied] });
				}
			}
			return edits;
		};
		/**
		 * Writes a range with the copies of the methods in it, each in its class.
		 * @param {number} from where it starts in the source
		 * @param {number} to where it ends
		 * @param {Edit[]} edits what changes in it
		 * @param {Copy=} inside the copy of a class it is
		 */
		const addWithMethods = (from, to, edits, inside) => {
			const segment = inside === undefined ? "" : inside.name;
			/** @type {Map<number, Generic>} */
			const own = new Map();
			for (const { generic } of inOrder) {
				if (
					generic.kind === "method" &&
					generic.segment === segment &&
					generic.start >= from &&
					generic.end <= to
				) {
					own.set(generic.start, generic);
				}
			}
			let at = from;
			for (const generic of [...own.values()].sort(
				(a, b) => a.start - b.start
			)) {
				add(at, generic.start, segment, edits);
				at = file.kept.has(generic.name) ? generic.start : generic.end;
				for (const copy of inOrder) {
					if (copy.generic !== generic) continue;
					add(
						generic.start,
						generic.end,
						`${generic.owner}.${copy.name}`,
						editsOf(copy, inside)
					);
					code += "\n\n\t";
				}
			}
			add(at, to, segment, edits);
		};
		/**
		 * @param {number} from where the file's own code starts
		 * @param {number} to where it ends, the other names of what is gone from it left out
		 */
		const addOwn = (from, to) => {
			/** @type {Edit[]} */
			const gone = [];
			for (const { name, aliases } of used.values()) {
				for (const [start, end] of file.kept.has(name) ? [] : aliases) {
					if (start >= from && end <= to) gone.push({ start, end, pieces: [] });
				}
			}
			addWithMethods(from, to, gone);
		};
		for (const generic of [...used.values()].sort(
			(a, b) => a.start - b.start
		)) {
			const { start, end } = generic;
			addOwn(at, start);
			at = file.kept.has(generic.name) ? start : end;
			for (const copy of inOrder) {
				if (copy.generic !== generic) continue;
				addWithMethods(start, end, editsOf(copy), copy);
				code += "\n\n";
			}
		}
		addOwn(at, source.length);
		for (const name of [...file.exported].sort()) {
			code += `\nmodule.exports.${name} = ${name};`;
		}
		for (const [local, { name, from }] of [...file.imports].sort(([a], [b]) =>
			a < b ? -1 : 1
		)) {
			const taken = local === name ? name : `${name}: ${local}`;
			code += `\nconst { ${taken} } = require("${requestOf(filename, from)}");`;
		}
		return { code: `${code}\n`, parts };
	}

	/**
	 * @param {string} filename a file
	 * @param {number} offset a place in it as it is compiled
	 * @returns {{ at: number, owner: string }} the place in its source, and the copy that is in, `""` for none
	 */
	originOf(filename, offset) {
		const file = this.files.get(filename);
		const parts =
			file === undefined || file.written === null ? [] : file.written.parts;
		if (parts.length === 0) return { at: offset, owner: "" };
		let found = parts[0];
		for (const part of parts) {
			if (part.out > offset) break;
			found = part;
		}
		return {
			at: found.at + found.edited.originOf(offset - found.out),
			owner: found.owner
		};
	}

	/**
	 * @param {string} filename a file
	 * @param {number} offset a place in it as it is compiled
	 * @returns {number} that place in the file as it is written, before its static methods were lowered
	 */
	placeOf(filename, offset) {
		const { at } = this.originOf(filename, offset);
		const edited = this.lowered.get(filename);
		return edited === undefined ? at : edited.originOf(at);
	}

	/**
	 * Notes what lowering a file's static methods changed, for `placeOf`.
	 * @param {string} filename the file
	 * @param {string} source what was lowered
	 * @param {InstanceType<typeof EditedSource> | null} edited its changes, `null` for none
	 * @returns {void}
	 */
	noteLowered(filename, source, edited) {
		const before = this.lowered.get(filename);
		if (edited !== null) {
			this.lowered.set(filename, edited);
			return;
		}
		if (before === undefined || before.code === source) return;
		const file = this.files.get(filename);
		// What was lowered already is asked for again, with its copies in it.
		if (
			file === undefined ||
			file.written === null ||
			file.written.code !== source
		) {
			this.lowered.delete(filename);
		}
	}

	/**
	 * @param {Iterable<string>} names names a file gives generics
	 * @param {string} text some of its source
	 * @returns {boolean} whether a call, a type or a value there may name one: not an import, an export or a declaration alone
	 */
	isNamedIn(names, text) {
		const escaped = (/** @type {string} */ name) => name.replace(/\$/g, "\\$");
		const known = [...names].map(escaped);
		const methods = [...this.methodNames].map(escaped);
		if (
			methods.length > 0 &&
			new RegExp(`\\.\\s*(?:${methods.join("|")})\\s*\\(`).test(text)
		) {
			return true;
		}
		return (
			known.length > 0 &&
			new RegExp(
				`(?<![\\w$.])(?:${known.join("|")})(?:\\s*[(<)\\]]|(?<=\\b(?:extends|instanceof)\\s+[\\w$]+)(?![\\w$]))`
			).test(text)
		);
	}

	/**
	 * @param {string} filename a file
	 * @returns {string} its source, without copies
	 */
	unexpanded(filename) {
		return /** @type {GenericFile} */ (this.files.get(filename)).source;
	}

	/**
	 * @param {string} filename a file
	 * @returns {string | null} its source, where it is compiled with copies in it or its static methods lowered, else `null`
	 */
	sourceOf(filename) {
		const lowered = this.lowered.get(filename);
		if (lowered !== undefined) return lowered.source;
		const file = this.files.get(filename);
		return file === undefined ||
			file.written === null ||
			file.written.parts.length === 0
			? null
			: file.source;
	}

	/**
	 * @param {string} filename a file
	 * @param {number} offset a place in it as it is compiled
	 * @returns {boolean} whether it is in a generic as it is written that has copies too: what those do without
	 */
	isBesideCopies(filename, offset) {
		const { at, owner } = this.originOf(filename, offset);
		const file = this.files.get(filename);
		return (
			file !== undefined &&
			[...file.copies.values()].some(
				({ generic }) =>
					generic.segment === owner && generic.start <= at && at < generic.end
			)
		);
	}

	/**
	 * @param {string} filename the file declaring a class
	 * @param {string} className the class, a copy of a generic one too
	 * @param {string} method a name
	 * @returns {Generic | undefined} the generic method it declares by that name
	 */
	methodOf(filename, className, method) {
		const file = this.files.get(filename);
		if (file === undefined) return undefined;
		const inside = this.classes.get(className);
		const own = file.methods.get(
			inside === undefined ? className : inside.generic.name
		);
		const written = own === undefined ? undefined : own.get(method);
		// In a generic class, one of a type only its copies know.
		if (written === undefined || inside === undefined) {
			return file.generics.has(className) ? undefined : written;
		}
		const name = `${className}.${method}`;
		let read = this.copiedMethods.get(name);
		if (read === undefined) {
			read = {
				...written,
				name,
				owner: className,
				segment: className,
				doc: copiedDoc(
					written.doc,
					false,
					inside.generic.templates.map((template) => template.name),
					inside.aliases
				)
			};
			this.copiedMethods.set(name, read);
		}
		return read;
	}

	/**
	 * @param {string} className a class
	 * @param {string} parent the one it extends
	 * @param {string} filename the file declaring it
	 * @returns {void}
	 */
	noteParent(className, parent, filename) {
		this.parents.set(className, { parent, filename });
	}

	/**
	 * Asks for a copy of each method overriding one that has a copy: a call of
	 * that may run any of them, as an entry of Rust's vtable does.
	 * @returns {void}
	 */
	copyOverrides() {
		for (const { copies } of this.files.values()) {
			// A copy asked for here is met as the walk goes on.
			for (const { generic, given, held } of copies.values()) {
				if (generic.kind !== "method") continue;
				const method = generic.name.slice(generic.name.indexOf(".") + 1);
				for (const [className, { filename }] of this.parents) {
					let above = this.parents.get(className);
					while (above !== undefined && above.parent !== generic.owner) {
						above = this.parents.get(above.parent);
					}
					const own =
						above === undefined
							? undefined
							: this.methodOf(filename, className, method);
					if (
						own === undefined ||
						own.templates.length !== generic.templates.length
					) {
						continue;
					}
					this.copyFor(
						own,
						given,
						held.map(([name, type]) => [
							own.parameters[generic.parameters.indexOf(name)],
							type
						]),
						filename
					);
				}
			}
		}
	}

	/**
	 * @param {string} filename a file
	 * @returns {Map<string, Generic>} the generics it declares, by name
	 */
	declaredBy(filename) {
		const file = this.files.get(filename);
		return file === undefined ? new Map() : file.generics;
	}

	/**
	 * @param {string} filename a file
	 * @param {string} name a name it declares
	 * @returns {Generic | undefined} the generic that is
	 */
	genericOf(filename, name) {
		const file = this.files.get(filename);
		return file === undefined ? undefined : file.generics.get(name);
	}

	/**
	 * @param {Generic} generic a generic
	 * @returns {boolean} whether its file holds it as it is written, not only its copies
	 */
	isWritten({ filename, name }) {
		const file = /** @type {GenericFile} */ (this.files.get(filename));
		return (
			file.kept.has(name) ||
			[...file.copies.values()].every(({ generic }) => generic.name !== name)
		);
	}

	/**
	 * @param {string} text what is wrong with the program, a line each
	 * @returns {string} it with each copy named as a program writes it, `Stack<f64>`, and what is wrong in several copies said once
	 */
	explain(text) {
		/** @type {Map<string, string>} */
		const names = new Map();
		for (const { copies } of this.files.values()) {
			for (const { name, generic, types } of copies.values()) {
				const own = generic.name.replace(/^exports\$|^.*\./, "");
				names.set(name, `${own}<${types.join(", ")}>`);
			}
		}
		if (names.size === 0) return text;
		let written = text;
		for (let i = 0; i <= DEPTH_LIMIT; i++) {
			const next = written.replace(
				/[\w$]+\$of\$[\w$]+/g,
				(name) => names.get(name) || name
			);
			if (next === written) break;
			written = next;
		}
		return [...new Set(written.split("\n"))].join("\n");
	}

	/**
	 * Notes that something names a generic with no types of its own, as its
	 * types do not depend on them: it is compiled as it is written too.
	 * @param {Generic} generic the generic
	 * @param {string} filename the file naming it
	 * @returns {void}
	 */
	keep(generic, filename) {
		const kept = this.kept.get(filename) || new Set();
		kept.add(generic);
		this.kept.set(filename, kept);
	}

	/**
	 * Notes that a generic method overrides one that is no generic.
	 * @param {Generic} generic the method
	 * @returns {void}
	 */
	noteOverriding({ filename, name }) {
		const file = /** @type {GenericFile} */ (this.files.get(filename));
		file.overriding.add(name);
	}

	/**
	 * Notes that a file is checked again, what it named as written with it.
	 * @param {string} filename the file
	 * @returns {void}
	 */
	startCheck(filename) {
		this.kept.delete(filename);
		this.defaults.delete(filename);
	}

	/**
	 * Names a copy whose types a template's default gives, where nothing else
	 * says which it is by the time every other is known.
	 * @param {string} filename a file
	 * @param {number} offset where it names a generic, as it is compiled
	 * @param {Copy} copy the copy to name there
	 * @returns {void}
	 */
	useDefault(filename, offset, copy) {
		const uses = this.defaults.get(filename) || new Map();
		uses.set(String(offset), { offset, copy });
		this.defaults.set(filename, uses);
	}

	/**
	 * Gives a type a name every file reads it by.
	 * @param {Given} given the type
	 * @returns {string} the name
	 */
	nameType(given) {
		const plain = GIVEN_MARK + nameOfGiven(given);
		let alias = plain;
		let known = this.given.get(alias);
		// Two typedefs of one name in two files are two types, as two classes are.
		for (
			let i = 2;
			known !== undefined &&
			(known.type !== given.type || namesOthers(known, given));
			i++
		) {
			alias = `${plain}$${i}`;
			known = this.given.get(alias);
		}
		if (known === undefined) {
			this.given.set(alias, given);
		} else if (completeGiven(known, given)) {
			// Each file with a copy for it reads more of it now.
			for (const [filename, { copies }] of this.files) {
				if (
					[...copies.values()].some(
						(copy) =>
							copy.aliases.includes(alias) ||
							copy.containers.some(([, name]) => name === alias)
					)
				) {
					this.askers.add(filename);
					this.retyped.add(filename);
				}
			}
		}
		return alias;
	}

	/**
	 * @param {Generic} generic a generic
	 * @param {Given[]} given the type of each template
	 * @param {[string, Given][]} containers each parameter written `Iterable<T>` or `ArrayLike<T>` given something else than an array, with its type
	 * @param {string | null} asker the file naming it, `null` for one only read for what it declares, which compiles nothing
	 * @returns {Copy | null} the copy for them, `null` when they nest too deep
	 */
	copyFor(generic, given, containers, asker) {
		if (given.some(({ depth }) => depth > DEPTH_LIMIT)) return null;
		const file = /** @type {GenericFile} */ (this.files.get(generic.filename));
		if (file.copies.size > COPY_LIMIT) return null;
		const aliases = given.map((type) => this.nameType(type));
		/** @type {[string, string][]} */
		const held = containers.map(([name, type]) => [name, this.nameType(type)]);
		const plain = [
			generic.name.replace(/^exports\$|^.*\./, ""),
			...aliases,
			...held.map(([parameter, alias]) => `${parameter}$${alias}`)
		].join("$");
		const around = generic.owner === "" ? "" : `${generic.owner}.`;
		let name = plain;
		let copy = file.copies.get(around + name);
		// `exports.first = …` and `const first = …` are two of one name.
		for (let i = 2; copy !== undefined && copy.generic !== generic; i++) {
			name = `${plain}$${i}`;
			copy = file.copies.get(around + name);
		}
		if (copy === undefined) {
			copy = {
				name,
				generic,
				types: given.map(({ type }) => type),
				aliases,
				given,
				containers: held,
				held: containers
			};
			if (asker === null) return copy;
			file.copies.set(around + name, copy);
			if (generic.kind === "class") this.classes.set(name, copy);
			file.isStale = true;
			this.askers.add(asker);
		}
		return copy;
	}

	/**
	 * @param {string} filename a file
	 * @param {number} offset where it names a generic, as it is compiled
	 * @param {Copy} copy the copy to name there
	 * @returns {void}
	 */
	use(filename, offset, { name, generic }) {
		const file = /** @type {GenericFile} */ (this.files.get(filename));
		const { at, owner } = this.originOf(filename, offset);
		const key = `${owner}@${at}`;
		const defaults = this.defaults.get(filename);
		if (defaults !== undefined) defaults.delete(String(offset));
		// A method is found by its instance's class, whichever file that is in.
		if (generic.kind === "method") {
			if (file.sites.get(key) === name) return;
			file.sites.set(key, name);
			file.isStale = true;
			return;
		}

		const { LINKED_READ } = require("./steps");

		// What a function requires as it runs is linked by a name that says so.
		const [replaced] = /** @type {RegExpExecArray} */ (
			/^[\w$]+/.exec(file.source.slice(at))
		);
		const linked = replaced.indexOf(LINKED_READ);
		const named =
			linked === -1 ? name : replaced.slice(0, linked) + LINKED_READ + name;
		let local = named;
		// Two files may each have a generic of one name.
		for (
			let i = 2, taken = file.imports.get(local);
			taken !== undefined && taken.from !== generic.filename;
			i++
		) {
			local = `${named}$${i}`;
			taken = file.imports.get(local);
		}
		if (file.sites.get(key) === local) return;
		file.sites.set(key, local);
		if (generic.filename !== filename) {
			file.imports.set(local, { name, from: generic.filename });
			const theirs = /** @type {GenericFile} */ (
				this.files.get(generic.filename)
			);
			theirs.exported.add(name);
			theirs.isStale = true;
		}
		file.isStale = true;
	}

	/**
	 * @param {string} filename a file
	 * @returns {boolean} whether its source changes when the round ends, or what it reads does
	 */
	isChanging(filename) {
		const file = this.files.get(filename);
		return this.askers.has(filename) || (file !== undefined && file.isStale);
	}

	/**
	 * Ends a round: the next one reads the sources with what this one asked for.
	 * @returns {{ files: Set<string>, retyped: Set<string> }} the files that read otherwise then, none when it asked for nothing new, and those of them whose declared types may too
	 */
	endRound() {
		/** @type {Map<string, Set<string>>} */
		const kept = new Map();
		for (const generics of this.kept.values()) {
			for (const { filename, name } of generics) {
				const names = kept.get(filename) || new Set();
				kept.set(filename, names.add(name));
			}
		}
		this.copyOverrides();
		const { askers: changed, retyped } = this;
		this.askers = new Set();
		this.retyped = new Set();
		for (const [filename, file] of this.files) {
			const names = new Set([
				...(kept.get(filename) || []),
				...file.overriding
			]);
			if ([...file.kept].sort().join(",") !== [...names].sort().join(",")) {
				file.kept = names;
				if (file.copies.size > 0) file.isStale = true;
			}
			if (!file.isStale) continue;
			file.isStale = false;
			file.written = null;
			changed.add(filename);
		}
		if (changed.size > 0 || this.defaults.size === 0) {
			return { files: changed, retyped };
		}
		for (const [filename, uses] of this.defaults) {
			for (const { offset, copy } of uses.values()) {
				this.use(filename, offset, copy);
			}
		}
		this.defaults.clear();
		return this.endRound();
	}
}

/** @type {Generics | null} the generics of the program being compiled */
let program = null;

/**
 * @template T
 * @param {() => T} compile what compiles a program
 * @returns {T} what it returned
 */
const withGenerics = (compile) => {
	const before = program;
	program = new Generics();
	try {
		return compile();
	} catch (err) {
		if (err instanceof Error) {
			err.message = explainStatics(program.explain(err.message));
		}
		throw err;
	} finally {
		program = before;
	}
};

/**
 * @returns {Generics | null} the generics of the program being compiled, `null` when none is
 */
const programGenerics = () => program;

/**
 * @param {string} source a file's source, as the compiler reads it
 * @param {string} filename its absolute path
 * @returns {string} it with its static methods lowered and the copies of its generics the program uses
 */
const withCopies = (source, filename) => {
	const { code, edited } = lowerStatics(
		source,
		filename,
		program === null ? 0 : program.number
	);
	if (program === null) return code;
	program.noteLowered(filename, source, edited);
	return program.expand(code, filename);
};

module.exports = {
	GIVEN_MARK,
	Generics,
	isOpenBound,
	namesRegExp,
	programGenerics,
	readTemplates,
	withCopies,
	withGenerics
};
