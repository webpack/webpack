/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Chooses the mode of each function of a file that asks for none. One goes
 * strict when its types are complete, it compiles, and a caller cannot tell:
 * it takes and gives numbers, strings and booleans, and reads and writes
 * nothing of its module but constants and functions chosen with it.
 *
 * The dynamic file stays whole. A chosen function starts there with a call of
 * its strict twin, which gives up, having changed nothing, on a value its types
 * do not take and wherever its result would differ from Node.js; the function's
 * own body then runs. So its identity, `this`, `toString` and the errors it
 * throws are the dynamic function's.
 */

const crypto = require("crypto");
const path = require("path");
const syntax = require("../../../lib/javascript/syntax");
const LocConverter = require("../../../lib/util/LocConverter");
const { compile } = require("../compile");
const { addSource } = require("../externals");
const { checkSubset, emptyFacts } = require("../typecheck");
const { parseUnit } = require("./lower");
const { fieldOf, listOf } = require("./scopes");
const { NUMBER_TYPES } = require("./surface");

const { Field, Flag, NodeType, Part } = syntax.parser;

/** @import { SyntaxTree } from "../../../lib/javascript/syntax-core.js" */
/** @import { FileTrial } from "../compile.js" */
/** @import { Facts } from "../typecheck.js" */
/** @import { CarefulFunction, ParsedUnit, Unit } from "./lower.js" */
/** @import { Variable } from "./scopes.js" */

/**
 * Why a function stays dynamic.
 * @typedef {object} Reason
 * @property {number} start where, an offset in its file
 * @property {string} message why, or what to write
 */

/**
 * @typedef {object} Choice
 * @property {string} name the function's name
 * @property {number} start where it starts
 * @property {"strict" | "dynamic"} mode what it is compiled as
 * @property {Reason | null} reason why it is not strict
 */

/**
 * A top-level function of a file.
 * @typedef {object} Candidate
 * @property {string} name its name
 * @property {number} node its node
 * @property {number} from where what declares it starts, its JSDoc before that
 * @property {number} to where that ends
 * @property {string} comment its JSDoc, `""` for none
 * @property {Set<string>} calls the functions of the file it calls
 * @property {Set<string>} constants the module's constants it reads
 * @property {Set<string>} builtins what it calls of the language, `owner name`, its owner `""` for the global object
 * @property {boolean} isWorth whether it does enough to pay for the crossing: a loop, or a call of a built-in not of `IN_PLACE`
 * @property {number[]} counters where the `0` is of each variable that starts as an integer and is no loop's
 * @property {Reason | null} reason why it stays dynamic, `null` as long as nothing says so
 */

/**
 * A change of a file's text.
 * @typedef {object} Edit
 * @property {number} at where, an offset before any change
 * @property {string} text what goes in there
 */

const STRING_METHODS = new Set([
	"charAt",
	"charCodeAt",
	"codePointAt",
	"endsWith",
	"includes",
	"indexOf",
	"lastIndexOf",
	"repeat",
	"slice",
	"startsWith",
	"toLowerCase",
	"toUpperCase",
	"trim",
	"trimEnd",
	"trimStart"
]);
const NUMBER_METHODS = new Set(["toFixed", "toPrecision", "toString"]);
const MATH_CONSTANTS = new Set([
	"E",
	"LN10",
	"LN2",
	"LOG10E",
	"LOG2E",
	"PI",
	"SQRT1_2",
	"SQRT2"
]);
const NUMBER_CONSTANTS = new Set([
	"EPSILON",
	"MAX_SAFE_INTEGER",
	"MAX_VALUE",
	"MIN_SAFE_INTEGER",
	"MIN_VALUE",
	"NEGATIVE_INFINITY",
	"NaN",
	"POSITIVE_INFINITY"
]);
const NUMBER_FUNCTIONS = new Set([
	"isFinite",
	"isInteger",
	"isNaN",
	"isSafeInteger",
	"parseFloat",
	"parseInt"
]);
const TEXT_FUNCTIONS = new Set(["fromCharCode", "fromCodePoint"]);
// What dynamic code computes in place too, so that entering strict code gains nothing.
const IN_PLACE = new Set([
	"abs",
	"charCodeAt",
	"floor",
	"imul",
	"max",
	"min",
	"sqrt"
]);
const GLOBAL_FUNCTIONS = new Set([
	"Boolean",
	"Number",
	"String",
	"isFinite",
	"isNaN",
	"parseFloat",
	"parseInt"
]);
const CONSTANT_GLOBALS = new Set(["Infinity", "NaN", "undefined"]);
const ERRORS = new Set([
	"Error",
	"RangeError",
	"SyntaxError",
	"TypeError",
	"URIError"
]);
const PRIMITIVE_TYPES = new Set([...NUMBER_TYPES, "bool", "string"]);
// `usize` and its like say how a pointer is laid out, no value's type.
for (const type of ["NonZeroI32", "isize", "usize"]) {
	PRIMITIVE_TYPES.delete(type);
}
const INTEGER_TYPES = new Set(["i16", "i32", "i8", "u16", "u8"]);
const BITWISE = new Set(["&", "<<", ">>", ">>>", "^", "|"]);

const JSDOC_BEFORE = /\/\*\*(?:[^*]|\*(?!\/))*\*\/(?=\s*$)/;
const COMMENT = /\/\*\*(?:[^*]|\*(?!\/))*\*\//g;
const RETURNS = /@returns?\b/;
const NEEDS_TYPES =
	"give each parameter and the result a type, `@param {number} name` and `@returns {string}`";
