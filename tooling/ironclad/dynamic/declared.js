/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Reads what a program's JSDoc says its values are, and what follows from it:
 * the type of an expression, looked for only when it is asked for. Nothing is
 * checked here. What is found decides which case the emitted code tries first,
 * behind a test of the value itself, so a type that is wrong costs a test and
 * one that is not understood is the same as none.
 */

const path = require("path");
const syntax = require("../../../lib/javascript/syntax");
const { fieldOf, listOf } = require("./scopes");

const { Field, Flag, NodeType, Part } = syntax.parser;

/** @import { SyntaxTree } from "../../../lib/javascript/syntax-core.js" */
/** @import { ParsedUnit } from "./lower.js" */
/** @import { Variable } from "./scopes.js" */

/**
 * What a value is said to be. What is more than its kind is found when asked.
 * @typedef {object} DeclaredType
 * @property {string} kind `number`, `string`, `boolean`, `object`, `function`, `array` or a built-in class's name
 * @property {(() => DeclaredType | null)=} element what an array or a `Set` holds, and a `Map` for its keys
 * @property {((name: string) => DeclaredType | null)=} member what a property of it is
 * @property {((args: readonly number[], file: FileTypes | null) => DeclaredType | null)=} returns what a call of it gives, asked with the arguments' nodes and their file
 * @property {((name: string) => { place: number, node: number } | null)=} getter the function of the program that reading a property of it calls
 * @property {Set<string>=} optional the properties it may be without
 * @property {(() => DeclaredType | null)=} instance what `new` of it makes
 * @property {{ place: number, node: number }=} target the function of the program it is
 * @property {((index: number) => DeclaredType | null)=} parameter what it takes there
 */

/**
 * Where a type is written: the file whose names it uses, and what its template
 * parameters stand for.
 * @typedef {{ file: FileTypes, given: Map<string, () => DeclaredType | null> }} TypeScope
 */

/** @typedef {() => DeclaredType | null} Lazy */

/** @typedef {"int" | "number" | "string"} GivenKind what a parameter alone is said to be: a 32-bit integer, any number or a string */

// The typed arrays of numbers, each with its class in `buffers.js`.
/** @type {ReadonlyMap<string, number>} */
const TYPED_ARRAYS = new Map([
	["Int8Array", 93],
	["Uint8Array", 94],
	["Uint8ClampedArray", 95],
	["Int16Array", 96],
	["Uint16Array", 97],
	["Int32Array", 99],
	["Uint32Array", 100],
	["Float32Array", 101],
	["Float64Array", 102]
]);

/**
 * A built-in method whose common case is computed without calling it.
 * @typedef {object} Builtin
 * @property {string} intrinsic the place of the method
 * @property {number[]} counts how many arguments it may have
 * @property {string=} quick the runtime's function that computes it, of `this` and the arguments
 * @property {string=} number the operation of WebAssembly that does, of numbers
 * @property {boolean=} isText whether it is a string's
 */

/**
 * Those tried only where a type says what they are called on, by that and
 * their name.
 * @type {ReadonlyMap<string, Builtin>}
 */
const TYPED_METHODS = new Map([
	["Map.get", { intrinsic: "MAP_GET", counts: [1], quick: "quickMapGet" }],
	["Map.has", { intrinsic: "MAP_HAS", counts: [1], quick: "quickMapHas" }],
	["Map.set", { intrinsic: "MAP_SET", counts: [2], quick: "quickMapSet" }],
	["Set.add", { intrinsic: "SET_ADD", counts: [1], quick: "quickSetAdd" }],
	["Set.has", { intrinsic: "SET_HAS", counts: [1], quick: "quickSetHas" }],
	...["charAt", "includes", "indexOf", "startsWith"].map((name) => {
		const upper = name.replace(/[A-Z]/g, (letter) => `_${letter}`);
		const quick = `quick${name[0].toUpperCase()}${name.slice(1)}`;
		return /** @type {[string, Builtin]} */ ([
			`string.${name}`,
			{
				intrinsic: `STRING_${upper.toUpperCase()}`,
				counts: name === "charAt" ? [1] : [1, 2],
				quick,
				isText: true
			}
		]);
	})
]);

/**
 * @param {string | undefined} type what a value is said to be
 * @param {string} name a method called on it
 * @param {number} count with how many arguments
 * @returns {Builtin | undefined} what computes that, if anything here does
 */
const typedMethod = (type, name, count) => {
	const found =
		type === undefined ? undefined : TYPED_METHODS.get(`${type}.${name}`);
	return found !== undefined && found.counts.includes(count)
		? found
		: undefined;
};

/** @type {DeclaredType} */
const NUMBER = { kind: "number" };
/** @type {DeclaredType} */
const STRING = { kind: "string" };
/** @type {DeclaredType} */
const BOOLEAN = { kind: "boolean" };
/** @type {DeclaredType} */
const REGEXP = { kind: "RegExp" };

/** @type {Map<string, DeclaredType>} */
const PLAIN = new Map([
	["string", STRING],
	["boolean", BOOLEAN],
	["true", BOOLEAN],
	["false", BOOLEAN],
	["RegExp", REGEXP]
]);
for (const name of [
	"NonZeroI32",
	"f32",
	"f64",
	"i16",
	"i32",
	"i8",
	"isize",
	"number",
	"u16",
	"u32",
	"u8",
	"usize"
]) {
	PLAIN.set(name, NUMBER);
}
for (const name of TYPED_ARRAYS.keys()) {
	PLAIN.set(name, { kind: name, element: () => NUMBER });
}

// The types of a parameter that a function looks for as it starts: see
// `findGiven` of `emit.js`.
/** @type {ReadonlyMap<string, GivenKind>} */
const GIVEN_KINDS = new Map([
	["i8", "int"],
	["i16", "int"],
	["i32", "int"],
	["number", "number"],
	["string", "string"],
	["u8", "int"],
	["u16", "int"]
]);

// What stands for no value, left out of a union.
const NOTHING = new Set(["never", "null", "undefined", "void"]);
// Generic names that are not what they are given.
const OPAQUE =
	/^(?:Async)?(?:Iterable|Iterator|Generator)|^(?:Function|InstanceType|Parameters|Promise|ReturnType|WeakRef)$/;

// What the methods of a string give, but for `split`, `match` and `matchAll`.
const TEXT_NUMBERS = new Set([
	"charCodeAt",
	"codePointAt",
	"indexOf",
	"lastIndexOf",
	"length",
	"localeCompare",
	"search"
]);
const TEXT_BOOLEANS = new Set(["endsWith", "includes", "startsWith"]);
const TEXT_TEXTS = new Set([
	"at",
	"charAt",
	"concat",
	"normalize",
	"padEnd",
	"padStart",
	"repeat",
	"replace",
	"replaceAll",
	"slice",
	"substr",
	"substring",
	"toLowerCase",
	"toString",
	"toUpperCase",
	"trim",
	"trimEnd",
	"trimStart"
]);
// What the methods of an array give, and those of a typed array.
const LIST_NUMBERS = new Set([
	"findIndex",
	"findLastIndex",
	"indexOf",
	"lastIndexOf",
	"length",
	"push",
	"unshift"
]);
const LIST_BOOLEANS = new Set(["every", "includes", "some"]);
const LIST_ELEMENTS = new Set([
	"at",
	"find",
	"findLast",
	"pop",
	"reduce",
	"reduceRight",
	"shift"
]);
const LIST_LISTS = new Set([
	"concat",
	"copyWithin",
	"fill",
	"filter",
	"reverse",
	"slice",
	"sort",
	"splice",
	"subarray"
]);
// The array methods that give their callback an element.
const LIST_CALLBACKS = new Set([
	"every",
	"filter",
	"find",
	"findIndex",
	"findLast",
	"findLastIndex",
	"flatMap",
	"forEach",
	"map",
	"some",
	"sort"
]);

