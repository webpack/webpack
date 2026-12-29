/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Joins the strict files of a program to its dynamic ones. The strict files are
 * compiled with the runtime, so both share one heap and one layout of strings;
 * each function that crosses gets one of WebAssembly that checks a dynamic
 * value against the strict type, converts it, and boxes the result. For the
 * dynamic files, a strict one is a small file whose exports call those (`crossings.js`).
 */

const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const syntax = require("../../../lib/javascript/syntax");
const LocConverter = require("../../../lib/util/LocConverter");
const { addSource, redirectKey, withRedirects } = require("../externals");
const { optionalBase, unionLiteralOf } = require("../type-text");
const {
	MODULE_EXPORT,
	checkSubset,
	emptyFacts,
	exportsOf,
	importOf
} = require("../typecheck");
const { fieldOf, listOf } = require("./scopes");

const { Field, Flag, NodeType, Part } = syntax.parser;

/** @import { JavascriptPath } from "../../../lib/javascript/syntax-parser.js" */
/** @import { Facts, Signature } from "../typecheck.js" */
/** @import { Unit } from "./lower.js" */

/**
 * A type both sides know.
 * @typedef {object} Crossing
 * @property {string} type the strict type, without its `undefined` or `null`
 * @property {boolean} takesUndefined whether it may be `undefined`
 * @property {boolean} takesNull whether it may be `null`
 * @property {boolean=} isFalseAbsent whether `undefined` is `false` there
 */

/**
 * A function that crosses, either way.
 * @typedef {object} Crosser
 * @property {string} name its name in the compiled module: an export of a strict function, an import of a dynamic one
 * @property {Crossing[]} parameters its parameters
 * @property {Crossing} returns what it returns
 */

/**
 * @typedef {object} Boundary
 * @property {string} code the source of the file the strict compiler starts from
 * @property {string} filename its path, which no disk has
 * @property {Map<string, string>} redirects the files that declare the dynamic functions strict files take
 * @property {Crosser[]} exported each strict function a dynamic file may call, by its number
 * @property {Crosser[]} imported each dynamic function a strict file calls, by its number
 * @property {Unit[]} units the program's files, each strict one replaced by what stands for it
 * @property {string} key what decides all of it
 */

/**
 * What a strict file's function is to its callers.
 * @typedef {object} Declared
 * @property {string[]} parameters each parameter's name, `""` for a pattern
 * @property {(string | null)[]} defaults each one's default, as the source writes it
 * @property {boolean} isPlain whether each default is a literal and none is a rest parameter
 * @property {boolean} isArrow whether it is an arrow function
 */

/**
 * A strict file as its text says it.
 * @typedef {object} StrictFile
 * @property {Map<string, Declared>} functions its top-level functions
 * @property {Map<string, string>} constants its top-level constants written with literals alone, as written
 * @property {Map<string, { request: string, name: string }>} imports what each name it requires is
 * @property {[string, string | null, number][]} exports each exported name, its local one and where
 * @property {Set<number>} replaced where the first name of each `module.exports = { … }` is, which gives up the object before it
 * @property {{ request: string, start: number, names: [string, string][] | null, type: string | null }[]} requires each file it requires, the names it takes with the type it gives them
 */

const RUNTIME_FILE = path.join(__dirname, "runtime.js");
const STRINGS_FILE = path.join(__dirname, "../strings.js");
const NUMBERS_FILE = path.join(__dirname, "../numbers");
const NUMBER_TYPES = [
	"NonZeroI32",
	"f32",
	"f64",
	"i16",
	"i32",
	"i8",
	"isize",
	"u16",
	"u32",
	"u8",
	"usize"
];
const WHOLE = new Set(NUMBER_TYPES.filter((type) => !type.startsWith("f")));
/** @type {Map<string, string>} */
const WORDS = new Map([
	["bool", "a boolean"],
	["f32", "an f32"],
	["f64", "a number"],
	["string", "a string"],
	["u8", "a u8"],
	["u16", "a u16"],
	["u32", "a u32"],
	["usize", "a usize"],
	["NonZeroI32", "a NonZeroI32"]
]);

/**
 * @param {string | null} type a type of the checker
 * @returns {Crossing | null} it as both sides know it, `null` when it does not cross
 */
