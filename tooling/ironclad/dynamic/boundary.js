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
const {
	addSource,
	locationsOf,
	readImportedTypes,
	redirectKey,
	withRedirects
} = require("../externals");
const {
	MODULE_EXPORT,
	checkSubset,
	emptyFacts,
	exportsOf,
	importOf
} = require("../typecheck");
const { fieldOf, listOf } = require("./scopes");
const {
	NUMBER_TYPES,
	Surface,
	flatNames,
	flatten,
	isEitherAbsent,
	leftOut,
	notCrossing,
	parametersOf,
	requestFor,
	wordsOf
} = require("./surface");

const { Field, Flag, NodeType, Part } = syntax.parser;

/** @import { SyntaxTree } from "../../../lib/javascript/syntax-core.js" */
/** @import { JavascriptPath } from "../../../lib/javascript/syntax-parser.js" */
/** @import { Facts, Signature } from "../typecheck.js" */
/** @import { Exposure } from "../compile.js" */
/** @import { CarefulFunction, Unit } from "./lower.js" */
/** @import { ClassPlan, Crosser, Crossing, Declared, FieldPlan, StrictFile, Target } from "./surface.js" */

/**
 * @typedef {object} Boundary
 * @property {string} code the source of the file the strict compiler starts from
 * @property {string} filename its path, which no disk has
 * @property {Map<string, string>} redirects the files that declare the dynamic functions strict files take
 * @property {Crosser[]} exported each strict function a dynamic file may call, by its number
 * @property {Crosser[]} imported each dynamic function a strict file calls, by its number
 * @property {Unit[]} units the program's files, each strict one replaced by what stands for it
 * @property {ClassPlan[]} classes the classes dynamic files hold instances of
 * @property {FieldPlan[]} fields their fields, by number
 * @property {Exposure} exposure what the strict compiler is told of them
 * @property {string[]} adapters the functions written for this, which the compiler may refuse
 * @property {Set<string>} careful the strict twins of functions in dynamic files, by path
 * @property {number} watched how many built-ins those call
 * @property {string} key what decides all of it
 */

const RUNTIME_FILE = path.join(__dirname, "runtime.js");
const STRINGS_FILE = path.join(__dirname, "../strings.js");
const DECLARATIONS_FILE = path.join(__dirname, "../ironclad");
const ADAPTERS_FILE = path.join(__dirname, "adapters.js");
const CELLS_FILE = path.join(__dirname, "cells.js");
const INSTANCES_FILE = path.join(__dirname, "instances.js");
// What `automatic.js` names an object that has built-ins by, as the library has it.
/** @type {Map<string, string>} */
const WATCHED_OWNERS = new Map([
	["", "runtime.GLOBAL_OBJECT()"],
	["Number.prototype", "runtime.NUMBER_PROTOTYPE()"],
	["String.prototype", "runtime.STRING_PROTOTYPE()"]
]);

const ERRORS = new Set([
	"Error",
	"RangeError",
	"SyntaxError",
	"TypeError",
	"URIError"
]);
// What an error's class may name and mean the same in a dynamic file.
const SHARED_GLOBALS = new Set([
	...ERRORS,
	"Infinity",
	"Math",
	"NaN",
	"Number",
	"String",
	"undefined"
]);

/**
 * Finds whether a class of errors can be one for dynamic files too. An error
 * goes over as its name and its message, so its class must say no more.
 * @param {StrictFile} file a strict file
 * @param {string} name a class of it
 * @param {boolean} isMade whether strict code may get one from dynamic code, and makes it again
 * @returns {{ classes: Map<string, string>, why: string } | null} the classes to declare, each after the one it extends, with the name its errors have, and why it does not cross; `null` when its instances are no errors
 */
