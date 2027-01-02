/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The start of ironclad's own type checker: reads the type each declaration is
 * written with in JSDoc and the compiler's number type it stands for, across
 * `@typedef` and `@import`. Checking what the types allow comes next.
 */

const path = require("path");
const syntax = require("../../lib/javascript/syntax");
const LocConverter = require("../../lib/util/LocConverter");
const {
	isTypeScript,
	readImportedTypes,
	readSource,
	readWantedTypes,
	redirectOf,
	resolveSource,
	wantedSoFar
} = require("./externals");
const {
	GIVEN_MARK,
	isOpenBound,
	namesRegExp,
	programGenerics,
	readTemplates,
	withCopies
} = require("./generics");
const {
	DROP_METHOD,
	implementedClass,
	withDropMethods,
	withImplBlocks,
	withoutNodeOnlyDocs
} = require("./impls");
const {
	CELL_FIELD_REGEXP,
	DROP_TAG_REGEXP,
	RAW_FIELD_REGEXP,
	STATIC_LIFETIME,
	WEAK_FIELD_REGEXP,
	compiledAsOf,
	compiledValues,
	countedClasses,
	fieldMarker,
	lifetimeOf,
	namedMarkers,
	removedMarkers,
	typeLifetime,
	typeMarker,
	typeMarkers,
	withoutOwnership
} = require("./markers");
const { mutatingMethodsOf } = require("./mutability");
const { checkSizes } = require("./sizes");
const {
	explainStatics,
	lowerStatics,
	staticMethodNamed
} = require("./static-methods");
const { withLinkedSteps } = require("./steps");
const { asStrict, placesOf, tagProblems, taggedFile } = require("./tags");
const {
	arrayOrFunctionOf,
	boolClassOf,
	boxedOf,
	entryOf,
	floatLiteralOf,
	isLentItem,
	listElement,
	optionalBase,
	optionalOf,
	unionLiteralOf,
	unwrapped,
	wrapped
} = require("./type-text");
const types = require("./types");

const { Field, Flag, NodeType, Part, parseProgram } = syntax.parser;
const JavascriptSourceProcessor = syntax.SourceProcessor;

/** @import { CollectedComment as Comment, JavascriptPath } from "../../lib/javascript/syntax-parser.js" */
/** @import { CountedClass } from "./markers.js" */
/** @import { Copy, Generic, Given, Template } from "./generics.js" */

/**
 * @typedef {object} Declaration
 * @property {"variable" | "parameter" | "return"} kind what is declared
 * @property {string} name the variable's or parameter's name, the function's for a return
 * @property {number} line where its name is, 1-based
 * @property {number} column where its name is, 1-based
 * @property {string | null} written the JSDoc type it is written with, `null` for none
 * @property {string | null} type the number type that stands for, `null` for none
 */

/**
 * @param {{ end: number }[]} comments comments, in source order
 * @param {number} position a place in the source
 * @returns {number} the last one ending there or before, `-1` for none
 */
const lastBefore = (comments, position) => {
	let from = 0;
	let to = comments.length;
	while (from < to) {
		const middle = (from + to) >> 1;
		if (comments[middle].end > position) to = middle;
		else from = middle + 1;
	}
	return from - 1;
};

/**
 * @param {string} code source
 * @param {Comment[]} comments its comments, in source order
 * @param {number} position where an expression starts
 * @returns {string | null} the type the cast right before its parentheses writes, `/** @type {T} *\/ (x)`: of `(/** @type {unknown} *\/ (x))`, the cast around that one
 */
const castBefore = (code, comments, position) => {
	for (let at = position; ;) {
		while (at > 0 && /\s/.test(code[at - 1])) at--;
		if (code[at - 1] !== "(") return null;
		const doc = docBefore(code, comments, at - 1);
		const type = doc === "" ? null : types.tagType(doc, "type");
		if (
			type === null ||
			!/^(?:unknown|any|EXPECTED_ANY)$|\bReadonlyArray<never>/.test(type)
		) {
			return type;
		}
		at = comments[lastBefore(comments, at - 1)].start;
	}
};

/**
 * @param {string} code source
 * @param {Comment[]} comments its comments, in source order
 * @param {number} position where a declaration starts
 * @returns {string} the text of the block comment right before it, past line comments, or `""`
 */
const docBefore = (code, comments, position) => {
	for (let index = lastBefore(comments, position); index >= 0; index--) {
		const comment = comments[index];
		if (!/^\s*$/.test(code.slice(comment.end, position))) return "";
		if (comment.type === "Block") return code.slice(comment.start, comment.end);
		position = comment.start;
	}
	return "";
};

/**
 * @param {string} code the source
 * @param {{ type: string, start: number, end: number }[]} comments its comments, in order
 * @param {number} position where a function's declaration starts
 * @returns {string[]} each `@overload` block run up against it, in order
 */
const overloadsBefore = (code, comments, position) => {
	/** @type {string[]} */
	const found = [];
	for (let index = comments.length - 1; index >= 0; index--) {
		const comment = comments[index];
		if (comment.end > position) continue;
		if (!/^\s*$/.test(code.slice(comment.end, position))) break;
		const text = code.slice(comment.start, comment.end);
		if (comment.type === "Block" && /(?:^|[\s*])@overload\b/.test(text)) {
			found.unshift(text);
		}
		position = comment.start;
	}
	return found;
};

/**
 * Every comment run up against a declaration counts, a type's own beside
 * its JSDoc's, as `instrument.js` reads them.
 * @param {string} code the source
 * @param {{ type: string, start: number, end: number }[]} comments its comments, in order
 * @param {number} position where the declaration starts
 * @param {string} wanted the marker, `mut` (Rust's `mut`) or `borrowMut` (`&mut`)
 * @param {number=} init where its value starts: the wrapper of a cast there marks it too
 * @returns {boolean} whether one of them marks it so
 */
const markedMut = (code, comments, position, wanted, init) => {
	// `const err = /** @type {Mutable<T>} *\/ (new SyntaxError(text))`.
	if (init !== undefined) {
		for (let index = comments.length - 1; index >= 0; index--) {
			const comment = comments[index];
			if (comment.end > init) continue;
			if (
				/^[\s(]*$/.test(code.slice(comment.end, init)) &&
				typeMarkers(code.slice(comment.start, comment.end)).includes(wanted)
			) {
				return true;
			}
			break;
		}
	}
	for (let index = comments.length - 1; index >= 0; index--) {
		const comment = comments[index];
		if (comment.end > position) continue;
		if (!/^\s*$/.test(code.slice(comment.end, position))) return false;
		const text = code.slice(comment.start, comment.end);
		if (typeMarkers(text).includes(wanted)) return true;
		position = comment.start;
	}
	return false;
};

/**
 * @param {string} doc a function's JSDoc
 * @param {string[]} names its parameters' names
 * @returns {number} how many leading ones a call must pass: those before the first written `{T=}`
 */
const requiredCount = (doc, names) => {
	const first = names.findIndex((name) => {
		if (name === "") return false;
		// Read by its braces, so `{{ a?: T }=}` is one a call may leave out too.
		const written = writtenParameterType(doc, name);
		return written !== null && written.endsWith("=");
	});
	return first === -1 ? names.length : first;
};

/**
 * @param {string} doc a function's JSDoc
 * @returns {string[]} the name each of its `@param` tags writes, a property's `@param {T} options.key` left out: what names a parameter taken apart, `{ a, b }`
 */
const taggedNames = (doc) => {
	/** @type {string[]} */
	const names = [];
	const regexp = /@param\s*(?=\{)/g;
	for (let match = regexp.exec(doc); match !== null; match = regexp.exec(doc)) {
		const end = types.tagEnd(doc.slice(match.index), "param");
		const written = /^\s*\[?([A-Za-z_$][\w$]*)(\.)?/.exec(
			doc.slice(match.index + end)
		);
		if (end !== -1 && written !== null && written[2] === undefined) {
			names.push(written[1]);
		}
	}
	return names;
};

/**
 * @param {string} doc a JSDoc comment's text
 * @param {string} name a parameter's name
 * @returns {string | null} the type its `@param` tag writes
 */
const parameterType = (doc, name) => {
	const written = writtenParameterType(doc, name);
	return written === null ? null : written.replace(/[=]$/, "");
};

// The number types a JSDoc names, which an optional parameter may leave out.
const NUMBER_TYPE_NAMES =
	/^(?:number|[iu](?:8|16|32|64|size)|f(?:32|64)|NonZeroI32)$/;

/**
 * @param {string} doc a function's JSDoc
 * @param {string} name a parameter's name
 * @returns {string | null} its `@param` type as written, `T=` for one a call may leave out
 */
const writtenParameterType = (doc, name) => {
	const regexp = /@param\s*(?=\{)/g;
	for (let match = regexp.exec(doc); match !== null; match = regexp.exec(doc)) {
		const type = types.tagType(doc.slice(match.index), "param");
		if (type === null) continue;
		const end = types.tagEnd(doc.slice(match.index), "param");
		const after = doc.slice(match.index + end);
		const written = /^\s*\[?([A-Za-z_$][\w$]*)/.exec(after);
		if (written !== null && written[1] === name) return type;
	}
	return null;
};

/**
 * @param {string} code a JavaScript file's source
 * @param {string} filename its absolute path, to follow `@import` from
 * @returns {Declaration[]} every variable, parameter and return it declares, in source order
 */
const declarationTypes = (code, filename) => {
	/** @type {Comment[]} */
	const comments = [];
	parseProgram(code, 0, { sourceType: "script", comments });
	const locations = new LocConverter(code, "javascript");
	/** @type {(Declaration & { start: number })[]} */
	const declarations = [];

	/**
	 * @param {Declaration["kind"]} kind what is declared
	 * @param {string} name its name
	 * @param {number} start where the name is
	 * @param {string | null} written its JSDoc type
	 */
	const add = (kind, name, start, written) => {
		const { line, column } = locations.get(start);
		declarations.push({
			kind,
			name,
			line,
			column: column + 1,
			written,
			type: written === null ? null : types.numberType(written, filename),
			start
		});
	};

	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} fn a function node
	 * @param {string} name what to call it
	 * @param {number} start where its name is
	 * @param {string} written the JSDoc documenting it
	 */
	const addFunction = (site, fn, name, start, written) => {
		const doc = withFunctionTags(written, site, fn, filename);
		const count = site.fieldCount(Field.params, fn);
		for (let i = 0; i < count; i++) {
			let parameter = site.field(i, Field.params, fn);
			if (site.type(parameter) === NodeType.AssignmentPattern) {
				parameter = site.field(0, Field.left, parameter);
			} else if (site.type(parameter) === NodeType.RestElement) {
				parameter = site.field(0, Field.argument, parameter);
			}
			if (site.type(parameter) !== NodeType.Identifier) continue;
			const parameterName = site.name(parameter);
			add(
				"parameter",
				parameterName,
				site.start(parameter),
				parameterType(doc, parameterName)
			);
		}
		add(
			"return",
			name,
			start,
			types.tagType(doc, "returns") || types.tagType(doc, "return")
		);
	};

	new JavascriptSourceProcessor()
		.use({
			[NodeType.FunctionDeclaration]: (site) => {
				const id = site.field(0, Field.id, site.node);
				addFunction(
					site,
					site.node,
					site.name(id),
					site.start(id),
					docBefore(code, comments, site.start())
				);
			},
			[NodeType.VariableDeclaration]: (site) => {
				const doc = docBefore(code, comments, site.start());
				const count = site.fieldCount(Field.declarations, site.node);
				for (let i = 0; i < count; i++) {
					const declarator = site.field(i, Field.declarations, site.node);
					const id = site.field(0, Field.id, declarator);
					if (site.type(id) !== NodeType.Identifier) continue;
					const init = site.field(0, Field.init, declarator);
					const initType = init === 0 ? 0 : site.type(init);
					if (
						initType === NodeType.ArrowFunctionExpression ||
						initType === NodeType.FunctionExpression
					) {
						addFunction(site, init, site.name(id), site.start(id), doc);
					} else {
						add(
							"variable",
							site.name(id),
							site.start(id),
							types.tagType(doc, "type")
						);
					}
				}
			}
		})
		.process(code, { sourceType: "script" });
	return declarations
		.sort((a, b) => a.start - b.start)
		.map(({ start: _start, ...declaration }) => declaration);
};

/**
 * @typedef {object} Problem
 * @property {string} rule the broken rule's id, as `SUBSET.md` names it
 * @property {number} line where, 1-based
 * @property {number} column where, 1-based
 * @property {string} message what is wrong
 * @property {{ line: number, column: number }=} written where it is in a TypeScript file, as `line` and `column` are of the JavaScript it became
 */

// Each rule `checkSubset` enforces, by id, with the message it reports.
const RULES = {
	"typed-parameter": "a parameter needs a `@param` type",
	"typed-return": "a function returning a value needs a `@returns` type",
	"no-var": "`var` is function-scoped; declare it with `let` or `const`",
	"strict-equality": "`==` and `!=` convert their operands; use `===` or `!==`",
	"no-for-in":
		"`for…in` walks the prototype chain; iterate `Object.keys` or a `Map`",
	"no-with": "`with` makes names resolve at run time",
	"no-delete":
		"`delete` changes an object's layout; set the field to `undefined`",
	"no-arguments": "`arguments` has no fixed type; use a rest parameter",
	"no-eval": "code built at run time cannot be compiled ahead",
	"no-this":
		"`this` outside a class method or a function declared `@this` has no type",
	"no-accessor":
		"a static getter or setter, or one in an object literal, runs code where a field is read or written",
	"no-proxy": "a `Proxy` runs code on every access",
	"mixed-types":
		"both operands of an operator need one type; convert one first",
	"mismatched-types":
		"a value assigned, passed or returned needs its target's type",
	"literal-out-of-range": "a literal needs to fit in its type",
	"negative-usize": "what may be negative goes to no `usize`",
	"compared-usize":
		"a `usize` is never negative, so it is not asked whether it is",
	"condition-not-bool": "a condition needs a value; `void` has no truth",
	"static-member":
		"a static member is a method declared once, named by its class: make a field or an accessor a `const` or a function of the module",
	"generic-types":
		"a generic is compiled as one copy for each set of types the program gives it",
	"removed-marker":
		"an ownership tag in TypeScript, or a type that says nothing where it is, is refused",
	"misplaced-tag": "an ownership tag says what stands right after it"
};

/** @typedef {keyof typeof RULES} Rule */

/**
 * @param {JavascriptPath} site path at an identifier
 * @returns {boolean} whether it names a property, not a binding
 */
const isPropertyName = (site) => {
	const parent = site.parent;
	if (parent === null || site.flag(Flag.computed, parent)) return false;
	const type = site.type(parent);
	if (type === NodeType.MemberExpression) {
		return site.field(0, Field.property, parent) === site.node;
	}
	return (
		(type === NodeType.Property || type === NodeType.MethodDefinition) &&
		site.field(0, Field.key, parent) === site.node
	);
};

/**
 * @typedef {object} Typed
 * @property {string | null} type its type (`i32`, `f64`, `bool`, …), `null` when not known
 * @property {number | bigint | null} literal its value, when it is a number literal
 * @property {boolean} float whether that literal is written with a fraction or an exponent
 * @property {string=} text its text, when it is a string literal
 * @property {number=} required how many leading parameters a call of it must pass, when it is a function's name
 */

/**
 * @typedef {object} Signature
 * @property {(string | null)[]} parameters each parameter's type
 * @property {string | null} returns its return type
 * @property {ParameterMode[]} modes how each parameter takes an array or object: by move unless `Borrowed<T>` or `MutablyBorrowed<T>` names it
 * @property {boolean} mutatesThis whether a method's `this` is a mutable borrow: `&mut self`, or a constructor
 * @property {boolean} drops whether a method is its class's `[Symbol.dispose]()`, Rust's `drop(x)`, which consumes the instance
 * @property {number} required how many leading parameters a call must pass, the rest written `{T=}`
 * @property {string=} thisType the class a function declared `@this {C}` takes as `this`, first, as `call` passes it
 * @property {boolean=} rest whether its last parameter is a rest parameter, an `Array<T>` of what is passed from there on
 * @property {boolean[]=} made each parameter whose default the callee makes, as `count = list.length`: `T | undefined` to a call, a `T` in the body
 * @property {boolean=} isGeneric whether it is a method with templates of its own that leave a type of it unknown: only its copies are compiled
 * @property {boolean=} lendsThis whether a method returns only `this`, lent back to the caller as Rust's `&Self`
 * @property {boolean=} diverges whether it never returns, written `@returns {never}`: Rust's `!`
 * @property {(boolean | KeptBy[] | undefined)[]=} keeps each function it takes that outlives the call: stored, returned, or passed to what may keep it
 * @property {(string | null)[]=} outlives the lifetime each borrowed parameter names, `Borrowed<T, "a">` as `'a`: a constructor may keep that one
 * @property {boolean=} lendsShared whether what it returns is only read, `@returns {Borrowed<T>}` as Rust's `&T`
 * @property {string=} returnsLifetime the lifetime what it returns keeps, `@returns {Owned<Parser, "a">}` as Rust's `Parser<'a>`
 * @property {boolean[]=} once each parameter typed `FnOnce<F>`, as in Rust: called or handed on at most once
 * @property {(number | boolean | undefined)[]=} defaults each parameter's default written as a number or boolean literal, passed when a call leaves it out
 */

/**
 * A call passing a function parameter on, which keeps it where the called one does.
 * @typedef {object} KeptBy
 * @property {() => Signature | undefined} called what it calls, known once each file is read
 * @property {number} index the argument's place
 */

/** @typedef {"move" | "borrow" | "borrowMut"} ParameterMode */

/** @type {Typed} */
const UNKNOWN = { type: null, literal: null, float: false };

// What the module's top-level code is checked as: a function of nothing.
/** @type {Signature} */
const TOP_LEVEL = {
	parameters: [],
	returns: "void",
	modes: [],
	mutatesThis: false,
	drops: false,
	required: 0
};

// Integer types that hold a JavaScript number, by their range.
/** @type {Map<string, [number, number]>} */
const SMALL_INTEGERS = new Map([
	["i8", [-128, 127]],
	["i16", [-32768, 32767]],
	["i32", [-2147483648, 2147483647]],
	// Never `0`, which `fits` refuses.
	["NonZeroI32", [-2147483648, 2147483647]],
	["u8", [0, 255]],
	["u16", [0, 65535]],
	["u32", [0, 4294967295]]
]);

// Integer types that hold a JavaScript bigint, by their range.
/** @type {Map<string, [bigint, bigint]>} */
const BIG_INTEGERS = new Map([
	["i64", [-(BigInt(2) ** BigInt(63)), BigInt(2) ** BigInt(63) - BigInt(1)]],
	["u64", [BigInt(0), BigInt(2) ** BigInt(64) - BigInt(1)]]
]);

// Every number type: what `toString()` writes in decimal.
const NUMBER_TYPES = new Set([
	...SMALL_INTEGERS.keys(),
	...BIG_INTEGERS.keys(),
	"f32",
	"f64"
]);

// The number types a double holds exactly: what JavaScript computes them in.
const DOUBLES = new Set([...SMALL_INTEGERS.keys(), "f32", "f64"]);

// Which types each type widens to with no loss, so with no conversion written.
/** @type {Map<string, string[]>} */
const WIDENS_TO = new Map([
	["i8", ["i16", "i32", "f32", "f64"]],
	["u8", ["i16", "u16", "i32", "u32", "f32", "f64"]],
	["i16", ["i32", "f32", "f64"]],
	["u16", ["i32", "u32", "f32", "f64"]],
	["i32", ["f64"]],
	["NonZeroI32", ["i32", "f64"]],
	["u32", ["f64"]],
	["f32", ["f64"]]
]);

// A field an intersection writes, and whether it is only ever `undefined`.
const NARROWED_REGEXP =
	/^(?:readonly\s+)?([A-Za-z_$][\w$]*)(?:(\?\s*:\s*undefined)$|\??\s*:)/;
// A number or string TypeScript tells apart by a field it never has, `i32 & { readonly treeNode?: T }`.
const BRANDED = /^(number|string|i32|NonZeroI32)\s*&\s*\{[^]*\}$/;

// Operators whose result is a `bool` from two operands of one type.
const COMPARISONS = new Set(["<", ">", "<=", ">=", "===", "!==", "==", "!="]);

// Operators that convert both operands to `i32` and give an `i32`.
const BITWISE = new Set(["|", "&", "^", "<<", ">>"]);

/**
 * Each typed array the subset has, by its name, with the type of its elements.
 * @type {Map<string, string>}
 */
const ARRAY_ELEMENTS = new Map([
	["Int8Array", "i8"],
	["Uint8Array", "u8"],
	["Int16Array", "i16"],
	["Uint16Array", "u16"],
	["Int32Array", "i32"],
	["Uint32Array", "u32"]
]);

// The string methods the subset has, as signatures; `undefined` arguments may be left out.
/** @type {Map<string, Signature>} */
const STRING_METHODS = new Map(
	/** @type {[string, (string | null)[], string][]} */ ([
		["charCodeAt", ["i32"], "i32"],
		["slice", ["i32", "i32"], "string"],
		["indexOf", ["string", "i32"], "i32"],
		["startsWith", ["string", "i32"], "bool"],
		["includes", ["string", "i32"], "bool"],
		["toLowerCase", [], "string"],
		["split", ["string"], "Array<string>"],
		["charAt", ["i32"], "string"],
		["codePointAt", ["i32"], "i32 | undefined"],
		["endsWith", ["string", "i32"], "bool"],
		["lastIndexOf", ["string", "i32"], "i32"],
		["padEnd", ["i32", "string"], "string"],
		["padStart", ["i32", "string"], "string"],
		["repeat", ["i32"], "string"],
		["toUpperCase", [], "string"],
		["trim", [], "string"],
		["trimStart", [], "string"],
		["trimEnd", [], "string"]
	]).map(([name, parameters, returns]) => [
		name,
		{
			parameters,
			returns,
			modes: parameters.map(() => "borrow"),
			mutatesThis: false,
			drops: false,
			required: 0
		}
	])
);

/**
 * @param {string} written a type or JSDoc block
 * @param {string[]} templates `@template` names
 * @param {string[]} given what stands for each, in order
 * @returns {string} it with each name replaced
 */
const substituteTemplates = (written, templates, given) =>
	written.replace(
		new RegExp(`(?<![\\w$.])(?:${templates.join("|")})(?![\\w$])`, "g"),
		(name) => {
			const type = given[templates.indexOf(name)].trim();
			return /^[\w$.]+$/.test(type) ? type : `(${type})`;
		}
	);

// Before a parameter's name, where the types a call gives a generic hold what it
// passes as an `Iterable<T>` or `ArrayLike<T>`.
const CONTAINER = "=";

// The most types reading one leads to; those of the parsers lead to some 6,000.
const TYPES_READ_LIMIT = 20000;

// Whether each typedef is derived from in the file declaring it, by file and name.
/** @type {Map<string, Map<string, boolean>>} */
const DERIVED = new Map();

/**
 * @param {Map<string, string>} properties a `@typedef {object}`'s, as written
 * @returns {boolean} whether it is one a host passes in, with a function among them
 */
const isHostType = (properties) =>
	[...properties.values()].some((type) => type.includes("=>"));

/**
 * @param {Map<string, string> | undefined} properties those of a type a host passes in, `undefined` for any other
 * @param {string} inner the fields an intersection with it writes
 * @returns {boolean} whether those only narrow it: a field that is `undefined`, or one such an object has already
 */
const narrows = (properties, inner) =>
	recordMembers(inner).every((member) => {
		const field = NARROWED_REGEXP.exec(member);
		return (
			field !== null &&
			(field[2] !== undefined ||
				(properties !== undefined && properties.has(field[1])))
		);
	});

/**
 * @param {string} name a `@typedef {object}` name
 * @param {string} filename the file declaring it
 * @param {Map<string, string>} properties its properties as written there
 * @returns {boolean} whether that file derives a type from it, `Omit<T, …>`, `Partial<T>` or `T & { … }`: a record family
 */
const derivesIn = (name, filename, properties) => {
	let known = DERIVED.get(filename);
	if (known === undefined) {
		known = new Map();
		DERIVED.set(filename, known);
	}
	const cached = known.get(name);
	if (cached !== undefined) return cached;
	/** @type {string} */
	let text;
	try {
		text = withoutNodeOnlyDocs(readSource(filename));
	} catch (_err) {
		text = "";
	}
	const escaped = name.replace(/\$/g, "\\$");
	const derived =
		new RegExp(`(?:Omit|Partial)<\\s*${escaped}\\b`).test(text) ||
		[
			...text.matchAll(new RegExp(`\\b${escaped}\\s*&\\s*\\{([^{}]*)\\}`, "g"))
		].some(
			([, inner]) =>
				!narrows(isHostType(properties) ? properties : undefined, inner)
		);
	known.set(name, derived);
	return derived;
};

// `const Alias = /** @type {T} */ (Enum);` at module level: an enum by another name.
const ENUM_ALIAS =
	/^const ([A-Za-z_$][\w$]*) = (?:\/\*\*[^*]*\*\/ )?\(?([A-Za-z_$][\w$]*)\)?;$/gm;

// What `exec` gives, owned: a match's text and its captures.
const MATCH = "RegExpExecArray";

// `Number`'s tests of a number, each giving a `bool`.
const NUMBER_TESTS = new Set([
	"isFinite",
	"isInteger",
	"isNaN",
	"isSafeInteger"
]);

// The constants of `Math`, each an `f64`.
/** @type {Map<string, number>} */
const MATH_CONSTANTS = new Map([
	["E", Math.E],
	["LN10", Math.LN10],
	["LN2", Math.LN2],
	["LOG10E", Math.LOG10E],
	["LOG2E", Math.LOG2E],
	["PI", Math.PI],
	["SQRT1_2", Math.SQRT1_2],
	["SQRT2", Math.SQRT2]
]);

// The constants of `Math` and `Number`, by owner, then name.
/** @type {Map<string, Map<string, number>>} */
const GLOBAL_CONSTANTS = new Map([
	["Math", MATH_CONSTANTS],
	[
		"Number",
		new Map([
			["EPSILON", Number.EPSILON],
			["MAX_SAFE_INTEGER", Number.MAX_SAFE_INTEGER],
			["MAX_VALUE", Number.MAX_VALUE],
			["MIN_SAFE_INTEGER", Number.MIN_SAFE_INTEGER],
			["MIN_VALUE", Number.MIN_VALUE],
			["NEGATIVE_INFINITY", Number.NEGATIVE_INFINITY],
			["NaN", Number.NaN],
			["POSITIVE_INFINITY", Number.POSITIVE_INFINITY]
		])
	]
]);

// A closure's type, its function's range after it: the key of its signature too.
const CLOSURE = "closure:";

// An array's methods taking a callback, with what it returns: `null` is inferred.
/** @type {Map<string, string | null>} */
const CALLBACK_METHODS = new Map([
	["every", "bool"],
	["filter", "bool"],
	["find", "bool"],
	["findIndex", "bool"],
	["forEach", null],
	["map", null],
	["some", "bool"],
	["sort", null]
]);

/**
 * @param {JavascriptPath} site the path
 * @param {number} node an expression
 * @returns {boolean} whether it is V8's `Error.stackTraceLimit`
 */
const isStackTraceLimit = (site, node) =>
	site.type(node) === NodeType.MemberExpression &&
	!site.flag(Flag.computed, node) &&
	site.type(site.field(0, Field.object, node)) === NodeType.Identifier &&
	site.name(site.field(0, Field.object, node)) === "Error" &&
	site.name(site.field(0, Field.property, node)) === "stackTraceLimit";

/**
 * @param {string | null} type a type
 * @returns {boolean} whether a value of it is copied, not owned: a number, a boolean or a string, which may be `undefined`
 */
const isValueType = (type) => {
	if (type === null) return false;
	const base = optionalBase(type) || type;
	return (
		DOUBLES.has(base) ||
		BIG_INTEGERS.has(base) ||
		base === "string" ||
		base === "bool"
	);
};

/**
 * @param {string} type a type
 * @returns {RegExpExecArray | null} the name and the arguments of one generic type, `null` for any other, `A<T> | A<U>` too
 */
const genericCall = (type) => {
	const found = /^([A-Za-z_$][\w$]*)<([^]*)>$/.exec(type);
	if (found === null) return null;
	const [, , inner] = found;
	let depth = 0;
	for (let i = 0; i < inner.length; i++) {
		if (inner[i] === "<") {
			depth++;
		} else if (inner[i] === ">" && inner[i - 1] !== "=" && depth-- === 0) {
			return null;
		}
	}
	return found;
};

/**
 * @param {string} inner what is between a generic type's angle brackets
 * @returns {string[]} its type arguments, split at the commas outside brackets
 */
const typeArguments = (inner) => {
	/** @type {string[]} */
	const parts = [];
	let depth = 0;
	let from = 0;
	for (let i = 0; i < inner.length; i++) {
		const character = inner[i];
		if ("<[({".includes(character)) {
			depth++;
		} else if (
			(character === ">" && inner[i - 1] !== "=") ||
			character === "]" ||
			character === ")" ||
			character === "}"
		) {
			depth--;
		} else if (character === "," && depth === 0) {
			parts.push(inner.slice(from, i).trim());
			from = i + 1;
		}
	}
	parts.push(inner.slice(from).trim());
	return parts;
};

/**
 * @param {string | null} type a type
 * @returns {{ key: string, value: string } | null} its key and value types when it is a `Map<K, V>`, else `null`
 */
const mapTypes = (type) => {
	if (type === null || !type.startsWith("Map<") || !type.endsWith(">")) {
		return null;
	}
	// `typeIn` writes every map type with two arguments.
	const [key, value] = typeArguments(type.slice(4, -1));
	return { key, value };
};

/**
 * @param {string | null} type a type
 * @returns {string | null} its element type when it is a `Set<T>`, else `null`
 */
const setElement = (type) =>
	type !== null && type.startsWith("Set<") && type.endsWith(">")
		? type.slice(4, -1)
		: null;

/**
 * @param {string | null} type a table's key type
 * @returns {string | null} what a key `RawPointer<T>` points to, `null` for any other
 */
const rawTargetOf = (type) =>
	type !== null && type.startsWith("RawPointer<") && type.endsWith(">")
		? type.slice(11, -1)
		: null;

/**
 * @param {string | null} written a JSDoc type
 * @param {string} filename the file it is written in
 * @returns {string | null} the type the checker reads it as
 */
const valueType = (written, filename) => {
	if (written === null) return null;
	const type = types.numberType(written, filename);
	// `sizes.js` tells them apart: each holds what an `i32` does.
	if (type === "isize" || type === "usize") return "i32";
	if (type !== null) return type;
	const trimmed = written.trim();
	if (ARRAY_ELEMENTS.has(trimmed) || trimmed === "string") return trimmed;
	const named = /^typeof\s+([A-Za-z_$][\w$]*)$/.exec(trimmed);
	if (named !== null && types.isIntegerConstant(named[1], filename)) {
		return "i32";
	}
	// `0 | 1` holds those integers only.
	if (/^-?\d{1,9}(?:\s*\|\s*-?\d{1,9})+$/.test(trimmed)) return "i32";
	// `typeof LIMIT` and `0 | 1` are numbers, as TypeScript reads them where `number` goes.
	if (
		/^typeof\s+[A-Za-z_$][\w$]*$/.test(trimmed) ||
		/^-?\d+(?:\s*\|\s*-?\d+)+$/.test(trimmed)
	) {
		return "f64";
	}
	// A string literal, or a union of them, is a string, until such unions are enums.
	if (
		/^(["'])[^"']*\1$/.test(trimmed) ||
		types.literalUnion(trimmed, filename) !== null
	) {
		return "string";
	}
	// `t is X`, a type predicate, gives a `boolean`; `never`, of a call that
	// always throws, nothing, as Rust's `!` goes where `()` does.
	if (
		/^(?:boolean|true|false|true\s*\|\s*false)$/.test(trimmed) ||
		/^[A-Za-z_$][\w$]*\s+is\s/.test(trimmed)
	) {
		return "bool";
	}
	return trimmed === "void" || trimmed === "never" ? "void" : null;
};

/**
 * @param {string} target a type
 * @param {Typed} value a value
 * @returns {boolean} whether the value can be written where the type is expected
 */
const fits = (target, value) => {
	const { literal } = value;
	// The string of a number union, `"latest"` of `f64 | "latest"`, is its own NaN.
	if (value.text !== undefined) {
		const base = optionalBase(target);
		const kept =
			unionLiteralOf(target) || (base === null ? null : unionLiteralOf(base));
		if (kept !== null) return value.text === kept;
	}
	if (literal !== null) {
		const big = BIG_INTEGERS.get(target);
		if (big !== undefined) {
			return (
				typeof literal === "bigint" && literal >= big[0] && literal <= big[1]
			);
		}
		if (typeof literal === "bigint") return false;
		const small = SMALL_INTEGERS.get(target);
		if (small !== undefined) {
			return (
				!value.float &&
				Number.isInteger(literal) &&
				literal >= small[0] &&
				literal <= small[1] &&
				(literal !== 0 || target !== "NonZeroI32")
			);
		}
		if (target === "f32") return Math.fround(literal) === literal;
		return target === "f64";
	}
	if (value.type === target || value.type === optionalBase(target)) return true;
	// A function or an array goes where another goes of the same array and a function it fits.
	const wantedEither = arrayOrFunctionOf(optionalBase(target) || target);
	const givenEither =
		value.type === null
			? null
			: arrayOrFunctionOf(optionalBase(value.type) || value.type);
	if (wantedEither !== null && givenEither !== null) {
		return (
			wantedEither.list === givenEither.list &&
			(wantedEither.fn === givenEither.fn ||
				fits(wantedEither.fn, {
					type: givenEither.fn,
					literal: null,
					float: false
				}))
		);
	}
	// A function taking fewer parameters, the first the same, as JavaScript drops the rest;
	// or more, those past the ones passed able to be absent, as JavaScript leaves them.
	const wanted = functionType(optionalBase(target) || target);
	const given =
		value.type === null
			? null
			: functionType(optionalBase(value.type) || value.type);
	if (wanted !== null && given !== null) {
		const shared = Math.min(given.parameters.length, wanted.parameters.length);
		return (
			given.parameters.length !== wanted.parameters.length &&
			given.parameters
				.slice(0, shared)
				.every((type, i) => type === wanted.parameters[i]) &&
			given.parameters
				.slice(shared)
				.every((type) => optionalBase(type) !== null) &&
			given.returns === wanted.returns
		);
	}
	const wider = WIDENS_TO.get(/** @type {string} */ (value.type));
	return wider !== undefined && wider.includes(target);
};

/**
 * @param {string} target a number type
 * @param {Typed} value a literal
 * @returns {boolean} whether the literal is of the type's kind (integer, bigint, float), so only its value is wrong
 */
const sameKind = (target, value) =>
	BIG_INTEGERS.has(target)
		? typeof value.literal === "bigint"
		: SMALL_INTEGERS.has(target)
			? typeof value.literal === "number" && !value.float
			: typeof value.literal === "number";

/**
 * @param {Typed} value a value
 * @returns {string} how a message names its type
 */
const describe = (value) =>
	value.literal !== null
		? `\`${value.literal}\``
		: `\`${recordShape(/** @type {string} */ (value.type))}\``;

// Each record shape, its fields in order of name, `a: T; b: U`: the class it compiles as.
/** @type {Map<string, string>} */
const RECORDS = new Map();
// Each record's shape, by its class.
/** @type {Map<string, string>} */
const RECORD_SHAPES = new Map();
// Each record that lays out a union of object types: a literal of one member
// leaves out the others' fields, which code reads only after testing the member.
/** @type {Set<string>} */
const LAYOUTS = new Set();
// Each record's field its `@typedef` marks `RefCell<T>`, `record#3.done`: Rust's
// `Cell`, a number or boolean written through a shared borrow.
/** @type {Set<string>} */
const CELL_FIELDS = new Set();

// A type written as one name.
const NAMED = /^[A-Za-z_$][\w$]*$/;

// A field of an object type, its key named, a number, `5: T`, or quoted, `"5module": T`.
const RECORD_FIELD_REGEXP =
	/^(?:readonly\s+)?(?:([A-Za-z_$][\w$]*|\d+)|"([^"\\]+)")(\??)\s*:\s*([^]+)$/;

/**
 * @param {[string, string][]} fields a record's fields and their types
 * @returns {string} the class it compiles as, one for each shape
 */
const recordName = (fields) => {
	const shape = [...fields]
		.sort(([a], [b]) => (a < b ? -1 : 1))
		.map(([name, type]) => `${name}: ${type}`)
		.join("; ");
	let name = RECORDS.get(shape);
	if (name === undefined) {
		name = `record#${RECORDS.size + 1}`;
		RECORDS.set(shape, name);
		RECORD_SHAPES.set(name, `{ ${shape} }`);
	}
	return name;
};

// Each record holding a `Cell`, by its class: the one of its shape without.
/** @type {Map<string, string>} */
const CELL_TWINS = new Map();

/**
 * @param {string | null} type a type
 * @returns {string | null} it with each record as the one of its shape without a `Cell`: both are laid out alike
 */
const withoutCells = (type) =>
	type === null || CELL_TWINS.size === 0
		? type
		: type.replace(/record#\d+/g, (name) => CELL_TWINS.get(name) || name);

/**
 * @param {string} record a class told by its shape
 * @param {string[]} cells its fields written through a shared borrow
 * @returns {string} the class of that shape with those cells
 */
const cellRecordName = (record, cells) => {
	const shape = `${RECORD_SHAPES.get(record)} ${[...cells].sort().join(" ")}`;
	let name = RECORDS.get(shape);
	if (name === undefined) {
		name = `record#${RECORDS.size + 1}`;
		RECORDS.set(shape, name);
		RECORD_SHAPES.set(name, /** @type {string} */ (RECORD_SHAPES.get(record)));
		CELL_TWINS.set(name, withoutCells(record) || record);
		for (const cell of cells) CELL_FIELDS.add(`${name}.${cell}`);
	}
	return name;
};

// Each typedef whose fields lead back to it, by file and name: the class it is,
// named and not told by its shape, as Rust's `struct Node { next: Option<Box<Node>> }`.
/** @type {Map<string, string>} */
const RECURSIVE_RECORDS = new Map();

/**
 * @param {string} name a typedef's name
 * @param {string} filename the file declaring it
 * @returns {string} the class it compiles as, one for each typedef
 */
const recursiveRecordName = (name, filename) => {
	const key = `${filename}\0${name}`;
	const known = RECURSIVE_RECORDS.get(key);
	if (known !== undefined) return known;
	let own = `record#$${name}`;
	for (let i = 2; RECORD_SHAPES.has(own); i++) own = `record#$${name}$${i}`;
	RECURSIVE_RECORDS.set(key, own);
	RECORD_SHAPES.set(own, name);
	return own;
};

// Each union of classes, `Variable | Label`, by its members' names: the class it
// is held as, Rust's `enum` of a `Box` each, told apart by the class id an
// instance starts with.
/** @type {Map<string, string>} */
const UNIONS = new Map();
// Each such union's classes, by its name.
/** @type {Map<string, string[]>} */
const UNION_CLASSES = new Map();

/**
 * @param {string[]} members two classes or more
 * @returns {string} the class their union is held as
 */
const unionName = (members) => {
	const classes = [...new Set(members)].sort();
	const key = classes.join(" | ");
	let name = UNIONS.get(key);
	if (name === undefined) {
		name = `union#${UNIONS.size + 1}`;
		UNIONS.set(key, name);
		UNION_CLASSES.set(name, classes);
	}
	return name;
};

/**
 * @param {string} type a type
 * @returns {string} it, a union of classes written as its members, and a record as its shape, or as its name where it holds itself
 */
const recordShape = (type) =>
	type
		.replace(/union#\d+/g, (name) =>
			/** @type {string[]} */ (UNION_CLASSES.get(name)).join(" | ")
		)
		.replace(
			/record#(?:\d+|\$[\w$]+)/g,
			(name) => /** @type {string} */ (RECORD_SHAPES.get(name))
		);

/**
 * @param {string} name a method
 * @returns {string} why it is refused where it is generic
 */
const genericMethodReason = (name) =>
	`\`${name}\` is a generic method, and nothing says which types to compile it for`;

/**
 * @param {string} type a type
 * @returns {string} it written the same whatever was read before: no number a record or union was given is in it
 */
const stableShape = (type) => {
	/** @type {Set<string>} */
	const seen = new Set();
	/**
	 * @param {string} part a type
	 * @returns {string} it
	 */
	const written = (part) =>
		part.replace(/(?:union|record)#[\w$]+/g, (name) => {
			const shape = UNION_CLASSES.has(name) || RECORD_SHAPES.has(name);
			// One that holds itself is its typedef's name.
			if (!shape || seen.has(name)) return name.replace(/#\d*/, "");
			seen.add(name);
			const own = written(recordShape(name));
			seen.delete(name);
			return own;
		});
	return written(type);
};

/**
 * @param {string} type a type
 * @returns {boolean} whether it is a record no form is derived of: told by its shape, or one that holds itself
 */
const isWholeRecord = (type) => /^record#(?:\d+$|\$)/.test(type);

/**
 * @param {string} type a type
 * @returns {boolean} whether it is a tuple, `[A, B]`: one pair of brackets holds all of it
 */
const isTuple = (type) => {
	let depth = 0;
	for (let i = 0; i < type.length - 1; i++) {
		if (type[i] === "[") depth++;
		else if (type[i] === "]") depth--;
		if (depth === 0) return false;
	}
	return depth === 1 && type.endsWith("]");
};

/**
 * @param {string} type a type
 * @returns {string[]} its members, split at the `|`s outside brackets
 */
const unionMembers = (type) => {
	if (!type.includes("|")) return [type.trim()];
	/** @type {string[]} */
	const parts = [];
	let depth = 0;
	let from = 0;
	for (let i = 0; i < type.length; i++) {
		const character = type[i];
		if (character === '"' || character === "'") {
			// A string literal's brackets are its text.
			const close = type.indexOf(character, i + 1);
			if (close !== -1) i = close;
		} else if ("<[({".includes(character)) {
			depth++;
		} else if (
			(character === ">" && type[i - 1] !== "=") ||
			character === "]" ||
			character === ")" ||
			character === "}"
		) {
			depth--;
		} else if (character === "|" && depth === 0) {
			parts.push(type.slice(from, i).trim());
			from = i + 1;
		}
	}
	parts.push(type.slice(from).trim());
	return parts;
};

/**
 * @param {string} inner what is between an object type's braces
 * @returns {string[]} its members, split at the commas and semicolons outside brackets
 */
const recordMembers = (inner) => {
	/** @type {string[]} */
	const parts = [];
	let depth = 0;
	let from = 0;
	for (let i = 0; i <= inner.length; i++) {
		const character = inner[i];
		if ("<[({".includes(character) && i < inner.length) {
			depth++;
		} else if (
			(character === ">" && inner[i - 1] !== "=") ||
			character === "]" ||
			character === ")" ||
			character === "}"
		) {
			depth--;
		} else if (
			i === inner.length ||
			((character === "," || character === ";") && depth === 0)
		) {
			const part = inner.slice(from, i).trim();
			if (part !== "") parts.push(part);
			from = i + 1;
		}
	}
	return parts;
};

/**
 * @param {JavascriptPath} site the path
 * @param {number} node an expression, or `0` for none
 * @returns {Typed | null} its value when it is a number or boolean literal, negated or not
 */
const literalOf = (site, node) => {
	if (node === 0) return null;
	if (
		site.type(node) === NodeType.UnaryExpression &&
		site.textOf(Part.operator, node) === "-"
	) {
		const value = literalOf(site, site.field(0, Field.argument, node));
		return value === null || value.literal === null
			? null
			: {
					...value,
					// Only negated does 2147483648 fit an `i32`.
					type:
						value.literal === 2147483648 && !value.float ? "i32" : value.type,
					literal: -value.literal
				};
	}
	if (site.type(node) !== NodeType.Literal) return null;
	const value = site.value(node);
	if (typeof value === "boolean") {
		return { type: "bool", literal: null, float: false };
	}
	if (typeof value === "bigint") {
		return { type: "i64", literal: value, float: false };
	}
	if (typeof value === "string") {
		return { type: "string", literal: null, float: false, text: value };
	}
	if (typeof value !== "number") return null;
	const raw = /** @type {string} */ (site.textOf(Part.raw, node));
	const float = !/^0[xXbBoO]/.test(raw) && /[.eE]/.test(raw);
	// A whole number past an `i32` is a double, as it is in JavaScript.
	return {
		type: float || value > 2147483647 ? "f64" : "i32",
		literal: value,
		float
	};
};

/**
 * A character code written as a string literal's, `"\\n".charCodeAt(0)`, as
 * JavaScript computes it.
 * @param {JavascriptPath} site the path
 * @param {number} node an expression
 * @returns {number | null} its code, `null` when it is no such call or reads past the string
 */
const charCodeLiteral = (site, node) => {
	if (site.type(node) !== NodeType.CallExpression) return null;
	const callee = site.field(0, Field.callee, node);
	if (
		site.type(callee) !== NodeType.MemberExpression ||
		site.flag(Flag.computed, callee) ||
		site.name(site.field(0, Field.property, callee)) !== "charCodeAt" ||
		site.fieldCount(Field.arguments, node) !== 1
	) {
		return null;
	}
	const text = site.field(0, Field.object, callee);
	const index = site.field(0, Field.arguments, node);
	if (
		site.type(text) !== NodeType.Literal ||
		typeof site.value(text) !== "string" ||
		site.type(index) !== NodeType.Literal ||
		typeof site.value(index) !== "number"
	) {
		return null;
	}
	const code = /** @type {string} */ (site.value(text)).charCodeAt(
		/** @type {number} */ (site.value(index))
	);
	return Number.isNaN(code) ? null : code;
};

// The export name of what `module.exports = x` exports, and of `x` in `const x = require("./file")`.
const MODULE_EXPORT = "module.exports";

/**
 * `module.exports.name = (…) => {…}`: a function of the file, declared as it is exported.
 * @param {JavascriptPath} site the path
 * @param {number} node a top-level statement
 * @returns {{ name: string, fn: number } | null} the function and the name the file knows it by, `exports$name`, which no source writes
 */
const exportedFunction = (site, node) => {
	if (site.type(node) !== NodeType.ExpressionStatement) return null;
	const expression = site.field(0, Field.expression, node);
	if (site.type(expression) !== NodeType.AssignmentExpression) return null;
	const left = site.field(0, Field.left, expression);
	const fn = site.field(0, Field.right, expression);
	if (
		!isFunctionNodeAt(site, fn) ||
		site.type(left) !== NodeType.MemberExpression ||
		site.flag(Flag.computed, left)
	) {
		return null;
	}
	const object = site.field(0, Field.object, left);
	return site.source(site.start(object), site.end(object)) === MODULE_EXPORT
		? {
				name: `exports$${site.name(site.field(0, Field.property, left))}`,
				fn
			}
		: null;
};

/**
 * @param {JavascriptPath} site the path
 * @param {number} node a top-level statement
 * @returns {[string, string | null, number][] | null} each `[exported name, local name, start]` it exports, `null` when it exports nothing
 */
const exportsOf = (site, node) => {
	if (site.type(node) !== NodeType.ExpressionStatement) return null;
	const expression = site.field(0, Field.expression, node);
	if (site.type(expression) !== NodeType.AssignmentExpression) return null;
	const left = site.field(0, Field.left, expression);
	const right = site.field(0, Field.right, expression);
	if (site.type(left) !== NodeType.MemberExpression) return null;
	const declared = exportedFunction(site, node);
	if (declared !== null) {
		return [[declared.name.slice(8), declared.name, site.start(left)]];
	}
	if (site.source(site.start(left), site.end(left)) === MODULE_EXPORT) {
		if (site.type(right) === NodeType.Identifier) {
			return [[MODULE_EXPORT, site.name(right), site.start(left)]];
		}
		if (site.type(right) !== NodeType.ObjectExpression) return null;
		/** @type {[string, string | null, number][]} */
		const entries = [];
		const count = site.fieldCount(Field.properties, right);
		for (let i = 0; i < count; i++) {
			const property = site.field(i, Field.properties, right);
			const key = site.field(0, Field.key, property);
			const value = site.field(0, Field.value, property);
			const named =
				site.type(property) === NodeType.Property &&
				!site.flag(Flag.computed, property) &&
				site.type(key) === NodeType.Identifier &&
				site.type(value) === NodeType.Identifier;
			entries.push([
				named ? site.name(key) : "",
				named ? site.name(value) : null,
				site.start(property)
			]);
		}
		return entries;
	}
	const object = site.field(0, Field.object, left);
	if (
		site.flag(Flag.computed, left) ||
		site.source(site.start(object), site.end(object)) !== MODULE_EXPORT
	) {
		return null;
	}
	return [
		[
			site.name(site.field(0, Field.property, left)),
			site.type(right) === NodeType.Identifier ? site.name(right) : null,
			site.start(left)
		]
	];
};

/**
 * @typedef {object} Import
 * @property {string} filename the absolute path of the file required
 * @property {[string, string][]} names each `[exported name, local name]` taken from it
 */

/**
 * @param {JavascriptPath} site the path
 * @param {number} declarator a variable declarator
 * @param {string} filename the absolute path of the file it is in
 * @returns {Import | null} what it imports, when it is `{ a, b: c } = require("./file")` or `x = require("./file")`
 */
const importOf = (site, declarator, filename) => {
	const id = site.field(0, Field.id, declarator);
	const init = site.field(0, Field.init, declarator);
	if (
		(site.type(id) !== NodeType.ObjectPattern &&
			site.type(id) !== NodeType.Identifier) ||
		init === 0 ||
		site.type(init) !== NodeType.CallExpression ||
		site.fieldCount(Field.arguments, init) !== 1
	) {
		return null;
	}
	const callee = site.field(0, Field.callee, init);
	const request = site.field(0, Field.arguments, init);
	const value =
		site.type(request) === NodeType.Literal ? site.value(request) : null;
	if (
		site.type(callee) !== NodeType.Identifier ||
		site.name(callee) !== "require" ||
		typeof value !== "string" ||
		!value.startsWith(".")
	) {
		return null;
	}
	const base = path.resolve(path.dirname(filename), value);
	/** @type {[string, string][]} */
	const names = [];
	if (site.type(id) === NodeType.Identifier) {
		names.push([MODULE_EXPORT, site.name(id)]);
	}
	const count =
		site.type(id) === NodeType.Identifier
			? 0
			: site.fieldCount(Field.properties, id);
	for (let i = 0; i < count; i++) {
		const property = site.field(i, Field.properties, id);
		const key = site.field(0, Field.key, property);
		const local = site.field(0, Field.value, property);
		if (
			site.type(property) !== NodeType.Property ||
			site.type(key) !== NodeType.Identifier ||
			site.type(local) !== NodeType.Identifier
		) {
			return null;
		}
		names.push([site.name(key), site.name(local)]);
	}
	const required = resolveSource(filename, base) || base;
	return { filename: redirectOf(filename, required) || required, names };
};

// The error classes every program may name, as Rust's prelude gives its types.
const ERRORS_FILE = path.join(__dirname, "errors.js");
const ERROR_NAME_REGEXP =
	/\b(?:Error|RangeError|SyntaxError|TypeError|URIError|decodeURIComponent)\b/g;

/**
 * @param {string} code a file's source
 * @returns {Import | null} the error classes it names without declaring them, from `errors.js`
 */
const preludeOf = (code) => {
	// `errors.js` declares each name it uses, so it links nothing.
	const names = new Set(code.match(ERROR_NAME_REGEXP));
	for (const name of names) {
		if (code.includes(`class ${name} `) || code.includes(`function ${name}(`)) {
			names.delete(name);
		}
	}
	return names.size === 0
		? null
		: {
				filename: ERRORS_FILE,
				names: [...names].sort().map((name) => [name, name])
			};
};

/**
 * An `@overload` promising `T` of a function that may give `T | undefined`:
 * its copy gives what the body can, as no field of an argument decides it.
 * @param {string | null} written what the overload says it returns
 * @param {string | null} own what the function says it returns
 * @returns {string | null} what its copy returns
 */
const widenedReturn = (written, own) =>
	written !== null && own !== null && optionalBase(own) === written
		? own
		: written;

/**
 * @returns {Facts} facts with nothing recorded
 */
const emptyFacts = () => ({
	types: new Map(),
	signatures: new Map(),
	classes: new Map(),
	parents: new Map(),
	hosts: new Map(),
	mutable: new Set(),
	lentMutably: new Set(),
	constants: new Map(),
	origins: new Map(),
	specializations: new Map(),
	calls: new Map(),
	aliases: new Map(),
	widened: new Map(),
	families: new Map(),
	cfgFolded: new Map(),
	cfgNull: new Set(),
	rawFields: new Set(),
	cellFields: new Set(),
	weakFields: new Set(),
	borrowFields: new Set(),
	mutableBorrowFields: new Set(),
	counted: [],
	countedRecords: new Map(),
	rawCasts: new Set(),
	diverging: new Set(),
	implemented: new Set(),
	named: new Map(),
	generics: new Map(),
	givenClasses: new Set()
});

/**
 * What a required file gives its importers.
 * @typedef {object} ModuleFacts
 * @property {Facts} facts what the checker recorded on it, its own imports included
 * @property {Map<string, string>} exports each top-level binding it exports, by exported name
 */

// The files being read, with what is recorded on each so far: an import cycle reads that.
/** @type {Map<string, ModuleFacts>} */
const reading = new Map();
// Each file read, by path, while its source stays the same.
/** @type {Map<string, { code: string, read: ModuleFacts }>} */
const readFiles = new Map();

// What files that require each other gave while one of them was still being read, half of
// it perhaps missing: kept until that one, by its place in `reading`, is read whole.
/** @type {Map<string, { from: number, read: ModuleFacts }>} */
const readHalfway = new Map();
let readsFrom = Infinity;

// Each file others read, with those that do.
/** @type {Map<string, Set<string>>} */
const readers = new Map();

/**
 * @param {ModuleFacts} read what a file declares and exports
 * @returns {string} what others see of that, but the copies of generics: only what asked for one names it
 */
const seenOf = ({ facts, exports }) => {
	/** @type {string[]} */
	const seen = [];
	for (const [name, signature] of facts.signatures) {
		if (name.includes(GIVEN_MARK)) continue;
		const { parameters, returns, modes, mutatesThis } = signature;
		seen.push(
			`${name}(${parameters.join(",")})${returns}${modes.join(",")}${mutatesThis}`
		);
	}
	for (const [name, fields] of facts.classes) {
		if (!name.includes(GIVEN_MARK)) {
			seen.push(`${name}{${[...fields].join(";")}}`);
		}
	}
	for (const [name, type] of [...facts.constants, ...exports]) {
		if (!name.includes(GIVEN_MARK)) seen.push(`${name}:${type}`);
	}
	return seen.join("\n");
};

/**
 * Reads files again whose sources have copies of generics they had not, and
 * those reading one that then declares something else.
 * @param {Set<string>} changed the files
 * @param {Set<string>} retyped those of them whose declared types may read otherwise
 * @returns {Set<string>} each file read again, or checked otherwise for it
 */
const rereadFiles = (changed, retyped) => {
	const reread = new Set(changed);
	readHalfway.clear();
	/** @type {Map<string, string>} */
	const before = new Map();
	const forget = (/** @type {string} */ filename) => {
		const known = readFiles.get(filename);
		if (known === undefined) return;
		before.set(filename, seenOf(known.read));
		readFiles.delete(filename);
	};
	// One that only calls others is read again when something asks for it.
	for (const filename of changed) {
		if (retyped.has(filename)) forget(filename);
		else readFiles.delete(filename);
	}
	for (const filename of reread) {
		const seen = before.get(filename);
		const read = seen === undefined ? null : moduleFactsOf(filename);
		if (read === null || seenOf(read) === seen) continue;
		for (const reader of readers.get(filename) || []) {
			if (reread.has(reader)) continue;
			forget(reader);
			reread.add(reader);
		}
	}
	return reread;
};

/**
 * Forgets each file that names a generic, as another program makes other copies.
 * @returns {void}
 */
const forgetGenerics = () => {
	for (const [filename, { read }] of readFiles) {
		if (read.facts.generics.size > 0) readFiles.delete(filename);
	}
	readHalfway.clear();
};

/**
 * Checks a file, again where it wanted a type of a TypeScript file not read
 * yet, so what it finds does not depend on what was read before.
 * @template T
 * @param {() => T} check checks it
 * @param {Facts=} facts what that records, emptied before it is done again
 * @returns {T} what that returned last
 */
const withWantedTypes = (check, facts) => {
	const before = wantedSoFar();
	for (;;) {
		const found = check();
		if (wantedSoFar() === before) return found;
		readWantedTypes(before);
		types.forgetFound();
		if (facts !== undefined) {
			facts.counted = [];
			for (const recorded of Object.values(facts)) {
				if (recorded instanceof Map || recorded instanceof Set) {
					recorded.clear();
				}
			}
		}
	}
};

/**
 * @param {string} filename a JavaScript file's absolute path
 * @returns {ModuleFacts | null} what it declares and exports, `null` when it cannot be read
 */
const moduleFactsOf = (filename) => {
	// Data declares no function and no type.
	if (filename.endsWith(".json")) return null;
	const reader = [...reading.keys()].pop();
	if (reader !== undefined) {
		const known = readers.get(filename) || new Set();
		readers.set(filename, known.add(reader));
	}
	const inCycle = reading.get(filename);
	if (inCycle !== undefined) {
		readsFrom = Math.min(readsFrom, [...reading.keys()].indexOf(filename));
		return inCycle;
	}
	const halfway = readHalfway.get(filename);
	if (halfway !== undefined) {
		readsFrom = Math.min(readsFrom, halfway.from);
		return halfway.read;
	}
	/** @type {string} */
	let code;
	try {
		code = withCopies(
			withLinkedSteps(withImplBlocks(readSource(filename)), filename),
			filename
		);
	} catch (_err) {
		return null;
	}
	const known = readFiles.get(filename);
	if (known !== undefined && known.code === code) return known.read;
	/** @type {ModuleFacts} */
	const read = { facts: emptyFacts(), exports: new Map() };
	new JavascriptSourceProcessor()
		.use({
			[NodeType.Program]: (site) => {
				const count = site.fieldCount(Field.body, site.node);
				for (let i = 0; i < count; i++) {
					const entries = exportsOf(site, site.field(i, Field.body, site.node));
					for (const [name, local] of entries || []) {
						if (local !== null) read.exports.set(name, local);
					}
					// A static method comes with its class, whichever file names that.
					const statement = site.field(i, Field.body, site.node);
					if (site.type(statement) !== NodeType.FunctionDeclaration) continue;
					const name = site.name(site.field(0, Field.id, statement));
					if (staticMethodNamed(name) !== undefined) {
						read.exports.set(name, name);
					}
				}
			}
		})
		.process(code, { sourceType: "script" });
	// `module.exports.first = …` of a generic is gone from the source its copies are in.
	const written = programGenerics();
	for (const name of written === null
		? []
		: written.declaredBy(filename).keys()) {
		if (name.startsWith("exports$") && !read.exports.has(name.slice(8))) {
			read.exports.set(name.slice(8), name);
		} else if (staticMethodNamed(name) !== undefined) {
			read.exports.set(name, name);
		}
	}
	const depth = reading.size;
	const outer = readsFrom;
	readsFrom = Infinity;
	reading.set(filename, read);
	try {
		readImportedTypes(code, filename);
		withWantedTypes(
			() => checkNumbers(code, filename, read.facts, true),
			read.facts
		);
	} finally {
		reading.delete(filename);
	}
	if (readsFrom < depth) {
		readHalfway.set(filename, { from: readsFrom, read });
	} else {
		readFiles.set(filename, { code, read });
		for (const [name, { from }] of readHalfway) {
			if (from >= depth) readHalfway.delete(name);
		}
	}
	readsFrom = Math.min(readsFrom < depth ? readsFrom : Infinity, outer);
	return read;
};

/**
 * @typedef {object} Facts
 * @property {Map<string, string | null>} types each expression's and declared binding's type, by its `start:end` range
 * @property {Map<string, Signature>} signatures each top-level function's signature by name, a method's as `Class.method`
 * @property {Map<string, Map<string, string | null>>} classes each top-level class's fields and their types, its base's first, then in the order its constructor sets them, by class name
 * @property {Map<string, string>} parents each class that extends another, with the class it extends
 * @property {Map<string, Map<string, HostMember>>} hosts each object type a host passes in, a `@typedef {object}`, with each property code reads, by type name
 * @property {Set<string>} mutable each binding declared `Mutable<T>`, by its `start:end` range
 * @property {Set<string>} lentMutably each binding declared `MutablyBorrowed<T>`, Rust's `let b = &mut x.field`, by its `start:end` range
 * @property {Map<string, string | null>} constants each top-level constant's type by name, an enum member's as `Enum.member`
 * @property {Map<string, { filename: string, name: string }>} origins each name another file declares, with that file and the name it has there
 * @property {Map<string, Specialization[]>} specializations each function written with `@overload`s, its copies, by name
 * @property {Map<string, string>} calls each call of such a function, by its `start:end` range, after `name#k@` in a copy, with the copy it calls
 * @property {Map<string, string>} aliases each top-level `const a = f` naming a function, with the function
 * @property {Map<string, Map<string, string | null>>} widened each class another file declares, with the fields an intersection `C & { … }` here adds to it
 * @property {Map<string, string>} families each named form of a record family, `record#DraftOptions`, with the family's record it is laid out as
 * @property {Set<string>} diverging each `return f()` of a call that never returns, by the call's `start:end` range
 * @property {Map<string, string>} named each class only a type here names, `@import { C }`, whose fields are not read yet, with the file declaring it
 * @property {Set<string>} givenClasses each class only the types given to a copy of a generic name here
 * @property {Map<string, Generic>} generics each generic function and class it may name, by its name here: a copy of one is a function or class of its own
 * @property {Set<string>} implemented each class another file declares that an impl block here, `class C$impl`, adds methods to
 * @property {Set<string>} rawCasts each cast of a number that may be absent to a number, or of an `i32` to a `NonZeroI32 | null`, by its `start:end` range: read as it is
 * @property {Map<string, boolean>} cfgFolded each condition a `CompiledAs<T, null>` function decides, `x !== null` of its result, by its `start:end` range
 * @property {Set<string>} cellFields each field a class types `Cell<T>` or `RefCell<T>`, `Class.field`: written through any borrow
 * @property {Set<string>} borrowFields each field a constructor keeps a `Borrowed<T, "a">` in, `Class.field`: Rust's `&'a T`
 * @property {Set<string>} mutableBorrowFields those keeping a `MutablyBorrowed<T, "a">`: Rust's `&'a mut T`
 * @property {Set<string>} weakFields each field typed `Weak<C>`, `Class.field`
 * @property {(CountedClass & { line: number, column: number, record: string | null })[]} counted each class it types `Rc<C>` or `Weak<C>`, with the record a `@typedef` of that name is
 * @property {Map<string, string>} countedRecords each `@typedef` it types so, with the record it is
 * @property {Set<string>} rawFields each field typed `RawPointer<T>`, `Class.field`: a raw pointer to what another owns, Rust's `*mut T`
 * @property {Set<string>} cfgNull each `const` holding a `CompiledAs<T, null>` function's result, by its `start:end` range: never built
 */

/**
 * One `@overload` of a function, compiled as a copy of its own, as Rust's
 * generics are: a parameter the overload types as a literal, or leaves out, is
 * a constant there, and what it decides is decided when the program compiles.
 * @typedef {object} Specialization
 * @property {string} name the copy's name, `f#0`, `f#1`, …
 * @property {number[]} positions each parameter it takes, by its place in the function's list
 * @property {Map<string, boolean | undefined>} constants each other parameter, with its value
 * @property {(boolean | undefined | null)[]} written each parameter's value where it is a constant, by place; `null` where it is a parameter
 * @property {Map<string, string | null>} types each expression's type in the copy, by its `start:end` range
 * @property {Map<string, boolean>} folded each condition the copy decides, by its `start:end` range, with its value
 */

/**
 * A property of an object a host passes in: a value, or a function it may leave out.
 * @typedef {object} HostMember
 * @property {string | null} type a value's type; `null` for a function; for a function or an array, the union
 * @property {(string | null)[] | null} parameters a function's parameter types, of a union's function too; `null` for a value
 * @property {string | null} returns a function's return type
 */

/**
 * @param {string} written a JSDoc function type, `(a: T, b?: U) => R`, perhaps in parentheses
 * @returns {{ parameters: string[], returns: string } | null} its parameter and return types as written, `null` when it is no function type
 */
const functionType = (written) => {
	const type = written.trim();
	if (!type.startsWith("(")) return null;
	let depth = 0;
	let close = -1;
	for (let i = 0; i < type.length; i++) {
		if (type[i] === "(") {
			depth++;
		} else if (type[i] === ")" && --depth === 0) {
			close = i;
			break;
		}
	}
	const rest = type.slice(close + 1).trim();
	if (!rest.startsWith("=>")) {
		return close === type.length - 1 ? functionType(type.slice(1, -1)) : null;
	}
	const inner = type.slice(1, close).trim();
	return {
		parameters:
			inner === ""
				? []
				: typeArguments(inner).map((parameter) => {
						// `note?: T` may be left out: `T | undefined`, as JavaScript passes it;
						// a number or boolean keeps its type, as a call passing fewer leaves it.
						const named = /^[A-Za-z_$][\w$]*(\??)\s*:\s*/.exec(parameter);
						if (named === null) return parameter;
						const type = parameter.slice(named[0].length);
						return named[1] === "?" &&
							!/\|\s*undefined\s*$/.test(type) &&
							!/^(?:[iuf](?:8|16|32|64)|[iu]size|NonZeroI32|number|boolean)$/.test(
								type.trim()
							)
							? `(${type}) | undefined`
							: type;
					}),
		returns: rest.slice(2).trim()
	};
};

/**
 * @param {JavascriptPath} site the path
 * @param {number} node a node in a function's body
 * @returns {boolean} whether a `return` in it, outside nested functions, returns a value
 */
const returnsValue = (site, node) => {
	for (const child of site.children(node)) {
		const type = site.type(child);
		if (type === NodeType.ReturnStatement) {
			if (site.fieldCount(Field.argument, child) > 0) return true;
		} else if (
			!isFunctionNodeAt(site, child) &&
			type !== NodeType.FunctionDeclaration &&
			returnsValue(site, child)
		) {
			return true;
		}
	}
	return false;
};

/**
 * @param {JavascriptPath} site the path
 * @param {number} node a method's body
 * @returns {boolean} whether it returns, and every `return` in it, outside nested functions, returns `this`
 */
const returnsThis = (site, node) => {
	let returns = false;
	/**
	 * @param {number} parent a node
	 * @returns {boolean} whether no `return` in it returns anything but `this`
	 */
	const visit = (parent) => {
		for (const child of site.children(parent)) {
			const type = site.type(child);
			if (type === NodeType.ReturnStatement) {
				const argument = site.field(0, Field.argument, child);
				if (argument === 0 || site.type(argument) !== NodeType.ThisExpression) {
					return false;
				}
				returns = true;
			} else if (
				!isFunctionNodeAt(site, child) &&
				type !== NodeType.FunctionDeclaration &&
				!visit(child)
			) {
				return false;
			}
		}
		return true;
	};
	return visit(node) && returns;
};

/**
 * @param {(string | number | boolean | undefined)[]} values a table's keys or values
 * @returns {string | null} their one type: `string`, `bool`, `i32` for integers that fit, else `f64`; `null` when they differ or there are none
 */
const foldedValueType = (values) => {
	if (values.length === 0) return null;
	if (values.every((value) => typeof value === "string")) return "string";
	if (values.every((value) => typeof value === "boolean")) return "bool";
	if (values.some((value) => typeof value !== "number")) return null;
	return values.every((value) => {
		const number = /** @type {number} */ (value);
		return number === (number | 0);
	})
		? "i32"
		: "f64";
};

/**
 * @param {import("./regexp-program").FoldedTable} table a table folded when the program compiles
 * @returns {string | null} its type, `null` when its entries have no one type
 */
const foldedTableType = (table) => {
	const key = foldedValueType(table.entries.map(([entry]) => entry));
	if (key === null) return null;
	if (table.kind === "set") return `Set<${key}>`;
	const value = foldedValueType(table.entries.map(([, entry]) => entry));
	return value === null ? null : `Map<${key}, ${value}>`;
};

/**
 * `NonNullable<T>` and `Options["key"]` written for a function type, read as
 * the function type they name.
 * @param {string} written a type
 * @param {string} filename the file it is written in
 * @returns {string} what it names, or itself
 */
const namedFunctionType = (written, filename) => {
	let type = written.trim();
	for (;;) {
		const nonNullable = /^NonNullable<([^]*)>$/.exec(type);
		const indexed = /^([A-Za-z_$][\w$]*)\[["']([^"']+)["']\]$/.exec(type);
		const optional = /^\(([^]*)\) \| undefined$/.exec(type);
		const found = nonNullable
			? nonNullable[1]
			: indexed
				? types.propertyType(indexed[1], indexed[2], filename)
				: optional
					? optional[1]
					: null;
		if (found === null) return type;
		type = found.trim();
	}
};

/**
 * A function typed as a whole, `@type {(a: A, b: B) => R}`, documented as its
 * own tags would; one with a block body returning no value returns `void`.
 * @param {string} doc the JSDoc before a function
 * @param {JavascriptPath} site the path
 * @param {number} fn the function
 * @param {string} filename the file it is in
 * @returns {string} the JSDoc, with the tags its function type writes
 */
const withFunctionTags = (doc, site, fn, filename) => {
	const written = /@(?:param|returns?)\b/.test(doc)
		? null
		: types.tagType(doc, "type");
	const typed =
		written === null
			? null
			: functionType(namedFunctionType(written, filename));
	if (typed !== null) {
		const tags = parameterNames(site, fn)
			.slice(0, typed.parameters.length)
			.map((name, i) => `@param {${typed.parameters[i]}} ${name}`);
		return `${doc}\n${tags.join("\n")}\n@returns {${typed.returns}}\n`;
	}
	const body = site.field(0, Field.body, fn);
	return /@returns?\b/.test(doc) ||
		site.type(body) !== NodeType.BlockStatement ||
		returnsValue(site, body)
		? doc
		: `${doc}\n@returns {void}\n`;
};

/**
 * @param {JavascriptPath} site the path
 * @param {number} fn a function
 * @returns {string[]} its parameters' names, `""` for one taken apart
 */
const parameterNames = (site, fn) => {
	/** @type {string[]} */
	const names = [];
	const count = site.fieldCount(Field.params, fn);
	for (let i = 0; i < count; i++) {
		let parameter = site.field(i, Field.params, fn);
		if (site.type(parameter) === NodeType.AssignmentPattern) {
			parameter = site.field(0, Field.left, parameter);
		} else if (site.type(parameter) === NodeType.RestElement) {
			parameter = site.field(0, Field.argument, parameter);
		}
		names.push(
			site.type(parameter) === NodeType.Identifier ? site.name(parameter) : ""
		);
	}
	return names;
};

/**
 * @param {Signature} signature a function's signature
 * @param {number} i one of its parameters
 * @returns {string | null} the type its body reads it as: one whose default the callee makes is there
 */
const heldIn = ({ parameters, made }, i) =>
	made !== undefined && made[i] === true
		? unwrapped(parameters[i])
		: parameters[i];

/**
 * @param {string | null} type a type
 * @returns {{ parameters: string[], returns: string } | null} its parameters and return when it is a function type
 */
const functionOf = (type) => {
	if (type === null) return null;
	// A function or an array is called as its function; its array, at no table index, traps.
	const either = arrayOrFunctionOf(type);
	return functionType(either === null ? type : either.fn);
};

/**
 * @param {Signature} signature a function's signature
 * @param {number} i a parameter's place
 * @param {Set<string>=} seen each signature and place asked already, by a call that comes back to it
 * @returns {boolean} whether a function passed there outlives the call, as Rust's `F: 'static`
 */
const keepsParameter = (signature, i, seen = new Set()) => {
	const kept = signature.keeps === undefined ? undefined : signature.keeps[i];
	if (kept === undefined || typeof kept === "boolean") return kept === true;
	return kept.some(({ called, index }) => {
		const next = called();
		if (next === undefined) return false;
		const key = `${functionTypeOf(next)}${index}`;
		if (seen.has(key)) return false;
		return keepsParameter(next, index, seen.add(key));
	});
};

/**
 * @param {Signature} signature a function's or closure's signature
 * @returns {string} its function type, `(A, B) => R`
 */
const functionTypeOf = (signature) =>
	`(${signature.parameters.join(", ")}) => ${signature.returns}`;

/**
 * @param {string} type a function type
 * @returns {Signature} how a value of it is called: what it takes, lent
 */
const signatureOfFunctionType = (type) => {
	const { parameters, returns } =
		/** @type {{ parameters: string[], returns: string }} */ (
			functionType(type)
		);
	return {
		parameters,
		returns,
		modes: parameters.map(() => /** @type {ParameterMode} */ ("borrow")),
		mutatesThis: false,
		drops: false,
		required: parameters.length
	};
};

/**
 * @param {JavascriptPath} site the path
 * @param {number} node a node
 * @returns {boolean} whether it is an arrow function or function expression
 */
const isFunctionNodeAt = (site, node) =>
	site.type(node) === NodeType.ArrowFunctionExpression ||
	site.type(node) === NodeType.FunctionExpression;

/**
 * @param {JavascriptPath} site the path
 * @param {number} method a class's method
 * @returns {string} what its name takes before the property's: `get:` or `set:` for an accessor
 */
const accessorPrefix = (site, method) => {
	const kind = site.textOf(Part.kind, method);
	return kind === "get" || kind === "set" ? `${kind}:` : "";
};

/**
 * @param {JavascriptPath} site the path
 * @param {number} node a node
 * @returns {string} the key `Facts` records it by
 */
const rangeKey = (site, node) => `${site.start(node)}:${site.end(node)}`;

/**
 * Checks the number rules in every typed function: each expression's type is
 * inferred and checked where operands meet and where a value is stored.
 * @param {string} code a JavaScript file's source
 * @param {string} filename its absolute path, to follow `@import` from
 * @param {Facts=} facts filled with each type the check infers, for the compiler
 * @param {boolean=} isDeclared whether only what the file declares is read, for another file, its functions' bodies unchecked
 * @returns {Problem[]} each place it breaks a number rule
 */
const checkNumbers = (code, filename, facts, isDeclared = false) => {
	/** @type {Comment[]} */
	const comments = [];
	parseProgram(code, 0, { sourceType: "script", comments });
	const locations = new LocConverter(code, "javascript");
	/** @type {Problem[]} */
	const problems = [];
	/** @type {Map<string, Signature>} */
	const signatures = facts ? facts.signatures : new Map();
	/** @type {Map<string, Map<string, string | null>>} */
	const classes = facts ? facts.classes : new Map();
	// The family's records: each named form's own, by its record.
	/** @type {Map<string, string>} */
	const families = facts ? facts.families : new Map();
	// Each top-level function written with `@overload`s: a copy for each, its
	// literal-typed and left-out parameters constants there.
	/** @type {Map<string, Specialization[]>} */
	const specializations = facts ? facts.specializations : new Map();

	/**
	 * @param {[string, string][]} fields a record's fields and their types
	 * @returns {string} the class it compiles as, its fields in order of name
	 */
	const addRecord = (fields) => {
		const name = recordName(fields);
		if (!classes.has(name)) {
			classes.set(
				name,
				new Map([...fields].sort(([a], [b]) => (a < b ? -1 : 1)))
			);
		}
		return name;
	};
	/** @type {Map<string, string>} */
	const parents = facts ? facts.parents : new Map();
	/** @type {Map<string, Map<string, HostMember>>} */
	const hosts = facts ? facts.hosts : new Map();
	// Each top-level `const`, which every function sees; only a literal has a type.
	/** @type {Map<string, string | null>} */
	const constants = facts ? facts.constants : new Map();
	/** @type {Map<string, { filename: string, name: string }>} */
	const origins = facts ? facts.origins : new Map();
	// Each class only a type here names, as Rust's `use` names another module's:
	// what it holds is read once code reads it.
	/** @type {Map<string, string>} */
	const namedClasses = facts ? facts.named : new Map();
	/** @type {Map<string, Map<string, string | null>>} */
	const widenedFields = facts ? facts.widened : new Map();
	// Each module-level regular expression's flags, by name: a global `match` gives every match.
	/** @type {Map<string, string>} */
	const regexpFlags = new Map();
	// Before any walk, which folding one parses the file for: most files have none.
	/** @type {import("./regexp-program").FoldedConstants | null} */
	const folded =
		code.includes("new RegExp") ||
		code.includes("new Map(") ||
		code.includes("new Set(")
			? require("./regexp-program").foldConstants(code, filename)
			: null;
	const foldedRegExps = folded === null ? new Map() : folded.regexps;
	// Each table folded when the program compiles, typed by what it holds.
	/** @type {Map<string, string>} */
	const foldedTables = new Map();
	for (const [name, table] of folded === null ? [] : folded.tables) {
		const type = typeof table === "string" ? null : foldedTableType(table);
		if (type !== null) foldedTables.set(name, type);
	}
	// Each `@typedef {object}` with a function among its properties, as written:
	// an object a host passes in. One holding data alone is a record.
	/** @type {Map<string, Map<string, string>>} */
	const hostTypes = new Map();
	// Each `@typedef {object}`'s properties as written, which `Omit` and `Partial` read.
	/** @type {Map<string, Map<string, string>>} */
	const typedefProperties = new Map();
	// Each `@typedef {CompiledAs<T, U>}`: compiled as `U`, the type its values are.
	/** @type {Map<string, string>} */
	const compiledTypedefs = new Map();
	for (const comment of comments) {
		const text = code.slice(comment.start, comment.end);
		const typedef = /@typedef\s*\{/.exec(text);
		if (typedef !== null) {
			let depth = 1;
			let end = typedef.index + typedef[0].length;
			for (; end < text.length && depth > 0; end++) {
				if (text[end] === "{") depth++;
				else if (text[end] === "}") depth--;
			}
			const compiledAs = compiledAsOf(
				text.slice(typedef.index + typedef[0].length, end - 1)
			);
			const typedefName = /^\s*([A-Za-z_$][\w$]*)/.exec(text.slice(end));
			if (compiledAs !== null && typedefName !== null) {
				compiledTypedefs.set(typedefName[1], compiledAs.compiled);
			}
		}
		const named = /@typedef\s*\{object\}\s*([A-Za-z_$][\w$]*)/.exec(text);
		if (named === null) continue;
		/** @type {Map<string, string>} */
		const properties = new Map();
		const tag = /@property\s*\{/g;
		for (let found = tag.exec(text); found !== null; found = tag.exec(text)) {
			let depth = 1;
			let end = tag.lastIndex;
			while (depth > 0 && end < text.length) {
				if (text[end] === "{") depth++;
				else if (text[end] === "}") depth--;
				end++;
			}
			const name = /^\s*\[?([A-Za-z_$][\w$]*)/.exec(text.slice(end));
			if (name !== null) {
				properties.set(name[1], text.slice(tag.lastIndex, end - 1));
			}
		}
		typedefProperties.set(named[1], properties);
		if (!isHostType(properties)) continue;
		hostTypes.set(named[1], properties);
		if (!hosts.has(named[1])) hosts.set(named[1], new Map());
	}
	// Each template the file bounds, `@template {Module} TModule`, by name; none
	// two of whose bounds differ, or that has none somewhere.
	/** @type {Map<string, string>} */
	const templateBounds = new Map();
	for (const [, bound, name] of code.matchAll(
		/@template\s+\{([^{}]+)\}\s+([A-Za-z_$][\w$]*)[ \t]*(?=\n|\*\/)/g
	)) {
		const known = templateBounds.get(name);
		templateBounds.set(
			name,
			known === undefined || known === bound ? bound : ""
		);
	}
	for (const [, names] of code.matchAll(
		/@template\s+(?:\[[^\]]*\]|([A-Za-z_$][\w$]*(?:\s*,\s*[A-Za-z_$][\w$]*)*))/g
	)) {
		for (const name of (names || "").split(/\s*,\s*/)) {
			templateBounds.delete(name);
		}
	}
	// Each function giving `CompiledAs<T, null>`, whose result compiled code never has.
	/** @type {Set<string>} */
	const cfgNullFunctions = new Set();
	for (const { value, end } of compiledValues(code)) {
		const name = /^\s*(?:const\s+|function\s+)([A-Za-z_$][\w$]*)/.exec(
			code.slice(end)
		);
		if (value === "null" && name !== null) cfgNullFunctions.add(name[1]);
	}
	// Each `@typedef {object}` another type is derived from, `Omit<T, "k">`, `Partial<T>`
	// or `T & { … }`: one record family, every form of it laid out as one record.
	/** @type {Set<string>} */
	const familyBases = new Set();
	for (const [, name] of code.matchAll(
		/(?:Omit|Partial)<\s*([A-Za-z_$][\w$]*)/g
	)) {
		if (name !== undefined && typedefProperties.has(name)) {
			familyBases.add(name);
		}
	}
	// `T & { p?: undefined }` only narrows `T`, adding nothing.
	for (const [, name, inner] of code.matchAll(
		/([A-Za-z_$][\w$]*)\s*&\s*\{([^{}]*)\}/g
	)) {
		if (typedefProperties.has(name) && !narrows(hostTypes.get(name), inner)) {
			familyBases.add(name);
		}
	}
	for (const name of familyBases) {
		hostTypes.delete(name);
		hosts.delete(name);
	}
	/** @type {Map<string, string>} */
	const requests = new Map();
	/**
	 * @param {string} declared another file's absolute path
	 * @returns {string} the request this one would import it by
	 */
	const requestTo = (declared) => {
		let request = requests.get(declared);
		if (request === undefined) {
			const relative = path.relative(path.dirname(filename), declared);
			request = relative.startsWith(".") ? relative : `./${relative}`;
			requests.set(declared, request);
		}
		return request;
	};
	// Each type being inlined: one that leads back to itself is named there.
	/** @type {Set<string>} */
	const inlined = new Set();
	/**
	 * A type another file writes, as this file reads it: each name that file
	 * gives and this one does not inlined, or imported for a record.
	 * @param {string} written the type
	 * @param {string} declared the file writing it
	 * @param {number} depth how many of its names were inlined to reach it
	 * @returns {string} the type
	 */
	const qualifyFrom = (written, declared, depth) => {
		if (declared === filename) return written;
		const request = requestTo(declared);
		return written.replace(
			// A field's name, `body: string`, is no type's.
			/(?<![\w$."'])[A-Za-z_$][\w$]*(?![\w$"'(]|\??:)/g,
			(word) => {
				const theirs = types.declarationOf(word, declared);
				if (theirs === null) {
					// A class that file declares or takes from another.
					const named = types.classOf(word, declared);
					if (named === null || named.filename === filename) return word;
					const here = types.classOf(word, filename);
					const origin = origins.get(word);
					return (here !== null && here.filename === named.filename) ||
						(classes.has(word) &&
							origin !== undefined &&
							origin.filename === named.filename)
						? word
						: types.importedAs(word, request, filename);
				}
				const own = types.declarationOf(word, filename);
				if (
					own !== null &&
					own.name === theirs.name &&
					own.filename === theirs.filename
				) {
					return word;
				}
				const there = types.aliasOf(word, declared);
				if (there === null) {
					// A record the declaring file names, written in place, or named where
					// its fields lead back to it.
					const record = types.recordType(word, declared);
					return record === null || own !== null
						? word
						: depth > 4 || types.recursiveRecord(word, declared) !== null
							? types.importedAs(word, request, filename)
							: `(${qualifyFrom(record, theirs.filename, depth + 1)})`;
				}
				const place = `${theirs.filename}\0${theirs.name}`;
				if (there.type === "object" || depth > 4 || inlined.has(place)) {
					return types.importedAs(word, request, filename);
				}
				inlined.add(place);
				const type = qualifyFrom(there.type, there.filename, depth + 1);
				inlined.delete(place);
				return `(${type})`;
			}
		);
	};
	/**
	 * @param {string} name a typedef name, this file's or imported
	 * @returns {Map<string, string> | undefined} its properties as written, `=` after one that may be left out
	 */
	const familyProperties = (name) => {
		const own = typedefProperties.get(name);
		if (own !== undefined) return own;
		const found = types.typedefProperties(name, filename);
		if (found === null) return undefined;
		if (found.filename === filename) return found.properties;
		/** @type {Map<string, string>} */
		const qualified = new Map();
		for (const [key, written] of found.properties) {
			qualified.set(key, qualifyFrom(written, found.filename, 0));
		}
		return qualified;
	};
	/**
	 * @param {string} name a typedef name
	 * @returns {Map<string, string> | undefined} the fields of the object type it is written as, `{ a: T, b?: U }`, as `familyProperties` gives a `@typedef {object}`'s
	 */
	const writtenFields = (name) => {
		const declared = types.declarationOf(name, filename);
		const record = types.recordType(name, filename);
		if (declared === null || record === null) return undefined;
		/** @type {Map<string, string>} */
		const fields = new Map();
		for (const member of recordMembers(
			qualifyFrom(record, declared.filename, 0).slice(1, -1)
		)) {
			const field = RECORD_FIELD_REGEXP.exec(member);
			if (field === null) return undefined;
			fields.set(field[1] || field[2], `${field[4]}${field[3] ? "=" : ""}`);
		}
		return fields;
	};
	/**
	 * @param {string} name a typedef name
	 * @returns {boolean} whether it is a record family: derived from here, or where it is declared
	 */
	const isFamily = (name) => {
		if (familyBases.has(name)) return true;
		if (typedefProperties.has(name)) return false;
		const found = types.typedefProperties(name, filename);
		return found !== null && derivesIn(name, found.filename, found.properties);
	};
	// Each `const Base = Class` naming a class by another name, which `extends` may use.
	/** @type {Map<string, string>} */
	const classAliases = new Map();
	// Classes first, so a JSDoc type can name one.
	new JavascriptSourceProcessor()
		.use({
			[NodeType.VariableDeclarator]: (site) => {
				const id = site.field(0, Field.id, site.node);
				const init = site.field(0, Field.init, site.node);
				if (
					site.type(id) === NodeType.Identifier &&
					init !== 0 &&
					site.type(init) === NodeType.Identifier
				) {
					classAliases.set(site.name(id), site.name(init));
				}
			},
			[NodeType.ClassDeclaration]: (site) => {
				// A class declaration always has a name in a script.
				const id = site.field(0, Field.id, site.node);
				// An impl block declares no class: it adds methods to one.
				const implemented = implementedClass(site.name(id));
				if (implemented !== null) {
					if (facts) facts.implemented.add(implemented);
					return;
				}
				classes.set(site.name(id), new Map());
				const parent = site.field(0, Field.superClass, site.node);
				if (parent !== 0 && site.type(parent) === NodeType.Identifier) {
					parents.set(site.name(id), site.name(parent));
				}
			}
		})
		.process(code, { sourceType: "script" });
	// `class Parser extends BaseParser` of `const BaseParser = SyntaxParser`.
	for (const [child, parent] of parents) {
		let named = parent;
		for (let hops = 0; !classes.has(named) && hops < 8; hops++) {
			const aliased = classAliases.get(named);
			if (aliased === undefined) break;
			named = aliased;
		}
		if (classes.has(named)) parents.set(child, named);
	}

	// Each generic a name here may stand for, this file's own and those it takes.
	/** @type {Map<string, Generic>} */
	const generics = facts ? facts.generics : new Map();
	const copies = programGenerics();
	for (const [name, generic] of copies === null
		? []
		: copies.declaredBy(filename)) {
		generics.set(name, generic);
	}

	if (copies !== null) {
		for (const [className, parent] of parents) {
			copies.noteParent(className, parent, filename);
		}
	}

	// What other files give, before any JSDoc type is read: one may name an imported class.
	/** @type {Import[]} */
	const imports = [];
	// Those in functions too: a late `require` names what the file exports, as one at the top does.
	new JavascriptSourceProcessor()
		.use({
			[NodeType.VariableDeclaration]: (site) => {
				const declarators = site.fieldCount(Field.declarations, site.node);
				for (let j = 0; j < declarators; j++) {
					const imported = importOf(
						site,
						site.field(j, Field.declarations, site.node),
						filename
					);
					if (imported !== null) imports.push(imported);
				}
			}
		})
		.process(code, { sourceType: "script" });
	const prelude = preludeOf(code);
	if (prelude !== null) imports.push(prelude);
	for (const imported of imports) {
		const theirs = moduleFactsOf(imported.filename);
		if (theirs === null) continue;
		/**
		 * @param {string} name a name the required file declares, or one it imports
		 * @returns {{ filename: string, name: string }} the file that declares it, and its name there
		 */
		const originOf = (name) =>
			theirs.facts.origins.get(name) || {
				filename: imported.filename,
				name
			};
		/**
		 * Copies each record a type names, and the records their fields name, from the required file.
		 * @param {string | null} type a type an imported function or constant has
		 */
		const recordsOf = (type) => {
			if (type === null) return;
			for (const [union] of type.matchAll(/union#\d+/g)) {
				if (!classes.has(union)) copyClasses();
			}
			for (const [record] of type.matchAll(/record#[\w$]+/g)) {
				const fields = theirs.facts.classes.get(record);
				// A family's form comes with the family it is laid out as.
				const family = theirs.facts.families.get(record);
				if (family !== undefined && !families.has(record)) {
					families.set(record, family);
					recordsOf(family);
				}
				if (classes.has(record) || fields === undefined) continue;
				classes.set(record, new Map(fields));
				for (const field of fields.values()) recordsOf(field);
			}
		};
		/**
		 * Copies the required file's classes, their bases and their methods' signatures.
		 */
		const copyClasses = () => {
			for (const [className, fields] of theirs.facts.classes) {
				const known = classes.get(className);
				if (known !== undefined) {
					const origin = origins.get(className);
					// Another file may have read it, or added to it, before it was read
					// whole: what the file declaring it says of its own fields holds.
					if (
						origin !== undefined &&
						origin.filename === imported.filename &&
						!theirs.facts.origins.has(className)
					) {
						classes.set(
							className,
							new Map([
								...fields,
								...[...known].filter(([field]) => !fields.has(field))
							])
						);
					}
					continue;
				}
				// One only a copy there is given: who asked for the copy names it.
				if (theirs.facts.givenClasses.has(className)) continue;
				classes.set(className, new Map(fields));
				// A record or a union of classes is every file's that writes it.
				if (/^(?:record|union)#/.test(className)) continue;
				origins.set(className, originOf(className));
				const declared = theirs.facts.named.get(className);
				if (declared !== undefined) namedClasses.set(className, declared);
				const parent = theirs.facts.parents.get(className);
				if (parent !== undefined) parents.set(className, parent);
			}
			for (const [key, signature] of theirs.facts.signatures) {
				const dot = key.indexOf(".");
				if (
					dot > 0 &&
					theirs.facts.classes.has(key.slice(0, dot)) &&
					!signatures.has(key)
				) {
					signatures.set(key, signature);
				}
			}
		};
		// Its host object types, which a function of this file may take and pass on.
		for (const [typeName, members] of theirs.facts.hosts) {
			if (!hosts.has(typeName)) hosts.set(typeName, members);
		}
		for (const [exported, local] of imported.names) {
			// `strict$C` is the class `C` a dynamic file's stand-in names, exported
			// only where the program links one (`dynamic/boundary.js`).
			const written =
				theirs.exports.get(exported) ||
				(exported.startsWith("strict$") &&
				theirs.facts.classes.has(exported.slice(7))
					? exported.slice(7)
					: undefined);
			if (written === undefined) continue;
			// Another name the file gives one of its functions names that function.
			const name = theirs.facts.aliases.get(written) || written;
			const generic = theirs.facts.generics.get(name);
			if (generic !== undefined) generics.set(local, generic);
			if (theirs.facts.classes.has(name)) {
				// A class keeps its name: types name it, and class names are unique in `lib/`.
				if (local !== name) continue;
				copyClasses();
				continue;
			}
			// A function of `@overload`s: its copies, each called by its own name there.
			const copies = theirs.facts.specializations.get(name);
			if (copies !== undefined) {
				specializations.set(local, copies);
				for (const copy of copies) {
					const copied = /** @type {Signature} */ (
						theirs.facts.signatures.get(copy.name)
					);
					for (const type of copied.parameters) recordsOf(type);
					recordsOf(copied.returns);
					signatures.set(copy.name, copied);
					origins.set(copy.name, originOf(copy.name));
				}
			}
			const signature = theirs.facts.signatures.get(name);
			if (signature !== undefined) {
				for (const type of signature.parameters) recordsOf(type);
				recordsOf(signature.returns);
				// A class it takes or gives comes with it, as `CompiledAs<T, C>` names one.
				if (
					[...signature.parameters, signature.returns].some(
						(type) =>
							type !== null &&
							[...theirs.facts.classes.keys()].some(
								(className) =>
									!className.startsWith("record#") &&
									new RegExp(
										`(?<![\\w$#])${className.replace(/\$/g, "\\$")}(?![\\w$])`
									).test(type)
							)
					)
				) {
					copyClasses();
				}
				signatures.set(local, signature);
				origins.set(local, originOf(name));
				continue;
			}
			if (!theirs.facts.constants.has(name)) continue;
			const constantType = /** @type {string | null} */ (
				theirs.facts.constants.get(name)
			);
			// An instance the file owns, `A`: its class's methods come with it.
			if (constantType !== null && theirs.facts.classes.has(constantType)) {
				copyClasses();
			}
			constants.set(local, constantType);
			recordsOf(constantType);
			// An enum's members, `Enum.member`, come with it.
			for (const [key, type] of theirs.facts.constants) {
				if (key.startsWith(`${name}.`)) {
					constants.set(local + key.slice(name.length), type);
				}
			}
			origins.set(local, originOf(name));
		}
	}
	// `const TreeType = /** @type {T} */ (NodeType)`: another name for an enum,
	// its members the same constants.
	for (const [, alias, named] of code.matchAll(ENUM_ALIAS)) {
		for (const [key, type] of constants) {
			if (key.startsWith(`${named}.`)) {
				constants.set(alias + key.slice(named.length), type);
			}
		}
		const aliased = constants.get(named);
		if (aliased !== undefined) constants.set(alias, aliased);
	}

	// Each class whose fields code reads before they are known: a file cannot be
	// read while this one is walked, so its bodies are checked again after.
	/** @type {Set<string>} */
	const wantedClasses = new Set();

	/**
	 * @param {{ name: string, filename: string }} declared a class and the file declaring it
	 * @returns {string | null} its name here, `null` where that is another class's
	 */
	const nameClass = ({ name, filename: declared }) => {
		if (classes.has(name)) {
			const origin = origins.get(name);
			return (origin === undefined ? filename : origin.filename) === declared
				? name
				: null;
		}
		if (declared === filename) return null;
		classes.set(name, new Map());
		origins.set(name, { filename: declared, name });
		namedClasses.set(name, declared);
		return name;
	};

	/**
	 * Reads what a class only a type names holds, once: its fields, its methods
	 * and the class it extends, each class those name named here in turn.
	 * @param {string} name a class only a type names
	 */
	const completeClass = (name) => {
		const declared = /** @type {string} */ (namedClasses.get(name));
		namedClasses.delete(name);
		const theirs = moduleFactsOf(declared);
		const read = theirs === null ? undefined : theirs.facts.classes.get(name);
		if (theirs === null || read === undefined) return;
		/**
		 * @param {string | null} type a type that file reads
		 * @returns {string | null} it, `null` where a class it names is another one here
		 */
		const adopt = (type) => {
			if (type === null) return null;
			for (const [record] of type.matchAll(/record#[\w$]+/g)) {
				const held = theirs.facts.classes.get(record);
				const family = theirs.facts.families.get(record);
				if (family !== undefined && !families.has(record)) {
					families.set(record, family);
					adopt(family);
				}
				if (classes.has(record) || held === undefined) continue;
				/** @type {Map<string, string | null>} */
				const adopted = new Map();
				classes.set(record, adopted);
				for (const [field, own] of held) adopted.set(field, adopt(own));
			}
			for (const [union] of type.matchAll(/union#\d+/g)) {
				const held = /** @type {string[]} */ (UNION_CLASSES.get(union));
				if (held.some((member) => adopt(member) === null)) return null;
				addUnion(held);
			}
			for (const [word] of type.matchAll(
				/(?<![\w$#"'])[A-Za-z_$][\w$]*(?![\w$#"'])/g
			)) {
				if (!theirs.facts.classes.has(word)) continue;
				const origin = theirs.facts.origins.get(word);
				if (
					nameClass({
						name: word,
						filename: origin === undefined ? declared : origin.filename
					}) === null
				) {
					return null;
				}
			}
			return type;
		};
		const fields = /** @type {Map<string, string | null>} */ (
			classes.get(name)
		);
		for (const [field, type] of read) {
			const added = widenedFields.get(name);
			if (!fields.has(field) || (added !== undefined && added.has(field))) {
				fields.set(field, adopt(type));
			}
			// What the class declares itself no intersection adds to it.
			if (added !== undefined) added.delete(field);
		}
		const parent = theirs.facts.parents.get(name);
		if (parent !== undefined && adopt(parent) !== null) {
			parents.set(name, parent);
		}
		for (const [method, signature] of theirs.facts.signatures) {
			if (!method.startsWith(`${name}.`) || signatures.has(method)) continue;
			signatures.set(method, {
				...signature,
				parameters: signature.parameters.map(adopt),
				returns: adopt(signature.returns)
			});
		}
	};

	/**
	 * @param {string | null} type a type
	 * @param {string} base a class
	 * @returns {boolean} whether it is that class, or one that extends it
	 */
	const extendsClass = (type, base) => {
		// Each class a union may hold is one of the other's, or extends it.
		const held = type === null ? undefined : UNION_CLASSES.get(type);
		if (held !== undefined) {
			return held.every((member) => extendsClass(member, base));
		}
		const wanted = UNION_CLASSES.get(base);
		if (wanted !== undefined) {
			return wanted.some((member) => extendsClass(type, member));
		}
		for (
			let at = /** @type {string | null | undefined} */ (type);
			at !== null && at !== undefined;
			at = parents.get(at)
		) {
			if (at === base) return true;
			if (namedClasses.has(at)) wantedClasses.add(at);
		}
		return false;
	};

	/**
	 * @param {string | null} type a type
	 * @param {string} other a type
	 * @returns {boolean} whether an instance held as the one may be the other: a class of its family, or one its union holds
	 */
	const mayBeClass = (type, other) => {
		if (type === null || !classes.has(type) || !classes.has(other)) {
			return false;
		}
		const held = UNION_CLASSES.get(type) || [type];
		const wanted = UNION_CLASSES.get(other) || [other];
		return held.some((one) =>
			wanted.some((two) => extendsClass(one, two) || extendsClass(two, one))
		);
	};

	/**
	 * @param {string[]} members the classes a union holds, as this file names them
	 * @returns {string} the class it is held as
	 */
	const addUnion = (members) => {
		const name = unionName(members);
		if (!classes.has(name)) classes.set(name, new Map());
		return name;
	};

	/**
	 * @param {string | null} className a class, `null` for none
	 * @param {string} method a method's name
	 * @returns {Signature | undefined} the method a call on an instance of it runs: its own, or the one it inherits
	 */
	const methodOf = (className, method) => {
		for (
			let at = className === null ? undefined : className;
			at !== undefined;
			at = parents.get(at)
		) {
			if (namedClasses.has(at)) wantedClasses.add(at);
			const signature = signatures.get(`${at}.${method}`);
			if (signature !== undefined) return signature;
		}
		return undefined;
	};

	// Fields set from a module-level constant, typed once constants are: `[class, field, constant]`.
	/** @type {[string, string, string][]} */
	const constantFields = [];

	/**
	 * @param {string | null} type a type
	 * @returns {string | null} the family's record it is laid out as, for a record family's form
	 */
	const familyOf = (type) => {
		if (type === null || !type.startsWith("record#")) return null;
		const family = families.get(type);
		if (family !== undefined) return family;
		return isWholeRecord(type) ? null : type;
	};
	// The typedef whose type `typeIn` reads next, which names a family's form.
	/** @type {string | null} */
	let formName = null;

	/**
	 * A record family's one record, given the fields one of its forms has: a field
	 * two forms type apart takes the wider, the one that may be `undefined`. A
	 * named form is a record of its own too, its fields typed as it writes them,
	 * laid out as the family's.
	 * @param {string} base the typedef the family derives from
	 * @param {Map<string, string | null>} fields a form's fields
	 * @param {string | null=} form the typedef naming this form, if one does
	 * @returns {string} the family's record, or the form's
	 */
	const familyRecord = (base, fields, form) => {
		if (form && form !== base) {
			// The family's record keeps its own types; a form adds only its fields.
			const family = `record#${base}`;
			// The family's own fields first, typed as its typedef writes them.
			if (!classes.has(family) && !resolving.has(base)) typeIn(base);
			const known = classes.get(family);
			familyRecord(
				base,
				new Map(
					[...fields].filter(
						([field]) => known === undefined || !known.has(field)
					)
				)
			);
			const own = `record#${form}`;
			classes.set(own, new Map(fields));
			families.set(own, family);
			return own;
		}
		const name = `record#${base}`;
		let known = classes.get(name);
		if (known === undefined) {
			known = new Map();
			classes.set(name, known);
		}
		for (const [field, type] of fields) {
			const had = known.get(field);
			if (
				had === undefined ||
				had === null ||
				(type !== null &&
					type !== had &&
					(optionalBase(type) === had ||
						(optionalBase(type) !== null &&
							optionalBase(type) === optionalBase(had) &&
							type.endsWith(" | undefined"))))
			) {
				known.set(field, type);
			}
		}
		return name;
	};

	// How many types the one being read has led to so far, and what each was read as.
	let typesRead = 0;
	/** @type {Map<string, string | null>} */
	const readTypes = new Map();
	// Each name being read that a type inside it led back to, which cut that short.
	/** @type {string[]} */
	const cutTypes = [];
	/**
	 * @param {string} name a type
	 * @returns {boolean} whether it is being read, around what is read now
	 */
	const isResolving = (name) => {
		if (!resolving.has(name)) return false;
		cutTypes.push(name);
		return true;
	};
	// Whether every declaration is read, so a name no type has yet never gets one.
	let isDeclarationRead = false;

	/**
	 * @param {string | null} written a JSDoc type
	 * @returns {string | null} the type the checker reads it as, a class of this file included
	 */
	const typeIn = (written) => {
		if (written === null) {
			formName = null;
			return null;
		}
		const isForm = formName !== null;
		const known = isForm ? undefined : readTypes.get(written);
		if (known !== undefined) return known;
		if (resolving.size === 0) typesRead = 0;
		const before = cutTypes.length;
		const type = readType(written);
		// What cut it short is itself: read whole, it is that wherever it is read.
		const own = written.trim();
		const called = /^[\w$]*/.exec(own);
		let kept = before;
		for (let i = before; i < cutTypes.length; i++) {
			const cut = cutTypes[i];
			if (cut !== own && (called === null || cut !== called[0])) {
				cutTypes[kept++] = cut;
			}
		}
		cutTypes.length = kept;
		// One that is no type yet may name what is declared further on.
		if (
			!isForm &&
			(resolving.size === 0 ||
				(kept === before && typesRead <= TYPES_READ_LIMIT)) &&
			(type !== null || isDeclarationRead || typesRead > TYPES_READ_LIMIT)
		) {
			readTypes.set(written, type);
		}
		return type;
	};

	/**
	 * @param {string} type a type
	 * @returns {Given} it, as every file of the program can read it
	 */
	const givenOf = (type) => {
		/** @type {Map<string, string>} */
		const held = new Map();
		/** @type {Map<string, [string, string | null][]>} */
		const records = new Map();
		/** @type {Map<string, string>} */
		const forms = new Map();
		/** @type {Map<string, Map<string, HostMember>>} */
		const hostsHeld = new Map();
		let depth = 0;
		/**
		 * @param {string | null} part a type it is made of
		 * @param {number} around how many others it is in
		 */
		const visit = (part, around) => {
			if (part === null) return;
			let open = around;
			for (const [token] of part.matchAll(/[<({]|[>)}]|[\w$#]+/g)) {
				if ("<({".includes(token)) {
					depth = Math.max(depth, ++open);
				} else if (">)}".includes(token)) {
					open--;
				} else if (token.startsWith("record#")) {
					const family = families.get(token);
					if (family !== undefined && !forms.has(token)) {
						forms.set(token, family);
						visit(family, open);
					}
					const fields = classes.get(token);
					if (records.has(token) || fields === undefined) continue;
					records.set(token, [...fields]);
					depth = Math.max(depth, open + 1);
					for (const field of fields.values()) visit(field, open + 1);
				} else if (UNION_CLASSES.has(token)) {
					visit(
						/** @type {string[]} */ (UNION_CLASSES.get(token)).join(" "),
						open
					);
				} else if (classes.has(token)) {
					const origin = origins.get(token);
					held.set(token, origin === undefined ? filename : origin.filename);
					const copy = copies === null ? undefined : copies.classes.get(token);
					if (copy !== undefined) {
						for (const own of copy.types) visit(own, open + 1);
						depth = Math.max(depth, open + 1);
					}
				} else if (hosts.has(token)) {
					hostsHeld.set(
						token,
						/** @type {Map<string, HostMember>} */ (hosts.get(token))
					);
				}
			}
		};
		visit(type, 0);
		return {
			type,
			classes: [...held],
			records: [...records],
			families: [...forms],
			hosts: [...hostsHeld],
			shape: stableShape(type),
			depth
		};
	};

	/**
	 * @param {Given} given what a template stands for in a copy
	 * @returns {string | null} its type, each class and record it holds named here, `null` where one is another here
	 */
	const readGiven = (given) => {
		for (const [name, fields] of given.records) {
			if (!classes.has(name)) classes.set(name, new Map(fields));
		}
		for (const [form, family] of given.families) {
			if (!families.has(form)) families.set(form, family);
		}
		for (const [name, members] of given.hosts) {
			if (!hosts.has(name)) hosts.set(name, members);
		}
		for (const [union] of given.type.matchAll(/union#\d+/g)) {
			if (!classes.has(union)) classes.set(union, new Map());
		}
		for (const [name, declared] of given.classes) {
			const isNew = !classes.has(name);
			if (nameClass({ name, filename: declared }) === null) return null;
			if (isNew && facts) facts.givenClasses.add(name);
		}
		return given.type;
	};

	/**
	 * @param {string} name a name in a type
	 * @returns {Generic | undefined} the generic class it is
	 */
	const genericClassNamed = (name) => {
		const known = generics.get(name);
		if (known !== undefined || copies === null) {
			return known !== undefined && known.kind === "class" ? known : undefined;
		}
		// One only a type names, `@import { Stack }`.
		const declared = types.classOf(name, filename);
		const generic =
			declared === null
				? undefined
				: copies.genericOf(declared.filename, declared.name);
		return generic !== undefined && generic.kind === "class"
			? generic
			: undefined;
	};

	/**
	 * @param {string} written a type
	 * @returns {string | null | undefined} the copy it names of a generic class, `Stack<f64>`, `null` where it is not known yet or nests too deep; `undefined` when it names no such class, or gives a type that is none
	 */
	const genericClass = (written) => {
		const called = /^([A-Za-z_$][\w$]*)(?:<([^]*)>)?$/.exec(written);
		const generic = called === null ? undefined : genericClassNamed(called[1]);
		if (called === null || generic === undefined || copies === null) {
			return undefined;
		}
		const given =
			called[2] === undefined ? [] : typeArguments(called[2]).map(typeIn);
		for (const { fallback } of generic.templates.slice(given.length)) {
			given.push(
				fallback === null
					? null
					: typeIn(qualifyFrom(fallback, generic.filename, 0))
			);
		}
		// Its methods whose types no template is in are compiled as they are written.
		if (given.includes(null)) {
			if (!isDeclared) copies.keep(generic, filename);
			return undefined;
		}
		const copy = copies.copyFor(
			generic,
			/** @type {string[]} */ (given).map(givenOf),
			[],
			isDeclared ? null : filename
		);
		if (copy === null) return null;
		// This file's own, which the next round finds written in it.
		if (generic.filename === filename && !classes.has(copy.name)) {
			classes.set(copy.name, new Map());
		}
		return nameClass({ name: copy.name, filename: generic.filename });
	};

	/**
	 * @param {string | null} written a JSDoc type
	 * @returns {string | null} what `typeIn` gives for it
	 */
	const readType = (written) => {
		// Records that name each other in many ways would be read along every path.
		if (++typesRead > TYPES_READ_LIMIT) return null;
		// A form's name applies to the type read first, not what that reads.
		const form = formName;
		formName = null;
		if (written === null) return null;
		const trimmed = written.trim();
		if (copies !== null) {
			// What a template stands for in a copy.
			const given = copies.given.get(trimmed);
			if (given !== undefined) return readGiven(given);
			const made = genericClass(trimmed);
			if (made !== undefined) return made;
			// `Some<string> | None`: a union of the copies' names.
			const members = trimmed.includes("<") ? unionMembers(trimmed) : [];
			const named = members.map((member) => genericClass(member) || member);
			if (
				members.length > 1 &&
				named.some((member, i) => member !== members[i])
			) {
				return typeIn(named.join(" | "));
			}
		}
		// What is only read: an owner lends it, as Rust's `&T` does.
		const readonly = /^Readonly(Set|Map|Array)?<(.+)>$/.exec(trimmed);
		if (readonly !== null) {
			return typeIn(
				readonly[1] === undefined
					? readonly[2]
					: `${readonly[1]}<${readonly[2]}>`
			);
		}
		if (trimmed.startsWith("readonly ")) return typeIn(trimmed.slice(9));
		// `Borrowed<T>` and `RefCell<T>` are `T`: their markers are read apart.
		const unwrappedOwnership = withoutOwnership(trimmed);
		if (unwrappedOwnership !== trimmed) return typeIn(unwrappedOwnership);
		const ownCompiled = compiledTypedefs.get(trimmed);
		if (ownCompiled !== undefined) return typeIn(ownCompiled);
		const compiledAs =
			/^[A-Za-z_$][\w$]*$/.test(trimmed) && !typedefProperties.has(trimmed)
				? types.compiledAs(trimmed, filename)
				: null;
		if (compiledAs !== null) {
			const { className } = compiledAs;
			// A class of a file this one does not require, as the tokenizer the
			// parser's: named, as Rust's `use` names another module's type.
			if (
				!classes.has(className) &&
				compiledAs.filename !== filename &&
				new RegExp(`^class ${className.replace(/\$/g, "\\$")}\\b`, "m").test(
					readSource(compiledAs.filename)
				)
			) {
				classes.set(className, new Map());
				origins.set(className, {
					filename: compiledAs.filename,
					name: className
				});
			}
			// Another file's `U` is written with that file's names.
			const read = typeIn(
				classes.has(className)
					? className
					: qualifyFrom(className, compiledAs.filename, 0)
			);
			if (read !== null) return read;
		}
		// A family's typedef named alone: its fields as written, in the family's record.
		if (isFamily(trimmed) && !isResolving(trimmed)) {
			resolving.add(trimmed);
			try {
				/** @type {Map<string, string | null>} */
				const own = new Map();
				for (const [name, written] of /** @type {Map<string, string>} */ (
					familyProperties(trimmed)
				)) {
					const left = written.trimEnd().endsWith("=");
					own.set(
						name,
						typeIn(
							left ? `(${written.trim().slice(0, -1)}) | undefined` : written
						)
					);
				}
				return familyRecord(trimmed, own);
			} finally {
				resolving.delete(trimmed);
			}
		}
		// A typedef whose fields lead back to it: a record known by its name.
		const recursive =
			/^[A-Za-z_$][\w$]*$/.test(trimmed) &&
			!classes.has(trimmed) &&
			!hosts.has(trimmed) &&
			!isFamily(trimmed) &&
			types.layoutOwner(trimmed, filename) === null
				? types.recursiveRecord(trimmed, filename)
				: null;
		if (recursive !== null) {
			const own = recursiveRecordName(recursive.name, recursive.filename);
			if (classes.has(own)) return own;
			/** @type {Map<string, string | null>} */
			const fields = new Map();
			classes.set(own, fields);
			const written = /** @type {string} */ (
				types.recordType(trimmed, filename)
			);
			for (const member of recordMembers(
				qualifyFrom(written, recursive.filename, 0).slice(1, -1)
			)) {
				const field = RECORD_FIELD_REGEXP.exec(member);
				if (field === null) {
					classes.delete(own);
					return null;
				}
				// One of no type the compiler reads is left out, as a class's is.
				fields.set(
					field[1] === undefined ? field[2] : field[1],
					typeIn(field[3] === "?" ? `(${field[4]}) | undefined` : field[4])
				);
			}
			for (const cell of valueCells(
				own,
				types.cellFields(recursive.name, recursive.filename)
			)) {
				CELL_FIELDS.add(`${own}.${cell}`);
			}
			return own;
		}
		// `Pick<T, "a" | "b">` of a class or record: a record of those fields alone.
		const picked = /^Pick<([^]+),\s*((?:"[\w$]+"\s*\|?\s*)+)>$/.exec(trimmed);
		if (picked !== null) {
			const from = typeIn(picked[1]);
			const fields = from === null ? undefined : classes.get(from);
			// Methods of a class, `Pick<Tree, "type" | "name">`: the class, whose
			// instance alone has them, as a trait one type implements is that type.
			if (
				from !== null &&
				fields !== undefined &&
				!from.startsWith("record#") &&
				[...picked[2].matchAll(/"([\w$]+)"/g)].some(
					([, name]) => !fields.has(name) && !/&/.test(picked[1])
				) &&
				(namedClasses.has(from) || types.classOf(picked[1].trim(), filename))
			) {
				return from;
			}
			// Fields an intersection adds, `C & { _x: T }`, written there.
			const alias = types.aliasOf(picked[1].trim(), filename);
			const added = /&\s*\{([^]*)\}\s*$/.exec(alias === null ? "" : alias.type);
			/** @type {Map<string, string>} */
			const written = new Map();
			for (const member of added === null
				? []
				: recordMembers(added[1].replace(/\n\s*\*/g, "\n"))) {
				const field =
					/^(?:readonly\s+)?([A-Za-z_$][\w$]*)\??\s*:\s*([^]+)$/.exec(member);
				if (field !== null) written.set(field[1], field[2]);
			}
			/** @type {[string, string][]} */
			const chosen = [];
			for (const [, name] of picked[2].matchAll(/"([\w$]+)"/g)) {
				const type =
					(fields && fields.get(name)) ||
					(written.has(name)
						? typeIn(
								qualifyFrom(
									String(written.get(name)),
									String(alias && alias.filename),
									0
								)
							)
						: null);
				if (type === undefined || type === null) return null;
				chosen.push([name, type]);
			}
			return addRecord(chosen);
		}
		// A branded number, `i32 & { readonly treeNode?: T }`: the number.
		const branded = BRANDED.exec(trimmed);
		if (branded !== null) return typeIn(branded[1]);
		// A generic alias of one, `TreeOf<Program>`, or of a conditional giving one.
		const aliasCall = genericCall(trimmed);
		// A generic typedef of `CompiledAs<T, U>`, `TreeChild<Expression>`: `U`.
		const compiledCall =
			aliasCall === null ? null : types.compiledAs(aliasCall[1], filename);
		if (compiledCall !== null) {
			const read = typeIn(compiledCall.className);
			if (read !== null) return read;
		}
		// A generic record, `RecordPool<PropertyNode>`: its fields with each
		// template replaced, a record of its own, as Rust's `Pool<T>` is per `T`.
		const templates =
			aliasCall === null ? [] : types.templatesOf(aliasCall[1], filename);
		const genericRecord =
			templates.length === 0
				? null
				: types.recordType(
						/** @type {RegExpExecArray} */ (aliasCall)[1],
						filename
					);
		if (genericRecord !== null && !isResolving(trimmed)) {
			const given = typeArguments(
				/** @type {RegExpExecArray} */ (aliasCall)[2]
			);
			if (given.length !== templates.length) return null;
			resolving.add(trimmed);
			try {
				return typeIn(substituteTemplates(genericRecord, templates, given));
			} finally {
				resolving.delete(trimmed);
			}
		}
		// Any other generic typedef, `Compare<T>` of `(a: T, b: T) => number`.
		const called = aliasCall || [];
		const genericType =
			templates.length === 0 || isResolving(trimmed)
				? null
				: types.aliasOf(
						/** @type {RegExpExecArray} */ (aliasCall)[1],
						filename
					);
		if (
			genericType !== null &&
			genericType.type !== "object" &&
			genericRecord === null &&
			!BRANDED.test(genericType.type) &&
			!/\bextends\b/.test(genericType.type) &&
			// One that holds itself is no type of a size known.
			!new RegExp(
				`(?<![\\w$])${called[1].replace(/\$/g, "\\$")}(?![\\w$])`
			).test(genericType.type)
		) {
			const given = typeArguments(
				/** @type {RegExpExecArray} */ (aliasCall)[2]
			);
			if (given.length !== templates.length) return null;
			resolving.add(trimmed);
			try {
				return typeIn(
					substituteTemplates(
						qualifyFrom(genericType.type, genericType.filename, 0),
						templates,
						given
					)
				);
			} finally {
				resolving.delete(trimmed);
			}
		}
		const genericAlias =
			aliasCall === null ||
			isResolving(aliasCall[1]) ||
			/^(?:Array|Map|Set|Record|Readonly\w*|Partial|Omit|NonNullable|ReturnType|Iterable)$/.test(
				aliasCall[1]
			)
				? null
				: types.aliasOf(aliasCall[1], filename);
		if (genericAlias !== null) {
			const chosen = /\?\s*([A-Za-z_$][\w$]*(?:<[^]*>)?)\s*:\s*never\s*$/.exec(
				genericAlias.type
			);
			const aliased = chosen === null ? genericAlias.type : chosen[1];
			const called = /** @type {RegExpExecArray} */ (aliasCall)[1];
			if (BRANDED.test(aliased) || chosen !== null) {
				resolving.add(called);
				try {
					return typeIn(aliased);
				} finally {
					resolving.delete(called);
				}
			}
		}
		// `typeof C` of a class: the class as a value, which `new` makes a `C` of.
		const classValue = /^typeof\s+([A-Za-z_$][\w$]*)$/.exec(trimmed);
		if (classValue !== null && classes.has(classValue[1])) {
			return `typeof ${classValue[1]}`;
		}
		// A bigint is held as its digits, as a literal writes them.
		if (trimmed === "bigint") return "string";
		// `InstanceType<typeof C>` of a class: a `C`.
		const instance = /^InstanceType<\s*typeof\s+([A-Za-z_$][\w$]*)\s*>$/.exec(
			trimmed
		);
		if (instance !== null) return typeIn(instance[1]);
		// `import("./file").T`: named here, as an `@import` of it would.
		const foreign =
			/^import\(\s*["']([^"']+)["']\s*\)(?:\.([A-Za-z_$][\w$]*))?$/.exec(
				trimmed
			);
		if (foreign !== null) {
			const local = types.importedAs(
				foreign[2] || "default",
				foreign[1],
				filename
			);
			return /^[\w$]+$/.test(local) && local !== "default"
				? typeIn(local)
				: null;
		}
		// `(T)`: the type in parentheses, as `(string | undefined)[]` writes one.
		if (wrapped(trimmed)) return typeIn(trimmed.slice(1, -1));
		const members = unionMembers(trimmed);
		// A function or an array, as acorn's `onToken`: one 64-bit value, as a function value is.
		if (members.length === 2) {
			const [first, second] = members.map(typeIn);
			for (const [list, fn] of [
				[first, second],
				[second, first]
			]) {
				if (
					list !== null &&
					fn !== null &&
					listElement(list) !== null &&
					functionOf(fn) !== null
				) {
					return `${list} | (${fn})`;
				}
			}
		}
		// `boolean | C`: one pointer, `true` and `false` values no instance is at.
		const objects = members.filter((member) => member !== "boolean");
		if (
			members.length === 2 &&
			objects.length === 1 &&
			classes.has(objects[0])
		) {
			return `bool | ${objects[0]}`;
		}
		// Numbers and one string, `3 | 5 | "latest"`: an `f64`, the string its own NaN.
		const strings = members.filter((member) => /^"[^"\\]*"$/.test(member));
		// A boolean and one string, `boolean | "never"`: a `bool` whose string is 3.
		if (
			strings.length === 1 &&
			members.length === 2 &&
			members.includes("boolean")
		) {
			return `bool | ${strings[0]}`;
		}
		if (
			strings.length > 0 &&
			strings.length < members.length &&
			new Set(strings).size === 1 &&
			members.every(
				(member) =>
					strings.includes(member) ||
					/^-?\d+(?:\.\d+)?$/.test(member) ||
					member === "number" ||
					DOUBLES.has(String(typeIn(member)))
			)
		) {
			return `f64 | ${strings[0]}`;
		}
		// A string with a number, a boolean or one record, `string | number |
		// bigint | R`: one NaN-boxed double, as an engine holds a JavaScript
		// value; a bigint is held as its digits.
		if (members.length > 1 && strings.length === 0 && !isResolving(trimmed)) {
			resolving.add(trimmed);
			try {
				// A `RegExp` value compiled code never builds: never held.
				const present = members.filter(
					(member) =>
						member !== "null" &&
						member !== "undefined" &&
						member !== "RegExp" &&
						member !== "boolean"
				);
				const bool = members.includes("boolean") ? " | bool" : "";
				const absent = present.length < members.length ? " | undefined" : "";
				const read = present.map((member) =>
					member === "bigint" ? "string" : typeIn(member)
				);
				const pointers = [
					...new Set(
						read.filter(
							(type) =>
								type !== null &&
								(type.startsWith("record#") || classes.has(type))
						)
					)
				];
				if (
					!read.includes(null) &&
					// `boolean | string` too, as acorn's `forInit` is, and `string | R`.
					(bool !== "" ||
						(pointers.length === 1 &&
							String(pointers[0]).startsWith("record#")) ||
						read.some((type) =>
							NUMBER_TYPES.has(/** @type {string} */ (type))
						)) &&
					read.includes("string") &&
					pointers.length <= 1 &&
					read.every(
						(type) =>
							type === "string" ||
							pointers.includes(/** @type {string} */ (type)) ||
							NUMBER_TYPES.has(/** @type {string} */ (type))
					)
				) {
					return pointers.length === 0
						? `f64 | string${bool}${absent}`
						: `f64 | string${bool} | ${pointers[0]}${absent}`;
				}
			} finally {
				resolving.delete(trimmed);
			}
		}
		// `Variable | Label | null` of classes: one pointer to an instance of any. A
		// member of an object type or of none the compiler reads is left out, as a
		// value of it is refused wherever it would go in.
		const present = members.filter(
			(member) => member !== "null" && member !== "undefined"
		);
		if (present.length > 1 && present.every((name) => NAMED.test(name))) {
			const read = present.map(typeIn);
			const held = read.flatMap((type) =>
				type === null || !classes.has(type) || type.startsWith("record#")
					? []
					: UNION_CLASSES.get(type) || [type]
			);
			if (
				held.length > 0 &&
				read.every(
					(type) => type === null || classes.has(type) || hosts.has(type)
				)
			) {
				const union = new Set(held).size === 1 ? held[0] : addUnion(held);
				const absent = ["null", "undefined"].filter((nothing) =>
					members.includes(nothing)
				);
				return [union, ...absent].join(" | ");
			}
		}
		// `A | B` of names for one type, as the CSS parser's node kinds name a `number`.
		if (
			members.length > 1 &&
			members.every((member) => member !== "undefined" && member !== "null")
		) {
			const first = typeIn(members[0]);
			if (
				first !== null &&
				members.every((member, i) => i === 0 || typeIn(member) === first)
			) {
				return first;
			}
		}
		// `NonNullable<T>` and `Exclude<T, undefined>`: `T` without its `undefined` or `null`.
		const nonNull =
			/^NonNullable<(.+)>$/.exec(trimmed) ||
			/^Exclude<(.+),\s*(?:undefined|null)\s*>$/.exec(trimmed);
		if (nonNull !== null) {
			const type = typeIn(nonNull[1]);
			return optionalBase(type) || type;
		}
		// `Options["key"]`: the type of that property.
		const indexed = /^([A-Za-z_$][\w$]*)\[\s*(["'])([^"']+)\2\s*\]$/.exec(
			trimmed
		);
		if (indexed !== null) {
			const property = types.propertyType(indexed[1], indexed[3], filename);
			if (property !== null) return typeIn(property);
			// A field an intersection writes, `Node & { value: T }["value"]`.
			const alias = types.aliasOf(indexed[1], filename);
			const added = /&\s*\{([^]*)\}\s*$/.exec(alias === null ? "" : alias.type);
			for (const member of added === null
				? []
				: recordMembers(added[1].replace(/\n\s*\*/g, "\n"))) {
				const field =
					/^(?:readonly\s+)?([A-Za-z_$][\w$]*)(\??)\s*:\s*([^]+)$/.exec(member);
				if (field !== null && field[1] === indexed[3]) {
					const written = qualifyFrom(
						field[3],
						/** @type {{ filename: string }} */ (alias).filename,
						0
					);
					return typeIn(
						field[2] === "?" ? `(${written}) | undefined` : written
					);
				}
			}
			return null;
		}
		// `ReturnType<typeof f>`: what a function of the file returns.
		const returned = /^ReturnType<typeof\s+([A-Za-z_$][\w$]*)>$/.exec(trimmed);
		if (returned !== null) {
			const called = signatures.get(returned[1]);
			return called === undefined ? null : called.returns;
		}
		// `A | B` of one layout's members: that layout.
		if (/^[A-Za-z_$][\w$]*(?:\s*\|\s*[A-Za-z_$][\w$]*)+$/.test(trimmed)) {
			const owners = new Set(
				trimmed
					.split("|")
					.map((member) => types.layoutOwner(member.trim(), filename))
			);
			const [owner] = owners;
			if (owners.size === 1 && owner !== null) return typeIn(owner);
		}
		// `C & { pos: number }` of a class: `C` with those fields too, absent until set,
		// as acorn adds `pos` and `raisedAt` to the `SyntaxError` it throws; or
		// `C & Fields`, a typedef of those fields.
		const fieldsNamed = /^([A-Za-z_$][\w$]*)\s*&\s*([A-Za-z_$][\w$]*)$/.exec(
			trimmed
		);
		const fieldsText =
			fieldsNamed === null
				? ""
				: (types.recordType(fieldsNamed[2], filename) || "")
						.replace(/\n\s*\*/g, "\n")
						.trim();
		const widened = /^([A-Za-z_$][\w$]*)\s*&\s*\{([^]*)\}$/.exec(
			fieldsNamed !== null && fieldsText.startsWith("{")
				? `${fieldsNamed[1]} & ${fieldsText}`
				: trimmed
		);
		if (
			widened !== null &&
			classes.has(widened[1]) &&
			!typedefProperties.has(widened[1])
		) {
			const fields = /** @type {Map<string, string | null>} */ (
				classes.get(widened[1])
			);
			for (const member of recordMembers(widened[2])) {
				const field =
					/^(?:readonly\s+)?([A-Za-z_$][\w$]*)\??\s*:\s*([^]+)$/.exec(member);
				if (field === null || fields.has(field[1])) continue;
				const type = typeIn(`(${field[2]}) | undefined`);
				fields.set(field[1], type);
				let added = widenedFields.get(widened[1]);
				if (added === undefined) {
					added = new Map();
					widenedFields.set(widened[1], added);
				}
				added.set(field[1], type);
			}
			return widened[1];
		}
		// `A & { p?: undefined }`: `A`, whose `p` reads as `undefined` either way.
		const narrowed = /^([A-Za-z_$][\w$]*)\s*&\s*\{([^]*)\}$/.exec(trimmed);
		if (narrowed !== null && narrows(hostTypes.get(narrowed[1]), narrowed[2])) {
			return typeIn(narrowed[1]);
		}
		// `Omit<A, "k">`, `Partial<A>` or either `& { … }`: a record of `A`'s fields,
		// one of no type the compiler reads left out, as a class's is.
		const derived =
			/^(?:(Omit|Partial|Required)<\s*([A-Za-z_$][\w$]*)\s*(?:,\s*([^<>]+))?>|([A-Za-z_$][\w$]*))\s*(?:&\s*\{([^]*)\})?$/.exec(
				trimmed
			);
		// `Partial<R>` of a record already read: that record, whose fields stay as they are.
		if (
			derived !== null &&
			derived[1] === "Partial" &&
			derived[3] === undefined &&
			derived[5] === undefined &&
			familyProperties(derived[2]) === undefined
		) {
			const record = typeIn(derived[2]);
			if (record !== null && record.startsWith("record#")) return record;
		}
		const base =
			derived === null
				? undefined
				: familyProperties(derived[2] || derived[4]) ||
					(derived[1] === undefined ? undefined : writtenFields(derived[2]));
		if (
			derived !== null &&
			base !== undefined &&
			(derived[1] !== undefined || derived[5] !== undefined) &&
			(derived[1] !== "Partial" || derived[3] === undefined)
		) {
			const omitted = new Set(
				derived[3] === undefined
					? []
					: unionMembers(derived[3].trim()).map((key) =>
							key.trim().replace(/^["']|["']$/g, "")
						)
			);
			/** @type {Map<string, string | null>} */
			const fields = new Map();
			/**
			 * @param {string} name a field
			 * @param {string} written its type as written
			 * @param {boolean} optional whether it may be left out
			 */
			const addField = (name, written, optional) => {
				fields.set(
					name,
					typeIn(optional ? `(${written}) | undefined` : written)
				);
			};
			for (const [name, written] of base) {
				if (omitted.has(name)) continue;
				const left = written.trimEnd().endsWith("=");
				addField(
					name,
					left ? written.trim().slice(0, -1) : written,
					derived[1] === "Partial" || (left && derived[1] !== "Required")
				);
			}
			for (const member of derived[5] === undefined
				? []
				: recordMembers(derived[5])) {
				const field =
					/^(?:readonly\s+)?([A-Za-z_$][\w$]*)(\??)\s*:\s*([^]+)$/.exec(member);
				if (field === null) return null;
				addField(field[1], field[3], field[2] === "?");
			}
			const named = derived[2] || derived[4];
			return isFamily(named)
				? familyRecord(named, fields, form)
				: addRecord(/** @type {[string, string][]} */ ([...fields]));
		}
		// `{ a: T, b?: U }`: a record, compiled as a class of those fields.
		if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
			/** @type {[string, string][]} */
			const fields = [];
			for (const member of recordMembers(trimmed.slice(1, -1))) {
				// A key may be a number, `5: T`, or quoted, `"5module": T`.
				const field = RECORD_FIELD_REGEXP.exec(member);
				if (field === null) return null;
				// A field of no type the compiler reads is left out, as a class's is:
				// refused where it is read, and a literal writes it only `undefined`.
				const type = typeIn(
					field[3] === "?" ? `(${field[4]}) | undefined` : field[4]
				);
				fields.push([
					field[1] === undefined ? field[2] : field[1],
					/** @type {string} */ (type)
				]);
			}
			return addRecord(fields);
		}
		if (
			classes.has(trimmed) ||
			hostTypes.has(trimmed) ||
			hosts.has(trimmed) ||
			trimmed === MATCH
		) {
			return trimmed;
		}
		// A host's type of a file this one does not require, told by its own shape.
		if (/^[A-Za-z_$][\w$]*$/.test(trimmed) && !typedefProperties.has(trimmed)) {
			const found = types.typedefProperties(trimmed, filename);
			if (
				found !== null &&
				found.filename !== filename &&
				isHostType(found.properties) &&
				!isFamily(trimmed)
			) {
				hosts.set(trimmed, new Map());
				return trimmed;
			}
		}
		// `@import { C }` of a class of a file this one does not require.
		const named = /^[A-Za-z_$][\w$]*$/.test(trimmed)
			? types.classOf(trimmed, filename)
			: null;
		if (named !== null) return nameClass(named);
		// `(name: A, other: B) => R`, its names dropped: `(A, B) => R`.
		const functionWritten = functionType(trimmed);
		if (functionWritten !== null) {
			const parameters = functionWritten.parameters.map(typeIn);
			const returns =
				functionWritten.returns === "void"
					? "void"
					: typeIn(functionWritten.returns);
			return parameters.includes(null) || returns === null
				? null
				: `(${parameters.join(", ")}) => ${returns}`;
		}
		// `T | undefined` of something owned: a pointer that may be null, Rust's `Option<Box<T>>`.
		const optional = /^(.+?)\s*\|\s*(undefined|null)$/.exec(trimmed);
		if (optional !== null) {
			const base = typeIn(optional[1]);
			// `bool | C` holds `undefined` already, as no pointer.
			if (boolClassOf(base) !== null) return base;
			// A template that stands for `U | undefined` gives `T | undefined` nothing more.
			if (
				optionalBase(base) !== null &&
				String(base).endsWith(` | ${optional[2]}`)
			) {
				return base;
			}
			// `T | null | undefined`: one value holding both kinds of nothing alike.
			if (
				base !== null &&
				optional[2] === "undefined" &&
				base.endsWith(" | null") &&
				!base.endsWith(" | null | undefined")
			) {
				return `${base} | undefined`;
			}
			// A boxed value holds `undefined` as a NaN of its own.
			if (boxedOf(base) !== null) return `${base} | undefined`;
			if (boxedOf(optionalBase(base)) !== null) return base;
			// Or of a string, boolean or number but a 64-bit integer, which has no spare value.
			return base !== null &&
				(classes.has(base) ||
					hosts.has(base) ||
					base === MATCH ||
					ARRAY_ELEMENTS.has(base) ||
					listElement(base) !== null ||
					mapTypes(base) !== null ||
					setElement(base) !== null ||
					base === "string" ||
					base === "bool" ||
					unionLiteralOf(base) !== null ||
					arrayOrFunctionOf(base) !== null ||
					(NUMBER_TYPES.has(base) && !BIG_INTEGERS.has(base)))
				? `${base} | ${optional[2]}`
				: base !== null && functionOf(base) !== null
					? // A function value that may be absent, Rust's `Option<Box<dyn Fn>>`.
						`(${base}) | ${optional[2]}`
					: null;
		}
		// A `Record<K, V>` is a dictionary: a `Map`, read and written by its keys.
		const generic = /^(Map|Set|Record)<(.+)>$/.exec(trimmed);
		if (generic !== null) {
			const parts = typeArguments(generic[2]).map((part, i) => {
				// A key or element `RawPointer<T>`: the address of what another owns.
				const raw =
					i === 0 && generic[1] !== "Record" ? rawTargetOf(part.trim()) : null;
				if (raw === null) return typeIn(part);
				const pointed = typeIn(raw);
				return pointed !== null && classes.has(pointed)
					? `RawPointer<${pointed}>`
					: null;
			});
			if (parts.includes(null)) return null;
			if (generic[1] === "Set") {
				return parts.length === 1 ? `Set<${parts[0]}>` : null;
			}
			return parts.length === 2 ? `Map<${parts[0]}, ${parts[1]}>` : null;
		}
		// `T[]` and `Array<T>` are one type, written the second way; an
		// `Iterable<T>` is read as the array a caller passes.
		const list =
			/^(?:Array|Iterable)<(.+)>$/.exec(trimmed) || /^(.+)\[\]$/.exec(trimmed);
		if (list !== null && !isTuple(trimmed)) {
			const element = typeIn(list[1]);
			return element === null ? null : `Array<${element}>`;
		}
		// `[A, B]`: a tuple, a record of fields `0`, `1`, … as Rust's `(A, B)`.
		if (isTuple(trimmed)) {
			const parts = recordMembers(trimmed.slice(1, -1)).map(typeIn);
			if (parts.includes(null)) return null;
			return addRecord(
				parts.map((type, i) => [String(i), /** @type {string} */ (type)])
			);
		}
		// Numbers and a union of numbers and one string, `EcmaVersion | number`:
		// that union, every number held as it holds its own.
		const parts = unionMembers(trimmed);
		if (parts.length > 1 && !isResolving(trimmed)) {
			resolving.add(trimmed);
			try {
				const read = parts.map((part) => typeIn(part));
				const literal = read.find(
					(type) => type !== null && floatLiteralOf(type) !== null
				);
				if (
					literal !== undefined &&
					read.every(
						(type) =>
							type === literal || (type !== null && NUMBER_TYPES.has(type))
					)
				) {
					return literal;
				}
			} finally {
				resolving.delete(trimmed);
			}
		}
		// A name for numbers and one string is that union, not the number it would read as.
		const union =
			isResolving(trimmed) || !/^[A-Za-z_$][\w$]*$/.test(trimmed)
				? null
				: types.aliasOf(trimmed, filename);
		if (
			union !== null &&
			union.type.includes('"') &&
			unionMembers(union.type).length > 1
		) {
			resolving.add(trimmed);
			try {
				const read = typeIn(union.type);
				if (read !== null && unionLiteralOf(read) !== null) return read;
			} finally {
				resolving.delete(trimmed);
			}
		}
		const value = valueType(written, filename);
		if (value !== null || isResolving(trimmed)) return value;
		// `@typedef {SyntaxPath} HtmlPath`: the type it names.
		const alias = types.aliasOf(trimmed, filename);
		if (alias !== null && types.layoutUnion(trimmed, filename) === null) {
			resolving.add(trimmed);
			try {
				formName = trimmed;
				return typeIn(qualifyFrom(alias.type, alias.filename, 0));
			} finally {
				resolving.delete(trimmed);
			}
		}
		// A member of a union of object types compiles as the union's layout.
		const owner = types.layoutOwner(trimmed, filename);
		if (owner !== null) return typeIn(owner);
		const layout = types.layoutUnion(trimmed, filename);
		if (layout !== null) return layoutOf(layout.members, layout.filename);
		// A `@typedef` of an object type: the record it is, unless it names itself.
		const record = types.recordType(trimmed, filename);
		if (record === null) {
			// A class's `@template {Module} TModule` is its bound, as a function's is.
			const bound = templateBounds.get(trimmed);
			if (bound === undefined || types.declarationOf(trimmed, filename)) {
				return null;
			}
			resolving.add(trimmed);
			try {
				return typeIn(bound);
			} finally {
				resolving.delete(trimmed);
			}
		}
		resolving.add(trimmed);
		try {
			// Its fields are written in the file declaring it, with that file's names.
			const declared = types.lookup(trimmed, filename);
			const made = typeIn(
				declared === null ? record : qualifyFrom(record, declared.filename, 0)
			);
			return made === null
				? null
				: withCells(made, types.cellFields(trimmed, filename));
		} finally {
			resolving.delete(trimmed);
		}
	};

	/**
	 * @param {string} record a record's class
	 * @param {Set<string>} cells the fields a `@typedef` marks `Cell<T>`
	 * @returns {string[]} those it has, of a type the compiler reads
	 */
	const valueCells = (record, cells) => {
		const fields = /** @type {Map<string, string | null>} */ (
			classes.get(record)
		);
		return [...cells].filter((cell) => {
			const type = fields.get(cell);
			return type !== undefined && type !== null;
		});
	};
	/**
	 * @param {string} record a class told by its shape
	 * @param {Set<string>} cells the fields a `@typedef` marks `Cell<T>`
	 * @returns {string} the class of that shape with those cells: another type, as one without them refuses the write
	 */
	const withCells = (record, cells) => {
		const marked = valueCells(record, cells);
		if (marked.length === 0) return record;
		const own = cellRecordName(record, marked);
		const fields = /** @type {Map<string, string | null>} */ (
			classes.get(record)
		);
		if (!classes.has(own)) classes.set(own, new Map(fields));
		return own;
	};
	// Each `@typedef` being read as a record: one naming itself is no record.
	/** @type {Set<string>} */
	const resolving = new Set();

	/**
	 * A union of object types as one layout of every member's fields, as the one
	 * object a program passes for any of them holds them all: two numbers meet
	 * as `number`, and one a member may leave out is there all the same.
	 * @param {string[]} members the union's object types, by name
	 * @param {string} where the file declaring them
	 * @returns {string | null} the record it compiles as
	 */
	const layoutOf = (members, where) => {
		/** @type {Map<string, string>} */
		const fields = new Map();
		for (const member of members) {
			const record = /** @type {string} */ (types.recordType(member, where));
			for (const written of recordMembers(record.slice(1, -1))) {
				// Always a match: a member it cannot read gives no type, so no layout.
				const [, named, fieldType] = /** @type {RegExpExecArray} */ (
					/^(?:readonly\s+)?([^:?]*)\??\s*:?\s*([^]*)$/.exec(written)
				);
				const name = named.trim();
				const type = typeIn(fieldType);
				if (type === null) return null;
				const known = fields.get(name);
				if (known === undefined || known === type) {
					fields.set(name, type);
				} else if (NUMBER_TYPES.has(known) && NUMBER_TYPES.has(type)) {
					fields.set(name, "f64");
				} else {
					return null;
				}
			}
		}
		const layout = withCells(
			addRecord([...fields]),
			new Set(members.flatMap((member) => [...types.cellFields(member, where)]))
		);
		LAYOUTS.add(layout);
		return layout;
	};

	/**
	 * @param {string | null} type a type a host gives
	 * @returns {boolean} whether its values are the same on both sides
	 */
	const crossesHost = (type) => {
		if (type === null) return true;
		const base = optionalBase(type) || type;
		const list = listElement(base);
		if (list !== null) return isLentItem(list) || classes.has(list);
		const boxed = boxedOf(base);
		// A record in a boxed value has no JavaScript value.
		if (boxed !== null) return boxed.pointer === null;
		// A table, a typed array or a record of the host's has no form here.
		return (
			NUMBER_TYPES.has(base) ||
			base === "string" ||
			base === "bool" ||
			base === "void" ||
			unionLiteralOf(type) !== null ||
			unionLiteralOf(base) !== null ||
			boolClassOf(base) !== null ||
			(classes.has(base) && !base.includes("#")) ||
			hostTypes.has(base)
		);
	};

	/**
	 * @param {string | null} type what a host's function returns
	 * @returns {string | null} it, `null` where no value of it crosses
	 */
	const hostReturn = (type) =>
		crossesHost(type) || optionalBase(type) !== null ? type : null;

	/**
	 * @param {string} typeName an object type a host passes in
	 * @param {string} property one of its properties
	 * @returns {HostMember | null} what code reads it as, recorded for the compiler; `null` when it has no such property
	 */
	const hostMember = (typeName, property) => {
		const written = /** @type {Map<string, string>} */ (
			hostTypes.get(typeName)
		).get(property);
		if (written === undefined) return null;
		const optional = written.trim().replace(/[=]$/, "");
		// A function or an array, `onToken`: read as the union, called as its function.
		const either = arrayOrFunctionOf(typeIn(optional));
		if (either !== null) {
			const called = /** @type {{ parameters: string[], returns: string }} */ (
				functionType(either.fn)
			);
			/** @type {HostMember} */
			const member = {
				type: `${typeIn(optional)}${optional !== written.trim() ? " | undefined" : ""}`,
				parameters: called.parameters,
				returns: called.returns
			};
			/** @type {Map<string, HostMember>} */ (hosts.get(typeName)).set(
				property,
				member
			);
			return member;
		}
		// `((text: string) => string) | null` is a function that may be left out too.
		const fn = functionType(
			optional.startsWith("((")
				? optional.replace(/\)(?:\s*\|\s*(?:null|undefined))+$/, ")")
				: optional
		);
		const type = fn === null ? typeIn(optional) : null;
		// A number the host may leave out would be `undefined`, which no number type holds.
		const leftOut =
			optional !== written.trim() &&
			type !== null &&
			(SMALL_INTEGERS.has(type) ||
				BIG_INTEGERS.has(type) ||
				type === "f32" ||
				type === "f64");
		// A string, boolean or array the host may leave out is `undefined` there,
		// Rust's `Option<T>`.
		const held =
			(type === "string" ||
				type === "bool" ||
				(type !== null &&
					optionalBase(type) === null &&
					(hostTypes.has(type) ||
						classes.has(type) ||
						boxedOf(type) !== null)) ||
				(type !== null &&
					(unionLiteralOf(type) !== null || listElement(type) !== null))) &&
			optional !== written.trim()
				? optionalOf(type)
				: type;
		/** @type {HostMember} */
		const member =
			fn === null
				? {
						// One that may be left out stops the program where the host gives it.
						type:
							leftOut ||
							(!crossesHost(held) &&
								optional === written.trim() &&
								optionalBase(held) === null)
								? null
								: held,
						parameters: null,
						returns: null
					}
				: {
						type: null,
						parameters: fn.parameters.map(typeIn),
						returns: hostReturn(typeIn(fn.returns))
					};
		// Every `@typedef {object}` has its map from the start.
		/** @type {Map<string, HostMember>} */ (hosts.get(typeName)).set(
			property,
			member
		);
		return member;
	};

	/**
	 * @param {Rule} rule the broken rule
	 * @param {number} start where
	 * @param {string} message what is wrong
	 */
	const report = (rule, start, message) => {
		const { line, column } = locations.get(start);
		problems.push({ rule, line, column: column + 1, message });
	};

	/**
	 * A boolean left out is `undefined`, told from `false` only by `===` or `!==`.
	 * @param {JavascriptPath} site the path
	 * @param {number} fn a function node
	 * @param {string} name a parameter's name
	 * @returns {boolean} whether its body compares the parameter with `false` or `undefined`
	 */
	const seesAbsence = (site, fn, name) => {
		const escaped = name.replace(/\$/g, "\\$");
		return new RegExp(
			`(?<![\\w$.])${escaped}\\s*[!=]==\\s*(?:false|undefined)\\b|\\b(?:false|undefined)\\s*[!=]==\\s*${escaped}(?![\\w$])`
		).test(code.slice(site.start(fn), site.end(fn)));
	};

	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} fn a function node
	 * @param {string} written its JSDoc
	 * @param {string | null=} className the class whose method it is
	 * @returns {{ names: string[], signature: Signature }} its parameters' names and its signature
	 */
	const signatureOf = (site, fn, written, className = null) => {
		// A template with a default, `@template [T=Node]`, is that default; one
		// with only a bound, `@template {Node | null} T`, is its bound.
		const defaulted = [
			...written.matchAll(/@template\s+\[([A-Za-z_$][\w$]*)=([^\]]+)\]/g),
			...[
				...written.matchAll(
					/@template\s+\{([^{}]+)\}\s+([A-Za-z_$][\w$]*)[ \t]*(?:\n|\*\/|$)/g
				)
			].map((found) => [found[0], found[2], found[1]])
		];
		const doc = withFunctionTags(
			defaulted.length === 0
				? written
				: substituteTemplates(
						written,
						defaulted.map((found) => found[1]),
						defaulted.map((found) => found[2])
					),
			site,
			fn,
			filename
		);
		/** @type {string[]} */
		const names = [];
		/** @type {(string | null)[]} */
		const parameters = [];
		/** @type {boolean[]} */
		const made = [];
		const count = site.fieldCount(Field.params, fn);
		// The name each `@param` tag writes, one taken apart among them.
		const tagged = taggedNames(doc);
		let rest = false;
		for (let i = 0; i < count; i++) {
			const written = site.field(i, Field.params, fn);
			rest = site.type(written) === NodeType.RestElement;
			// A parameter with a default is typed as its name is; `...values`, as an array of `@param {...T}`.
			const parameter =
				site.type(written) === NodeType.AssignmentPattern
					? site.field(0, Field.left, written)
					: rest
						? site.field(0, Field.argument, written)
						: written;
			const name =
				site.type(parameter) === NodeType.Identifier
					? site.name(parameter)
					: "";
			names.push(name);
			if (name !== "" || tagged.length !== count) tagged[i] = name;
			const declared = tagged[i] ? writtenParameterType(doc, tagged[i]) : null;
			// A number, function or `T | null` `{T=}` with no default, or `= undefined`,
			// is a `T` a call may leave out: `T | undefined`.
			const leftOut =
				site.type(written) !== NodeType.AssignmentPattern ||
				(site.type(site.field(0, Field.right, written)) ===
					NodeType.Identifier &&
					site.name(site.field(0, Field.right, written)) === "undefined");
			const type =
				declared === null
					? null
					: declared.endsWith("=") &&
						  leftOut &&
						  (NUMBER_TYPE_NAMES.test(declared.slice(0, -1)) ||
								NUMBER_TYPE_NAMES.test(typeIn(declared.slice(0, -1)) || "") ||
								(typeIn(declared.slice(0, -1)) || "").endsWith(" | null") ||
								functionType(declared.slice(0, -1)) !== null ||
								functionType(typeIn(declared.slice(0, -1)) || "") !== null ||
								String(typeIn(declared.slice(0, -1))).startsWith("record#") ||
								classes.has(String(typeIn(declared.slice(0, -1)))) ||
								(declared === "boolean=" && seesAbsence(site, fn, name)))
						? `(${declared.slice(0, -1)}) | undefined`
						: declared.replace(/[=]$/, "");
			const read =
				type === null
					? null
					: rest
						? type.startsWith("...")
							? typeIn(`Array<${type.slice(3)}>`)
							: null
						: typeIn(type);
			// `count = list.length` or `quote = "'"`: made in the callee where a call
			// leaves it out, so what a call passes may be absent.
			const fallback =
				site.type(written) === NodeType.AssignmentPattern
					? site.field(0, Field.right, written)
					: 0;
			const isMade =
				fallback !== 0 &&
				isValueType(read) &&
				!leftOut &&
				(site.type(fallback) !== NodeType.Literal ||
					typeof site.value(fallback) === "string");
			if (isMade) made[i] = true;
			parameters.push(
				!isMade
					? read
					: // One that may be `null` too would hold two kinds of nothing alike.
						optionalBase(read) !== null ||
						  BIG_INTEGERS.has(/** @type {string} */ (read))
						? null
						: optionalOf(/** @type {string} */ (read))
			);
		}
		const body = site.field(0, Field.body, fn);
		const lendsThis =
			site.type(body) === NodeType.BlockStatement && returnsThis(site, body);
		const given = types.tagType(doc, "returns") || types.tagType(doc, "return");
		// `@returns {this}` of a method that lends itself back: Rust's `&Self`.
		const returns = typeIn(given === "this" && lendsThis ? className : given);
		/** @type {Map<string, string>} */
		const marked = new Map();
		/** @type {Map<string, string>} */
		const lifetimes = new Map();
		for (const { kind, name, lifetime } of namedMarkers(doc)) {
			marked.set(name, kind);
			if (lifetime !== null && lifetime !== STATIC_LIFETIME) {
				lifetimes.set(name, lifetime);
			}
		}
		const guard = /^\s*(?:asserts\s+)?([A-Za-z_$][\w$]*)\s+is\s/.exec(
			String(given)
		);
		const guarded = guard === null ? null : guard[1];
		/** @type {ParameterMode[]} */
		const modes = names.map((_, i) => {
			const mode = marked.get(tagged[i]);
			if (mode === "borrow" || mode === "borrowMut") return mode;
			// `@returns {value is T}` tells the caller of a value it still has: lent,
			// as Rust's `fn is_t(value: &V) -> bool`.
			if (mode === undefined && guarded === tagged[i]) return "borrow";
			return "move";
		});
		const required = rest ? names.length - 1 : requiredCount(doc, names);
		// A record that may be left out is Rust's `Option<T>`, `None` when it is.
		for (let i = required; i < parameters.length; i++) {
			const type = parameters[i];
			if (type !== null && RECORD_SHAPES.has(type)) {
				parameters[i] = `${type} | undefined`;
			}
		}
		/** @type {(number | boolean | undefined)[]} */
		const defaults = [];
		for (let i = 0; i < count; i++) {
			const written = site.field(i, Field.params, fn);
			const value =
				site.type(written) === NodeType.AssignmentPattern
					? site.field(0, Field.right, written)
					: 0;
			const literal =
				value !== 0 && site.type(value) === NodeType.Literal
					? site.value(value)
					: undefined;
			defaults.push(
				typeof literal === "number" || typeof literal === "boolean"
					? literal
					: undefined
			);
		}
		const diverges = String(types.tagType(doc, "returns")).trim() === "never";
		const returned = /@returns?\s*(?=\{)/.exec(doc);
		const returnedType =
			returned === null
				? null
				: doc.slice(
						returned.index + returned[0].length + 1,
						types.tagEnd(doc, returned[0].trim().slice(1)) - 1
					);
		const returnsLifetime =
			returnedType === null ? null : lifetimeOf(returnedType);
		const lendsShared =
			returnedType !== null && /^\s*\(?\s*Borrowed\s*</.test(returnedType);
		const keeps = parameters.map((type, i) =>
			names[i] !== "" && type !== null && functionOf(unwrapped(type)) !== null
				? keptUses(site, fn, names[i], className)
				: undefined
		);
		return {
			names,
			signature: {
				parameters,
				returns,
				modes,
				mutatesThis: marked.get("this") === "borrowMut",
				drops: false,
				required,
				...(rest && { rest }),
				...(made.length > 0 && { made }),
				...(lendsThis && { lendsThis }),
				...(lendsShared && { lendsShared }),
				...(lifetimes.size > 0 && {
					outlives: names.map((_, i) => lifetimes.get(tagged[i]) || null)
				}),
				...(returnsLifetime !== null &&
					(returnsLifetime !== STATIC_LIFETIME ||
						/^\s*\(?\s*Owned\s*</.test(String(returnedType))) && {
						returnsLifetime
					}),
				...(names.some((_, i) => marked.get(tagged[i]) === "once") && {
					once: names.map((_, i) => marked.get(tagged[i]) === "once")
				}),
				...(diverges && { diverges }),
				...(keeps.some((kept) => kept !== undefined) && { keeps }),
				...(defaults.some((value) => value !== undefined) && { defaults })
			}
		};
	};

	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} fn a function
	 * @param {string} name a parameter holding a function
	 * @param {string | null} className the class whose method it is
	 * @returns {boolean | KeptBy[] | undefined} whether the function outlives the call: `true` when it is stored or returned, the calls it is passed to, `undefined` when it is only called
	 */
	const keptUses = (site, fn, name, className) => {
		/** @type {Set<string>} */
		const names = new Set([name]);
		/** @type {KeptBy[]} */
		const passed = [];
		let stored = false;
		/**
		 * @param {number} node a node
		 * @returns {boolean} whether one of the names is read in it
		 */
		const reads = (node) => {
			if (site.type(node) === NodeType.Identifier) {
				return names.has(site.name(node));
			}
			for (const child of site.children(node)) if (reads(child)) return true;
			return false;
		};
		/**
		 * @param {number} node an expression, `0` for none
		 * @returns {boolean} whether it gives the function, or a closure calling it
		 */
		const gives = (node) => {
			if (node === 0) return false;
			switch (site.type(node)) {
				case NodeType.Identifier:
					return names.has(site.name(node));
				case NodeType.ArrowFunctionExpression:
				case NodeType.FunctionExpression:
					return reads(node);
				case NodeType.ParenthesizedExpression:
					return gives(site.field(0, Field.expression, node));
				case NodeType.ConditionalExpression:
					return (
						gives(site.field(0, Field.consequent, node)) ||
						gives(site.field(0, Field.alternate, node))
					);
				case NodeType.LogicalExpression:
					return (
						gives(site.field(0, Field.left, node)) ||
						gives(site.field(0, Field.right, node))
					);
				case NodeType.AssignmentExpression:
					return gives(site.field(0, Field.right, node));
				default:
					return false;
			}
		};
		/**
		 * @param {number} node a call or `new`
		 * @returns {(() => Signature | undefined) | null} what it calls, `null` for a collection's method that keeps what it is given
		 */
		const calledBy = (node) => {
			const callee = site.field(0, Field.callee, node);
			if (site.type(callee) === NodeType.Super) {
				return () =>
					methodOf(parents.get(String(className)) || "", "constructor");
			}
			if (site.type(callee) === NodeType.Identifier) {
				const called = site.name(callee);
				return site.type(node) === NodeType.NewExpression
					? () => methodOf(called, "constructor")
					: () => signatures.get(called);
			}
			if (
				site.type(callee) !== NodeType.MemberExpression ||
				site.flag(Flag.computed, callee)
			) {
				return () => undefined;
			}
			const method = site.name(site.field(0, Field.property, callee));
			if (
				site.type(site.field(0, Field.object, callee)) ===
				NodeType.ThisExpression
			) {
				return () => methodOf(String(className), method);
			}
			return /^(?:push|unshift|set|add)$/.test(method) ? null : () => undefined;
		};
		/** @param {number} node a node */
		const visit = (node) => {
			const type = site.type(node);
			if (type === NodeType.VariableDeclarator) {
				const id = site.field(0, Field.id, node);
				if (
					site.type(id) === NodeType.Identifier &&
					gives(site.field(0, Field.init, node))
				) {
					names.add(site.name(id));
				}
			} else if (type === NodeType.AssignmentExpression) {
				if (gives(site.field(0, Field.right, node))) stored = true;
			} else if (type === NodeType.Property) {
				if (gives(site.field(0, Field.value, node))) stored = true;
			} else if (type === NodeType.ArrayExpression) {
				for (let i = 0; i < site.fieldCount(Field.elements, node); i++) {
					if (gives(site.field(i, Field.elements, node))) stored = true;
				}
			} else if (type === NodeType.ReturnStatement) {
				if (gives(site.field(0, Field.argument, node))) stored = true;
			} else if (type === NodeType.ArrowFunctionExpression) {
				if (gives(site.field(0, Field.body, node))) stored = true;
			} else if (
				type === NodeType.CallExpression ||
				type === NodeType.NewExpression
			) {
				for (let i = 0; i < site.fieldCount(Field.arguments, node); i++) {
					if (!gives(site.field(i, Field.arguments, node))) continue;
					const called = calledBy(node);
					if (called === null) stored = true;
					else passed.push({ called, index: i });
				}
			}
			for (const child of site.children(node)) visit(child);
		};
		visit(fn);
		if (stored) return true;
		return passed.length > 0 ? passed : undefined;
	};

	/**
	 * @param {(site: JavascriptPath, fn: number, name: string, doc: string, thisType: string | null) => void} visit called with each function a file declares, and each class method as `Class.method`
	 */
	const eachFunction = (visit) => {
		new JavascriptSourceProcessor()
			.use({
				[NodeType.ClassDeclaration]: (site) => {
					const id = site.field(0, Field.id, site.node);
					if (id === 0) return;
					const className = implementedClass(site.name(id)) || site.name(id);
					const body = site.field(0, Field.body, site.node);
					const count = site.fieldCount(Field.body, body);
					for (let i = 0; i < count; i++) {
						const method = site.field(i, Field.body, body);
						const key = site.field(0, Field.key, method);
						if (
							site.type(method) !== NodeType.MethodDefinition ||
							site.flag(Flag.static, method) ||
							site.type(key) !== NodeType.Identifier
						) {
							continue;
						}
						visit(
							site,
							site.field(0, Field.value, method),
							`${className}.${accessorPrefix(site, method)}${site.name(key)}`,
							docBefore(code, comments, site.start(method)),
							className
						);
					}
				},
				// A function inside another is a closure, checked with it.
				[NodeType.FunctionDeclaration]: (site) => {
					if (
						site.type(/** @type {number} */ (site.parent)) !== NodeType.Program
					) {
						return;
					}
					const id = site.field(0, Field.id, site.node);
					const doc = docBefore(code, comments, site.start());
					// `@this {C}`: a function called with `call`, its `this` a `C`.
					const self = types.tagType(doc, "this");
					visit(
						site,
						site.node,
						site.name(id),
						doc,
						self !== null && classes.has(self.trim()) ? self.trim() : null
					);
				},
				[NodeType.VariableDeclaration]: (site) => {
					if (
						site.fieldCount(Field.declarations, site.node) !== 1 ||
						site.type(/** @type {number} */ (site.parent)) !== NodeType.Program
					) {
						return;
					}
					const declarator = site.field(0, Field.declarations, site.node);
					const id = site.field(0, Field.id, declarator);
					const init = site.field(0, Field.init, declarator);
					if (
						site.type(id) !== NodeType.Identifier ||
						init === 0 ||
						(site.type(init) !== NodeType.ArrowFunctionExpression &&
							site.type(init) !== NodeType.FunctionExpression)
					) {
						return;
					}
					visit(
						site,
						init,
						site.name(id),
						docBefore(code, comments, site.start()),
						null
					);
				},
				// `modes.initial = (t) => {…}`: a function of a namespace, `modes.initial`.
				[NodeType.ExpressionStatement]: (site) => {
					const exported = exportedFunction(site, site.node);
					if (
						exported !== null &&
						site.type(/** @type {number} */ (site.parent)) === NodeType.Program
					) {
						visit(
							site,
							exported.fn,
							exported.name,
							docBefore(code, comments, site.start()),
							null
						);
						return;
					}
					const found = namespacedFunction(site, site.node);
					if (found === null) return;
					const written = docBefore(code, comments, site.start());
					visit(
						site,
						found.fn,
						found.name,
						written === "" ? `/** @type {${found.type}} */` : written,
						null
					);
					// Typed by its namespace's `F` alone, it borrows what it is given,
					// as a callback written in place does: Rust's `fn(&T)`.
					const signature = signatures.get(found.name);
					if (written === "" && signature !== undefined) {
						signature.modes = signature.modes.map(() => "borrow");
					}
				}
			})
			.process(code, { sourceType: "script" });
	};

	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} statement a statement
	 * @returns {{ name: string, fn: number, type: string } | null} the function it adds to a module-level namespace, a `Record<string, F>`, with its name and `F`
	 */
	const namespacedFunction = (site, statement) => {
		if (
			site.type(statement) !== NodeType.ExpressionStatement ||
			site.type(/** @type {number} */ (site.parent)) !== NodeType.Program
		) {
			return null;
		}
		const assignment = site.field(0, Field.expression, statement);
		if (site.type(assignment) !== NodeType.AssignmentExpression) return null;
		const left = site.field(0, Field.left, assignment);
		const fn = site.field(0, Field.right, assignment);
		if (
			site.type(left) !== NodeType.MemberExpression ||
			site.flag(Flag.computed, left) ||
			site.type(site.field(0, Field.object, left)) !== NodeType.Identifier ||
			!isFunctionNodeAt(site, fn)
		) {
			return null;
		}
		const owner = site.name(site.field(0, Field.object, left));
		const type = namespaceTypes.get(owner);
		return type === undefined
			? null
			: {
					name: `${owner}.${site.name(site.field(0, Field.property, left))}`,
					fn,
					type
				};
	};

	/**
	 * @returns {Map<string, string>} each module-level `Record<string, F>` written `{}`, by name: its `F`
	 */
	const readNamespaces = () => {
		/** @type {Map<string, string>} */
		const found = new Map();
		if (!code.includes("Record<string,")) return found;
		new JavascriptSourceProcessor()
			.use({
				[NodeType.Program]: (site) => {
					const count = site.fieldCount(Field.body, site.node);
					for (let i = 0; i < count; i++) {
						const statement = site.field(i, Field.body, site.node);
						if (site.type(statement) !== NodeType.VariableDeclaration) continue;
						const declarator = site.field(0, Field.declarations, statement);
						const id = site.field(0, Field.id, declarator);
						const init = site.field(0, Field.init, declarator);
						const written = types.tagType(
							docBefore(code, comments, site.start(statement)),
							"type"
						);
						const value =
							written === null
								? null
								: /^Record<string,\s*([^]+)>$/.exec(written.trim());
						if (
							value !== null &&
							site.type(id) === NodeType.Identifier &&
							init !== 0 &&
							site.type(init) === NodeType.ObjectExpression &&
							site.fieldCount(Field.properties, init) === 0 &&
							functionType(value[1]) !== null
						) {
							found.set(site.name(id), value[1]);
						}
					}
				}
			})
			.process(code, { sourceType: "script" });
		return found;
	};
	// Read before any walk: a walk's visitors start none of their own.
	const namespaceTypes = readNamespaces();

	/**
	 * Reads a class's fields from its constructor's `this.field = value`, in
	 * order: typed by a `@type` tag, else by the parameter or literal assigned.
	 * @param {JavascriptPath} site the path
	 * @param {number} fn the constructor
	 * @param {string} className its class
	 * @param {Signature} signature its signature
	 */
	const readFields = (site, fn, className, signature) => {
		// A string is counted and a number copied: neither is a borrow to keep.
		const isLentWhole = (/** @type {string | null} */ type) =>
			type !== null && !isValueType(optionalBase(type) || type);
		const fields = /** @type {Map<string, string | null>} */ (
			classes.get(className)
		);
		const names = parameterNames(site, fn);
		const body = site.field(0, Field.body, fn);
		// Each statement, those an `if` runs among them: a field only some
		// instances get is one that may be `undefined`, as JavaScript reads it.
		/** @type {[number, boolean][]} */
		const statements = [];
		/**
		 * @param {number} node a statement
		 * @param {boolean} conditional whether an `if` runs it
		 */
		const gather = (node, conditional) => {
			if (node === 0) return;
			if (site.type(node) === NodeType.BlockStatement) {
				for (let i = 0; i < site.fieldCount(Field.body, node); i++) {
					gather(site.field(i, Field.body, node), conditional);
				}
			} else if (site.type(node) === NodeType.IfStatement) {
				gather(site.field(0, Field.consequent, node), true);
				gather(site.field(0, Field.alternate, node), true);
			} else {
				statements.push([node, conditional]);
			}
		};
		gather(body, false);
		for (const [statement, conditional] of statements) {
			if (site.type(statement) !== NodeType.ExpressionStatement) continue;
			const assignment = site.field(0, Field.expression, statement);
			if (site.type(assignment) !== NodeType.AssignmentExpression) continue;
			const left = site.field(0, Field.left, assignment);
			const right = site.field(0, Field.right, assignment);
			if (
				site.type(left) !== NodeType.MemberExpression ||
				site.flag(Flag.computed, left) ||
				site.type(site.field(0, Field.object, left)) !== NodeType.ThisExpression
			) {
				continue;
			}
			const field = site.name(site.field(0, Field.property, left));
			if (fields.has(field)) continue;
			const fieldDoc = docBefore(code, comments, site.start(statement));
			// `RawPointer<T>`: a raw pointer to what another owns, never freed by this one.
			if (facts && RAW_FIELD_REGEXP.test(fieldDoc)) {
				facts.rawFields.add(`${className}.${field}`);
			}
			if (facts && CELL_FIELD_REGEXP.test(fieldDoc)) {
				facts.cellFields.add(`${className}.${field}`);
			}
			if (facts && WEAK_FIELD_REGEXP.test(fieldDoc)) {
				facts.weakFields.add(`${className}.${field}`);
			}
			const given =
				site.type(right) === NodeType.Identifier
					? names.indexOf(site.name(right))
					: -1;
			const isLent =
				given !== -1 &&
				signature.outlives !== undefined &&
				signature.outlives[given] !== null &&
				isLentWhole(signature.parameters[given]);
			// `this.hooks = hooks` of a `Borrowed<T, "a">`: the instance borrows it on.
			const marker = typeMarker(fieldDoc);
			if (
				facts &&
				(isLent ||
					((marker === "borrow" || marker === "borrowMut") &&
						typeLifetime(fieldDoc) !== null))
			) {
				facts.borrowFields.add(`${className}.${field}`);
				if (
					marker === "borrowMut" ||
					(marker !== "borrow" &&
						isLent &&
						signature.modes[given] === "borrowMut")
				) {
					facts.mutableBorrowFields.add(`${className}.${field}`);
				}
			}
			let type = typeIn(types.tagType(fieldDoc, "type"));
			if (conditional) {
				if (type !== null && optionalBase(type) !== null) {
					fields.set(field, type);
				}
				continue;
			}
			if (type === null && site.type(right) === NodeType.Identifier) {
				const index = names.indexOf(site.name(right));
				type = index === -1 ? null : signature.parameters[index];
				if (index === -1) {
					constantFields.push([className, field, site.name(right)]);
				}
			}
			if (type === null && site.type(right) === NodeType.NewExpression) {
				const callee = site.field(0, Field.callee, right);
				const name =
					site.type(callee) === NodeType.Identifier ? site.name(callee) : "";
				if (ARRAY_ELEMENTS.has(name) || classes.has(name)) type = name;
			}
			// `Boolean(x)` is a `bool` whatever `x` is.
			if (
				type === null &&
				site.type(right) === NodeType.CallExpression &&
				site.type(site.field(0, Field.callee, right)) === NodeType.Identifier &&
				site.name(site.field(0, Field.callee, right)) === "Boolean"
			) {
				type = "bool";
			}
			if (type === null) {
				const literal = literalOf(site, right);
				type = literal === null ? null : literal.type;
			}
			fields.set(field, type);
		}
	};

	// Each symbol-keyed slot, `/** @satisfies {CompiledAs<symbol, T>} */ const kText = Symbol("text")`,
	// which compiling reads as the field `$kText`: its type, absent at first.
	/** @type {Map<string, string>} */
	const slotTypes = new Map();
	for (const slot of code.matchAll(
		/\/\*\*\s*@satisfies\s*\{\s*CompiledAs<\s*symbol\s*,\s*([^*]+?)>\s*\}\s*\*\/\s*const\s+([A-Za-z_$][\w$]*)\s*=\s*Symbol\(/g
	)) {
		// `@satisfies {CompiledAs<symbol, T>}`: a slot TypeScript keeps a unique symbol.
		slotTypes.set(`$${slot[2]}`, slot[1]);
	}

	// A method that writes `this` takes it as `&mut self`, inferred from its body.
	const mutating = mutatingMethodsOf(code, filename);
	eachFunction((site, fn, name, doc, thisType) => {
		const { signature } = signatureOf(site, fn, doc, thisType);
		if (thisType !== null && mutating.has(name)) signature.mutatesThis = true;
		// `[Symbol.dispose]()` is Rust's `drop(x)`: it takes the instance, returns nothing.
		if (
			thisType !== null &&
			(name === `${thisType}.${DROP_METHOD}` || DROP_TAG_REGEXP.test(doc))
		) {
			signature.drops = true;
			if (signature.returns === null) signature.returns = "void";
		}
		// A class reading or writing a slot holds it, as each instance's own field.
		if (thisType !== null && slotTypes.size > 0) {
			const text = code.slice(site.start(fn), site.end(fn));
			const fields = classes.get(thisType);
			for (const [slot, written] of slotTypes) {
				if (
					fields !== undefined &&
					!fields.has(slot) &&
					text.includes(`this.${slot}`)
				) {
					fields.set(slot, typeIn(written));
					// A slot caches what a getter reads, set through `&self` as Rust's
					// `Cell`, or `OnceCell` when it owns: a getter fills it once, then lends.
					CELL_FIELDS.add(`${thisType}.${slot}`);
				}
			}
		}
		// A constructor returns nothing; `new` gives the instance.
		if (thisType !== null && name === `${thisType}.constructor`) {
			signature.returns = "void";
			signature.mutatesThis = true;
			readFields(site, fn, thisType, signature);
		}
		if (thisType !== null && !name.startsWith(`${thisType}.`)) {
			signature.thisType = thisType;
		}
		// A setter writes what its instance holds, as Rust's `&mut self` setter does.
		if (thisType !== null && name.startsWith(`${thisType}.set:`)) {
			signature.returns = "void";
			signature.mutatesThis = true;
		}
		if (
			thisType !== null &&
			/@template\b/.test(doc) &&
			(signature.returns === null || signature.parameters.includes(null))
		) {
			signature.isGeneric = true;
		}
		signatures.set(name, signature);
	});

	/** @type {Map<string, string>} */
	const aliases = facts ? facts.aliases : new Map();
	new JavascriptSourceProcessor()
		.use({
			[NodeType.Program]: (site) => {
				const count = site.fieldCount(Field.body, site.node);
				for (let i = 0; i < count; i++) {
					const statement = site.field(i, Field.body, site.node);
					const declarator =
						site.type(statement) === NodeType.VariableDeclaration &&
						site.fieldCount(Field.declarations, statement) === 1
							? site.field(0, Field.declarations, statement)
							: 0;
					const init =
						declarator === 0 ? 0 : site.field(0, Field.init, declarator);
					const id =
						site.type(statement) === NodeType.FunctionDeclaration
							? site.field(0, Field.id, statement)
							: declarator === 0
								? 0
								: site.field(0, Field.id, declarator);
					// `const decode = decodeEntities`: another name for a function, as is
					// `makeCacheable(f)`, which calls `f` when given no object to cache on.
					const named =
						site.type(init) === NodeType.CallExpression &&
						site.type(site.field(0, Field.callee, init)) ===
							NodeType.Identifier &&
						site.name(site.field(0, Field.callee, init)) === "makeCacheable" &&
						site.fieldCount(Field.arguments, init) === 1
							? site.field(0, Field.arguments, init)
							: init;
					if (
						site.type(named) === NodeType.Identifier &&
						site.type(id) === NodeType.Identifier &&
						signatures.has(site.name(named))
					) {
						aliases.set(site.name(id), site.name(named));
						continue;
					}
					const fn =
						site.type(statement) === NodeType.FunctionDeclaration
							? statement
							: site.type(init) === NodeType.ArrowFunctionExpression ||
								  site.type(init) === NodeType.FunctionExpression
								? init
								: 0;
					if (fn === 0 || site.type(id) !== NodeType.Identifier) continue;
					const written = overloadsBefore(
						code,
						comments,
						site.start(statement)
					);
					if (written.length === 0) continue;
					const name = site.name(id);
					const own = /** @type {Signature} */ (signatures.get(name));
					const names = parameterNames(site, fn);
					specializations.set(
						name,
						written.map((doc, k) => {
							/** @type {number[]} */
							const positions = [];
							/** @type {Map<string, boolean | undefined>} */
							const constants = new Map();
							/** @type {(boolean | undefined | null)[]} */
							const values = [];
							for (const [place, parameter] of names.entries()) {
								const type = parameterType(doc, parameter);
								if (type === null || type === "true" || type === "false") {
									const value = type === null ? undefined : type === "true";
									constants.set(parameter, value);
									values.push(value);
								} else {
									positions.push(place);
									values.push(null);
								}
							}
							const required = requiredCount(doc, names);
							const copy = `${name}#${k}`;
							signatures.set(copy, {
								// One written `{T=}` may be left out: Rust's `Option<T>`.
								parameters: positions.map((place) => {
									const type = typeIn(
										/** @type {string} */ (parameterType(doc, names[place]))
									);
									return place < required ||
										type === null ||
										optionalBase(type) !== null ||
										hosts.has(type)
										? type
										: functionOf(type) === null
											? `${type} | undefined`
											: `(${type}) | undefined`;
								}),
								returns: widenedReturn(
									typeIn(
										types.tagType(doc, "returns") ||
											types.tagType(doc, "return")
									),
									own.returns
								),
								modes: positions.map((place) => own.modes[place]),
								...(own.keeps !== undefined && {
									keeps: positions.map(
										(place) =>
											/** @type {NonNullable<Signature["keeps"]>} */ (
												own.keeps
											)[place]
									)
								}),
								mutatesThis: false,
								drops: false,
								required: positions.filter((place) => place < required).length
							});
							return {
								name: copy,
								positions,
								constants,
								written: values,
								types: new Map(),
								folded: new Map()
							};
						})
					);
				}
			}
		})
		.process(code, { sourceType: "script" });

	// An override written with `number` for an integer or without its `&mut self` takes
	// what it overrides, as a Rust trait's impl does; it may take fewer, as in TypeScript.
	for (const [name, signature] of signatures) {
		const dot = name.indexOf(".");
		if (dot === -1 || name.endsWith(".constructor") || name.includes(":")) {
			continue;
		}
		let base = parents.get(name.slice(0, dot));
		/** @type {Signature | undefined} */
		let overridden;
		while (base !== undefined && overridden === undefined) {
			overridden = signatures.get(`${base}${name.slice(dot)}`);
			base = parents.get(base);
		}
		/**
		 * @param {string | null} written the override's type
		 * @param {string | null} wanted what it overrides has
		 * @returns {boolean} whether the override's is that, or a JavaScript number for an integer
		 */
		const loose = (written, wanted) =>
			written === wanted ||
			(written === "f64" && wanted !== null && NUMBER_TYPES.has(wanted));
		if (
			overridden !== undefined &&
			(!signature.mutatesThis || overridden.mutatesThis) &&
			overridden.parameters.length >= signature.parameters.length &&
			signature.parameters.every((type, i) =>
				loose(type, overridden.parameters[i])
			) &&
			loose(signature.returns, overridden.returns)
		) {
			signatures.set(name, {
				...signature,
				parameters: overridden.parameters.slice(0, signature.parameters.length),
				returns: overridden.returns,
				modes: overridden.modes.slice(0, signature.parameters.length),
				mutatesThis: overridden.mutatesThis
			});
		}
	}

	/**
	 * @param {JavascriptPath} site the path
	 * @param {number[]} items literals
	 * @param {string | null} declared their declared type
	 * @returns {string | null} that type, each item checked against it; else the items' one literal type
	 */
	const literalsType = (site, items, declared) => {
		/** @type {string | null} */
		let found = null;
		for (const item of items) {
			const value = literalOf(site, item);
			if (value === null) return declared;
			if (declared !== null && !fits(declared, value)) {
				report(
					"mismatched-types",
					site.start(item),
					`expected \`${declared}\`, found ${describe(value)}`
				);
			}
			if (found !== null && found !== value.type) return declared;
			found = value.type;
		}
		return declared !== null ? declared : found;
	};

	/**
	 * @param {string} first a type
	 * @param {string} second another
	 * @returns {string | null} the one type values of both have, `null` for none: numbers meet as doubles, arrays, sets and maps by what they hold
	 */
	const metTypes = (first, second) => {
		if (first === second) return first;
		if (DOUBLES.has(first) && DOUBLES.has(second)) return "f64";
		const items = [listElement(first), listElement(second)];
		if (items[0] !== null && items[1] !== null) {
			const met = metTypes(items[0], items[1]);
			return met === null ? null : `Array<${met}>`;
		}
		const members = [setElement(first), setElement(second)];
		if (members[0] !== null && members[1] !== null) {
			const met = metTypes(members[0], members[1]);
			return met === null ? null : `Set<${met}>`;
		}
		return null;
	};

	/**
	 * The type of a module-level table that writes none, from what it holds, as
	 * Rust infers a `vec![…]`'s and TypeScript this one's.
	 * @param {JavascriptPath} site the path
	 * @param {number} node an array literal, a `new Set(…)` or a `new Map(…)`, or what one holds
	 * @returns {string | null} its type, `null` where something in it is of none
	 */
	const inferredTable = (site, node) => {
		/**
		 * @param {number} list an array literal
		 * @param {(item: number) => string | null} typeOfItem gives an item's type
		 * @returns {string | null} the one type its items have
		 */
		const shared = (list, typeOfItem) => {
			/** @type {string | null} */
			let met = null;
			for (let i = 0; i < site.fieldCount(Field.elements, list); i++) {
				const item = site.field(i, Field.elements, list);
				if (item === 0 || site.type(item) === NodeType.SpreadElement) {
					return null;
				}
				const type = typeOfItem(item);
				if (type === null) return null;
				met = met === null ? type : metTypes(met, type);
				if (met === null) return null;
			}
			return met;
		};
		/**
		 * @param {number} value a value the table holds
		 * @returns {string | null} its type
		 */
		const held = (value) => {
			const named =
				site.type(value) === NodeType.Identifier
					? constants.get(site.name(value))
					: undefined;
			return named === "string" || named === "bool"
				? named
				: inferredTable(site, value) || constantType(site, value);
		};
		if (site.type(node) === NodeType.ArrayExpression) {
			const item = shared(node, held);
			return item === null ? null : `Array<${item}>`;
		}
		if (
			site.type(node) !== NodeType.NewExpression ||
			site.type(site.field(0, Field.callee, node)) !== NodeType.Identifier ||
			site.fieldCount(Field.arguments, node) !== 1
		) {
			return null;
		}
		const name = site.name(site.field(0, Field.callee, node));
		const items = site.field(0, Field.arguments, node);
		if (site.type(items) !== NodeType.ArrayExpression) return null;
		if (name === "Set") {
			const item = shared(items, held);
			return item === null ? null : `Set<${item}>`;
		}
		if (name !== "Map") return null;
		/**
		 * @param {number} at which half of each pair
		 * @returns {string | null} the one type it has
		 */
		const half = (at) =>
			shared(items, (pair) =>
				site.type(pair) === NodeType.ArrayExpression &&
				site.fieldCount(Field.elements, pair) === 2
					? held(site.field(at, Field.elements, pair))
					: null
			);
		const key = half(0);
		const value = half(1);
		return key === null || value === null ? null : `Map<${key}, ${value}>`;
	};

	/**
	 * A module-level table of literals: an array, a `Set` of literals or of a
	 * constant array, or a `Map` of literal pairs.
	 * @param {JavascriptPath} site the path
	 * @param {number} init its initializer
	 * @param {string | null} declared its declared type
	 * @returns {string | null} its type, `null` when it is none of these
	 */
	const tableType = (site, init, declared) => {
		if (declared === null) {
			const inferred = inferredTable(site, init);
			if (inferred !== null) return inferred;
		}
		/**
		 * @param {number} node an array literal
		 * @returns {number[]} its items
		 */
		const itemsOf = (node) => {
			/** @type {number[]} */
			const items = [];
			const count = site.fieldCount(Field.elements, node);
			for (let i = 0; i < count; i++) {
				items.push(site.field(i, Field.elements, node));
			}
			return items;
		};
		if (site.type(init) === NodeType.ArrayExpression) {
			const element = literalsType(site, itemsOf(init), listElement(declared));
			return element === null ? null : `Array<${element}>`;
		}
		if (site.type(init) !== NodeType.NewExpression) return null;
		const callee = site.field(0, Field.callee, init);
		const name =
			site.type(callee) === NodeType.Identifier ? site.name(callee) : "";
		if (ARRAY_ELEMENTS.has(name) || classes.has(name)) return name;
		const count = site.fieldCount(Field.arguments, init);
		const items = count === 1 ? site.field(0, Field.arguments, init) : 0;
		if (name === "Set") {
			const element =
				items === 0
					? setElement(declared)
					: site.type(items) === NodeType.Identifier
						? listElement(constants.get(site.name(items)) || null)
						: site.type(items) === NodeType.ArrayExpression
							? literalsType(site, itemsOf(items), setElement(declared))
							: null;
			return element === null ? null : `Set<${element}>`;
		}
		const mapped = mapTypes(declared);
		if (name !== "Map" || mapped === null) return null;
		if (items !== 0 && site.type(items) === NodeType.ArrayExpression) {
			for (const pair of itemsOf(items)) {
				if (
					site.type(pair) !== NodeType.ArrayExpression ||
					site.fieldCount(Field.elements, pair) !== 2
				) {
					return null;
				}
				literalsType(site, [site.field(0, Field.elements, pair)], mapped.key);
				literalsType(site, [site.field(1, Field.elements, pair)], mapped.value);
			}
		}
		return declared;
	};

	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} node a module-level constant's value
	 * @returns {string | null} what it returns when it calls a function of the file
	 */
	const returnedBy = (site, node) => {
		if (site.type(node) !== NodeType.CallExpression) return null;
		const callee = site.field(0, Field.callee, node);
		const called =
			site.type(callee) === NodeType.Identifier
				? signatures.get(site.name(callee))
				: undefined;
		return called === undefined ? null : called.returns;
	};

	/**
	 * @param {string} name a module-level object
	 * @returns {string | null} the type every member of it shares when it is an enum, `null` otherwise
	 */
	const enumMemberType = (name) => {
		/** @type {string | null} */
		let shared = null;
		for (const [key, type] of constants) {
			if (!key.startsWith(`${name}.`)) continue;
			if (type === null || (shared !== null && shared !== type)) return null;
			shared = type;
		}
		return shared;
	};

	/**
	 * A module-level object literal of instances, `{ num: new TokenType(…) }`, as
	 * acorn's `tokTypes` is: a record built once at start, each member a field.
	 * @param {JavascriptPath} site the path
	 * @param {number} node a module-level constant's value
	 * @returns {string | null} the record, `null` unless every member's value is an instance, a call returning one or a constant
	 */
	const namespaceType = (site, node) => {
		if (site.type(node) !== NodeType.ObjectExpression) return null;
		/** @type {[string, string][]} */
		const fields = [];
		const count = site.fieldCount(Field.properties, node);
		for (let i = 0; i < count; i++) {
			const property = site.field(i, Field.properties, node);
			const key = site.field(0, Field.key, property);
			if (
				site.type(property) !== NodeType.Property ||
				site.flag(Flag.computed, property) ||
				site.type(key) !== NodeType.Identifier
			) {
				return null;
			}
			const value = site.field(0, Field.value, property);
			const callee =
				site.type(value) === NodeType.NewExpression
					? site.field(0, Field.callee, value)
					: 0;
			const type =
				callee !== 0 &&
				site.type(callee) === NodeType.Identifier &&
				classes.has(site.name(callee))
					? site.name(callee)
					: returnedBy(site, value);
			if (type === null || !classes.has(type)) return null;
			fields.push([site.name(key), type]);
		}
		return fields.length === 0 ? null : addRecord(fields);
	};

	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} node a module-level constant's value
	 * @returns {string | null} its number type when it is a literal, a constant, or an operator over them
	 */
	const constantType = (site, node) => {
		const value = literalOf(site, node);
		if (value !== null) return value.type;
		if (charCodeLiteral(site, node) !== null) return "i32";
		switch (site.type(node)) {
			// `NodeType.AtRule`, a member of an enum.
			case NodeType.MemberExpression: {
				const object = site.field(0, Field.object, node);
				if (
					enumKeysOf(site, object) !== null &&
					site.name(site.field(0, Field.property, node)) === "length"
				) {
					return "i32";
				}
				if (
					site.flag(Flag.computed, node) ||
					site.type(object) !== NodeType.Identifier
				) {
					return null;
				}
				const type = constants.get(
					`${site.name(object)}.${site.name(site.field(0, Field.property, node))}`
				);
				return type === undefined ||
					type === null ||
					!NUMBER_TYPE_NAMES.test(type)
					? null
					: type;
			}
			case NodeType.Identifier: {
				const type = constants.get(site.name(node));
				// A table, an enum or a `bool` is no number.
				return type !== undefined &&
					type !== null &&
					(SMALL_INTEGERS.has(type) ||
						BIG_INTEGERS.has(type) ||
						type === "f32" ||
						type === "f64")
					? type
					: null;
			}
			case NodeType.UnaryExpression: {
				const operator = site.textOf(Part.operator, node);
				return operator === "~" || operator === "-"
					? constantType(site, site.field(0, Field.argument, node))
					: null;
			}
			case NodeType.BinaryExpression: {
				const left = constantType(site, site.field(0, Field.left, node));
				const right = constantType(site, site.field(0, Field.right, node));
				if (left === null || right === null) return null;
				const operator = String(site.textOf(Part.operator, node));
				// `>>>` gives a `u32`, as it does in a function.
				if (operator === ">>>") return left === right ? "u32" : null;
				if (DOUBLES.has(left) && DOUBLES.has(right)) {
					if (BITWISE.has(operator)) return left === right ? left : "i32";
					if (operator === "/" || left !== right) return "f64";
				}
				return left === right ? left : null;
			}
			default:
				return null;
		}
	};

	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} node an expression
	 * @returns {string | null} the enum when it is `Object.keys(Enum)`, whose `length` is known
	 */
	const enumKeysOf = (site, node) => {
		if (
			site.type(node) !== NodeType.CallExpression ||
			site.fieldCount(Field.arguments, node) !== 1
		) {
			return null;
		}
		const callee = site.field(0, Field.callee, node);
		const argument = site.field(0, Field.arguments, node);
		return site.type(callee) === NodeType.MemberExpression &&
			site.type(site.field(0, Field.object, callee)) === NodeType.Identifier &&
			site.name(site.field(0, Field.object, callee)) === "Object" &&
			site.name(site.field(0, Field.property, callee)) === "keys" &&
			site.type(argument) === NodeType.Identifier &&
			[...constants.keys()].some((key) =>
				key.startsWith(`${site.name(argument)}.`)
			)
			? site.name(argument)
			: null;
	};

	/**
	 * Records an object literal of constants as an enum: `Quote.Double` is a constant.
	 * @param {JavascriptPath} site the path
	 * @param {string} name the object's binding
	 * @param {number} init the object literal
	 * @returns {boolean} whether every property is a named constant
	 */
	const addEnum = (site, name, init) => {
		if (site.type(init) !== NodeType.ObjectExpression) return false;
		const count = site.fieldCount(Field.properties, init);
		// `{}` names no constants: a table its type says, filled later.
		if (count === 0) return false;
		/** @type {[string, number, string][]} */
		const members = [];
		for (let i = 0; i < count; i++) {
			const property = site.field(i, Field.properties, init);
			const key = site.field(0, Field.key, property);
			const value = site.field(0, Field.value, property);
			const type =
				site.type(property) === NodeType.Property &&
				!site.flag(Flag.computed, property) &&
				site.type(key) === NodeType.Identifier
					? constantType(site, value)
					: null;
			if (type === null) return false;
			members.push([site.name(key), value, type]);
		}
		for (const [member, value, type] of members) {
			constants.set(`${name}.${member}`, type);
			if (facts) facts.types.set(rangeKey(site, value), type);
		}
		return true;
	};

	/**
	 * @param {string | null} type the type a module-level constant is written with
	 * @returns {string | null} it, `null` for a record none of whose fields has a type the compiler reads, as `{ Text: 1, Element: 2 }` typing an enum
	 */
	const readWhole = (type) => {
		const fields =
			type !== null && type.startsWith("record#")
				? classes.get(type)
				: undefined;
		return fields !== undefined &&
			fields.size > 0 &&
			[...fields.values()].every((field) => field === null)
			? null
			: type;
	};

	new JavascriptSourceProcessor()
		.use({
			[NodeType.Program]: (site) => {
				const count = site.fieldCount(Field.body, site.node);
				for (let i = 0; i < count; i++) {
					const statement = site.field(i, Field.body, site.node);
					// A constant, or module state in a `let`.
					if (
						site.type(statement) !== NodeType.VariableDeclaration ||
						site.textOf(Part.kind, statement) === "var"
					) {
						continue;
					}
					const written =
						site.fieldCount(Field.declarations, statement) === 1
							? typeIn(
									types.tagType(
										docBefore(code, comments, site.start(statement)),
										"type"
									)
								)
							: null;
					const declarators = site.fieldCount(Field.declarations, statement);
					for (let j = 0; j < declarators; j++) {
						const declarator = site.field(j, Field.declarations, statement);
						if (importOf(site, declarator, filename) !== null) continue;
						const id = site.field(0, Field.id, declarator);
						const init = site.field(0, Field.init, declarator);
						if (site.type(id) !== NodeType.Identifier) continue;
						// Or a cast of its value, `/** @type {T} */ (Object.freeze({…}))`.
						const castTo =
							written !== null || init === 0
								? null
								: castBefore(code, comments, site.start(init));
						// `/** @type {never} */ (null)` is `null` that fits any type: read as written.
						const declared = readWhole(
							castTo === null || castTo.trim() === "never"
								? written
								: typeIn(castTo)
						);
						if (init === 0) {
							constants.set(site.name(id), declared);
							if (facts) facts.types.set(rangeKey(site, id), declared);
							continue;
						}
						const value = literalOf(site, init);
						// A regular expression is a `RegExp`; the compiler takes one character class.
						// A `new RegExp(…)` whose pattern is known when the program compiles is one too.
						const made = foldedRegExps.get(site.name(id));
						const regexp =
							site.type(init) === NodeType.Literal &&
							site.value(init) instanceof RegExp
								? /** @type {RegExp} */ (site.value(init))
								: made instanceof RegExp
									? made
									: null;
						if (regexp !== null) regexpFlags.set(site.name(id), regexp.flags);
						const table =
							regexp !== null
								? "RegExp"
								: foldedTables.get(site.name(id)) ||
									tableType(site, init, declared);
						// One whose type is written is what it says, an enum otherwise.
						if (
							table === null &&
							declared === null &&
							addEnum(site, site.name(id), init)
						) {
							constants.set(site.name(id), null);
							continue;
						}
						const type =
							table !== null
								? table
								: declared !== null
									? declared
									: value === null
										? constantType(site, init) ||
											returnedBy(site, init) ||
											namespaceType(site, init)
										: value.type;
						if (value !== null && type !== null && !fits(type, value)) {
							const range = value.literal !== null && sameKind(type, value);
							report(
								range ? "literal-out-of-range" : "mismatched-types",
								site.start(init),
								range
									? `${describe(value)} does not fit in \`${type}\``
									: `expected \`${type}\`, found ${describe(value)}`
							);
						}
						constants.set(site.name(id), type);
						if (facts) {
							facts.types.set(rangeKey(site, id), type);
							// `Mutable<T>` on a module's own binding is Rust's `static mut`.
							if (
								markedMut(
									code,
									comments,
									site.start(statement),
									"mut",
									site.start(init)
								)
							) {
								facts.mutable.add(rangeKey(site, id));
							}
						}
					}
				}
			}
		})
		.process(code, { sourceType: "script" });
	for (const [className, field, constant] of constantFields) {
		const type = constants.get(constant);
		/** @type {Map<string, string | null>} */ (classes.get(className)).set(
			field,
			type === undefined ? null : type
		);
	}
	// A class's fields: its base's first, at the same places, then its own.
	/** @type {Set<string>} */
	const merged = new Set();
	/**
	 * @param {string} className a class
	 * @returns {Map<string, string | null>} its fields, inherited ones first
	 */
	const fieldsOf = (className) => {
		const own = /** @type {Map<string, string | null>} */ (
			classes.get(className)
		);
		const parent = parents.get(className);
		if (merged.has(className) || parent === undefined || !classes.has(parent)) {
			return own;
		}
		merged.add(className);
		const inherited = fieldsOf(parent);
		const all = new Map(inherited);
		// A field the subclass sets again keeps its base's type when this one has none.
		for (const [field, type] of own) {
			all.set(
				field,
				type === null && inherited.has(field)
					? /** @type {string | null} */ (inherited.get(field))
					: type
			);
		}
		own.clear();
		for (const [field, type] of all) own.set(field, type);
		return own;
	};
	for (const className of classes.keys()) fieldsOf(className);

	/**
	 * @param {Generic} generic a generic
	 * @param {string} written a type its file writes
	 * @param {Map<string, string>} found the type of each template known
	 * @returns {string} it with each of those replaced
	 */
	const templatesIn = (generic, written, found) => {
		if (copies === null || found.size === 0) return written;
		const names = [...found.keys()].filter(
			(name) => !name.startsWith(CONTAINER)
		);
		if (names.length === 0) return written;
		return written.replace(namesRegExp(names), (name) =>
			copies.nameType(givenOf(/** @type {string} */ (found.get(name))))
		);
	};

	/**
	 * @param {Generic} generic a generic
	 * @param {string} written a type its file writes
	 * @returns {string | null} the type it is here, `null` where it is none, or names a template
	 */
	const typeInGeneric = (generic, written) => {
		const names = generic.templates.map(({ name }) => name);
		return namesRegExp(names).test(written)
			? null
			: written.trim() === "void"
				? "void"
				: typeIn(qualifyFrom(written, generic.filename, 0));
	};

	/**
	 * @param {Generic} generic a generic
	 * @returns {boolean} whether its types read whatever its templates are, as those of a bound do: it needs no copies
	 */
	const isTyped = ({ kind, name }) => {
		const own = signatures.get(kind === "class" ? `${name}.constructor` : name);
		if (
			own !== undefined &&
			(own.parameters.includes(null) || own.returns === null)
		) {
			return false;
		}
		if (kind !== "class") return own !== undefined;
		const fields = classes.get(name);
		return fields !== undefined && ![...fields.values()].includes(null);
	};

	/**
	 * @param {string | null} type a call's receiver
	 * @param {string} method the method called
	 * @returns {Generic | undefined} the generic one that is, its class's own or inherited
	 */
	const genericMethod = (type, method) => {
		if (copies === null || type === null || !classes.has(type)) {
			return undefined;
		}
		for (
			let at = /** @type {string | undefined} */ (type);
			at !== undefined;
			at = parents.get(at)
		) {
			if (namedClasses.has(at)) wantedClasses.add(at);
			const origin = origins.get(at);
			const own = copies.methodOf(
				origin === undefined ? filename : origin.filename,
				at,
				method
			);
			if (own !== undefined) return own;
			if (signatures.has(`${at}.${method}`)) return undefined;
		}
		return undefined;
	};

	/**
	 * @param {Generic} generic a generic
	 * @param {string} bound what one of its templates extends
	 * @param {string} type the type given for it
	 * @returns {string | null} why the type does not extend that, `null` when it does
	 */
	const unmetBound = (generic, bound, type) => {
		if (!isOpenBound(bound)) {
			const wanted = typeInGeneric(generic, bound);
			return wanted === null ||
				extendsClass(unwrapped(type), String(unwrapped(wanted))) ||
				fits(wanted, { type, literal: null, float: false }) ||
				(DOUBLES.has(type) && wanted === "f64")
				? null
				: `it extends \`${recordShape(wanted)}\``;
		}
		if (!bound.trimStart().startsWith("{")) {
			return bound.trim() === "object" &&
				(NUMBER_TYPES.has(type) || type === "string" || type === "bool")
				? "it is no object"
				: null;
		}
		const fields = classes.get(type);
		if (namedClasses.has(type)) wantedClasses.add(type);
		for (const member of recordMembers(
			bound
				.trim()
				.slice(1, -1)
				.replace(/\n\s*\*/g, "\n")
		)) {
			const field = RECORD_FIELD_REGEXP.exec(member);
			if (field === null) continue;
			const name = field[1] === undefined ? field[2] : field[1];
			const isLength =
				name === "length" &&
				(type === "string" ||
					listElement(type) !== null ||
					ARRAY_ELEMENTS.has(type));
			const own = isLength ? "i32" : fields && fields.get(name);
			const method = methodOf(type, name);
			if (own === undefined && method === undefined) {
				if (field[3] === "?") continue;
				return `it has no \`${name}\``;
			}
			const wanted = typeInGeneric(generic, field[4]);
			if (
				typeof own === "string" &&
				wanted !== null &&
				own !== wanted &&
				!(DOUBLES.has(own) && DOUBLES.has(wanted)) &&
				!extendsClass(own, wanted)
			) {
				return `its \`${name}\` is \`${recordShape(own)}\`, not \`${recordShape(wanted)}\``;
			}
		}
		return null;
	};

	/**
	 * @param {Generic} generic a generic
	 * @param {string} written a type its file writes
	 * @returns {string | null} what it is written as where it is a generic typedef, `Compare<T>`, its arguments in place; `null` for any other, or one that holds itself
	 */
	const expandedTypedef = (generic, written) => {
		const called = /^([A-Za-z_$][\w$]*)<([^]*)>$/.exec(written);
		if (called === null) return null;
		const [, name, inner] = called;
		const args = typeArguments(inner);
		const own = types.templatesOf(name, generic.filename);
		if (own.length === 0 || own.length !== args.length) return null;
		const record = types.recordType(name, generic.filename);
		const alias =
			record === null ? types.aliasOf(name, generic.filename) : null;
		const type = record === null ? alias && alias.type : record;
		if (type === null || namesRegExp([name]).test(type)) return null;
		return substituteTemplates(type, own, args);
	};

	/**
	 * Finds what each template stands for where a type written with them is a
	 * type a call gives, as Rust unifies the two.
	 * @param {Generic} generic the generic
	 * @param {string} written a type it writes
	 * @param {string} type the type given
	 * @param {Map<string, string>} found the type of each template known, added to
	 * @param {boolean=} isWeak whether it is only a literal's, which takes the type another argument gives
	 */
	const bindTemplates = (generic, written, type, found, isWeak = false) => {
		const text = withoutOwnership(
			written.trim().replace(/^readonly\s+/, "")
		).trim();
		const names = generic.templates.map(({ name }) => name);
		const bind = (
			/** @type {string} */ part,
			/** @type {string | null} */ is
		) => {
			if (is !== null) bindTemplates(generic, part, is, found, isWeak);
		};
		if (names.includes(text)) {
			const known = found.get(text);
			if (known === undefined) {
				found.set(text, type);
			} else if (known !== type) {
				const met = isWeak ? known : metTypes(known, type);
				if (met !== null) {
					found.set(text, met);
				} else if (optionalBase(type) === known || extendsClass(known, type)) {
					found.set(text, type);
				}
			}
			return;
		}
		if (!namesRegExp(names).test(text)) return;
		if (wrapped(text)) {
			bind(text.slice(1, -1), type);
			return;
		}
		const members = unionMembers(text);
		if (members.length > 1) {
			const open = members.filter((member) => namesRegExp(names).test(member));
			const base = /** @type {string} */ (unwrapped(type));
			const isOther = members.some(
				(member) =>
					!open.includes(member) &&
					member !== "null" &&
					member !== "undefined" &&
					typeInGeneric(generic, member) === base
			);
			if (open.length === 1 && !isOther) bind(open[0], base);
			return;
		}
		const fn = functionType(text);
		if (fn !== null) {
			const given = functionOf(unwrapped(type));
			if (given === null) return;
			for (const [i, parameter] of fn.parameters.entries()) {
				if (i < given.parameters.length) bind(parameter, given.parameters[i]);
			}
			bind(fn.returns, given.returns);
			return;
		}
		const held = /** @type {string} */ (unwrapped(type));
		if (isTuple(text)) {
			const fields = classes.get(held);
			for (const [i, item] of recordMembers(text.slice(1, -1)).entries()) {
				bind(item, (fields && fields.get(String(i))) || null);
			}
			return;
		}
		if (text.endsWith("[]")) {
			bind(text.slice(0, -2), listElement(held));
			return;
		}
		if (text.startsWith("{") && text.endsWith("}")) {
			const fields = classes.get(held);
			for (const member of recordMembers(text.slice(1, -1))) {
				const field = RECORD_FIELD_REGEXP.exec(member);
				if (field === null) continue;
				const own =
					fields && fields.get(field[1] === undefined ? field[2] : field[1]);
				bind(
					field[4],
					own === undefined ? null : field[3] === "?" ? unwrapped(own) : own
				);
			}
			return;
		}
		const called = /^([A-Za-z_$][\w$]*)<([^]*)>$/.exec(text);
		if (called === null) return;
		const args = typeArguments(called[2]);
		const mapped = mapTypes(held);
		switch (called[1].replace(/^Readonly(?=Array|Set|Map)/, "")) {
			case "Array":
				bind(args[0], listElement(held));
				return;
			case "ArrayLike":
			case "Iterable":
				bind(
					args[0],
					listElement(held) ||
						setElement(held) ||
						ARRAY_ELEMENTS.get(held) ||
						(held === "string" ? held : null)
				);
				return;
			case "Set":
				bind(args[0], setElement(held));
				return;
			case "Map":
				if (mapped === null) return;
				bind(args[0], mapped.key);
				bind(args[1], mapped.value);
				return;
			case "Record":
				if (mapped !== null) bind(args[1], mapped.value);
				return;
			case "Readonly":
				bind(args[0], type);
				return;
		}
		const copy = copies === null ? undefined : copies.classes.get(held);
		if (copy !== undefined) {
			const declared = types.classOf(called[1], generic.filename);
			if (
				declared !== null &&
				declared.name === copy.generic.name &&
				declared.filename === copy.generic.filename
			) {
				for (const [i, item] of args.entries()) bind(item, copy.types[i]);
				return;
			}
		}
		const expanded = expandedTypedef(generic, text);
		if (expanded !== null) bind(expanded, type);
	};

	/**
	 * Checks a function's body, or the module's top-level code as a function of nothing.
	 * @param {JavascriptPath} site the path
	 * @param {number} fn a function, or the program
	 * @param {string} name its name, `""` for the program
	 * @param {string | null} thisType the class whose method it is
	 * @param {Specialization=} copy the `@overload` copy checked, its constants decided
	 */
	const checkBody = (site, fn, name, thisType, copy) => {
		const program = site.type(fn) === NodeType.Program;
		const names = program ? [] : parameterNames(site, fn);
		// The function whose `return` is checked: the one checked, or a closure inside it.
		let signature = program
			? TOP_LEVEL
			: /** @type {Signature} */ (
					signatures.get(copy === undefined ? name : copy.name)
				);
		// Whether the callback checked takes its return type from its first `return`.
		let inferring = false;
		/** @type {Map<string, string | null>[]} */
		const scopes = [
			constants,
			new Map(
				copy === undefined
					? names.map((name, i) => [name, heldIn(signature, i)])
					: copy.positions.map((place, i) => [
							names[place],
							signature.parameters[i]
						])
			)
		];
		/**
		 * Reads a function's parameters: `([tag, name]) => …` and `({ module }) => …`
		 * take what they are given apart, and a default is made in the callee.
		 * @param {number} taken a function
		 * @param {(string | null)[]} parameterTypes its parameters' types
		 * @param {number[]=} positions each one's place in the function's list, by default its own
		 */
		const readParameters = (taken, parameterTypes, positions) => {
			for (const [i, type] of parameterTypes.entries()) {
				const place = positions === undefined ? i : positions[i];
				if (place >= site.fieldCount(Field.params, taken)) break;
				const written = site.field(place, Field.params, taken);
				const parameter =
					site.type(written) === NodeType.AssignmentPattern
						? site.field(0, Field.left, written)
						: written;
				// A default made in the callee, `t = ts.next()`, is typed as its parameter.
				if (parameter !== written) {
					const fallback = site.field(0, Field.right, written);
					if (site.type(fallback) !== NodeType.Literal) typeOf(fallback);
				}
				if (
					site.type(parameter) !== NodeType.ArrayPattern &&
					site.type(parameter) !== NodeType.ObjectPattern
				) {
					continue;
				}
				for (const [name, part] of patternTypes(parameter, type)) {
					scopes[scopes.length - 1].set(site.name(name), part);
					if (facts) facts.types.set(rangeKey(site, name), part);
				}
			}
		};
		/**
		 * @param {number} node an expression, perhaps a cast, `(NodeType)`
		 * @returns {string | null} the module-level enum it names, no local hiding it
		 */
		const enumNamed = (node) => {
			while (site.type(node) === NodeType.ParenthesizedExpression) {
				node = site.field(0, Field.expression, node);
			}
			if (site.type(node) !== NodeType.Identifier) return null;
			const name = site.name(node);
			return scopes.slice(1).every((scope) => !scope.has(name)) &&
				enumMemberType(name) !== null
				? name
				: null;
		};

		// In a copy, each constant and `const` whose truth is decided, by name.
		/** @type {Map<string, boolean>} */
		const decided = new Map();
		// Each of them known absent, with which: `undefined` or `null`; or known present, `""`.
		/** @type {Map<string, string>} */
		const absence = new Map();
		for (const [constant, value] of copy === undefined ? [] : copy.constants) {
			decided.set(constant, value === true);
			absence.set(constant, value === undefined ? "undefined" : "");
			// A boolean constant reads as the `bool` it is.
			if (value !== undefined) scopes[1].set(constant, "bool");
		}
		/**
		 * @param {number} node an expression
		 * @returns {string | undefined} `undefined` or `null` when it is known that absent, `""` known present
		 */
		const absenceOf = (node) =>
			site.type(node) === NodeType.Identifier
				? site.name(node) === "undefined"
					? "undefined"
					: absence.get(site.name(node))
				: site.type(node) === NodeType.Literal && site.value(node) === null
					? "null"
					: undefined;
		/**
		 * @param {number} node an expression
		 * @returns {{ value: boolean | undefined } | null} its value when it is a boolean literal or a constant of the copy
		 */
		const fixedOf = (node) =>
			site.type(node) === NodeType.Literal &&
			typeof site.value(node) === "boolean"
				? { value: /** @type {boolean} */ (site.value(node)) }
				: copy !== undefined &&
					  site.type(node) === NodeType.Identifier &&
					  copy.constants.has(site.name(node))
					? { value: copy.constants.get(site.name(node)) }
					: null;
		/**
		 * @param {string} type a type
		 * @returns {string | null} what JavaScript's `typeof` says of it, `null` when a value of it may say more than one
		 */
		const typeofOf = (type) =>
			optionalBase(type) !== null ||
			functionOf(type) !== null ||
			BIG_INTEGERS.has(type)
				? null
				: type === "string"
					? "string"
					: type === "bool"
						? "boolean"
						: DOUBLES.has(type)
							? "number"
							: "object";
		// Whether the body is one of a generic's copies, whose types decide what it asks.
		const isInCopy =
			copies !== null && copies.originOf(filename, site.start(fn)).owner !== "";
		/**
		 * @param {string} type what a template of the copy stands for, or holds
		 * @returns {string | null} what `typeof` says of it, `null` when it may say more than one
		 */
		const typeofGiven = (type) =>
			type === "bool" ||
			classes.has(type) ||
			ARRAY_ELEMENTS.has(type) ||
			listElement(type) !== null ||
			mapTypes(type) !== null ||
			setElement(type) !== null
				? typeofOf(type)
				: null;
		/**
		 * Rust's monomorphized `if`: in a copy, a condition its constants decide.
		 * @param {number} node a condition
		 * @returns {boolean | undefined} its truth, `undefined` when it is not decided
		 */
		const decidedTruth = (node) => {
			if (copy === undefined) return undefined;
			const truth = truthIn(node);
			// Each decided part is recorded: the compiler reads it as its constant.
			if (truth !== undefined) copy.folded.set(rangeKey(site, node), truth);
			return truth;
		};
		/**
		 * @param {number} node a condition, in a copy
		 * @returns {boolean | undefined} its truth, `undefined` when it is not decided
		 */
		const truthIn = (node) => {
			switch (site.type(node)) {
				case NodeType.Identifier: {
					if (decided.has(site.name(node))) return decided.get(site.name(node));
					if (site.name(node) === "undefined") return false;
					const type = lookup(site.name(node));
					// An object is always true.
					return type !== null && typeofOf(type) === "object"
						? true
						: undefined;
				}
				case NodeType.Literal:
					return site.value(node) === null ||
						typeof site.value(node) === "boolean"
						? Boolean(site.value(node))
						: undefined;
				case NodeType.UnaryExpression: {
					if (site.textOf(Part.operator, node) !== "!") return undefined;
					const truth = decidedTruth(site.field(0, Field.argument, node));
					return truth === undefined ? undefined : !truth;
				}
				case NodeType.LogicalExpression: {
					const left = decidedTruth(site.field(0, Field.left, node));
					const operator = site.textOf(Part.operator, node);
					if (left === undefined || operator === "??") return undefined;
					return left === (operator === "&&")
						? decidedTruth(site.field(0, Field.right, node))
						: left;
				}
				case NodeType.BinaryExpression: {
					const operator = site.textOf(Part.operator, node);
					if (operator !== "===" && operator !== "!==") return undefined;
					const left = site.field(0, Field.left, node);
					const right = site.field(0, Field.right, node);
					// `strict === false` of a constant the copy fixes.
					const fixedLeft = fixedOf(left);
					const fixedRight = fixedOf(right);
					if (fixedLeft !== null && fixedRight !== null) {
						return (
							(fixedLeft.value === fixedRight.value) === (operator === "===")
						);
					}
					// `x === undefined` of an `x` known absent, or present.
					const known = absenceOf(left);
					const against = absenceOf(right);
					if (
						known !== undefined &&
						known !== "unknown" &&
						(against === "undefined" || against === "null")
					) {
						return (known === against) === (operator === "===");
					}
					// `typeof x === "string"`, of an `x` whose type says.
					const asked =
						site.type(left) === NodeType.UnaryExpression &&
						site.textOf(Part.operator, left) === "typeof" &&
						site.type(right) === NodeType.Literal
							? typeOf(site.field(0, Field.argument, left)).type
							: null;
					const said = asked === null ? null : typeofOf(asked);
					if (said === null) return undefined;
					return (said === site.value(right)) === (operator === "===");
				}
				case NodeType.ConditionalExpression: {
					const test = decidedTruth(site.field(0, Field.test, node));
					return test === undefined
						? undefined
						: decidedTruth(
								site.field(0, test ? Field.consequent : Field.alternate, node)
							);
				}
				default:
					return undefined;
			}
		};
		/**
		 * @param {number} call a call
		 * @param {Specialization} copy an `@overload` copy of what it calls
		 * @returns {boolean} whether its arguments fit the copy: a literal where it has a constant, and every parameter it needs
		 */
		const fitsCopy = (call, copy) => {
			const count = site.fieldCount(Field.arguments, call);
			const copied = /** @type {Signature} */ (signatures.get(copy.name));
			for (const [place, value] of copy.written.entries()) {
				if (value === null) {
					const index = copy.positions.indexOf(place);
					if (place >= count) {
						if (index < copied.required) return false;
						continue;
					}
					// What is passed fits what the copy takes, as Rust picks an impl.
					const given = typeOf(site.field(place, Field.arguments, call));
					const wanted = copied.parameters[index];
					// A host's function goes where a function type is taken.
					if (
						given.type === "Function" &&
						wanted !== null &&
						functionOf(optionalBase(wanted) || wanted) !== null
					) {
						continue;
					}
					if (
						given.type !== null &&
						wanted !== null &&
						!fits(optionalBase(wanted) || wanted, {
							...given,
							type: optionalBase(given.type) || given.type
						})
					) {
						return false;
					}
					continue;
				}
				const argument =
					place < count ? site.field(place, Field.arguments, call) : 0;
				const given =
					argument === 0
						? undefined
						: site.type(argument) === NodeType.Literal &&
							  typeof site.value(argument) === "boolean"
							? site.value(argument)
							: null;
				if (given !== value) return false;
			}
			return count <= copy.written.length;
		};

		// Each `const` holding a `CompiledAs<T, null>` function's result in this body.
		/** @type {Set<string>} */
		const knownNull = new Set();
		/**
		 * @param {number} test a condition
		 * @returns {boolean | undefined} its truth when the copy decides it, recorded for the compiler
		 */
		const decide = (test) => {
			// `x !== null` of a `const x = f()` whose `f` compiles as `null`: decided, as `#[cfg]`.
			if (
				site.type(test) === NodeType.BinaryExpression &&
				(site.textOf(Part.operator, test) === "!==" ||
					site.textOf(Part.operator, test) === "===")
			) {
				const left = site.field(0, Field.left, test);
				const right = site.field(0, Field.right, test);
				if (
					site.type(left) === NodeType.Identifier &&
					knownNull.has(site.name(left)) &&
					site.type(right) === NodeType.Literal &&
					site.value(right) === null
				) {
					const truth = site.textOf(Part.operator, test) === "===";
					if (facts) facts.cfgFolded.set(rangeKey(site, test), truth);
					return truth;
				}
			}
			// `typeof x !== "object" || x === null` of a number that may be absent: no
			// object, so true.
			if (
				site.type(test) === NodeType.LogicalExpression &&
				site.textOf(Part.operator, test) === "||"
			) {
				const left = site.field(0, Field.left, test);
				const right = site.field(0, Field.right, test);
				const tested =
					site.type(left) === NodeType.BinaryExpression &&
					site.textOf(Part.operator, left) === "!==" &&
					site.type(site.field(0, Field.left, left)) ===
						NodeType.UnaryExpression &&
					site.textOf(Part.operator, site.field(0, Field.left, left)) ===
						"typeof" &&
					site.type(site.field(0, Field.right, left)) === NodeType.Literal &&
					site.value(site.field(0, Field.right, left)) === "object"
						? site.field(0, Field.argument, site.field(0, Field.left, left))
						: 0;
				const path = tested === 0 ? null : pathOf(tested);
				const type = tested === 0 ? null : typeOf(tested).type;
				if (
					path !== null &&
					type !== null &&
					DOUBLES.has(String(optionalBase(type))) &&
					site.type(right) === NodeType.BinaryExpression &&
					site.textOf(Part.operator, right) === "===" &&
					pathOf(site.field(0, Field.left, right)) === path &&
					isAbsentLiteral(site.field(0, Field.right, right))
				) {
					if (facts) {
						(copy === undefined ? facts.cfgFolded : copy.folded).set(
							rangeKey(site, test),
							true
						);
					}
					return true;
				}
			}
			// `typeof x === "number"` of a number, decided by its type, `#[cfg]` as above.
			if (
				site.type(test) === NodeType.BinaryExpression &&
				(site.textOf(Part.operator, test) === "!==" ||
					site.textOf(Part.operator, test) === "===")
			) {
				const left = site.field(0, Field.left, test);
				const right = site.field(0, Field.right, test);
				const asked =
					site.type(left) === NodeType.UnaryExpression &&
					site.textOf(Part.operator, left) === "typeof" &&
					site.type(right) === NodeType.Literal &&
					typeof site.value(right) === "string"
						? typeOf(site.field(0, Field.argument, left)).type
						: null;
				const said =
					asked === null
						? null
						: DOUBLES.has(asked)
							? "number"
							: asked === "string"
								? "string"
								: isInCopy
									? typeofGiven(asked)
									: null;
				if (said !== null) {
					const truth =
						(site.value(right) === said) ===
						(site.textOf(Part.operator, test) === "===");
					if (facts) {
						(copy === undefined ? facts.cfgFolded : copy.folded).set(
							rangeKey(site, test),
							truth
						);
					}
					return truth;
				}
			}
			const truth = decidedTruth(test);
			if (copy !== undefined && truth !== undefined) {
				copy.folded.set(rangeKey(site, test), truth);
			}
			return truth;
		};
		// Each name the body compares with `undefined`: a `let x;` of one may stay so.
		/** @type {Set<string>} */
		const testedAbsent = new Set();
		/**
		 * @param {number} node a node of the body
		 */
		const findTestedAbsent = (node) => {
			if (site.type(node) === NodeType.BinaryExpression) {
				const left = site.field(0, Field.left, node);
				const right = site.field(0, Field.right, node);
				for (const [named, other] of [
					[left, right],
					[right, left]
				]) {
					if (
						site.type(named) === NodeType.Identifier &&
						site.type(other) === NodeType.Identifier &&
						site.name(other) === "undefined"
					) {
						testedAbsent.add(site.name(named));
					}
				}
			}
			for (const child of site.children(node)) {
				if (child !== 0) findTestedAbsent(child);
			}
		};
		if (!program) findTestedAbsent(fn);

		/**
		 * @param {string} name a binding
		 * @returns {string | null} its type
		 */
		const lookup = (name) => {
			for (let i = scopes.length - 1; i >= 0; i--) {
				const type = scopes[i].get(name);
				if (type !== undefined) return type;
			}
			return null;
		};

		// Each `let x;` with no type yet, by name, with its scope and range.
		/** @type {Map<string, { scope: Map<string, string | null>, key: string }>} */
		const unassigned = new Map();

		/**
		 * @param {number} node an expression
		 * @returns {boolean} whether it is `undefined`, which no local hides, or `null`
		 */
		const isAbsentLiteral = (node) =>
			(site.type(node) === NodeType.Identifier &&
				site.name(node) === "undefined" &&
				scopes.every((scope) => !scope.has("undefined"))) ||
			(site.type(node) === NodeType.Literal && site.value(node) === null);

		/**
		 * @param {string | null} type a type
		 * @returns {Typed} a value of it
		 */
		const of = (type) => ({ type, literal: null, float: false });

		// Each method read as a value, `this.readWord`, with its instance's class.
		/** @type {Map<number, string | null>} */
		const methodReceivers = new Map();

		// Each array literal's items, typed, so one takes the items' type it is stored as.
		/** @type {Map<number, [number, Typed][]>} */
		const arrayItems = new Map();
		// Each `Object.assign(…, entries)`, by the call: its object literal of entries.
		/** @type {Map<number, number>} */
		const assigned = new Map();
		// Each `Object.freeze(value)`, by the call: its value.
		/** @type {Map<number, number>} */
		const frozen = new Map();
		// Each object literal's fields, typed, so one takes the record it is stored as.
		/** @type {Map<number, [string, number, Typed][]>} */
		const objectItems = new Map();
		// Each object literal spreading dictionaries, `{ ...table, k: v }`: each of those with its type.
		/** @type {Map<number, [number, string][]>} */
		const spreadEntries = new Map();
		// Each object literal with a key written as a number: a record's, not a dictionary's.
		/** @type {Set<number>} */
		const numberKeyed = new Set();
		// Each object literal whose keys are all numbers or computed, `{ [Kind.A]: 1 }`:
		// each entry's key and value, typed.
		/** @type {Map<number, [number, Typed, number, Typed][]>} */
		const keyedItems = new Map();

		// Each comparison with `null` beside one of the same value with `undefined`.
		/** @type {Set<number>} */
		const pairedTests = new Set();
		/**
		 * Finds `x !== null && x !== undefined`, or `=== … ||`: together they ask
		 * whether there is anything, which a `T | null | undefined` does tell.
		 * @param {number} node an `&&` or `||`
		 */
		const pairTests = (node) => {
			const operator = site.textOf(Part.operator, node);
			const compared = operator === "&&" ? "!==" : "===";
			/** @type {Map<string, [number, boolean]>} */
			const found = new Map();
			/** @param {number} part an operand, or a chain of them */
			const visit = (part) => {
				if (
					site.type(part) === NodeType.LogicalExpression &&
					site.textOf(Part.operator, part) === operator
				) {
					visit(site.field(0, Field.left, part));
					visit(site.field(0, Field.right, part));
					return;
				}
				if (
					site.type(part) !== NodeType.BinaryExpression ||
					site.textOf(Part.operator, part) !== compared
				) {
					return;
				}
				const tested = site.field(0, Field.left, part);
				const nothing = site.field(0, Field.right, part);
				if (pathOf(tested) === null || !isAbsentLiteral(nothing)) return;
				const name = site.source(site.start(tested), site.end(tested));
				const isNull = site.type(nothing) === NodeType.Literal;
				const other = found.get(name);
				if (other === undefined) {
					found.set(name, [part, isNull]);
				} else if (other[1] !== isNull) {
					pairedTests.add(part);
					pairedTests.add(other[0]);
				}
			};
			visit(node);
		};

		/**
		 * @param {number} node one side of a choice
		 * @returns {boolean} whether it takes its shape from what it is stored as: a literal, nothing, or a choice of those
		 */
		const isShapedLater = (node) =>
			isAbsentLiteral(node) ||
			objectItems.has(node) ||
			spreadEntries.has(node) ||
			arrayItems.has(node) ||
			waiting.has(node) ||
			(site.type(node) === NodeType.ConditionalExpression &&
				decidedTruth(site.field(0, Field.test, node)) === undefined &&
				isShapedLater(site.field(0, Field.consequent, node)) &&
				isShapedLater(site.field(0, Field.alternate, node)));

		/**
		 * `items.map((item) => …)` stored as numbers of a wider type: its callback
		 * gives each as one, as Rust infers a closure's return from where it goes.
		 * @param {string} target the type it is stored as
		 * @param {Typed} value its type
		 * @param {number} node the call
		 * @returns {boolean} whether it was one, now typed as the target
		 */
		const widensMap = (target, value, node) => {
			if (
				value.type === null ||
				site.type(node) !== NodeType.CallExpression ||
				!DOUBLES.has(String(listElement(target))) ||
				!SMALL_INTEGERS.has(String(listElement(value.type)))
			) {
				return false;
			}
			const callee = site.field(0, Field.callee, node);
			const count = site.fieldCount(Field.arguments, node);
			const fn = count === 0 ? 0 : site.field(count - 1, Field.arguments, node);
			if (
				fn === 0 ||
				!isFunctionNodeAt(site, fn) ||
				site.type(callee) !== NodeType.MemberExpression ||
				site.flag(Flag.computed, callee) ||
				!/^(?:map|from)$/.test(site.name(site.field(0, Field.property, callee)))
			) {
				return false;
			}
			const callback = signatures.get(`${CLOSURE}${rangeKey(site, fn)}`);
			if (callback === undefined) return false;
			callback.returns = listElement(target);
			if (facts) facts.types.set(rangeKey(site, node), target);
			return true;
		};

		/**
		 * @param {string | null} target the type a value is stored as
		 * @param {Typed} value the value
		 * @param {number} node where it is written
		 */
		const store = (target, value, node) => {
			// An object literal of a dictionary's entries, written in place or through `Object.assign`.
			const entries =
				site.type(node) === NodeType.ObjectExpression &&
				mapTypes(target) !== null
					? node
					: assigned.get(node);
			const table = mapTypes(target);
			if (entries !== undefined && table !== null) {
				const keyed = keyedItems.get(entries);
				// A dictionary by number takes its keys as it takes its values.
				if (keyed !== undefined && NUMBER_TYPES.has(table.key)) {
					for (const [key, typedKey, item, typed] of keyed) {
						store(table.key, typedKey, key);
						store(table.value, typed, item);
					}
					if (facts) facts.types.set(rangeKey(site, node), target);
					return;
				}
				const spreads = spreadEntries.get(entries);
				const items = numberKeyed.has(entries)
					? undefined
					: spreads === undefined
						? objectItems.get(entries)
						: [];
				for (const [from, type] of spreads || []) {
					if (type !== target) {
						report(
							"mismatched-types",
							site.start(from),
							`a dictionary takes the entries of one of its own type, \`${target}\`, not of \`${type}\``
						);
					}
				}
				if (items === undefined) {
					report(
						"mismatched-types",
						site.start(entries),
						"a dictionary's entries are an object literal of named or quoted keys"
					);
				}
				for (const [, item, typed] of items || []) {
					store(table.value, typed, item);
				}
				if (facts) facts.types.set(rangeKey(site, node), target);
				return;
			}
			if (target === null || target === "void") return;
			if (settle(node, target)) return;
			// A generic where a function goes: the copy that takes what that is given.
			const passed = genericAt(node);
			if (passed !== undefined && functionOf(unwrapped(target)) !== null) {
				passCopy(
					node,
					passed,
					/** @type {{ parameters: string[], returns: string }} */ (
						functionOf(unwrapped(target))
					)
				);
				return;
			}
			// A closure written where a function goes, in a record, a `return` or one
			// side of a choice: checked as the function type it goes in as.
			if (isFunctionNodeAt(site, node)) {
				const kept = functionOf(unwrapped(target));
				if (kept !== null) {
					const key = rangeKey(site, node);
					if (!signatures.has(`${CLOSURE}${key}`)) {
						checkCallback(node, kept.parameters, kept.returns, true);
					}
					if (facts) facts.types.set(key, target);
					return;
				}
			}
			if (
				site.type(node) === NodeType.ConditionalExpression &&
				functionOf(unwrapped(target)) !== null
			) {
				const sides = [
					site.field(0, Field.consequent, node),
					site.field(0, Field.alternate, node)
				];
				if (sides.some((side) => isFunctionNodeAt(site, side))) {
					for (const side of sides) {
						if (!isAbsentLiteral(side)) store(target, typeOf(side), side);
					}
					if (facts) facts.types.set(rangeKey(site, node), target);
					return;
				}
			}
			// `c ? { … } : undefined`: each literal side shaped as what it is stored as.
			if (site.type(node) === NodeType.ConditionalExpression) {
				const sides = [
					site.field(0, Field.consequent, node),
					site.field(0, Field.alternate, node)
				];
				const truth = decidedTruth(site.field(0, Field.test, node));
				if (
					truth !== undefined &&
					(objectItems.has(sides[truth ? 0 : 1]) ||
						spreadEntries.has(sides[truth ? 0 : 1]))
				) {
					store(target, value, sides[truth ? 0 : 1]);
					if (facts) facts.types.set(rangeKey(site, node), target);
					return;
				}
				if (sides.every(isShapedLater)) {
					for (const side of sides) {
						if (!isAbsentLiteral(side)) store(target, value, side);
					}
					if (facts) facts.types.set(rangeKey(site, node), target);
					return;
				}
			}
			const thawed = frozen.get(node);
			if (thawed !== undefined) {
				store(target, value, thawed);
				if (facts) facts.types.set(rangeKey(site, node), target);
				return;
			}
			const fields = objectItems.get(node);
			// A record of a shape, or a family's.
			const record =
				RECORD_SHAPES.has(target) || target.startsWith("record#")
					? classes.get(target)
					: undefined;
			if (
				fields !== undefined &&
				record !== undefined &&
				value.type !== target
			) {
				for (const [name, item, typed] of fields) {
					const field = record.get(name);
					if (field === undefined) {
						report(
							"mismatched-types",
							site.start(item),
							`\`${recordShape(target)}\` has no field \`${name}\``
						);
					} else {
						store(field, typed, item);
					}
				}
				for (const [name, field] of record) {
					// A field of no type the compiler reads is left out: absent, it stays so;
					// a family's record holds every form's fields, one form's literal some.
					if (
						field !== null &&
						isWholeRecord(target) &&
						optionalBase(field) === null &&
						!LAYOUTS.has(target) &&
						fields.every(([written]) => written !== name)
					) {
						report(
							"mismatched-types",
							site.start(node),
							`the field \`${name}\` of \`${recordShape(target)}\` is missing`
						);
					}
				}
				if (facts) facts.types.set(rangeKey(site, node), target);
				return;
			}
			const items = arrayItems.get(node);
			// An array literal of a tuple's items, each its field's type.
			if (
				items !== undefined &&
				record !== undefined &&
				value.type !== target
			) {
				if (items.length !== record.size) {
					report(
						"mismatched-types",
						site.start(node),
						`expected \`${recordShape(target)}\`, found ${items.length} items`
					);
				}
				for (const [i, [item, typed]] of items.entries()) {
					store(record.get(String(i)) || null, typed, item);
				}
				if (facts) facts.types.set(rangeKey(site, node), target);
				return;
			}
			const element = listElement(target);
			if (items !== undefined && element !== null && value.type !== target) {
				for (const [item, typed] of items) store(element, typed, item);
				if (facts) facts.types.set(rangeKey(site, node), target);
				return;
			}
			if (value.type === null || widensMap(target, value, node)) return;
			// A value goes where it may be `undefined`, as `Some(value)` does; one
			// that may be `undefined` goes where it may not as what it holds, as `unwrap`.
			// The string of a number union goes in as the union's own NaN.
			if (value.text !== undefined && fits(target, value)) return;
			// A union with a string that may be `undefined` goes in as the union, as `unwrap`.
			if (
				value.type !== null &&
				unionLiteralOf(target) !== null &&
				optionalBase(value.type) === target
			) {
				return;
			}
			const base = optionalBase(target);
			const held = optionalBase(value.type);
			if (base !== null && held === null) {
				store(base, value, node);
				return;
			}
			if (base === null && held !== null) {
				store(target, { ...value, type: held }, node);
				return;
			}
			// Two numbers that may both be absent, alike: what they hold is checked.
			if (
				base !== null &&
				held !== null &&
				NUMBER_TYPES.has(base) &&
				NUMBER_TYPES.has(held) &&
				target.slice(base.length) === value.type.slice(held.length)
			) {
				store(base, { ...value, type: held }, node);
				return;
			}
			// `null` and `undefined` are one `None` of a pointer: a record's, an array's, an instance's.
			if (
				base !== null &&
				held !== null &&
				(RECORD_SHAPES.has(base) ||
					(classes.has(base) && mayBeClass(held, base)) ||
					(base === held && (listElement(base) !== null || base === "string")))
			) {
				store(base, { ...value, type: held }, node);
				return;
			}
			// A number, a string or the record a boxed value holds goes in boxed.
			const boxed = boxedOf(unwrapped(target));
			if (boxed !== null) {
				const held = /** @type {string} */ (unwrapped(value.type));
				const inner = boxedOf(held);
				if (
					held === "string" ||
					NUMBER_TYPES.has(held) ||
					(held === "bool" && boxed.bool) ||
					(inner !== null &&
						(inner.pointer === null || inner.pointer === boxed.pointer) &&
						(!inner.bool || boxed.bool))
				) {
					return;
				}
				if (boxed.pointer !== null) {
					store(boxed.pointer, value, node);
					return;
				}
			}
			// An array of `T` goes where one of `T | null` does when both are held
			// alike: a double's `null` is a NaN of its own, a pointer's or a `NonZeroI32`'s is `0`.
			const wantedItem = listElement(target);
			const givenItem = listElement(value.type);
			// The other way only by a cast, `/** @type {T[]} */ (scratch)`, unchecked.
			const [wider, narrower] =
				wantedItem !== null &&
				givenItem !== null &&
				optionalBase(givenItem) === wantedItem &&
				isCast(node)
					? [givenItem, wantedItem]
					: [wantedItem, givenItem];
			if (
				wider !== null &&
				narrower !== null &&
				optionalBase(wider) === narrower &&
				heldAlike(narrower)
			) {
				return;
			}
			// A record goes where the one of its shape with a `Cell` goes, as in TypeScript.
			if (withoutCells(target) === withoutCells(value.type)) return;
			// One form of a record family goes where another goes: one layout.
			if (
				familyOf(target) !== null &&
				familyOf(target) === familyOf(value.type)
			) {
				return;
			}
			// `T | null` or `T | undefined` into `T | null | undefined`, which holds
			// both nothings alike.
			if (
				value.type !== null &&
				(value.type.endsWith(" | null")
					? target === `${value.type} | undefined`
					: value.type.endsWith(" | undefined") &&
						target === `${value.type.slice(0, -12)} | null | undefined`)
			) {
				return;
			}
			// A host's function, `options.parseError`, is kept as a function value.
			if (value.type === "Function" && functionOf(target) !== null) return;
			// A closure is passed as its signature's function type.
			if (functionOf(target) !== null && value.type.startsWith(CLOSURE)) {
				const closure = /** @type {Signature} */ (signatures.get(value.type));
				if (functionTypeOf(closure) === target) return;
				value = of(functionTypeOf(closure));
			}
			if (fits(target, value) || leavesOut(value, target)) return;
			// A function taking a base class goes where one taking its subclass is called.
			const wantedCall = functionOf(unwrapped(target));
			const givenCall =
				value.type === null ? null : functionOf(unwrapped(value.type));
			if (
				wantedCall !== null &&
				givenCall !== null &&
				wantedCall.parameters.length === givenCall.parameters.length &&
				wantedCall.returns === givenCall.returns &&
				givenCall.parameters.every(
					(type, i) =>
						type === wantedCall.parameters[i] ||
						extendsClass(wantedCall.parameters[i], type)
				)
			) {
				return;
			}
			// A subclass's method goes where one of its base's goes, as in TypeScript:
			// the instance's class is checked as it is called.
			if (
				wantedCall !== null &&
				givenCall !== null &&
				wantedCall.parameters.length > 0 &&
				methodReceivers.get(node) === givenCall.parameters[0] &&
				extendsClass(givenCall.parameters[0], wantedCall.parameters[0])
			) {
				const taken = functionTypeOf({
					.../** @type {Signature} */ (givenCall),
					parameters: [
						wantedCall.parameters[0],
						...givenCall.parameters.slice(1)
					]
				});
				if (
					taken === unwrapped(target) ||
					fits(target, { type: taken, literal: null, float: false })
				) {
					return;
				}
			}
			// A number goes where an integer goes, checked when it runs: an exact
			// integer, or the program stops, as Rust's `try_into().unwrap()` does.
			if (
				SMALL_INTEGERS.has(target) &&
				value.literal === null &&
				(value.type === "f64" ||
					value.type === "f32" ||
					SMALL_INTEGERS.has(/** @type {string} */ (value.type)))
			) {
				return;
			}
			// One a union may hold goes where one of its classes goes, checked when it
			// runs, as Rust's `let Definition::Variable(v) = x else { panic!() }`.
			if (
				value.type !== null &&
				classes.has(target) &&
				(extendsClass(value.type, target) ||
					(UNION_CLASSES.has(value.type) && mayBeClass(value.type, target)))
			) {
				return;
			}
			if (value.literal !== null && sameKind(target, value)) {
				report(
					"literal-out-of-range",
					site.start(node),
					`${describe(value)} does not fit in \`${target}\``
				);
				return;
			}
			report(
				"mismatched-types",
				site.start(node),
				`expected \`${target}\`, found ${describe(value)}`
			);
		};

		/**
		 * `c ? { ...table } : {}`: an object literal beside a dictionary is one of its type.
		 * @param {number} consequent one side of a choice
		 * @param {Typed} first its type
		 * @param {number} alternate the other side
		 * @param {Typed} second its type
		 * @returns {Typed | null} the dictionary both are, `null` for any other choice
		 */
		const metEntries = (consequent, first, alternate, second) => {
			for (const [literal, typed, other] of /** @type {const} */ ([
				[consequent, first, second],
				[alternate, second, first]
			])) {
				if (!objectItems.has(literal) || mapTypes(other.type) === null) {
					continue;
				}
				store(other.type, typed, literal);
				return of(/** @type {string} */ (other.type));
			}
			return null;
		};

		/**
		 * @param {Typed} named a value
		 * @param {string} target a type
		 * @returns {boolean} whether it is a function's name, and the target is its type but for last parameters a call may leave out
		 */
		const leavesOut = ({ type, required }, target) => {
			if (required === undefined) return false;
			const given = functionOf(type);
			const wanted = functionOf(unwrapped(target));
			return (
				given !== null &&
				wanted !== null &&
				given.returns === wanted.returns &&
				given.parameters.length > wanted.parameters.length &&
				required <= wanted.parameters.length &&
				wanted.parameters.every((each, i) => each === given.parameters[i])
			);
		};

		/**
		 * @param {Typed} written one operand
		 * @param {Typed} other the other
		 * @param {number} node the expression
		 * @returns {Typed} the type they share
		 */
		const unify = (written, other, node) => {
			if (written.type === null || other.type === null) return UNKNOWN;
			// `log === true` of a `bool | C`, or of a `bool | "never"`: compared as
			// the boolean it may be.
			/**
			 * @param {string} type an operand's type
			 * @returns {boolean} whether it may be a boolean, or else something else
			 */
			const holdsBool = (type) =>
				boolClassOf(type) !== null ||
				/^bool \| "[^"]*"$/.test(optionalBase(type) || type);
			if (
				(holdsBool(written.type) && other.type === "bool") ||
				(holdsBool(other.type) && written.type === "bool")
			) {
				return of("bool");
			}
			// The string of a number or boolean union meets the union: `f64 | "latest"`.
			for (const [text, union] of [
				[written, other],
				[other, written]
			]) {
				const type = /** @type {string} */ (union.type);
				const base = optionalBase(type);
				const kept =
					unionLiteralOf(type) || (base === null ? null : unionLiteralOf(base));
				if (text.text !== undefined && kept !== null && text.text === kept) {
					return of(
						unionLiteralOf(type) === null ? /** @type {string} */ (base) : type
					);
				}
			}
			// A boxed value meets a number or a string as the value it may hold.
			for (const [box, held] of [
				[written, other],
				[other, written]
			]) {
				if (
					boxedOf(unwrapped(box.type)) !== null &&
					(held.type === "string" ||
						held.type === "bool" ||
						held.literal !== null ||
						NUMBER_TYPES.has(/** @type {string} */ (unwrapped(held.type))))
				) {
					return of(/** @type {string} */ (box.type));
				}
			}
			// `f64 | "latest"` meets a number as a number: the string's NaN compares
			// and adds as the string does, which JavaScript turns into `NaN`.
			for (const [number, union] of [
				[written, other],
				[other, written]
			]) {
				const type = /** @type {string} */ (union.type);
				if (
					floatLiteralOf(optionalBase(type) || type) !== null &&
					(number.literal !== null ||
						DOUBLES.has(/** @type {string} */ (unwrapped(number.type))))
				) {
					return of("f64");
				}
			}
			// A value that may be `undefined` is used as what it holds, as `unwrap` reads it.
			const left = {
				...written,
				type: /** @type {string} */ (unwrapped(written.type))
			};
			const right = {
				...other,
				type: /** @type {string} */ (unwrapped(other.type))
			};
			if (left.literal !== null && right.literal !== null) {
				return {
					type: left.float || right.float ? "f64" : left.type,
					literal: null,
					float: false
				};
			}
			if (right.literal !== null && fits(left.type, right)) {
				return left;
			}
			if (left.literal !== null && fits(right.type, left)) {
				return right;
			}
			if (left.type === right.type) {
				return { type: left.type, literal: null, float: left.float };
			}
			// `c ? this.read : this.readWith`, the second with parameters a call may
			// leave out: one called with what both take.
			for (const [named, fewer] of [
				[left, right],
				[right, left]
			]) {
				if (leavesOut(named, fewer.type)) return of(fewer.type);
			}
			// An integer widens to a wider integer as it does when stored: same value.
			for (const [narrow, wide] of [
				[left, right],
				[right, left]
			]) {
				if (
					SMALL_INTEGERS.has(narrow.type) &&
					SMALL_INTEGERS.has(wide.type) &&
					fits(wide.type, narrow)
				) {
					return of(wide.type);
				}
			}
			// Else two numbers meet as JavaScript's do, as doubles: every `i32`, `u32` and `f32` fits one.
			if (DOUBLES.has(left.type) && DOUBLES.has(right.type)) return of("f64");
			report(
				"mixed-types",
				site.start(node),
				`${describe(left)} and ${describe(
					right
				)} in one expression; convert one first`
			);
			return UNKNOWN;
		};

		/**
		 * @param {number} node a call or `new`
		 * @param {Typed[]} args its arguments' types
		 * @param {Signature} signature what it calls
		 */
		const storeArguments = (node, args, signature) => {
			const last = signature.parameters.length - 1;
			for (let i = 0; i < args.length; i++) {
				const argument = site.field(i, Field.arguments, node);
				// What a rest parameter collects is each one of its array's items.
				if (signature.rest === true && i >= last) {
					store(listElement(signature.parameters[last]), args[i], argument);
					continue;
				}
				if (isFunctionNodeAt(site, argument)) {
					const parameter = functionOf(
						unwrapped(signature.parameters[i] || null)
					);
					if (parameter === null) {
						report(
							"mismatched-types",
							site.start(argument),
							"a callback is passed where no function goes"
						);
					} else {
						// One a constructor keeps is called later, lending its parameters
						// writable, as a stored field's callback is.
						checkCallback(
							argument,
							parameter.parameters,
							parameter.returns,
							site.type(node) === NodeType.NewExpression
						);
					}
					continue;
				}
				const before = problems.length;
				// Where the callee makes a default, `null` is no left-out argument.
				const isMade =
					signature.made !== undefined &&
					signature.made[i] === true &&
					String(args[i].type).endsWith(" | null");
				store(
					signature.parameters[i] === undefined
						? null
						: isMade
							? unwrapped(signature.parameters[i])
							: signature.parameters[i],
					args[i],
					site.field(i, Field.arguments, node)
				);
				if (problems.length > before) namesBound(node, i, args[i], before);
			}
		};

		/**
		 * Says of an argument that is not what a template extends which bound that is.
		 * @param {number} node a call
		 * @param {number} i the argument's place
		 * @param {Typed} value its type
		 * @param {number} from the first problem found of it
		 */
		const namesBound = (node, i, value, from) => {
			const generic =
				site.type(node) === NodeType.CallExpression
					? genericAt(site.field(0, Field.callee, node))
					: undefined;
			if (generic === undefined || !generic.isBounded) return;
			const written = writtenParameterType(
				generic.doc,
				generic.parameters[i] || ""
			);
			const template = generic.templates.find(
				({ name }) =>
					written !== null &&
					withoutOwnership(written.replace(/[=]$/, "")).trim() === name
			);
			if (template === undefined || value.type === null) return;
			for (const problem of problems.slice(from)) {
				problem.message = `error[E0277]: the trait bound \`${recordShape(value.type)}: ${template.bound}\` is not satisfied`;
			}
		};

		/**
		 * @param {number} node a `new`
		 * @param {Signature | undefined} signature its class's constructor, when it has one
		 */
		const checkArguments = (node, signature) => {
			const count = site.fieldCount(Field.arguments, node);
			/** @type {Typed[]} */
			const args = [];
			for (let i = 0; i < count; i++) {
				args.push(typeOf(site.field(i, Field.arguments, node)));
			}
			if (signature !== undefined) storeArguments(node, args, signature);
		};

		/**
		 * @param {string} type an array's item type
		 * @returns {boolean} whether it is a string, perhaps absent
		 */
		const isTextItem = (type) =>
			type === "string" || optionalBase(type) === "string";

		/**
		 * @param {number} node what is spread
		 * @returns {string | null} the type of each item of a map's `keys()` or `values()`, or a set's
		 */
		const iteratedItem = (node) => {
			if (site.type(node) !== NodeType.CallExpression) return null;
			const items = iteratedTypes(node);
			return items === null || items.length !== 1 ? null : items[0];
		};

		/**
		 * @param {number} node an array literal
		 * @param {string} type the array type it is declared as
		 * @returns {Typed} that type, each item checked against its element type
		 */
		const arrayLiteral = (node, type) => {
			const element = /** @type {string} */ (listElement(type));
			const count = site.fieldCount(Field.elements, node);
			for (let i = 0; i < count; i++) {
				const item = site.field(i, Field.elements, node);
				if (item === 0) continue;
				if (site.type(item) === NodeType.SpreadElement) {
					const spread = typeOf(site.field(0, Field.argument, item)).type;
					store(
						element,
						of(
							listElement(spread) ||
								setElement(spread) ||
								iteratedItem(site.field(0, Field.argument, item))
						),
						item
					);
				} else {
					store(element, typeOf(item), item);
				}
			}
			if (facts) facts.types.set(rangeKey(site, node), type);
			return of(type);
		};

		/**
		 * @param {number} node `new Map(entries)` or `new Set(items)` with an array literal, or none
		 * @param {string} type the map or set type it is declared as
		 * @returns {Typed} that type, each key, value and item checked against it
		 */
		const collectionLiteral = (node, type) => {
			const mapped = mapTypes(type);
			const items =
				site.fieldCount(Field.arguments, node) === 1
					? site.field(0, Field.arguments, node)
					: 0;
			if (items !== 0 && site.type(items) === NodeType.ArrayExpression) {
				const count = site.fieldCount(Field.elements, items);
				for (let i = 0; i < count; i++) {
					const item = site.field(i, Field.elements, items);
					if (item === 0) continue;
					if (mapped === null) {
						store(setElement(type), typeOf(item), item);
					} else if (
						site.type(item) === NodeType.ArrayExpression &&
						site.fieldCount(Field.elements, item) === 2
					) {
						const key = site.field(0, Field.elements, item);
						const value = site.field(1, Field.elements, item);
						store(mapped.key, typeOf(key), key);
						store(mapped.value, typeOf(value), value);
					}
				}
			} else if (items !== 0) {
				typeOf(items);
			}
			if (facts) facts.types.set(rangeKey(site, node), type);
			return of(type);
		};

		/**
		 * @param {number} node what a `for…of` iterates
		 * @returns {string[] | null} the type of each item, or of a map's key and value; `null` when it is not iterable
		 */
		const iteratedTypes = (node) => {
			const callee =
				site.type(node) === NodeType.CallExpression &&
				site.fieldCount(Field.arguments, node) === 0
					? site.field(0, Field.callee, node)
					: 0;
			if (
				callee !== 0 &&
				site.type(callee) === NodeType.MemberExpression &&
				!site.flag(Flag.computed, callee)
			) {
				const type = unwrapped(
					typeOf(site.field(0, Field.object, callee)).type
				);
				const mapped = mapTypes(type);
				const element = setElement(type);
				const method = site.name(site.field(0, Field.property, callee));
				if (method === "keys" && mapped !== null) return [mapped.key];
				if (method === "values" && mapped !== null) return [mapped.value];
				if (method === "entries" && mapped !== null) {
					return [mapped.key, mapped.value];
				}
				if ((method === "keys" || method === "values") && element !== null) {
					return [element];
				}
			}
			// One that may be `null` is iterated as what it holds.
			const type = unwrapped(typeOf(node).type);
			const listed = listElement(type);
			if (listed !== null) return [listed];
			if (type === "string") return ["string"];
			const mapped = mapTypes(type);
			if (mapped !== null) return [mapped.key, mapped.value];
			const element = setElement(type);
			return element === null ? null : [element];
		};

		// Each call or `new` of a generic whose types its arguments do not tell, by
		// its node: what is known of them, till it is stored where a type is written.
		/** @type {Map<number, { named: number, generic: Generic, found: Map<string, string>, isTold: boolean, isFixed: boolean }>} */
		const waiting = new Map();

		/**
		 * @param {number} named a name
		 * @returns {Generic | undefined} the generic it is, no local hiding it
		 */
		const genericAt = (named) =>
			copies !== null &&
			site.type(named) === NodeType.Identifier &&
			// What that gives is another name of the function it is given.
			site.name(named) !== "makeCacheable" &&
			lookup(site.name(named)) === null
				? generics.get(site.name(named))
				: undefined;

		/**
		 * @param {Typed} value what a call passes
		 * @param {number} node the argument
		 * @returns {string | null} its type where nothing says which it takes: a number written in place is JavaScript's, a double
		 */
		const givenType = (value, node) => {
			if (value.literal !== null) {
				return typeof value.literal === "bigint" ? value.type : "f64";
			}
			const items = arrayItems.get(node);
			if (items !== undefined && items.length > 0) {
				const [first, ...rest] = items.map(([item, typed]) =>
					givenType(typed, item)
				);
				const element = rest.reduce(
					(met, type) =>
						met === null || type === null ? null : metTypes(met, type),
					first
				);
				return element === null ? null : `Array<${element}>`;
			}
			const fields = objectItems.get(node);
			if (fields !== undefined) {
				const types = fields.map(([, item, typed]) => givenType(typed, item));
				return types.includes(null)
					? null
					: addRecord(
							fields.map(([name], i) => [
								name,
								/** @type {string} */ (types[i])
							])
						);
			}
			return value.type !== null && value.type.startsWith(CLOSURE)
				? functionTypeOf(/** @type {Signature} */ (signatures.get(value.type)))
				: value.type;
		};

		/**
		 * Finds the types a call gives a generic: from its arguments, those with a
		 * type of their own first, then literals, then callbacks written in place,
		 * whose parameters the others type.
		 * @param {Generic} generic what is called
		 * @param {number} node the call or `new`
		 * @returns {{ found: Map<string, string>, isWhole: boolean }} the type of each template known, and whether each argument that tells one has a type
		 */
		const inferGiven = (generic, node) => {
			/** @type {Map<string, string>} */
			const found = new Map();
			let isWhole = true;
			const names = generic.templates.map(({ name }) => name);
			const last = generic.parameters.length - 1;
			/**
			 * @param {string} parameter what an argument is given to
			 * @param {string} written its type as written
			 * @param {string} type the argument's
			 * @param {boolean} isWeak whether it is a literal's
			 */
			const bindArgument = (parameter, written, type, isWeak) => {
				// `Iterable<T>` is what a call gives: a set, not only an array.
				const container = /^(Iterable|ArrayLike)</.exec(
					withoutOwnership(written).trim()
				);
				const held = /** @type {string} */ (unwrapped(type));
				if (
					container !== null &&
					(container[1] === "ArrayLike" || setElement(held) !== null)
				) {
					found.set(CONTAINER + parameter, held);
				}
				bindTemplates(generic, written, type, found, isWeak);
			};
			/** @type {[number, Typed, string, string][]} */
			const literals = [];
			/** @type {[number, string][]} */
			const callbacks = [];
			for (let i = 0; i < site.fieldCount(Field.arguments, node); i++) {
				const argument = site.field(i, Field.arguments, node);
				const isRest = generic.hasRest && i >= last;
				const parameter = generic.parameters[isRest ? last : i] || "";
				const tag = writtenParameterType(generic.doc, parameter);
				const passed = genericAt(argument);
				if (
					isFunctionNodeAt(site, argument) ||
					(passed !== undefined &&
						passed.kind === "function" &&
						!isTyped(passed))
				) {
					if (tag !== null) callbacks.push([argument, tag]);
					continue;
				}
				const value = typeOf(argument);
				if (tag === null || !namesRegExp(names).test(tag)) continue;
				const written = tag.replace(/^\.\.\./, "").replace(/[=]$/, "");
				if (isAbsentLiteral(argument)) continue;
				if (
					value.literal !== null ||
					arrayItems.has(argument) ||
					objectItems.has(argument)
				) {
					literals.push([argument, value, written, parameter]);
				} else if (value.type === null || value.type === "Function") {
					isWhole = false;
				} else {
					bindArgument(
						parameter,
						written,
						/** @type {string} */ (givenType(value, argument)),
						false
					);
				}
			}
			for (const [argument, value, written, parameter] of literals) {
				const type = givenType(value, argument);
				if (type !== null) bindArgument(parameter, written, type, true);
				else if ((arrayItems.get(argument) || [0]).length > 0) isWhole = false;
			}
			for (const [argument, written] of callbacks) {
				if (!namesRegExp(names).test(written)) continue;
				const known = withoutOwnership(
					templatesIn(generic, written, found)
				).trim();
				const fn = functionType(expandedTypedef(generic, known) || known);
				if (fn === null) continue;
				const passed = genericAt(argument);
				const taken = fn.parameters
					.slice(
						0,
						passed === undefined
							? site.fieldCount(Field.params, argument)
							: passed.parameters.length
					)
					.map((type) => typeInGeneric(generic, type));
				if (taken.includes(null)) {
					isWhole = false;
					continue;
				}
				const returns = typeInGeneric(generic, fn.returns);
				const parameters = /** @type {string[]} */ (taken);
				const returned =
					passed === undefined
						? checkCallback(argument, parameters, returns)
						: passCopy(argument, passed, { parameters, returns });
				if (returns !== null) continue;
				if (returned === null) isWhole = false;
				else bindTemplates(generic, fn.returns, returned, found);
			}
			return { found, isWhole };
		};

		/**
		 * @param {number} named where a generic is named
		 * @param {Generic} generic the generic
		 * @param {Map<string, string>} found the type of each template known
		 * @returns {Typed | null} what a call of the copy for them gives, `null` when one is not known
		 */
		const useCopy = (named, generic, found) => {
			if (copies === null) return null;
			/** @type {string[]} */
			const given = [];
			const isTold = generic.templates.every(({ name }) => found.has(name));
			for (const { name, bound, fallback } of generic.templates) {
				const type =
					found.get(name) ||
					(fallback === null ? null : typeInGeneric(generic, fallback));
				if (type === null) return null;
				const unmet = bound === null ? null : unmetBound(generic, bound, type);
				if (unmet !== null) {
					report(
						"generic-types",
						site.start(named),
						`error[E0277]: the trait bound \`${recordShape(type)}: ${bound}\` is not satisfied: ${unmet}`
					);
					return UNKNOWN;
				}
				given.push(type);
			}
			const copy = copies.copyFor(
				generic,
				given.map(givenOf),
				generic.parameters.flatMap((name) => {
					const type = found.get(CONTAINER + name);
					return type === undefined ? [] : [[name, givenOf(type)]];
				}),
				filename
			);
			if (copy === null) {
				report(
					"generic-types",
					site.start(named),
					`reached the recursion limit while instantiating \`${generic.name}\`: each copy calls one of a deeper type`
				);
				return UNKNOWN;
			}
			copies[isTold ? "use" : "useDefault"](filename, site.start(named), copy);
			if (generic.kind === "class") return of(copy.name);
			// One overriding a method that is no generic is what a call of that runs.
			if (generic.kind === "method") {
				const method = generic.name.slice(generic.name.indexOf(".") + 1);
				for (
					let at = parents.get(generic.owner);
					at !== undefined;
					at = parents.get(at)
				) {
					const above = signatures.get(`${at}.${method}`);
					if (above !== undefined && above.isGeneric !== true) {
						copies.noteOverriding(generic);
					}
				}
			}
			const returns =
				types.tagType(generic.doc, "returns") ||
				types.tagType(generic.doc, "return");
			return of(
				returns === null
					? "void"
					: typeInGeneric(generic, templatesIn(generic, returns, found))
			);
		};

		/**
		 * @param {number} node where a generic function is named as a value
		 * @param {Generic} generic the function
		 * @param {{ parameters: string[], returns: string | null }} given what it is called with, and returns, `null` for anything
		 * @returns {string | null} what its copy returns
		 */
		const passCopy = (node, generic, { parameters, returns }) => {
			/** @type {Map<string, string>} */
			const found = new Map();
			for (const [i, name] of generic.parameters.entries()) {
				const written = writtenParameterType(generic.doc, name);
				if (written !== null && i < parameters.length) {
					bindTemplates(generic, written, parameters[i], found);
				}
			}
			const written = types.tagType(generic.doc, "returns");
			if (written !== null && returns !== null) {
				bindTemplates(generic, written, returns, found);
			}
			const made = useCopy(node, generic, found);
			if (made === null) refuseUntyped(node, generic);
			return made === null ? null : made.type;
		};

		/**
		 * @param {number} node where a generic is named
		 * @param {Generic} generic the generic
		 */
		const refuseUntyped = (node, generic) => {
			const names = generic.templates.map(({ name }) => `\`${name}\``);
			report(
				"generic-types",
				site.start(node),
				`error[E0282]: type annotations needed: nothing here says what ${names.join(
					" and "
				)} of \`${generic.name.replace(/^exports\$|^.*\./, "")}\` ${names.length === 1 ? "is" : "are"}; ${
					generic.kind === "class"
						? `write \`@type {${generic.name}<…>}\` where it goes`
						: "give its arguments or where its result goes a type"
				}`
			);
		};

		/**
		 * A function whose templates have bounds is compiled for those; one that
		 * returns what it is given is copied for a class extending its bound.
		 * @param {number} node a call
		 * @param {number} named where it names what it calls
		 * @param {Generic} generic what that is
		 * @returns {Typed | null} what it gives, `null` where it is called as it is written
		 */
		const typeOfBounded = (node, named, generic) => {
			if (copies === null) return null;
			const returns = types.tagType(generic.doc, "returns");
			const names = generic.templates.map(({ name }) => name);
			if (returns !== null && namesRegExp(names).test(returns)) {
				const { found, isWhole } = inferGiven(generic, node);
				/**
				 * @param {Template} template a template
				 * @returns {boolean} whether what is given for it extends its bound
				 */
				const isNarrower = ({ name, bound }) => {
					const type = found.get(name) || null;
					const wanted = typeInGeneric(generic, String(bound));
					return (
						type !== null &&
						wanted !== null &&
						classes.has(type) &&
						type !== unwrapped(wanted) &&
						!UNION_CLASSES.has(type) &&
						extendsClass(type, String(unwrapped(wanted)))
					);
				};
				if (
					isWhole &&
					names.every((name) => found.has(name)) &&
					generic.templates.some(isNarrower)
				) {
					return useCopy(named, generic, found);
				}
			}
			copies.keep(generic, filename);
			return null;
		};

		/**
		 * @param {number} node a call or `new`
		 * @returns {Typed | null} what it gives where what it calls is a generic, `null` for any other
		 */
		const typeOfGeneric = (node) => {
			if (copies === null) return null;
			const callee = site.field(0, Field.callee, node);
			// `holder.map(fn)`: a method, by the class of its instance.
			const isMethod =
				site.type(node) === NodeType.CallExpression &&
				site.type(callee) === NodeType.MemberExpression &&
				!site.flag(Flag.computed, callee);
			const named = isMethod ? site.field(0, Field.property, callee) : callee;
			const generic = !isMethod
				? genericAt(named)
				: copies.methodNames.has(site.name(named))
					? genericMethod(
							unwrapped(typeOf(site.field(0, Field.object, callee)).type),
							site.name(named)
						)
					: undefined;
			if (generic === undefined) return null;
			if (generic.isBounded) return typeOfBounded(node, named, generic);
			// Its types do not depend on the templates: called as it is written.
			const isFixed = isTyped(generic) && copies.isWritten(generic);
			if (isFixed && generic.kind !== "class") {
				copies.keep(generic, filename);
				return null;
			}
			const { found, isWhole } = inferGiven(generic, node);
			const made = isWhole ? useCopy(named, generic, found) : null;
			if (
				made !== null &&
				generic.templates.every(({ name }) => found.has(name))
			) {
				return made;
			}
			// A template's default stands till where it goes says otherwise.
			waiting.set(node, {
				named,
				generic,
				found,
				isTold: made !== null,
				isFixed: made === null && isFixed
			});
			const cast = castOf(node);
			if (cast !== null) {
				settle(node, cast);
				return of(cast);
			}
			if (made !== null || !isFixed) return made === null ? UNKNOWN : made;
			return of(generic.name);
		};

		/**
		 * Gives a generic's call the types where it goes writes, as Rust infers
		 * `let stack: Stack<f64> = Stack::new()`.
		 * @param {number} node a call or `new`
		 * @param {string} target the type it is stored as
		 * @returns {boolean} whether it is one that waited for it
		 */
		const settle = (node, target) => {
			const known = waiting.get(node);
			if (known === undefined) return false;
			const { named, generic, found } = known;
			const written =
				generic.kind === "class"
					? `${generic.name}<${generic.templates.map(({ name }) => name).join(", ")}>`
					: types.tagType(generic.doc, "returns") ||
						types.tagType(generic.doc, "return");
			if (written !== null) bindTemplates(generic, written, target, found);
			if (useCopy(named, generic, found) !== null) waiting.delete(node);
			return true;
		};

		/**
		 * @param {number} node a call
		 * @returns {Typed} what it returns
		 */
		const typeOfCall = (node) => {
			const generic = typeOfGeneric(node);
			if (generic !== null) return generic;
			const callee = site.field(0, Field.callee, node);
			const count = site.fieldCount(Field.arguments, node);
			const called = typeOfCallback(node, callee, count);
			if (called !== null) return called;
			// `fn.call(self, …)` of a function declared `@this {C}`.
			const bound =
				site.type(callee) === NodeType.MemberExpression &&
				!site.flag(Flag.computed, callee) &&
				site.type(site.field(0, Field.object, callee)) ===
					NodeType.Identifier &&
				site.name(site.field(0, Field.property, callee)) === "call"
					? signatures.get(site.name(site.field(0, Field.object, callee)))
					: undefined;
			if (bound !== undefined && bound.thisType !== undefined && count > 0) {
				store(
					bound.thisType,
					typeOf(site.field(0, Field.arguments, node)),
					site.field(0, Field.arguments, node)
				);
				for (let i = 1; i < count; i++) {
					const argument = site.field(i, Field.arguments, node);
					store(
						i - 1 < bound.parameters.length ? bound.parameters[i - 1] : null,
						typeOf(argument),
						argument
					);
				}
				return of(bound.returns);
			}
			// `update.call(self, …)` of a function value: `self` its first parameter.
			const valueType =
				site.type(callee) === NodeType.MemberExpression &&
				!site.flag(Flag.computed, callee) &&
				site.type(site.field(0, Field.object, callee)) ===
					NodeType.Identifier &&
				site.name(site.field(0, Field.property, callee)) === "call"
					? lookup(site.name(site.field(0, Field.object, callee)))
					: null;
			const valueFunction =
				valueType === null ? null : functionOf(unwrapped(valueType));
			if (valueFunction !== null) {
				for (let i = 0; i < count; i++) {
					const argument = site.field(i, Field.arguments, node);
					store(
						i < valueFunction.parameters.length
							? valueFunction.parameters[i]
							: null,
						typeOf(argument),
						argument
					);
				}
				return of(valueFunction.returns);
			}
			/** @type {Typed[]} */
			const args = [];
			for (let i = 0; i < count; i++) {
				const argument = site.field(i, Field.arguments, node);
				// A callback written in place is typed by the parameter it is passed to.
				args.push(
					isFunctionNodeAt(site, argument) ? UNKNOWN : typeOf(argument)
				);
			}
			// A union's method: of the one class that has it, as a field is read.
			const union =
				site.type(callee) === NodeType.MemberExpression &&
				!site.flag(Flag.computed, callee)
					? UNION_CLASSES.get(
							String(
								unwrapped(typeOf(site.field(0, Field.object, callee)).type)
							)
						)
					: undefined;
			if (union !== undefined) {
				const instance = site.field(0, Field.object, callee);
				const method = site.name(site.field(0, Field.property, callee));
				const holders = union.filter((member) => {
					if (namedClasses.has(member)) wantedClasses.add(member);
					return methodOf(member, method) !== undefined;
				});
				if (holders.length !== 1) return UNKNOWN;
				if (facts) facts.types.set(rangeKey(site, instance), holders[0]);
				const called = /** @type {Signature} */ (methodOf(holders[0], method));
				storeArguments(node, args, called);
				return of(called.returns);
			}
			// A field, an item or a call's result holding a function value,
			// `S._parseError(…)`, `all[i](…)` or `get()(…)`, not a method.
			const held =
				site.type(callee) === NodeType.CallExpression ||
				(site.type(callee) === NodeType.MemberExpression &&
					(site.flag(Flag.computed, callee) ||
						methodOf(
							unwrapped(typeOf(site.field(0, Field.object, callee)).type),
							site.name(site.field(0, Field.property, callee))
						) === undefined))
					? unwrapped(typeOf(callee).type)
					: null;
			if (functionOf(held) !== null) {
				const value = signatureOfFunctionType(/** @type {string} */ (held));
				storeArguments(node, args, value);
				return of(value.returns);
			}
			if (site.type(callee) === NodeType.Super) {
				const constructor = methodOf(typeOf(callee).type, "constructor");
				if (constructor !== undefined) storeArguments(node, args, constructor);
				return of("void");
			}
			if (site.type(callee) === NodeType.Identifier) {
				const written = site.name(callee);
				// `decode(…)` of `const decode = decodeEntities` calls that function.
				const name =
					aliases.has(written) && lookup(written) === null
						? /** @type {string} */ (aliases.get(written))
						: written;
				// A function of `@overload`s: the first copy its arguments fit.
				const copies =
					lookup(name) === null ? specializations.get(name) : undefined;
				if (copies !== undefined) {
					const chosen = copies.find((copy) => fitsCopy(node, copy));
					if (chosen === undefined) {
						report(
							"mismatched-types",
							site.start(node),
							`no \`@overload\` of \`${name}\` takes these arguments`
						);
						return UNKNOWN;
					}
					// Keyed by the copy it is in too: each copy of the caller may choose its own.
					if (facts) {
						facts.calls.set(
							`${copy === undefined ? "" : `${copy.name}@`}${rangeKey(site, node)}`,
							chosen.name
						);
					}
					const copied = /** @type {Signature} */ (signatures.get(chosen.name));
					for (const [i, place] of chosen.positions.entries()) {
						if (place >= args.length) break;
						store(
							copied.parameters[i],
							args[place],
							site.field(place, Field.arguments, node)
						);
					}
					return of(copied.returns);
				}
				// A closure the function defines is called by its binding, whose type names its signature.
				const local = lookup(name);
				// One that may be absent, called once tested, as its field above is.
				const present = unwrapped(local);
				const called = arrayOrFunctionOf(present) === null ? present : local;
				const signature =
					functionOf(called) !== null
						? signatureOfFunctionType(/** @type {string} */ (called))
						: signatures.get(
								local !== null && local.startsWith(CLOSURE) ? local : name
							);
				if (signature !== undefined) {
					storeArguments(node, args, signature);
					return of(signature.returns);
				}
				if (name === "BigInt") return of("i64");
				if (name === "Number" || name === "parseInt" || name === "parseFloat") {
					return of("f64");
				}
				if (name === "String" && args.length === 1) return of("string");
				if (name === "Boolean" && args.length === 1) return of("bool");
				if ((name === "isNaN" || name === "isFinite") && args.length === 1) {
					return of("bool");
				}
				return UNKNOWN;
			}
			if (
				site.type(callee) !== NodeType.MemberExpression ||
				site.flag(Flag.computed, callee)
			) {
				return UNKNOWN;
			}
			const object = site.field(0, Field.object, callee);
			const property = site.name(site.field(0, Field.property, callee));
			const owner =
				site.type(object) === NodeType.Identifier ? site.name(object) : "";
			// A namespace's function, `modes.initial(t)`.
			const namespaced = signatures.get(`${owner}.${property}`);
			if (namespaced !== undefined && namespaceTypes.has(owner)) {
				storeArguments(node, args, namespaced);
				return of(namespaced.returns);
			}
			if (
				owner === "String" &&
				(property === "fromCharCode" || property === "fromCodePoint") &&
				args.length > 0
			) {
				for (const [i, arg] of args.entries()) {
					store("i32", arg, site.field(i, Field.arguments, node));
				}
				return of("string");
			}
			if (
				owner === "Number" &&
				(property === "parseInt" || property === "parseFloat")
			) {
				return of("f64");
			}
			// `Object.keys(Enum)`: its members' names, in the order they are written.
			if (owner === "Object" && property === "keys" && args.length === 1) {
				const keyed = enumNamed(site.field(0, Field.arguments, node));
				if (keyed !== null) return of("Array<string>");
			}
			// `Object.keys(table)`: a dictionary's keys, in the order they were set.
			if (owner === "Object" && property === "keys" && args.length === 1) {
				const keys = mapTypes(args[0].type);
				return keys === null ? UNKNOWN : of(`Array<${keys.key}>`);
			}
			// `Object.assign(Object.create(null), { key: value })`: a dictionary's entries.
			if (owner === "Object" && property === "assign" && args.length === 2) {
				assigned.set(node, site.field(1, Field.arguments, node));
				return UNKNOWN;
			}
			// `Object.freeze(value)` is the value: a record's fields are fixed already.
			if (owner === "Object" && property === "freeze" && args.length === 1) {
				frozen.set(node, site.field(0, Field.arguments, node));
				return args[0];
			}
			const receiver = unwrapped(typeOf(object).type);
			const listed = listElement(receiver);
			const typed = ARRAY_ELEMENTS.get(/** @type {string} */ (receiver));
			// `a.copyWithin(to, from, end)` of a typed array, its items moved.
			if (
				typed !== undefined &&
				property === "copyWithin" &&
				(args.length === 2 || args.length === 3)
			) {
				for (const [i, arg] of args.entries()) {
					store("i32", arg, site.field(i, Field.arguments, node));
				}
				return of("void");
			}
			// `a.set(b, at)` of a typed array of one class, and `fill` of copied items.
			if (
				typed !== undefined &&
				property === "set" &&
				(args.length === 1 || args.length === 2) &&
				args[0].type === receiver
			) {
				if (args.length === 2) {
					store("i32", args[1], site.field(1, Field.arguments, node));
				}
				return of("void");
			}
			const filled =
				typed !== undefined
					? typed
					: listed !== null &&
						  isValueType(listed) &&
						  optionalBase(listed) === null
						? listed
						: null;
			if (
				filled !== null &&
				property === "fill" &&
				args.length > 0 &&
				args.length < 4
			) {
				store(filled, args[0], site.field(0, Field.arguments, node));
				for (let i = 1; i < args.length; i++) {
					store("i32", args[i], site.field(i, Field.arguments, node));
				}
				// `new Int8Array(n).fill(-1)`: the new array, filled.
				return of(
					typed !== undefined && site.type(object) === NodeType.NewExpression
						? /** @type {string} */ (receiver)
						: "void"
				);
			}
			if (listed !== null) {
				if (property === "push" && args.length > 0) {
					for (const [i, arg] of args.entries()) {
						store(listed, arg, site.field(i, Field.arguments, node));
					}
					return of("i32");
				}
				// Searching and removing copied items: no item moves out. An instance
				// is found by its address, as JavaScript compares objects.
				if (
					(property === "includes" || property === "indexOf") &&
					args.length === 1 &&
					(isValueType(listed) || classes.has(listed)) &&
					optionalBase(listed) === null
				) {
					store(listed, args[0], site.field(0, Field.arguments, node));
					return of(property === "includes" ? "bool" : "i32");
				}
				// `items.slice(start, end)`: a new array of the copied items between.
				if (
					property === "slice" &&
					args.length <= 2 &&
					isValueType(listed) &&
					functionOf(unwrapped(listed)) === null
				) {
					for (const [i, arg] of args.entries()) {
						store("i32", arg, site.field(i, Field.arguments, node));
					}
					return of(`Array<${listed}>`);
				}
				if (
					property === "splice" &&
					args.length >= 2 &&
					isValueType(listed) &&
					optionalBase(listed) === null
				) {
					for (const [i, arg] of args.entries()) {
						store(
							i < 2 ? "i32" : listed,
							arg,
							site.field(i, Field.arguments, node)
						);
					}
					return of("void");
				}
				// `items.concat(more)`: a new array of both's items.
				if (
					property === "concat" &&
					args.length === 1 &&
					(args[0].type === receiver ||
						arrayItems.has(site.field(0, Field.arguments, node))) &&
					isValueType(listed) &&
					functionOf(unwrapped(listed)) === null
				) {
					store(receiver, args[0], site.field(0, Field.arguments, node));
					return of(/** @type {string} */ (receiver));
				}
				if (property === "join" && args.length <= 1 && isTextItem(listed)) {
					if (args.length === 1) {
						store("string", args[0], site.field(0, Field.arguments, node));
					}
					return of("string");
				}
				// In place, giving the array itself.
				if (
					args.length === 0 &&
					(property === "reverse" ||
						(property === "sort" && listed === "string"))
				) {
					return of(receiver);
				}
				if (property === "lastIndexOf" && args.length === 1) {
					if (!isValueType(listed) || optionalBase(listed) !== null) {
						return UNKNOWN;
					}
					store(listed, args[0], site.field(0, Field.arguments, node));
					return of("i32");
				}
				if (property === "unshift" && args.length === 1) {
					store(listed, args[0], site.field(0, Field.arguments, node));
					return of("i32");
				}
				return (property === "pop" || property === "shift") && args.length === 0
					? of(listed)
					: UNKNOWN;
			}
			const mapped = mapTypes(receiver);
			const key = mapped === null ? setElement(receiver) : mapped.key;
			if (key !== null) {
				if (args.length > 0) {
					store(
						rawTargetOf(key) || key,
						args[0],
						site.field(0, Field.arguments, node)
					);
				}
				if (
					args.length === 1 &&
					(property === "has" || property === "delete")
				) {
					return of("bool");
				}
				// A missing key gives `undefined`, as Rust's `get` gives `None`; an owned
				// value is lent, read as present where it is used.
				if (mapped !== null && property === "get" && args.length === 1) {
					return of(
						optionalBase(mapped.value) === null &&
							(DOUBLES.has(mapped.value) ||
								mapped.value === "string" ||
								mapped.value === "bool" ||
								boxedOf(mapped.value) !== null ||
								functionOf(mapped.value) !== null)
							? optionalOf(mapped.value)
							: mapped.value
					);
				}
				if (mapped !== null && property === "set" && args.length === 2) {
					store(mapped.value, args[1], site.field(1, Field.arguments, node));
					return of("void");
				}
				if (mapped === null && property === "add" && args.length === 1) {
					return of("void");
				}
				return property === "clear" && args.length === 0 ? of("void") : UNKNOWN;
			}
			if (receiver !== null && hostTypes.has(receiver)) {
				if (facts) facts.types.set(rangeKey(site, object), receiver);
				const called = hostMember(receiver, property);
				if (called === null || called.parameters === null) return UNKNOWN;
				storeArguments(node, args, {
					parameters: called.parameters,
					returns: called.returns,
					modes: called.parameters.map(() => "borrow"),
					mutatesThis: false,
					drops: false,
					required: 0
				});
				return of(called.returns);
			}
			if (receiver === "RegExp") {
				if (args.length !== 1) return UNKNOWN;
				if (property !== "test" && property !== "exec") return UNKNOWN;
				store("string", args[0], site.field(0, Field.arguments, node));
				return of(property === "test" ? "bool" : `${MATCH} | null`);
			}
			// A regular expression's matches in a string: `match`, `search`, `replace`, `split`.
			if (
				receiver === "string" &&
				args.length > 0 &&
				args[0].type === "RegExp"
			) {
				const argument = (/** @type {number} */ i) =>
					site.field(i, Field.arguments, node);
				if (property === "match" && args.length === 1) {
					const flags = regexpFlagsOf(argument(0));
					if (flags === null) return UNKNOWN;
					return of(
						flags.includes("g") ? "Array<string> | null" : `${MATCH} | null`
					);
				}
				if (property === "search" && args.length === 1) return of("i32");
				if (property === "replace" && args.length === 2) {
					// A function replacing gets the match, then each group's text.
					if (isFunctionNodeAt(site, argument(1))) {
						checkCallback(
							argument(1),
							Array.from(
								{ length: site.fieldCount(Field.params, argument(1)) },
								() => "string"
							),
							"string"
						);
					} else {
						// A function's name or a closure: a group taking no part may give `undefined`.
						const passed = args[1].type;
						const typed = functionOf(
							passed !== null && passed.startsWith(CLOSURE)
								? functionTypeOf(
										/** @type {Signature} */ (signatures.get(passed))
									)
								: passed
						);
						store(
							typed === null
								? "string"
								: `(${typed.parameters
										.map((type, i) =>
											i > 0 && type === "string | undefined" ? type : "string"
										)
										.join(", ")}) => string`,
							args[1],
							argument(1)
						);
					}
					return of("string");
				}
				if (property === "split" && args.length <= 2) {
					if (args.length === 2) store("i32", args[1], argument(1));
					return of("Array<string>");
				}
				return UNKNOWN;
			}
			if (receiver === "string") {
				const method = STRING_METHODS.get(property);
				if (method === undefined) return UNKNOWN;
				storeArguments(node, args, method);
				return of(method.returns);
			}
			if (receiver !== null && classes.has(receiver)) {
				const method = methodOf(receiver, property);
				if (method !== undefined && method.isGeneric === true) {
					report(
						"generic-types",
						site.start(callee),
						genericMethodReason(property)
					);
				}
				if (method === undefined) return UNKNOWN;
				storeArguments(node, args, method);
				return of(method.returns);
			}
			if (owner === "Number" && NUMBER_TESTS.has(property)) return of("bool");
			if (owner === "Array" && property === "isArray" && args.length === 1) {
				return of("bool");
			}
			// A number's `toString()`, `toFixed(digits)` and `toPrecision(digits)`: its decimal text.
			if (
				receiver !== null &&
				NUMBER_TYPES.has(receiver) &&
				((property === "toString" && args.length < 2) ||
					((property === "toFixed" || property === "toPrecision") &&
						args.length === 1))
			) {
				if (args.length === 1) {
					store("i32", args[0], site.field(0, Field.arguments, node));
				}
				return of("string");
			}
			if (owner === "Math") {
				if (property === "imul" || property === "clz32") return of("i32");
				// The least or greatest of integers is one of them, so it keeps their type;
				// a `bigint` throws in `Math.min`, so `i64` stays out.
				if ((property === "min" || property === "max") && args.length > 1) {
					const named = args.find(
						({ type, literal }) =>
							literal === null && type !== null && SMALL_INTEGERS.has(type)
					);
					if (
						named !== undefined &&
						args.every((arg) => fits(/** @type {string} */ (named.type), arg))
					) {
						return of(named.type);
					}
				}
				if (property === "fround") return of("f32");
				return of("f64");
			}
			if (owner === "BigInt") {
				if (property === "asIntN") return of("i64");
				if (property === "asUintN") return of("u64");
			}
			return UNKNOWN;
		};

		/**
		 * `const [a, b] = pair` names a tuple's fields or an array's items;
		 * `const { a, b: c } = record`, a record's fields.
		 * @param {number} pattern an array or object pattern
		 * @param {string | null} type what it takes apart
		 * @returns {[number, string | null][]} each name it binds, with its type, `null` where it is not known
		 */
		const patternTypes = (pattern, type) => {
			if (type !== null && namedClasses.has(String(unwrapped(type)))) {
				wantedClasses.add(String(unwrapped(type)));
			}
			const record =
				type === null
					? undefined
					: classes.get(/** @type {string} */ (unwrapped(type)));
			const element = listElement(type);
			/** @type {[number, string | null][]} */
			const names = [];
			if (site.type(pattern) === NodeType.ArrayPattern) {
				const count = site.fieldCount(Field.elements, pattern);
				for (let i = 0; i < count; i++) {
					const name = site.field(i, Field.elements, pattern);
					if (name === 0 || site.type(name) !== NodeType.Identifier) continue;
					const field =
						record === undefined ? undefined : record.get(String(i));
					names.push([name, field === undefined ? element : field]);
				}
				return names;
			}
			// A host's object taken apart reads each member, a default where it is left out.
			const host = type === null ? undefined : hostTypes.get(type);
			const count = site.fieldCount(Field.properties, pattern);
			for (let i = 0; i < count; i++) {
				const property = site.field(i, Field.properties, pattern);
				if (site.type(property) !== NodeType.Property) continue;
				const key = site.field(0, Field.key, property);
				const value = site.field(0, Field.value, property);
				if (
					host !== undefined &&
					!site.flag(Flag.computed, property) &&
					site.type(key) === NodeType.Identifier
				) {
					const fallback =
						site.type(value) === NodeType.AssignmentPattern
							? site.field(0, Field.right, value)
							: 0;
					const name =
						fallback === 0 ? value : site.field(0, Field.left, value);
					if (site.type(name) !== NodeType.Identifier) continue;
					const member = hostMember(
						/** @type {string} */ (type),
						site.name(key)
					);
					const read =
						member === null ||
						(member.parameters !== null &&
							arrayOrFunctionOf(unwrapped(member.type)) === null)
							? null
							: member.type;
					if (fallback !== 0) typeOf(fallback);
					names.push([
						name,
						read !== null && fallback !== 0 && read === "string | undefined"
							? "string"
							: read
					]);
					continue;
				}
				const name = value;
				if (
					site.flag(Flag.computed, property) ||
					site.type(key) !== NodeType.Identifier ||
					site.type(name) !== NodeType.Identifier
				) {
					continue;
				}
				const field =
					record === undefined ? undefined : record.get(site.name(key));
				names.push([name, field === undefined ? null : field]);
			}
			return names;
		};

		/** @type {string | null} the type of the expression just read, without its `undefined` */
		let asserted = null;
		// The receiver of each call of a chain being read, with its type.
		/** @type {Map<number, Typed>} */
		const receivers = new Map();

		/**
		 * @param {number} node an expression
		 * @returns {Typed} its type, recorded in the facts
		 */
		const typeOf = (node) => {
			const read = receivers.get(node);
			if (read !== undefined) return read;
			const value = typeOfNode(node);
			asserted = unwrapped(value.type);
			if (facts) facts.types.set(rangeKey(site, node), value.type);
			// A cast down a class family, `/** @type {SyntaxError} */ (error)`, reads it
			// as that class; one of a union, as the class of it the cast names.
			const instance = unwrapped(value.type);
			if (
				(site.type(node) === NodeType.Identifier ||
					site.type(node) === NodeType.MemberExpression ||
					site.type(node) === NodeType.NewExpression) &&
				instance !== null &&
				classes.has(instance)
			) {
				// Read for the fields it adds too, `SyntaxError & { pos: number }`.
				const down = castOf(node);
				const wanted = unwrapped(down);
				if (
					down !== null &&
					wanted !== null &&
					wanted !== instance &&
					classes.has(wanted) &&
					(extendsClass(wanted, instance) ||
						(UNION_CLASSES.has(instance) && mayBeClass(instance, wanted)))
				) {
					if (facts) facts.types.set(rangeKey(site, node), down);
					return of(down);
				}
			}
			// `/** @type {T[]} */ (names)` of a `T[] | null`, an integer alike: Rust's `unwrap`.
			if (
				value.type !== null &&
				optionalBase(value.type) !== null &&
				(site.type(node) === NodeType.Identifier ||
					site.type(node) === NodeType.MemberExpression) &&
				instance !== null &&
				(classes.has(instance) ||
					listElement(instance) !== null ||
					mapTypes(instance) !== null ||
					setElement(instance) !== null ||
					ARRAY_ELEMENTS.has(instance) ||
					SMALL_INTEGERS.has(instance)) &&
				castOf(node) === instance
			) {
				if (facts) facts.types.set(rangeKey(site, node), instance);
				return of(instance);
			}
			// A cast of a number that may be absent to a number, `/** @type {number} */
			// (slot) | 0`: its double as it is, a NaN where absent.
			if (
				value.type !== null &&
				optionalBase(value.type) === "f64" &&
				castOf(node) === "f64"
			) {
				if (facts) {
					facts.types.set(rangeKey(site, node), "f64");
					facts.rawCasts.add(rangeKey(site, node));
				}
				return of("f64");
			}
			// A `NonZeroI32 | null` cast to an `i32`, `0` where absent, or an `i32`
			// perhaps absent cast to one, absent where `0`, as Rust's `NonZero::new` gives.
			const word = castOf(node);
			if (
				value.type !== null &&
				value.literal === null &&
				((word === "i32" && optionalBase(value.type) === "NonZeroI32") ||
					((value.type === "i32" || optionalBase(value.type) === "i32") &&
						optionalBase(word) === "NonZeroI32"))
			) {
				if (facts) {
					facts.types.set(rangeKey(site, node), word);
					facts.rawCasts.add(rangeKey(site, node));
				}
				return of(/** @type {string} */ (word));
			}
			// A cast of a boxed value to a type it holds, `/** @type {string} */ (value)`.
			const box =
				value.type === null
					? null
					: boxedOf(unwrapped(value.type) || value.type);
			if (box !== null) {
				const down = castOf(node);
				// Or to a boxed type holding less, `string | number` of a token's value.
				const narrower =
					down === null ? null : boxedOf(unwrapped(down) || down);
				if (
					down === "string" ||
					down === "f64" ||
					(down === "bool" && box.bool) ||
					(down !== null && down === box.pointer) ||
					(narrower !== null &&
						(!narrower.bool || box.bool) &&
						(narrower.pointer === null || narrower.pointer === box.pointer))
				) {
					if (facts) facts.types.set(rangeKey(site, node), down);
					return of(down);
				}
			}
			// An array of `T | null` cast to one of `T`, held alike: read as it, unchecked.
			const item = listElement(value.type);
			if (item !== null && optionalBase(item) !== null) {
				const down = castOf(node);
				const narrowed = down === null ? null : listElement(down);
				if (
					narrowed !== null &&
					optionalBase(item) === narrowed &&
					heldAlike(narrowed)
				) {
					if (facts) facts.types.set(rangeKey(site, node), down);
					return of(down);
				}
			}
			// A literal cast, `/** @type {T} */ ([…])`, is shaped as a `T`.
			const cast =
				site.type(node) === NodeType.ArrayExpression ||
				site.type(node) === NodeType.ObjectExpression
					? castOf(node)
					: null;
			if (cast === null) return value;
			store(cast, value, node);
			if (facts) facts.types.set(rangeKey(site, node), cast);
			return of(cast);
		};

		/**
		 * @param {number} node an expression
		 * @returns {string | null} the type a JSDoc cast right before its parentheses gives it
		 */
		const castOf = (node) => {
			if (site.type(node) === NodeType.ParenthesizedExpression) {
				return castOf(site.field(0, Field.expression, node));
			}
			const type = castBefore(code, comments, site.start(node));
			// What TypeScript's `x!` is read as: `x`, whatever its type, which is there.
			return type === "NonNullable" ? asserted : typeIn(type);
		};

		/**
		 * @param {string} type an array's item type `T`
		 * @returns {boolean} whether an item takes the same bytes as a `T | null`
		 */
		const heldAlike = (type) =>
			type === "f64" ||
			type === "NonZeroI32" ||
			classes.has(type) ||
			type.startsWith("record#");

		/**
		 * @param {number} node an expression
		 * @returns {boolean} whether a JSDoc cast is written right before its parentheses
		 */
		const isCast = (node) => {
			if (site.type(node) === NodeType.ParenthesizedExpression) {
				return isCast(site.field(0, Field.expression, node));
			}
			return castBefore(code, comments, site.start(node)) !== null;
		};

		/**
		 * @param {number} node a regular expression, written in place or a module-level one
		 * @returns {string | null} its flags, `null` when they are not known here
		 */
		const regexpFlagsOf = (node) => {
			if (site.type(node) === NodeType.Literal) {
				return /** @type {RegExp} */ (site.value(node)).flags;
			}
			const flags =
				site.type(node) === NodeType.Identifier
					? regexpFlags.get(site.name(node))
					: undefined;
			return flags === undefined ? null : flags;
		};

		/**
		 * @param {number} node an expression
		 * @returns {Typed} its type
		 */
		const typeOfNode = (node) => {
			switch (site.type(node)) {
				case NodeType.Literal:
					return site.value(node) instanceof RegExp
						? of("RegExp")
						: literalOf(site, node) || UNKNOWN;
				case NodeType.TemplateLiteral: {
					// Each part is written as `String(part)` writes it, as Rust's `format!`.
					for (let i = 0; i < site.fieldCount(Field.expressions, node); i++) {
						typeOf(site.field(i, Field.expressions, node));
					}
					return of("string");
				}
				case NodeType.Identifier: {
					const name = site.name(node);
					const type = lookup(name);
					// A class named as a value: `typeof C`, which `new` makes a `C` of.
					if (type === null && classes.has(name) && !signatures.has(name)) {
						return of(`typeof ${name}`);
					}
					// The global `NaN` and `Infinity`, which no local hides.
					if (type === null && (name === "NaN" || name === "Infinity")) {
						return of("f64");
					}
					const named = type === null ? signatures.get(name) : undefined;
					if (named === undefined) return of(type);
					// A function named as a value: its function type, a `@this` one's `this` first.
					return named.thisType === undefined
						? { ...of(functionTypeOf(named)), required: named.required }
						: {
								...of(
									functionTypeOf({
										...named,
										parameters: [named.thisType, ...named.parameters]
									})
								),
								required: named.required + 1
							};
				}
				case NodeType.UnaryExpression: {
					const operator = site.textOf(Part.operator, node);
					const argument = typeOf(site.field(0, Field.argument, node));
					if (operator === "!") return of("bool");
					if (operator === "~") return of("i32");
					if (operator === "+") return of("f64");
					// `typeof x`, compared with a literal: what the compiler tells from the type.
					if (operator === "typeof") return of("string");
					if (operator === "-") {
						if (argument.type === "NonZeroI32") return of("i32");
						return argument.literal === null
							? argument
							: { ...argument, literal: -argument.literal };
					}
					return UNKNOWN;
				}
				case NodeType.UpdateExpression: {
					const { type } = typeOf(site.field(0, Field.argument, node));
					if (unwrapped(type) === "NonZeroI32") {
						report(
							"mismatched-types",
							site.start(node),
							"a `NonZeroI32` is not counted up or down, as it could reach `0`"
						);
					}
					return of(type);
				}
				case NodeType.BinaryExpression: {
					const operator = /** @type {string} */ (
						site.textOf(Part.operator, node)
					);
					// `value instanceof Class`: a class's instance tested against one of its family.
					if (operator === "instanceof") {
						const tested = unwrapped(
							typeOf(site.field(0, Field.left, node)).type
						);
						const right = site.field(0, Field.right, node);
						const generic = genericAt(right);
						if (generic !== undefined && copies !== null && tested !== null) {
							// A generic class is the copy of it the value may be.
							const held = (UNION_CLASSES.get(tested) || [tested]).filter(
								(name) => {
									const made = copies.classes.get(name);
									return made !== undefined && made.generic === generic;
								}
							);
							if (held.length === 1) {
								copies.use(
									filename,
									site.start(right),
									/** @type {Copy} */ (copies.classes.get(held[0]))
								);
							}
						}
						return of("bool");
					}
					const left = typeOf(site.field(0, Field.left, node));
					const right = typeOf(site.field(0, Field.right, node));
					// `T | null | undefined` holds both kinds of nothing alike: telling
					// one from the other is refused.
					if (operator === "===" || operator === "!==") {
						for (const [tested, other] of /** @type {[Typed, number][]} */ ([
							[left, Field.right],
							[right, Field.left]
						])) {
							if (
								isAbsentLiteral(site.field(0, other, node)) &&
								String(tested.type).endsWith(" | null | undefined") &&
								!pairedTests.has(node)
							) {
								report(
									"mismatched-types",
									site.start(node),
									"a `T | null | undefined` holds `null` and `undefined` alike: test it as a condition instead"
								);
							}
						}
					}
					return typeOfBinary(operator, left, right, node);
				}
				case NodeType.LogicalExpression: {
					pairTests(node);
					// `typeof x === "number" || …` of a number: the left decides, and the
					// right is never read, as an `if` it decides leaves a branch.
					const operator = site.textOf(Part.operator, node);
					const leftTruth =
						operator === "??"
							? undefined
							: decide(site.field(0, Field.left, node));
					if (leftTruth === (operator === "||")) {
						if (facts) {
							(copy === undefined ? facts.cfgFolded : copy.folded).set(
								rangeKey(site, node),
								leftTruth
							);
						}
						return of("bool");
					}
					const left = typeOf(site.field(0, Field.left, node));
					const right = typeOf(site.field(0, Field.right, node));
					if (left.type === "bool" && right.type === "bool") return of("bool");
					// `a || b` of a number or a string gives the first that is true, as
					// Rust's `if truthy(a) { a } else { b }`; an absent `a` gives `b`.
					const base = optionalBase(left.type) || left.type;
					// An owned record that may be absent, or another: Rust's `a.unwrap_or_else(|| b)`.
					const rightNode = site.field(0, Field.right, node);
					if (
						site.textOf(Part.operator, node) === "||" &&
						RECORD_SHAPES.has(/** @type {string} */ (base)) &&
						(right.type === base ||
							// `conf || {}`: one with every field left out.
							(site.type(rightNode) === NodeType.ObjectExpression &&
								site.fieldCount(Field.properties, rightNode) === 0))
					) {
						return of(base);
					}
					// `a || null` of a number, string or boolean: `null` where `a` is false.
					if (
						site.textOf(Part.operator, node) === "||" &&
						isAbsentLiteral(rightNode) &&
						(base === "string" ||
							base === "bool" ||
							DOUBLES.has(/** @type {string} */ (base)))
					) {
						return of(
							`${base} | ${
								site.type(rightNode) === NodeType.Literal ? "null" : "undefined"
							}`
						);
					}
					// `f || null` of a function or instance that may be absent: one `None` for both.
					if (
						site.textOf(Part.operator, node) === "||" &&
						site.type(rightNode) === NodeType.Literal &&
						site.value(rightNode) === null &&
						base !== null &&
						left.type !== base &&
						(functionOf(base) !== null || classes.has(base))
					) {
						return of(
							functionOf(base) !== null ? `(${base}) | null` : `${base} | null`
						);
					}
					if (
						site.textOf(Part.operator, node) !== "||" ||
						right.type === null ||
						!(base === "string" || DOUBLES.has(/** @type {string} */ (base)))
					) {
						return UNKNOWN;
					}
					const met = unify({ ...left, type: base }, right, node);
					// `a || b` is absent where `b` is: `unify` reads `b` as what it holds.
					const absent =
						unionLiteralOf(right.type) === null
							? [" | null | undefined", " | undefined", " | null"].find(
									(suffix) =>
										/** @type {string} */ (right.type).endsWith(suffix)
								)
							: undefined;
					return met.type === null || absent === undefined
						? met
						: of(`${met.type}${absent}`);
				}
				case NodeType.AssignmentExpression: {
					const left = site.field(0, Field.left, node);
					const given = site.field(0, Field.right, node);
					// A write ends what a test narrowed `a.x` to: it holds what is written.
					const written = pathOf(left);
					if (written !== null && written.includes(".")) {
						for (const scope of scopes) scope.delete(written);
					}
					// A closure given to a field or name: checked as the function type it goes in as.
					const closureType =
						site.type(given) === NodeType.ArrowFunctionExpression ||
						site.type(given) === NodeType.FunctionExpression
							? functionOf(unwrapped(typeOf(left).type))
							: null;
					if (closureType !== null) {
						checkCallback(
							given,
							closureType.parameters,
							closureType.returns,
							true
						);
						const type = `(${closureType.parameters.join(", ")}) => ${closureType.returns}`;
						if (facts) facts.types.set(rangeKey(site, given), type);
					}
					const right =
						closureType !== null
							? of(
									`(${closureType.parameters.join(", ")}) => ${closureType.returns}`
								)
							: typeOf(given);
					const pending =
						site.type(left) === NodeType.Identifier
							? unassigned.get(site.name(left))
							: undefined;
					if (
						pending !== undefined &&
						right.type !== null &&
						pending.scope.get(site.name(left)) === null &&
						scopes.includes(pending.scope)
					) {
						// One the body compares with `undefined` is Rust's `Option`, `None` at first.
						const type = testedAbsent.has(site.name(left))
							? optionalOf(optionalBase(right.type) || right.type)
							: right.type;
						pending.scope.set(site.name(left), type);
						if (facts) facts.types.set(pending.key, type);
						unassigned.delete(site.name(left));
					}
					// A typed array's element is written like a variable of its type.
					const target =
						site.type(left) === NodeType.Identifier
							? lookup(site.name(left))
							: typeOf(left).type;
					const operator = /** @type {string} */ (
						site.textOf(Part.operator, node)
					);
					// A typed array wraps any integer to its element, as `store8` and `store16` do.
					if (
						operator === "=" &&
						site.type(left) === NodeType.MemberExpression &&
						site.flag(Flag.computed, left) &&
						ARRAY_ELEMENTS.has(
							/** @type {string} */ (
								unwrapped(typeOf(site.field(0, Field.object, left)).type)
							)
						) &&
						right.type !== null &&
						SMALL_INTEGERS.has(right.type)
					) {
						return of(target);
					}
					store(
						target,
						operator === "="
							? right
							: typeOfBinary(operator.slice(0, -1), of(target), right, node),
						site.field(0, Field.right, node)
					);
					return of(target);
				}
				case NodeType.NewExpression: {
					const made = typeOfGeneric(node);
					if (made !== null) return made;
					let callee = site.field(0, Field.callee, node);
					while (site.type(callee) === NodeType.ParenthesizedExpression) {
						callee = site.field(0, Field.expression, callee);
					}
					// `new (array.constructor)(n)`: another typed array of its own type.
					const sameKind =
						site.type(callee) === NodeType.MemberExpression &&
						!site.flag(Flag.computed, callee) &&
						site.name(site.field(0, Field.property, callee)) === "constructor"
							? unwrapped(typeOf(site.field(0, Field.object, callee)).type)
							: null;
					const called =
						sameKind !== null && ARRAY_ELEMENTS.has(sameKind)
							? sameKind
							: site.type(callee) === NodeType.Identifier
								? site.name(callee)
								: "";
					// A binding of `typeof C`, a class passed as a value: it makes a `C`.
					const bound = called === "" ? null : lookup(called);
					const name =
						bound !== null && bound.startsWith("typeof ")
							? bound.slice(7)
							: called;
					if (bound !== null && name !== called) typeOf(callee);
					if (classes.has(name)) {
						checkArguments(node, methodOf(name, "constructor"));
						return of(name);
					}
					if (name === "Set" && site.fieldCount(Field.arguments, node) === 1) {
						// Without a declared type, its items' type, as `HashSet::from` infers it.
						const element = listElement(
							typeOf(site.field(0, Field.arguments, node)).type
						);
						return element === null
							? UNKNOWN
							: collectionLiteral(node, `Set<${element}>`);
					}
					if (site.fieldCount(Field.arguments, node) !== 1) return UNKNOWN;
					const length = site.field(0, Field.arguments, node);
					// `new Array(n)`: holes, typed by the cast around it.
					if (name === "Array") {
						store("i32", typeOf(length), length);
						return UNKNOWN;
					}
					if (!ARRAY_ELEMENTS.has(name)) return UNKNOWN;
					store("i32", typeOf(length), length);
					return of(name);
				}
				case NodeType.MemberExpression: {
					const object = site.field(0, Field.object, node);
					// `a.x` a test narrowed, as `Array.isArray(options.onToken)` does.
					const path = pathOf(node);
					const narrowedPath =
						path !== null && path.includes(".") ? lookup(path) : null;
					if (narrowedPath !== null) {
						typeOf(object);
						return of(narrowedPath);
					}
					// `Quote.Double`, a member of a module-level enum no local hides.
					const member =
						site.type(object) === NodeType.Identifier &&
						!site.flag(Flag.computed, node) &&
						scopes.slice(1).every((scope) => !scope.has(site.name(object)))
							? constants.get(
									`${site.name(object)}.${site.name(
										site.field(0, Field.property, node)
									)}`
								)
							: undefined;
					if (member !== undefined) return of(member);
					// `NodeType[name]`, an enum by a name known only when it runs.
					const named = site.flag(Flag.computed, node)
						? enumNamed(object)
						: null;
					const byName = named === null ? null : enumMemberType(named);
					if (
						byName !== null &&
						typeOf(site.field(0, Field.property, node)).type === "string"
					) {
						return of(optionalOf(byName));
					}
					// V8's `Error.stackTraceLimit`, a number a program may set.
					if (isStackTraceLimit(site, node)) return of("f64");
					// `Math.PI`, `Number.NaN` and the other constants of `Math` and `Number`.
					if (
						site.type(object) === NodeType.Identifier &&
						GLOBAL_CONSTANTS.has(site.name(object)) &&
						!site.flag(Flag.computed, node) &&
						/** @type {Map<string, number>} */ (
							GLOBAL_CONSTANTS.get(site.name(object))
						).has(site.name(site.field(0, Field.property, node)))
					) {
						return of("f64");
					}
					// Using a `T | undefined` reads its `T`; `undefined` stops the program there.
					const array = unwrapped(typeOf(object).type);
					if (facts && array !== null && hosts.has(array)) {
						facts.types.set(rangeKey(site, object), array);
					}
					if (
						array !== null &&
						hostTypes.has(array) &&
						!site.flag(Flag.computed, node)
					) {
						// A host's function is only called or tested against `undefined`.
						const read = hostMember(
							array,
							site.name(site.field(0, Field.property, node))
						);
						return read === null
							? UNKNOWN
							: of(
									read.parameters === null ||
										arrayOrFunctionOf(unwrapped(read.type)) !== null
										? read.type
										: "Function"
								);
					}
					const property = site.field(0, Field.property, node);
					// `text[i]`: its character, `undefined` past its end, as `.at` without wrapping.
					if (array === "string" && site.flag(Flag.computed, node)) {
						store("i32", typeOf(property), property);
						return of("string | undefined");
					}
					const listed = listElement(array);
					if (listed !== null) {
						if (site.flag(Flag.computed, node)) {
							store("i32", typeOf(property), property);
							return of(listed);
						}
						return site.name(property) === "length" ? of("i32") : UNKNOWN;
					}
					if (array === "string" && !site.flag(Flag.computed, node)) {
						return site.name(property) === "length" ? of("i32") : UNKNOWN;
					}
					if (array === "RegExp" && !site.flag(Flag.computed, node)) {
						return site.name(property) === "lastIndex" ? of("i32") : UNKNOWN;
					}
					// A match's items are strings; a group that did not take part stops the program.
					if (array === MATCH) {
						if (site.flag(Flag.computed, node)) {
							store("i32", typeOf(property), property);
							return of("string");
						}
						const name = site.name(property);
						return name === "index" || name === "length" ? of("i32") : UNKNOWN;
					}
					if (
						(mapTypes(array) !== null || setElement(array) !== null) &&
						!site.flag(Flag.computed, node)
					) {
						return site.name(property) === "size" ? of("i32") : UNKNOWN;
					}
					// A dictionary's entry, `table[key]`: `undefined` where it has none.
					const entry = mapTypes(array);
					if (entry !== null) {
						store(entry.key, typeOf(property), property);
						return of(entryOf(entry.value));
					}
					if (namedClasses.has(String(array))) {
						wantedClasses.add(String(array));
					}
					const fields = classes.get(/** @type {string} */ (array));
					// A tuple's item, `pair[0]`: the field of that index.
					if (
						fields !== undefined &&
						site.flag(Flag.computed, node) &&
						site.type(property) === NodeType.Literal
					) {
						const field = fields.get(String(site.value(property)));
						return field === undefined ? UNKNOWN : of(field);
					}
					const union = UNION_CLASSES.get(String(array));
					if (union !== undefined && !site.flag(Flag.computed, node)) {
						return typeOfUnionMember(node, union);
					}
					if (fields !== undefined && !site.flag(Flag.computed, node)) {
						const name = site.name(property);
						const field = fields.get(name);
						if (field !== undefined) return of(field);
						// An accessor: read through its getter, written through its setter.
						const getter = methodOf(array, `get:${name}`);
						if (getter !== undefined) return of(getter.returns);
						const setter = methodOf(array, `set:${name}`);
						if (setter !== undefined) return of(setter.parameters[0]);
						// A method as a value, `this.readWord`: its `this` taken first, by `call`.
						const method = methodOf(array, name);
						methodReceivers.set(node, array);
						if (method === undefined) return UNKNOWN;
						return {
							...of(
								functionTypeOf({
									...method,
									parameters: [array, ...method.parameters]
								})
							),
							required: method.required + 1
						};
					}
					const element = ARRAY_ELEMENTS.get(/** @type {string} */ (array));
					if (element === undefined) return UNKNOWN;
					if (site.flag(Flag.computed, node)) {
						store("i32", typeOf(property), property);
						return of(element);
					}
					return site.name(property) === "length" ? of("i32") : UNKNOWN;
				}
				case NodeType.ThisExpression:
					return of(thisType);
				case NodeType.Super: {
					// `super.method()` calls what the class extends; `super()` its constructor.
					// `super` appears only in a class.
					const parent = parents.get(/** @type {string} */ (thisType));
					return of(parent === undefined ? null : parent);
				}
				case NodeType.ArrayExpression: {
					// Without a declared type, the items' one type, as `vec![…]` infers it;
					// numbers of different kinds meet as doubles.
					const count = site.fieldCount(Field.elements, node);
					/** @type {[number, Typed][]} */
					const items = [];
					/** @type {Typed | null} */
					let element = null;
					for (let i = 0; i < count; i++) {
						const item = site.field(i, Field.elements, node);
						// A spread array or set gives its items, `[...list]`.
						const spread =
							item !== 0 && site.type(item) === NodeType.SpreadElement
								? typeOf(site.field(0, Field.argument, item)).type
								: null;
						const typed =
							item === 0
								? UNKNOWN
								: site.type(item) === NodeType.SpreadElement
									? of(
											listElement(spread) ||
												setElement(spread) ||
												iteratedItem(site.field(0, Field.argument, item))
										)
									: typeOf(item);
						items.push([item, typed]);
					}
					// Kept before the items meet: a tuple's take each its own type.
					arrayItems.set(node, items);
					for (const [item, typed] of items) {
						element =
							element === null ||
							element.type === typed.type ||
							(DOUBLES.has(/** @type {string} */ (element.type)) &&
								DOUBLES.has(/** @type {string} */ (typed.type)))
								? element === null
									? typed
									: unify(element, typed, item)
								: UNKNOWN;
						if (element.type === null) return UNKNOWN;
					}
					return element === null ? UNKNOWN : of(`Array<${element.type}>`);
				}
				case NodeType.ObjectExpression: {
					// A record of what its values are, as a struct literal is; or the record it is stored as.
					const count = site.fieldCount(Field.properties, node);
					/** @type {[string, number, Typed][]} */
					const items = [];
					// `{ ...r, k: v }` is Rust's `R { k: v, ..r.clone() }`: a record of `r`'s type.
					const first = count > 0 ? site.field(0, Field.properties, node) : 0;
					const spreadType =
						first !== 0 && site.type(first) === NodeType.SpreadElement
							? typeOf(site.field(0, Field.argument, first)).type
							: null;
					// Spreading one that may be absent spreads no fields where it is.
					const spread =
						spreadType !== null &&
						RECORD_SHAPES.has(/** @type {string} */ (optionalBase(spreadType)))
							? optionalBase(spreadType)
							: spreadType;
					const updated =
						spread !== null && RECORD_SHAPES.has(spread)
							? classes.get(spread)
							: undefined;
					/** @type {[number, string][]} */
					const spreads = [];
					/** @type {[number, Typed, number, Typed][]} */
					const keyed = [];
					for (let i = 0; i < count; i++) {
						const property = site.field(i, Field.properties, node);
						if (site.type(property) !== NodeType.Property) break;
						const key = site.field(0, Field.key, property);
						if (
							site.textOf(Part.kind, property) !== "init" ||
							(!site.flag(Flag.computed, property) &&
								typeof site.value(key) !== "number")
						) {
							break;
						}
						const value = site.field(0, Field.value, property);
						keyed.push([key, typeOf(key), value, typeOf(value)]);
					}
					if (count > 0 && keyed.length === count) keyedItems.set(node, keyed);
					for (let i = updated === undefined ? 0 : 1; i < count; i++) {
						const property = site.field(i, Field.properties, node);
						if (
							updated === undefined &&
							site.type(property) === NodeType.SpreadElement
						) {
							const from = site.field(0, Field.argument, property);
							const { type } = typeOf(from);
							const table = optionalBase(type) || type;
							const entries = mapTypes(table);
							if (entries === null || entries.key !== "string") return UNKNOWN;
							spreads.push([from, /** @type {string} */ (table)]);
							continue;
						}
						const key = site.field(0, Field.key, property);
						const value = site.field(0, Field.value, property);
						if (site.type(property) !== NodeType.Property) return UNKNOWN;
						if (typeof site.value(key) === "number") numberKeyed.add(node);
						const named =
							site.type(key) === NodeType.Identifier
								? site.name(key)
								: String(site.value(key));
						if (
							site.flag(Flag.computed, property) ||
							site.textOf(Part.kind, property) !== "init" ||
							typeof named !== "string"
						) {
							return UNKNOWN;
						}
						items.push([named, value, typeOf(value)]);
					}
					if (updated !== undefined) {
						for (const [name, item, typed] of items) {
							const field = updated.get(name);
							if (field === undefined) {
								report(
									"mismatched-types",
									site.start(item),
									`\`${recordShape(/** @type {string} */ (spread))}\` has no field \`${name}\``
								);
							} else {
								store(field, typed, item);
							}
						}
						return of(/** @type {string} */ (spread));
					}
					if (spreads.length > 0) {
						spreadEntries.set(node, spreads);
						const [[, type]] = spreads;
						const { value } = /** @type {{ value: string }} */ (mapTypes(type));
						for (const [, item, typed] of items) store(value, typed, item);
						return of(type);
					}
					objectItems.set(node, items);
					if (items.some(([, , typed]) => typed.type === null)) return UNKNOWN;
					return of(
						addRecord(
							items.map(([name, , typed]) => [
								name,
								/** @type {string} */ (typed.type)
							])
						)
					);
				}
				case NodeType.ConditionalExpression: {
					const truth = decide(site.field(0, Field.test, node));
					if (truth !== undefined) {
						const live = site.field(
							0,
							truth ? Field.consequent : Field.alternate,
							node
						);
						if (!isAbsentLiteral(live)) return typeOf(live);
						// `null` decided: what the other side would be, absent.
						const other = typeOf(
							site.field(0, truth ? Field.alternate : Field.consequent, node)
						).type;
						return other === null
							? UNKNOWN
							: of(
									optionalOf(
										optionalBase(other) || other,
										site.type(live) === NodeType.Literal
											? " | null"
											: " | undefined"
									)
								);
					}
					condition(site.field(0, Field.test, node));
					const consequent = site.field(0, Field.consequent, node);
					const alternate = site.field(0, Field.alternate, node);
					// `c ? a : this.unexpected()`: a side that never returns is the other's type.
					for (const [never, other] of [
						[alternate, consequent],
						[consequent, alternate]
					]) {
						if (diverges(never)) {
							typeOf(never);
							return typeOf(other);
						}
					}
					// `Array.isArray(x) ? x.length : 0`: the test narrows the first side, as `if` does.
					const narrowed = narrowingOf(site.field(0, Field.test, node));
					const otherwise = typeofNarrowing(
						site.field(0, Field.test, node),
						false
					);
					if (
						(narrowed !== null || otherwise !== null) &&
						!isAbsentLiteral(consequent) &&
						!isAbsentLiteral(alternate)
					) {
						if (narrowed !== null) scopes.push(narrowed);
						const first = typeOf(consequent);
						if (narrowed !== null) scopes.pop();
						if (otherwise !== null) scopes.push(otherwise);
						const second = typeOf(alternate);
						if (otherwise !== null) scopes.pop();
						return (
							metEntries(consequent, first, alternate, second) ||
							unify(first, second, node)
						);
					}
					// One branch `undefined` or `null`: Rust's `Option`, `None` on that side.
					for (const [absent, present] of [
						[consequent, alternate],
						[alternate, consequent]
					]) {
						if (!isAbsentLiteral(absent)) continue;
						const held = typeOf(present).type;
						const made = optionalOf(
							optionalBase(held) || String(held),
							site.type(absent) === NodeType.Literal
								? " | null"
								: " | undefined"
						);
						// `undefined` and `null` in one value are two `None`s: refused.
						return held === null ||
							(optionalBase(held) !== null && held !== made)
							? UNKNOWN
							: of(made);
					}
					// `c ? [] : list`: the empty side is a new array of the other's type.
					for (const [empty, other] of [
						[consequent, alternate],
						[alternate, consequent]
					]) {
						if (
							site.type(empty) !== NodeType.ArrayExpression ||
							site.fieldCount(Field.elements, empty) !== 0
						) {
							continue;
						}
						const held = typeOf(other);
						if (listElement(held.type) === null) break;
						typeOf(empty);
						if (facts) {
							facts.types.set(
								rangeKey(site, empty),
								/** @type {string} */ (held.type)
							);
						}
						return held;
					}
					const first = typeOf(consequent);
					const second = typeOf(alternate);
					const entries = metEntries(consequent, first, alternate, second);
					if (entries !== null) return entries;
					const shared = unify(first, second, node);
					/**
					 * @param {number} branch one side
					 * @param {Typed} held its type
					 * @returns {string} what it adds to a type when it is a call that may give nothing, else `""`
					 */
					const absentFrom = (branch, held) => {
						const base = optionalBase(held.type);
						// A name or field may have been tested present, which is not tracked;
						// a call or a nested `?:` may give nothing.
						return base === null ||
							(site.type(branch) !== NodeType.CallExpression &&
								site.type(branch) !== NodeType.ConditionalExpression)
							? ""
							: /** @type {string} */ (held.type).slice(base.length);
					};
					// A call that may give nothing leaves the whole one so, as Rust's `Option`.
					const absent = [
						absentFrom(consequent, first),
						absentFrom(alternate, second)
					];
					const suffix = absent[0] || absent[1];
					if (shared.type === null || suffix === "") return shared;
					return absent[0] !== "" && absent[1] !== "" && absent[0] !== absent[1]
						? UNKNOWN
						: of(optionalOf(shared.type, suffix));
				}
				case NodeType.CallExpression: {
					// `a.b().c().d()`: each call reads its receiver more than once, so a
					// chain's is read once and kept, not again for each call after it.
					const callee = site.field(0, Field.callee, node);
					const receiver =
						site.type(callee) === NodeType.MemberExpression
							? site.field(0, Field.object, callee)
							: 0;
					if (
						receiver === 0 ||
						site.type(receiver) !== NodeType.CallExpression
					) {
						return typeOfCall(node);
					}
					receivers.set(receiver, typeOf(receiver));
					const called = typeOfCall(node);
					receivers.delete(receiver);
					return called;
				}
				case NodeType.SequenceExpression: {
					const count = site.fieldCount(Field.expressions, node);
					let last = UNKNOWN;
					for (let i = 0; i < count; i++) {
						last = typeOf(site.field(i, Field.expressions, node));
					}
					return last;
				}
				default:
					return UNKNOWN;
			}
		};

		/**
		 * `definition.kind` of a union of classes: read of the one class that has
		 * it, any other instance stopping the program; or, a field every class that
		 * has it types alike, of whichever the instance is.
		 * @param {number} node a member read, by its name
		 * @param {string[]} union the union's classes
		 * @returns {Typed} its type
		 */
		const typeOfUnionMember = (node, union) => {
			const object = site.field(0, Field.object, node);
			const name = site.name(site.field(0, Field.property, node));
			const holders = union.filter((member) => {
				if (namedClasses.has(member)) wantedClasses.add(member);
				const fields = classes.get(member);
				return (
					(fields !== undefined && fields.has(name)) ||
					methodOf(member, name) !== undefined ||
					methodOf(member, `get:${name}`) !== undefined ||
					methodOf(member, `set:${name}`) !== undefined
				);
			});
			if (holders.length === 1) {
				receivers.set(object, of(holders[0]));
				if (facts) facts.types.set(rangeKey(site, object), holders[0]);
				const read = typeOfNode(node);
				receivers.delete(object);
				return read;
			}
			const [type, ...others] = holders.map((member) => {
				const fields = classes.get(member);
				const field = fields === undefined ? undefined : fields.get(name);
				return field === undefined ? null : field;
			});
			return holders.length === union.length &&
				others.every((other) => other === type)
				? of(type)
				: UNKNOWN;
		};

		/**
		 * @param {string} operator a binary operator
		 * @param {Typed} left its left operand
		 * @param {Typed} right its right operand
		 * @param {number} node where it is written
		 * @returns {Typed} the result's type
		 */
		const typeOfBinary = (operator, left, right, node) => {
			if (COMPARISONS.has(operator)) {
				// Two instances that may be one: their addresses, whatever each is typed as.
				if (
					(operator !== "===" && operator !== "!==") ||
					!mayBeClass(unwrapped(left.type), String(unwrapped(right.type)))
				) {
					unify(left, right, node);
				}
				return of("bool");
			}
			if (operator === ">>>") return of("u32");
			if (BITWISE.has(operator)) {
				if (BIG_INTEGERS.has(/** @type {string} */ (left.type))) {
					return unify(left, right, node);
				}
				const mask = operator === "&" ? right.literal : null;
				if (typeof mask === "number" && mask >= 0) {
					return of(mask <= 0xff ? "u8" : mask <= 0xffff ? "u16" : "i32");
				}
				return of("i32");
			}
			const shared = unify(left, right, node);
			const type = shared.type;
			if (type === null) return UNKNOWN;
			// Two that are never `0` may still add up to it.
			if (type === "NonZeroI32") return of(operator === "/" ? "f64" : "i32");
			// JavaScript divides integers to a fraction and computes `f32` in double.
			if (operator === "/" && SMALL_INTEGERS.has(type)) return of("f64");
			if (operator === "**" && !BIG_INTEGERS.has(type)) return of("f64");
			if (type === "f32" && operator !== "%") return of("f64");
			return shared;
		};

		/**
		 * @param {number} node an expression
		 * @returns {string | null} the name it reads, `x` or `a.x` of a local or `this`, which a test may narrow
		 */
		const pathOf = (node) => {
			if (site.type(node) === NodeType.Identifier) return site.name(node);
			if (
				site.type(node) !== NodeType.MemberExpression ||
				site.flag(Flag.computed, node)
			) {
				return null;
			}
			const object = site.field(0, Field.object, node);
			const owner =
				site.type(object) === NodeType.ThisExpression
					? "this"
					: site.type(object) === NodeType.Identifier
						? site.name(object)
						: null;
			return owner === null
				? null
				: `${owner}.${site.name(site.field(0, Field.property, node))}`;
		};

		/**
		 * @param {number} test a condition
		 * @param {boolean} holds whether it is read where it holds or where it fails
		 * @returns {Map<string, string | null> | null} the binding `typeof x === "string"` or `!==` tests, as the type its tag leaves there
		 */
		const typeofNarrowing = (test, holds) => {
			const operator =
				site.type(test) === NodeType.BinaryExpression
					? site.textOf(Part.operator, test)
					: "";
			if (operator === "===" || operator === "!==") {
				const asked = site.field(0, Field.left, test);
				const literal = site.field(0, Field.right, test);
				const tested =
					site.type(asked) === NodeType.UnaryExpression &&
					site.textOf(Part.operator, asked) === "typeof"
						? site.field(0, Field.argument, asked)
						: 0;
				const path = tested === 0 ? null : pathOf(tested);
				const boxed =
					path === null ? null : boxedOf(unwrapped(typeOf(tested).type));
				const wanted =
					site.type(literal) === NodeType.Literal ? site.value(literal) : null;
				if (path !== null && boxed !== null && (operator === "===") !== holds) {
					// Not that tag: of `f64 | string`, the other one.
					const other =
						boxed.bool || boxed.pointer !== null
							? null
							: wanted === "string"
								? "f64"
								: wanted === "number"
									? "string"
									: null;
					return other === null ? null : new Map([[path, other]]);
				}
				if (path !== null && boxed !== null) {
					const held =
						wanted === "string"
							? "string"
							: wanted === "number"
								? "f64"
								: wanted === "boolean" && boxed.bool
									? "bool"
									: wanted === "object"
										? boxed.pointer
										: null;
					if (held !== null) return new Map([[path, held]]);
				}
			}
			return null;
		};

		/**
		 * @param {number} test a condition
		 * @returns {Map<string, string | null> | null} the binding it tests with `instanceof`, as the class tested
		 */
		const narrowingOf = (test) => {
			// `a && b`: what each narrows.
			if (
				site.type(test) === NodeType.LogicalExpression &&
				site.textOf(Part.operator, test) === "&&"
			) {
				const left = narrowingOf(site.field(0, Field.left, test));
				const right = narrowingOf(site.field(0, Field.right, test));
				if (left === null) return right;
				if (right !== null) {
					for (const [path, type] of right) left.set(path, type);
				}
				return left;
			}
			const tagged = typeofNarrowing(test, true);
			if (tagged !== null) return tagged;
			// `Array.isArray(x)` or `Array.isArray(a.x)` of a function or an array: the array.
			if (
				site.type(test) === NodeType.CallExpression &&
				site.fieldCount(Field.arguments, test) === 1
			) {
				const callee = site.field(0, Field.callee, test);
				const tested = site.field(0, Field.arguments, test);
				const path = pathOf(tested);
				const testedType =
					path === null
						? null
						: facts
							? facts.types.get(rangeKey(site, tested)) || null
							: lookup(path);
				const union = arrayOrFunctionOf(unwrapped(testedType));
				if (
					site.type(callee) === NodeType.MemberExpression &&
					site.type(site.field(0, Field.object, callee)) ===
						NodeType.Identifier &&
					site.name(site.field(0, Field.object, callee)) === "Array" &&
					site.name(site.field(0, Field.property, callee)) === "isArray" &&
					path !== null &&
					union !== null
				) {
					return new Map([[path, union.list]]);
				}
			}
			if (
				site.type(test) !== NodeType.BinaryExpression ||
				site.textOf(Part.operator, test) !== "instanceof"
			) {
				return null;
			}
			const left = site.field(0, Field.left, test);
			const right = site.field(0, Field.right, test);
			if (
				site.type(left) !== NodeType.Identifier ||
				site.type(right) !== NodeType.Identifier ||
				!classes.has(site.name(right))
			) {
				return null;
			}
			return new Map([[site.name(left), site.name(right)]]);
		};

		/**
		 * A condition reads any value as JavaScript does: `undefined`, `null`,
		 * `0`, `NaN` and `""` are false. One giving nothing has no truth.
		 * @param {number} node an expression used as a condition
		 */
		const condition = (node) => {
			if (
				site.type(node) === NodeType.LogicalExpression &&
				site.textOf(Part.operator, node) !== "??"
			) {
				// A left side its type decides leaves the right one unread.
				const truth = decide(site.field(0, Field.left, node));
				if (truth === (site.textOf(Part.operator, node) === "||")) {
					if (facts) {
						(copy === undefined ? facts.cfgFolded : copy.folded).set(
							rangeKey(site, node),
							truth
						);
					}
					return;
				}
				condition(site.field(0, Field.left, node));
				condition(site.field(0, Field.right, node));
				return;
			}
			const value = typeOf(node);
			if (value.type === "void") {
				report(
					"condition-not-bool",
					site.start(node),
					`expected a value, found ${describe(value)}`
				);
			}
		};

		/**
		 * `Array.from({ length: n })`, of `undefined`s for a declared `(T | undefined)[]`,
		 * or `Array.from({ length: n }, () => value)`: Rust's `vec![value; n]`.
		 * @param {number} node a call
		 * @param {number} callee its callee
		 * @returns {Typed | null} what it gives, `null` when it is not one
		 */
		const arrayOfLength = (node, callee) => {
			const object = site.field(0, Field.object, callee);
			const count = site.fieldCount(Field.arguments, node);
			const sizes = count > 0 ? site.field(0, Field.arguments, node) : 0;
			if (
				site.type(object) !== NodeType.Identifier ||
				site.name(object) !== "Array" ||
				site.name(site.field(0, Field.property, callee)) !== "from" ||
				sizes === 0 ||
				site.type(sizes) !== NodeType.ObjectExpression ||
				site.fieldCount(Field.properties, sizes) !== 1
			) {
				return null;
			}
			const length = site.field(0, Field.properties, sizes);
			if (site.name(site.field(0, Field.key, length)) !== "length") return null;
			const value = site.field(0, Field.value, length);
			store("i32", typeOf(value), value);
			const fill = count === 2 ? site.field(1, Field.arguments, node) : 0;
			if (fill === 0) return UNKNOWN;
			if (
				site.type(fill) !== NodeType.ArrowFunctionExpression ||
				site.fieldCount(Field.params, fill) !== 0 ||
				site.type(site.field(0, Field.body, fill)) === NodeType.BlockStatement
			) {
				return UNKNOWN;
			}
			const item = typeOf(site.field(0, Field.body, fill)).type;
			return item === null ? UNKNOWN : of(`Array<${item}>`);
		};

		/**
		 * An array's method taking a callback written in place, as `items.map((item) => …)`:
		 * the callback typed by the array's items, its return inferred for `map`.
		 * @param {number} node the call
		 * @param {number} callee its callee
		 * @param {number} count how many arguments it has
		 * @returns {Typed | null} what the call gives, `null` when it is not one
		 */
		const typeOfCallback = (node, callee, count) => {
			if (
				site.type(callee) !== NodeType.MemberExpression ||
				site.flag(Flag.computed, callee)
			) {
				return null;
			}
			const object = site.field(0, Field.object, callee);
			const sized = arrayOfLength(node, callee);
			if (sized !== null) return sized;
			// `Array.from(items, fn)` maps the items, as `items.map(fn)` does.
			const from =
				count === 2 &&
				site.type(object) === NodeType.Identifier &&
				site.name(object) === "Array" &&
				site.name(site.field(0, Field.property, callee)) === "from";
			if (count !== 1 && !from) return null;
			const property = from
				? "map"
				: site.name(site.field(0, Field.property, callee));
			const fn = site.field(from ? 1 : 0, Field.arguments, node);
			// A callback written in place, or a function of the file named, `some(isEmpty)`.
			const named =
				site.type(fn) === NodeType.Identifier && lookup(site.name(fn)) === null
					? signatures.get(site.name(fn))
					: undefined;
			if (
				!CALLBACK_METHODS.has(property) ||
				(named === undefined &&
					site.type(fn) !== NodeType.ArrowFunctionExpression &&
					site.type(fn) !== NodeType.FunctionExpression)
			) {
				return null;
			}
			const receiver = unwrapped(
				typeOf(from ? site.field(0, Field.arguments, node) : object).type
			);
			const listed = listElement(receiver);
			if (listed === null) return null;
			const sorting = property === "sort";
			const generic = genericAt(fn);
			const wanted = /** @type {string | null} */ (
				CALLBACK_METHODS.get(property)
			);
			const returns =
				generic !== undefined && !isTyped(generic)
					? passCopy(fn, generic, {
							parameters: [listed, sorting ? listed : "i32"],
							returns: wanted
						})
					: named === undefined
						? checkCallback(
								fn,
								[listed, sorting ? listed : "i32"],
								/** @type {string | null} */ (CALLBACK_METHODS.get(property))
							)
						: checkNamedCallback(
								fn,
								named,
								[listed, sorting ? listed : "i32"],
								/** @type {string | null} */ (CALLBACK_METHODS.get(property))
							);
			if (property === "map") {
				return of(returns === null ? null : `Array<${returns}>`);
			}
			if (property === "filter" || property === "sort") return of(receiver);
			if (property === "find") return of(optionalOf(listed));
			if (property === "findIndex") return of("i32");
			if (property === "some" || property === "every") return of("bool");
			return of("void");
		};

		/**
		 * A named function given as a callback: it takes the items, lent, as its
		 * first parameters, as a callback written in place would.
		 * @param {number} fn its name
		 * @param {Signature} named its signature
		 * @param {string[]} parameters the types it is called with
		 * @param {string | null} returns what it must return, `null` for anything
		 * @returns {string | null} what it returns
		 */
		const checkNamedCallback = (fn, named, parameters, returns) => {
			for (const [i, type] of named.parameters.entries()) {
				if (i >= parameters.length || type === null) {
					report(
						"mismatched-types",
						site.start(fn),
						`\`${site.name(fn)}\` takes ${parameters.length} arguments at most here`
					);
					continue;
				}
				store(type, of(parameters[i]), fn);
				if (!isValueType(parameters[i]) && named.modes[i] !== "borrow") {
					report(
						"mismatched-types",
						site.start(fn),
						`\`${site.name(fn)}\` is given items lent: it needs its parameter typed \`Borrowed<T>\``
					);
				}
			}
			if (returns !== null && named.returns !== returns) {
				report(
					"mismatched-types",
					site.start(fn),
					`expected \`${returns}\`, found \`${named.returns}\``
				);
			}
			return named.returns;
		};

		/**
		 * @param {number} fn a callback written in place
		 * @param {string[]} parameters the types it is called with
		 * @param {string | null} returns what it returns, `null` to infer from its first `return`
		 * @param {boolean=} mutable whether it may write what it is given, as a closure kept in a field may
		 * @returns {string | null} what it returns
		 */
		const checkCallback = (fn, parameters, returns, mutable = false) => {
			/** @type {string[]} */
			const names = [];
			const count = site.fieldCount(Field.params, fn);
			for (let i = 0; i < count; i++) {
				const parameter = site.field(i, Field.params, fn);
				names.push(
					site.type(parameter) === NodeType.Identifier
						? site.name(parameter)
						: ""
				);
			}
			/** @type {Signature} */
			const callback = {
				parameters: names.map((_, i) =>
					i < parameters.length ? parameters[i] : null
				),
				returns,
				modes: names.map(() =>
					mutable
						? /** @type {ParameterMode} */ ("borrowMut")
						: /** @type {ParameterMode} */ ("borrow")
				),
				mutatesThis: false,
				drops: false,
				required: names.length
			};
			signatures.set(`${CLOSURE}${rangeKey(site, fn)}`, callback);
			const outer = signature;
			const outerInferring = inferring;
			signature = callback;
			inferring = returns === null;
			scopes.push(
				new Map(names.map((name, i) => [name, callback.parameters[i]]))
			);
			readParameters(fn, callback.parameters);
			const body = site.field(0, Field.body, fn);
			if (site.type(body) === NodeType.BlockStatement) {
				checkList(body, Field.body);
				// A body returning no value returns nothing.
				if (callback.returns === null) callback.returns = "void";
			} else {
				returnOf(body);
			}
			scopes.pop();
			signature = outer;
			inferring = outerInferring;
			return callback.returns;
		};

		/**
		 * Checks what is returned, or takes its type as the callback's return when inferred.
		 * @param {number} argument what is returned
		 */
		const returnOf = (argument) => {
			if (inferring && signature.returns === null) {
				signature.returns = typeOf(argument).type;
				return;
			}
			const value = typeOf(argument);
			// `return this.unexpected()`: a call that never returns, as TypeScript
			// lets a `never` one stand for any type, Rust's `!`.
			if (diverges(argument)) return;
			store(signature.returns, value, argument);
		};

		/**
		 * @param {number} node an expression
		 * @returns {boolean} whether it is a call that never returns, written `@returns {never}`, recorded for the compiler
		 */
		const diverges = (node) => {
			const callee =
				site.type(node) === NodeType.CallExpression
					? site.field(0, Field.callee, node)
					: 0;
			const called =
				callee === 0
					? undefined
					: site.type(callee) === NodeType.Identifier
						? signatures.get(site.name(callee))
						: site.type(callee) === NodeType.MemberExpression &&
							  !site.flag(Flag.computed, callee) &&
							  site.type(site.field(0, Field.object, callee)) ===
									NodeType.ThisExpression
							? methodOf(
									thisType,
									site.name(site.field(0, Field.property, callee))
								)
							: undefined;
			if (called === undefined || called.diverges !== true) return false;
			if (facts) facts.diverging.add(rangeKey(site, node));
			return true;
		};

		/**
		 * A closure the function defines: its binding typed as its signature's
		 * key, before its body, which may call it; its body checked where it
		 * is, so what it captures is in scope.
		 * @param {number} id its binding
		 * @param {number} fn the function
		 * @param {string} closureDoc its JSDoc
		 */
		const checkClosure = (id, fn, closureDoc) => {
			const { names: closureNames, signature: closure } = signatureOf(
				site,
				fn,
				closureDoc
			);
			const key = `${CLOSURE}${rangeKey(site, fn)}`;
			signatures.set(key, closure);
			if (copies !== null && hasOwnTemplates(closureDoc, key)) {
				report(
					"generic-types",
					site.start(fn),
					`\`${site.name(id)}\` is generic inside another function, where no copies are made of it yet: declare it at the top of the file`
				);
			}
			scopes[scopes.length - 1].set(site.name(id), key);
			if (facts) facts.types.set(rangeKey(site, id), key);
			const outer = signature;
			signature = closure;
			scopes.push(
				new Map(closureNames.map((name, i) => [name, heldIn(closure, i)]))
			);
			readParameters(fn, closure.parameters);
			const body = site.field(0, Field.body, fn);
			if (site.type(body) === NodeType.BlockStatement) {
				checkList(body, Field.body);
			} else {
				store(closure.returns, typeOf(body), body);
			}
			scopes.pop();
			signature = outer;
		};

		/**
		 * @param {number} node a list's owner
		 * @param {number} field the list's `Field`
		 */
		const checkList = (node, field) => {
			const count = site.fieldCount(field, node);
			for (let i = 0; i < count; i++) check(site.field(i, field, node));
		};

		/**
		 * `for (const name of Object.keys(ALL))` copying a host's object by each
		 * name, `options[name]`: reads each of those members, as the copy will.
		 * @param {number} node a `for…of`
		 */
		const readCopiedMembers = (node) => {
			const right = site.field(0, Field.right, node);
			if (
				site.type(right) !== NodeType.CallExpression ||
				site.fieldCount(Field.arguments, right) !== 1 ||
				site.source(
					site.start(site.field(0, Field.callee, right)),
					site.end(site.field(0, Field.callee, right))
				) !== "Object.keys"
			) {
				return;
			}
			const listed = typeOf(site.field(0, Field.arguments, right)).type;
			const fields =
				listed === null || !listed.startsWith("record#")
					? undefined
					: classes.get(listed);
			if (fields === undefined) return;
			const pending = [site.field(0, Field.body, node)];
			for (let at = pending.pop(); at !== undefined; at = pending.pop()) {
				if (
					site.type(at) === NodeType.MemberExpression &&
					site.flag(Flag.computed, at)
				) {
					const host = unwrapped(typeOf(site.field(0, Field.object, at)).type);
					if (host !== null && hostTypes.has(host)) {
						for (const name of fields.keys()) hostMember(host, name);
					}
				}
				for (const child of site.children(at)) {
					if (child !== 0) pending.push(child);
				}
			}
		};

		/**
		 * @param {number} node a statement, or `0` for none
		 */
		const check = (node) => {
			if (node === 0) return;
			switch (site.type(node)) {
				case NodeType.BlockStatement:
					scopes.push(new Map());
					checkList(node, Field.body);
					scopes.pop();
					break;
				case NodeType.FunctionDeclaration: {
					const id = site.field(0, Field.id, node);
					checkClosure(id, node, docBefore(code, comments, site.start(node)));
					break;
				}
				case NodeType.VariableDeclaration: {
					const count = site.fieldCount(Field.declarations, node);
					const written =
						count === 1
							? types.tagType(
									docBefore(code, comments, site.start(node)),
									"type"
								)
							: null;
					// `{ taken: Piece, span: Mutable<Span> }` on a pattern marks each name: its
					// value keeps the type its initializer gives.
					const declared =
						written === null ||
						(site.type(
							site.field(0, Field.id, site.field(0, Field.declarations, node))
						) === NodeType.ObjectPattern &&
							written.trimStart().startsWith("{")) ||
						(site.type(
							site.field(0, Field.id, site.field(0, Field.declarations, node))
						) === NodeType.ArrayPattern &&
							written.trimStart().startsWith("["))
							? null
							: typeIn(written);
					for (let i = 0; i < count; i++) {
						const declarator = site.field(i, Field.declarations, node);
						const id = site.field(0, Field.id, declarator);
						const init = site.field(0, Field.init, declarator);
						// `{ a, b } = require("./file")` in a function names what the file gives.
						if (
							site.type(id) === NodeType.ObjectPattern &&
							importOf(site, declarator, filename) !== null
						) {
							continue;
						}
						// `const x = f()` of an `f` that compiles as `null`: never built, `x` known `null`.
						if (
							site.type(id) === NodeType.Identifier &&
							init !== 0 &&
							site.textOf(Part.kind, node) === "const" &&
							site.type(init) === NodeType.CallExpression &&
							site.type(site.field(0, Field.callee, init)) ===
								NodeType.Identifier &&
							cfgNullFunctions.has(site.name(site.field(0, Field.callee, init)))
						) {
							knownNull.add(site.name(id));
							if (facts) facts.cfgNull.add(rangeKey(site, declarator));
							continue;
						}
						if (
							site.type(id) === NodeType.Identifier &&
							(site.type(init) === NodeType.ArrowFunctionExpression ||
								site.type(init) === NodeType.FunctionExpression)
						) {
							checkClosure(
								id,
								init,
								docBefore(code, comments, site.start(node))
							);
							continue;
						}
						const value =
							init === 0
								? UNKNOWN
								: declared !== null &&
									  listElement(declared) !== null &&
									  site.type(init) === NodeType.ArrayExpression
									? arrayLiteral(init, declared)
									: declared !== null &&
										  (mapTypes(declared) !== null ||
												setElement(declared) !== null) &&
										  site.type(init) === NodeType.NewExpression
										? collectionLiteral(init, declared)
										: typeOf(init);
						if (declared !== null) store(declared, value, init);
						if (
							site.type(id) === NodeType.ObjectPattern ||
							site.type(id) === NodeType.ArrayPattern
						) {
							const at = init === 0 ? undefined : site.start(init);
							const lentMutably = markedMut(
								code,
								comments,
								site.start(node),
								"borrowMut",
								at
							);
							const mutable = markedMut(
								code,
								comments,
								site.start(node),
								"mut",
								at
							);
							// `{ taken: Piece, span: Mutable<Span> }`: each field's wrapper marks its name.
							const doc = docBefore(code, comments, site.start(node));
							/** @type {Map<number, string>} */
							const keys = new Map();
							if (site.type(id) === NodeType.ArrayPattern) {
								for (let i = 0; i < site.fieldCount(Field.elements, id); i++) {
									const element = site.field(i, Field.elements, id);
									if (element !== 0) keys.set(site.start(element), String(i));
								}
							}
							if (site.type(id) === NodeType.ObjectPattern) {
								for (
									let i = 0;
									i < site.fieldCount(Field.properties, id);
									i++
								) {
									const property = site.field(i, Field.properties, id);
									const key = site.field(0, Field.key, property);
									if (
										site.type(property) === NodeType.Property &&
										site.type(key) === NodeType.Identifier
									) {
										keys.set(
											site.start(site.field(0, Field.value, property)),
											site.name(key)
										);
									}
								}
							}
							// One that may be absent is taken apart as what it holds, as `unwrap()`.
							for (const [name, type] of patternTypes(
								id,
								unwrapped(declared === null ? value.type : declared)
							)) {
								scopes[scopes.length - 1].set(site.name(name), type);
								if (facts) {
									facts.types.set(rangeKey(site, name), type);
									const key = keys.get(site.start(name));
									const own = key === undefined ? null : fieldMarker(doc, key);
									if (lentMutably || own === "borrowMut") {
										facts.lentMutably.add(rangeKey(site, name));
									}
									if (mutable || own === "mut") {
										facts.mutable.add(rangeKey(site, name));
									}
								}
							}
							continue;
						}
						if (site.type(id) === NodeType.Identifier) {
							// `let x = map.get(k)` written `T | undefined`: the value's own `T`,
							// its absence tracked apart, as an entry's is.
							const type =
								declared === null ||
								(value.type !== null &&
									unionLiteralOf(declared) === null &&
									optionalBase(declared) === value.type)
									? value.type
									: declared;
							scopes[scopes.length - 1].set(site.name(id), type);
							// A `const` a copy decides, as `set` of `typeof t === "string" ? null : t`.
							const truth =
								init === 0 || site.textOf(Part.kind, node) !== "const"
									? undefined
									: decidedTruth(init);
							if (truth !== undefined) decided.set(site.name(id), truth);
							// Whether it is absent is known apart from whether it is true: `""` is present.
							const chosen =
								copy !== undefined &&
								init !== 0 &&
								site.type(init) === NodeType.ConditionalExpression
									? decidedTruth(site.field(0, Field.test, init))
									: undefined;
							if (
								chosen !== undefined &&
								site.textOf(Part.kind, node) === "const"
							) {
								const live = site.field(
									0,
									chosen ? Field.consequent : Field.alternate,
									init
								);
								const absent = absenceOf(live);
								absence.set(
									site.name(id),
									absent === "undefined" || absent === "null"
										? absent
										: absent === "" ||
											  optionalBase(String(typeOf(live).type)) === null
											? ""
											: "unknown"
								);
							}
							// `let x;`: its first assignment gives its type, as Rust infers `let x;`.
							if (init === 0 && declared === null) {
								unassigned.set(site.name(id), {
									scope: scopes[scopes.length - 1],
									key: rangeKey(site, id)
								});
							}
							if (facts) {
								facts.types.set(rangeKey(site, id), type);
								const at = init === 0 ? undefined : site.start(init);
								if (markedMut(code, comments, site.start(node), "mut", at)) {
									facts.mutable.add(rangeKey(site, id));
								}
								if (
									markedMut(code, comments, site.start(node), "borrowMut", at)
								) {
									facts.lentMutably.add(rangeKey(site, id));
								}
							}
						}
					}
					break;
				}
				case NodeType.ExpressionStatement:
					typeOf(site.field(0, Field.expression, node));
					break;
				case NodeType.ThrowStatement: {
					const argument = site.field(0, Field.argument, node);
					const thrown = typeOf(argument);
					// What is thrown is an error: an instance of `Error` or a class extending
					// it; one that may be `undefined` is unwrapped, as Rust's `unwrap`.
					if (
						thrown.type !== null &&
						!extendsClass(unwrapped(thrown.type), "Error")
					) {
						report(
							"mismatched-types",
							site.start(argument),
							`expected \`Error\`, found ${describe(thrown)}`
						);
					}
					break;
				}
				case NodeType.ReturnStatement: {
					const argument = site.field(0, Field.argument, node);
					if (argument !== 0) returnOf(argument);
					break;
				}
				case NodeType.IfStatement: {
					const test = site.field(0, Field.test, node);
					// In a copy, a decided condition leaves its other branch unchecked, never run.
					const truth = decide(test);
					if (truth !== undefined) {
						check(
							site.field(0, truth ? Field.consequent : Field.alternate, node)
						);
						break;
					}
					condition(test);
					// `if (value instanceof Class)` reads the value as that class inside.
					const narrowed = narrowingOf(test);
					if (narrowed !== null) scopes.push(narrowed);
					check(site.field(0, Field.consequent, node));
					if (narrowed !== null) scopes.pop();
					const otherwise = typeofNarrowing(test, false);
					if (otherwise !== null) scopes.push(otherwise);
					check(site.field(0, Field.alternate, node));
					if (otherwise !== null) scopes.pop();
					break;
				}
				case NodeType.WhileStatement:
					condition(site.field(0, Field.test, node));
					check(site.field(0, Field.body, node));
					break;
				case NodeType.DoWhileStatement:
					// Its body runs first, so may give a `let x;` the type its test reads.
					check(site.field(0, Field.body, node));
					condition(site.field(0, Field.test, node));
					break;
				case NodeType.ForStatement: {
					scopes.push(new Map());
					const init = site.field(0, Field.init, node);
					if (init !== 0 && site.type(init) === NodeType.VariableDeclaration) {
						check(init);
					} else if (init !== 0) {
						typeOf(init);
					}
					const test = site.field(0, Field.test, node);
					if (test !== 0) condition(test);
					const update = site.field(0, Field.update, node);
					if (update !== 0) typeOf(update);
					check(site.field(0, Field.body, node));
					scopes.pop();
					break;
				}
				case NodeType.ForOfStatement: {
					readCopiedMembers(node);
					scopes.push(new Map());
					const items = iteratedTypes(site.field(0, Field.right, node));
					const left = site.field(0, Field.left, node);
					const id =
						site.type(left) === NodeType.VariableDeclaration &&
						site.fieldCount(Field.declarations, left) === 1
							? site.field(0, Field.id, site.field(0, Field.declarations, left))
							: 0;
					/** @type {number[]} */
					const names = [];
					if (id !== 0 && site.type(id) === NodeType.ArrayPattern) {
						const count = site.fieldCount(Field.elements, id);
						for (let i = 0; i < count; i++) {
							names.push(site.field(i, Field.elements, id));
						}
					} else if (id !== 0) {
						names.push(id);
					}
					// One name takes the one item type; `[key, value]` takes a map's pair
					// or a tuple's fields.
					const tuple =
						items !== null && items.length === 1 && names.length > 1
							? classes.get(items[0])
							: undefined;
					const parts =
						tuple === undefined
							? items
							: names.map((_, i) => {
									const field = tuple.get(String(i));
									return field === undefined ? null : field;
								});
					for (const [i, name] of names.entries()) {
						if (name === 0 || site.type(name) !== NodeType.Identifier) continue;
						const type =
							parts !== null && parts.length === names.length ? parts[i] : null;
						scopes[scopes.length - 1].set(site.name(name), type);
						if (facts) facts.types.set(rangeKey(site, name), type);
					}
					check(site.field(0, Field.body, node));
					scopes.pop();
					break;
				}
				case NodeType.SwitchStatement: {
					const discriminant = typeOf(site.field(0, Field.discriminant, node));
					const count = site.fieldCount(Field.cases, node);
					for (let i = 0; i < count; i++) {
						const switchCase = site.field(i, Field.cases, node);
						const test = site.field(0, Field.test, switchCase);
						if (test !== 0) unify(discriminant, typeOf(test), test);
						checkList(switchCase, Field.consequent);
					}
					break;
				}
				case NodeType.LabeledStatement:
					check(site.field(0, Field.body, node));
					break;
				case NodeType.TryStatement: {
					check(site.field(0, Field.block, node));
					const handler = site.field(0, Field.handler, node);
					if (handler !== 0) {
						// What is caught is an error, as only errors are thrown.
						const param = site.field(0, Field.param, handler);
						/** @type {Map<string, string | null>} */
						const caught = new Map();
						if (param !== 0 && site.type(param) === NodeType.Identifier) {
							caught.set(site.name(param), "Error");
							if (facts) facts.types.set(rangeKey(site, param), "Error");
						}
						scopes.push(caught);
						check(site.field(0, Field.body, handler));
						scopes.pop();
					}
					check(site.field(0, Field.finalizer, node));
					break;
				}
				default:
					break;
			}
		};

		/**
		 * Refuses each generic's call no type was found for.
		 */
		const refuseWaiting = () => {
			for (const { named, generic, isTold, isFixed } of waiting.values()) {
				if (isFixed && copies !== null) copies.keep(generic, filename);
				else if (!isTold) refuseUntyped(named, generic);
			}
			waiting.clear();
		};

		/**
		 * @param {number} node an array literal
		 * @returns {boolean} whether an item, or one of an array in it, is computed, `216 / 24389`
		 */
		const computes = (node) => {
			for (const item of site.children(node)) {
				if (
					site.type(item) === NodeType.BinaryExpression ||
					(site.type(item) === NodeType.ArrayExpression && computes(item))
				) {
					return true;
				}
			}
			return false;
		};

		if (program) {
			// Declarations are typed above; the code between them runs once, at start.
			const count = site.fieldCount(Field.body, fn);
			for (let i = 0; i < count; i++) {
				const statement = site.field(i, Field.body, fn);
				const type = site.type(statement);
				if (type === NodeType.VariableDeclaration) {
					// A call or an object literal a module-level binding is made of, run at start.
					const declarators = site.fieldCount(Field.declarations, statement);
					for (let j = 0; j < declarators; j++) {
						const declarator = site.field(j, Field.declarations, statement);
						const id = site.field(0, Field.id, declarator);
						const init = site.field(0, Field.init, declarator);
						// A field of another module-level value, `tokContexts.bStat`, however cast.
						let read = init;
						while (
							read !== 0 &&
							site.type(read) === NodeType.ParenthesizedExpression
						) {
							read = site.field(0, Field.expression, read);
						}
						if (
							site.type(id) === NodeType.Identifier &&
							init !== 0 &&
							(site.type(init) === NodeType.CallExpression ||
								(site.type(init) === NodeType.NewExpression &&
									genericAt(site.field(0, Field.callee, init)) !== undefined) ||
								site.type(init) === NodeType.ObjectExpression ||
								(site.type(init) === NodeType.ArrayExpression &&
									(classes.has(
										String(
											listElement(/** @type {string} */ (lookup(site.name(id))))
										)
									) ||
										computes(init))) ||
								(site.type(read) === NodeType.MemberExpression &&
									!site.flag(Flag.computed, read) &&
									classes.has(
										/** @type {string} */ (lookup(site.name(id)))
									))) &&
							importOf(site, declarator, filename) === null
						) {
							store(lookup(site.name(id)), typeOf(init), init);
						}
					}
				} else if (
					type !== NodeType.FunctionDeclaration &&
					type !== NodeType.ClassDeclaration
				) {
					check(statement);
				}
			}
			refuseWaiting();
			return;
		}
		readParameters(
			fn,
			signature.parameters,
			copy === undefined ? undefined : copy.positions
		);
		const body = site.field(0, Field.body, fn);
		if (site.type(body) === NodeType.BlockStatement) {
			checkList(body, Field.body);
		} else {
			store(signature.returns, typeOf(body), body);
		}
		refuseWaiting();
	};
	/**
	 * Names the copy each class extends of a generic one, `@extends {Stack<f64>}`.
	 */
	const useBaseCopies = () => {
		if (copies === null || generics.size === 0) return;
		new JavascriptSourceProcessor()
			.use({
				[NodeType.ClassDeclaration]: (site) => {
					const parent = site.field(0, Field.superClass, site.node);
					const generic =
						parent !== 0 && site.type(parent) === NodeType.Identifier
							? generics.get(site.name(parent))
							: undefined;
					if (generic === undefined) return;
					const doc = docBefore(code, comments, site.start(site.node));
					const own = generics.get(
						site.name(site.field(0, Field.id, site.node))
					);
					// A template of its own is known in its copies alone.
					if (own !== undefined) return;
					const type = typeIn(
						types.tagType(doc, "extends") || types.tagType(doc, "augments")
					);
					const copy = type === null ? undefined : copies.classes.get(type);
					if (copy !== undefined && copy.generic === generic) {
						copies.use(filename, site.start(parent), copy);
					} else if (isTyped(generic)) {
						copies.keep(generic, filename);
					} else {
						report(
							"generic-types",
							site.start(parent),
							`error[E0107]: missing generics for \`${generic.name}\`: write \`@extends {${generic.name}<…>}\``
						);
					}
				}
			})
			.process(code, { sourceType: "script" });
	};
	// What it declares is all another file asks of it.
	if (isDeclared) return problems;
	isDeclarationRead = true;
	// `Rc<Hooks>` of a `@typedef` counts the record it is.
	for (const { name } of facts ? countedClasses(code) : []) {
		const record = classes.has(name) ? null : typeIn(name);
		if (record !== null && record.startsWith("record#")) {
			/** @type {Facts} */ (facts).countedRecords.set(name, record);
		}
	}
	if (copies !== null) copies.startCheck(filename);
	const declaredProblems = problems.length;
	/**
	 * @param {string} doc a function's JSDoc
	 * @param {string} key what its signature is recorded by
	 * @returns {boolean} whether it has templates of its own that leave a type of it unknown
	 */
	const hasOwnTemplates = (doc, key) => {
		if (!/@template\b/.test(doc) || readTemplates(doc).length === 0) {
			return false;
		}
		const own = signatures.get(key);
		return (
			own !== undefined &&
			(own.returns === null || own.parameters.includes(null))
		);
	};
	/**
	 * Checks the bodies of the functions, and the code between them.
	 * @param {((site: JavascriptPath, fn: number, doc: string) => boolean)=} isAsked whether to check a function's, by default each
	 */
	const checkBodies = (isAsked) => {
		eachFunction((site, fn, name, doc, thisType) => {
			if (isAsked !== undefined && !isAsked(site, fn, doc)) return;
			const written = specializations.get(name);
			if (written === undefined) {
				const generic = thisType === null ? generics.get(name) : undefined;
				const own = signatures.get(name);
				if (copies !== null && own !== undefined && own.isGeneric === true) {
					report("generic-types", site.start(fn), genericMethodReason(name));
					return;
				}
				if (generic !== undefined && !isTyped(generic)) {
					// Rust compiles nothing of a generic no one calls.
					report(
						"generic-types",
						site.start(fn),
						`\`${name.replace(/^exports\$/, "")}\` is generic, and nothing calls it with types it could be compiled for`
					);
					return;
				}
				checkBody(site, fn, name, thisType);
				return;
			}
			// Each copy, its types its own: the same code reads differently in each.
			for (const copy of written) {
				if (!facts) {
					checkBody(site, fn, name, thisType, copy);
					continue;
				}
				const shared = facts.types;
				facts.types = copy.types;
				try {
					checkBody(site, fn, name, thisType, copy);
				} finally {
					facts.types = shared;
				}
			}
		});
		new JavascriptSourceProcessor()
			.use({
				[NodeType.Program]: (site) => checkBody(site, site.node, "", null)
			})
			.process(code, { sourceType: "script" });
	};
	useBaseCopies();
	const typed = [...namedClasses.keys()];
	for (const name of typed) completeClass(name);
	// The bodies that name a generic first: where one asks for a copy no source
	// holds yet, the rest is checked once it does.
	if (copies !== null && copies.isNamedIn(generics.keys(), code)) {
		checkBodies(
			(site, fn, doc) =>
				copies.isNamedIn(generics.keys(), doc) ||
				copies.isNamedIn(
					generics.keys(),
					code.slice(site.start(fn), site.end(fn))
				)
		);
	}
	if (copies !== null && copies.isChanging(filename)) return problems;
	problems.length = declaredProblems;
	checkBodies();
	while (wantedClasses.size > 0) {
		for (const name of wantedClasses) completeClass(name);
		wantedClasses.clear();
		problems.length = declaredProblems;
		checkBodies();
	}
	return problems;
};

/**
 * @param {string} code a JavaScript file's source, its static methods lowered
 * @param {string} filename its absolute path, to follow `@import` from
 * @param {{ start: number, message: string }[]} statics what it reads of static members that are no functions
 * @param {Facts=} facts what to record for the compiler, as `checkNumbers` records it
 * @returns {Problem[]} each place it breaks a rule of ironclad's subset, in source order
 */
const checkLowered = (code, filename, statics, facts = emptyFacts()) => {
	const locations = new LocConverter(code, "javascript");
	const tagged = taggedFile(filename);
	/** @type {Problem[]} */
	const problems = isTypeScript(filename)
		? require("./typescript").problemsOf(filename, code)
		: tagged === undefined
			? []
			: tagProblems(tagged);

	/**
	 * @param {Rule} rule the broken rule
	 * @param {number} start where
	 * @param {string=} message what to say of it, by default what the rule says
	 */
	const report = (rule, start, message = RULES[rule]) => {
		const { line, column } = locations.get(start);
		problems.push({ rule, line, column: column + 1, message });
	};
	for (const { start, message } of statics) {
		report("static-member", start, message);
	}

	readImportedTypes(code, filename);
	const found = withWantedTypes(
		() => checkNumbers(code, filename, facts),
		facts
	);
	const copies = programGenerics();
	// Checked again once its source holds the copies asked for.
	if (copies !== null && copies.isChanging(filename)) return found;

	for (const { rule, start, message } of checkSizes(code, filename, facts)) {
		report(rule, start, message);
	}
	for (const declaration of declarationTypes(code, filename)) {
		if (declaration.written !== null || declaration.kind === "variable") {
			continue;
		}
		/** @type {Rule} */
		const rule =
			declaration.kind === "parameter" ? "typed-parameter" : "typed-return";
		const { line, column } = declaration;
		problems.push({ rule, line, column, message: RULES[rule] });
	}

	for (const block of code.matchAll(/\/\*\*(?:[^*]|\*(?!\/))*\*\//g)) {
		for (const { tag, at, hint } of removedMarkers(block[0])) {
			const { line, column } = locations.get(block.index + at);
			problems.push({
				rule: "removed-marker",
				line,
				column: column + 1,
				message: `\`${tag}\` is gone: ${hint}`
			});
		}
	}

	/**
	 * @param {JavascriptPath} site path at a call or `new`
	 */
	const checkCallee = (site) => {
		const callee = site.field(0, Field.callee, site.node);
		if (site.type(callee) !== NodeType.Identifier) return;
		const name = site.name(callee);
		if (name === "eval" || name === "Function") report("no-eval", site.start());
		if (name === "Proxy" && site.type() === NodeType.NewExpression) {
			report("no-proxy", site.start());
		}
	};

	/**
	 * @param {JavascriptPath} site path at `this`
	 * @returns {boolean} whether the function it is in, past arrows, declares `@this`
	 */
	const declaresThis = (site) => {
		for (let level = 0; ; level++) {
			const around = site.ancestor(level);
			if (around === 0) return false;
			if (site.type(around) === NodeType.ArrowFunctionExpression) continue;
			if (
				site.type(around) !== NodeType.FunctionDeclaration &&
				site.type(around) !== NodeType.FunctionExpression
			) {
				continue;
			}
			// The JSDoc right before it, not one an earlier function has.
			const start = site.start(around);
			const end = code.lastIndexOf("*/", start);
			return (
				end !== -1 &&
				code.slice(end + 2, start).trim() === "" &&
				/@this\s*\{/.test(code.slice(code.lastIndexOf("/**", end), end))
			);
		}
	};

	/**
	 * @param {JavascriptPath} site path at `this`
	 * @returns {string | undefined} the static method it is in, past arrows, as it is written
	 */
	const staticMethodAround = (site) => {
		for (let level = 0; ; level++) {
			const around = site.ancestor(level);
			if (around === 0) return undefined;
			if (site.type(around) === NodeType.FunctionDeclaration) {
				return staticMethodNamed(site.name(site.field(0, Field.id, around)));
			}
			if (site.type(around) === NodeType.FunctionExpression) return undefined;
		}
	};

	/**
	 * @param {JavascriptPath} site path at a property or method
	 */
	const checkAccessor = (site) => {
		const kind = site.textOf(Part.kind);
		// A class's accessor is a method, called where its property is read or written.
		if (
			(kind === "get" || kind === "set") &&
			(site.type() === NodeType.Property || site.flag(Flag.static))
		) {
			report("no-accessor", site.start());
		}
	};

	new JavascriptSourceProcessor()
		.use({
			[NodeType.VariableDeclaration]: (site) => {
				if (site.textOf(Part.kind) === "var") report("no-var", site.start());
			},
			[NodeType.BinaryExpression]: (site) => {
				const operator = site.textOf(Part.operator);
				if (operator === "==" || operator === "!=") {
					report("strict-equality", site.start());
				}
			},
			[NodeType.ForInStatement]: (site) => report("no-for-in", site.start()),
			[NodeType.WithStatement]: (site) => report("no-with", site.start()),
			[NodeType.UnaryExpression]: (site) => {
				if (site.textOf(Part.operator) === "delete") {
					report("no-delete", site.start());
				}
			},
			[NodeType.Identifier]: (site) => {
				if (site.name() === "arguments" && !isPropertyName(site)) {
					report("no-arguments", site.start());
				}
			},
			[NodeType.CallExpression]: checkCallee,
			[NodeType.NewExpression]: checkCallee,
			[NodeType.ThisExpression]: (site) => {
				if (!site.within(NodeType.MethodDefinition) && !declaresThis(site)) {
					const written = staticMethodAround(site);
					report(
						"no-this",
						site.start(),
						written === undefined
							? undefined
							: `\`this\` in the static method \`${written}\` is the class it is called on, which may be a subclass: name the class, \`${written.split(".", 1)[0]}\``
					);
				}
			},
			[NodeType.Property]: checkAccessor,
			[NodeType.MethodDefinition]: checkAccessor
		})
		.process(code, { sourceType: "script" });
	problems.push(...found);
	if (facts) {
		facts.counted = countedClasses(code).map((counted) => ({
			...counted,
			record: facts.countedRecords.get(counted.name) || null,
			...locations.get(counted.at)
		}));
	}
	return problems
		.map((problem) => ({ ...problem, message: stableShape(problem.message) }))
		.sort(
			(a, b) =>
				a.line - b.line ||
				a.column - b.column ||
				(a.message < b.message ? -1 : Number(a.message > b.message))
		);
};

/**
 * @param {string} code a source
 * @returns {number[]} where each of its lines starts
 */
const lineStartsOf = (code) => {
	const starts = [0];
	for (
		let at = code.indexOf("\n");
		at !== -1;
		at = code.indexOf("\n", at + 1)
	) {
		starts.push(at + 1);
	}
	return starts;
};

/**
 * @param {string} written a JavaScript file's source
 * @param {string} filename its absolute path, to follow `@import` from
 * @param {Facts=} facts what to record for the compiler, as `checkNumbers` records it
 * @returns {Problem[]} each place it breaks a rule of ironclad's subset, in source order
 */
const checkSubset = (written, filename, facts) => {
	const typed = isTypeScript(filename) ? written : asStrict(written, filename);
	if (typed !== written) {
		const locations = placesOf(typed);
		const lineStarts = lineStartsOf(typed);
		return checkSubset(typed, filename, facts).map((problem) => {
			if (problem.written !== undefined) {
				return { ...problem, ...problem.written };
			}
			const { line, column } = locations.get(
				lineStarts[problem.line - 1] + problem.column - 1
			);
			return { ...problem, line, column: column + 1 };
		});
	}
	const source = withDropMethods(written);
	const generics = programGenerics();
	const { code, edited, problems } = lowerStatics(
		source,
		filename,
		generics === null ? 0 : generics.number
	);
	const found = checkLowered(code, filename, problems, facts);
	if (edited === null) return found;
	// Each is said where the static method it is in is written.
	const lines = lineStartsOf(code);
	const locations = new LocConverter(source, "javascript");
	return found
		.map((problem) => {
			const { line, column } = locations.get(
				edited.originOf(lines[problem.line - 1] + problem.column - 1)
			);
			return {
				...problem,
				line,
				column: column + 1,
				message: explainStatics(problem.message)
			};
		})
		.sort((a, b) => a.line - b.line || a.column - b.column);
};

module.exports = {
	ARRAY_ELEMENTS,
	CALLBACK_METHODS,
	CELL_FIELDS,
	CLOSURE,
	DOUBLES,
	ENUM_ALIAS,
	ERRORS_FILE,
	GLOBAL_CONSTANTS,
	MATCH,
	MATH_CONSTANTS,
	MODULE_EXPORT,
	NUMBER_TYPES,
	RULES,
	STRING_METHODS,
	UNION_CLASSES,
	charCodeLiteral,
	checkNumbers,
	checkSubset,
	declarationTypes,
	docBefore,
	emptyFacts,
	exportedFunction,
	exportsOf,
	foldedTableType,
	forgetGenerics,
	functionOf,
	functionType,
	importOf,
	isStackTraceLimit,
	isValueType,
	keepsParameter,
	lineStartsOf,
	mapTypes,
	overloadsBefore,
	preludeOf,
	rawTargetOf,
	recordShape,
	rereadFiles,
	setElement,
	taggedNames,
	withoutCells
};