const crossingOf = (type) => {
	if (type === null || unionLiteralOf(type) !== null) return null;
	const base = optionalBase(type);
	const plain = base === null ? type : base;
	if (
		!WHOLE.has(plain) &&
		!WORDS.has(plain) &&
		(plain !== "void" || base !== null)
	) {
		return null;
	}
	return {
		type: plain,
		takesUndefined: /\| undefined$/.test(type),
		takesNull: /\| null(?: \| undefined)?$/.test(type)
	};
};

/**
 * What a parameter written `{T=}` takes: its type names no `undefined` for a
 * string, which is a pointer to nothing, nor for a boolean, which is `false`.
 * @param {Crossing} crossing its type
 * @returns {Crossing} it with `undefined`
 */
const leftOut = (crossing) => ({
	...crossing,
	takesUndefined: true,
	isFalseAbsent: crossing.type === "bool" && !crossing.takesUndefined
});

/**
 * @param {string} name an export
 * @param {Set<string> | null} used what may be read of a file's exports, `null` for all
 * @returns {boolean} whether that one may
 */
const isRead = (name, used) =>
	used === null || (used.size > 0 && name === MODULE_EXPORT) || used.has(name);

/**
 * @param {Crossing} crossing a type
 * @returns {string} it as an error's message names it
 */
const wordsOf = ({ type, takesUndefined, takesNull }) =>
	`${WORDS.get(type) || `an ${type}`}${takesUndefined ? " or undefined" : ""}${
		takesNull ? " or null" : ""
	}`;

/**
 * @param {JavascriptPath} site the path
 * @param {number} node an expression
 * @returns {boolean} whether it is written with literals alone, so it means the same in any file
 */
const isWrittenOut = (site, node) => {
	switch (site.type(node)) {
		case NodeType.Literal:
			return !(site.value(node) instanceof RegExp);
		case NodeType.UnaryExpression:
			return isWrittenOut(site, fieldOf(site, Field.argument, node));
		case NodeType.BinaryExpression:
			return (
				isWrittenOut(site, fieldOf(site, Field.left, node)) &&
				isWrittenOut(site, fieldOf(site, Field.right, node))
			);
		case NodeType.TemplateLiteral:
			return listOf(site, Field.expressions, node).length === 0;
		case NodeType.ObjectExpression:
			return listOf(site, Field.properties, node).every(
				(property) =>
					site.type(property) === NodeType.Property &&
					!site.flag(Flag.computed, property) &&
					isWrittenOut(site, fieldOf(site, Field.value, property))
			);
		default:
			return false;
	}
};

/**
 * @param {JavascriptPath} site the path
 * @param {number} fn a function
 * @returns {Declared} what it is to its callers
 */
const declaredOf = (site, fn) => {
	const items = listOf(site, Field.params, fn);
	/** @type {Declared} */
	const declared = {
		parameters: [],
		defaults: [],
		isPlain: true,
		isArrow: site.type(fn) === NodeType.ArrowFunctionExpression
	};
	for (const item of items) {
		const hasDefault = site.type(item) === NodeType.AssignmentPattern;
		const target = hasDefault ? fieldOf(site, Field.left, item) : item;
		const value = hasDefault ? fieldOf(site, Field.right, item) : 0;
		if (
			site.type(target) === NodeType.RestElement ||
			(hasDefault && !isWrittenOut(site, value))
		) {
			declared.isPlain = false;
		}
		declared.parameters.push(
			site.type(target) === NodeType.Identifier ? site.name(target) : ""
		);
		declared.defaults.push(
			hasDefault ? site.source(site.start(value), site.end(value)) : null
		);
	}
	return declared;
};

/**
 * @param {JavascriptPath} site the path
 * @param {number} node a node
 * @returns {string | null} what it requires, when it is `require` of a literal
 */
const requestOf = (site, node) => {
	if (node === 0 || site.type(node) !== NodeType.CallExpression) return null;
	const callee = fieldOf(site, Field.callee, node);
	const [argument, ...rest] = listOf(site, Field.arguments, node);
	if (
		argument === undefined ||
		rest.length > 0 ||
		site.type(callee) !== NodeType.Identifier ||
		site.name(callee) !== "require" ||
		site.type(argument) !== NodeType.Literal
	) {
		return null;
	}
	const value = site.value(argument);
	return typeof value === "string" ? value : null;
};

/**
 * @param {JavascriptPath} site the path
 * @param {number} pattern what a `require` is bound to
 * @returns {[string, string][] | null} each exported name it takes with its local one, `null` when it is no `{ a, b: c }`
 */