/**
 * @param {DeclaredType | null} result what a call gives
 * @returns {DeclaredType} a function that gives it
 */
const giving = (result) => ({ kind: "function", returns: () => result });

/**
 * @param {Lazy} element what it holds
 * @returns {DeclaredType} an array
 */
const listOfType = (element) => ({ kind: "array", element });

/**
 * @param {(DeclaredType | null)[]} types what a value may be, `null` for not known
 * @returns {DeclaredType | null} what it is in each case
 */
const joined = (types) => {
	if (types.length === 0) return null;
	const [first] = types;
	if (first === null || types.length === 1) return first;
	if (types.some((type) => type === null || type.kind !== first.kind)) {
		return null;
	}
	const all = /** @type {DeclaredType[]} */ (types);
	if (first.element !== undefined) {
		return {
			kind: first.kind,
			element: () =>
				joined(
					all.map(({ element }) => (element === undefined ? null : element()))
				)
		};
	}
	if (first.kind !== "object") return { kind: first.kind };
	return {
		kind: "object",
		member: (name) =>
			joined(
				all
					.map((type) => memberOf(type, name))
					// A record of a union that lacks a name is not the one it is read of.
					.filter((type) => type !== null)
			)
	};
};

/**
 * @param {DeclaredType} list an array or a typed array
 * @param {string} name a property's name
 * @returns {DeclaredType | null} what it is
 */
const listMember = (list, name) => {
	const element = list.element || (() => null);
	if (name === "length") return NUMBER;
	if (LIST_NUMBERS.has(name)) return giving(NUMBER);
	if (LIST_BOOLEANS.has(name)) return giving(BOOLEAN);
	if (name === "join") return giving(STRING);
	if (LIST_ELEMENTS.has(name)) return { kind: "function", returns: element };
	if (LIST_LISTS.has(name)) return giving(list);
	if (name === "map" && list.kind === "array") {
		return {
			kind: "function",
			returns: ([callback], file) =>
				listOfType(() => {
					const mapped =
						callback === undefined || file === null
							? null
							: file.typeOf(callback);
					return mapped && mapped.returns ? mapped.returns([], null) : null;
				})
		};
	}
	return name === "map" ? giving(list) : null;
};

/**
 * @param {DeclaredType} type a type
 * @param {string} name a property's name
 * @returns {DeclaredType | null} what that property of it is
 */
const memberOf = (type, name) => {
	if (type.member !== undefined) return type.member(name);
	switch (type.kind) {
		case "string":
			return name === "length"
				? NUMBER
				: TEXT_NUMBERS.has(name)
					? giving(NUMBER)
					: TEXT_BOOLEANS.has(name)
						? giving(BOOLEAN)
						: TEXT_TEXTS.has(name)
							? giving(STRING)
							: name === "split" || name === "match"
								? giving(listOfType(() => STRING))
								: null;
		case "number":
			return name === "toString" || name === "toFixed" ? giving(STRING) : null;
		case "RegExp":
			return name === "test"
				? giving(BOOLEAN)
				: name === "exec"
					? giving(listOfType(() => STRING))
					: name === "source"
						? STRING
						: name === "lastIndex"
							? NUMBER
							: null;
		case "Set":
		case "WeakSet":
			return name === "size"
				? NUMBER
				: name === "has" || name === "delete"
					? giving(BOOLEAN)
					: name === "add"
						? giving(type)
						: null;
		case "array":
			return listMember(type, name);
	}
	return TYPED_ARRAYS.has(type.kind) ? listMember(type, name) : null;
};

/**
 * @param {Lazy} key what its keys are
 * @param {Lazy} value what it holds for them
 * @param {string} kind `Map` or `WeakMap`
 * @returns {DeclaredType} a map
 */
const mapOf = (key, value, kind) => {
	/** @type {DeclaredType} */
	const type = {
		kind,
		element: key,
		member: (name) =>
			name === "get"
				? { kind: "function", returns: value }
				: name === "has" || name === "delete"
					? giving(BOOLEAN)
					: name === "set"
						? giving(type)
						: name === "size"
							? NUMBER
							: name === "values"
								? giving({ kind: "iterator", element: value })
								: name === "keys"
									? giving({ kind: "iterator", element: key })
									: null
	};
	return type;
};

/**
 * @param {string} text a source
 * @param {number} from where a bracket opens
 * @returns {number} past where it closes, `-1` when it does not
 */
const skipBrackets = (text, from) => {
	let depth = 0;
	for (let i = from; i < text.length; i++) {
		const unit = text[i];
		if (unit === '"' || unit === "'" || unit === "`") {
			i = text.indexOf(unit, i + 1);
			if (i === -1) return -1;
		} else if ("{([".includes(unit)) {
			depth++;
		} else if ("})]".includes(unit) && --depth === 0) {
			return i + 1;
		}
	}
	return -1;
};

