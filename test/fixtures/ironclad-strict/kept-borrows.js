"use strict";

// `Borrowed<T, "a">` kept by a constructor is Rust's `struct Parser<'a> { hooks:
// &'a Hooks }`: the instance borrows it for as long as it is used.

// call: counted(3)
// call: writtenAfter(2)
// call: twice(3)
// call: throughParameter(4)
// call: ofField(2)
// call: looped(3)
// call: inherited(2)
// call: lentBack(3)
// call: withCell(2)
// call: ofThis(2)
// call: ofStatic(1)
// call: aliased(2)

/** @import { Borrowed, i32, Mutable, RefCell } from "../../../tooling/ironclad/ironclad" */

class Item {
	/**
	 * @param {i32} id its id
	 */
	constructor(id) {
		/** @type {i32} */
		this.id = id;
		/** @type {i32[]} */
		this.sizes = [id, id * 2];
	}
}

class Hooks {
	/**
	 * @param {i32} count how many
	 */
	constructor(count) {
		/** @type {Item[]} */
		this.items = [];
		for (let i = 0; i < count; i++) this.items.push(new Item(i + 1));
		/** @type {RefCell<i32[]>} */
		this.seen = [];
	}
}

class Parser {
	/**
	 * @param {Borrowed<Hooks, "a">} hooks kept while the parser is used
	 * @param {i32} at where it starts
	 */
	constructor(hooks, at) {
		this.hooks = hooks;
		/** @type {i32} */
		this.at = at;
	}

	/**
	 * @returns {i32} the sum of the ids from where it starts
	 */
	sum() {
		let sum = 0;
		for (let i = this.at; i < this.hooks.items.length; i++) {
			sum += this.hooks.items[i].id;
		}
		return sum;
	}

	/**
	 * @returns {Borrowed<Item>} the first item
	 */
	first() {
		return this.hooks.items[0];
	}

	/**
	 * @param {i32} value what to note
	 * @returns {i32} how many are noted
	 */
	note(value) {
		this.at++;
		this.hooks.seen.push(value);
		return this.hooks.seen.length;
	}
}

class Inner extends Parser {
	/**
	 * @param {Borrowed<Hooks, "a">} hooks kept while the parser is used
	 */
	constructor(hooks) {
		super(hooks, 1);
		/** @type {i32} */
		this.depth = hooks.items.length;
	}
}

const SHARED = new Hooks(2);

/**
 * @param {i32} count how many
 * @returns {i32} a sum
 */
const counted = (count) => {
	const hooks = new Hooks(count);
	const parser = new Parser(hooks, 0);
	return parser.sum() * 10 + hooks.items.length;
};

/**
 * @param {i32} count how many
 * @returns {i32} what is there once written past the parser's last use
 */
const writtenAfter = (count) => {
	/** @type {Mutable<Hooks>} */
	const hooks = new Hooks(count);
	const parser = new Parser(hooks, 0);
	const sum = parser.sum();
	hooks.items.push(new Item(9));
	hooks.items = [];
	return sum * 10 + hooks.items.length;
};

/**
 * @param {i32} count how many
 * @returns {i32} what two parsers of the same hooks give
 */
const twice = (count) => {
	const hooks = new Hooks(count);
	const first = new Parser(hooks, 0);
	/** @type {Mutable<Parser>} */
	const second = new Parser(hooks, 1);
	second.at = 2;
	return first.sum() * 100 + second.sum();
};

/**
 * @param {Borrowed<Hooks>} hooks some hooks
 * @returns {i32} a sum
 */
const parse = (hooks) => {
	const parser = new Parser(hooks, 0);
	return parser.sum();
};

/**
 * @param {i32} count how many
 * @returns {i32} what a parser of a parameter gives
 */
const throughParameter = (count) => parse(new Hooks(count)) + 1;

class Holder {
	/**
	 * @param {i32} count how many
	 */
	constructor(count) {
		/** @type {Hooks} */
		this.hooks = new Hooks(count);
		/** @type {i32} */
		this.runs = 0;
	}

	/**
	 * @returns {i32} what a parser of its own hooks gives
	 */
	parse() {
		const parser = new Parser(this.hooks, 0);
		this.runs++;
		return parser.sum() + this.runs;
	}
}

/**
 * @param {i32} count how many
 * @returns {i32} what a parser of a field gives
 */
const ofField = (count) => {
	/** @type {Mutable<Holder>} */
	const holder = new Holder(count);
	const parser = new Parser(holder.hooks, 0);
	holder.runs = 7;
	const sum = parser.sum();
	holder.hooks = new Hooks(1);
	return sum * 10 + holder.hooks.items.length;
};

/**
 * @param {i32} count how many
 * @returns {i32} what a parser made each turn gives, its hooks written between
 */
const looped = (count) => {
	/** @type {Mutable<Hooks>} */
	const hooks = new Hooks(1);
	let sum = 0;
	for (let i = 0; i < count; i++) {
		const parser = new Parser(hooks, 0);
		sum += parser.sum();
		hooks.items.push(new Item(i));
	}
	return sum;
};

/**
 * @param {i32} count how many
 * @returns {i32} what a subclass gives
 */
const inherited = (count) => {
	const hooks = new Hooks(count);
	const inner = new Inner(hooks);
	return inner.sum() * 10 + inner.depth;
};

/**
 * @param {i32} count how many
 * @returns {i32} what the parser lends back holds
 */
const lentBack = (count) => {
	/** @type {Mutable<Hooks>} */
	const hooks = new Hooks(count);
	const parser = new Parser(hooks, 0);
	const item = parser.first();
	const kept = parser.hooks;
	const sum = item.sizes[1] + kept.items.length;
	hooks.items = [];
	return sum;
};

/**
 * @param {i32} count how many
 * @returns {i32} what a parser writes in a cell of what it borrows
 */
const withCell = (count) => {
	const hooks = new Hooks(count);
	/** @type {Mutable<Parser>} */
	const parser = new Parser(hooks, 0);
	let noted = 0;
	for (let i = 0; i < count; i++) noted += parser.note(i);
	return noted * 10 + hooks.seen.length + parser.at;
};

/**
 * @param {i32} count how many
 * @returns {i32} what a method's parser of `this` gives
 */
const ofThis = (count) => {
	/** @type {Mutable<Holder>} */
	const holder = new Holder(count);
	return holder.parse() * 10 + holder.parse();
};

/**
 * @param {i32} at where to start
 * @returns {i32} what a parser of a static gives
 */
const ofStatic = (at) => {
	const parser = new Parser(SHARED, at);
	return parser.sum();
};

/**
 * @param {i32} count how many
 * @returns {i32} what a parser of a borrow gives
 */
const aliased = (count) => {
	/** @type {Mutable<Holder>} */
	const holder = new Holder(count);
	const { hooks } = holder;
	const parser = new Parser(hooks, 0);
	const sum = parser.sum();
	holder.hooks = new Hooks(3);
	return sum + holder.hooks.items.length;
};

module.exports = {
	aliased,
	counted,
	inherited,
	lentBack,
	looped,
	ofField,
	ofStatic,
	ofThis,
	throughParameter,
	twice,
	withCell,
	writtenAfter
};