const takenBy = (site, pattern) => {
	if (site.type(pattern) !== NodeType.ObjectPattern) return null;
	/** @type {[string, string][]} */
	const names = [];
	for (const property of listOf(site, Field.properties, pattern)) {
		if (site.type(property) !== NodeType.Property) return null;
		const key = fieldOf(site, Field.key, property);
		const value = fieldOf(site, Field.value, property);
		if (
			site.flag(Flag.computed, property) ||
			site.type(key) !== NodeType.Identifier
		) {
			return null;
		}
		names.push([
			site.name(key),
			site.type(value) === NodeType.Identifier ? site.name(value) : ""
		]);
	}
	return names;
};

// The cast of a `require` in parentheses, up to where its call starts.
const CAST_REGEXP = /\/\*\*[\s*]*@type\s*\{([\s\S]*)\}[\s*]*\*\/\s*\(\s*$/;

/**
 * @param {string} code a strict file's source
 * @param {string} file its absolute path
 * @returns {StrictFile} what its text says
 */
const readStrict = (code, file) => {
	/** @type {StrictFile} */
	const found = {
		functions: new Map(),
		constants: new Map(),
		imports: new Map(),
		exports: [],
		replaced: new Set(),
		requires: []
	};
	/** @type {Map<number, { names: [string, string][] | null, type: string | null }>} */
	const bound = new Map();
	new syntax.SourceProcessor()
		.use({
			[NodeType.Program]: (site) => {
				for (const statement of listOf(site, Field.body, site.node)) {
					const exported = exportsOf(site, statement);
					if (exported !== null) {
						found.exports.push(...exported);
						// Any other form's name starts where its statement does.
						for (const [, , start] of exported.slice(0, 1)) {
							if (start !== site.start(statement)) found.replaced.add(start);
						}
					}
					if (site.type(statement) === NodeType.FunctionDeclaration) {
						found.functions.set(
							site.name(fieldOf(site, Field.id, statement)),
							declaredOf(site, statement)
						);
					}
					if (site.type(statement) !== NodeType.VariableDeclaration) continue;
					for (const item of listOf(site, Field.declarations, statement)) {
						const id = fieldOf(site, Field.id, item);
						const init = fieldOf(site, Field.init, item);
						if (requestOf(site, init) !== null) {
							const cast = CAST_REGEXP.exec(
								site.source(site.end(id), site.start(init))
							);
							bound.set(init, {
								names: takenBy(site, id),
								type: cast === null ? null : cast[1]
							});
							const taken = importOf(site, item, file);
							for (const [name, local] of taken === null ? [] : taken.names) {
								found.imports.set(local, {
									request: /** @type {string} */ (requestOf(site, init)),
									name
								});
							}
							continue;
						}
						if (
							init === 0 ||
							site.type(id) !== NodeType.Identifier ||
							site.textOf(Part.kind, statement) !== "const"
						) {
							continue;
						}
						if (
							site.type(init) === NodeType.ArrowFunctionExpression ||
							site.type(init) === NodeType.FunctionExpression
						) {
							found.functions.set(site.name(id), declaredOf(site, init));
						} else if (isWrittenOut(site, init)) {
							found.constants.set(
								site.name(id),
								site.source(site.start(init), site.end(init))
							);
						}
					}
				}
			},
			[NodeType.CallExpression]: (site) => {
				const request = requestOf(site, site.node);
				if (request === null) return;
				found.requires.push({
					request,
					start: site.start(site.node),
					...(bound.get(site.node) || { names: null, type: null })
				});
			}
		})
		.process(code, { sourceType: "script" });
	return found;
};

/**
 * @param {string} code a dynamic file's source
 * @param {string} request what it requires a strict file by
 * @returns {Set<string> | null} what it may read of that file's exports, `null` for any of them
 */
const usedOf = (code, request) => {
	/** @type {Set<string>} */
	const used = new Set();
	// The variables that hold all of the exports, with how often each is named otherwise.
	/** @type {Map<string, number>} */
	const holders = new Map();
	let unknown = 0;
	const isWanted = (
		/** @type {JavascriptPath} */ site,
		/** @type {number} */ node
	) => requestOf(site, node) === request;
	const read = (
		/** @type {JavascriptPath} */ site,
		/** @type {number} */ member
	) => {
		if (site.flag(Flag.computed, member)) return false;
		used.add(site.name(fieldOf(site, Field.property, member)));
		return true;
	};
	/** @type {string[]} */
	const named = [];
	/** @type {string[]} */
	const members = [];
	new syntax.SourceProcessor()
		.use({
			[NodeType.CallExpression]: (site) => {
				if (isWanted(site, site.node)) unknown++;
			},
			[NodeType.VariableDeclarator]: (site) => {
				if (!isWanted(site, fieldOf(site, Field.init, site.node))) return;
				const id = fieldOf(site, Field.id, site.node);
				const names = takenBy(site, id);
				if (names !== null) {
					for (const [name] of names) used.add(name);
					unknown--;
				} else if (site.type(id) === NodeType.Identifier) {
					holders.set(site.name(id), (holders.get(site.name(id)) || 0) - 1);
					unknown--;
				}
			},
			[NodeType.MemberExpression]: (site) => {
				const object = fieldOf(site, Field.object, site.node);
				if (isWanted(site, object)) {
					if (read(site, site.node)) unknown--;
				} else if (
					site.type(object) === NodeType.Identifier &&
					!site.flag(Flag.computed, site.node)
				) {
					members.push(
						`${site.name(object)}.${site.name(fieldOf(site, Field.property, site.node))}`
					);
				}
			},
			[NodeType.Identifier]: (site) => {
				named.push(site.name(site.node));
			}
		})
		.process(code, { sourceType: "script" });
	for (const [holder, count] of holders) {
		let others = count;
		for (const name of named) if (name === holder) others++;
		for (const member of members) {
			const dot = member.indexOf(".");
			if (member.slice(0, dot) !== holder) continue;
			used.add(member.slice(dot + 1));
			others--;
		}
		if (others !== 0) return null;
	}
	return unknown === 0 ? used : null;
};

/**
 * @param {string} does what a function does with a value of a type, `takes` or `returns`
 * @param {string | null} type the type
 * @param {string=} parameter the parameter that is of it
 * @returns {string} that, and why it is refused
 */
const notCrossing = (does, type, parameter = "") =>
	`${does} ${
		type === null ? "a type the checker cannot read" : `\`${type}\``
	}${parameter === "" ? "" : ` as \`${parameter}\``}, and only ${
		type === "i64" || type === "u64" ? "smaller " : ""
	}numbers, strings and booleans cross between strict and dynamic files`;

/**
 * @param {string} text a type
 * @param {string} separators what parts it, outside of any brackets and strings
 * @returns {string[]} its parts, trimmed, no empty one
 */
const splitType = (text, separators) => {
	/** @type {string[]} */
	const parts = [];
	let depth = 0;
	let from = 0;
	let quote = "";
	for (let i = 0; i <= text.length; i++) {
		const unit = text[i];
		if (quote !== "") {
			if (unit === quote) quote = "";
			continue;
		}
		if (unit === '"' || unit === "'") {
			quote = unit;
		} else if (unit !== undefined && "([{<".includes(unit)) {
			depth++;
		} else if (
			unit !== undefined &&
			")]}>".includes(unit) &&
			text[i - 1] !== "="
		) {
			depth--;
		} else if (
			unit === undefined ||
			(depth === 0 && separators.includes(unit))
		) {
			parts.push(text.slice(from, i).trim());
			from = i + 1;
		}
	}
	return parts.filter((part) => part !== "");
};

/**
 * Reads the cast of a `require`, `{ join: (a: string, b?: i32) => string }`.
 * @param {string} type the cast's type
 * @returns {Map<string, string>} each function's declaration, as a strict file writes it, by its name
 */
const declarationsOf = (type) => {
	/** @type {Map<string, string>} */
	const found = new Map();
	// A long type is written on lines that each start with a star.
	const text = type.replace(/\n\s*\*/g, "\n").trim();
	if (!text.startsWith("{") || !text.endsWith("}")) return found;
	for (const member of splitType(text.slice(1, -1), ",;")) {
		const named = /^([A-Za-z_$][\w$]*)\s*:\s*\(([\s\S]*)$/.exec(member);
		if (named === null) continue;
		const [, name, rest] = named;
		let depth = 1;
		let end = 0;
		while (end < rest.length && depth > 0) {
			if (rest[end] === "(") depth++;
			if (rest[end] === ")") depth--;
			end++;
		}
		const arrow = /^\s*=>\s*([\s\S]+)$/.exec(rest.slice(end));
		if (depth !== 0 || arrow === null) continue;
		const parameters = splitType(rest.slice(0, end - 1), ",").map(
			(parameter) =>
				/** @type {RegExpExecArray} */ (
					/^([A-Za-z_$][\w$]*)?\s*(\??)\s*:?\s*([\s\S]*)$/.exec(parameter)
				)
		);
		const tags = parameters.map(
			([, , optional, given], i) =>
				` * @param {${given}${optional === "?" ? "=" : ""}} a${i} an argument\n`
		);
		found.set(
			name,
			`/**\n${tags.join("")} * @returns {${arrow[1]}} what it returns\n */\nfunction ${name}(${parameters
				.map((_parameter, i) => `a${i}`)
				.join(", ")}) {\n\tthrow new Error("");\n}\n`
		);
	}
	return found;
};

/**
 * @param {string} from a file's absolute path
 * @param {string} to another's
 * @returns {string} what the first requires the second by
 */
const requestFor = (from, to) => {
	const request = path
		.relative(path.dirname(from), to)
		.split(path.sep)
		.join("/");
	return request.startsWith(".") ? request : `./${request}`;
};

/**
 * @returns {string[]} what `runtime.js` exports
 */
const runtimeNames = () => {
	const code = fs.readFileSync(RUNTIME_FILE, "utf8");
	const list = code.slice(code.lastIndexOf("module.exports = {") + 18);
	return /** @type {string[]} */ (list.match(/[A-Za-z_$][\w$]*/g));
};

// What the entry has once strict code calls dynamic code: an error thrown there
// goes through strict frames as one of theirs, and is known again when it leaves.
const CROSSED = `class strict$Error extends Error {
	/**
	 * @param {string} name its name
	 * @param {string} message its message
	 */
	constructor(name, message) {
		super(message);
		this.name = name;
	}
}

