/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Puts what a small function does where it is called, in a program whose types
 * say which function that is. A function whose name is given no other value is
 * put there as it is; any other is behind a test that the value called is a
 * function of that code, with the call as it was for one that is not. The same
 * goes for a getter that a type says a property is.
 */

/** @import { Code, LoweredFunction, LoweredProgram } from "./lower.js" */

/**
 * What a function does, as an expression.
 * @typedef {object} Body
 * @property {Code[]} steps what is done first
 * @property {Code} value what it gives
 * @property {number} size how many operations that is
 */

// How many operations the code of one put in place may have, and a loop such
// code is put in: elsewhere a call costs less than what it adds.
const MOST_OPERATIONS = 40;
const MOST_IN_LOOP = 250;
// How many operations are added to one function in all.
const MOST_ADDED = 400;
// How deep one is put in another.
const MOST_DEPTH = 3;
const IS_CLASS = 128;

// What code put in place may not have: what jumps or stops, makes a scope, or
// asks for more of the call than its arguments.
const KEPT_APART = new Set([
	"block",
	"break",
	"callee",
	"construct",
	"function",
	"hold",
	"intrinsicCall",
	"loop",
	"mode",
	"newScope",
	"newTarget",
	"rest",
	"return",
	"setScoped",
	"throw",
	"try",
	"yield"
]);

/** @type {Code} */
const UNDEFINED = { op: "undefined" };

/**
 * @param {Code} code an operation
 * @param {(code: Code) => void} see what is done with it and each one it runs
 * @returns {void}
 */
const visit = (code, see) => {
	see(code);
	for (const item of code.items || []) visit(item, see);
};

/**
 * @param {number} index a local
 * @param {Code} value its value
 * @returns {Code} what sets it
 */
const setLocal = (index, value) => ({ op: "setLocal", index, items: [value] });

/**
 * @param {number} index a local
 * @returns {Code} its value
 */
const local = (index) => ({ op: "local", index });

/**
 * @param {Code[]} steps what is done
 * @param {Code} value then what is given
 * @returns {Code} both
 */
const valueOf = (steps, value) =>
	steps.length === 0
		? value
		: { op: "seq", items: [...steps, value], isValue: true };

/**
 * @param {Code[]} statements what a function does
 * @returns {Code[]} it, no sequence in another
 */
const flat = (statements) =>
	statements.flatMap((statement) =>
		statement.op === "seq" && statement.isValue !== true
			? flat(statement.items || [])
			: [statement]
	);

/**
 * Writes statements that end by a `return` in each case as an expression.
 * @param {Code[]} statements them
 * @returns {Code | null} it, `null` when they jump some other way
 */
const asExpression = (statements) => {
	const [first, ...rest] = statements;
	if (first === undefined) return UNDEFINED;
	if (first.op === "return") return /** @type {Code[]} */ (first.items)[0];
	let returns = false;
	visit(first, ({ op }) => {
		if (op === "return") returns = true;
	});
	if (!returns) {
		const value = asExpression(rest);
		return value === null ? null : valueOf([first], value);
	}
	if (first.op !== "if") return null;
	const [test, then, otherwise] = /** @type {Code[]} */ (first.items);
	const one = flat([then]);
	const other = otherwise === undefined ? [] : flat([otherwise]);
	// What follows is written once: one of the two has to return.
	const ends = (/** @type {Code[]} */ list) =>
		list.length > 0 && list[list.length - 1].op === "return";
	const value = asExpression(ends(one) ? one : [...one, ...rest]);
	const others = asExpression(ends(other) ? other : [...other, ...rest]);
	if (value === null || others === null) return null;
	if (!ends(one) && !ends(other) && rest.length > 0) return null;
	return { op: "if", isValue: true, items: [test, value, others] };
};

/**
 * @param {Code} code some code
 * @returns {number} how many operations it is
 */
const sizeOf = (code) => {
	let size = 0;
	visit(code, () => size++);
	return size;
};

/**
 * @param {Code} code an operation
 * @returns {boolean} whether it is a loop of few enough operations to spend code on
 */
const isShortLoop = (code) =>
	code.op === "loop" && sizeOf(code) <= MOST_IN_LOOP;

/**
 * Puts small functions of a program in place of their calls.
 */
class Inlining {
	/**
	 * @param {number} cold how many functions, the first ones, are left as they are
	 */
	constructor(cold) {
		/** @type {number} */
		this.cold = cold;
		/** @type {Map<LoweredFunction, Code | null>} */
		this.bodies = new Map();
		/** @type {Set<LoweredFunction>} */
		this.done = new Set();
	}

	/**
	 * @param {LoweredFunction} lowered a function
	 * @returns {Code | null} what it does as an expression, `null` when it is not put in place of a call
	 */
	bodyOf(lowered) {
		const known = this.bodies.get(lowered);
		if (known !== undefined) return known;
		this.bodies.set(lowered, null);
		const { code, flags, isResumable, isTyped } = lowered;
		if (isResumable || isTyped !== true || (flags & IS_CLASS) !== 0) {
			return null;
		}
		if (sizeOf(code) > MOST_OPERATIONS) return null;
		const body = asExpression(flat([code]));
		if (body === null) return null;
		let isAble = true;
		visit(body, ({ op, from = -1, name = "" }) => {
			if (
				KEPT_APART.has(op) ||
				((op === "scope" || op === "scoped") && from !== -1) ||
				(op === "run" && name === "checkThis")
			) {
				isAble = false;
			}
		});
		if (!isAble) return null;
		this.bodies.set(lowered, body);
		return body;
	}

