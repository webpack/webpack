/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Finds what of the library a program can reach, so that an optimized one
 * carries nothing else. The library is taken apart into its top-level
 * statements and the methods of its prototypes; each says what it needs, and a
 * program what it starts from: the globals it names, the names it can ask an
 * object for, and the intrinsics its syntax uses.
 */

const fs = require("fs");
const path = require("path");
const syntax = require("../../../lib/javascript/syntax");
const { TYPED_METHODS, typedMethod } = require("./declared");
const { INTRINSICS } = require("./intrinsics");
const { BIG_READERS, VALUE_KINDS, missingKinds } = require("./kinds");
const { OWNER_MARK } = require("./lower");
const { fieldOf, listOf, namesOf, targetsOf } = require("./scopes");

const { Field, Flag, NodeType, Part } = syntax.parser;

/** @import { SyntaxTree } from "../../../lib/javascript/syntax-core.js" */
/** @import { Kind } from "./kinds.js" */
/** @import { Code, LoweredProgram, ParsedUnit, Unit } from "./lower.js" */
/** @import { Reference, Variable } from "./scopes.js" */

/**
 * What some code needs. A top-level name of the library is written
 * `file:name`, and what is read of one `file:name.property`.
 * @typedef {object} Needs
 * @property {string[]} bindings the top-level names it reads
 * @property {string[]} properties the properties it reads of one of those
 * @property {string[]} names the names it may ask any object for
 * @property {string[]} places the intrinsics it reads
 * @property {string[]} globals the globals it reads
 */

/**
 * When something is left out though what it adds to is there: unless one of
 * these is asked for.
 * @typedef {object} Condition
 * @property {string} target the top-level name it adds a property to, `""` for the global object
 * @property {string} name the property's name, `""` for a symbol's
 * @property {string} place the intrinsic holding that symbol, `""` for a name; with a name too, one that has to be there beside it
 */

/**
 * A method or an accessor of a literal, with its needs.
 * @typedef {object} Member
 * @property {number} start where it starts in its file
 * @property {number} end where it ends, its comma included
 * @property {Condition | null} condition when it is there, `null` for always
 * @property {Needs} needs what it needs
 */

/**
 * A top-level statement of the library, with those that go on from it.
 * @typedef {object} LibraryPart
 * @property {number} file its file's place
 * @property {number} start where it starts there
 * @property {number} end where it ends
 * @property {string[]} declares the names it binds
 * @property {string[]} targets the objects it changes: it is there once one of them is
 * @property {string[]} sets the intrinsics it sets
 * @property {string[]} globals the globals it defines
 * @property {Condition | null} condition when it is there, beside that
 * @property {boolean} isAlways whether every program has it
 * @property {Needs} needs what it needs, its members aside
 * @property {Member[]} members the members it may lose
 */

/**
 * A file of the library.
 * @typedef {object} LibraryFile
 * @property {string} name its name
 * @property {string} code its source
 * @property {Record<string, string>} imports what each imported name is: `file:name` of its declaration
 * @property {Record<string, string>} exports the top-level name of each one it exports
 * @property {string[]} order for the index, the files it requires, by name
 * @property {NameUse[]} uses where it has each top-level name, in order
 * @property {Record<string, number>} numbers the numbers among them, which stand for themselves where all files are one
 */

/**
 * Where a file has a top-level name, of its own or of a file it imports.
 * @typedef {object} NameUse
 * @property {number} start where it starts
 * @property {number} end where it ends
 * @property {string} name the name as it is imported or declared there
 * @property {boolean} isShorthand whether it is a property too, as in `{ name }`
 */

/**
 * The library, taken apart.
 * @typedef {object} LibraryParts
 * @property {LibraryFile[]} files its files
 * @property {LibraryPart[]} parts their statements
 * @property {Record<string, string[]>} runtime the intrinsics each function of the runtime reads, itself or by those it calls
 */

/**
 * What a program may ask the library for.
 * @typedef {object} ProgramUses
 * @property {Set<string>} globals the names nothing of its own binds
 * @property {Set<string>} names those an object around by `with` may have
 * @property {boolean} isAnyName whether it may ask an object for a name it does not have in its source
 * @property {boolean} isGlobalShared whether it may do so with the global object
 * @property {boolean} isAssumed whether it is taken at its word that it does not
 */

const START = "start.js";
const ERRORS = "errors.js";
// The one name `start.js` has of it.
const START_ERROR = "Error";
// The places only a program with types reads.
const ASKED_BY_TYPES = new Set(
	Array.from(TYPED_METHODS.values(), ({ intrinsic }) => intrinsic)
);
// The runtime's own objects, which the library only adds to.
const GIVEN = new Set([
	"ARRAY_PROTOTYPE",
	"FUNCTION_PROTOTYPE",
	"OBJECT_PROTOTYPE"
]);
// What the runtime does nothing with while nothing has set it: a program has no
// object then that needs it.
const OPTIONAL = new Set([
	"ASYNC_CONTEXT",
	"ASYNC_GENERATOR_PROTOTYPE",
	"ASYNC_GENERATOR_SHAPE",
	"ASYNC_SHAPE",
	"EVALUATOR_REALM",
	"FUNCTION_SOURCE",
	"GENERATOR_PROTOTYPE",
	"GENERATOR_SHAPE",
	"HOOK_DEFINE",
	"HOOK_DELETE",
	"HOOK_GET",
	"HOOK_GET_OWN",
	"HOOK_GET_PROTOTYPE",
	"HOOK_HAS",
	"HOOK_IS_EXTENSIBLE",
	"HOOK_KEYS",
	"HOOK_PREVENT_EXTENSIONS",
	"HOOK_SET",
	"HOOK_SET_PROTOTYPE",
	"HOOK_STACK",
	"HOOK_TRACE",
	"ITERATOR_SELF",
	"MAP_ENTRIES",
	"MAP_ITERATOR_NEXT",
	"MAP_ITERATOR_PROTOTYPE",
	"MAP_SIZE",
	"REGEXP_METHODS",
	"REGEXP_PROTOTYPE",
	"REGEXP_SAMPLE",
	"RUNNING",
	"RUN_JOBS",
	"RUN_TIMERS",
	"SET_ITERATOR_NEXT",
	"SET_ITERATOR_PROTOTYPE",
	"SET_SIZE",
	"SET_VALUES",
	"STRICT_LIST",
	"STRICT_ORDER",
	"STRICT_VIEW",
	"UNCAUGHT",
	"VIEW_LENGTH_ACCESSOR",
	"VIEW_VALUES",
	"WATCH"
]);
// What a statement goes with where its own text does not say: the top-level
// name that brings the setter of an intrinsic, or another name.
/** @type {Record<string, string>} */
const PLACE_GOES_WITH = {
	FUNCTION_SOURCE: "functions.js:kept",
	HOOK_DEFINE: "proxies.js:exotics",
	HOOK_DELETE: "proxies.js:exotics",
	HOOK_GET: "proxies.js:exotics",
	HOOK_GET_OWN: "proxies.js:exotics",
	HOOK_GET_PROTOTYPE: "proxies.js:exotics",
	HOOK_HAS: "proxies.js:exotics",
	HOOK_IS_EXTENSIBLE: "proxies.js:exotics",
	HOOK_KEYS: "proxies.js:exotics",
	HOOK_PREVENT_EXTENSIONS: "proxies.js:exotics",
	HOOK_SET: "proxies.js:exotics",
	HOOK_SET_PROTOTYPE: "proxies.js:exotics",
	HOOK_STACK: "stacks.js:formatStack",
	HOOK_TRACE: "stacks.js:takeStack",
	REGEXP_METHODS: "regexps.js:prototype",
	REGEXP_SAMPLE: "regexps.js:prototype",
	STRICT_LIST: "strict-values.js:listPlans",
	STRICT_ORDER: "strict-values.js:noteOrder",
	STRICT_VIEW: "strict-values.js:newTape",
	WATCH: "promises.js:prototype"
};
// The same for those that several files set, each from the name of a file on.
/** @type {Record<string, string[]>} */
const FILE_GOES_WITH = {
	"promises.js:RUN_JOBS": ["promises.js:enqueue"],
	"timers.js:RUN_TIMERS": ["timers.js:insert"],
	"unhandled.js:RUN_TIMERS": ["promises.js:enqueue"],
	"weak.js:RUN_JOBS": ["weak.js:kept", "weak.js:registries"]
};
// What writes an error's message, each with what writes a short one.
/** @type {[string, string][]} */
const SHORT_MESSAGES = [
	["errors.js:describeApply", "errors.js:shortApply"],
	["errors.js:letterOf", "errors.js:shortLetterOf"],
	["errors.js:messageOf", "errors.js:shortMessageOf"],
	["errors.js:show", "errors.js:shortShow"],
	["errors.js:showCalled", "errors.js:shortShow"],
	["errors.js:showPlain", "errors.js:shortShow"]
];
// What finds a function's source, with what does where a program keeps none.
/** @type {[string, string][]} */
const NO_SOURCES = [["functions.js:sourceOf", "functions.js:noSource"]];
// The intrinsics that go with a kind of value a program may have none of.
const KIND_PLACES = new Set(VALUE_KINDS.flatMap(({ places }) => places));
// The intrinsics whoever reads only goes on from: `start.js` sets them.
const CHAINED = new Set(["RUN_JOBS", "RUN_TIMERS"]);
/** @type {Record<string, string[]>} */
const NAME_GOES_WITH = {
	"bytes.js:prototype": ["typed-arrays.js:classes"],
	"modules.js:namespaceMethods": ["modules.js:namespaceOf"],
	"proxies.js:exotics": [
		"proxies.js:createProxy",
		"modules.js:namespaceOf",
		"strict.js:places"
	],
	"proxies.js:proxyMethods": ["proxies.js:createProxy"],
	"strict.js:errorMethods": ["strict.js:places"]
};
// Where a class goes with its prototype only for a program that asks for a
// `constructor`: the others are named in what errors say of their objects.
const NAMED_BY_CONSTRUCTOR = new Set([
	"arrays.js",
	"bigints.js",
	"booleans.js",
	"evaluate.js",
	"iterators.js",
	"numbers.js",
	"strings.js",
	"symbols.js"
]);
// The same for the classes of functions no global names, by what shapes theirs.
/** @type {Record<string, string>} */
const KINDS = {
	AsyncFunction: "ASYNC_SHAPE",
	AsyncGeneratorFunction: "ASYNC_GENERATOR_SHAPE",
	GeneratorFunction: "GENERATOR_SHAPE"
};
const FUNCTIONS = "functions.js:prototype";
// The files that say `constructor` for that alone, or for all they define.
const CONSTRUCTOR_WRITERS = new Set([
	"define.js",
	"errors.js",
	"iterators.js",
	"stacks.js"
]);
// What gives or takes any name, so that a program's own are not all it asks for.
const REFLECTION = new Set([
	"Reflect",
	"__lookupGetter__",
	"__lookupSetter__",
	"getOwnPropertyDescriptor",
	"getOwnPropertyDescriptors",
	"getOwnPropertyNames",
	"getOwnPropertySymbols",
	"hasOwn",
	"hasOwnProperty",
	"propertyIsEnumerable"
]);
// The names a program asks for the calls an error was made in by.
const CALL_NAMES = new Set([
	"captureStackTrace",
	"prepareStackTrace",
	"stack",
	"stackTraceLimit"
]);
const GLOBAL_NAMES = new Set(["global", "globalThis"]);