/** @type {Error | undefined} */
let crossed;

/**
 * @param {string} name an error's name
 * @param {string} message its message
 * @returns {void}
 */
function strict$throw(name, message) {
	const error = strict$make(name, message);
	crossed = error;
	throw error;
}

/**
 * @param {string} name an error's name
 * @param {string} message its message
 * @returns {Error} the error
 */
function strict$make(name, message) {
	if (name === "RangeError") return new RangeError(message);
	if (name === "SyntaxError") return new SyntaxError(message);
	if (name === "TypeError") return new TypeError(message);
	if (name === "URIError") return new URIError(message);
	return new strict$Error(name, message);
}

/**
 * @param {Borrowed<Error>} error an error that leaves strict code
 * @returns {boolean} whether it is the one that came in last, which is let go
 */
function strict$isCrossed(error) {
	const isLast = crossed === error;
	if (isLast) crossed = undefined;
	return isLast;
}

`;

/**
 * What strict files take of dynamic ones, declared.
 * @typedef {object} Takings
 * @property {Map<string, string>} redirects by `redirectKey`, the file declaring it
 * @property {Crosser[]} imported each function
 * @property {string[][]} steps what the file standing for each strict one does with it, by its place
 * @property {string[]} sources the files made
 */

/**
 * @param {Unit[]} units files
 * @param {Map<string, StrictFile>} strict the strict ones, by path
 * @param {(unit: Unit, start: number, message: string) => void} refuse told what cannot be declared
 * @returns {Takings} what they take of the others
 */
const takeDynamic = (units, strict, refuse) => {
	const directory = path.dirname(units[0].file);
	/** @type {Map<string, string>} */
	const redirects = new Map();
	/** @type {Crosser[]} */
	const imported = [];
	// What each strict file does for the dynamic side, by its place.
	/** @type {string[][]} */
	const steps = units.map(() => []);
	/** @type {string[]} */
	const sources = [];

	/**
	 * What a strict file takes of a dynamic one, each function once.
	 * @typedef {object} Taken
	 * @property {number} start where it first requires that file
	 * @property {Map<string, { declaration: string, local: string }>} functions them, by name
	 */

	/**
	 * Reads what a `require` of a dynamic file takes, by the types it is cast to.
	 * @param {Unit} unit the strict file
	 * @param {StrictFile["requires"][number]} required the `require`
	 * @param {string} other the dynamic file, for messages
	 * @param {Taken} taken where what it takes goes
	 * @returns {boolean} whether it could be read; it is refused when not
	 */
	const readTaken = (unit, { request, start, names, type }, other, taken) => {
		if (names === null || type === null) {
			refuse(
				unit,
				start,
				`\`${request}\` is a dynamic file: take its functions at the top level with their types, \`const { f } = /** @type {{ f: (a: i32) => string }} */ (require("${request}"));\``
			);
			return false;
		}
		const declarations = declarationsOf(type);
		for (const [name, local] of names) {
			const declaration = declarations.get(name);
			const known = taken.functions.get(name);
			if (declaration === undefined || local === "") {
				refuse(
					unit,
					start,
					`\`${name}\` of the dynamic file ${other} needs its type as a function, \`${name}: (a: i32) => string\``
				);
				return false;
			}
			if (known !== undefined && known.declaration !== declaration) {
				refuse(
					unit,
					start,
					`\`${name}\` of the dynamic file ${other} is taken with two types`
				);
				return false;
			}
			taken.functions.set(name, { declaration, local });
		}
		return true;
	};

	/**
	 * Declares what a strict file takes of a dynamic one.
	 * @param {number} place the strict file's place
	 * @param {Unit} other the dynamic file
	 * @param {Taken} taken what it takes
	 * @returns {void}
	 */
	const declareTaken = (place, other, { start, functions }) => {
		const unit = units[place];
		const relative = path.relative(directory, other.file);
		const code = `"use strict";\n\n/** @import { ${NUMBER_TYPES.join(", ")} } from "${requestFor(
			other.file,
			NUMBERS_FILE
		)}" */\n\n${[...functions.values()]
			.map(({ declaration }) => declaration)
			.join(
				"\n"
			)}\nmodule.exports = { ${[...functions.keys()].join(", ")} };\n`;
		const hash = crypto.createHash("sha256").update(code).digest("hex");
		const made = `${other.file} ${hash.slice(0, 16)}.js`;
		addSource(made, code, true);
		sources.push(made, code);
		redirects.set(redirectKey(unit.file, other.file), made);
		const facts = emptyFacts();
		const [problem] = checkSubset(code, made, facts);
		if (problem !== undefined) {
			refuse(unit, start, `${problem.message} in the types of ${relative}`);
			return;
		}
		for (const [name, { local }] of functions) {
			const { parameters, returns, required } = /** @type {Signature} */ (
				facts.signatures.get(name)
			);
			const types = [returns, ...parameters];
			const crossings = types.map((type, i) => {
				const crossing = crossingOf(type);
				return crossing !== null && i > required ? leftOut(crossing) : crossing;
			});
			const at = crossings.findIndex(
				(crossing, i) =>
					crossing === null ||
					(i === 0 && crossing.takesNull && crossing.takesUndefined)
			);
			if (at !== -1) {
				refuse(
					unit,
					start,
					`\`${name}\` of ${relative} ${notCrossing(at === 0 ? "returns" : "takes", types[at])}`
				);
				continue;
			}
			const [result, ...rest] = /** @type {Crossing[]} */ (crossings);
			steps[place].push(
				`runtime.STRICT_IMPORT()(${imported.length}, ${JSON.stringify(
					name
				)}, ${JSON.stringify(wordsOf(result))}, ${local});`
			);
			imported.push({
				name: `${path.relative(directory, made)}:${name}`,
				parameters: rest,
				returns: result
			});
		}
	};

	for (const [place, unit] of units.entries()) {
		const file = strict.get(unit.file);
		if (file === undefined) continue;
		// By its place, what this file takes of each dynamic one.
		/** @type {Map<number, Taken>} */
		const takings = new Map();
		for (const required of file.requires) {
			const { request, names, start } = required;
			const at = unit.requires && unit.requires.get(request);
			if (at === undefined) continue;
			if (units[at].isStrict) {
				steps[place].push(`require(${JSON.stringify(request)});`);
				continue;
			}
			const taken = takings.get(at) || { start, functions: new Map() };
			const other = path.relative(directory, units[at].file);
			if (!readTaken(unit, required, other, taken)) continue;
			takings.set(at, taken);
			steps[place].push(
				`const { ${
					/** @type {[string, string][]} */ (names)
						.map(([name, local]) => `${name}: ${local}`)
						.join(", ")
				} } = require(${JSON.stringify(request)});`
			);
		}
		for (const [at, taken] of takings) declareTaken(place, units[at], taken);
	}

	return { redirects, imported, steps, sources };
};