	/**
	 * @param {LoweredFunction} lowered a function, whose code is replaced
	 * @returns {void}
	 */
	expand(lowered) {
		if (this.done.has(lowered)) return;
		this.done.add(lowered);
		if (
			lowered.isTyped !== true ||
			lowered.isResumable ||
			lowered.index < this.cold
		) {
			return;
		}
		let left = MOST_ADDED;
		/**
		 * @param {LoweredFunction} target a function
		 * @param {Code[]} args its arguments
		 * @param {Code} receiver what `this` is
		 * @param {number} callee the local holding it, `-1` when nothing asks for it
		 * @param {Code} call the call
		 * @returns {Code} what it does
		 */
		const putIn = (target, args, receiver, callee, call) => {
			const by = { target, call };
			const body = /** @type {Code} */ (this.bodies.get(target));
			const first = lowered.locals;
			lowered.locals += target.locals;
			left -= sizeOf(body);
			const isNear = target.around === lowered.around;
			/**
			 * @param {Code} code some of its code
			 * @returns {Code} it as code of the caller
			 */
			const copy = (code) => {
				if (code.op === "argument") {
					return args[/** @type {number} */ (code.index)] || UNDEFINED;
				}
				if (code.op === "receiver") return receiver;
				const made = { ...code, by };
				if (code.items !== undefined) made.items = code.items.map(copy);
				if (code.op === "local" || code.op === "setLocal") {
					made.index = /** @type {number} */ (code.index) + first;
				} else if (
					(code.op === "scoped" || code.op === "scope") &&
					!isNear &&
					code.of === undefined
				) {
					made.of = callee;
				}
				if (code.of !== undefined) made.of = code.of + first;
				return made;
			};
			return copy(body);
		};
		/**
		 * @param {Code} code some code
		 * @param {number} depth how deep it is in code put in place
		 * @param {boolean} loops whether it is in a loop of few operations
		 * @returns {Code} it with functions put in it
		 */
		const walk = (code, depth, loops) => {
			if (code.items !== undefined) {
				const isInLoop = loops || isShortLoop(code);
				const items = code.items.map((item) => walk(item, depth, isInLoop));
				code = { ...code, items };
			}
			if (depth >= MOST_DEPTH || left <= 0) return code;
			const target = code.target || code.likely;
			if (target === undefined || target === lowered) return code;
			if (code.op !== "call" && code.op !== "getMember") return code;
			if (!loops || this.bodyOf(target) === null) {
				return code.op === "call"
					? code
					: { ...code, op: "readGetter", target };
			}
			const items = /** @type {Code[]} */ (code.items);
			const callee = lowered.locals++;
			if (code.op === "getMember") {
				const object = lowered.locals++;
				return valueOf(
					[
						setLocal(object, items[0]),
						setLocal(callee, {
							op: "getter",
							items: [local(object), items[1]],
							target
						})
					],
					{
						op: "if",
						isValue: true,
						items: [
							{
								op: "not",
								items: [{ op: "same", items: [local(callee), UNDEFINED] }]
							},
							walk(
								putIn(target, [], local(object), callee, code),
								depth + 1,
								loops
							),
							{ ...code, items: [local(object), items[1]], likely: undefined }
						]
					}
				);
			}
			const [called, receiver, ...args] = items;
			const first = lowered.locals;
			lowered.locals += args.length + 1;
			const steps = [
				setLocal(callee, called),
				setLocal(first, receiver),
				...args.map((arg, i) => setLocal(first + 1 + i, arg))
			];
			const given = args.map((_arg, i) => local(first + 1 + i));
			const body = walk(
				putIn(target, given, local(first), callee, code),
				depth + 1,
				loops
			);
			if (code.target !== undefined) return valueOf(steps, body);
			return valueOf(steps, {
				op: "if",
				isValue: true,
				items: [
					{ op: "isFunction", items: [local(callee)], target },
					body,
					{
						...code,
						items: [local(callee), local(first), ...given],
						likely: undefined,
						isRare: true
					}
				]
			});
		};
		lowered.code = walk(lowered.code, 0, false);
	}
}

/**
 * @param {LoweredProgram} program a program, whose functions of files with types have small ones put in them
 * @param {number} cold how many of its functions, the first ones, are left as they are
 * @returns {void}
 */
const inlineCalls = (program, cold) => {
	// Each call of such a program leaves a record.
	if (program.recordsCalls) return;
	const inlining = new Inlining(cold);
	// What is put in place is what each did before.
	for (const lowered of program.functions) inlining.bodyOf(lowered);
	for (const lowered of program.functions) inlining.expand(lowered);
};

module.exports = { inlineCalls, isShortLoop, visit };
