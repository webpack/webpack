/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Reads ownership written as JSDoc tags, `@borrow input` beside `@param {Item}
 * input`, for projects that use no TypeScript: each tag is rewritten as the type
 * that means the same, `@param {Borrowed<Item>} input`, so every tool knows one
 * form. Lines stay, and each place is told as the file has it.
 */

const syntax = require("../../lib/javascript/syntax");
const LocConverter = require("../../lib/util/LocConverter");
const { braceEnd, lifetimeOf } = require("./markers");
const { EditedSource } = require("./typescript/edits");

const { Field, NodeType, Part } = syntax.parser;

/** @import { CollectedComment as Comment, SyntaxTree } from "../../lib/javascript/syntax-parser.js" */
/** @import { ModuleLinks } from "./esm.js" */
/** @import { Edit } from "./typescript/edits.js" */
/** @typedef {InstanceType<typeof EditedSource>} Edited */

/**
 * A tag read out of a comment.
 * @typedef {object} Tag
 * @property {string} kind what it says, `borrow`, `static` for a lifetime alone
 * @property {string} written it as written
 * @property {string | null} name the parameter, field or result it names
 * @property {string | null} lifetime the lifetime it names, without its quote
 * @property {string} text what stands after it on its line, for `@ironclad`
 * @property {number} start where it starts in the source
 * @property {number} end where its name and lifetime end
 * @property {number} bare where it ends when its name is a description's first word
 */

/**
 * A `{type}` of a comment.
 * @typedef {object} WrittenType
 * @property {number} start past its `{`
 * @property {number} end its `}`
 * @property {string} text what is between
 */

/**
 * What a comment stands before.
 * @typedef {object} Anchor
 * @property {boolean} isBinding whether it declares a variable or a field
 * @property {boolean} isClass whether it is a class
 * @property {boolean} isMethod whether it is a method of a class
 * @property {string | null} name a class's name
 * @property {number} fn the function it is or is given, `0` for none
 * @property {string[] | null} parameters that function's, by name
 * @property {number} value what it is given at first, `0` for none
 * @property {number} declaration the variable declaration it is, `0` for none
 * @property {{ fn: number, name: string } | null} parameter the function whose parameter it is, and that one's name
 * @property {{ owner: number, key: string, parameter: number } | null} pattern the declaration or function whose pattern it is a name of, the field it takes, and which parameter the pattern is, `-1` for a declaration's
 */

/**
 * A file whose tags were read.
 * @typedef {object} TaggedFile
 * @property {string} source it as written
 * @property {string} code it with types for its tags
 * @property {Edited} edited how one comes from the other
 * @property {LocConverter} locations the lines of what is written
 * @property {{ at: number, message: string }[]} problems each tag that says nothing where it stands
 * @property {ModuleLinks | null} links what it imported and exported, when it was an ES module and is none now
 */

/**
 * A tag that says nothing where it stands.
 * @typedef {object} TagProblem
 * @property {"misplaced-tag"} rule the rule it breaks
 * @property {number} line its line, 1-based, in the source with types for its tags
 * @property {number} column its column there, 1-based
 * @property {string} message what is wrong
 * @property {{ line: number, column: number }} written its place in the file as written
 */

// Each tag, and the one of its spellings that is read.
const TAGS = new Map([
	["b", "borrow"],
	["bm", "borrowMut"],
	["borrow", "borrow"],
	["borrowMut", "borrowMut"],
	["cell", "cell"],
	["drop", "drop"],
	["ironclad", "ironclad"],
	["m", "move"],
	["move", "move"],
	["mut", "mut"],
	["o", "once"],
	["once", "once"],
	["outlives", "outlives"],
	["rc", "rc"],
	["shared", "rc"],
	["unsafe", "raw"],
	["weak", "weak"]
]);

// The type each stands for, an outer one before those it goes around.
/** @type {[string, string][]} */
const WRAPPERS = [
	["mut", "Mutable"],
	["borrowMut", "MutablyBorrowed"],
	["borrow", "Borrowed"],
	["cell", "RefCell"],
	["once", "FnOnce"],
	["rc", "Rc"],
	["weak", "Weak"],
	["raw", "RawPointer"]
];

// Those that take a lifetime.
const WITH_LIFETIME = new Set([
	"Borrowed",
	"Cell",
	"Mutable",
	"MutablyBorrowed",
	"RefCell"
]);

// Those around the value that may be absent, `Weak<C> | null`, not around both.
const PRESENT_ONLY = new Set(["Rc", "Weak", "RawPointer"]);

const TAG_NAMES = [...TAGS.keys()].sort((a, b) => b.length - a.length);

// A quick check first: few files have one.
const ANY_TAG_REGEXP = new RegExp(
	`/\\*\\*(?:[^*]|\\*(?!/))*?(?:[\\s*]@(?:${TAG_NAMES.join("|")})(?![\\w$-])|[\\s*}]'[A-Za-z_$][\\w$]*(?![\\w$']))`
);

// A tag starts its line or follows another; one inside a sentence is prose.
const TAG_REGEXP = new RegExp(
	`@(${TAG_NAMES.join("|")})(?![\\w$-])(?:[ \\t]+(\\.?[A-Za-z_$][\\w$]*)(?![\\w$:]))?(?:[ \\t]+'([A-Za-z_$][\\w$]*)(?![\\w$']))?`,
	"y"
);
const OUTLIVES_REGEXP =
	/@outlives[ \t]+'([A-Za-z_$][\w$]*)[ \t]+'([A-Za-z_$][\w$]*)(?![\w$'])/y;
// One with no tag is `'static`: any other word may be quoted.
const LIFETIME_REGEXP = /'(static)(?![\w$'])/y;
const LINE_START_REGEXP = /(?:^|\n)[ \t]*\**[ \t]*/g;

// What `Cell<T>` holds: anything else is a `RefCell<T>`.
const PRIMITIVE_REGEXP =
	/^(?:string|number|bigint|boolean|symbol|null|undefined|true|false|-?\d[\w.]*|"[^"]*"|'[^']*'|[iu](?:8|16|32|64|size)|f(?:32|64)|NonZeroI32)$/;

/**
 * @param {string} type a type
 * @returns {boolean} whether it is strings, numbers and booleans alone
 */
const isPrimitive = (type) =>
	type
		.replace(/[=]\s*$/, "")
		.split("|")
		.every((part) => PRIMITIVE_REGEXP.test(part.trim()));

