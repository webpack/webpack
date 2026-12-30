/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Makes branches of conditions that are conditions themselves. V8 keeps what
 * `if (a) b else 0` gives in a register or on its stack, then compares it
 * again: as a jump for each of `a` and `b`, a test of a value's tag, then of
 * its shape, costs two branches, all of them foreseen.
 */

/** @typedef {import("binaryen").default.Module} BinaryenModule */
/** @import { Binaryen } from "./emit.js" */
/** @typedef {import("binaryen").default.ExpressionRef} ExpressionRef */

/**
 * The accessors Binaryen has for one kind of expression, by name.
 * @typedef {Record<string, (expression: ExpressionRef, first?: number, second?: number) => number>} Accessors
 */

// The parts of each kind of expression that are expressions, then what a list
// of them is called there.
/** @type {[string, string[], ([string, string] | undefined)?][]} */
const PARTS = [
	["Binary", ["Left", "Right"]],
	["Block", [], ["Children", "Child"]],
	["Break", ["Value", "Condition"]],
	["Call", [], ["Operands", "Operand"]],
	["CallIndirect", ["Target"], ["Operands", "Operand"]],
	["Drop", ["Value"]],
	["GlobalSet", ["Value"]],
	["If", ["Condition", "IfTrue", "IfFalse"]],
	["Load", ["Ptr"]],
	["LocalSet", ["Value"]],
	["Loop", ["Body"]],
	["Return", ["Value"]],
	["Select", ["IfTrue", "IfFalse", "Condition"]],
	["Store", ["Ptr", "Value"]],
	["Switch", ["Value", "Condition"]],
	["Throw", [], ["Operands", "Operand"]],
	["Try", ["Body"], ["CatchBodies", "CatchBody"]],
	["Unary", ["Value"]]
];

/**
 * Goes over the functions of a module.
 */
class BranchThreader {
	/**
	 * @param {BinaryenModule} module the module, optimized already
	 * @param {Binaryen} binaryen Binaryen
	 */
	constructor(module, binaryen) {
		this.module = module;
		this.binaryen = binaryen;
		const kinds =
			/** @type {Record<string, Accessors> & Record<string, number>} */ (
				/** @type {unknown} */ (binaryen)
			);
		/** @type {Map<number, { accessors: Accessors, single: string[], list: [string, string] | undefined }>} */
		this.parts = new Map(
			PARTS.map(([name, single, list]) => [
				kinds[`${name}Id`],
				{ accessors: kinds[name], single, list }
			])
		);
		/** @type {Accessors} */
		this.if = kinds.If;
		/** @type {Accessors} */
		this.block = kinds.Block;
		/** @type {Accessors} */
		this.unary = kinds.Unary;
		/** @type {Accessors} */
		this.constant = kinds.Const;
		/** @type {number} */
		this.labels = 0;
		// How many caught values were met: each has to stay first in what catches it.
		/** @type {number} */
		this.pops = 0;
	}

	/**
	 * @returns {string} a new label
	 */
	label() {
		return `thread$${this.labels++}`;
	}

	/**
	 * @param {ExpressionRef} expression an expression
	 * @param {number} value `0` or `1`
	 * @returns {boolean} whether it is that
	 */
	isInt(expression, value) {
		const { binaryen } = this;
		return (
			binaryen.getExpressionId(expression) === binaryen.ConstId &&
			binaryen.getExpressionType(expression) === binaryen.i32 &&
			this.constant.getValueI32(expression) === value
		);
	}

	/**
	 * @param {ExpressionRef} expression an expression
	 * @returns {ExpressionRef} what it is the negation of, `0` for none
	 */
	negated(expression) {
		const { binaryen } = this;
		return binaryen.getExpressionId(expression) === binaryen.UnaryId &&
			this.unary.getOp(expression) === binaryen.EqZInt32
			? this.unary.getValue(expression)
			: 0;
	}

	/**
	 * @param {ExpressionRef} expression an expression
	 * @returns {ExpressionRef} the last one in it, when it is a block without a label that gives an integer; else `0`
	 */
	lastOf(expression) {
		const { binaryen, block } = this;
		return binaryen.getExpressionId(expression) === binaryen.BlockId &&
			binaryen.getExpressionType(expression) === binaryen.i32 &&
			!block.getName(expression)
			? block.getChildAt(expression, block.getNumChildren(expression) - 1)
			: 0;
	}

	/**
	 * @param {ExpressionRef} expression a condition
	 * @returns {boolean} whether it is another one's outcome
	 */
	isThreaded(expression) {
		const { binaryen } = this;
		if (
			binaryen.getExpressionId(expression) === binaryen.IfId &&
			binaryen.getExpressionType(expression) === binaryen.i32
		) {
			return true;
		}
		const inner = this.negated(expression) || this.lastOf(expression);
		return inner !== 0 && this.isThreaded(inner);
	}