const DECLARES_TYPE = /@(?:typedef|import|callback)\b/;
// What compiles as something else than it runs as.
const TRUSTED_TAGS =
	/@(?:ironclad|overload|this|unsafe|template)\b|\bCompiledAs</;
// The type before a value in parentheses, which nothing checks.
const CAST =
	/\/\*\*[\s*]*@(?:type|satisfies)\b(?:[^*]|\*(?!\/))*\*\/(?=\s*\()/g;

/**
 * Says that something keeps a function dynamic.
 */
class Stays extends Error {
	/**
	 * @param {number} start where
	 * @param {string} message why
	 */
	constructor(start, message) {
		super(message);
		/** @type {number} */
		this.start = start;
	}
}

/**
 * @param {SyntaxTree} site the tree
 * @param {number} node an expression
 * @returns {boolean} whether it is a number, string or boolean as written
 */
const isPlainLiteral = (site, node) => {
	switch (site.type(node)) {
		case NodeType.Literal: {
			const value = site.value(node);
			return (
				typeof value === "number" ||
				typeof value === "string" ||
				typeof value === "boolean"
			);
		}
		case NodeType.UnaryExpression:
			return (
				site.textOf(Part.operator, node) === "-" &&
				typeof site.value(fieldOf(site, Field.argument, node)) === "number" &&
				isPlainLiteral(site, fieldOf(site, Field.argument, node))
			);
		default:
			return false;
	}
};

/**
 * One file, and which of its functions may go strict.
 */
class FilePlan {
	/**
	 * @param {Unit} unit the file
	 * @param {ParsedUnit} parsed it, parsed
	 * @param {boolean} isCyclic whether it imports itself through others
	 */
	constructor(unit, { site, root, analysis }, isCyclic) {
		/** @type {Unit} */
		this.unit = unit;
		/** @type {SyntaxTree} */
		this.site = site;
		/** @type {number} */
		this.root = root;
		/** @type {ParsedUnit["analysis"]} */
		this.analysis = analysis;
		/** @type {Map<string, Candidate>} */
		this.candidates = new Map();
		// The module's constants written with a literal, by name: where each is.
		/** @type {Map<string, [number, number]>} */
		this.constants = new Map();
		// Where the first statement is that may run a function of the file.
		/** @type {number} */
		this.active = isCyclic ? 0 : unit.code.length;
		/** @type {Edit[]} */
		this.edits = [];
		// Where the comments that declare types are, each between two statements.
		/** @type {[number, number][]} */
		this.declarations = [];
		this.findCandidates();
	}

	/**
	 * @param {number} node an initializer, `0` for none
	 * @returns {boolean} whether evaluating it calls no function of the file
	 */
	isInert(node) {
		const { site } = this;
		if (node === 0 || isPlainLiteral(site, node)) return true;
		switch (site.type(node)) {
			case NodeType.ArrowFunctionExpression:
			case NodeType.FunctionExpression:
				return true;
			case NodeType.MemberExpression:
				return (
					!site.flag(Flag.computed, node) &&
					this.isInert(fieldOf(site, Field.object, node))
				);
			case NodeType.CallExpression: {
				const callee = fieldOf(site, Field.callee, node);
				return (
					site.type(callee) === NodeType.Identifier &&
					site.name(callee) === "require" &&
					listOf(site, Field.arguments, node).every((item) =>
						isPlainLiteral(site, item)
					)
				);
			}
			default:
				return false;
		}
	}

	/**
	 * Finds the top-level functions and constants.
	 * @returns {void}
	 */
	findCandidates() {
		const { site, root } = this;
		const { code } = this.unit;
		/** @type {Set<string>} */
		const declaredTwice = new Set();
		let end = 0;
		const add = (
			/** @type {string} */ name,
			/** @type {number} */ node,
			/** @type {number} */ from,
			/** @type {number} */ to,
			/** @type {number} */ after
		) => {
			if (this.candidates.has(name)) declaredTwice.add(name);
			const comment = JSDOC_BEFORE.exec(code.slice(end, after));
			this.candidates.set(name, {
				name,
				node,
				from,
				to,
				comment: comment === null ? "" : comment[0],
				calls: new Set(),
				constants: new Set(),
				builtins: new Set(),
				isWorth: false,
				counters: [],
				reason: null
			});
		};
		for (const outer of listOf(site, Field.body, root)) {
			const start = site.start(outer);
			const isExport =
				site.type(outer) === NodeType.ExportNamedDeclaration ||
				site.type(outer) === NodeType.ExportDefaultDeclaration;
			const statement = isExport
				? fieldOf(site, Field.declaration, outer)
				: outer;
			let isActive = true;
			switch (statement === 0 ? 0 : site.type(statement)) {
				case 0:
				case NodeType.ImportDeclaration:
				case NodeType.ExportAllDeclaration:
					isActive = false;
					break;
				case NodeType.ExpressionStatement:
					isActive = site.textOf(Part.directive, statement) === null;
					break;
				case NodeType.FunctionDeclaration: {
					isActive = false;
					const id = fieldOf(site, Field.id, statement);
					if (id !== 0) {
						add(
							site.name(id),
							statement,
							site.start(statement),
							site.end(statement),
							start
						);
					}
					break;
				}
				case NodeType.VariableDeclaration: {
					const items = listOf(site, Field.declarations, statement);
					isActive = items.some(
						(item) => !this.isInert(fieldOf(site, Field.init, item))
					);
					if (
						items.length !== 1 ||
						site.textOf(Part.kind, statement) !== "const" ||
						site.type(fieldOf(site, Field.id, items[0])) !== NodeType.Identifier
					) {
						break;
					}
					const name = site.name(fieldOf(site, Field.id, items[0]));
					const value = fieldOf(site, Field.init, items[0]);
					if (
						site.type(value) === NodeType.ArrowFunctionExpression ||
						site.type(value) === NodeType.FunctionExpression
					) {
						add(name, value, site.start(statement), site.end(statement), start);
					} else if (isPlainLiteral(site, value)) {
						this.constants.set(name, [
							site.start(statement),
							site.end(statement)
						]);
					}
					break;
				}
			}
			if (isActive && start < this.active) this.active = start;
			this.findDeclarations(end, start);
			end = site.end(outer);
		}
		this.findDeclarations(end, code.length);
		this.refuseRebound(declaredTwice);
		for (const candidate of this.candidates.values()) this.examine(candidate);
		this.refuseRecursion();
	}

	/**
	 * @param {number} from where a statement ends
	 * @param {number} to where the next one starts
	 * @returns {void}
	 */
	findDeclarations(from, to) {
		for (const { 0: comment, index } of this.unit.code
			.slice(from, to)
			.matchAll(COMMENT)) {
			if (!DECLARES_TYPE.test(comment)) continue;
			const at = from + index;
			this.declarations.push([at, at + comment.length]);
		}
	}

	/**
	 * Keeps dynamic each function whose name may mean another one.
	 * @param {Set<string>} declaredTwice the names more than one function has
	 * @returns {void}
	 */
	refuseRebound(declaredTwice) {
		const { site, root, analysis } = this;
		const refuse = (
			/** @type {string} */ name,
			/** @type {number} */ start
		) => {
			const candidate = this.candidates.get(name);
			if (candidate !== undefined && candidate.reason === null) {
				candidate.reason = {
					start,
					message: `\`${name}\` is given another value here`
				};
			}
		};
		for (const name of declaredTwice) {
			refuse(name, /** @type {Candidate} */ (this.candidates.get(name)).from);
		}
		const { variables } = analysis.program.scope;
		site.findNode(root, (node) => {
			const type = site.type(node);
			const target =
				type === NodeType.AssignmentExpression ||
				type === NodeType.ForInStatement ||
				type === NodeType.ForOfStatement
					? fieldOf(site, Field.left, node)
					: type === NodeType.UpdateExpression
						? fieldOf(site, Field.argument, node)
						: type === NodeType.FunctionDeclaration
							? fieldOf(site, Field.id, node)
							: 0;
			if (target === 0) return undefined;
			if (type === NodeType.FunctionDeclaration) {
				const candidate = this.candidates.get(site.name(target));
				// One in a block may take over the name outside strict mode.
				if (candidate !== undefined && candidate.node !== node) {
					refuse(candidate.name, site.start(node));
				}
				return undefined;
			}
			// What a pattern writes, and at worst what its defaults read.
			site.findNode(target, (at) => {
				if (site.type(at) === NodeType.MemberExpression) return false;
				const reference = analysis.references.get(at);
				if (
					reference !== undefined &&
					reference.variable !== null &&
					reference.variable === variables.get(reference.name)
				) {
					refuse(reference.name, site.start(node));
				}
				return undefined;
			});
			return undefined;
		});
	}

	/**
	 * Looks whether a function's text is one whose caller cannot tell.
	 * @param {Candidate} candidate the function
	 * @returns {void}
	 */
	examine(candidate) {
		if (candidate.reason !== null) return;
		const { site } = this;
		const { node, comment, from, to } = candidate;
		const text = this.unit.code.slice(from, to);
		try {
			if (this.analysis.evals.size > 0) {
				throw new Stays(from, "the file calls `eval`");
			}
			if (site.flag(Flag.generator, node) || site.flag(Flag.async, node)) {
				throw new Stays(from, "a generator or an async function stops midway");
			}
			const params = listOf(site, Field.params, node);
			if (!RETURNS.test(comment)) throw new Stays(from, NEEDS_TYPES);
			if (TRUSTED_TAGS.test(comment) || TRUSTED_TAGS.test(text)) {
				throw new Stays(
					from,
					"it has a tag strict code trusts: only a file marked `@ironclad strict` may"
				);
			}
			new FunctionReader(this, candidate).read(params);
		} catch (err) {
			if (!(err instanceof Stays)) throw err;
			candidate.reason = { start: err.start, message: err.message };
		}
	}

	/**
	 * Keeps dynamic what may call itself: past the stack's end JavaScript throws
	 * a `RangeError` a program may catch.
	 * @returns {void}
	 */
	refuseRecursion() {
		for (const candidate of this.candidates.values()) {
			const reached = new Set(candidate.calls);
			// Grows as it is read.
			for (const name of reached) {
				const { calls } = /** @type {Candidate} */ (this.candidates.get(name));
				for (const next of calls) reached.add(next);
			}
			if (reached.has(candidate.name) && candidate.reason === null) {
				candidate.reason = {
					start: candidate.from,
					message:
						"it may call itself, and past the end of the stack a dynamic function throws a `RangeError`"
				};
			}
		}
	}

	/**
	 * Keeps dynamic each function that calls one that is.
	 * @returns {Candidate[]} those that are left
	 */
	settle() {
		for (let isChanged = true; isChanged;) {
			isChanged = false;
			for (const candidate of this.candidates.values()) {
				if (candidate.reason !== null) continue;
				for (const name of candidate.calls) {
					const { reason } = /** @type {Candidate} */ (
						this.candidates.get(name)
					);
					if (reason === null) continue;
					candidate.reason = {
						start: candidate.from,
						message: `it calls \`${name}\`, which stays dynamic`
					};
					isChanged = true;
				}
			}
		}
		return [...this.candidates.values()].filter(
			({ reason }) => reason === null
		);
	}

	/**
	 * @param {number} offset a place in the file
	 * @returns {number} the same place in its strict part
	 */
	toStrict(offset) {
		let moved = offset;
		for (const { at, text } of this.edits) {
			if (at < offset) moved += text.length;
		}
		return moved;
	}

	/**
	 * @param {number} offset a place in the strict part
	 * @returns {number} the same place in the file
	 */
	toFile(offset) {
		let moved = offset;
		for (const { at, text } of this.edits) {
			if (at + text.length <= moved) moved -= text.length;
			else if (at < moved) return at;
		}
		return moved;
	}

	/**
	 * Writes the strict part: the file with all else blank, so that each place
	 * keeps its line.
	 * @param {Candidate[]} chosen its functions
	 * @param {string[]} exported the names of those it exports
	 * @returns {string} its source
	 */
	write(chosen, exported) {
		const { code } = this.unit;
		this.edits = this.edits.filter(({ at }) =>
			chosen.some(({ from, to }) => from < at && at < to)
		);
		/** @type {[number, number][]} */
		const kept = [...this.declarations];
		for (const { from, to, comment, constants } of chosen) {
			kept.push([from, to], [code.lastIndexOf(comment, from), 0]);
			const last = kept[kept.length - 1];
			last[1] = last[0] + comment.length;
			for (const name of constants) {
				kept.push(/** @type {[number, number]} */ (this.constants.get(name)));
			}
		}
		kept.sort((a, b) => a[0] - b[0]);
		const blank = (/** @type {string} */ text) =>
			text.replace(/[^\n\r\u2028\u2029]/g, " ");
		let text = "";
		let at = 0;
		for (const [from, to] of kept) {
			if (to <= at) continue;
			text += blank(code.slice(at, Math.max(at, from)));
			// Without its casts what it computes is checked, or refused.
			text += code.slice(Math.max(at, from), to).replace(CAST, blank);
			at = to;
		}
		text += blank(code.slice(at));
		for (const edit of [...this.edits].reverse()) {
			text = text.slice(0, edit.at) + edit.text + text.slice(edit.at);
		}
		// Named, `Error` is what a function that gives up throws as.
		return `${text}\n// Error\nmodule.exports = { ${exported.join(", ")} };\n`;
	}

	/**
	 * Types a variable that starts as an integer a double where it is given
	 * something else, as `let total = 0` is that `total += price` adds to.
	 * @param {Candidate[]} chosen the functions left
	 * @param {Facts} facts what the checker found of them
	 * @returns {boolean} whether any was
	 */
	widen(chosen, facts) {
		const { site, analysis } = this;
		const isDouble = (/** @type {number} */ node) => {
			const type = facts.types.get(
				`${this.toStrict(site.start(node))}:${this.toStrict(site.end(node))}`
			);
			return (
				typeof type === "string" &&
				PRIMITIVE_TYPES.has(type) &&
				!INTEGER_TYPES.has(type) &&
				type !== "bool" &&
				type !== "string"
			);
		};
		const before = this.edits.length;
		for (const { node: fn, counters } of chosen) {
			for (const counter of counters) {
				const start = site.start(counter);
				if (this.edits.some(({ at }) => at === start)) continue;
				let id = 0;
				site.findNode(fn, (node) => {
					if (
						site.type(node) !== NodeType.VariableDeclarator ||
						fieldOf(site, Field.init, node) !== counter
					) {
						return undefined;
					}
					id = fieldOf(site, Field.id, node);
					return true;
				});
				const own = /** @type {{ variable: Variable }} */ (
					analysis.references.get(id)
				).variable;
				const isWide = site.findNode(fn, (node) => {
					if (site.type(node) !== NodeType.AssignmentExpression) {
						return undefined;
					}
					const left = analysis.references.get(fieldOf(site, Field.left, node));
					if (left === undefined || left.variable !== own) return undefined;
					const operator = String(site.textOf(Part.operator, node)).slice(
						0,
						-1
					);
					if (BITWISE.has(operator)) return undefined;
					const right = fieldOf(site, Field.right, node);
					return /^(?:\*|\/|\*\*)$/.test(operator) ||
						isDouble(right) ||
						this.isProduct(right)
						? true
						: undefined;
				});
				if (!isWide) continue;
				this.edits.push(
					{ at: start, text: "/** @type {number} */ (" },
					{ at: site.end(counter), text: ")" }
				);
			}
		}
		this.edits.sort((a, b) => a.at - b.at);
		return this.edits.length > before;
	}

	/**
	 * @param {number} node an expression
	 * @returns {boolean} whether it multiplies integers, which soon are none
	 */
	isProduct(node) {
		const { site } = this;
		const type = site.type(node);
		if (type === NodeType.ParenthesizedExpression) {
			return this.isProduct(fieldOf(site, Field.expression, node));
		}
		if (type !== NodeType.BinaryExpression) return false;
		const operator = String(site.textOf(Part.operator, node));
		return (
			operator === "*" ||
			((operator === "+" || operator === "-") &&
				(this.isProduct(fieldOf(site, Field.left, node)) ||
					this.isProduct(fieldOf(site, Field.right, node))))
		);
	}
}

/**
 * Reads a function, and stops at the first thing its caller could tell by.
 */
class FunctionReader {
	/**
	 * @param {FilePlan} plan its file
	 * @param {Candidate} candidate it
	 */
	constructor(plan, candidate) {
		/** @type {FilePlan} */
		this.plan = plan;
		/** @type {SyntaxTree} */
		this.site = plan.site;
		/** @type {Candidate} */
		this.candidate = candidate;
	}

	/**
	 * @param {number} node where
	 * @param {string} message why
	 * @returns {Stays} what to throw
	 */
	stays(node, message) {
		return new Stays(this.site.start(node), message);
	}

	/**
	 * @param {number[]} params its parameters
	 * @returns {void}
	 */
	read(params) {
		const { site, candidate } = this;
		for (const param of params) {
			const isDefault = site.type(param) === NodeType.AssignmentPattern;
			const target = isDefault ? fieldOf(site, Field.left, param) : param;
			if (
				site.type(target) !== NodeType.Identifier ||
				(isDefault && !isPlainLiteral(site, fieldOf(site, Field.right, param)))
			) {
				throw this.stays(
					param,
					"a parameter is a name, with a literal as its default"
				);
			}
		}
		const body = fieldOf(site, Field.body, candidate.node);
		if (site.type(body) === NodeType.BlockStatement) this.statement(body);
		else this.expression(body);
	}

	/**
	 * @param {number} node a statement, `0` for none
	 * @returns {void}
	 */
	statement(node) {
		if (node === 0) return;
		const { site } = this;
		const part = (/** @type {number} */ field) => fieldOf(site, field, node);
		const maybe = (/** @type {number} */ item) => {
			if (item !== 0) this.expression(item);
		};
		switch (site.type(node)) {
			case NodeType.BlockStatement:
				for (const item of listOf(site, Field.body, node)) this.statement(item);
				break;
			case NodeType.EmptyStatement:
			case NodeType.BreakStatement:
			case NodeType.ContinueStatement:
				break;
			case NodeType.ExpressionStatement:
				this.expression(part(Field.expression));
				break;
			case NodeType.VariableDeclaration:
				this.declaration(node, false);
				break;
			case NodeType.ReturnStatement:
				maybe(part(Field.argument));
				break;
			case NodeType.IfStatement:
				this.expression(part(Field.test));
				this.statement(part(Field.consequent));
				this.statement(part(Field.alternate));
				break;
			case NodeType.ForStatement: {
				this.candidate.isWorth = true;
				const init = part(Field.init);
				if (init !== 0 && site.type(init) === NodeType.VariableDeclaration) {
					this.declaration(init, true);
				} else {
					maybe(init);
				}
				maybe(part(Field.test));
				maybe(part(Field.update));
				this.statement(part(Field.body));
				break;
			}
			case NodeType.WhileStatement:
			case NodeType.DoWhileStatement:
				this.candidate.isWorth = true;
				this.expression(part(Field.test));
				this.statement(part(Field.body));
				break;
			case NodeType.LabeledStatement:
				this.statement(part(Field.body));
				break;
			case NodeType.SwitchStatement:
				this.expression(part(Field.discriminant));
				for (const item of listOf(site, Field.cases, node)) {
					const test = fieldOf(site, Field.test, item);
					if (test !== 0) this.expression(test);
					for (const inner of listOf(site, Field.consequent, item)) {
						this.statement(inner);
					}
				}
				break;
			case NodeType.ThrowStatement:
				this.thrown(part(Field.argument));
				break;
			default:
				throw this.stays(
					node,
					"only declarations of variables, `if`, `switch`, loops, `return` and `throw` go over"
				);
		}
	}

	/**
	 * @param {number} node a declaration of variables
	 * @param {boolean} isLoop whether it is a loop's, whose integer is one
	 * @returns {void}
	 */
	declaration(node, isLoop) {
		const { site } = this;
		const { code } = this.plan.unit;
		const kind = site.textOf(Part.kind, node);
		if (kind !== "let" && kind !== "const") {
			throw this.stays(node, "write `let` or `const` for it");
		}
		for (const item of listOf(site, Field.declarations, node)) {
			const id = fieldOf(site, Field.id, item);
			const init = fieldOf(site, Field.init, item);
			if (site.type(id) !== NodeType.Identifier) {
				throw this.stays(id, "a pattern takes an array or an object apart");
			}
			if (init === 0) continue;
			this.expression(init);
			if (
				kind === "let" &&
				isPlainLiteral(site, init) &&
				/^-?\d+$/.test(code.slice(site.start(init), site.end(init))) &&
				!code.slice(site.end(id), site.start(init)).includes("@type")
			) {
				const comment = JSDOC_BEFORE.exec(code.slice(0, site.start(node)));
				if (comment === null || !comment[0].includes("@type")) {
					this.candidate.counters.push(init);
				}
			}
			if (isLoop) this.candidate.isWorth = true;
		}
	}

	/**
	 * An error it throws is the dynamic function's: here it only gives up.
	 * @param {number} node what is thrown
	 * @returns {void}
	 */
	thrown(node) {
		const { site } = this;
		const callee =
			site.type(node) === NodeType.NewExpression
				? fieldOf(site, Field.callee, node)
				: 0;
		if (
			callee === 0 ||
			site.type(callee) !== NodeType.Identifier ||
			!ERRORS.has(site.name(callee)) ||
			!this.isGlobal(callee) ||
			listOf(site, Field.arguments, node).length !== 1
		) {
			throw this.stays(node, "it throws something else than `new Error(text)`");
		}
		this.expression(listOf(site, Field.arguments, node)[0]);
	}

	/**
	 * @param {number} node a name
	 * @returns {boolean} whether it is a global
	 */
	isGlobal(node) {
		const reference = this.plan.analysis.references.get(node);
		return (
			reference !== undefined &&
			reference.variable === null &&
			reference.objects.length === 0
		);
	}

	/**
	 * @param {number} node a name that is read
	 * @returns {void}
	 */
	name(node) {
		const { site, plan, candidate } = this;
		const name = site.name(node);
		const reference = plan.analysis.references.get(node);
		if (name === "arguments") {
			throw this.stays(node, "its `arguments` are not known before it runs");
		}
		if (reference === undefined || reference.objects.length > 0) {
			throw this.stays(node, `\`${name}\` is not known before it runs`);
		}
		const { variable } = reference;
		if (variable === null) {
			if (CONSTANT_GLOBALS.has(name)) return;
			throw this.stays(node, `\`${name}\` is a global`);
		}
		if (variable.scope !== plan.analysis.program.scope) {
			if (reference.checked) {
				throw this.stays(node, `\`${name}\` may be read before it has a value`);
			}
			return;
		}
		const constant = plan.constants.get(name);
		if (constant === undefined || constant[0] > plan.active) {
			throw this.stays(
				node,
				`\`${name}\` is a variable of the module: pass it as an argument, or make it a \`const\` of a number, a string or a boolean at the top of the file`
			);
		}
		candidate.constants.add(name);
	}

	/**
	 * @param {number} node an expression
	 * @returns {void}
	 */
	expression(node) {
		const { site } = this;
		const part = (/** @type {number} */ field) => fieldOf(site, field, node);
		switch (site.type(node)) {
			case NodeType.Identifier:
				this.name(node);
				break;
			case NodeType.Literal:
				if (!isPlainLiteral(site, node)) {
					throw this.stays(node, "only numbers, strings and booleans go over");
				}
				break;
			case NodeType.TemplateLiteral:
				for (const item of listOf(site, Field.expressions, node)) {
					this.expression(item);
				}
				break;
			case NodeType.ParenthesizedExpression:
				this.expression(part(Field.expression));
				break;
			case NodeType.SequenceExpression:
				for (const item of listOf(site, Field.expressions, node)) {
					this.expression(item);
				}
				break;
			case NodeType.UnaryExpression: {
				const operator = String(site.textOf(Part.operator, node));
				if (!/^(?:[-+!~]|typeof)$/.test(operator)) {
					throw this.stays(node, `\`${operator}\` does not go over`);
				}
				this.expression(part(Field.argument));
				break;
			}
			case NodeType.BinaryExpression: {
				const operator = String(site.textOf(Part.operator, node));
				if (operator === "in" || operator === "instanceof") {
					throw this.stays(node, `\`${operator}\` asks an object`);
				}
				this.expression(part(Field.left));
				this.expression(part(Field.right));
				break;
			}
			case NodeType.LogicalExpression:
				this.expression(part(Field.left));
				this.expression(part(Field.right));
				break;
			case NodeType.ConditionalExpression:
				this.expression(part(Field.test));
				this.expression(part(Field.consequent));
				this.expression(part(Field.alternate));
				break;
			case NodeType.UpdateExpression:
				this.target(part(Field.argument));
				break;
			case NodeType.AssignmentExpression:
				this.target(part(Field.left));
				this.expression(part(Field.right));
				break;
			case NodeType.CallExpression:
				this.call(node);
				break;
			case NodeType.MemberExpression:
				this.member(node);
				break;
			default:
				throw this.stays(
					node,
					"it makes or takes an object, a function or a regular expression: only numbers, strings and booleans go over"
				);
		}
	}

	/**
	 * @param {number} node what is written
	 * @returns {void}
	 */
	target(node) {
		const { site, plan } = this;
		if (site.type(node) !== NodeType.Identifier) {
			throw this.stays(node, "it writes to an object");
		}
		const reference = plan.analysis.references.get(node);
		if (
			reference === undefined ||
			reference.variable === null ||
			reference.variable.scope === plan.analysis.program.scope
		) {
			throw this.stays(
				node,
				`it writes \`${site.name(node)}\`, a variable of the module`
			);
		}
		this.name(node);
	}

	/**
	 * @param {number} node `a.b` or `a[b]` that is read
	 * @returns {void}
	 */
	member(node) {
		const { site, candidate } = this;
		const object = fieldOf(site, Field.object, node);
		const property = fieldOf(site, Field.property, node);
		if (site.flag(Flag.optional, node)) {
			throw this.stays(node, "`?.` does not go over");
		}
		if (site.flag(Flag.computed, node)) {
			// A character of a string, as nothing else has an index here.
			this.expression(object);
			this.expression(property);
			return;
		}
		const name = site.name(property);
		if (site.type(object) === NodeType.Identifier && this.isGlobal(object)) {
			const owner = site.name(object);
			if (
				(owner === "Math" && MATH_CONSTANTS.has(name)) ||
				(owner === "Number" && NUMBER_CONSTANTS.has(name))
			) {
				candidate.builtins.add(` ${owner}`);
				return;
			}
		}
		if (name !== "length") {
			throw this.stays(node, `it reads \`${name}\` of an object`);
		}
		this.expression(object);
	}

	/**
	 * @param {number} node a call
	 * @returns {void}
	 */
	call(node) {
		const { site, plan, candidate } = this;
		const callee = fieldOf(site, Field.callee, node);
		if (
			site.flag(Flag.optional, node) ||
			(site.type(callee) === NodeType.MemberExpression &&
				site.flag(Flag.optional, callee))
		) {
			throw this.stays(node, "`?.` does not go over");
		}
		for (const item of listOf(site, Field.arguments, node)) {
			this.expression(item);
		}
		if (site.type(callee) === NodeType.Identifier) {
			const name = site.name(callee);
			if (this.isGlobal(callee)) {
				if (!GLOBAL_FUNCTIONS.has(name)) {
					throw this.stays(node, `\`${name}\` is a global`);
				}
				candidate.builtins.add(` ${name}`);
				candidate.isWorth = true;
				return;
			}
			const { variable = null } = plan.analysis.references.get(callee) || {};
			const called = plan.candidates.get(name);
			if (
				variable === null ||
				variable.scope !== plan.analysis.program.scope ||
				called === undefined ||
				(site.type(called.node) !== NodeType.FunctionDeclaration &&
					called.from > plan.active)
			) {
				throw this.stays(
					node,
					`\`${name}\` is no function declared at the top of the file`
				);
			}
			candidate.calls.add(name);
			return;
		}
		if (
			site.type(callee) !== NodeType.MemberExpression ||
			site.flag(Flag.computed, callee)
		) {
			throw this.stays(node, "what it calls is not known before it runs");
		}
		const object = fieldOf(site, Field.object, callee);
		const name = site.name(fieldOf(site, Field.property, callee));
		if (site.type(object) === NodeType.Identifier && this.isGlobal(object)) {
			const owner = site.name(object);
			if (
				(owner === "Math" && name !== "random") ||
				(owner === "Number" && NUMBER_FUNCTIONS.has(name)) ||
				(owner === "String" && TEXT_FUNCTIONS.has(name))
			) {
				candidate.builtins.add(` ${owner}`).add(`${owner} ${name}`);
				if (!IN_PLACE.has(name)) candidate.isWorth = true;
				return;
			}
			throw this.stays(node, `\`${owner}.${name}\` does not go over`);
		}
		const isText = STRING_METHODS.has(name);
		if (!isText && !NUMBER_METHODS.has(name)) {
			throw this.stays(node, `\`${name}\` does not go over`);
		}
		candidate.builtins.add(`${isText ? "String" : "Number"}.prototype ${name}`);
		// A string has one too.
		if (name === "toString") candidate.builtins.add(`String.prototype ${name}`);
		if (!IN_PLACE.has(name)) candidate.isWorth = true;
		this.expression(object);
	}
}

/**
 * @param {Unit[]} units a program's files
 * @param {number} place one's place
 * @returns {boolean} whether it imports itself through others
 */
const isCyclic = (units, place) => {
	/** @type {Set<number>} */
	const reached = new Set();
	const visit = (/** @type {Unit} */ { imports, requires }) => {
		for (const at of imports === undefined ? [] : imports.values()) {
			reached.add(at);
		}
		for (const at of requires === undefined ? [] : requires.values()) {
			reached.add(at);
		}
	};
	visit(units[place]);
	// Grows as it is read.
	for (const at of reached) if (at !== place) visit(units[at]);
	return reached.has(place);
};

/**
 * @param {string} type what the checker reads a type as
 * @returns {boolean} whether it is a number, a string or a boolean, or one of them that may be `undefined`
 */
const isPrimitive = (type) =>
	PRIMITIVE_TYPES.has(type.replace(/ \| undefined$/, ""));

/**
 * Keeps dynamic what the checker refuses, and types what it reads too narrow.
 * @param {FilePlan} plan a file
 * @param {string} file its strict part's path
 * @returns {Candidate[]} the functions left
 */
const checkTypes = (plan, file) => {
	for (;;) {
		const chosen = plan.settle();
		if (chosen.length === 0) return chosen;
		const code = plan.write(chosen, []);
		addSource(file, code, false);
		const facts = emptyFacts();
		const problems = checkSubset(code, file, facts);
		const lines = [0];
		for (
			let at = code.indexOf("\n");
			at !== -1;
			at = code.indexOf("\n", at + 1)
		) {
			lines.push(at + 1);
		}
		let isChanged = false;
		for (const { line, column, message, rule } of problems) {
			const start = plan.toFile(lines[line - 1] + column - 1);
			const at = chosen.find(
				({ from, to, comment }) =>
					from - comment.length - 2 <= start && start < to
			);
			// A type of the file none of them may use: what uses it is refused alone.
			if (at === undefined || at.reason !== null) continue;
			at.reason = { start, message: `${message} (${rule})` };
			isChanged = true;
		}
		for (const candidate of chosen) {
			if (candidate.reason !== null) continue;
			const signature = facts.signatures.get(candidate.name);
			const types =
				signature === undefined
					? [null]
					: [...signature.parameters, signature.returns];
			const wrong = types.find((type) => type === null || !isPrimitive(type));
			if (
				wrong === undefined &&
				/** @type {string} */ (types[types.length - 1]) !== "void"
			) {
				continue;
			}
			candidate.reason = {
				start: candidate.from,
				message:
					wrong === undefined || wrong === null
						? "a type of its is not one strict code reads"
						: `it takes or gives \`${wrong}\`: only numbers, strings and booleans go over`
			};
			isChanged = true;
		}
		if (!isChanged && !plan.widen(chosen, facts)) return chosen;
	}
};

/**
 * Keeps dynamic what the strict compiler refuses.
 * @param {FilePlan[]} plans files
 * @param {string[]} files their strict parts' paths
 * @returns {Promise<void>} once each is asked
 */
const checkCompiled = async (plans, files) => {
	for (;;) {
		const asked = plans.flatMap((plan, i) => {
			const chosen = plan.settle();
			if (chosen.length === 0) return [];
			addSource(files[i], plan.write(chosen, []), false);
			return { plan, file: files[i], chosen };
		});
		if (asked.length === 0) return;
		const entry = path.join(path.dirname(files[0]), "ironclad automatic.js");
		const trial = {
			files: new Set(asked.map(({ file }) => file)),
			/** @type {Map<string, FileTrial>} */
			found: new Map()
		};
		await compile(
			asked
				.map(({ file }, i) => {
					const request = path
						.relative(path.dirname(entry), file)
						.split(path.sep)
						.join("/");
					return `const file${i} = require(${JSON.stringify(request.startsWith(".") ? request : `./${request}`)});`;
				})
				.join("\n"),
			path.basename(entry),
			entry,
			{ careful: trial.files, trial }
		);
		let isChanged = false;
		for (const { plan, file, chosen } of asked) {
			const tried = trial.found.get(file);
			for (const { start, text } of tried === undefined ? [] : tried.refused) {
				const at = plan.toFile(start);
				const candidate = chosen.find(({ from, to }) => from <= at && at < to);
				if (candidate === undefined || candidate.reason !== null) continue;
				candidate.reason = {
					start: at,
					message: text.replace(/^.*?:\d+:\d+: /, "")
				};
				isChanged = true;
			}
		}
		if (!isChanged) return;
	}
};

/**
 * Splits the files of a program that ask for no mode.
 * @param {Unit[]} units its files
 * @returns {Promise<{ units: Unit[], choices: Map<Unit, Choice[]> }>} them, the strict parts last, and what became of each such file's top-level functions
 */
const splitAutomatic = async (units) => {
	/** @type {{ plan: FilePlan, place: number, file: string }[]} */
	const plans = [];
	/** @type {Map<Unit, Choice[]>} */
	const choices = new Map();
	for (const [place, unit] of units.entries()) {
		if (unit.isAutomatic !== true) continue;
		choices.set(unit, []);
		// Without a type there is nothing to look for.
		if (!RETURNS.test(unit.code)) continue;
		/** @type {ParsedUnit} */
		let parsed;
		try {
			parsed = parseUnit(unit);
		} catch (_err) {
			// Compiling the program says what is wrong with it.
			continue;
		}
		const plan = new FilePlan(unit, parsed, isCyclic(units, place));
		// What a file declares is read once by its path: another text is another file.
		const hash = crypto.createHash("sha256").update(unit.code).digest("hex");
		const file = `${unit.file} ${hash.slice(0, 16)}.js`;
		checkTypes(plan, file);
		plans.push({ plan, place, file });
	}
	await checkCompiled(
		plans.map(({ plan }) => plan),
		plans.map(({ file }) => file)
	);
	const split = [...units];
	for (const { plan, place, file } of plans) {
		const chosen = plan.settle();
		/**
		 * @param {Candidate} candidate a function
		 * @returns {Candidate[]} it and those it calls, theirs included
		 */
		const reachedBy = (candidate) => {
			const reached = new Set([candidate]);
			// Grows as it is read.
			for (const { calls } of reached) {
				for (const name of calls) {
					reached.add(/** @type {Candidate} */ (plan.candidates.get(name)));
				}
			}
			return [...reached];
		};
		const entered = chosen.filter((candidate) =>
			reachedBy(candidate).some(({ isWorth }) => isWorth)
		);
		const compiled = new Set(entered.flatMap(reachedBy));
		for (const candidate of chosen) {
			if (compiled.has(candidate)) continue;
			candidate.reason = {
				start: candidate.from,
				message:
					"it has no loop and calls no built-in but what is computed in place: entering strict code costs as much as it does"
			};
		}
		choices.set(
			units[place],
			[...plan.candidates.values()].map(({ name, from, reason }) => ({
				name,
				start: from,
				mode: reason === null ? "strict" : "dynamic",
				reason
			}))
		);
		if (entered.length > 0) {
			const code = plan.write(
				[...compiled],
				entered.map(({ name }) => name)
			);
			addSource(file, code, false);
			/** @type {CarefulFunction[]} */
			const functions = entered.map((candidate) => ({
				name: candidate.name,
				of: place,
				start: plan.site.start(candidate.node),
				builtins: [
					...new Set(
						reachedBy(candidate).flatMap(({ builtins }) => [...builtins])
					)
				]
			}));
			split.push({ code, file, goal: "commonjs", isStrict: true, functions });
		}
		plan.site.release();
	}
	return { units: split, choices };
};

/**
 * @param {Unit} unit a file
 * @param {Choice} choice what became of one of its functions
 * @returns {{ line: number, column: number, message: string, source: string } | null} why it stays dynamic, with its place, 1-based
 */
const causeOf = ({ code }, { reason }) => {
	if (reason === null) return null;
	const { line, column } = new LocConverter(code, "javascript").get(
		reason.start
	);
	return {
		line,
		column: column + 1,
		message: reason.message,
		source: code.slice(reason.start, reason.start + 60).split("\n", 1)[0]
	};
};

module.exports = { NEEDS_TYPES, causeOf, splitAutomatic };