/**
 * @param {SyntaxTree} site a tree
 * @param {number} node a node
 * @returns {boolean} whether it is a function
 */
const isFunction = (site, node) => {
	const type = site.type(node);
	return (
		type === NodeType.ArrowFunctionExpression ||
		type === NodeType.FunctionDeclaration ||
		type === NodeType.FunctionExpression
	);
};

/**
 * @param {SyntaxTree} site a tree
 * @param {number} node a node
 * @returns {string | undefined} the string it is, `undefined` for anything else
 */
const textOf = (site, node) => {
	if (node === 0 || site.type(node) !== NodeType.Literal) return undefined;
	const value = site.value(node);
	return typeof value === "string" ? value : undefined;
};

/**
 * @param {SyntaxTree} site a tree
 * @param {number} node a node
 * @returns {string} the name it is, `""` for anything else
 */
const nameOf = (site, node) =>
	node !== 0 && site.type(node) === NodeType.Identifier ? site.name(node) : "";

/**
 * @param {SyntaxTree} site a tree
 * @param {number} node a node
 * @returns {string} for `runtime.name`, that name, `""` for anything else
 */
const runtimeNameOf = (site, node) =>
	site.type(node) === NodeType.MemberExpression &&
	nameOf(site, fieldOf(site, Field.object, node)) === "runtime"
		? site.name(fieldOf(site, Field.property, node))
		: "";

/**
 * @param {SyntaxTree} site a tree
 * @param {number} node a node
 * @returns {string} for `runtime.PLACE()`, that intrinsic, `""` for anything else
 */
const placeRead = (site, node) => {
	if (node === 0 || site.type(node) !== NodeType.CallExpression) return "";
	const name = runtimeNameOf(site, fieldOf(site, Field.callee, node));
	return name in INTRINSICS && site.fieldCount(Field.arguments, node) === 0
		? name
		: "";
};

/**
 * Finds the functions the runtime's files have, and what each reads.
 * @returns {Record<string, string[]>} the intrinsics a call of each needs
 */