	/**
	 * Writes the jumps a condition makes.
	 * @param {ExpressionRef} condition the condition, which goes into them
	 * @param {string} label where to go
	 * @param {boolean} when what the condition has to be for that
	 * @param {ExpressionRef[]} into what they are added to
	 * @returns {void}
	 */
	jump(condition, label, when, into) {
		const { module, binaryen, block } = this;
		if (!this.isThreaded(condition)) {
			for (const value of [0, 1]) {
				if (!this.isInt(condition, value)) continue;
				if ((value === 1) === when) into.push(module.br(label));
				return;
			}
			into.push(
				module.br_if(label, when ? condition : module.i32.eqz(condition))
			);
			return;
		}
		const inner = this.negated(condition);
		if (inner !== 0) {
			this.jump(inner, label, !when, into);
			return;
		}
		const last = this.lastOf(condition);
		if (last !== 0) {
			const count = block.getNumChildren(condition) - 1;
			for (let i = 0; i < count; i++) {
				into.push(block.getChildAt(condition, i));
			}
			this.jump(last, label, when, into);
			return;
		}
		const test = this.if.getCondition(condition);
		const then = this.if.getIfTrue(condition);
		const otherwise = this.if.getIfFalse(condition);
		const isBoth = this.isInt(otherwise, 0);
		if (isBoth ? !when : when && this.isInt(then, 1)) {
			// The first that does not hold, or that does, goes there.
			this.jump(test, label, when, into);
			this.jump(isBoth ? then : otherwise, label, when, into);
			return;
		}
		const past = this.label();
		/** @type {ExpressionRef[]} */
		const steps = [];
		if (isBoth) {
			this.jump(test, past, false, steps);
			this.jump(then, label, true, steps);
		} else if (this.isInt(then, 1)) {
			this.jump(test, past, true, steps);
			this.jump(otherwise, label, false, steps);
		} else {
			const other = this.label();
			/** @type {ExpressionRef[]} */
			const first = [];
			this.jump(test, other, false, first);
			this.jump(then, label, when, first);
			first.push(module.br(past));
			steps.push(module.block(other, first, binaryen.none));
			this.jump(otherwise, label, when, steps);
		}
		into.push(module.block(past, steps, binaryen.none));
	}

	/**
	 * @param {ExpressionRef} expression an `if` whose condition is another's outcome
	 * @returns {ExpressionRef} the same without it
	 */
	thread(expression) {
		const { module, binaryen } = this;
		const { none, unreachable } = binaryen;
		const type = binaryen.getExpressionType(expression);
		const then = this.if.getIfTrue(expression);
		const otherwise = this.if.getIfFalse(expression);
		const other = this.label();
		/** @type {ExpressionRef[]} */
		const steps = [];
		this.jump(this.if.getCondition(expression), other, false, steps);
		if (otherwise === 0) {
			steps.push(then);
			return module.block(other, steps, none);
		}
		const done = this.label();
		if (binaryen.getExpressionType(then) === unreachable) {
			steps.push(then);
		} else if (type === none) {
			steps.push(then, module.br(done));
		} else {
			steps.push(module.br(done, undefined, then));
		}
		return module.block(
			done,
			[module.block(other, steps, none), otherwise],
			type
		);
	}

	/**
	 * @param {ExpressionRef} expression an expression, `0` for none
	 * @returns {ExpressionRef} what takes its place
	 */
	visit(expression) {
		const { binaryen } = this;
		if (expression === 0) return 0;
		const id = binaryen.getExpressionId(expression);
		if (id === binaryen.PopId) this.pops++;
		const parts = this.parts.get(id);
		if (parts === undefined) return expression;
		const { accessors, single, list } = parts;
		const before = this.pops;
		let isPopped = false;
		for (const name of single) {
			const part = accessors[`get${name}`](expression);
			const next = this.visit(part);
			if (next !== part) accessors[`set${name}`](expression, next);
			if (name === "Condition") isPopped = this.pops !== before;
		}
		if (list !== undefined) {
			const count = accessors[`getNum${list[0]}`](expression);
			for (let i = 0; i < count; i++) {
				const part = accessors[`get${list[1]}At`](expression, i);
				const next = this.visit(part);
				if (next !== part) accessors[`set${list[1]}At`](expression, i, next);
			}
		}
		return id === binaryen.IfId &&
			!isPopped &&
			this.isThreaded(this.if.getCondition(expression))
			? this.thread(expression)
			: expression;
	}
}

/**
 * Makes branches of a module's conditions that are conditions themselves.
 * @param {BinaryenModule} module the module, optimized already
 * @param {Binaryen} binaryen Binaryen
 * @returns {void}
 */
const threadBranches = (module, binaryen) => {
	const threader = new BranchThreader(module, binaryen);
	const { Function: accessors } =
		/** @type {{ Function: { setBody: (func: number, body: ExpressionRef) => void } }} */ (
			/** @type {unknown} */ (binaryen)
		);
	const count = module.getNumFunctions();
	for (let i = 0; i < count; i++) {
		const added = module.getFunctionByIndex(i);
		const { body, module: imported } = binaryen.getFunctionInfo(added);
		if (imported) continue;
		const next = threader.visit(body);
		if (next !== body) accessors.setBody(added, next);
	}
};

module.exports = { threadBranches };