/**
 * Finds what crosses between the strict and the dynamic files of a program.
 * @param {Unit[]} units its files
 * @returns {Boundary} it; what cannot cross is thrown, each with its place
 */
const planBoundary = (units) => {
	const directory = path.dirname(units[0].file);
	const filename = path.join(directory, "ironclad boundary.js");
	/** @type {string[]} */
	const refused = [];
	/**
	 * @param {Unit} unit a file
	 * @param {number} start where in it
	 * @param {string} message what is wrong
	 * @returns {void}
	 */
	const refuse = ({ code, file }, start, message) => {
		const { line, column } = new LocConverter(code, "javascript").get(start);
		refused.push(
			`${path.relative(directory, file)}:${line}:${column + 1}: ${message}`
		);
	};
	/** @type {Map<string, StrictFile>} */
	const strict = new Map();
	for (const { isStrict, code, file } of units) {
		if (isStrict) strict.set(file, readStrict(code, file));
	}
	const { redirects, imported, steps, sources } = takeDynamic(
		units,
		strict,
		refuse
	);
	/** @type {Crosser[]} */
	const exported = [];
	/** @type {string[]} */
	const requires = [];
	/** @type {Map<string, Facts>} */
	const checked = new Map();
	const factsOf = (/** @type {Unit} */ unit) => {
		let facts = checked.get(unit.file);
		if (facts === undefined) {
			facts = emptyFacts();
			const into = facts;
			withRedirects(redirects, () => checkSubset(unit.code, unit.file, into));
			checked.set(unit.file, facts);
		}
		return facts;
	};

	/**
	 * Gives the dynamic side a strict file's exports.
	 * @param {number} place the file's place
	 * @param {Set<string> | null} used what may be read of them, `null` for all
	 * @returns {void}
	 */
	const giveExports = (place, used) => {
		const unit = units[place];
		const file = /** @type {StrictFile} */ (strict.get(unit.file));
		/** @type {Set<string>} */
		const known = new Set();
		/** @type {string[]} */
		const taken = [];
		/** @type {string[]} */
		const given = [];
		for (const [name, local, start] of file.exports) {
			const isWhole = name === MODULE_EXPORT;
			if (file.replaced.has(start)) given.push("module.exports = {};");
			if (!isRead(name, used)) continue;
			if (local === null) {
				refuse(unit, start, "an export a dynamic file reads names a function");
				continue;
			}
			const isKnown = known.has(local);
			known.add(local);
			const give = (/** @type {string} */ value) =>
				given.push(
					isWhole
						? `module.exports = ${value};`
						: `module.exports.${name} = ${value};`
				);
			const from = file.imports.get(local);
			if (from !== undefined) {
				const whole = `require(${JSON.stringify(from.request)})`;
				give(from.name === MODULE_EXPORT ? whole : `${whole}.${from.name}`);
				continue;
			}
			const constant = file.constants.get(local);
			if (constant !== undefined) {
				give(`(${constant})`);
				continue;
			}
			if (isKnown) {
				give(local);
				continue;
			}
			const declared = file.functions.get(local);
			const signature = factsOf(unit).signatures.get(local);
			if (declared === undefined || signature === undefined) {
				refuse(
					unit,
					start,
					`\`${name}\` does not enter a dynamic file: functions of numbers, strings and booleans do, and constants written with literals`
				);
				continue;
			}
			const { parameters, returns, required } = signature;
			const crossings = parameters.map((type, i) => {
				const crossing = crossingOf(type);
				return crossing !== null &&
					i >= required &&
					declared.defaults[i] === null
					? leftOut(crossing)
					: crossing;
			});
			const result = crossingOf(returns);
			const wrong = crossings.indexOf(null);
			if (
				wrong !== -1 ||
				result === null ||
				(result.takesNull && result.takesUndefined)
			) {
				refuse(
					unit,
					start,
					wrong === -1
						? `\`${name}\` ${notCrossing("returns", returns)}`
						: `\`${name}\` ${notCrossing("takes", parameters[wrong], declared.parameters[wrong])}`
				);
				continue;
			}
			if (!declared.isPlain || signature.thisType !== undefined) {
				refuse(
					unit,
					start,
					`\`${name}\` does not enter a dynamic file: it has ${signature.thisType === undefined ? "a rest parameter, or a default that is no literal" : "a `this`"}`
				);
				continue;
			}
			const number = exported.length;
			const list = declared.parameters.map((_name, i) => `a${i}`);
			const written = list.map((parameter, i) =>
				declared.defaults[i] === null
					? parameter
					: `${parameter} = ${declared.defaults[i]}`
			);
			const call = `return runtime.strict${number}(${list.join(", ")});`;
			steps[place].push(
				declared.isArrow
					? `const ${local} = (${written.join(", ")}) => { ${call} };`
					: `function ${local}(${written.join(", ")}) { ${call} }`,
				`runtime.STRICT_REGISTER()(${number}, ${JSON.stringify(
					local
				)}, ${JSON.stringify(declared.parameters)}, ${JSON.stringify(
					/** @type {Crossing[]} */ (crossings).map(wordsOf)
				)});`
			);
			give(local);
			exported.push({
				name: `strict$${number}`,
				parameters: /** @type {Crossing[]} */ (crossings),
				returns: result
			});
			taken.push(`${isWhole ? "" : `${name}: `}strict$${number}`);
		}
		for (const name of taken) {
			requires.push(
				`const ${name.includes(":") ? `{ ${name} }` : name} = require("${requestFor(filename, unit.file)}");`
			);
		}
		steps[place].push(...given);
	};

	// What may be read of each strict file's exports, `null` for all of them.
	/** @type {(Set<string> | null)[]} */
	const used = units.map(() => new Set());
	/**
	 * @param {number} place a file's place
	 * @param {Set<string> | null} names what may be read of its exports
	 * @returns {void}
	 */
	const use = (place, names) => {
		const file = strict.get(units[place].file);
		const before = used[place];
		if (file === undefined || before === null) return;
		const after = names === null ? null : new Set([...before, ...names]);
		if (after !== null && after.size === before.size) return;
		used[place] = after;
		for (const [name, local] of file.exports) {
			const from = local === null ? undefined : file.imports.get(local);
			if (from === undefined || !isRead(name, after)) continue;
			// What it exports of another strict file, that one gives.
			const { requires } = units[place];
			const at = requires && requires.get(from.request);
			if (at === undefined) continue;
			use(at, from.name === MODULE_EXPORT ? null : new Set([from.name]));
		}
	};
	// The program's first file gives its exports to whoever runs it.
	use(0, null);
	for (const { isStrict, code, requires } of units) {
		if (isStrict || requires === undefined) continue;
		for (const [request, at] of requires) {
			if (units[at].isStrict) use(at, usedOf(code, request));
		}
	}
	for (const [place, unit] of units.entries()) {
		if (!unit.isStrict) continue;
		giveExports(place, used[place]);
	}
	if (refused.length > 0) throw new Error(refused.join("\n"));

	const names = runtimeNames();
	const helpers =
		imported.length === 0
			? []
			: ["strict$throw", "strict$isCrossed", "strict$retain"];
	const code = `"use strict";

/** @import { i32 } from "${requestFor(filename, NUMBERS_FILE)}" */
/** @import { Borrowed } from "${requestFor(filename, path.join(__dirname, "../markers"))}" */

const { stringRetain } = require("${requestFor(filename, STRINGS_FILE)}");
const { ${names.join(", ")} } = require("${requestFor(filename, RUNTIME_FILE)}");
${requires.join("\n")}

${imported.length === 0 ? "" : CROSSED}/**
 * @param {i32} text a string
 * @returns {void}
 */
function strict$retain(text) {
	stringRetain(text);
}

module.exports = { ${[
		...names,
		...helpers,
		...(imported.length === 0 ? ["strict$retain"] : []),
		...exported.map(({ name }) => name)
	].join(", ")} };
`;
	addSource(filename, code, false);
	for (const { isStrict, code: source, file } of units) {
		if (isStrict) sources.push(file, source);
	}
	return {
		code,
		filename,
		redirects,
		exported,
		imported,
		units: units.map((unit, place) =>
			unit.isStrict
				? {
						code: `"use strict";\n\n${steps[place].join("\n")}\n`,
						file: unit.file,
						goal: "commonjs",
						isLibrary: true,
						requires: unit.requires
					}
				: unit
		),
		key: [code, ...sources].join("\0")
	};
};

module.exports = { planBoundary, readStrict, takeDynamic };