/**
 * @param {string} written a value or a type
 * @returns {string} the type of a literal, `unknown` for anything else
 */
const literalType = (written) =>
	/^(?:true|false)$/.test(written)
		? "boolean"
		: /^-?\d/.test(written)
			? "number"
			: /^["']/.test(written)
				? "string"
				: "unknown";

/**
 * @param {string} type a type
 * @returns {boolean} whether it is `Name<…>` to its end, not `A<T> | B<U>`
 */
const isOneGeneric = (type) => {
	let depth = 0;
	for (let i = type.indexOf("<"); i < type.length && i !== -1; i++) {
		if (type[i] === "<") {
			depth++;
		} else if (type[i] === ">" && type[i - 1] !== "=" && --depth === 0) {
			return i === type.length - 1;
		}
	}
	return false;
};

/**
 * @param {string} text a source
 * @param {number} at where space may be
 * @returns {number} past the space and the comment's stars there
 */
const pastSpace = (text, at) => {
	while (/[\s*]/.test(text[at]) && !text.startsWith("*/", at)) at++;
	return at;
};

/**
 * Reads the tags of one file and tells what to write for each.
 */
class TagReader {
	/**
	 * @param {SyntaxTree} site the file's tree
	 * @param {string} source its source
	 * @param {Comment[]} comments its comments
	 */
	constructor(site, source, comments) {
		this.site = site;
		this.source = source;
		this.comments = comments;
		/** @type {Edit[]} */
		this.edits = [];
		/** @type {{ at: number, message: string }[]} */
		this.problems = [];
		/** @type {Map<number, Anchor>} */
		this.anchors = new Map();
		/** @type {Map<number, Comment[]>} by where what they stand before starts */
		this.groups = new Map();
		/** @type {Map<number, string>} each type written anew, by where it starts */
		this.types = new Map();
		/** @type {Map<number, number>} */
		this.typeEnds = new Map();
	}

	/**
	 * @param {number} start where the range to replace starts
	 * @param {number} end where it ends, the start for an insertion
	 * @param {string} text what to write there
	 * @returns {void}
	 */
	edit(start, end, text) {
		this.edits.push({ start, end, pieces: text === "" ? [] : [text] });
	}

	/**
	 * Writes a type anew. One may have several tags, so each reads what the last wrote.
	 * @param {WrittenType} type a type
	 * @param {string} text what to write for it
	 * @returns {void}
	 */
	writeType({ start, end }, text) {
		this.types.set(start, text);
		this.typeEnds.set(start, end);
	}

	/**
	 * @param {Tag} tag a tag
	 * @param {string} message why it says nothing there
	 * @returns {void}
	 */
	refuse(tag, message) {
		this.problems.push({
			at: tag.start,
			message: `\`${tag.written}\` ${message}`
		});
	}

	/**
	 * @param {number} node a pattern
	 * @param {string[]} names what it names, added to
	 * @returns {string[]} those
	 */
	namesOf(node, names = []) {
		const { site } = this;
		switch (node === 0 ? undefined : site.type(node)) {
			case NodeType.Identifier:
				names.push(site.name(node));
				break;
			case NodeType.AssignmentPattern:
				this.namesOf(site.field(0, Field.left, node), names);
				break;
			case NodeType.RestElement:
				this.namesOf(site.field(0, Field.argument, node), names);
				break;
			default:
		}
		return names;
	}

	/**
	 * @param {number} start where what is declared starts
	 * @param {Partial<Anchor>} found what it is
	 * @returns {void}
	 */
	anchor(start, found) {
		const known = this.anchors.get(start);
		// An outer one is visited first: `export const f = …` is the `const`.
		this.anchors.set(start, {
			isBinding: false,
			isClass: false,
			isMethod: false,
			name: null,
			fn: 0,
			parameters: null,
			value: 0,
			declaration: 0,
			parameter: null,
			pattern: null,
			...known,
			...found
		});
	}

	/**
	 * @param {number} value what something is given
	 * @returns {Partial<Anchor>} the function it is, if one
	 */
	functionAt(value) {
		const { site } = this;
		if (value === 0) return {};
		const type = site.type(value);
		if (
			type !== NodeType.ArrowFunctionExpression &&
			type !== NodeType.FunctionExpression &&
			type !== NodeType.FunctionDeclaration
		) {
			return { value };
		}
		/** @type {string[]} */
		const parameters = [];
		for (let i = 0; i < site.fieldCount(Field.params, value); i++) {
			const parameter = site.field(i, Field.params, value);
			const [name] = this.namesOf(parameter);
			if (name !== undefined) {
				parameters.push(name);
				this.anchor(site.start(parameter), { parameter: { fn: value, name } });
			}
			this.readPattern(
				value,
				site.type(parameter) === NodeType.AssignmentPattern
					? site.field(0, Field.left, parameter)
					: parameter,
				i
			);
		}
		return { fn: value, parameters, value };
	}

	/**
	 * @param {number} owner a variable declaration or a function
	 * @param {number} pattern what one of its declarators or parameters names
	 * @param {number} parameter which parameter it is, `-1` for a declaration
	 * @returns {void}
	 */
	readPattern(owner, pattern, parameter) {
		const { site } = this;
		const type = site.type(pattern);
		if (type !== NodeType.ObjectPattern && type !== NodeType.ArrayPattern) {
			return;
		}
		const isArray = type === NodeType.ArrayPattern;
		const field = isArray ? Field.elements : Field.properties;
		for (let i = 0; i < site.fieldCount(field, pattern); i++) {
			const item = site.field(i, field, pattern);
			if (item === 0) continue;
			const isProperty = site.type(item) === NodeType.Property;
			if (!isArray && !isProperty) continue;
			const [key] = isArray
				? [String(i)]
				: this.namesOf(site.field(0, Field.key, item));
			if (key === undefined) continue;
			const found = { pattern: { owner, key, parameter } };
			this.anchor(site.start(item), found);
			if (isProperty) {
				this.anchor(site.start(site.field(0, Field.value, item)), found);
			}
		}
	}

	/**
	 * Notes where each thing a comment may stand before is.
	 * @param {number} root the program
	 * @returns {void}
	 */
	readAnchors(root) {
		const { site } = this;
		const queue = [root];
		while (queue.length > 0) {
			const node = /** @type {number} */ (queue.pop());
			const start = site.start(node);
			switch (site.type(node)) {
				case NodeType.ExportNamedDeclaration:
				case NodeType.ExportDefaultDeclaration: {
					const declared = site.field(0, Field.declaration, node);
					if (declared !== 0) this.readDeclared(declared, start);
					break;
				}
				case NodeType.VariableDeclaration:
				case NodeType.FunctionDeclaration:
				case NodeType.ClassDeclaration:
				case NodeType.ClassExpression:
					this.readDeclared(node, start);
					break;
				case NodeType.ArrowFunctionExpression:
				case NodeType.FunctionExpression:
					this.anchor(start, this.functionAt(node));
					break;
				case NodeType.MethodDefinition:
					this.anchor(start, {
						...this.functionAt(site.field(0, Field.value, node)),
						isMethod: true
					});
					break;
				case NodeType.PropertyDefinition:
					this.anchor(start, {
						...this.functionAt(site.field(0, Field.value, node)),
						isBinding: true
					});
					break;
				case NodeType.Property:
					if (!this.anchors.has(start)) {
						const found = this.functionAt(site.field(0, Field.value, node));
						if (found.fn !== undefined) this.anchor(start, found);
					}
					break;
				case NodeType.ExpressionStatement: {
					const written = site.field(0, Field.expression, node);
					const isWrite =
						site.type(written) === NodeType.AssignmentExpression &&
						site.textOf(Part.operator, written) === "=";
					if (isWrite || site.type(written) === NodeType.MemberExpression) {
						this.anchor(start, {
							...this.functionAt(
								isWrite ? site.field(0, Field.right, written) : 0
							),
							isBinding: true
						});
					}
					break;
				}
				default:
			}
			site.pushChildren(node, queue);
		}
	}

	/**
	 * @param {number} node a declaration
	 * @param {number} start where a comment on it ends
	 * @returns {void}
	 */
	readDeclared(node, start) {
		const { site } = this;
		switch (site.type(node)) {
			case NodeType.VariableDeclaration: {
				const first = site.field(0, Field.declarations, node);
				const init = site.field(0, Field.init, first);
				this.anchor(start, {
					...this.functionAt(init),
					declaration: node,
					isBinding: true
				});
				this.readPattern(node, site.field(0, Field.id, first), -1);
				break;
			}
			case NodeType.ClassDeclaration:
			case NodeType.ClassExpression: {
				const id = site.field(0, Field.id, node);
				this.anchor(start, {
					isClass: true,
					name: id === 0 ? null : site.name(id)
				});
				break;
			}
			case NodeType.FunctionDeclaration:
				this.anchor(start, this.functionAt(node));
				break;
			default:
		}
	}

	/**
	 * @param {Comment} comment a comment
	 * @returns {Tag[]} its tags
	 */
	tagsOf(comment) {
		const { source } = this;
		const end = comment.end - 2;
		/** @type {Tag[]} */
		const tags = [];
		const text = source.slice(0, end);
		LINE_START_REGEXP.lastIndex = comment.start + 1;
		/** @type {number[]} */
		const starts = [pastSpace(text, comment.start + 2)];
		for (;;) {
			const line = LINE_START_REGEXP.exec(text);
			if (line === null) break;
			starts.push(line.index + line[0].length);
			if (line[0] === "") LINE_START_REGEXP.lastIndex++;
		}
		let past = 0;
		for (const start of starts) {
			if (start < past) continue;
			let at = start;
			for (;;) {
				const tag = this.tagAt(text, at);
				if (tag === null) break;
				tags.push(tag);
				at = tag.end;
				while (text[at] === " " || text[at] === "\t") at++;
			}
			past = at;
		}
		return tags;
	}

	/**
	 * @param {string} text the source up to where the comment ends
	 * @param {number} at a place in it
	 * @returns {Tag | null} the tag there
	 */
	tagAt(text, at) {
		OUTLIVES_REGEXP.lastIndex = at;
		const outlives = OUTLIVES_REGEXP.exec(text);
		if (outlives !== null) {
			const end = at + outlives[0].length;
			return {
				kind: "outlives",
				written: "@outlives",
				name: outlives[2],
				lifetime: outlives[1],
				text: "",
				start: at,
				end,
				bare: end
			};
		}
		LIFETIME_REGEXP.lastIndex = at;
		const alone = LIFETIME_REGEXP.exec(text);
		if (alone !== null) {
			const end = at + alone[0].length;
			return {
				kind: "lifetime",
				written: alone[0],
				name: null,
				lifetime: alone[1],
				text: "",
				start: at,
				end,
				bare: end
			};
		}
		TAG_REGEXP.lastIndex = at;
		const found = TAG_REGEXP.exec(text);
		if (found === null) return null;
		const [whole, written, name = null, lifetime = null] = found;
		const kind = /** @type {string} */ (TAGS.get(written));
		if (kind === "ironclad") {
			// A type or value, to the end of the line.
			const from = at + written.length + 1;
			const line = /[^\n]*/.exec(text.slice(from));
			const said = line === null ? "" : line[0].replace(/[\s*]+$/, "");
			const end = from + said.length;
			return {
				kind,
				written: "@ironclad",
				name: null,
				lifetime: null,
				text: said.trim(),
				start: at,
				end,
				bare: end
			};
		}
		return {
			kind,
			written: `@${written}`,
			name,
			lifetime,
			text: "",
			start: at,
			end: at + whole.length,
			bare: at + written.length + 1
		};
	}

	/**
	 * @param {Comment[]} group comments
	 * @param {string} tag a JSDoc tag's name, a pattern
	 * @param {string=} name the name it gives its type to
	 * @returns {WrittenType | null} its type
	 */
	typeOf(group, tag, name) {
		const { source } = this;
		for (const { start, end } of group) {
			const text = source.slice(start, end);
			for (const match of text.matchAll(
				new RegExp(`@(?:${tag})\\s*(?=\\{)`, "g")
			)) {
				const open = match.index + match[0].length;
				const close = braceEnd(text, open);
				if (close === -1) continue;
				if (name !== undefined) {
					const named = /^[\s*]*\[?\s*([A-Za-z_$][\w$]*)/.exec(
						text.slice(close)
					);
					if (named === null || named[1] !== name) continue;
				}
				const from = start + open + 1;
				const written = this.types.get(from);
				return {
					start: from,
					end: start + close - 1,
					text: written || text.slice(open + 1, close - 1)
				};
			}
		}
		return null;
	}

	/**
	 * @param {Comment[]} group comments
	 * @param {string} tag `param` or `property`
	 * @param {string} name a name
	 * @returns {number} where the name one without a type is given starts, `-1` for none
	 */
	untypedPlace(group, tag, name) {
		for (const { start, end } of group) {
			const found = new RegExp(
				`@${tag}\\s+(?=\\[?${name.replace(/\$/g, "\\$")}(?![\\w$]))`
			).exec(this.source.slice(start, end));
			if (found !== null) return start + found.index + found[0].length;
		}
		return -1;
	}

	/**
	 * @param {Tag[]} tags tags of one thing
	 * @param {string} type its type
	 * @param {string | null} lifetime the lifetime written past its type
	 * @param {Map<string, string>} bounds what each lifetime outlives
	 * @returns {string} its type with what those say around it
	 */
	wrap(tags, type, lifetime, bounds) {
		const kinds = new Set(tags.map(({ kind }) => kind));
		const named = tags.find((tag) => tag.lifetime !== null);
		const life = named === undefined ? lifetime : named.lifetime;
		const bound = life === null ? undefined : bounds.get(life);
		let argument =
			life === null
				? ""
				: `, "${life}${bound === undefined ? "" : `: ${bound}`}"`;
		const [, rest, whole, optional] = /** @type {RegExpExecArray} */ (
			/^(\s*(?:\.\.\.)?)([^]*?)(\s*=?\s*)$/.exec(type)
		);
		let body = whole;
		const wrappers = WRAPPERS.filter(([kind]) => kinds.has(kind)).map(
			([kind, wrapper]) =>
				kind === "cell" && isPrimitive(body) ? "Cell" : wrapper
		);
		// What it says already is not said twice.
		const said = wrappers.findIndex((one) => body.startsWith(`${one}<`));
		if (said !== -1) wrappers.splice(said, 1);
		let absent = "";
		if (wrappers.some((one) => PRESENT_ONLY.has(one))) {
			const nothing = /(?:\s*\|\s*(?:null|undefined))+\s*$/.exec(body);
			if (nothing !== null) {
				[absent] = nothing;
				body = body.slice(0, nothing.index);
			}
		}
		for (const wrapper of wrappers.reverse()) {
			if (!PRESENT_ONLY.has(wrapper) && absent !== "") {
				body += absent;
				absent = "";
			}
			const takes =
				argument !== "" &&
				WITH_LIFETIME.has(wrapper) &&
				wrapper === wrappers[wrappers.length - 1];
			body = `${wrapper}<${body}${takes ? argument : ""}>`;
			if (takes) argument = "";
		}
		body += absent;
		if (argument !== "") {
			// `RefCell<T>` takes one itself; anything else is `Owned` for it.
			const takes =
				WITH_LIFETIME.has(body.slice(0, Math.max(body.indexOf("<"), 0))) &&
				isOneGeneric(body) &&
				lifetimeOf(body) === null;
			body = takes
				? `${body.slice(0, -1)}${argument}>`
				: lifetimeOf(body) === null
					? `Owned<${body}${argument}>`
					: body;
		}
		return `${rest}${body}${optional}`;
	}

	/**
	 * Writes a name's tags into its type, `@param {T} name`.
	 * @param {Comment[]} group the comments of what has it
	 * @param {string} form `param` or `property`
	 * @param {string} name the name
	 * @param {Tag[]} tags what is said of it
	 * @param {Map<string, string>} bounds what each lifetime outlives
	 * @returns {void}
	 */
	writeNamed(group, form, name, tags, bounds) {
		const typed = this.typeOf(
			group,
			form === "property" ? "property|prop" : form,
			name
		);
		const [first] = tags;
		for (const tag of tags) {
			if (typed !== null || tag !== first) this.edit(tag.start, tag.end, "");
		}
		// Said where a value is owned, which it is anyhow.
		const saysNothing = tags.every(
			({ kind, lifetime }) =>
				(kind === "move" || kind === "mut") && lifetime === null
		);
		if (typed !== null) {
			if (saysNothing) return;
			this.writeType(typed, this.wrap(tags, typed.text, null, bounds));
			return;
		}
		if (saysNothing) {
			this.edit(first.start, first.end, "");
			return;
		}
		const made = `{${this.wrap(tags, "unknown", null, bounds)}} `;
		const place = this.untypedPlace(group, form, name);
		if (place === -1) {
			this.edit(first.start, first.end, `@${form} ${made}${name}`);
			return;
		}
		this.edit(first.start, first.end, "");
		this.edit(place, place, made);
	}

	/**
	 * Writes a result's tags, and the lifetime past its type, `@returns {T} 'a`.
	 * @param {Comment[]} group the function's comments
	 * @param {Tag[]} tags what is said of it
	 * @param {Tag[]} parameters what is said of its parameters
	 * @param {Map<string, string>} bounds what each lifetime outlives
	 * @returns {void}
	 */
	writeResult(group, tags, parameters, bounds) {
		const typed = this.typeOf(group, "returns?");
		if (typed === null) {
			for (const tag of tags) {
				this.refuse(tag, "says what a result is: write its `@returns {T}`");
			}
			return;
		}
		/** @type {string | null} */
		let lifetime = null;
		// Not a quoted phrase, `'a b'`.
		const after = /^\}[ \t]*'([A-Za-z_$][\w$]*)(?![\w$'])(?![^\n]*')/.exec(
			this.source.slice(typed.end)
		);
		if (after !== null) {
			[, lifetime] = after;
			this.edit(typed.end + 1, typed.end + after[0].length, "");
		}
		for (const tag of tags) this.edit(tag.start, tag.end, "");
		/** @type {Tag[]} */
		const said = [...tags];
		if (lifetime !== null && said.length === 0) {
			const lenders = parameters.filter((tag) => tag.lifetime === lifetime);
			const isMutable =
				lenders.length > 0 && lenders.every(({ kind }) => kind === "borrowMut");
			said.push({
				kind: isMutable ? "borrowMut" : "borrow",
				written: `'${lifetime}`,
				name: "return",
				lifetime,
				text: "",
				start: typed.end,
				end: typed.end,
				bare: typed.end
			});
		}
		if (said.length === 0) return;
		const made = this.wrap(said, typed.text, lifetime, bounds);
		if (made !== typed.text) this.writeType(typed, made);
	}

	/**
	 * Writes what a variable or field is said to be into its `@type`.
	 * @param {Comment[]} group its comments
	 * @param {Tag[]} tags what is said of it
	 * @param {number} value what it is given, `0` for none
	 * @returns {void}
	 */
	writeBinding(group, tags, value) {
		const { site, source } = this;
		const typed = this.typeOf(group, "type|satisfies");
		if (typed !== null) {
			for (const tag of tags) {
				// A word past it may be the description's first.
				this.edit(tag.start, tag.lifetime === null ? tag.bare : tag.end, "");
			}
			this.writeType(typed, this.wrap(tags, typed.text, null, new Map()));
			return;
		}
		// What it is given says its type, and whether a cell holds a plain value.
		const given =
			value === 0 ? "" : source.slice(site.start(value), site.end(value));
		const type =
			/^(?:["'`]|-?[\d.]|(?:true|false)$)/.test(given) &&
			tags.some(({ kind }) => kind === "cell")
				? "number"
				: "unknown";
		const made = this.wrap(tags, type, null, new Map()).replace(
			/^Cell<number/,
			"Cell<unknown"
		);
		for (const [i, tag] of tags.entries()) {
			this.edit(
				tag.start,
				tag.lifetime === null ? tag.bare : tag.end,
				i === 0 ? `@satisfies {${made}}` : ""
			);
		}
	}

	/**
	 * Marks one name of a pattern by the type of the field it takes.
	 * @param {Comment[]} group the comments before it
	 * @param {Tag[]} tags what is said of it
	 * @param {{ owner: number, key: string, parameter: number }} pattern whose name it is
	 * @returns {void}
	 */
	writePatternName(group, tags, { owner, key, parameter }) {
		const typed =
			parameter === -1
				? this.typeOf(this.commentsOn(owner), "type")
				: this.parameterType(owner, parameter);
		if (
			parameter !== -1 &&
			tags.every(({ kind, lifetime }) => kind === "mut" && lifetime === null)
		) {
			// What a parameter is given is its own to change.
			for (const tag of tags) this.edit(tag.start, tag.end, "");
			return;
		}
		if (typed === null) {
			if (parameter === -1) {
				this.writeBinding(group, tags, 0);
				return;
			}
			this.refuse(
				tags[0],
				`is about a part of a parameter that has no type: write its \`@param {{ ${key}: T }}\``
			);
			return;
		}
		const field = fieldOf(typed.text, key);
		if (field === null) {
			this.refuse(
				tags[0],
				`is about \`${key}\`, which the type of its pattern does not have`
			);
			return;
		}
		for (const tag of tags) this.edit(tag.start, tag.end, "");
		this.writeField(typed, field, tags, new Map());
	}

	/**
	 * Writes the tags right before a parameter into its `@param`.
	 * @param {Tag[]} tags what is said of it
	 * @param {{ fn: number, name: string }} parameter whose it is, and its name
	 * @returns {void}
	 */
	writeParameter(tags, { fn, name }) {
		const bounds = new Map();
		for (const tag of tags) this.edit(tag.start, tag.end, "");
		if (
			tags.every(
				({ kind, lifetime }) =>
					(kind === "mut" || kind === "move") && lifetime === null
			)
		) {
			return;
		}
		const group = this.commentsOn(fn);
		const typed = this.typeOf(group, "param", name);
		if (typed !== null) {
			this.writeType(typed, this.wrap(tags, typed.text, null, bounds));
			return;
		}
		const made = `@param {${this.wrap(tags, "unknown", null, bounds)}} ${name}`;
		if (group.length > 0) {
			const at = group[group.length - 1].start + 3;
			this.edit(at, at, ` ${made} `);
			return;
		}
		const at = this.startOf(fn);
		this.edit(at, at, `/** ${made} */ `);
	}

	/**
	 * @param {number} fn a function
	 * @returns {number} where a comment on it ends: a method's, before its name
	 */
	startOf(fn) {
		for (const [start, anchor] of this.anchors) {
			if (anchor.fn === fn) return start;
		}
		return this.site.start(fn);
	}

	/**
	 * @param {WrittenType} typed an object or tuple type
	 * @param {[number, number]} field the range of a field's type in it
	 * @param {Tag[]} tags what is said of that field
	 * @param {Map<string, string>} bounds what each lifetime outlives
	 * @returns {void}
	 */
	writeField(typed, [from, to], tags, bounds) {
		const { text } = typed;
		const made = this.wrap(tags, text.slice(from, to), null, bounds);
		this.writeType(typed, `${text.slice(0, from)}${made}${text.slice(to)}`);
	}

	/**
	 * @param {number} node a declaration or function
	 * @returns {Comment[]} the comments on it
	 */
	commentsOn(node) {
		const at = this.site.start(node);
		const own = this.groups.get(at);
		if (own !== undefined) return own;
		// Those before what it is given to, or the `export` in front of it.
		for (const [start, anchor] of this.anchors) {
			const group = this.groups.get(start);
			if (
				group !== undefined &&
				(anchor.fn === node || anchor.declaration === node)
			) {
				return group;
			}
		}
		return [];
	}

	/**
	 * @param {number} fn a function
	 * @param {number} index which of its parameters
	 * @returns {WrittenType | null} the type of that one, by its place among the `@param`s
	 */
	parameterType(fn, index) {
		const group = this.commentsOn(fn);
		/** @type {string[]} */
		const names = [];
		for (const { start, end } of group) {
			const text = this.source.slice(start, end);
			for (const match of text.matchAll(/@param\s*(?=\{)/g)) {
				const close = braceEnd(text, match.index + match[0].length);
				const named =
					close === -1
						? null
						: /^[\s*]*\[?\s*([A-Za-z_$][\w$]*)(?![\w$.])/.exec(
								text.slice(close)
							);
				if (named !== null) names.push(named[1]);
			}
		}
		return index < names.length
			? this.typeOf(group, "param", names[index])
			: null;
	}

	/**
	 * Says what a type, class, constant or result is to compiled code alone.
	 * @param {Comment[]} group the comments the tag is in
	 * @param {Tag} tag `@ironclad …`
	 * @param {Anchor | undefined} anchor what they stand before
	 * @returns {void}
	 */
	writeCompiled(group, tag, anchor) {
		const { site, source } = this;
		const { text } = tag;
		const said =
			text.startsWith("{") && text.endsWith("}")
				? text.slice(1, -1).trim()
				: text;
		if (said === "strict" || said === "dynamic") {
			this.refuse(
				tag,
				"chooses no mode: what has ownership tags or types is strict, the rest dynamic, and `--strict` or `--dynamic` decides for all"
			);
			return;
		}
		if (said === "") {
			this.refuse(
				tag,
				"says what something is once compiled: write a type or value after it"
			);
			return;
		}
		if (anchor !== undefined && anchor.isClass && said === "never") {
			this.edit(tag.start, tag.end, "@implements {NodeOnly}");
			return;
		}
		const typedef = this.typeOf(group, "typedef");
		const named = /^([A-Za-z_$][\w$]*)\s*:\s*([^]+)$/.exec(said);
		const isFunction = this.typeOf(group, "returns?") !== null;
		const typed =
			named !== null
				? named[1] === "return" || named[1] === "returns"
					? this.typeOf(group, "returns?")
					: this.typeOf(group, "param|property|prop", named[1])
				: typedef || this.typeOf(group, "returns?|type");
		// `@ironclad wordList(words)`: what that function gives.
		const compiled = (named === null ? said : named[2].trim()).replace(
			/^([A-Za-z_$][\w$]*)\([^()]*\)$/,
			"typeof $1"
		);
		if (typed !== null) {
			this.edit(tag.start, tag.end, "");
			this.writeType(typed, `CompiledAs<${typed.text}, ${compiled}>`);
			return;
		}
		if (anchor === undefined || named !== null) {
			this.refuse(tag, "stands before no type, class, function or variable");
			return;
		}
		if (anchor.fn !== 0 && !isFunction) {
			this.edit(
				tag.start,
				tag.end,
				`@returns {CompiledAs<${literalType(compiled)}, ${compiled}>}`
			);
			return;
		}
		const isSymbol =
			anchor.value !== 0 &&
			source.startsWith("Symbol(", site.start(anchor.value));
		this.edit(
			tag.start,
			tag.end,
			`@satisfies {CompiledAs<${isSymbol ? "symbol" : literalType(compiled)}, ${compiled}>}`
		);
	}

	/**
	 * @param {number} fn a closure
	 * @param {Tag} tag `@move`
	 * @returns {void}
	 */
	writeMove(fn, tag) {
		const { site } = this;
		this.edit(tag.start, tag.bare, "");
		const start = site.start(fn);
		this.edit(start, start, "/** @satisfies {Move<unknown>} */ (");
		this.edit(site.end(fn), site.end(fn), ")");
	}

	/**
	 * @param {Comment[]} group comments with nothing but space between them
	 * @param {Anchor | undefined} anchor what they stand before
	 * @returns {void}
	 */
	readGroup(group, anchor) {
		const { source } = this;
		const tags = group.flatMap((comment) => this.tagsOf(comment));
		const text = group
			.map(({ start, end }) => source.slice(start, end))
			.join("\n");
		const hasResultLifetime =
			/@returns?\s*\{[^]*\}[ \t]*'[\w$]+(?![\w$'])(?![^\n]*')/.test(text);
		if (tags.length === 0 && !hasResultLifetime) return;
		/** @type {Map<string, string>} */
		const bounds = new Map();
		/** @type {Map<string, Tag[]>} */
		const named = new Map();
		/** @type {Tag[]} */
		const own = [];
		/** @type {Tag[]} */
		const result = [];
		const isRecord = /@(?:typedef|callback|property|prop)\b/.test(text);
		const record = this.typeOf(group, "typedef");
		const form = /@(?:property|prop)\b/.test(text) ? "property" : "param";
		for (const tag of tags) {
			const { kind, name } = tag;
			if (kind === "outlives") {
				bounds.set(
					/** @type {string} */ (tag.lifetime),
					/** @type {string} */ (name)
				);
				this.edit(tag.start, tag.end, "");
				continue;
			}
			if (kind === "ironclad") {
				this.writeCompiled(group, tag, anchor);
				continue;
			}
			if (kind === "drop") {
				// Each tool finds it where it is.
				if (anchor === undefined || !anchor.isMethod) {
					this.refuse(tag, "marks the method that drops its class");
				}
				continue;
			}
			if (name === "return" || name === "returns") {
				result.push(tag);
				continue;
			}
			if (name === "this") {
				// What a method does to `this` is read from what it does.
				this.edit(tag.start, tag.end, "");
				continue;
			}
			const isNamed =
				name !== null &&
				(isRecord
					? this.typeOf(group, "param|property|prop", name) !== null ||
						(record !== null && fieldOf(record.text, name) !== null)
					: this.typeOf(group, "param", name) !== null ||
						(anchor !== undefined &&
							anchor.parameters !== null &&
							anchor.parameters.includes(name)));
			if (isNamed) {
				/** @type {string} */
				const key = name;
				named.set(key, [...(named.get(key) || []), tag]);
				continue;
			}
			if (
				name !== null &&
				anchor !== undefined &&
				anchor.fn !== 0 &&
				anchor.parameter === null &&
				anchor.pattern === null
			) {
				this.refuse(tag, `names \`${name}\`, which is no parameter`);
				continue;
			}
			own.push(tag);
		}
		for (const [name, said] of named) {
			const field =
				record === null || this.typeOf(group, "param|property|prop", name)
					? null
					: fieldOf(
							/** @type {WrittenType} */ (this.typeOf(group, "typedef")).text,
							name
						);
			if (field === null) {
				this.writeNamed(group, form, name, said, bounds);
				continue;
			}
			for (const tag of said) this.edit(tag.start, tag.end, "");
			this.writeField(
				/** @type {WrittenType} */ (this.typeOf(group, "typedef")),
				field,
				said,
				bounds
			);
		}
		this.writeResult(group, result, [...named.values()].flat(), bounds);
		if (own.length === 0) return;
		const typedef = /@typedef\b/.test(text)
			? /^\}?[\s*]*([A-Za-z_$][\w$]*)/.exec(
					record === null
						? text.slice(text.search(/@typedef\b/) + "@typedef".length)
						: source.slice(record.end)
				)
			: null;
		const counted =
			anchor !== undefined && anchor.isClass
				? anchor.name
				: typedef === null
					? null
					: typedef[1];
		const moved = own.find(({ kind }) => kind === "move");
		const isCounting = own.every(({ kind }) => kind === "rc");
		if (counted !== null && isCounting) {
			// Each of its instances counts its holders, wherever one is typed.
			for (const tag of own) {
				this.edit(tag.start, tag.bare, `@satisfies {Rc<${counted}>}`);
			}
		} else if (anchor === undefined || typedef !== null || anchor.isClass) {
			for (const tag of own) {
				this.refuse(
					tag,
					tag.name === null
						? "is not right before a declaration, a field or a parameter, so it says nothing"
						: `names \`${tag.name}\`, which is not there`
				);
			}
		} else if (anchor.parameter !== null) {
			this.writeParameter(own, anchor.parameter);
		} else if (anchor.pattern !== null) {
			this.writePatternName(group, own, anchor.pattern);
		} else if (moved !== undefined && anchor.fn !== 0) {
			this.writeMove(anchor.fn, moved);
			const rest = own.filter((tag) => tag !== moved);
			if (rest.length > 0) this.writeBinding(group, rest, 0);
		} else if (anchor.isBinding && moved === undefined) {
			this.writeBinding(group, own, anchor.value);
		} else {
			for (const tag of own) {
				this.refuse(
					tag,
					tag.kind === "raw"
						? "marks a field that is a raw pointer: no function needs it"
						: moved === undefined
							? "names no parameter: write its name after it"
							: "says a parameter or closure takes what it is given over: a variable does anyhow"
				);
			}
		}
	}

	/**
	 * @param {Comment} comment a comment
	 * @returns {boolean} whether it declares something itself
	 */
	standsAlone({ start, end }) {
		return /@(?:typedef|callback|overload)\b/.test(
			this.source.slice(start, end)
		);
	}

	/**
	 * @param {number} root the program
	 * @returns {{ edits: Edit[], problems: { at: number, message: string }[] }} what to change, and what says nothing
	 */
	read(root) {
		const { source } = this;
		this.readAnchors(root);
		/** @type {Comment[]} */
		let group = [];
		const docs = this.comments.filter(({ start }) =>
			source.startsWith("/**", start)
		);
		for (const [i, comment] of docs.entries()) {
			group.push(comment);
			const next = docs[i + 1];
			// A `@typedef` block is its own, whatever follows it.
			if (
				next !== undefined &&
				source.slice(comment.end, next.start).trim() === "" &&
				!this.standsAlone(comment) &&
				!this.standsAlone(next)
			) {
				continue;
			}
			let at = comment.end;
			while (/\s/.test(source[at])) at++;
			// A line comment may stand between.
			const between = /^(?:\/\/[^\n]*\s*)+/.exec(source.slice(at));
			if (between !== null) at += between[0].length;
			this.groups.set(at, group);
			const text = source.slice(comment.start, comment.end);
			this.readGroup(
				group,
				/@(?:typedef|callback)\b/.test(text) ? undefined : this.anchors.get(at)
			);
			group = [];
		}
		for (const [start, text] of this.types) {
			const end = /** @type {number} */ (this.typeEnds.get(start));
			const written = source.slice(start, end);
			const inside = text.indexOf(written);
			if (inside === -1) {
				this.edit(start, end, text);
				continue;
			}
			// What is written stays, so what is wrong in it is told where it is.
			this.edit(start, start, text.slice(0, inside));
			this.edit(end, end, text.slice(inside + written.length));
		}
		return { edits: this.edits, problems: this.problems };
	}
}

/**
 * @param {string} type an object type, `{ list: T[], cache: C }`, or a tuple
 * @param {string} key a field's name, or an element's index
 * @returns {[number, number] | null} the range of that one's type in it
 */
const fieldOf = (type, key) => {
	// Past what goes around it, `Borrowed<{ … }>`.
	const open = /** @type {RegExpExecArray} */ (/^\s*(?:\w+<\s*)*/.exec(type))[0]
		.length;
	const isTuple = type[open] === "[";
	if (!isTuple && type[open] !== "{") return null;
	let depth = 0;
	let start = open + 1;
	let element = 0;
	for (let i = open + 1; i < type.length; i++) {
		const char = type[i];
		if ("<({[".includes(char)) depth++;
		// An arrow's `=>` closes nothing.
		else if (">)}]".includes(char) && type[i - 1] !== "=") depth--;
		if (depth !== -1 && (depth !== 0 || (char !== "," && char !== ";"))) {
			continue;
		}
		const part = type.slice(start, i);
		const field = /^\s*([A-Za-z_$][\w$]*)\??\s*:\s*/.exec(part);
		const name = isTuple ? String(element) : field === null ? "" : field[1];
		if (name === key) {
			const from =
				start +
				(isTuple || field === null ? part.search(/\S/) : field[0].length);
			return [from, i - (part.length - part.trimEnd().length)];
		}
		if (depth === -1) return null;
		element++;
		start = i + 1;
	}
	return null;
};

/** @type {Map<string, TaggedFile>} each file with tags, by its source and by what it became */
const files = new Map();

/** @type {Map<string, Map<string, TaggedFile | null>>} the same of each ES module the strict mode reads, by its path and source, `null` for what is none */
const modules = new Map();

/** @type {Set<string>} the path of each file the strict mode read as an ES module */
const modulePaths = new Set();

/** @type {Map<string, TaggedFile>} the last of each, by its path */
const byPath = new Map();

// The sources known to have none to rewrite: many files of a program ask for each.
/** @type {Set<string>} */
const untagged = new Set();
const UNTAGGED_KEPT = 1024;

/**
 * @param {string} source a source with no tags to rewrite
 * @returns {void}
 */
const addUntagged = (source) => {
	if (untagged.size === UNTAGGED_KEPT) untagged.clear();
	untagged.add(source);
};

/**
 * @param {string} source a JavaScript file's source
 * @returns {boolean} whether it may have tags
 */
const hasTags = (source) => {
	if (untagged.has(source)) return false;
	if (ANY_TAG_REGEXP.test(source)) return true;
	addUntagged(source);
	return false;
};

/**
 * @param {Edit[]} edits what the tags of a module change
 * @param {Map<string, string>} renamed the own name of each class it imports under another
 * @returns {Edit[]} the same, each such class by its own name
 */
const withRenamed = (edits, renamed) => {
	if (renamed.size === 0) return edits;

	const { nameRegExp } = require("./esm");

	return edits.map((edit) => ({
		...edit,
		pieces: edit.pieces.map((piece) => {
			if (typeof piece !== "string") return piece;
			let text = piece;
			for (const [local, own] of renamed) {
				text = text.replace(nameRegExp(local), () => own);
			}
			return text;
		})
	}));
};

/**
 * @param {string} source a JavaScript file's source
 * @param {string=} filename its absolute path
 * @param {boolean=} isStrict whether the strict mode reads it, which links no ES module
 * @returns {TaggedFile | null} it rewritten, `null` when nothing of it changes, or it does not parse
 */
const rewrite = (source, filename, isStrict = false) => {
	/** @type {Comment[]} */
	const comments = [];
	/** @type {number} */
	let root;
	try {
		root = /** @type {number} */ (
			/** @type {unknown} */ (
				syntax.parser.parseProgram(source, 0, {
					sourceType: "auto",
					comments
				})
			)
		);
	} catch (_err) {
		// What compiles or checks it says why.
		return null;
	}
	const locations = new LocConverter(source, "javascript");
	const site = /** @type {SyntaxTree} */ (syntax.parser.takeParsedTree());
	try {
		const { edits, problems } = hasTags(source)
			? new TagReader(site, source, comments).read(root)
			: { edits: [], problems: [] };
		const made = isStrict
			? require("./esm").readModule(site, root, source, filename)
			: null;
		if (made === null && edits.length === 0 && problems.length === 0) {
			return null;
		}
		const edited = new EditedSource(
			source,
			// What a tag puts in front of a type goes before the type's new name.
			made === null
				? edits
				: [...made.edits, ...withRenamed(edits, made.renamed), ...made.renames]
		);
		return {
			source,
			code: edited.code,
			edited,
			locations,
			problems,
			links: made === null ? null : made.links
		};
	} catch (err) {
		const { at, message } = /** @type {Error & { at?: number }} */ (err);
		if (at === undefined) throw err;
		const { line, column } = locations.get(at);
		throw new Error(
			`${filename === undefined ? "" : `${filename}:`}${line}:${column + 1}: ${message}`,
			{ cause: err }
		);
	} finally {
		site.release();
	}
};

/**
 * @param {string} source a JavaScript file's source
 * @param {string=} filename its absolute path
 * @returns {string} it with types for its ownership tags; as it is when it has none, or does not parse
 */
const withTags = (source, filename) => {
	let file = files.get(source);
	if (file === undefined) {
		// A file read before may have lost its tags since.
		if (filename !== undefined) byPath.delete(filename);
		if (!hasTags(source)) return source;
		const made = rewrite(source, filename);
		if (made === null) {
			addUntagged(source);
			return source;
		}
		file = made;
		files.set(source, file);
		files.set(file.code, file);
	}
	if (filename !== undefined) byPath.set(filename, file);
	return file.code;
};

/**
 * @param {string} source a JavaScript file's source
 * @param {string} filename its absolute path
 * @param {boolean=} isWhole whether that is the file as it is on disk
 * @returns {string} it as the strict mode reads it: with types for its tags, an ES module's `import` and `export` written as `require` and `module.exports`
 */
const asStrict = (source, filename, isWhole = false) => {
	// What it became is read again as it is.
	const known = files.get(source);
	if (known !== undefined && known.code === source && known.links !== null) {
		byPath.set(filename, known);
		return source;
	}
	// A part of a module, without its `export`s, says nothing of the file.
	if (isWhole) modulePaths.delete(filename);
	if (!require("./esm").mayBeModule(source)) return withTags(source, filename);
	let bySource = modules.get(filename);
	if (bySource === undefined) modules.set(filename, (bySource = new Map()));
	let file = bySource.get(source);
	if (file === undefined) {
		const made = rewrite(source, filename, true);
		file = made === null || made.links === null ? null : made;
		bySource.set(source, file);
		if (file !== null) files.set(file.code, file);
	}
	if (file === null) return withTags(source, filename);
	modulePaths.add(filename);
	byPath.set(filename, file);
	return file.code;
};

/**
 * @param {string} filename a JavaScript file's absolute path
 * @returns {boolean} whether the strict mode read it as an ES module
 */
const isModulePath = (filename) => modulePaths.has(filename);

/**
 * @param {string} filename a file's absolute path
 * @returns {TaggedFile | undefined} what was last read of it, when it has tags
 */
const taggedFile = (filename) => byPath.get(filename);

/**
 * @param {string} code a source
 * @returns {boolean} whether its tags were written as types
 */
const isTagged = (code) => {
	const file = files.get(code);
	return file !== undefined && code !== file.source;
};

/**
 * @param {string} code a source, maybe with types for its tags
 * @returns {{ get: (offset: number) => { line: number, column: number } }} the line, 1-based, and column, 0-based, of a place in it, those of the file as written
 */
const placesOf = (code) => {
	const file = files.get(code);
	if (file === undefined || code === file.source) {
		return new LocConverter(code, "javascript");
	}
	const { edited, locations } = file;
	return { get: (offset) => locations.get(edited.originOf(offset)) };
};

/**
 * @param {string} code a source, maybe with types for its tags
 * @param {number[]} lineStarts where each of its lines starts
 * @param {{ line: number, column: number }} location a place the file as written has, both 1-based
 * @returns {number} the same place in that source
 */
const placeIn = (code, lineStarts, { line, column }) => {
	const file = files.get(code);
	if (file === undefined || code === file.source) {
		return lineStarts[line - 1] + column - 1;
	}
	let start = 0;
	for (let i = 1; i < line; i++) start = file.source.indexOf("\n", start) + 1;
	return file.edited.placeOf(start + column - 1);
};

/**
 * @param {TaggedFile} file a file with tags
 * @returns {TagProblem[]} each that says nothing where it stands
 */
const tagProblems = ({ code, edited, locations, problems }) => {
	const lines = new LocConverter(code, "javascript");
	return problems.map(({ at, message }) => {
		const { line, column } = lines.get(edited.placeOf(at));
		const written = locations.get(at);
		return {
			rule: "misplaced-tag",
			line,
			column: column + 1,
			message,
			written: { line: written.line, column: written.column + 1 }
		};
	});
};

module.exports = {
	asStrict,
	hasTags,
	isModulePath,
	isTagged,
	placeIn,
	placesOf,
	tagProblems,
	taggedFile,
	withTags
};