const runtimeReads = () => {
	/** @type {Map<string, { calls: string[], reads: string[] }>} */
	const functions = new Map();
	for (const file of fs.readdirSync(__dirname).sort()) {
		if (!file.endsWith(".js")) continue;
		const parts = fs
			.readFileSync(path.join(__dirname, file), "utf8")
			.split(/^function (\w+)\(/m);
		for (let i = 1; i < parts.length; i += 2) {
			functions.set(parts[i], {
				calls: Array.from(
					parts[i + 1].matchAll(/\b(\w+)\(/g),
					([, name]) => name
				),
				reads: Array.from(
					parts[i + 1].matchAll(/\b[A-Z][A-Z0-9_]+\b/g),
					([name]) => name
				).filter((name) => name in INTRINSICS && !OPTIONAL.has(name))
			});
		}
	}
	/** @type {Record<string, string[]>} */
	const all = {};
	for (const start of functions.keys()) {
		/** @type {Set<string>} */
		const reads = new Set();
		const called = new Set([start]);
		// The set grows as it is read.
		for (const name of called) {
			const known = functions.get(name);
			if (known === undefined) continue;
			for (const other of known.calls) called.add(other);
			for (const place of known.reads) reads.add(place);
		}
		all[start] = [...reads];
	}
	return all;
};

/**
 * What the code of a lowered function asks the library for.
 * @param {Code} code the code
 * @param {(place: string) => void} addPlace takes each intrinsic it reads
 * @param {(name: string) => void} addCall takes each function of the runtime it calls
 * @returns {void}
 */
const walkCode = (code, addPlace, addCall) => {
	const { op, name = "", items = [] } = code;
	switch (op) {
		case "library":
			if (!CHAINED.has(name)) addPlace(name);
			break;
		case "run":
			addCall(name);
			break;
		case "binary":
			if (name === "**") addCall(name);
			break;
		case "intrinsicCall":
			if (!(name in INTRINSICS)) addCall(name);
			else if (items.length === 0 && !CHAINED.has(name)) addPlace(name);
			break;
		case "global":
			addCall("getGlobal");
			break;
		case "call": {
			const [callee, , ...args] = items;
			const method =
				callee.op === "getMember"
					? typedMethod(
							code.type,
							/** @type {Code[]} */ (callee.items)[1].name || "",
							args.length
						)
					: undefined;
			if (method !== undefined) addPlace(method.intrinsic);
			break;
		}
	}
	for (const item of items) walkCode(item, addPlace, addCall);
};

/**
 * @param {LoweredProgram["functions"][number]} lowered a function
 * @param {(place: string) => void} addPlace takes each intrinsic it reads
 * @param {(name: string) => void} addCall takes each function of the runtime it calls
 * @returns {void}
 */
const walkFunction = (lowered, addPlace, addCall) => {
	if (lowered.starter !== null) {
		addPlace(lowered.starter);
		const shape = `${lowered.starter.slice("START_".length)}_SHAPE`;
		if (shape in INTRINSICS) addPlace(shape);
	}
	walkCode(lowered.code, addPlace, addCall);
};

/**
 * Takes one file of the library apart.
 */
class FileReader {
	/**
	 * @param {ParsedUnit} parsed the file
	 * @param {number} place its place
	 * @param {string[]} names the library's files
	 */
	constructor({ unit, site, root, analysis }, place, names) {
		/** @type {SyntaxTree} */
		this.site = site;
		/** @type {number} */
		this.root = root;
		/** @type {Map<number, Reference>} */
		this.references = analysis.references;
		/** @type {ParsedUnit["analysis"]["program"]["scope"]} */
		this.scope = analysis.program.scope;
		/** @type {number} */
		this.place = place;
		/** @type {string[]} */
		this.names = names;
		/** @type {LibraryFile} */
		this.file = {
			name: names[place],
			code: unit.code,
			imports: {},
			exports: {},
			order: [],
			uses: [],
			numbers: {}
		};
		// What each top-level name holds: an object is what a statement can change.
		/** @type {Map<string, "function" | "object" | "plain">} */
		this.kinds = new Map();
		// The function each such name is, for what a call of it changes.
		/** @type {Map<string, number>} */
		this.functions = new Map();
		/** @type {LibraryPart[]} */
		this.parts = [];
	}

	/**
	 * @param {string} name a top-level name of this file
	 * @returns {string} it among the library's
	 */
	id(name) {
		return this.file.imports[name] || `${this.file.name}:${name}`;
	}

	/**
	 * @param {number} node an identifier
	 * @returns {string} the top-level name it reads, `""` for any other
	 */
	topName(node) {
		const reference = this.references.get(node);
		return reference !== undefined &&
			reference.variable !== null &&
			reference.variable.scope === this.scope
			? reference.name
			: "";
	}

	/**
	 * Finds what some code needs.
	 * @param {number} node where
	 * @param {number[]} skipped the members that say so themselves
	 * @param {string} own the name of the method it is, which its errors show
	 * @returns {Needs} it
	 */
	needsOf(node, skipped = [], own = "") {
		const { site } = this;
		/** @type {Record<keyof Needs, Set<string>>} */
		const needs = {
			bindings: new Set(),
			properties: new Set(),
			names: new Set(),
			places: new Set(),
			globals: new Set()
		};
		site.findNode(node, (inner) => {
			if (skipped.includes(inner)) return false;
			switch (site.type(inner)) {
				case NodeType.Identifier: {
					const name = this.topName(inner);
					if (name !== "") needs.bindings.add(this.id(name));
					break;
				}
				case NodeType.Literal: {
					const text = textOf(site, inner);
					if (
						text !== undefined &&
						text !== own &&
						(text !== "constructor" || !CONSTRUCTOR_WRITERS.has(this.file.name))
					) {
						needs.names.add(text);
					}
					break;
				}
				case NodeType.MemberExpression: {
					if (runtimeNameOf(site, inner) !== "") return false;
					if (site.flag(Flag.computed, inner)) break;
					const object = fieldOf(site, Field.object, inner);
					const property = site.name(fieldOf(site, Field.property, inner));
					const name =
						site.type(object) === NodeType.Identifier
							? this.topName(object)
							: "";
					if (placeRead(site, object) === "GLOBAL_OBJECT") {
						needs.globals.add(property);
					} else if (name !== "" && this.kinds.get(name) === "object") {
						needs.properties.add(`${this.id(name)}.${property}`);
					} else {
						needs.names.add(property);
					}
					break;
				}
				case NodeType.ObjectPattern:
					for (const item of listOf(site, Field.properties, inner)) {
						if (
							site.type(item) === NodeType.Property &&
							!site.flag(Flag.computed, item)
						) {
							const key = fieldOf(site, Field.key, item);
							needs.names.add(nameOf(site, key) || String(site.value(key)));
						}
					}
					break;
				case NodeType.Property:
					// Its name is known only as it runs.
					if (
						site.flag(Flag.computed, inner) &&
						isFunction(site, fieldOf(site, Field.value, inner))
					) {
						needs.places.add("SET_FUNCTION_NAME");
					}
					break;
				case NodeType.CallExpression: {
					const place = placeRead(site, inner);
					if (place !== "" && !CHAINED.has(place)) needs.places.add(place);
					break;
				}
			}
			return undefined;
		});
		return {
			bindings: [...needs.bindings],
			properties: [...needs.properties],
			names: [...needs.names],
			places: [...needs.places],
			globals: [...needs.globals]
		};
	}

	/**
	 * Walks the code of a statement that runs with it, not what its functions do.
	 * @param {number} node where
	 * @param {(node: number) => void} visit takes each node
	 * @returns {void}
	 */
	walkOwn(node, visit) {
		this.site.findNode(node, (inner) => {
			if (isFunction(this.site, inner)) return false;
			visit(inner);
			return undefined;
		});
	}

	/**
	 * @param {number} node what a property is defined on
	 * @returns {{ target: string, name: string }} the top-level name that is, `""` for the global object, and the property of it, `""` for itself
	 */
	targetOf(node) {
		if (node === undefined) return { target: "", name: "" };
		const { site } = this;
		if (site.type(node) === NodeType.MemberExpression) {
			const object = fieldOf(site, Field.object, node);
			const name = nameOf(site, object) === "" ? "" : this.topName(object);
			return {
				target: name === "" ? "" : this.id(name),
				name: site.name(fieldOf(site, Field.property, node))
			};
		}
		const name = nameOf(site, node) === "" ? "" : this.topName(node);
		return {
			target:
				name === "" || this.kinds.get(name) !== "object" ? "" : this.id(name),
			name: ""
		};
	}

	/**
	 * @param {number} call a call of the library's own at a statement's top
	 * @returns {Condition | null} which property that defines, `null` when it is no single one
	 */
	conditionOf(call) {
		const { site } = this;
		const callee = fieldOf(site, Field.callee, call);
		const args = listOf(site, Field.arguments, call);
		const isRaw = runtimeNameOf(site, callee) === "define";
		if (!isRaw && nameOf(site, callee) !== "defineValue") return null;
		const { target, name } = this.targetOf(args[0]);
		// A property of a method goes with it.
		if (name !== "") return { target, name, place: "" };
		const place = placeRead(site, args[1]);
		if (place !== "") return { target, name: "", place };
		const key = isRaw
			? textOf(site, listOf(site, Field.arguments, args[1])[0] || 0)
			: textOf(site, args[1]);
		return key === undefined ? null : { target, name: key, place: "" };
	}

	/**
	 * @param {number} literal the literal of a prototype's methods
	 * @param {string} target the top-level name they go to, `""` for the global object
	 * @returns {{ members: Member[], nodes: number[] }} those that may be left out
	 */
	membersOf(literal, target) {
		const { site } = this;
		/** @type {Member[]} */
		const members = [];
		const nodes = listOf(site, Field.properties, literal);
		for (const [i, node] of nodes.entries()) {
			const key = fieldOf(site, Field.key, node);
			/** @type {Condition | null} */
			let condition = null;
			if (!site.flag(Flag.computed, node)) {
				const name = nameOf(site, key) || String(site.value(key));
				condition = { target, name, place: "" };
			} else if (placeRead(site, key) !== "") {
				condition = { target, name: "", place: placeRead(site, key) };
			}
			members.push({
				start: site.start(node),
				end:
					i + 1 < nodes.length
						? site.start(nodes[i + 1])
						: site.end(literal) - 1,
				condition,
				needs: this.needsOf(node, [], condition === null ? "" : condition.name)
			});
		}
		return { members, nodes };
	}

	/**
	 * Notes what a file imports and what each of its names holds.
	 * @returns {void}
	 */
	readNames() {
		const { site } = this;
		for (const statement of listOf(site, Field.body, this.root)) {
			if (site.type(statement) === NodeType.ExpressionStatement) {
				const call = fieldOf(site, Field.expression, statement);
				if (site.type(call) !== NodeType.CallExpression) continue;
				const called = nameOf(site, fieldOf(site, Field.callee, call));
				const args = listOf(site, Field.arguments, call);
				// A class written as a function is one to define things on.
				if (called === "defineConstructor") {
					this.kinds.set(nameOf(site, args[2]), "object");
				} else if (called === "defineMethods") {
					this.kinds.set(nameOf(site, args[0]), "object");
				}
				continue;
			}
			if (site.type(statement) !== NodeType.VariableDeclaration) continue;
			const [declarator] = listOf(site, Field.declarations, statement);
			const id = fieldOf(site, Field.id, declarator);
			const value = fieldOf(site, Field.init, declarator);
			const required = this.requiredBy(value);
			if (site.type(id) === NodeType.ObjectPattern) {
				for (const item of listOf(site, Field.properties, id)) {
					const key = site.name(fieldOf(site, Field.key, item));
					const name = site.name(fieldOf(site, Field.value, item));
					// Which name that is there, `resolve` says.
					if (required !== "") this.file.imports[name] = `${required}:${key}`;
					this.kinds.set(name, "object");
				}
				continue;
			}
			const name = site.name(id);
			if (value === 0) {
				this.kinds.set(name, "plain");
				continue;
			}
			switch (site.type(value)) {
				case NodeType.ArrowFunctionExpression:
				case NodeType.FunctionExpression:
					this.kinds.set(name, "function");
					this.functions.set(name, value);
					break;
				case NodeType.ArrayExpression:
				case NodeType.CallExpression:
				case NodeType.ObjectExpression:
					// The global object takes what is defined on it by name.
					this.kinds.set(
						name,
						placeRead(site, value) === "GLOBAL_OBJECT" ? "plain" : "object"
					);
					break;
				default:
					this.kinds.set(name, "plain");
			}
		}
	}

	/**
	 * Finds the top-level names that are always one number.
	 * @param {Map<string, FileReader>} readers the library's files, by name
	 * @returns {number} how many are known
	 */
	readNumbers(readers) {
		const { site } = this;
		const { numbers } = this.file;
		/**
		 * @param {number} node an expression
		 * @returns {number | undefined} what it is, when that is a number known by now
		 */
		const evaluate = (node) => {
			if (node === 0) return undefined;
			switch (site.type(node)) {
				case NodeType.Literal: {
					const value = site.value(node);
					return typeof value === "number" ? value : undefined;
				}
				case NodeType.Identifier: {
					const name = this.topName(node);
					if (name === "") return undefined;
					const [from, local] = this.id(name).split(":", 2);
					const reader = readers.get(from);
					return reader && reader.file.numbers[local];
				}
				case NodeType.BinaryExpression: {
					if (site.textOf(Part.operator, node) !== "|") return undefined;
					const left = evaluate(fieldOf(site, Field.left, node));
					const right = evaluate(fieldOf(site, Field.right, node));
					return left === undefined || right === undefined
						? undefined
						: left | right;
				}
			}
			return undefined;
		};
		for (const statement of listOf(site, Field.body, this.root)) {
			if (
				site.type(statement) !== NodeType.VariableDeclaration ||
				site.textOf(Part.kind, statement) !== "const"
			) {
				continue;
			}
			const [declarator] = listOf(site, Field.declarations, statement);
			const name = nameOf(site, fieldOf(site, Field.id, declarator));
			const number = evaluate(fieldOf(site, Field.init, declarator));
			if (name !== "" && number !== undefined) numbers[name] = number;
		}
		return Object.keys(numbers).length;
	}

	/**
	 * Notes where the file has each top-level name.
	 * @returns {void}
	 */
	readUses() {
		const { site } = this;
		/** @type {Set<number>} */
		const seen = new Set();
		const add = (
			/** @type {number} */ node,
			/** @type {boolean} */ isShorthand
		) => {
			if (seen.has(node)) return;
			seen.add(node);
			this.file.uses.push({
				start: site.start(node),
				end: site.end(node),
				name: site.name(node),
				isShorthand
			});
		};
		for (const statement of listOf(site, Field.body, this.root)) {
			if (site.type(statement) !== NodeType.VariableDeclaration) continue;
			for (const item of listOf(site, Field.declarations, statement)) {
				const id = fieldOf(site, Field.id, item);
				if (this.requiredBy(fieldOf(site, Field.init, item)) !== "") continue;
				/** @type {Set<number>} */
				const shorthands = new Set();
				site.findNode(id, (node) => {
					if (
						site.type(node) === NodeType.Property &&
						site.flag(Flag.shorthand, node)
					) {
						shorthands.add(site.start(node));
					}
					return undefined;
				});
				for (const name of namesOf(site, id)) {
					add(name, shorthands.has(site.start(name)));
				}
			}
		}
		site.findNode(this.root, (node) => {
			if (
				site.type(node) === NodeType.Property &&
				site.flag(Flag.shorthand, node)
			) {
				const value = fieldOf(site, Field.value, node);
				if (
					site.type(value) === NodeType.Identifier &&
					this.topName(value) !== ""
				) {
					add(value, true);
				}
				if (site.type(value) === NodeType.Identifier) return false;
			}
			if (
				site.type(node) === NodeType.Identifier &&
				this.topName(node) !== ""
			) {
				add(node, false);
			}
			return undefined;
		});
		this.file.uses.sort((first, second) => first.start - second.start);
	}

	/**
	 * @param {number} node an expression
	 * @returns {string} for `require("./file")`, that file's name, `""` for any other
	 */
	requiredBy(node) {
		const { site } = this;
		if (
			node === 0 ||
			site.type(node) !== NodeType.CallExpression ||
			nameOf(site, fieldOf(site, Field.callee, node)) !== "require"
		) {
			return "";
		}
		const [request] = listOf(site, Field.arguments, node);
		return `${String(site.value(request)).slice(2)}.js`;
	}

	/**
	 * Takes the file's statements apart.
	 * @param {(id: string) => "function" | "object" | "plain"} kindOf what an imported name holds
	 * @returns {void}
	 */
	readParts(kindOf) {
		const { site } = this;
		for (const name of Object.keys(this.file.imports)) {
			this.kinds.set(name, kindOf(this.file.imports[name]));
		}
		const statements = listOf(site, Field.body, this.root);
		// The literals whose members a later statement gives to a target.
		/** @type {Map<string, string>} */
		const literals = new Map();
		for (const statement of statements) {
			if (site.type(statement) !== NodeType.ExpressionStatement) continue;
			const call = fieldOf(site, Field.expression, statement);
			if (site.type(call) !== NodeType.CallExpression) continue;
			const [target, literal] = listOf(site, Field.arguments, call);
			if (
				nameOf(site, fieldOf(site, Field.callee, call)) === "defineMethods" &&
				nameOf(site, literal) !== ""
			) {
				literals.set(site.name(literal), this.targetOf(target).target);
			}
		}
		const isWhole = this.file.name === START;
		for (const statement of statements) {
			this.readStatement(statement, literals, isWhole);
		}
	}

	/**
	 * @param {number} statement a top-level statement
	 * @param {Map<string, string>} literals the names of literals whose members go to a target
	 * @param {boolean} isWhole whether the file is there whole
	 * @returns {void}
	 */
	readStatement(statement, literals, isWhole) {
		const { site, file } = this;
		/** @type {LibraryPart} */
		const part = {
			file: this.place,
			start: site.start(statement),
			end: site.end(statement),
			declares: [],
			targets: [],
			sets: [],
			globals: [],
			condition: null,
			isAlways: isWhole,
			needs: {
				bindings: [],
				properties: [],
				names: [],
				places: [],
				globals: []
			},
			members: []
		};
		/** @type {number[]} */
		let skipped = [];
		let expression = 0;
		if (site.type(statement) === NodeType.VariableDeclaration) {
			let name = "";
			const [declarator] = listOf(site, Field.declarations, statement);
			const id = fieldOf(site, Field.id, declarator);
			expression = fieldOf(site, Field.init, declarator);
			if (this.requiredBy(expression) !== "" && !isWhole) return;
			if (site.type(id) === NodeType.ObjectPattern) {
				for (const item of listOf(site, Field.properties, id)) {
					part.declares.push(
						this.id(site.name(fieldOf(site, Field.value, item)))
					);
				}
			} else {
				name = site.name(id);
				part.declares.push(this.id(name));
			}
			const target = literals.get(name);
			if (target !== undefined && !isWhole) {
				({ members: part.members, nodes: skipped } = this.membersOf(
					expression,
					target
				));
			}
			if (GIVEN.has(placeRead(site, expression))) part.isAlways = true;
		} else if (site.type(statement) === NodeType.ExpressionStatement) {
			expression = fieldOf(site, Field.expression, statement);
			if (site.textOf(Part.directive, statement) !== null) return;
			const required = this.requiredBy(expression);
			if (required !== "") {
				file.order.push(required);
				return;
			}
			if (site.type(expression) === NodeType.AssignmentExpression) {
				const left = fieldOf(site, Field.left, expression);
				if (
					site.type(left) === NodeType.MemberExpression &&
					nameOf(site, fieldOf(site, Field.object, left)) === "module"
				) {
					const value = fieldOf(site, Field.right, expression);
					for (const item of listOf(site, Field.properties, value)) {
						if (nameOf(site, fieldOf(site, Field.value, item)) === "") {
							throw new Error(
								`library/${file.name} exports something without a name there`
							);
						}
					}
					return;
				}
			}
		}
		const isDeclaration = part.declares.length > 0;
		const isCall =
			expression !== 0 && site.type(expression) === NodeType.CallExpression;
		const callee = isCall ? fieldOf(site, Field.callee, expression) : 0;
		const called = nameOf(site, callee);
		if (isCall && !isWhole) {
			skipped = [...skipped, ...this.readDefinition(part, expression)];
		}
		let isContinued = false;
		// The functions of this file it calls.
		/** @type {number[]} */
		const inner = [];
		// A class's own constructor, of a call or of `runtime.name(…)`, changes nothing.
		const isPassive =
			isDeclaration &&
			(!isCall || called === "" || called === "makeErrorClass");
		// The other files only throw the classes of errors.
		const isWritten = file.name === "errors.js";
		this.walkOwn(statement, (node) => {
			const type = site.type(node);
			if (type === NodeType.CallExpression) {
				if (node !== expression) part.globals.push(...this.definedBy(node));
				const own = this.functions.get(
					nameOf(site, fieldOf(site, Field.callee, node))
				);
				if (own !== undefined) inner.push(own);
				const place = runtimeNameOf(site, fieldOf(site, Field.callee, node));
				if (place in INTRINSICS) {
					if (site.fieldCount(Field.arguments, node) > 0) part.sets.push(place);
				} else if (place === "foundValue" || place === "foundFlags") {
					isContinued = true;
				}
			} else if (type === NodeType.Identifier && !isPassive) {
				const top = this.topName(node);
				if (
					top !== "" &&
					this.kinds.get(top) === "object" &&
					!part.declares.includes(this.id(top)) &&
					(isWritten || !this.id(top).startsWith("errors.js:"))
				) {
					part.targets.push(this.id(top));
				}
			}
		});
		// A call of the file's own function changes what that names.
		const callees = isDeclaration || part.targets.length > 0 ? [] : inner;
		for (const local of callees) {
			site.findNode(local, (node) => {
				if (site.type(node) === NodeType.Identifier) {
					const top = this.topName(node);
					if (
						top !== "" &&
						this.kinds.get(top) === "object" &&
						!this.id(top).startsWith("errors.js:")
					) {
						part.targets.push(this.id(top));
					}
				}
				return undefined;
			});
		}
		for (const place of part.sets) {
			if (place in PLACE_GOES_WITH) part.targets.push(PLACE_GOES_WITH[place]);
			part.targets.push(...(FILE_GOES_WITH[`${file.name}:${place}`] || []));
		}
		for (const declared of part.declares) {
			part.targets.push(...(NAME_GOES_WITH[declared] || []));
		}
		part.needs = this.needsOf(statement, skipped);
		// What sets the symbols asks whether they are there.
		if (isWhole) part.needs.places = [];
		if (isContinued && !isWhole) {
			const before = this.parts[this.parts.length - 1];
			before.end = part.end;
			before.declares.push(...part.declares);
			before.sets.push(...part.sets);
			before.members.push(...part.members);
			addNeeds(before.needs, part.needs);
			return;
		}
		// A program would never have it, nor know: say so as the library is built.
		if (
			!part.isAlways &&
			part.declares.length === 0 &&
			part.globals.length === 0 &&
			part.targets.length === 0 &&
			(part.sets.length === 0 ||
				part.sets.some(
					(place) =>
						OPTIONAL.has(place) && !Object.values(KINDS).includes(place)
				))
		) {
			throw new Error(
				`library/${file.name}: nothing brings \`${file.code.slice(part.start, part.end).split("\n", 1)[0]}\``
			);
		}
		this.parts.push(part);
	}

	/**
	 * Reads what a call at a statement's top defines.
	 * @param {LibraryPart} part the statement, which is told of it
	 * @param {number} call the call
	 * @returns {number[]} the members that say themselves what they need
	 */
	readDefinition(part, call) {
		const { site, file } = this;
		const callee = fieldOf(site, Field.callee, call);
		const called = nameOf(site, callee);
		const args = listOf(site, Field.arguments, call);
		/** @type {number[]} */
		let nodes = [];
		if (called === "defineMethods") {
			const { target } = this.targetOf(args[0]);
			if (site.type(args[1]) === NodeType.ObjectExpression) {
				({ members: part.members, nodes } = this.membersOf(args[1], target));
			}
			if (target === "") {
				part.globals = this.keysOf(args[1]);
			}
		} else if (
			called === "defineGlobal" ||
			called === "defineConstructor" ||
			called === "makeErrorClass"
		) {
			part.globals.push(...this.textsOf(args[0]));
			if (
				called === "defineConstructor" &&
				NAMED_BY_CONSTRUCTOR.has(file.name)
			) {
				const isOfFunctions = placeRead(site, args[3]) === "FUNCTION_PROTOTYPE";
				const target = isOfFunctions
					? FUNCTIONS
					: this.targetOf(args[3]).target;
				part.condition = { target, name: "constructor", place: "" };
				part.targets.push(target);
			}
		} else if (called === "defineKind") {
			part.condition = {
				target: FUNCTIONS,
				name: "constructor",
				place: KINDS[String(textOf(site, args[0]))]
			};
			part.targets.push(FUNCTIONS);
		} else if (args.length === 1 && runtimeNameOf(site, callee) !== "") {
			// `runtime.PLACE(object.method)` is for that method.
			const { target, name: method } = this.targetOf(args[0]);
			if (target !== "" && method !== "") {
				const place = runtimeNameOf(site, callee);
				part.condition = {
					target,
					name: method,
					place: ASKED_BY_TYPES.has(place) ? place : ""
				};
			}
		} else {
			part.condition = this.conditionOf(call);
			if (
				part.condition !== null &&
				part.condition.target === "" &&
				part.condition.name !== ""
			) {
				part.globals.push(part.condition.name);
			}
		}
		return nodes;
	}

	/**
	 * @param {number} call a call in a statement
	 * @returns {string[]} the globals it defines, itself or by the function of this file it calls
	 */
	definedBy(call) {
		const { site } = this;
		const called = nameOf(site, fieldOf(site, Field.callee, call));
		const inner = this.functions.get(called);
		const isDefining =
			called === "defineConstructor" ||
			(inner !== undefined &&
				site.findNode(inner, (node) =>
					site.type(node) === NodeType.CallExpression &&
					nameOf(site, fieldOf(site, Field.callee, node)) ===
						"defineConstructor"
						? true
						: undefined
				));
		return isDefining ? this.textsOf(fieldOf(site, Field.arguments, call)) : [];
	}

	/**
	 * @param {number} node a string, or an element of a list of them with a name of its own
	 * @returns {string[]} it, or all of the list
	 */
	textsOf(node) {
		const { site } = this;
		const text = textOf(site, node);
		if (text !== undefined) return [text];
		if (site.type(node) !== NodeType.MemberExpression) return [];
		const list = this.valueOf(nameOf(site, fieldOf(site, Field.object, node)));
		return listOf(site, Field.elements, list).map((item) =>
			String(textOf(site, item))
		);
	}

	/**
	 * @param {string} name a top-level name
	 * @returns {number} what it is declared as, `0` for nothing
	 */
	valueOf(name) {
		const { site } = this;
		for (const statement of listOf(site, Field.body, this.root)) {
			if (site.type(statement) !== NodeType.VariableDeclaration) continue;
			const [declarator] = listOf(site, Field.declarations, statement);
			if (nameOf(site, fieldOf(site, Field.id, declarator)) === name) {
				return fieldOf(site, Field.init, declarator);
			}
		}
		return 0;
	}

	/**
	 * @param {number} node a literal, or the name of one
	 * @returns {string[]} its keys
	 */
	keysOf(node) {
		const { site } = this;
		const literal =
			site.type(node) === NodeType.Identifier
				? this.valueOf(site.name(node))
				: node;
		return listOf(site, Field.properties, literal).map((item) =>
			site.name(fieldOf(site, Field.key, item))
		);
	}
}

/**
 * Adds some needs to others.
 * @param {Needs} to where they go
 * @param {Needs} from some needs
 * @returns {void}
 */
const addNeeds = (to, from) => {
	for (const kind of /** @type {(keyof Needs)[]} */ (Object.keys(to))) {
		to[kind] = [...new Set([...to[kind], ...from[kind]])];
	}
};

/**
 * Takes the library apart.
 * @param {ParsedUnit[]} parsed its files, `start.js` and `index.js` the first two
 * @param {string[]} names their names
 * @param {LoweredProgram} program it, lowered
 * @returns {LibraryParts} its parts
 */
const takeApart = (parsed, names, program) => {
	const readers = parsed.map((file, place) => {
		const reader = new FileReader(file, place, names);
		reader.readNames();
		return reader;
	});
	const byName = new Map(readers.map((reader) => [reader.file.name, reader]));
	const runtime = runtimeReads();
	// A name exported by another name is that one from here on.
	for (const { file, site, root } of readers) {
		for (const statement of listOf(site, Field.body, root)) {
			if (site.type(statement) !== NodeType.ExpressionStatement) continue;
			const assigned = fieldOf(site, Field.expression, statement);
			if (site.type(assigned) !== NodeType.AssignmentExpression) continue;
			const value = fieldOf(site, Field.right, assigned);
			if (site.type(value) !== NodeType.ObjectExpression) continue;
			for (const item of listOf(site, Field.properties, value)) {
				file.exports[site.name(fieldOf(site, Field.key, item))] = site.name(
					fieldOf(site, Field.value, item)
				);
			}
		}
	}
	for (const { file } of readers) {
		for (const [name, imported] of Object.entries(file.imports)) {
			const [from, key] = imported.split(":", 2);
			const reader = byName.get(from);
			if (reader === undefined) continue;
			if (reader.file.exports[key] in reader.file.imports) {
				throw new Error(
					`library/${from} exports \`${key}\`, which another file declares`
				);
			}
			file.imports[name] = `${from}:${reader.file.exports[key]}`;
		}
	}
	const kindOf = (/** @type {string} */ id) => {
		const [from, name] = id.split(":", 2);
		const reader = byName.get(from);
		return (reader && reader.kinds.get(name)) || "plain";
	};
	for (const reader of readers) {
		reader.readParts(kindOf);
		reader.readUses();
	}
	// One may be made of another that is further on.
	for (let count = -1, known = 0; count !== known;) {
		count = known;
		known = 0;
		for (const reader of readers) known += reader.readNumbers(byName);
	}
	const parts = readers.flatMap((reader) => reader.parts);
	// What syntax asks for, which only the lowered functions tell.
	for (const lowered of program.functions) {
		const place = program.entries.findIndex((entry) => lowered.index <= entry);
		if (lowered.index === program.entries[place]) continue;
		const [start, end] = lowered.source;
		const part = parts.find(
			(item) => item.file === place && item.start <= start && item.end >= end
		);
		if (part === undefined) continue;
		const member = part.members.find(
			(item) => item.start <= start && item.end >= end
		);
		/** @type {Set<string>} */
		const places = new Set();
		walkFunction(
			lowered,
			(name) => places.add(name),
			(name) => {
				for (const read of runtime[name] || []) places.add(read);
			}
		);
		const { needs } = member || part;
		needs.places = [...new Set([...needs.places, ...places])];
	}
	return { files: readers.map(({ file }) => file), parts, runtime };
};

/**
 * Finds what a file of a program may ask objects for: whether each name it
 * computes is known to be no built-in's, and where the global object goes.
 */
class UseReader {
	/**
	 * @param {ParsedUnit} parsed the file
	 * @param {ProgramUses} uses where what it finds goes
	 */
	constructor({ unit, site, root, analysis }, uses) {
		/** @type {SyntaxTree} */
		this.site = site;
		/** @type {number} */
		this.root = root;
		/** @type {ParsedUnit["analysis"]} */
		this.analysis = analysis;
		/** @type {ProgramUses} */
		this.uses = uses;
		// Whether `this` outside every function is the global object.
		/** @type {boolean} */
		this.isScript = unit.goal === "script";
		// The nodes nothing is given to: the object of `x.name`, what is compared.
		/** @type {Set<number>} */
		this.kept = new Set();
		/** @type {number[]} */
		this.keys = [];
		// What each variable is given, `0` for what only running it tells.
		/** @type {Map<Variable, { value: number, isSum: boolean }[]>} */
		this.writes = new Map();
		// Whether each one asked about holds a harmless name, and a number.
		/** @type {Map<Variable, boolean>} */
		this.names = new Map();
		/** @type {Map<Variable, boolean>} */
		this.numbers = new Map();
	}

	/**
	 * @returns {void}
	 */
	read() {
		for (const {
			name,
			variable,
			objects
		} of this.analysis.references.values()) {
			if (variable === null) this.uses.globals.add(name);
			// An object around by `with` may have any name in it.
			if (objects.length > 0) this.uses.names.add(name);
		}
		this.visit(this.root, this.isScript);
		if (this.keys.some((key) => !this.isHarmless(key, false))) {
			this.uses.isAnyName = true;
		}
	}

	/**
	 * @param {number} target an identifier or a pattern
	 * @param {number} value what it is given, `0` when only running tells
	 * @param {boolean=} isSum whether that is added to what it holds
	 * @returns {void}
	 */
	write(target, value, isSum = false) {
		const { site } = this;
		if (site.type(target) !== NodeType.Identifier) {
			for (const name of namesOf(site, target)) this.write(name, 0);
			return;
		}
		const reference = this.analysis.references.get(target);
		if (reference === undefined || reference.variable === null) return;
		const known = this.writes.get(reference.variable);
		if (known === undefined) {
			this.writes.set(reference.variable, [{ value, isSum }]);
		} else {
			known.push({ value, isSum });
		}
	}

	/**
	 * @param {number} from the node walked from
	 * @param {boolean} hasGlobal whether `this` may be the global object there
	 * @returns {void}
	 */
	visit(from, hasGlobal) {
		const { site, uses, kept } = this;
		site.findNode(from, (node) => {
			switch (site.type(node)) {
				case NodeType.FunctionDeclaration:
				case NodeType.FunctionExpression: {
					if (node === from) break;
					const info = this.analysis.functions.get(node);
					this.visit(node, info === undefined || !info.strict);
					return false;
				}
				case NodeType.ClassBody:
					if (node === from) break;
					this.visit(node, false);
					return false;
				case NodeType.ThisExpression:
					if (hasGlobal && !kept.has(node)) uses.isGlobalShared = true;
					break;
				case NodeType.Identifier: {
					const reference = this.analysis.references.get(node);
					if (
						GLOBAL_NAMES.has(site.name(node)) &&
						reference !== undefined &&
						reference.variable === null &&
						!kept.has(node)
					) {
						uses.isGlobalShared = true;
					}
					break;
				}
				case NodeType.MemberExpression: {
					const object = fieldOf(site, Field.object, node);
					if (!site.flag(Flag.computed, node)) {
						kept.add(object);
						if (GLOBAL_NAMES.has(nameOf(site, object))) {
							uses.globals.add(site.name(fieldOf(site, Field.property, node)));
						}
						break;
					}
					const key = fieldOf(site, Field.property, node);
					const text = textOf(site, key);
					if (text === undefined) {
						this.keys.push(key);
					} else {
						kept.add(object);
						if (GLOBAL_NAMES.has(nameOf(site, object))) uses.globals.add(text);
					}
					break;
				}
				case NodeType.CallExpression: {
					// A method is given the object it is called on.
					const callee = fieldOf(site, Field.callee, node);
					if (
						site.type(callee) === NodeType.MemberExpression &&
						GLOBAL_NAMES.has(nameOf(site, fieldOf(site, Field.object, callee)))
					) {
						uses.isGlobalShared = true;
					}
					break;
				}
				case NodeType.UnaryExpression:
					kept.add(fieldOf(site, Field.argument, node));
					break;
				case NodeType.BinaryExpression: {
					const operator = site.textOf(Part.operator, node);
					const left = fieldOf(site, Field.left, node);
					if (operator === "in") {
						this.keys.push(left);
					} else if (operator === "instanceof") {
						kept.add(left);
					} else if (/^[!=]==?$/.test(String(operator))) {
						kept.add(left).add(fieldOf(site, Field.right, node));
					}
					break;
				}
				case NodeType.ObjectPattern:
					for (const item of listOf(site, Field.properties, node)) {
						if (site.flag(Flag.computed, item)) {
							this.keys.push(fieldOf(site, Field.key, item));
						}
					}
					break;
				case NodeType.VariableDeclarator: {
					const value = fieldOf(site, Field.init, node);
					if (value !== 0) this.write(fieldOf(site, Field.id, node), value);
					break;
				}
				case NodeType.AssignmentExpression: {
					const left = fieldOf(site, Field.left, node);
					const right = fieldOf(site, Field.right, node);
					const operator = site.textOf(Part.operator, node);
					if (site.type(left) !== NodeType.Identifier) {
						/** @type {Set<number>} */
						const targets = new Set();
						targetsOf(site, left, targets);
						for (const target of targets) {
							if (site.type(target) === NodeType.Identifier) {
								this.write(target, 0);
							}
						}
					} else if (operator === "+=") {
						this.write(left, right, true);
					} else if (/^(?:|\?\?|\|\||&&)=$/.test(String(operator))) {
						this.write(left, right);
					}
					break;
				}
				case NodeType.ForInStatement:
				case NodeType.ForOfStatement: {
					/** @type {Set<number>} */
					const targets = new Set();
					targetsOf(site, fieldOf(site, Field.left, node), targets);
					for (const target of targets) {
						if (site.type(target) === NodeType.Identifier) {
							this.write(target, 0);
						}
					}
					break;
				}
			}
			return undefined;
		});
	}

	/**
	 * @param {number} node an expression
	 * @param {boolean} isNumber whether it must be a number, or what adds up to one
	 * @returns {boolean} whether, as a property's name, it is no built-in's that the source does not have
	 */
	isHarmless(node, isNumber) {
		const { site } = this;
		const isBoth = (/** @type {number} */ left, /** @type {number} */ right) =>
			this.isHarmless(fieldOf(site, left, node), isNumber) &&
			this.isHarmless(fieldOf(site, right, node), isNumber);
		switch (site.type(node)) {
			case NodeType.Literal:
				return !isNumber || typeof site.value(node) === "number";
			case NodeType.PrivateIdentifier:
			case NodeType.UpdateExpression:
				return true;
			case NodeType.UnaryExpression:
				return !isNumber || site.textOf(Part.operator, node) !== "typeof";
			case NodeType.BinaryExpression:
				return (
					site.textOf(Part.operator, node) !== "+" ||
					(this.isHarmless(fieldOf(site, Field.left, node), true) &&
						this.isHarmless(fieldOf(site, Field.right, node), true))
				);
			case NodeType.ParenthesizedExpression:
				return this.isHarmless(fieldOf(site, Field.expression, node), isNumber);
			case NodeType.ConditionalExpression:
				return isBoth(Field.consequent, Field.alternate);
			case NodeType.LogicalExpression:
				return isBoth(Field.left, Field.right);
			case NodeType.AssignmentExpression: {
				const operator = site.textOf(Part.operator, node);
				return operator === "="
					? this.isHarmless(fieldOf(site, Field.right, node), isNumber)
					: /^(?:[-*/%&|^]|\*\*|<<|>>>?)=$/.test(String(operator));
			}
			case NodeType.MemberExpression: {
				// A symbol of the language, which `Symbol` itself brings.
				const object = fieldOf(site, Field.object, node);
				const reference = this.analysis.references.get(object);
				return (
					!isNumber &&
					!site.flag(Flag.computed, node) &&
					nameOf(site, object) === "Symbol" &&
					reference !== undefined &&
					reference.variable === null
				);
			}
			case NodeType.Identifier: {
				const reference = this.analysis.references.get(node);
				return (
					reference !== undefined &&
					reference.variable !== null &&
					this.holdsHarmless(reference.variable, isNumber)
				);
			}
			default:
				return false;
		}
	}

	/**
	 * @param {Variable} variable a variable
	 * @param {boolean} isNumber whether it must be a number
	 * @returns {boolean} whether all it is ever given is harmless
	 */
	holdsHarmless(variable, isNumber) {
		if (
			variable.kind !== "const" &&
			variable.kind !== "let" &&
			variable.kind !== "var"
		) {
			return false;
		}
		const known = isNumber ? this.numbers : this.names;
		const before = known.get(variable);
		if (before !== undefined) return before;
		// While it is asked about, one given itself says nothing against it.
		known.set(variable, true);
		const is = (this.writes.get(variable) || []).every(
			({ value, isSum }) =>
				value !== 0 &&
				this.isHarmless(value, isNumber || isSum) &&
				(!isSum || isNumber || this.holdsHarmless(variable, true))
		);
		known.set(variable, is);
		return is;
	}
}

/**
 * Finds what a program may ask the library for.
 * @param {ParsedUnit[]} parsed its files
 * @param {string[]} globals the globals it has beside those it names
 * @param {boolean} isAssumed whether it names all it asks for
 * @returns {ProgramUses} it
 */
const usesOf = (parsed, globals, isAssumed) => {
	/** @type {ProgramUses} */
	const uses = {
		globals: new Set(globals),
		names: new Set(),
		isAnyName: false,
		isGlobalShared: false,
		isAssumed
	};
	for (const file of parsed) new UseReader(file, uses).read();
	return uses;
};

/**
 * Finds the parts of the library a program reaches, from what it names on.
 */
class Reaching {
	/**
	 * @param {LibraryParts} library the library's parts
	 * @param {ProgramUses} uses what the program asks for by its source
	 * @param {boolean} hasStrict whether strict files are linked with it
	 * @param {Map<string, string>} replaced what takes the place of some top-level names, both as `file:name`
	 */
	constructor({ parts, runtime }, uses, hasStrict, replaced) {
		/** @type {LibraryPart[]} */
		this.parts = parts;
		/** @type {Record<string, string[]>} */
		this.runtime = runtime;
		/** @type {boolean} */
		this.isAnyName = uses.isAnyName;
		/** @type {Record<keyof Needs, Set<string>>} */
		this.needs = {
			bindings: new Set(),
			properties: new Set(),
			names: new Set(uses.names),
			places: new Set(),
			globals: new Set(uses.globals)
		};
		/** @type {Set<LibraryPart | Member>} */
		this.reached = new Set();
		// The functions of the runtime, and the operators, something uses.
		/** @type {Set<string>} */
		this.calls = new Set();
		// The intrinsics only a kind of value needs that nothing makes yet.
		/** @type {Set<string>} */
		this.waiting = new Set();
		/** @type {boolean} */
		this.hasStrict = hasStrict;
		/** @type {Map<string, string>} */
		this.replaced = replaced;
	}

	/**
	 * @param {string} place an intrinsic something reads
	 * @returns {void}
	 */
	addPlace(place) {
		if (KIND_PLACES.has(place)) this.waiting.add(place);
		else this.needs.places.add(place);
	}

	/**
	 * Adds the intrinsics of the kinds of values that can be made by now.
	 * @returns {Kind[]} the kinds nothing makes
	 */
	settleKinds() {
		const { calls, needs, waiting } = this;
		const missing = missingKinds(
			calls,
			(name) =>
				needs.names.has(name) ||
				needs.globals.has(name) ||
				// A name only running it tells may be one of a method that is there.
				(this.isAnyName &&
					calls.has("readBytes") &&
					BIG_READERS.includes(name)),
			this.hasStrict
		);
		const places = new Set(missing.flatMap((kind) => kind.places));
		for (const place of waiting) {
			if (!places.has(place)) needs.places.add(place);
		}
		return missing;
	}

	/**
	 * @param {string} name a function of the runtime something calls
	 * @returns {void}
	 */
	addCall(name) {
		this.calls.add(name);
		for (const place of this.runtime[name] || []) this.addPlace(place);
	}

	/**
	 * @param {LibraryPart | Member} item what is reached
	 * @returns {void}
	 */
	add(item) {
		this.reached.add(item);
		for (const kind of /** @type {(keyof Needs)[]} */ (
			Object.keys(this.needs)
		)) {
			for (const need of item.needs[kind]) {
				if (kind === "places") this.addPlace(need);
				else this.needs[kind].add(this.replaced.get(need) || need);
			}
		}
	}

	/**
	 * @param {Condition | null} condition which property something defines
	 * @returns {boolean} whether something may ask for that
	 */
	isAsked(condition) {
		if (condition === null) return true;
		const { needs } = this;
		const { target, name, place } = condition;
		if (target === "" && place === "") return needs.globals.has(name);
		if (name !== "" && place !== "" && !needs.places.has(place)) return false;
		return (
			this.isAnyName ||
			(name !== ""
				? needs.names.has(name) || needs.properties.has(`${target}.${name}`)
				: needs.places.has(place))
		);
	}

	/**
	 * @param {LibraryPart} part a statement
	 * @returns {boolean} whether something needs it
	 */
	isNeeded(part) {
		const { bindings, globals, places } = this.needs;
		return (
			part.isAlways ||
			part.declares.some((name) => bindings.has(name)) ||
			part.sets.some((place) => places.has(place)) ||
			part.globals.some((name) => globals.has(name)) ||
			(part.targets.some((name) => bindings.has(name)) &&
				this.isAsked(part.condition))
		);
	}

	/**
	 * Goes on until nothing reached needs anything else.
	 * @returns {void}
	 */
	run() {
		for (let count = -1; count !== this.reached.size;) {
			count = this.reached.size;
			for (const part of this.parts) {
				if (!this.reached.has(part)) {
					if (!this.isNeeded(part)) continue;
					this.add(part);
				}
				for (const member of part.members) {
					if (!this.reached.has(member) && this.isAsked(member.condition)) {
						this.add(member);
					}
				}
			}
		}
	}
}

/**
 * @param {LoweredProgram} program a program
 * @returns {boolean} whether it names what tells the calls an error was made in; one that only computes that name gets a `stack` without them
 */
const asksForCalls = ({ strings }) =>
	strings.some((text) => CALL_NAMES.has(text));

/**
 * Finds what of the library a program needs.
 * @param {LibraryParts} library the library's parts
 * @param {LoweredProgram} program the program
 * @param {ProgramUses} uses what its source asks for
 * @param {{ places: string[], calls: string[], across: Set<string> | null, hasShortMessages: boolean, keepsSource: boolean }} around the intrinsics that whoever runs it reads, the functions of the runtime it calls, those strict files call, `null` without any, and whether errors say little and functions keep their sources
 * @param {(units: Unit[]) => LoweredProgram} lower lowers the files of a library
 * @returns {{ units: Unit[], program: LoweredProgram, missing: Kind[] } | null} the files of a library with that alone, lowered, and the kinds of values nothing makes, `null` for all of it
 */
const reach = (
	library,
	program,
	uses,
	{ places, calls, across, hasShortMessages, keepsSource },
	lower
) => {
	const isAnyName =
		!uses.isAssumed &&
		(uses.isAnyName || program.strings.some((name) => REFLECTION.has(name)));
	if (isAnyName && uses.isGlobalShared) return null;
	const reaching = new Reaching(
		library,
		{ ...uses, isAnyName },
		across !== null,
		new Map([
			...(hasShortMessages ? SHORT_MESSAGES : []),
			...(keepsSource ? [] : NO_SOURCES)
		])
	);
	const { needs } = reaching;
	for (const name of program.strings) {
		needs.names.add(name);
		if (uses.isGlobalShared) needs.globals.add(name);
	}
	for (const place of places) needs.places.add(place);
	if (asksForCalls(program)) {
		needs.places.add("HOOK_STACK");
		needs.places.add("HOOK_TRACE");
	}
	for (const name of calls) reaching.addCall(name);
	// The host gives only what the program can make itself.
	reaching.calls.clear();
	for (const name of across || []) reaching.addCall(name);
	const addFunctions = (
		/** @type {LoweredProgram["functions"]} */ functions
	) => {
		for (const lowered of functions) {
			walkFunction(
				lowered,
				(place) => reaching.addPlace(place),
				(name) => reaching.addCall(name)
			);
		}
	};
	addFunctions(program.functions);
	for (;;) {
		reaching.run();
		const { size } = reaching.reached;
		const units = unitsOf(library, reaching);
		const lowered = lower(units);
		// The syntax at the top of a file may ask for more, which its text hides;
		// `start.js` only looks whether what it sets is there.
		addFunctions(lowered.functions.slice(lowered.entries[0] + 1));
		const missing = reaching.settleKinds();
		reaching.run();
		if (reaching.reached.size === size) {
			return { units, program: lowered, missing };
		}
	}
};

/**
 * @param {string} id a top-level name of the library, as `file:name`
 * @returns {string} what it is called where all files are one
 */
const joinedName = (id) => {
	const [from, name] = id.split(":", 2);
	return `${name}${OWNER_MARK}${from.slice(0, -3).replace(/-/g, "_")}`;
};

/**
 * @param {Map<string, LibraryFile>} files the library's files, by name
 * @param {string} id a top-level name of the library, as `file:name`
 * @returns {number | undefined} the number it always is, if it is one
 */
const numberOf = (files, id) => {
	const [from, name] = id.split(":", 2);
	return /** @type {LibraryFile} */ (files.get(from)).numbers[name];
};

/**
 * @param {Map<string, LibraryFile>} files the library's files, by name
 * @param {LibraryFile} file one of them
 * @param {number} start where some code of it starts
 * @param {number} end where that ends
 * @param {Set<string>} used takes the top-level names it has, as `file:name`
 * @param {Map<string, string>} replaced what takes the place of some of those
 * @returns {string} the code, each of those called as where all files are one
 */
const joinedCode = (files, file, start, end, used, replaced) => {
	let text = "";
	let from = start;
	for (const use of file.uses) {
		if (use.start < start) continue;
		if (use.end > end) break;
		const own = file.imports[use.name] || `${file.name}:${use.name}`;
		const id = replaced.get(own) || own;
		used.add(id);
		const number = numberOf(files, id);
		text += `${file.code.slice(from, use.start)}${
			use.isShorthand ? `${use.name}: ` : ""
		}${number === undefined ? joinedName(id) : `(${number})`}`;
		from = use.end;
	}
	return text + file.code.slice(from, end);
};

/**
 * Writes a library that has only what is reached: `start.js`, and one file with
 * all the others, in the order they would run.
 * @param {LibraryParts} library the library's parts
 * @param {Reaching} reaching what is reached
 * @returns {Unit[]} the two
 */
const unitsOf = ({ files, parts }, { reached, replaced }) => {
	/** @type {string[][]} */
	const texts = files.map(() => []);
	/** @type {Set<string>[]} */
	const used = files.map(() => new Set());
	/** @type {Set<string>} */
	const declared = new Set();
	const byName = new Map(files.map((file) => [file.name, file]));
	for (const part of parts) {
		if (!reached.has(part)) continue;
		const file = files[part.file];
		for (const name of part.declares) declared.add(name);
		if (
			part.declares.length === 1 &&
			part.file !== 0 &&
			numberOf(byName, part.declares[0]) !== undefined
		) {
			continue;
		}
		const isStart = file.name === START;
		const textOfRange = (
			/** @type {number} */ start,
			/** @type {number} */ end
		) =>
			isStart
				? file.code.slice(start, end)
				: joinedCode(byName, file, start, end, used[part.file], replaced);
		let text = "";
		let from = part.start;
		for (const member of part.members) {
			if (reached.has(member)) continue;
			text += textOfRange(from, member.start);
			from = member.end;
		}
		texts[part.file].push(text + textOfRange(from, part.end));
	}
	const places = new Map(files.map(({ name }, place) => [name, place]));
	/** @type {string[]} */
	const joined = [];
	/** @type {Set<string>} */
	const seen = new Set([START]);
	const join = (/** @type {string} */ name) => {
		const place = places.get(name);
		if (seen.has(name) || place === undefined) return;
		seen.add(name);
		// It runs once those it imports from have.
		for (const id of Object.values(files[place].imports)) {
			if (used[place].has(id)) join(id.split(":", 1)[0]);
		}
		joined.push(...texts[place]);
	};
	// Then those only an intrinsic brings, which no other file requires.
	for (const name of files[1].order) join(name);
	for (const { name } of files) join(name);
	/** @type {string[]} */
	const exported = [];
	for (const { name, exports } of files) {
		if (name !== ERRORS) continue;
		for (const [key, local] of Object.entries(exports)) {
			const id = `${name}:${local}`;
			if (key === START_ERROR && declared.has(id)) {
				exported.push(`${key}: ${joinedName(id)}`);
			}
		}
	}
	// `start.js` asks for an error's class there.
	const requires = new Map([
		["./index", 1],
		[`./${ERRORS.slice(0, -3)}`, 1]
	]);
	return [
		{ name: START, text: `"use strict";\n${texts[0].join("\n")}` },
		{
			name: files[1].name,
			text: `"use strict";\n${joined.join("\n")}\nmodule.exports = { ${exported.join(", ")} };`
		}
	].map(({ name, text }) => ({
		code: text,
		file: `library/${name}`,
		goal: "commonjs",
		isLibrary: true,
		runsOnce: true,
		requires
	}));
};

module.exports = { asksForCalls, reach, takeApart, usesOf };
