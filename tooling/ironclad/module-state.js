/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Module state in a `let` that holds an object: a borrow of what it holds must
 * end before it is given another, as the old one is freed then. Rust's E0506,
 * checked over the whole program once every function is lowered. A borrow of what
 * a field holds is checked alike, against all that lets go of it or of its items.
 */

const syntax = require("../../lib/javascript/syntax");

const { Field, NodeType, Part } = syntax.parser;

/** @import { JavascriptPath } from "../../lib/javascript/syntax-parser.js" */

/** What a function's effects name giving module state another value as, before its global. */
const REPLACES = "replaces ";
/** What they name giving it its first value as, where a test before says it holds none. */
const FILLS = "fills ";

/** What they name writing what a `RefCell<T>` holds as, before `Class.field` or its global. */
const CHANGES = "changes ";
/** What follows a `RefCell<T>` borrowed as itself, `&RefCell<T>`, which only replacing it whole disturbs. */
const CELL_ITSELF = " itself";
/** What they name writing what a function lends back as, before its name. */
const CHANGES_LENT = "changes what is lent by ";
/** What they name borrowing what a `RefCell<T>` holds as. */
const BORROWS = "borrows ";
/** What they name writing what a parameter or local borrows mutably as. */
const MUTATES = "changes what is lent";

/** What they name letting go of what a class's field holds as, before its state. */
const FREES_PLACE = "frees what is ";
/** What a field's state starts with, `in Class.field`, or `in Class.field[]` for the items of a list there. */
const PLACE = "in ";
/** What they name a constructor giving a field of its new `this`, or a block's end dropping a local, as: only the function itself can have borrowed of it. */
const LETS_GO = "lets go of what is ";
/** What they name moving an owning local as, before its state. */
const MOVES = "moves ";
/** What an owning local's state starts with. */
const LOCAL = "of ";
/** What they name letting go of an item of a list no field is known of as, before the list's type. */
const FREES_ITEMS = "frees an item of ";

/**
 * A borrow of what module state holds, or of what a call lends back.
 * @typedef {object} StateLoan
 * @property {string | null} state the global it borrows from, `null` for what `lender` lends
 * @property {string | null} lender the function whose result it is
 * @property {string[]} events what the function holding it calls and writes, in order
 * @property {number} from where in them it starts
 * @property {number} to where it ends, the function's end while it is unknown
 * @property {string} owner the function holding it, by its name in the module
 * @property {string} file that function's file
 * @property {number} at where it is read
 * @property {boolean} mutable whether it is a `RefCell<T>`'s `borrow_mut()`, which no other borrow may meet
 * @property {number} borrowed where in the events a `RefCell<T>`'s borrow is noted, `-1` once it outlives what reads it
 * @property {number[]} skipped the events that are its own write
 * @property {boolean} isHanded whether it is an instance only given to a function value, which dynamic code keeps from being freed
 * @property {number} items how deep in what is lent the borrow reaches, 1 for an item of a list there
 */

/**
 * What a function may lend back of module state.
 * @typedef {object} StateReturns
 * @property {Set<string>} states the globals it lends from
 * @property {Set<string>} lenders the functions whose results it lends on
 */

/**
 * A store into module state a test found empty: it replaces nothing, unless what
 * runs between the test and the store gave it a value.
 * @typedef {object} StateFill
 * @property {string} state the global
 * @property {string[]} events what the function storing it calls and writes, in order
 * @property {number} from where in them the test is
 * @property {number} to where in them the store is
 */

/**
 * @typedef {object} StateProgram
 * @property {StateFill[]} fills each store into a state a test found empty
 * @property {StateLoan[]} loans every borrow of module state
 * @property {Map<string, StateReturns>} returns what each function lends back
 * @property {StateLoan[]} kept the borrows stored past their function
 * @property {Set<string>} owned the globals given something they own when code runs
 * @property {Set<string>} cells the `RefCell<T>` fields and globals, whose every borrow and write is checked
 * @property {(state: string) => { any: string[], own: string[] } | null} placeOf the events that let go of what a field's or local's state points at, anywhere and in the borrowing function itself, `null` for any other state
 * @property {(state: string, count: number) => string} itemsOfPlace a place's state, that many lists deeper in it
 * @property {(state: string) => boolean} isConfined whether what a state names is out of reach of a call the host makes back
 * @property {Map<string, string[]>} effects each function's calls and writes
 * @property {string[]} hosted the functions the host gives, which may call an export
 * @property {string[]} exported the functions the host may call
 * @property {string[]} dynamic the functions of dynamic files
 * @property {boolean=} isAlone whether no function of the host or a dynamic file calls back
 */