const errorClassOf = (file, name, isMade) => {
	/** @type {string[]} */
	const chain = [];
	let at = name;
	while (!ERRORS.has(at)) {
		const own = file.classes.get(at);
		const extended =
			own === undefined
				? null
				: /^class\s+[\w$]+\s+extends\s+([\w$]+)/.exec(own.text);
		if (extended === null || chain.includes(at)) return null;
		chain.unshift(at);
		[, at] = extended;
	}
	/** @type {Map<string, string>} */
	const classes = new Map();
	const fail = (/** @type {string} */ why) => ({ classes, why });
	for (const each of chain) {
		const { text, names, members } =
			/** @type {{ text: string, names: Set<string>, members: Map<string, Declared | null> }} */ (
				file.classes.get(each)
			);
		const known = new Set(
			[...members.values()].flatMap((member) =>
				member === null ? [] : member.parameters
			)
		);
		const other = [...names].find(
			(used) =>
				!known.has(used) && !SHARED_GLOBALS.has(used) && !chain.includes(used)
		);
		if (other !== undefined) {
			return fail(
				`\`${each}\` uses \`${other}\`, which the class dynamic code has does not`
			);
		}
		const written = text.match(/\bthis\.[\w$]+\s*[-+*/%&|^?]*=(?!=)/g) || [];
		const named = /\bthis\.name\s*=\s*(["'])([^"'\\]+)\1\s*;/.exec(text);
		if (named === null || written.length !== 1) {
			return fail(
				`an error goes over as its name and message, and \`${each}\` sets another field, or not its \`name\` once to a text of its own`
			);
		}
		const own = members.get("constructor");
		const passed = /\bsuper\(\s*([\w$]+)\s*\)/.exec(text);
		if (
			isMade &&
			(!own ||
				own.parameters.length !== 1 ||
				passed === null ||
				passed[1] !== own.parameters[0])
		) {
			return fail(
				`strict code may catch one dynamic code throws, and makes it of its message alone: \`${each}\` takes more`
			);
		}
		classes.set(each, named[2]);
	}
	return { classes, why: "" };
};

/**
 * @param {string} name an export
 * @param {Set<string> | null} used what may be read of a file's exports, `null` for all
 * @returns {boolean} whether that one may
 */
const isRead = (name, used) =>
	used === null || (used.size > 0 && name === MODULE_EXPORT) || used.has(name);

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
 * @param {number} node a class
 * @returns {Map<string, Declared | null>} its methods
 */
const membersOf = (site, node) => {
	/** @type {Map<string, Declared | null>} */
	const members = new Map();
	for (const member of listOf(
		site,
		Field.body,
		fieldOf(site, Field.body, node)
	)) {
		const key = fieldOf(site, Field.key, member);
		const isNamed =
			site.type(key) === NodeType.Identifier &&
			!site.flag(Flag.computed, member);
		const text = site.source(site.start(key), site.end(key));
		if (!isNamed && text !== "Symbol.dispose") continue;
		const name = isNamed ? site.name(key) : "Symbol$dispose$";
		if (site.flag(Flag.static, member)) {
			members.set(`static:${name}`, null);
			continue;
		}
		if (site.type(member) !== NodeType.MethodDefinition) continue;
		const kind = site.textOf(Part.kind, member);
		members.set(
			kind === "get" || kind === "set" ? `${kind}:${name}` : name,
			declaredOf(site, fieldOf(site, Field.value, member))
		);
	}
	return members;
};

/**
 * @param {JavascriptPath | SyntaxTree} site the path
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
 * @param {JavascriptPath | SyntaxTree} site the path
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

// The methods that find an item of an array as `===` does.
const SEARCHES = new Set(["includes", "indexOf", "lastIndexOf"]);

/**
 * @param {JavascriptPath} site the path
 * @param {number} node a node
 * @returns {string} where it is, as `Facts` tells it
 */
const rangeOf = (site, node) => `${site.start(node)}:${site.end(node)}`;

/** @type {Set<number>} */
const ROUNDS = new Set([
	NodeType.ArrowFunctionExpression,
	NodeType.DoWhileStatement,
	NodeType.ForInStatement,
	NodeType.ForOfStatement,
	NodeType.ForStatement,
	NodeType.FunctionDeclaration,
	NodeType.FunctionExpression,
	NodeType.WhileStatement
]);

/**
 * @param {JavascriptPath} site the path
 * @returns {number} where the nearest function or loop around its node starts, `-1` for none
 */
const roundOf = (site) => {
	for (let i = 0; ; i++) {
		const node = site.ancestor(i);
		if (!node) return -1;
		if (ROUNDS.has(site.type(node))) return site.start(node);
	}
};

/**
 * @param {JavascriptPath} site the path
 * @param {number} node an object literal
 * @returns {StrictFile["literals"][number]} what it writes
 */
const literalOf = (site, node) => {
	/** @type {StrictFile["literals"][number]} */
	const literal = { keys: [], known: [], unsure: new Map() };
	for (const property of listOf(site, Field.properties, node)) {
		const key =
			site.type(property) === NodeType.Property &&
			!site.flag(Flag.computed, property)
				? fieldOf(site, Field.key, property)
				: 0;
		if (key === 0) {
			literal.keys = null;
			continue;
		}
		const name =
			site.type(key) === NodeType.Identifier
				? site.name(key)
				: String(site.value(key));
		literal.known.push(name);
		if (literal.keys !== null) literal.keys.push(name);
		literal.unsure.set(
			name,
			rangeOf(site, fieldOf(site, Field.value, property))
		);
	}
	return literal;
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
		classes: new Map(),
		constants: new Map(),
		imports: new Map(),
		exports: [],
		replaced: new Set(),
		calls: [],
		literals: [],
		assigned: new Set(),
		compared: [],
		variables: new Map(),
		requires: []
	};
	// The closures declared inside functions, each with where they are made.
	/** @type {Map<string, Set<number>>} */
	const closures = new Map();
	const addClosure = (
		/** @type {JavascriptPath} */ site,
		/** @type {number} */ id
	) => {
		const name = site.name(id);
		const places = closures.get(name) || new Set();
		closures.set(name, places.add(roundOf(site)));
	};
	/** @type {{ callee: string, start: number, round: number, given: string[] }[]} */
	const calls = [];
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
					if (site.type(statement) === NodeType.ClassDeclaration) {
						found.classes.set(site.name(fieldOf(site, Field.id, statement)), {
							start: site.start(statement),
							members: membersOf(site, statement),
							text: site.source(site.start(statement), site.end(statement)),
							names: new Set()
						});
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
							continue;
						}
						found.variables.set(site.name(id), rangeOf(site, id));
						if (isWrittenOut(site, init)) {
							found.constants.set(
								site.name(id),
								site.source(site.start(init), site.end(init))
							);
						}
					}
				}
			},
			[NodeType.CallExpression]: (site) => {
				const callee = fieldOf(site, Field.callee, site.node);
				if (
					site.type(callee) === NodeType.MemberExpression &&
					!site.flag(Flag.computed, callee) &&
					SEARCHES.has(site.name(fieldOf(site, Field.property, callee)))
				) {
					found.compared.push({
						ranges: [rangeOf(site, fieldOf(site, Field.object, callee))],
						isSearch: true
					});
				}
				if (site.type(callee) === NodeType.Identifier) {
					calls.push({
						callee: site.name(callee),
						start: site.start(site.node),
						round: roundOf(site),
						given: listOf(site, Field.arguments, site.node).map((argument) =>
							site.type(argument) === NodeType.Identifier
								? site.name(argument)
								: ""
						)
					});
				}
				const request = requestOf(site, site.node);
				if (request === null) return;
				found.requires.push({
					request,
					start: site.start(site.node),
					...(bound.get(site.node) || { names: null, type: null })
				});
			},
			[NodeType.VariableDeclarator]: (site) => {
				const init = fieldOf(site, Field.init, site.node);
				const id = fieldOf(site, Field.id, site.node);
				if (
					init !== 0 &&
					site.type(id) === NodeType.Identifier &&
					(site.type(init) === NodeType.ArrowFunctionExpression ||
						site.type(init) === NodeType.FunctionExpression)
				) {
					addClosure(site, id);
				}
			},
			[NodeType.FunctionDeclaration]: (site) => {
				addClosure(site, fieldOf(site, Field.id, site.node));
			},
			[NodeType.Identifier]: (site) => {
				const { parent } = site;
				if (parent === null) return;
				const type = site.type(parent);
				const isKey =
					!site.flag(Flag.computed, parent) &&
					((type === NodeType.MemberExpression &&
						fieldOf(site, Field.property, parent) === site.node) ||
						((type === NodeType.MethodDefinition ||
							type === NodeType.Property) &&
							fieldOf(site, Field.key, parent) === site.node));
				if (isKey) return;
				for (let i = 0; ; i++) {
					const node = site.ancestor(i);
					if (!node) return;
					if (site.type(node) !== NodeType.ClassDeclaration) continue;
					const own = found.classes.get(
						site.name(fieldOf(site, Field.id, node))
					);
					if (own !== undefined) own.names.add(site.name(site.node));
				}
			},
			[NodeType.ObjectExpression]: (site) => {
				found.literals.push(literalOf(site, site.node));
			},
			[NodeType.AssignmentExpression]: (site) => {
				const left = fieldOf(site, Field.left, site.node);
				if (
					site.type(left) === NodeType.MemberExpression &&
					!site.flag(Flag.computed, left) &&
					site.type(fieldOf(site, Field.object, left)) !==
						NodeType.ThisExpression
				) {
					found.assigned.add(site.name(fieldOf(site, Field.property, left)));
				}
			},
			[NodeType.BinaryExpression]: (site) => {
				if (!/^[!=]==?$/.test(site.textOf(Part.operator, site.node) || "")) {
					return;
				}
				found.compared.push({
					ranges: [
						rangeOf(site, fieldOf(site, Field.left, site.node)),
						rangeOf(site, fieldOf(site, Field.right, site.node))
					],
					isSearch: false
				});
			}
		})
		.process(code, { sourceType: "script" });
	// How often each name is passed, and where.
	/** @type {Map<string, number>} */
	const passes = new Map();
	for (const { round, given } of calls) {
		for (const name of given) {
			const key = `${round} ${name}`;
			passes.set(key, (passes.get(key) || 0) + 1);
		}
	}
	for (const { callee, start, round, given } of calls) {
		const passed = given.flatMap((name, place) => {
			const places = closures.get(name);
			return places !== undefined &&
				!found.functions.has(name) &&
				// Passed once each time it is made, it is one function there too.
				!(places.has(round) && passes.get(`${round} ${name}`) === 1)
				? { place, name }
				: [];
		});
		if (passed.length > 0) {
			found.calls.push({ callee, start, closures: passed });
		}
	}
	return found;
};