const TOKEN =
	/\s*(?:(=>|\?\.|\.\.\.)|([A-Za-z_$][\w$]*)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`)|(-?\d[\w.]*)|([^\s]))/y;

/**
 * Reads one type as JSDoc writes it.
 */
class TypeReader {
	/**
	 * @param {string} text the type
	 * @param {TypeScope} scope where it is written
	 */
	constructor(text, scope) {
		/** @type {string[]} */
		this.tokens = [];
		/** @type {number} */
		this.at = 0;
		/** @type {TypeScope} */
		this.scope = scope;
		TOKEN.lastIndex = 0;
		for (
			let token = TOKEN.exec(text);
			token !== null;
			token = TOKEN.exec(text)
		) {
			this.tokens.push(token[0].trim());
		}
	}

	/**
	 * @returns {string} the next token, `""` at the end
	 */
	peek() {
		return this.at < this.tokens.length ? this.tokens[this.at] : "";
	}

	/**
	 * @param {string} token a token
	 * @returns {boolean} whether it is the next one, now read
	 */
	take(token) {
		if (this.peek() !== token) return false;
		this.at++;
		return true;
	}

	/**
	 * @returns {string} the next token, now read
	 */
	next() {
		const token = this.peek();
		this.at++;
		return token;
	}

	/**
	 * @returns {DeclaredType | null} a union
	 */
	union() {
		/** @type {(DeclaredType | null)[]} */
		const types = [];
		do {
			if (this.peek() === "|") continue;
			const start = this.at;
			const type = this.intersection();
			if (this.at !== start + 1 || !NOTHING.has(this.tokens[start])) {
				types.push(type);
			}
		} while (this.take("|"));
		// `T extends U ? A : B`
		if (this.take("extends")) {
			this.at = this.tokens.length;
			return null;
		}
		return joined(types);
	}

	/**
	 * @returns {DeclaredType | null} an intersection
	 */
	intersection() {
		const first = this.postfix();
		if (this.peek() !== "&") return first;
		const types = [first];
		while (this.take("&")) types.push(this.postfix());
		/** @type {DeclaredType[]} */
		const known = types.filter((type) => type !== null);
		if (known.length === 0) return null;
		return known.every(({ kind }) => kind === "object")
			? {
					kind: "object",
					member: (name) => {
						for (const type of known) {
							const member = memberOf(type, name);
							if (member !== null) return member;
						}
						return null;
					}
				}
			: known[0];
	}

	/**
	 * @returns {DeclaredType | null} a type and the brackets after it
	 */
	postfix() {
		let type = this.primary();
		while (this.take("[")) {
			if (this.take("]")) {
				const element = type;
				type = listOfType(() => element);
				continue;
			}
			const key = this.next();
			if (!this.take("]")) return this.fail();
			const of = type;
			type =
				of === null
					? null
					: /^["']/.test(key)
						? memberOf(of, key.slice(1, -1))
						: of.element !== undefined
							? of.element()
							: null;
		}
		return type;
	}

	/**
	 * @returns {null} nothing, the rest of the type left out
	 */
	fail() {
		this.at = this.tokens.length;
		return null;
	}

	/**
	 * Goes past what a bracket just read opens.
	 * @returns {void}
	 */
	skip() {
		for (let depth = 1; depth > 0 && this.peek() !== "";) {
			const token = this.next();
			if ("{([<".includes(token)) depth++;
			else if ("})]>".includes(token)) depth--;
		}
	}

	/**
	 * @returns {(DeclaredType | null)[]} what is in `<…>`, if anything is
	 */
	args() {
		/** @type {(DeclaredType | null)[]} */
		const args = [];
		if (!this.take("<")) return args;
		do {
			args.push(this.union());
		} while (this.take(","));
		if (!this.take(">")) this.fail();
		return args;
	}

	/**
	 * @returns {DeclaredType | null} a type without what goes on from it
	 */
	primary() {
		const token = this.next();
		if (/^["'`]/.test(token)) return STRING;
		if (/^-?\d/.test(token)) return NUMBER;
		switch (token) {
			case "(":
				return this.parenthesized();
			case "{":
				return this.record();
			case "[": {
				/** @type {(DeclaredType | null)[]} */
				const items = [];
				while (this.peek() !== "" && !this.take("]")) {
					this.take("...");
					items.push(this.union());
					this.take(",");
				}
				return listOfType(() => joined(items));
			}
			case "asserts":
				return this.fail();
			case "keyof":
				this.postfix();
				return STRING;
			case "new":
				this.fail();
				return null;
			case "readonly":
				return this.postfix();
			case "typeof":
				return this.value();
			case "import":
				return this.imported();
		}
		if (!/^[A-Za-z_$]/.test(token)) return this.fail();
		if (this.take("is")) {
			this.union();
			return BOOLEAN;
		}
		return this.named(token);
	}

	/**
	 * @returns {DeclaredType | null} what `(` starts: a function's type, or one in parentheses
	 */
	parenthesized() {
		const start = this.at;
		this.skip();
		const end = this.at;
		if (!this.take("=>")) {
			this.at = start;
			const type = this.union();
			return this.take(")") ? type : this.fail();
		}
		/** @type {(DeclaredType | null)[]} */
		const parameters = [];
		this.at = start;
		while (this.at < end - 1) {
			this.take("...");
			this.next();
			this.take("?");
			parameters.push(this.take(":") ? this.union() : null);
			if (!this.take(",")) break;
		}
		this.at = end + 1;
		const returns = this.union();
		return {
			kind: "function",
			returns: () => returns,
			parameter: (index) => parameters[index] || null
		};
	}

	/**
	 * @returns {DeclaredType | null} what `{` starts: a record's type
	 */
	record() {
		/** @type {Map<string, DeclaredType | null>} */
		const members = new Map();
		/** @type {DeclaredType | null} */
		let element = null;
		/** @type {Set<string>} */
		const optional = new Set();
		while (this.peek() !== "" && !this.take("}")) {
			if (this.take(",") || this.take(";") || this.take("readonly")) continue;
			if (this.take("[")) {
				// `[name: string]: T` or `[K in keyof T]: U`
				this.skip();
				this.take("?");
				if (!this.take(":")) return this.fail();
				element = this.union();
				continue;
			}
			const name = this.next().replace(/^(["'])(.*)\1$/, "$2");
			if (this.take("?")) optional.add(name);
			if (this.take("(")) {
				this.skip();
				members.set(name, giving(this.take(":") ? this.union() : null));
			} else {
				if (!this.take(":")) return this.fail();
				members.set(name, this.union());
			}
		}
		const others = element;
		return {
			kind: "object",
			optional,
			member: (name) => members.get(name) || others
		};
	}

	/**
	 * @returns {DeclaredType | null} the type of the value `typeof` names
	 */
	value() {
		if (this.take("import")) {
			if (!this.take("(")) return this.fail();
			const file = this.scope.file.requested(this.next().slice(1, -1));
			this.take(")");
			return this.path(file === null ? null : file.exports());
		}
		const { file } = this.scope;
		return this.path(file.valueNamed(this.next()));
	}

	/**
	 * @param {DeclaredType | null} type a value's type
	 * @returns {DeclaredType | null} that of what `.name` after it reads
	 */
	path(type) {
		let found = type;
		while (this.take(".")) {
			const name = this.next();
			found = found === null ? null : memberOf(found, name);
		}
		return found;
	}

	/**
	 * @returns {DeclaredType | null} what `import("file").Name` is
	 */
	imported() {
		if (!this.take("(")) return this.fail();
		const file = this.scope.file.requested(this.next().slice(1, -1));
		if (!this.take(")") || !this.take(".")) return this.fail();
		const name = this.next();
		const args = this.args();
		return file === null ? null : file.typeNamed(name, args);
	}

	/**
	 * @param {string} name a type's name
	 * @returns {DeclaredType | null} the type
	 */
	named(name) {
		const args = this.args();
		if (this.peek() === ".") {
			// A name of a namespace.
			while (this.take(".")) this.next();
			this.args();
			return null;
		}
		const plain = PLAIN.get(name);
		if (plain !== undefined) return plain;
		const given = this.scope.given.get(name);
		if (given !== undefined) return given();
		const [first = null, second = null] = args;
		switch (name) {
			case "Array":
			case "ReadonlyArray":
				return listOfType(() => first);
			case "Set":
			case "ReadonlySet":
				return { kind: "Set", element: () => first };
			case "WeakSet":
				return { kind: name, element: () => first };
			case "Map":
			case "ReadonlyMap":
				return mapOf(
					() => first,
					() => second,
					"Map"
				);
			case "WeakMap":
				return mapOf(
					() => first,
					() => second,
					name
				);
			case "RegExpExecArray":
			case "RegExpMatchArray":
				return {
					...listOfType(() => STRING),
					member: (member) =>
						member === "index"
							? NUMBER
							: member === "input"
								? STRING
								: listMember(
										listOfType(() => STRING),
										member
									)
				};
			case "Record":
				return { kind: "object", member: () => second };
			case "ReturnType":
				return first !== null && first.returns ? first.returns([], null) : null;
			case "InstanceType":
				return first !== null && first.instance ? first.instance() : null;
		}
		const own = this.scope.file.typeNamed(name, args);
		// An ownership wrapper, `Readonly` and their like are what they wrap.
		return own === null && !OPAQUE.test(name) ? first : own;
	}
}

/**
 * @param {string} doc a JSDoc comment
 * @param {string} tag a tag
 * @returns {{ type: string, rest: string }[]} each one there with a type: that, and the text after it
 */
const tagsOf = (doc, tag) => {
	/** @type {{ type: string, rest: string }[]} */
	const found = [];
	const start = new RegExp(`@${tag}\\s*(?=\\{)`, "g");
	for (let at = start.exec(doc); at !== null; at = start.exec(doc)) {
		const from = start.lastIndex;
		const end = skipBrackets(doc, from);
		if (end === -1) break;
		found.push({
			type: doc.slice(from + 1, end - 1).replace(/\n\s*\*/g, "\n"),
			rest: doc.slice(end)
		});
		start.lastIndex = end;
	}
	return found;
};

const COMMENT = /\/\*\*(?:[^*]|\*(?!\/))*\*\//g;
const NAME = /^\s*\[?([A-Za-z_$][\w$]*)/;
const TEMPLATE = /@template\s*(?:\{[^\n]*?\}\s*)?([^\n*]*)/g;
const TEMPLATE_NAME = /^\s*\[?([A-Za-z_$][\w$]*)(?:=([^\]]*))?/;

/**
 * A type of a file with a name.
 * @typedef {object} NamedType
 * @property {string[]} parameters its template parameters
 * @property {string[]} defaults what each is unless it is given, `""` for not known
 * @property {(scope: TypeScope) => DeclaredType | null} make reads it
 */

/**
 * What the names of one file are said to be.
 */
class FileTypes {
	/**
	 * @param {ProgramTypes} program the program
	 * @param {number} place its place there
	 * @param {ParsedUnit} parsed the file
	 */
	constructor(program, place, { unit, site, root, analysis }) {
		/** @type {ProgramTypes} */
		this.program = program;
		/** @type {number} */
		this.place = place;
		/** @type {ParsedUnit["unit"]} */
		this.unit = unit;
		/** @type {SyntaxTree} */
		this.site = site;
		/** @type {number} */
		this.root = root;
		/** @type {ParsedUnit["analysis"]} */
		this.analysis = analysis;
		/** @type {TypeScope} */
		this.scope = { file: this, given: new Map() };
		// The types with parameters that are being read.
		/** @type {Set<string>} */
		this.making = new Set();
		/** @type {Map<string, NamedType>} */
		this.named = new Map();
		// What each variable is declared with.
		/** @type {Map<Variable, Lazy>} */
		this.variables = new Map();
		// The JSDoc of each function, by its node, and what it is given to.
		/** @type {Map<number, string>} */
		this.docs = new Map();
		/** @type {Map<number, Lazy>} */
		this.contexts = new Map();
		// What `this` is in each function that has its own, and in a class's fields.
		/** @type {Map<number, Lazy>} */
		this.receivers = new Map();
		// The function around each `this`.
		/** @type {Map<number, number>} */
		this.owners = new Map();
		// The fields a class's methods give its instances, by the class.
		/** @type {Map<number, Map<string, Lazy>>} */
		this.fields = new Map();
		// What is assigned to `exports`.
		/** @type {number} */
		this.exported = 0;
		/** @type {Map<string, number>} */
		this.exportedNames = new Map();
		// What is known already, `undefined` while it is looked for.
		/** @type {Map<number | Variable | string, DeclaredType | null | undefined>} */
		this.known = new Map();
		this.readComments();
		this.readTree();
	}

	/**
	 * @param {number | Variable | string} key what is asked about
	 * @param {Lazy} find finds its type
	 * @returns {DeclaredType | null} its type, `null` too when it is asked for that itself
	 */
	once(key, find) {
		if (this.known.has(key)) return this.known.get(key) || null;
		this.known.set(key, undefined);
		const type = find();
		this.known.set(key, type);
		return type;
	}

	// Names

	/**
	 * Finds the types the comments of the file declare and import.
	 * @returns {void}
	 */
	readComments() {
		for (const [doc] of this.unit.code.matchAll(COMMENT)) {
			if (doc.includes("@import")) this.readImports(doc);
			if (!doc.includes("@typedef") && !doc.includes("@callback")) continue;
			/** @type {string[]} */
			const parameters = [];
			/** @type {string[]} */
			const defaults = [];
			for (const [, list] of doc.matchAll(TEMPLATE)) {
				for (const item of list.split(",")) {
					const written = TEMPLATE_NAME.exec(item);
					if (written === null) continue;
					parameters.push(written[1]);
					defaults.push(written[2] || "");
				}
			}
			for (const { type, rest } of tagsOf(doc, "typedef")) {
				const name = NAME.exec(rest);
				if (name === null) continue;
				this.named.set(name[1], {
					parameters,
					defaults,
					make: /^\s*(?:object|Object)\s*$/.test(type)
						? (scope) => this.recordOf(doc, scope)
						: (scope) => new TypeReader(type, scope).union()
				});
			}
			const callback = /@callback\s+([A-Za-z_$][\w$]*)/.exec(doc);
			if (callback !== null) {
				this.named.set(callback[1], {
					parameters,
					defaults,
					make: (scope) => this.functionOf(doc, scope)
				});
			}
		}
	}

	/**
	 * @param {string} doc a comment with `@import`
	 * @returns {void}
	 */
	readImports(doc) {
		for (const [, own, list, request] of doc.matchAll(
			/@import\s+(?:([A-Za-z_$][\w$]*)\s*,?\s*)?(?:\{([^}]*)\}\s*)?from\s*["']([^"']+)["']/g
		)) {
			const names = (list || "")
				.split(",")
				.map((item) => /([\w$]+)(?:\s+as\s+([\w$]+))?/.exec(item));
			for (const name of names) {
				if (name === null) continue;
				this.named.set(name[2] || name[1], {
					parameters: [],
					defaults: [],
					make: () => {
						const file = this.requested(request);
						return file === null ? null : file.typeNamed(name[1], []);
					}
				});
			}
			if (own === undefined) continue;
			this.named.set(own, {
				parameters: [],
				defaults: [],
				make: () => {
					const file = this.requested(request);
					const type = file === null ? null : file.exports();
					return type !== null && type.instance ? type.instance() : null;
				}
			});
		}
	}

	/**
	 * @param {string} doc a `@typedef {object}`
	 * @param {TypeScope} scope what its types may name
	 * @returns {DeclaredType} the record its `@property` tags write
	 */
	recordOf(doc, scope) {
		/** @type {Map<string, Lazy>} */
		const members = new Map();
		/** @type {Set<string>} */
		const optional = new Set();
		for (const { type, rest } of tagsOf(doc, "property")) {
			const name = NAME.exec(rest);
			if (name !== null) {
				if (type.endsWith("=") || /^\s*\[/.test(rest)) {
					optional.add(name[1]);
				}
				members.set(name[1], () =>
					new TypeReader(type.replace(/[=]$/, ""), scope).union()
				);
			}
		}
		return {
			kind: "object",
			optional,
			member: (name) => {
				const member = members.get(name);
				return member === undefined ? null : member();
			}
		};
	}

	/**
	 * @param {string} doc a function's JSDoc
	 * @param {TypeScope} scope what its types may name
	 * @returns {DeclaredType} the function it describes
	 */
	functionOf(doc, scope) {
		return {
			kind: "function",
			returns: () => {
				const [tag] = tagsOf(doc, "returns?");
				return tag === undefined
					? null
					: new TypeReader(tag.type, scope).union();
			},
			parameter: (index) => {
				const tag = tagsOf(doc, "param")[index];
				return tag === undefined
					? null
					: new TypeReader(tag.type.replace(/[=]$/, ""), scope).union();
			}
		};
	}

	/**
	 * @param {string} name a type's name
	 * @param {(DeclaredType | null)[]} args what its template parameters are
	 * @returns {DeclaredType | null} the type
	 */
	typeNamed(name, args) {
		const named = this.named.get(name);
		if (named === undefined) {
			const type = this.valueNamed(name);
			return type !== null && type.instance ? type.instance() : null;
		}
		const { parameters, defaults, make } = named;
		if (parameters.length === 0) {
			return this.once(`type ${name}`, () => make(this.scope));
		}
		/** @type {TypeScope["given"]} */
		const given = new Map();
		for (const [i, parameter] of parameters.entries()) {
			given.set(parameter, () =>
				i < args.length
					? args[i]
					: defaults[i] === ""
						? null
						: new TypeReader(defaults[i], this.scope).union()
			);
		}
		// One that is part of itself would never end; others are kept by `once`.
		if (this.making.has(name)) return null;
		this.making.add(name);
		try {
			return make({ file: this, given });
		} finally {
			this.making.delete(name);
		}
	}

	/**
	 * @param {string} name a name of the file's top level
	 * @returns {DeclaredType | null} what its value is
	 */
	valueNamed(name) {
		const variable = this.analysis.program.scope.variables.get(name);
		return variable === undefined ? null : this.typeOfVariable(variable);
	}

	/**
	 * @param {string} request what a comment or a `require` asks for
	 * @returns {FileTypes | null} that file, `null` for one that has no types here
	 */
	requested(request) {
		const { requires } = this.unit;
		const place = requires === undefined ? undefined : requires.get(request);
		if (place !== undefined) {
			return this.program.fileAt(place - this.program.first);
		}
		return request.startsWith(".")
			? this.program.fileNamed(
					path.resolve(path.dirname(this.unit.file), request)
				)
			: null;
	}

	/**
	 * @returns {DeclaredType | null} what `require` of the file gives
	 */
	exports() {
		if (this.exported !== 0) {
			const whole = this.typeOf(this.exported);
			if (whole === null || this.exportedNames.size === 0) return whole;
			return {
				...whole,
				member: (name) => {
					const own = this.exportedNames.get(name);
					return own === undefined ? memberOf(whole, name) : this.typeOf(own);
				}
			};
		}
		return {
			kind: "object",
			member: (name) => {
				const own = this.exportedNames.get(name);
				return own === undefined ? null : this.typeOf(own);
			}
		};
	}

	// Declarations

	/**
	 * @param {number} position where something starts
	 * @returns {string} the JSDoc right before it, `""` for none
	 */
	docBefore(position) {
		const { code } = this.unit;
		let end = position;
		for (;;) {
			while (end > 0 && /\s/.test(code[end - 1])) end--;
			if (code[end - 1] === "/" && code[end - 2] === "*") {
				const start = code.lastIndexOf("/*", end - 3);
				return start !== -1 && code[start + 2] === "*"
					? code.slice(start, end)
					: "";
			}
			// Past a comment of one line.
			const line = code.lastIndexOf("\n", end - 1) + 1;
			if (!/^\s*\/\//.test(code.slice(line, end))) return "";
			end = line;
		}
	}

	/**
	 * @param {string} doc a JSDoc comment
	 * @returns {DeclaredType | null | undefined} what its `@type` is, `undefined` without any
	 */
	typeIn(doc) {
		if (!doc.includes("@type")) return undefined;
		const [tag] = tagsOf(doc, "type");
		return tag === undefined
			? undefined
			: new TypeReader(tag.type, this.scope).union();
	}

	/**
	 * @param {number} node a function
	 * @param {string} doc the JSDoc of what it is given to
	 * @param {Lazy=} receiver what `this` is in it
	 * @returns {void}
	 */
	noteFunction(node, doc, receiver) {
		if (!this.isFunction(node)) return;
		if (doc !== "") {
			if (/@type\b/.test(doc)) {
				this.contexts.set(node, () => this.typeIn(doc) || null);
			} else {
				this.docs.set(node, doc);
			}
		}
		if (receiver !== undefined) this.receivers.set(node, receiver);
	}

	/**
	 * @param {number} node an expression, `0` for none
	 * @returns {boolean} whether it is a function
	 */
	isFunction(node) {
		if (node === 0) return false;
		const type = this.site.type(node);
		return (
			type === NodeType.FunctionDeclaration ||
			type === NodeType.FunctionExpression ||
			type === NodeType.ArrowFunctionExpression
		);
	}

	/**
	 * Notes what each name a pattern binds is.
	 * @param {number} pattern the pattern, `0` for a hole
	 * @param {Lazy} type what it takes apart
	 * @returns {void}
	 */
	bind(pattern, type) {
		const { site } = this;
		if (pattern === 0) return;
		switch (site.type(pattern)) {
			case NodeType.Identifier: {
				const reference = this.analysis.references.get(pattern);
				if (reference === undefined || reference.variable === null) return;
				if (!this.variables.has(reference.variable)) {
					this.variables.set(reference.variable, type);
				}
				return;
			}
			case NodeType.AssignmentPattern: {
				const otherwise = fieldOf(site, Field.right, pattern);
				this.bind(fieldOf(site, Field.left, pattern), () => {
					const own = type();
					return own === null ? this.typeOf(otherwise) : own;
				});
				return;
			}
			case NodeType.RestElement:
				this.bind(fieldOf(site, Field.argument, pattern), type);
				return;
			case NodeType.ArrayPattern:
				for (const item of listOf(site, Field.elements, pattern)) {
					this.bind(item, () => {
						const of = type();
						return of !== null && of.element ? of.element() : null;
					});
				}
				return;
			case NodeType.ObjectPattern:
				for (const property of listOf(site, Field.properties, pattern)) {
					if (
						site.type(property) !== NodeType.Property ||
						site.flag(Flag.computed, property)
					) {
						continue;
					}
					const name = this.nameOf(fieldOf(site, Field.key, property));
					this.bind(fieldOf(site, Field.value, property), () => {
						const of = type();
						return of === null ? null : memberOf(of, name);
					});
				}
		}
	}

	/**
	 * @param {number} key a property's key that is not computed
	 * @returns {string} its name
	 */
	nameOf(key) {
		const { site } = this;
		return site.type(key) === NodeType.Literal
			? String(site.value(key))
			: site.name(key);
	}

	/**
	 * Notes where each thing a type may be asked of is declared.
	 * @returns {void}
	 */
	readTree() {
		const { site } = this;
		// The functions and classes around, each with where it ends.
		/** @type {{ node: number, end: number }[]} */
		const around = [{ node: 0, end: Infinity }];
		site.findNode(this.root, (node) => {
			const start = site.start(node);
			while (start >= around[around.length - 1].end) around.pop();
			const owner = around[around.length - 1].node;
			switch (site.type(node)) {
				case NodeType.ThisExpression:
					this.owners.set(node, owner);
					break;
				case NodeType.FunctionDeclaration:
				case NodeType.FunctionExpression:
				case NodeType.ArrowFunctionExpression:
					this.readFunction(node);
					if (site.type(node) !== NodeType.ArrowFunctionExpression) {
						around.push({ node, end: site.end(node) });
					}
					break;
				case NodeType.ClassDeclaration:
				case NodeType.ClassExpression:
					this.readClass(node);
					break;
				case NodeType.VariableDeclaration:
					this.readVariables(node);
					break;
				case NodeType.ForOfStatement: {
					const left = fieldOf(site, Field.left, node);
					if (site.type(left) !== NodeType.VariableDeclaration) break;
					const right = fieldOf(site, Field.right, node);
					const [declarator] = listOf(site, Field.declarations, left);
					this.bind(fieldOf(site, Field.id, declarator), () => {
						const type = this.typeOf(right);
						if (type === null) return null;
						if (type.kind === "string") return STRING;
						if (type.kind !== "Map") {
							return type.element ? type.element() : null;
						}
						return null;
					});
					break;
				}
				case NodeType.ObjectExpression:
					for (const property of listOf(site, Field.properties, node)) {
						if (site.type(property) !== NodeType.Property) continue;
						this.noteFunction(
							fieldOf(site, Field.value, property),
							this.docBefore(site.start(property)),
							() => this.typeOf(node)
						);
					}
					break;
				case NodeType.AssignmentExpression:
					this.readAssignment(node, start, owner);
					break;
				case NodeType.CallExpression:
					this.readCallbacks(node);
			}
			return undefined;
		});
	}

	/**
	 * @param {number} node a function
	 * @returns {void}
	 */
	readFunction(node) {
		const { site } = this;
		if (!this.docs.has(node) && !this.contexts.has(node)) {
			this.noteFunction(node, this.docBefore(site.start(node)));
		}
		for (const [index, param] of listOf(site, Field.params, node).entries()) {
			this.bind(param, () => {
				const own = this.typeIn(this.docBefore(site.start(param)));
				if (own !== undefined) return own;
				const type = this.typeOf(node);
				if (type === null || type.parameter === undefined) return null;
				if (
					this.docs.has(node) &&
					site.type(param) !== NodeType.ObjectPattern
				) {
					const name =
						site.type(param) === NodeType.AssignmentPattern
							? fieldOf(site, Field.left, param)
							: param;
					if (site.type(name) !== NodeType.Identifier) return null;
					// By its name, as the tags may leave one out.
					return this.parameterNamed(node, site.name(name));
				}
				return type.parameter(index);
			});
		}
	}

	/**
	 * @param {number} node a function with a JSDoc
	 * @param {string} name a parameter's name
	 * @returns {DeclaredType | null} what its tag says it is
	 */
	parameterNamed(node, name) {
		const doc = /** @type {string} */ (this.docs.get(node));
		for (const { type, rest } of tagsOf(doc, "param")) {
			const written = NAME.exec(rest);
			if (written !== null && written[1] === name) {
				return new TypeReader(type.replace(/[=]$/, ""), this.scope).union();
			}
		}
		return null;
	}

	/**
	 * @param {number} node a function
	 * @returns {(GivenKind | undefined)[]} what each parameter is said to be, with nothing else beside
	 */
	givenTo(node) {
		const { site } = this;
		const doc = this.docs.get(node);
		if (doc === undefined) return [];
		/** @type {Map<string, GivenKind | undefined>} */
		const said = new Map();
		for (const { type, rest } of tagsOf(doc, "param")) {
			const written = NAME.exec(rest);
			// One in brackets may be left out.
			if (written !== null && !written[0].includes("[")) {
				said.set(written[1], GIVEN_KINDS.get(type.trim()));
			}
		}
		return listOf(site, Field.params, node).map((param) =>
			site.type(param) === NodeType.Identifier
				? said.get(site.name(param))
				: undefined
		);
	}

	/**
	 * @param {number} node a class
	 * @returns {void}
	 */
	readClass(node) {
		const { site } = this;
		/** @type {Map<string, Lazy>} */
		const fields = new Map();
		this.fields.set(node, fields);
		for (const element of listOf(
			site,
			Field.body,
			fieldOf(site, Field.body, node)
		)) {
			const type = site.type(element);
			if (
				(type !== NodeType.MethodDefinition &&
					type !== NodeType.PropertyDefinition) ||
				site.flag(Flag.computed, element)
			) {
				continue;
			}
			const doc = this.docBefore(site.start(element));
			const value = fieldOf(site, Field.value, element);
			const isStatic = site.flag(Flag.static, element);
			this.noteFunction(value, doc, () => {
				const own = this.typeOf(node);
				return own === null || isStatic
					? own
					: /** @type {Lazy} */ (own.instance)();
			});
			if (isStatic || type === NodeType.MethodDefinition) continue;
			const key = fieldOf(site, Field.key, element);
			if (site.type(key) === NodeType.PrivateIdentifier) continue;
			fields.set(this.nameOf(key), () => {
				const own = this.typeIn(doc);
				return own !== undefined
					? own
					: value === 0
						? null
						: this.typeOf(value);
			});
		}
	}

	/**
	 * @param {number} node a declaration of variables
	 * @returns {void}
	 */
	readVariables(node) {
		const { site } = this;
		const start = site.start(node);
		for (const declarator of listOf(site, Field.declarations, node)) {
			const init = fieldOf(site, Field.init, declarator);
			const isFirst = site.start(declarator) - start < 7;
			const doc = this.docBefore(isFirst ? start : site.start(declarator));
			this.noteFunction(init, doc);
			const id = fieldOf(site, Field.id, declarator);
			if (init === 0 && !doc.includes("@type")) continue;
			this.bind(id, () => {
				const own = this.typeIn(doc);
				return own !== undefined ? own : this.typeOf(init);
			});
		}
	}

	/**
	 * @param {number} node an assignment
	 * @param {number} start where it starts
	 * @param {number} owner the function around it that has its own `this`
	 * @returns {void}
	 */
	readAssignment(node, start, owner) {
		const { site } = this;
		const left = fieldOf(site, Field.left, node);
		const right = fieldOf(site, Field.right, node);
		if (
			site.type(left) !== NodeType.MemberExpression ||
			site.flag(Flag.computed, left) ||
			site.textOf(Part.operator, node) !== "="
		) {
			return;
		}
		const object = fieldOf(site, Field.object, left);
		const property = fieldOf(site, Field.property, left);
		if (site.type(property) !== NodeType.Identifier) return;
		const name = site.name(property);
		if (site.type(object) === NodeType.ThisExpression) {
			if (!this.receivers.has(owner)) return;
			// The innermost class around, as each is noted before those in it.
			/** @type {Map<string, Lazy> | undefined} */
			let fields;
			for (const [owned, own] of this.fields) {
				if (site.start(owned) <= start && start < site.end(owned)) fields = own;
			}
			if (fields === undefined) return;
			const doc = this.docBefore(start);
			if (fields.has(name) && !doc.includes("@type")) return;
			fields.set(name, () => {
				const own = this.typeIn(doc);
				return own !== undefined ? own : this.typeOf(right);
			});
			return;
		}
		this.noteFunction(right, this.docBefore(start));
		if (site.type(object) !== NodeType.Identifier) {
			// `module.exports.name = …`
			if (
				site.type(object) === NodeType.MemberExpression &&
				this.unit.code
					.slice(site.start(object), site.end(object))
					.replace(/\s/g, "") === "module.exports"
			) {
				this.exportedNames.set(name, right);
			}
			return;
		}
		const of = site.name(object);
		if (of === "module" && name === "exports") this.exported = right;
		else if (of === "exports") this.exportedNames.set(name, right);
	}

	/**
	 * Notes what the callbacks among a call's arguments are given.
	 * @param {number} node a call
	 * @returns {void}
	 */
	readCallbacks(node) {
		const { site } = this;
		const callee = fieldOf(site, Field.callee, node);
		for (const [index, item] of listOf(site, Field.arguments, node).entries()) {
			if (!this.isFunction(item)) continue;
			this.contexts.set(item, () => {
				if (
					site.type(callee) === NodeType.MemberExpression &&
					!site.flag(Flag.computed, callee) &&
					index === 0
				) {
					const list = this.typeOf(fieldOf(site, Field.object, callee));
					const name = site.name(fieldOf(site, Field.property, callee));
					if (
						list !== null &&
						list.element !== undefined &&
						LIST_CALLBACKS.has(name)
					) {
						const { element } = list;
						return {
							kind: "function",
							parameter: (at) =>
								at === 0 || name === "sort"
									? element()
									: at === 1
										? NUMBER
										: null
						};
					}
				}
				const type = this.typeOf(callee);
				return type !== null && type.parameter ? type.parameter(index) : null;
			});
		}
	}

	// Expressions

	/**
	 * @param {Variable} variable a variable
	 * @returns {DeclaredType | null} what it is declared as
	 */
	typeOfVariable(variable) {
		const find = this.variables.get(variable);
		return find !== undefined
			? this.once(variable, find)
			: variable.init !== 0 &&
				  (variable.kind === "function" ||
						variable.kind === "class" ||
						variable.kind === "self")
				? this.typeOf(variable.init)
				: null;
	}

	/**
	 * @param {number} node an expression
	 * @returns {DeclaredType | null} what it gives
	 */
	typeOf(node) {
		if (node === 0) return null;
		return this.once(node, () => {
			const cast = this.castOf(node);
			return cast === undefined ? this.find(node) : cast;
		});
	}

	/**
	 * @param {number} node an expression
	 * @returns {DeclaredType | null | undefined} what a `@type` before the parentheses around it says, `undefined` without any
	 */
	castOf(node) {
		const { site } = this;
		const { code } = this.unit;
		let start = site.start(node);
		let end = site.end(node);
		for (;;) {
			while (/\s/.test(code[start - 1])) start--;
			while (/\s/.test(code[end])) end++;
			if (code[start - 1] !== "(" || code[end] !== ")") return undefined;
			start--;
			end++;
			const cast = this.typeIn(this.docBefore(start));
			if (cast !== undefined) return cast;
		}
	}

	/**
	 * @param {number} node an expression
	 * @returns {DeclaredType | null} what it gives, looked for
	 */
	find(node) {
		const { site } = this;
		const type = site.type(node);
		const at = (/** @type {number} */ field) =>
			this.typeOf(fieldOf(site, field, node));
		switch (type) {
			case NodeType.Identifier: {
				const reference = this.analysis.references.get(node);
				if (reference === undefined) return null;
				const { variable, name } = reference;
				return variable === null
					? this.global(name)
					: this.typeOfVariable(variable);
			}
			case NodeType.Literal: {
				const value = site.value(node);
				if (typeof value === "string") return STRING;
				if (typeof value === "number") return NUMBER;
				if (typeof value === "boolean") return BOOLEAN;
				return site.textOf(Part.raw, node) === "null" ||
					typeof value === "bigint"
					? null
					: REGEXP;
			}
			case NodeType.TemplateLiteral:
				return STRING;
			case NodeType.ThisExpression: {
				const receiver = this.receivers.get(
					/** @type {number} */ (this.owners.get(node))
				);
				return receiver === undefined ? null : receiver();
			}
			case NodeType.ParenthesizedExpression:
				return at(Field.expression);
			case NodeType.ChainExpression:
				return at(Field.expression);
			case NodeType.AssignmentExpression:
				return at(Field.right);
			case NodeType.SequenceExpression: {
				const items = listOf(site, Field.expressions, node);
				return this.typeOf(items[items.length - 1]);
			}
			case NodeType.ConditionalExpression:
				return this.either(node, Field.consequent, Field.alternate);
			case NodeType.LogicalExpression:
				return this.either(node, Field.left, Field.right);
			case NodeType.UnaryExpression: {
				const operator = site.textOf(Part.operator, node);
				return operator === "!" || operator === "delete"
					? BOOLEAN
					: operator === "typeof"
						? STRING
						: operator === "void"
							? null
							: NUMBER;
			}
			case NodeType.UpdateExpression:
				return NUMBER;
			case NodeType.BinaryExpression: {
				const operator = /** @type {string} */ (
					site.textOf(Part.operator, node)
				);
				if (/^(?:[!=]==?|[<>]=?|in|instanceof)$/.test(operator)) {
					return BOOLEAN;
				}
				if (operator !== "+") return NUMBER;
				const left = at(Field.left);
				const right = at(Field.right);
				return (left !== null && left.kind === "string") ||
					(right !== null && right.kind === "string")
					? STRING
					: left === NUMBER && right === NUMBER
						? NUMBER
						: null;
			}
			case NodeType.ArrayExpression: {
				const items = listOf(site, Field.elements, node);
				return listOfType(() => joined(items.map((item) => this.typeOf(item))));
			}
			case NodeType.ObjectExpression:
				return this.recordAt(node);
			case NodeType.FunctionDeclaration:
			case NodeType.FunctionExpression:
			case NodeType.ArrowFunctionExpression:
				return this.functionAt(node);
			case NodeType.ClassDeclaration:
			case NodeType.ClassExpression:
				return this.classAt(node);
			case NodeType.MemberExpression: {
				const object = at(Field.object);
				if (object === null) return null;
				const property = fieldOf(site, Field.property, node);
				if (!site.flag(Flag.computed, node)) {
					return site.type(property) === NodeType.Identifier
						? memberOf(object, site.name(property))
						: null;
				}
				if (object.kind === "string") return STRING;
				if (object.element !== undefined) return object.element();
				return site.type(property) === NodeType.Literal
					? memberOf(object, String(site.value(property)))
					: null;
			}
			case NodeType.CallExpression:
				return this.call(node);
			case NodeType.NewExpression: {
				const made = at(Field.callee);
				return made !== null && made.instance ? made.instance() : null;
			}
		}
		return null;
	}

	/**
	 * @param {number} node an expression that gives one of two
	 * @param {number} first the field of one
	 * @param {number} second that of the other
	 * @returns {DeclaredType | null} what both are, or the one that is known
	 */
	either(node, first, second) {
		const types = [first, second]
			.map((field) => this.typeOf(fieldOf(this.site, field, node)))
			.filter((type) => type !== null);
		return joined(types);
	}

	/**
	 * @param {number} node an object literal
	 * @returns {DeclaredType} what it makes
	 */
	recordAt(node) {
		const { site } = this;
		/** @type {Map<string, Lazy>} */
		const members = new Map();
		for (const property of listOf(site, Field.properties, node)) {
			if (
				site.type(property) !== NodeType.Property ||
				site.flag(Flag.computed, property)
			) {
				continue;
			}
			const value = fieldOf(site, Field.value, property);
			const kind = site.textOf(Part.kind, property);
			if (kind === "set") continue;
			members.set(this.nameOf(fieldOf(site, Field.key, property)), () => {
				const type = this.typeOf(value);
				if (kind !== "get") return type;
				return type !== null && type.returns ? type.returns([], null) : null;
			});
		}
		return {
			kind: "object",
			member: (name) => {
				const member = members.get(name);
				return member === undefined ? null : member();
			}
		};
	}

	/**
	 * @param {number} node a function
	 * @returns {DeclaredType} it
	 */
	functionAt(node) {
		const { site } = this;
		const doc = this.docs.get(node) || "";
		const target = { place: this.place, node };
		const context =
			doc === "" ? /** @type {Lazy} */ (this.contexts.get(node)) : undefined;
		const declared = context === undefined ? null : context();
		if (declared !== null && declared.kind === "function") {
			return {
				...declared,
				returns: declared.returns || this.returnOf(node),
				target
			};
		}
		if (!/@(?:returns?|param)\b/.test(doc)) {
			return { kind: "function", returns: this.returnOf(node), target };
		}
		const type = this.functionOf(doc, this.scope);
		return {
			...type,
			...(!/@returns?\b/.test(doc) && { returns: this.returnOf(node) }),
			...(site.flag(Flag.async, node) && { returns: () => null }),
			...(site.flag(Flag.generator, node) && { returns: () => null }),
			target
		};
	}

	/**
	 * @param {number} node a function
	 * @returns {Lazy} what the expression that is its body gives
	 */
	returnOf(node) {
		const body = fieldOf(this.site, Field.body, node);
		return this.site.type(body) === NodeType.BlockStatement
			? () => null
			: () => this.typeOf(body);
	}

	/**
	 * @param {number} node a class
	 * @returns {DeclaredType} it
	 */
	classAt(node) {
		const { site } = this;
		/** @type {Map<string, Lazy>} */
		const methods = new Map();
		/** @type {Map<string, Lazy>} */
		const statics = new Map();
		/** @type {Map<string, number>} */
		const getters = new Map();
		let constructor = 0;
		for (const element of listOf(
			site,
			Field.body,
			fieldOf(site, Field.body, node)
		)) {
			if (
				site.type(element) !== NodeType.MethodDefinition ||
				site.flag(Flag.computed, element)
			) {
				continue;
			}
			const key = fieldOf(site, Field.key, element);
			if (site.type(key) === NodeType.PrivateIdentifier) continue;
			const value = fieldOf(site, Field.value, element);
			const kind = site.textOf(Part.kind, element);
			if (kind === "constructor") constructor = value;
			if (kind === "set" || kind === "constructor") continue;
			if (kind === "get" && !site.flag(Flag.static, element)) {
				getters.set(this.nameOf(key), value);
			}
			(site.flag(Flag.static, element) ? statics : methods).set(
				this.nameOf(key),
				() => {
					const type = this.typeOf(value);
					if (kind !== "get") return type;
					return type !== null && type.returns ? type.returns([], null) : null;
				}
			);
		}
		const superClass = fieldOf(site, Field.superClass, node);
		const parent = () => (superClass === 0 ? null : this.typeOf(superClass));
		const fields = /** @type {Map<string, Lazy>} */ (this.fields.get(node));
		/** @type {DeclaredType} */
		const instance = {
			kind: "object",
			getter: (name) => {
				const own = getters.get(name);
				if (own !== undefined) return { place: this.place, node: own };
				if (methods.has(name) || fields.has(name)) return null;
				const above = parent();
				const base =
					above === null || !above.instance ? null : above.instance();
				return base === null || !base.getter ? null : base.getter(name);
			},
			member: (name) =>
				this.once(`${node} ${name}`, () => {
					const own = methods.get(name) || fields.get(name);
					if (own !== undefined) return own();
					const above = parent();
					const base =
						above === null || !above.instance ? null : above.instance();
					return base === null ? null : memberOf(base, name);
				})
		};
		return {
			kind: "function",
			instance: () => instance,
			member: (name) => {
				const own = statics.get(name);
				return own === undefined ? null : own();
			},
			parameter: (index) => {
				if (constructor === 0) return null;
				const type = this.typeOf(constructor);
				return type !== null && type.parameter ? type.parameter(index) : null;
			}
		};
	}

	/**
	 * @param {number} node a call
	 * @returns {DeclaredType | null} what it gives
	 */
	call(node) {
		const { site } = this;
		const callee = fieldOf(site, Field.callee, node);
		const args = listOf(site, Field.arguments, node);
		if (
			args.length === 1 &&
			site.type(callee) === NodeType.Identifier &&
			site.name(callee) === "require" &&
			site.type(args[0]) === NodeType.Literal
		) {
			const file = this.requested(String(site.value(args[0])));
			return file === null ? null : file.exports();
		}
		const type = this.typeOf(callee);
		return type !== null && type.returns ? type.returns(args, this) : null;
	}

	/**
	 * @param {string} name a global's name
	 * @returns {DeclaredType | null} what it is
	 */
	global(name) {
		switch (name) {
			case "Math":
				return {
					kind: "object",
					member: (member) => (/^[A-Z]/.test(member) ? NUMBER : giving(NUMBER))
				};
			case "Number":
			case "parseFloat":
			case "parseInt":
				return giving(NUMBER);
			case "Boolean":
				return giving(BOOLEAN);
			case "String":
				return {
					kind: "function",
					returns: () => STRING,
					member: (member) =>
						member.startsWith("from") || member === "raw"
							? giving(STRING)
							: null
				};
			case "Object":
				return {
					kind: "function",
					member: (member) =>
						member === "keys" || member === "getOwnPropertyNames"
							? giving(listOfType(() => STRING))
							: null
				};
			case "JSON":
				return {
					kind: "object",
					member: (member) => (member === "stringify" ? giving(STRING) : null)
				};
			case "Array":
				return {
					kind: "function",
					instance: () => listOfType(() => null),
					member: () => null
				};
			case "Map":
			case "WeakMap":
				return {
					kind: "function",
					instance: () =>
						mapOf(
							() => null,
							() => null,
							name
						)
				};
			case "Set":
			case "WeakSet":
				return { kind: "function", instance: () => ({ kind: name }) };
			case "RegExp":
				return {
					kind: "function",
					instance: () => REGEXP,
					returns: () => REGEXP
				};
		}
		const view = TYPED_ARRAYS.has(name) ? PLAIN.get(name) : undefined;
		return view === undefined
			? null
			: { kind: "function", instance: () => view };
	}
}

/**
 * What a program's JSDoc says.
 */
class ProgramTypes {
	/**
	 * @param {(ParsedUnit | null)[]} parsed its files
	 * @param {number=} first what a file's `requires` calls the first one
	 */
	constructor(parsed, first = 0) {
		/** @type {number} */
		this.first = first;
		/** @type {(ParsedUnit | null)[]} */
		this.parsed = parsed;
		/** @type {(FileTypes | null | undefined)[]} */
		this.files = parsed.map(() => undefined);
		/** @type {Map<string, number>} */
		this.places = new Map();
		for (const [place, file] of parsed.entries()) {
			if (file !== null) this.places.set(file.unit.file, place);
		}
	}

	/**
	 * @param {number} place a file's place
	 * @returns {FileTypes | null} its types, `null` for a file that has none or asks for a mode
	 */
	fileAt(place) {
		const known = this.files[place];
		if (known !== undefined) return known;
		const parsed = this.parsed[place];
		const file =
			parsed !== undefined &&
			parsed !== null &&
			parsed.unit.isAutomatic === true &&
			WRITES_TYPES.test(parsed.unit.code)
				? new FileTypes(this, place, parsed)
				: null;
		this.files[place] = file;
		return file;
	}

	/**
	 * @param {string} name a file's path, its extension left out or not
	 * @returns {FileTypes | null} its types
	 */
	fileNamed(name) {
		for (const end of ["", ".js"]) {
			const place = this.places.get(name + end);
			if (place !== undefined) return this.fileAt(place);
		}
		return null;
	}
}

const WRITES_TYPES = /\/\*\*[^]*?@(?:param|returns?|type|property)\s*\{/;

module.exports.FileTypes = FileTypes;
module.exports.ProgramTypes = ProgramTypes;
module.exports.TYPED_ARRAYS = TYPED_ARRAYS;
module.exports.TYPED_METHODS = TYPED_METHODS;
module.exports.typedMethod = typedMethod;