/**
 * @typedef {object} StateConflict
 * @property {string} state the global
 * @property {StateLoan} loan the borrow
 * @property {boolean} writes whether that writes what is borrowed, and does not only borrow it too
 * @property {number} event where in the loan's events the state is replaced, `-1` for a borrow kept past its function
 */

/**
 * @param {StateProgram} program what the program does with its module state
 * @returns {{ conflicts: StateConflict[], nested: Set<string>, writersOf: (conflict: StateConflict) => string[] }} each borrow a replacement ends, the globals only a call back from the host may replace under one, and the functions that end a borrow
 */
const checkModuleState = ({
	fills,
	loans,
	returns,
	kept,
	owned,
	cells,
	placeOf,
	itemsOfPlace,
	isConfined,
	effects,
	hosted: hostedNames,
	exported,
	dynamic,
	isAlone = false
}) => {
	const hosted = isAlone ? [] : hostedNames;
	/** @type {StateConflict[]} */
	const conflicts = [];
	/** @type {Set<string>} */
	const nested = new Set();
	/** @type {Map<string, Set<string>>} */
	const lent = new Map();
	/**
	 * @param {string} name a function
	 * @returns {Set<string>} the globals its result may borrow from
	 */
	const lentBy = (name) => {
		const known = lent.get(name);
		if (known !== undefined) return known;
		if (name.endsWith("[]")) {
			const items = new Set(
				[...lentBy(name.slice(0, -2))].map((state) => itemsOfPlace(state, 1))
			);
			lent.set(name, items);
			return items;
		}
		/** @type {Set<string>} */
		const states = new Set();
		lent.set(name, states);
		const seen = new Set([name]);
		for (const lender of seen) {
			if (lender.endsWith("[]")) {
				// An item of what that one lends back.
				for (const state of lentBy(lender)) states.add(state);
				continue;
			}
			const own = returns.get(lender);
			if (own === undefined) {
				// A dispatcher or a trampoline gives what it calls gives.
				for (const called of effects.get(lender) || []) seen.add(called);
				continue;
			}
			for (const state of own.states) states.add(state);
			for (const called of own.lenders) seen.add(called);
		}
		return states;
	};
	/** @type {Map<string, Set<string>>} */
	const callers = new Map();
	for (const [name, events] of effects) {
		if (isAlone && dynamic.includes(name)) continue;
		for (const event of events) {
			let from = callers.get(event);
			if (from === undefined) {
				from = new Set();
				callers.set(event, from);
			}
			from.add(name);
		}
	}
	/**
	 * @param {Set<string>} reaching what replaces a global, grown by all that calls it
	 * @param {string[]=} apart functions left out
	 * @returns {Set<string>} it
	 */
	const grown = (reaching, apart = []) => {
		for (const event of reaching) {
			for (const name of callers.get(event) || []) {
				if (!apart.includes(name)) reaching.add(name);
			}
		}
		return reaching;
	};
	// One whose test is stale as it stores replaces what was given meanwhile.
	for (let changed = true; changed;) {
		changed = false;
		for (const { state, events, from, to } of fills) {
			if (events[to] === REPLACES + state) continue;
			const reaching = grown(new Set([REPLACES + state, FILLS + state]));
			if (events.slice(from, to).every((event) => !reaching.has(event))) {
				continue;
			}
			changed = true;
			events[to] = REPLACES + state;
			for (const name of callers.get(FILLS + state) || []) {
				if (effects.get(name) !== events) continue;
				const replacing = callers.get(REPLACES + state) || new Set();
				callers.set(REPLACES + state, replacing.add(name));
			}
		}
	}
	// What writes a cell a function lends back, by the cell.
	/** @type {Map<string, string[]>} */
	const throughLent = new Map();
	for (const event of cells.size === 0 ? [] : callers.keys()) {
		if (!event.startsWith(CHANGES_LENT)) continue;
		for (const state of lentBy(event.slice(CHANGES_LENT.length))) {
			if (!cells.has(state)) continue;
			throughLent.set(state, [...(throughLent.get(state) || []), event]);
		}
	}
	/** @type {Map<string, { direct: Set<string>, hosted: Set<string>, borrowing: Set<string>, own: Set<string> }>} */
	const replacing = new Map();
	for (const state of new Set([...owned, ...cells])) {
		const direct = grown(
			new Set([
				REPLACES + state,
				...(cells.has(state) ? [CHANGES + state] : []),
				...(throughLent.get(state) || [])
			])
		);
		const borrowing = cells.has(state)
			? grown(new Set([BORROWS + state]))
			: new Set();
		// The host's functions may call any export, so replace what one does.
		const through = exported.some((name) => direct.has(name)) ? hosted : [];
		replacing.set(state, {
			direct,
			hosted:
				through.length === 0 ? direct : grown(new Set([...direct, ...through])),
			borrowing,
			own: new Set()
		});
	}
	/**
	 * @param {string} state a state
	 * @param {boolean} isHanded whether dynamic code keeps what is borrowed from being freed
	 * @returns {{ direct: Set<string>, hosted: Set<string>, borrowing: Set<string>, own: Set<string> } | undefined} what replaces it, a field's found once a borrow of it is met
	 */
	const replacedBy = (state, isHanded) => {
		const key = isHanded ? `handed ${state}` : state;
		const known = replacing.get(key);
		if (known !== undefined) return known;
		const freeing = placeOf(state);
		if (freeing === null) return undefined;
		// A dynamic file's function calls back what is exported, out of reach of
		// an instance nothing but the calls under way holds.
		const isApart = isHanded || isConfined(state);
		const direct = grown(new Set(freeing.any), isApart ? dynamic : []);
		const through =
			!isApart && exported.some((name) => direct.has(name)) ? hosted : [];
		const found = {
			direct,
			hosted:
				through.length === 0 ? direct : grown(new Set([...direct, ...through])),
			borrowing: new Set(),
			own: new Set(freeing.own)
		};
		replacing.set(key, found);
		return found;
	};
	for (const loan of loans) {
		const states =
			loan.state === null
				? [...lentBy(/** @type {string} */ (loan.lender))].map((state) =>
						itemsOfPlace(state, loan.items)
					)
				: [itemsOfPlace(loan.state, loan.items)];
		for (const state of states) {
			const found = replacedBy(state, loan.isHanded);
			if (found === undefined) continue;
			for (let i = loan.from; i < Math.min(loan.to, loan.events.length); i++) {
				if (loan.skipped.includes(i)) continue;
				if (
					found.direct.has(loan.events[i]) ||
					found.own.has(loan.events[i]) ||
					(loan.mutable && found.borrowing.has(loan.events[i])) ||
					(!owned.has(state) && found.hosted.has(loan.events[i]))
				) {
					const writes =
						found.direct.has(loan.events[i]) ||
						!found.borrowing.has(loan.events[i]);
					conflicts.push({ state, loan, event: i, writes });
					break;
				}
				if (found.hosted.has(loan.events[i])) nested.add(state);
			}
		}
	}
	for (const loan of kept) {
		const states =
			loan.state === null
				? lentBy(/** @type {string} */ (loan.lender))
				: [loan.state];
		for (const state of states) {
			if (
				(owned.has(state) && callers.has(REPLACES + state)) ||
				(cells.has(state) &&
					(callers.has(REPLACES + state) ||
						callers.has(CHANGES + state) ||
						throughLent.has(state)))
			) {
				conflicts.push({ state, loan, event: -1, writes: true });
			}
		}
	}
	return {
		conflicts,
		nested,
		writersOf: ({ state, loan }) => {
			const found = replacedBy(state, loan.isHanded);
			return found === undefined
				? []
				: [...found.direct, ...(loan.mutable ? found.borrowing : [])];
		}
	};
};