/**
 * @param {Unit} unit a dynamic file
 * @param {string} request what it requires a strict file by
 * @returns {Set<string> | null} what it may read of that file's exports, `null` for any of them
 */
const usedOf = ({ code, goal }, request) => {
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
			// Required for what it does alone.
			[NodeType.ExpressionStatement]: (site) => {
				if (isWanted(site, fieldOf(site, Field.expression, site.node))) {
					unknown--;
				}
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
		.process(code, { sourceType: goal === "module" ? "module" : "script" });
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
 * @returns {Map<string, string>} each function's declaration, as a strict file writes it, and the type of anything else, by name
 */
const declarationsOf = (type) => {
	/** @type {Map<string, string>} */
	const found = new Map();
	// A long type is written on lines that each start with a star.
	const text = type.replace(/\n\s*\*/g, "\n").trim();
	if (!text.startsWith("{") || !text.endsWith("}")) return found;
	for (const member of splitType(text.slice(1, -1), ",;")) {
		const plain = /^([A-Za-z_$][\w$]*)\s*:\s*([\s\S]+)$/.exec(member);
		if (plain === null) continue;
		found.set(plain[1], plain[2]);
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
 * A strict file that stands for what one takes of a dynamic file.
 * @typedef {object} TakenFile
 * @property {string} key what `redirects` knows it by
 * @property {string} made the file that declares all of it, whose plain functions are used
 * @property {string[]} plain their names
 * @property {string[]} names the names of the rest
 * @property {Target} target what is written for those
 * @property {string[]} fillers the functions of it the dynamic side calls
 */

/**
 * What strict files take of dynamic ones, declared.
 * @typedef {object} Takings
 * @property {Map<string, string>} redirects by `redirectKey`, the file declaring it
 * @property {string[][]} steps what the file standing for each strict one does with it, by its place
 * @property {(() => void)[]} checks what is asked once every strict file is checked
 * @property {TakenFile[]} files those to write once all that crosses is known, as what they declare is on a tape
 * @property {string[]} sources the files made
 */

/**
 * @param {Unit[]} units files
 * @param {Map<string, StrictFile>} strict the strict ones, by path
 * @param {(unit: Unit, start: number, message: string) => void} refuse told what cannot be declared
 * @param {InstanceType<typeof Surface>=} surface what crosses, which what they take is added to
 * @returns {Takings} what they take of the others
 */
const takeDynamic = (
	units,
	strict,
	refuse,
	surface = new Surface(units, strict)
) => {
	const directory = path.dirname(units[0].file);
	/** @type {Map<string, string>} */
	const redirects = new Map(
		units.flatMap(({ isRewritten, file, code }) =>
			isRewritten === true ? [[redirectKey("", file), code]] : []
		)
	);
	const { imported } = surface;
	// What each strict file does for the dynamic side, by its place.
	/** @type {string[][]} */
	const steps = units.map(() => []);
	/** @type {string[]} */
	const sources = [];
	/** @type {(() => void)[]} */
	const checks = [];
	/** @type {TakenFile[]} */
	const files = [];
	// Each strict file with its classes exported by the names `overlayOf` gives them.
	/** @type {[string, string][]} */
	const exportingClasses = [];
	for (const { file, code, isStrict } of units) {
		const read = isStrict ? strict.get(file) : undefined;
		if (read === undefined || read.classes.size === 0) continue;
		const names = [...read.classes.keys()].map(
			(name) => `module.exports.strict$${name} = ${name};`
		);
		exportingClasses.push([
			redirectKey("", file),
			`${code}\n${names.join("\n")}\n`
		]);
	}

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
					`\`${name}\` of the dynamic file ${other} needs its type, \`${name}: (a: i32) => string\``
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
		const declarations = [...functions]
			.map(([name, { declaration }]) =>
				declaration.startsWith("/**")
					? declaration
					: `/**\n * @returns {${declaration}} it\n */\nfunction ${name}() {\n\tthrow new Error("");\n}\n`
			)
			.join("\n");
		for (const word of new Set(declarations.match(/\b[A-Za-z_$][\w$]*/g))) {
			if (surface.declared.has(word)) surface.planClass(word);
		}
		const code = `"use strict";\n\n/** @import { ${NUMBER_TYPES.join(", ")} } from "${requestFor(
			other.file,
			DECLARATIONS_FILE
		)}" */\n${surface.requiresOf(other.file, declarations, "", true)}\n${declarations}\nmodule.exports = { ${[...functions.keys()].join(", ")} };\n`;
		const hash = crypto.createHash("sha256").update(code).digest("hex");
		const made = `${other.file} ${hash.slice(0, 16)}.js`;
		addSource(made, code, true);
		sources.push(made, code);
		redirects.set(redirectKey(unit.file, other.file), made);
		const facts = emptyFacts();
		const [problem] = withRedirects(
			new Map([...redirects, ...exportingClasses]),
			() => checkSubset(code, made, facts)
		);
		if (problem !== undefined) {
			refuse(unit, start, `${problem.message} in the types of ${relative}`);
			return;
		}
		surface.learn(facts);
		/** @type {TakenFile} */
		const file = {
			key: redirectKey(unit.file, other.file),
			made,
			plain: [],
			names: [],
			target: { code: [], made: new Map() },
			fillers: []
		};
		const isConstant = (/** @type {string} */ declaration) =>
			!declaration.startsWith("/**");
		if (
			[...functions.values()].some(({ declaration }) => isConstant(declaration))
		) {
			declareConstants(place, other, file, { start, functions }, facts);
		}
		for (const [name, { local, declaration }] of functions) {
			if (isConstant(declaration)) continue;
			const { parameters, returns, required, modes } =
				/** @type {Signature} */ (facts.signatures.get(name));
			const types = [returns, ...parameters];
			const crossings = types.map((type, i) => {
				const crossing = surface.crossingOf(type);
				if (crossing === null) return null;
				crossing.mode = i === 0 ? "move" : modes[i - 1];
				return i > required ? leftOut(crossing) : crossing;
			});
			const at = crossings.findIndex(
				(crossing, i) =>
					crossing === null ||
					isEitherAbsent(crossing) ||
					(i === 0 && crossing.shape !== undefined)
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
			// In which order strict code writes a record's fields is not known yet.
			checks.push(() => {
				const why = surface.refusedShape({ parameters: rest, returns: result });
				if (why === "") return;
				refuse(
					unit,
					start,
					`\`${name}\` of ${relative} does not enter a strict file: ${why}`
				);
			});
			if (
				result.data !== undefined ||
				rest.some(({ data }) => data !== undefined)
			) {
				file.names.push(name);
				surface.addTaken(
					file.target,
					{ name, local, head: declaration },
					{ parameters: rest, returns: result },
					steps[place]
				);
				continue;
			}
			file.plain.push(name);
			steps[place].push(
				`runtime.STRICT_IMPORT()(${imported.length}, ${JSON.stringify(
					name
				)}, ${JSON.stringify(wordsOf(result))}, ${local});`
			);
			/** @type {Crosser} */
			const crosser = {
				name: `${path.relative(directory, made)}:${name}`,
				parameters: [],
				returns: result
			};
			imported.push(crosser);
			crosser.parameters = rest.map((crossing) =>
				surface.withInvoker(crossing)
			);
			const { calls } = /** @type {StrictFile} */ (strict.get(unit.file));
			for (const { callee, closures, start: at } of calls) {
				if (callee !== local) continue;
				for (const { place: index, name: closure } of closures) {
					if (rest[index] === undefined || rest[index].shape === undefined) {
						continue;
					}
					refuse(
						unit,
						at,
						`\`${closure}\` does not enter a dynamic file: a closure given twice would be two functions there; write it in place, or declare it at the top level`
					);
				}
			}
		}
		if (file.names.length > 0) files.push(file);
	};

	/**
	 * Has a strict file take the constants of a dynamic one as copies, filled as
	 * that one has run.
	 * @param {number} place the strict file's place
	 * @param {Unit} other the dynamic file
	 * @param {TakenFile} file what stands for that one
	 * @param {Taken} taken what it takes
	 * @param {Facts} facts what the checker knows of their types
	 * @returns {void}
	 */
	const declareConstants = (
		place,
		other,
		file,
		{ start, functions },
		facts
	) => {
		for (const [name, { local, declaration }] of functions) {
			if (declaration.startsWith("/**")) continue;
			const { returns } = /** @type {Signature} */ (facts.signatures.get(name));
			const crossing = surface.crossingOf(returns);
			const why = crossing === null ? null : surface.emptyOf(crossing);
			if (crossing === null || why === null || crossing.data === undefined) {
				refuse(
					units[place],
					start,
					`\`${name}\` of ${path.relative(directory, other.file)} ${notCrossing("is", returns)}`
				);
				continue;
			}
			file.names.push(name);
			file.fillers.push(
				surface.addFilled(
					file.target,
					{ name, local, type: declaration, empty: why },
					crossing,
					steps[place]
				)
			);
		}
	};

	for (const [place, unit] of units.entries()) {
		const file = unit.isStrict ? strict.get(unit.file) : undefined;
		if (file === undefined) continue;
		// By its place, what this file takes of each dynamic one.
		/** @type {Map<number, Taken>} */
		const takings = new Map();
		for (const required of file.requires) {
			const { request, names, type, start } = required;
			const at = unit.requires && unit.requires.get(request);
			if (at === undefined) continue;
			// Without types, what it takes of a file with both parts is owned.
			if (
				units[at].isStrict ||
				(units[at].owned !== undefined && type === null)
			) {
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
		for (const [at, taken] of takings) {
			declareTaken(place, units[at], taken);
		}
	}

	return { redirects, steps, sources, checks, files };
};

/**
 * Finds what crosses between the strict and the dynamic files of a program.
 * @param {Unit[]} units its files
 * @param {Map<string, string>=} uncompiled the strict files with a method the strict compiler refuses, each with why
 * @returns {Boundary} it; what cannot cross is thrown, each with its place
 */
const planBoundary = (units, uncompiled) => {
	const directory = path.dirname(units[0].file);
	/** @type {string[]} */
	const refused = [];
	/**
	 * @param {Unit} unit a file
	 * @param {number} start where in it
	 * @param {string} message what is wrong
	 * @returns {void}
	 */
	const refuse = ({ code, file, isStrict }, start, message) => {
		const { line, column } = locationsOf(code, file, isStrict === true).get(
			start
		);
		refused.push(
			`${path.relative(directory, file)}:${line}:${column + 1}: ${message}`
		);
	};
	/** @type {Map<string, StrictFile>} */
	const strict = new Map();
	for (const { isStrict, code, file } of units) {
		if (!isStrict) continue;
		readImportedTypes(code, file);
		strict.set(file, readStrict(code, file));
	}
	const surface = new Surface(units, strict, uncompiled);
	const { redirects, steps, sources, checks, files } = takeDynamic(
		units,
		strict,
		refuse,
		surface
	);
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
	for (const unit of units) {
		if (unit.isStrict) surface.learn(factsOf(unit), strict.get(unit.file));
	}
	for (const check of checks) check();

	// By the name its errors have, each class of errors dynamic code knows.
	/** @type {Map<string, { place: number, name: string }>} */
	const errorClasses = new Map();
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
		const given = [];
		for (const [name, local, start] of file.exports) {
			const isWhole = name === MODULE_EXPORT;
			/**
			 * @param {string} message why it does not cross
			 * @returns {void}
			 */
			const refuseExport = (message) => {
				// Nothing says that it is read: reading it tells.
				if (used === null && place !== 0 && !isWhole) {
					given.push(
						`Object.defineProperty(module.exports, ${JSON.stringify(name)}, { enumerable: true, configurable: true, get() { return runtime.STRICT_REFUSE()(${JSON.stringify(message)}); } });`
					);
					return;
				}
				refuse(unit, start, message);
			};
			if (file.replaced.has(start)) given.push("module.exports = {};");
			if (!isRead(name, used)) continue;
			if (local === null) {
				refuseExport(
					`\`${name}\` does not enter a dynamic file: an export a dynamic file reads names a function, a class or a constant`
				);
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
				// An object is a copy, which dynamic code must not change unseen.
				give(
					/^\s*\{/.test(constant)
						? `runtime.STRICT_CONSTANT()(${constant})`
						: `(${constant})`
				);
				continue;
			}
			const failure = file.classes.has(local) ? giveErrors(place, local) : null;
			if (failure !== null) {
				if (failure === "") {
					give(local);
				} else {
					refuseExport(`\`${name}\` does not enter a dynamic file: ${failure}`);
				}
				continue;
			}
			if (file.classes.has(local)) {
				surface.planClass(local);
				const { kind } = /** @type {ClassPlan} */ (surface.classes.get(local));
				give(`runtime.STRICT_TEMPLATES()[${kind}].constructor`);
				continue;
			}
			if (isKnown) {
				give(local);
				continue;
			}
			const declared = file.functions.get(local);
			const signature = factsOf(unit).signatures.get(local);
			const range = file.variables.get(local);
			const planned = surface.classes.size;
			if (range !== undefined) {
				const facts = factsOf(unit);
				const type = facts.constants.get(local) || null;
				const crossing = surface.crossingOf(type);
				const why = facts.mutable.has(range)
					? "strict code may write it, and dynamic code would have a copy"
					: crossing !== null && crossing.isInstance
						? "it is an instance strict code keeps, and dynamic code would own what it is given"
						: crossing === null ||
							  crossing.shape !== undefined ||
							  isEitherAbsent(crossing)
							? `it ${notCrossing("is", type)}`
							: surface.refusedData(crossing, { isOut: true });
				if (crossing === null || why !== "") {
					surface.forgetClasses(planned);
					refuseExport(`\`${name}\` does not enter a dynamic file: ${why}`);
					continue;
				}
				steps[place].push(
					`const ${local} = ${surface.addConstant(place, local, crossing)};`
				);
				give(local);
				continue;
			}
			if (declared === undefined || signature === undefined) {
				refuseExport(
					`\`${name}\` does not enter a dynamic file: functions, classes and constants do`
				);
				continue;
			}
			const shape = surface.shapeOf(signature, declared, place);
			if (typeof shape === "string" || signature.thisType !== undefined) {
				surface.forgetClasses(planned);
				refuseExport(
					`\`${name}\` ${typeof shape === "string" ? shape : "does not enter a dynamic file: it has a `this`"}`
				);
				continue;
			}
			const number = surface.addFunction(
				place,
				local,
				shape,
				declared.parameters
			);
			const { names, written } = parametersOf(declared);
			const call = surface.callOf(number, local, names, declared.parameters, {
				...shape,
				calls: surface.callsBack(place, shape.parameters)
			});
			steps[place].push(
				declared.isArrow
					? `const ${local} = (${written}) => { ${call} };`
					: `function ${local}(${written}) { ${call} }`,
				surface.register(
					number,
					local,
					flatNames(shape.parameters, declared.parameters),
					flatten(shape.parameters, shape.returns).parameters,
					local
				)
			);
			give(local);
		}
		steps[place].push(...given);
	};

	/**
	 * Gives the dynamic side a class of errors, one of its own that what strict
	 * code throws is an instance of there.
	 * @param {number} place the file's place
	 * @param {string} local its name there
	 * @returns {string | null} why it does not cross, `""` when it does, `null` when it is no class of errors
	 */
	const giveErrors = (place, local) => {
		const file = /** @type {StrictFile} */ (strict.get(units[place].file));
		const found = errorClassOf(file, local, surface.imported.length > 0);
		if (found === null || found.why !== "") return found && found.why;
		for (const [name, shown] of found.classes) {
			const known = errorClasses.get(shown);
			if (known !== undefined) {
				if (known.place === place && known.name === name) continue;
				return `\`${known.name}\` is a class of errors named \`${shown}\` too`;
			}
			errorClasses.set(shown, { place, name });
			const { text } = /** @type {{ text: string }} */ (file.classes.get(name));
			steps[place].push(
				`${text}\nruntime.STRICT_THROWN()(${JSON.stringify(shown)}, ${name});`
			);
		}
		return "";
	};

	// What functions chosen by themselves call of the language, by its number.
	/** @type {Map<string, number>} */
	const watched = new Map();
	// By a file's place, its functions that call a strict one first.
	/** @type {Map<number, Map<number, number>>} */
	const guards = new Map();
	/**
	 * Gives the functions of a dynamic file their strict twins.
	 * @param {number} place the place of the file's strict part
	 * @param {CarefulFunction[]} functions them
	 * @returns {void}
	 */
	const giveTwins = (place, functions) => {
		const unit = units[place];
		const file = /** @type {StrictFile} */ (strict.get(unit.file));
		const { signatures } = factsOf(unit);
		for (const { name, of, start, builtins } of functions) {
			const declared = /** @type {Declared} */ (file.functions.get(name));
			const signature = /** @type {Signature} */ (signatures.get(name));
			const shape = surface.shapeOf(signature, declared, place);
			// Such as an `undefined` that is also a `null`: the function stays as it is.
			if (typeof shape === "string") continue;
			// A copy would cost what the twin saves.
			if (
				shape.returns.data !== undefined ||
				shape.parameters.some(({ data }) => data !== undefined)
			) {
				continue;
			}
			for (const [i, crossing] of shape.parameters.entries()) {
				// Left out, it may read as `false` or as nothing: the dynamic one is called.
				if (!/ \| undefined$/.test(String(signature.parameters[i]))) {
					crossing.takesUndefined = false;
				}
			}
			const number = surface.addFunction(
				place,
				name,
				shape,
				declared.parameters
			);
			surface.exported[number].watched = builtins.map((builtin) => {
				const known = watched.get(builtin);
				if (known !== undefined) return known;
				watched.set(builtin, watched.size);
				return watched.size - 1;
			});
			const own = guards.get(of) || new Map();
			guards.set(of, own.set(start, number));
		}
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
		const file = units[place].isStrict
			? strict.get(units[place].file)
			: undefined;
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
			const { owned = at } = units[at];
			use(owned, from.name === MODULE_EXPORT ? null : new Set([from.name]));
		}
	};
	// The program's first file gives its exports to whoever runs it.
	use(0, null);
	for (const unit of units) {
		if (unit.isStrict || unit.requires === undefined) continue;
		for (const [request, at] of unit.requires) {
			if (units[at].isStrict) use(at, usedOf(unit, request));
		}
	}
	for (const [place, unit] of units.entries()) {
		if (!unit.isStrict) continue;
		if (unit.functions === undefined) giveExports(place, used[place]);
		else giveTwins(place, unit.functions);
	}
	surface.addHosts();
	const classes = surface.writeClasses(factsOf, refuse);
	// A method may take one too.
	surface.addHosts();
	if (refused.length > 0) throw new Error(refused.join("\n"));

	return finishBoundary(
		{
			units: units.map((unit, place) => ({
				...unit,
				guards: guards.get(place)
			})),
			surface,
			redirects,
			steps,
			sources,
			files,
			errorClasses,
			watched: watched.size
		},
		[
			...surface.steps,
			...classes,
			...(surface.shapes.length > 0 ? [surface.planStep(surface.parents)] : []),
			...[...watched].map(([builtin, number]) => {
				const [owner, name] = builtin.split(" ", 2);
				return `runtime.watchBuiltin(${number}, ${
					WATCHED_OWNERS.get(owner) || owner
				}, runtime.toKey(${JSON.stringify(name)}));`;
			})
		]
	);
};

/**
 * Writes the files the strict compiler is given beside a program's own.
 * @param {{ units: Unit[], surface: InstanceType<typeof Surface>, redirects: Map<string, string>, steps: string[][], sources: string[], files: TakenFile[], errorClasses: Map<string, { place: number, name: string }>, watched: number }} planned what crosses
 * @param {string[]} shared what the dynamic side does before any file of the program runs
 * @returns {Boundary} it, for `linkBoundary` too
 */
const finishBoundary = (
	{ units, surface, redirects, steps, sources, files, errorClasses, watched },
	shared
) => {
	const directory = path.dirname(units[0].file);
	const filename = path.join(directory, "ironclad boundary.js");
	const { exported, imported, classes } = surface;
	const plans = [...classes.values()];

	/**
	 * Adds a strict file no disk has, named by what is in it.
	 * @param {string} name what it is
	 * @param {string} code its code
	 * @param {boolean} isExternal whether `crossings.js` writes its functions
	 * @returns {string} its path
	 */
	const addFile = (name, code, isExternal) => {
		const hash = crypto.createHash("sha256").update(code).digest("hex");
		const made = path.join(
			directory,
			`ironclad ${name} ${hash.slice(0, 16)}.js`
		);
		addSource(made, code, isExternal);
		sources.push(made, code);
		return made;
	};
	const declared = surface.callbacks.join("\n");
	const callbacksFile =
		declared === ""
			? ""
			: addFile(
					"callbacks",
					`"use strict";\n\n${surface.requiresOf(
						filename,
						declared,
						"",
						true
					)}\n${declared}\nmodule.exports = { ${[
						...new Set(declared.match(/\bstrict\$(?:call|tape)\d+\b/g))
					].join(", ")} };\n`,
					true
				);
	const invoking = surface.invokers.join("\n");
	const invokers = exported.flatMap(({ name, isInvoker }) =>
		isInvoker === true || name.startsWith("strict$host") ? name : []
	);
	const invokersFile =
		invoking === ""
			? ""
			: addFile(
					"invokers",
					`"use strict";\n\n${surface.requiresOf(
						filename,
						invoking,
						callbacksFile,
						true
					)}\n${invoking}\nmodule.exports = { ${invokers.join(", ")} };\n`,
					false
				);
	/** @type {[string, string[]][]} */
	const filled = [];
	for (const { key, made, plain, names, target, fillers } of files) {
		const code = target.code.join("\n");
		const own = addFile(
			"takings",
			`"use strict";\n\n/** @import { ${NUMBER_TYPES.join(", ")} } from "${requestFor(
				filename,
				DECLARATIONS_FILE
			)}" */\n${surface.requiresOf(filename, code, callbacksFile, true)}\n${
				plain.length === 0
					? ""
					: `const { ${plain.join(", ")} } = require("${requestFor(filename, made)}");\n`
			}${code}\nmodule.exports = { ${[...plain, ...names, ...fillers].join(", ")} };\n`,
			false
		);
		redirects.set(key, own);
		if (fillers.length > 0) filled.push([own, fillers]);
	}
	if (plans.length > 0) {
		// Written by `crossings.js`, in place of functions that stop the program.
		const adapters = addFile(
			"adapters",
			fs
				.readFileSync(ADAPTERS_FILE, "utf8")
				.replace("../ironclad.d.ts", requestFor(filename, DECLARATIONS_FILE))
				.replace(/^const \{ trap \}.*$/m, "")
				.replace(/^\ttrap\(\);$/gm, '\tthrow new Error("");'),
			true
		);
		for (const file of [CELLS_FILE, INSTANCES_FILE]) {
			redirects.set(redirectKey(file, ADAPTERS_FILE), adapters);
		}
	}
	/** @type {string[]} */
	const requires = [];
	for (const [place, { isStrict, code, file }] of units.entries()) {
		if (!isStrict) continue;
		const errors =
			imported.length === 0
				? []
				: [...errorClasses.values()].filter((own) => own.place === place);
		const isChanged =
			errors.length > 0 ||
			surface.added[place].length > 0 ||
			plans.some((plan) => plan.place === place);
		const added = isChanged
			? `${surface.overlayOf(place, callbacksFile)}${errors
					.map(
						({ name }) =>
							`/**\n * @param {string} message its message\n * @returns {Error} the error\n */\nfunction strict$make$${name}(message) {\n\treturn new ${name}(message);\n}\nmodule.exports.strict$make$${name} = strict$make$${name};\n`
					)
					.join("")}`
			: "";
		if (isChanged) {
			redirects.set(redirectKey("", file), `${code}\n${added}`);
		}
		sources.push(file, code, added);
		const taken = exported.flatMap(({ name, origin, adapter }) =>
			origin !== undefined && origin.file === file && adapter === undefined
				? `${exportedAs(/** @type {StrictFile} */ (surface.strict.get(file)), origin.name)}: ${name}`
				: []
		);
		const own = new Set(
			surface.added[place].join("\n").match(/^module\.exports\.strict\$\d+/gm)
		);
		for (const name of own) taken.push(name.slice("module.exports.".length));
		for (const { name } of errors) taken.push(`strict$make$${name}`);
		if (taken.length === 0 && !isChanged) continue;
		const whole = taken.filter((name) => name.startsWith(`${MODULE_EXPORT}:`));
		const request = requestFor(filename, file);
		for (const name of whole) {
			requires.push(
				`const ${name.slice(MODULE_EXPORT.length + 2)} = require("${request}");`
			);
		}
		requires.push(
			`const { ${taken.filter((name) => !whole.includes(name)).join(", ")} } = require("${request}");`
		);
	}
	for (const [file, names] of filled) {
		requires.push(
			`const { ${names.join(", ")} } = require("${requestFor(filename, file)}");`
		);
	}
	if (invokersFile !== "") {
		requires.push(
			`const { ${invokers.join(", ")} } = require("${requestFor(filename, invokersFile)}");`
		);
	}
	const names = runtimeNames();
	const helpers =
		imported.length === 0
			? ["strict$retain"]
			: ["strict$throw", "strict$isCrossed", "strict$retain"];
	const code = `"use strict";

/** @import { i32 } from "${requestFor(filename, DECLARATIONS_FILE)}" */
/** @import { Borrowed } from "${requestFor(filename, path.join(__dirname, "../markers"))}" */

const { stringRetain } = require("${requestFor(filename, STRINGS_FILE)}");
const { ${names.join(", ")} } = require("${requestFor(filename, RUNTIME_FILE)}");
${requires.join("\n")}

${
	imported.length === 0
		? ""
		: CROSSED.replace(
				"	return new strict$Error(",
				() =>
					`${[...errorClasses]
						.map(
							([shown, { name }]) =>
								`	if (name === ${JSON.stringify(shown)}) return strict$make$${name}(message);\n`
						)
						.join("")}	return new strict$Error(`
			)
}/**
 * @param {i32} text a string
 * @returns {void}
 */
function strict$retain(text) {
	stringRetain(text);
}

module.exports = { ${[
		...names,
		...helpers,
		...exported.flatMap(({ name, receiver }) => (receiver === name ? [] : name))
	].join(", ")} };
`;
	addSource(filename, code, false);
	const last = units.length;
	return {
		code,
		filename,
		redirects,
		exported,
		imported,
		classes: plans,
		fields: surface.fields,
		exposure: {
			classes: plans.map(({ name }) => name),
			methods: surface.methods,
			keeper: INSTANCES_FILE
		},
		adapters: exported.flatMap(({ adapter }) => adapter || []),
		careful: new Set(
			units.flatMap(({ functions, file }) =>
				functions === undefined ? [] : file
			)
		),
		watched,
		units: [
			...units.map((unit, place) =>
				unit.isStrict
					? {
							code: `"use strict";\n\nrequire("ironclad");\n${steps[place].join("\n")}\n`,
							file: unit.file,
							goal: /** @type {const} */ ("commonjs"),
							isLibrary: true,
							requires: new Map([...(unit.requires || []), ["ironclad", last]])
						}
					: unit
			),
			{
				code: `"use strict";\n\n${shared.join("\n")}\n`,
				file: filename,
				goal: "commonjs",
				isLibrary: true,
				// A dynamic file requires no strict part of itself.
				isEager: watched > 0,
				requires: new Map()
			}
		],
		key: [
			code,
			...sources,
			JSON.stringify(exported.map((crosser) => crosser.watched))
		].join("\0")
	};
};

/**
 * @param {StrictFile} file a strict file
 * @param {string} local one of its functions
 * @returns {string} a name it exports that by
 */
const exportedAs = (file, local) => {
	const [name] = /** @type {[string, string | null, number]} */ (
		file.exports.find((exported) => exported[1] === local)
	);
	return name;
};

module.exports = {
	CAST_REGEXP,
	planBoundary,
	readStrict,
	requestOf,
	takeDynamic,
	takenBy
};