/**
 * Finds each store into module state that a test before it found empty,
 * `if (table === null) table = make();`: it frees nothing, as Rust's
 * `OnceCell::get_or_init` replaces nothing.
 * @param {JavascriptPath} site the path
 * @param {number} fn a function
 * @param {(name: string) => boolean} isState whether a name is module state holding an object
 * @returns {Map<number, number>} where each such store's value starts, with where its test does
 */
const filledStates = (site, fn, isState) => {
	/** @type {Map<number, number>} */
	const found = new Map();
	/**
	 * @param {number} node an expression
	 * @returns {boolean} whether it is `undefined` or `null`
	 */
	const isNothing = (node) =>
		(site.type(node) === NodeType.Identifier &&
			site.name(node) === "undefined") ||
		(site.type(node) === NodeType.Literal && site.value(node) === null);
	/**
	 * @param {number} test a condition
	 * @param {boolean} truth what it gave
	 * @param {Map<string, number>} empty the states known empty, and where that was tested; those it tells are added
	 */
	const learn = (test, truth, empty) => {
		switch (site.type(test)) {
			case NodeType.ParenthesizedExpression:
				learn(site.field(0, Field.expression, test), truth, empty);
				break;
			case NodeType.Identifier:
				if (!truth && isState(site.name(test))) {
					empty.set(site.name(test), site.start(test));
				}
				break;
			case NodeType.UnaryExpression:
				if (site.textOf(Part.operator, test) === "!") {
					learn(site.field(0, Field.argument, test), !truth, empty);
				}
				break;
			case NodeType.LogicalExpression:
				// Both sides hold of a true `&&`, and neither of a false `||`.
				if (site.textOf(Part.operator, test) === (truth ? "&&" : "||")) {
					learn(site.field(0, Field.left, test), truth, empty);
					learn(site.field(0, Field.right, test), truth, empty);
				}
				break;
			case NodeType.BinaryExpression: {
				const operator = site.textOf(Part.operator, test);
				const left = site.field(0, Field.left, test);
				if (
					operator === (truth ? "===" : "!==") &&
					site.type(left) === NodeType.Identifier &&
					isState(site.name(left)) &&
					isNothing(site.field(0, Field.right, test))
				) {
					empty.set(site.name(left), site.start(test));
				}
				break;
			}
		}
	};
	/**
	 * @param {number} node a statement
	 * @returns {boolean} whether nothing after it runs
	 */
	const leaves = (node) => {
		switch (site.type(node)) {
			case NodeType.ReturnStatement:
			case NodeType.ThrowStatement:
			case NodeType.BreakStatement:
			case NodeType.ContinueStatement:
				return true;
			case NodeType.BlockStatement: {
				const count = site.fieldCount(Field.body, node);
				return count > 0 && leaves(site.field(count - 1, Field.body, node));
			}
			default:
				return false;
		}
	};
	/**
	 * @param {number} node a node
	 * @param {string} name a name
	 * @returns {boolean} whether something in it assigns to the name
	 */
	const assigns = (node, name) => {
		if (site.type(node) === NodeType.AssignmentExpression) {
			const left = site.field(0, Field.left, node);
			if (site.type(left) === NodeType.Identifier && site.name(left) === name) {
				return true;
			}
		}
		for (const child of site.children(node)) {
			if (assigns(child, name)) return true;
		}
		return false;
	};
	/**
	 * @param {Map<string, number>} empty the states known empty, cut to those both sides leave so
	 * @param {Map<string, number>} first those after one side
	 * @param {Map<string, number>} second those after the other
	 */
	const meet = (empty, first, second) => {
		empty.clear();
		for (const [name, at] of first) if (second.has(name)) empty.set(name, at);
	};
	/**
	 * @param {number} node a node
	 * @param {Map<string, number>} empty the states known empty as it starts, and once it ends
	 */
	const visit = (node, empty) => {
		if (node === 0) return;
		switch (site.type(node)) {
			case NodeType.AssignmentExpression: {
				const left = site.field(0, Field.left, node);
				const right = site.field(0, Field.right, node);
				visit(right, empty);
				if (site.type(left) !== NodeType.Identifier) {
					visit(left, empty);
					return;
				}
				const tested = empty.get(site.name(left));
				if (tested === undefined) return;
				found.set(site.start(right), tested);
				empty.delete(site.name(left));
				return;
			}
			case NodeType.IfStatement:
			case NodeType.ConditionalExpression: {
				const test = site.field(0, Field.test, node);
				const consequent = site.field(0, Field.consequent, node);
				const alternate = site.field(0, Field.alternate, node);
				visit(test, empty);
				const first = new Map(empty);
				learn(test, true, first);
				visit(consequent, first);
				const second = new Map(empty);
				learn(test, false, second);
				visit(alternate, second);
				if (leaves(consequent)) {
					meet(empty, second, second);
				} else if (alternate !== 0 && leaves(alternate)) {
					meet(empty, first, first);
				} else {
					meet(empty, first, second);
				}
				return;
			}
			case NodeType.LogicalExpression: {
				const left = site.field(0, Field.left, node);
				visit(left, empty);
				const inner = new Map(empty);
				learn(left, site.textOf(Part.operator, node) === "&&", inner);
				visit(site.field(0, Field.right, node), inner);
				meet(empty, empty.size === 0 ? empty : new Map(empty), inner);
				return;
			}
			case NodeType.BlockStatement:
			case NodeType.ExpressionStatement:
			case NodeType.VariableDeclaration:
			case NodeType.VariableDeclarator:
			case NodeType.ReturnStatement:
			case NodeType.ParenthesizedExpression:
			case NodeType.CallExpression:
			case NodeType.NewExpression:
			case NodeType.MemberExpression:
			case NodeType.BinaryExpression:
			case NodeType.UnaryExpression:
			case NodeType.Identifier:
			case NodeType.Literal:
				for (const child of site.children(node)) visit(child, empty);
				return;
			default:
				// A loop's turn, a handler or a closure may run with it given a value.
				for (const child of site.children(node)) visit(child, new Map());
				for (const name of empty.keys()) {
					if (assigns(node, name)) empty.delete(name);
				}
		}
	};
	visit(site.field(0, Field.body, fn), new Map());
	return found;
};

module.exports = {
	BORROWS,
	CELL_ITSELF,
	CHANGES,
	CHANGES_LENT,
	FILLS,
	FREES_ITEMS,
	FREES_PLACE,
	LETS_GO,
	LOCAL,
	MOVES,
	MUTATES,
	PLACE,
	REPLACES,
	checkModuleState,
	filledStates
};
