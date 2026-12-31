"use strict";

// `RefCell<T>`: a field or a module's variable written through a shared borrow,
// by a built-in method and replaced whole, as Rust's `borrow_mut()`.

// call: met(4)
// call: replaced(3)
// call: grouped("a,b,a")
// call: cached(3)
// call: cached(5)
// call: nested(3)
// call: visited(4)
// call: recorded("x")
// call: replacedState(2)
// call: taken(3)
// call: lentOut(3)
// call: written(3)
// call: inherited(2)
// call: borrowedMutably(5)
// call: shifted(4)
// call: sorted("c,a,b")
// call: destructured(2)
// call: listed("a,b,a")
// call: remembered(3)

/** @import { Borrowed, i32, Mutable, MutablyBorrowed, RefCell } from "../../../tooling/ironclad/ironclad" */

/**
 * @typedef {object} Log
 * @property {RefCell<string[]>} lines what was said
 * @property {string} name its name
 */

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

class Scope {
	constructor() {
		/** @type {RefCell<i32[]>} */
		this.seen = [];
		/** @type {RefCell<Map<string, i32>>} */
		this.counts = new Map();
		/** @type {RefCell<Set<i32>>} */
		this.met = new Set();
		/** @type {RefCell<Item[]>} */
		this.items = [];
		/** @type {i32} */
		this.size = 0;
	}

	/**
	 * @param {i32} id what was met
	 * @returns {boolean} whether it was met before
	 */
	meet(id) {
		if (this.met.has(id)) return true;
		this.met.add(id);
		this.seen.push(id + this.seen.length);
		return false;
	}

	/**
	 * @returns {i32} the sum of what was met
	 */
	sum() {
		let sum = 0;
		for (const id of this.seen) sum += id;
		return sum;
	}
}

class Inner extends Scope {
	/**
	 * @param {i32} id what to note
	 * @returns {i32} how many are noted
	 */
	note(id) {
		this.seen.push(id);
		return this.seen.length;
	}
}

/** @type {RefCell<Map<i32, i32>>} */
const CACHE = new Map();
/** @type {RefCell<i32[]>} */
let current = [];

/**
 * @param {i32} count how many
 * @returns {i32} the sum of what a borrowed scope met
 */
const met = (count) => {
	const scope = new Scope();
	let again = 0;
	for (let i = 0; i < count; i++) {
		if (scope.meet(i)) again++;
		if (scope.meet(i >> 1)) again++;
	}
	return scope.sum() * 100 + again;
};

/**
 * @param {Borrowed<Scope>} scope only read, but for its cells
 * @param {i32} count how many
 * @returns {void}
 */
const refill = (scope, count) => {
	/** @type {Mutable<i32[]>} */
	const next = [];
	for (let i = 0; i < count; i++) next.push(scope.seen.length + i);
	scope.seen = next;
};

/**
 * @param {i32} count how many
 * @returns {i32} what is there once replaced twice
 */
const replaced = (count) => {
	const scope = new Scope();
	refill(scope, count);
	const before = scope.seen;
	const first = before[0] + before.length;
	refill(scope, count + 1);
	return scope.sum() * 10 + first;
};

/**
 * @param {string} text words, by commas
 * @returns {string} how often each comes
 */
const grouped = (text) => {
	const scope = new Scope();
	for (const word of text.split(",")) {
		const known = scope.counts.get(word);
		scope.counts.set(word, known === undefined ? 1 : known + 1);
	}
	let out = "";
	for (const word of [...scope.counts.keys()]) {
		out += `${word}${String(scope.counts.get(word))}`;
	}
	return out;
};

/**
 * @param {i32} key a key
 * @returns {i32} its square, kept
 */
const square = (key) => {
	const known = CACHE.get(key);
	if (known !== undefined) return known;
	const made = key * key;
	CACHE.set(key, made);
	return made;
};

/**
 * @param {i32} key a key
 * @returns {i32} squares, and how many are kept
 */
const cached = (key) => {
	const sum = square(key) + square(key);
	const count = CACHE.size;
	CACHE.clear();
	return sum * 10 + count;
};

/**
 * @param {i32} count how many
 * @returns {i32} what owned items a cell holds say
 */
const nested = (count) => {
	const scope = new Scope();
	for (let i = 0; i < count; i++) scope.items.push(new Item(i));
	scope.items[0].sizes.push(7);
	scope.items[0].id = 5;
	let sum = scope.items[0].id;
	for (const item of scope.items) {
		for (const size of item.sizes) sum += size;
	}
	scope.items.pop();
	return sum * 10 + scope.items.length;
};

/**
 * @param {Borrowed<Scope>} scope what is met
 * @param {i32} at where
 * @returns {i32} how deep it went
 */
const visit = (scope, at) => {
	if (at === 0) return scope.seen.length;
	scope.seen.push(at);
	const deeper = visit(scope, at - 1);
	scope.seen.pop();
	return deeper + scope.seen.length;
};

/**
 * @param {i32} count how deep
 * @returns {i32} a number
 */
const visited = (count) => visit(new Scope(), count);

/**
 * @param {Borrowed<Log>} log where to
 * @param {string} line what is said
 * @returns {void}
 */
const say = (log, line) => {
	log.lines.push(`${log.name}: ${line}`);
	if (log.lines.length > 2) log.lines = [line];
};

/**
 * @param {string} text a text
 * @returns {string} what a record keeps
 */
const recorded = (text) => {
	/** @type {Log} */
	const log = { lines: [], name: text };
	say(log, "one");
	say(log, "two");
	const two = log.lines.join();
	say(log, "three");
	return `${two} ${log.lines.join()}`;
};

/**
 * @param {i32} count how many
 * @returns {i32} what the module's variable holds
 */
const replacedState = (count) => {
	current = [count];
	for (let i = 0; i < count; i++) current.push(i);
	const held = current.length;
	current = [];
	return held;
};

/**
 * @param {i32} count how many
 * @returns {i32} what was taken, and what is left
 */
const taken = (count) => {
	const scope = new Scope();
	for (let i = 0; i < count; i++) scope.items.push(new Item(i));
	const items = scope.items;
	scope.items = [];
	let sum = scope.items.length;
	for (const item of items) sum += item.sizes[1];
	return sum;
};

/**
 * @param {MutablyBorrowed<i32[]>} list a list
 * @param {i32} by how much
 * @returns {i32} how many it has
 */
const grow = (list, by) => {
	for (let i = 0; i < by; i++) list.push(i);
	return list.length;
};

/**
 * @param {i32} count how many
 * @returns {i32} what a function a cell is lent to left there
 */
const lentOut = (count) => {
	const scope = new Scope();
	const size = grow(scope.seen, count);
	return size * 100 + grow(scope.seen, scope.size) + scope.sum();
};

/**
 * @param {i32} count how many
 * @returns {i32} what items written in place hold
 */
const written = (count) => {
	const scope = new Scope();
	for (let i = 0; i < count; i++) scope.seen.push(i);
	for (let i = 0; i < count; i++) scope.seen[i] += scope.seen[0] + 1;
	return scope.sum();
};

/**
 * @param {i32} id what to note
 * @returns {i32} a number
 */
const inherited = (id) => {
	const inner = new Inner();
	inner.note(id);
	refill(inner, 3);
	return inner.note(id) * 10 + inner.sum();
};

/**
 * @param {i32} count how many
 * @returns {i32} a number
 */
const borrowedMutably = (count) => {
	const scope = new Scope();
	/** @type {MutablyBorrowed<i32[]>} */
	const seen = scope.seen;
	for (let i = 0; i < count; i++) seen.push(i);
	const last = seen.pop();
	scope.seen.push(last === undefined ? 0 : last * 2);
	return scope.sum();
};

/**
 * @param {i32} count how many
 * @returns {i32} what a queue gives, items made while it empties
 */
const shifted = (count) => {
	const scope = new Scope();
	scope.seen.push(count);
	let sum = 0;
	while (scope.seen.length > 0) {
		const next = scope.seen.shift();
		if (next === undefined) break;
		sum += next;
		if (next > 1) scope.seen.push(next - 1, next >> 1);
	}
	return sum;
};

/**
 * @param {string} text words, by commas
 * @returns {string} them sorted in a cell
 */
const sorted = (text) => {
	/** @type {Log} */
	const log = { lines: text.split(","), name: "sorted" };
	log.lines.sort();
	log.lines.reverse();
	return log.lines.join("");
};

/**
 * @param {i32} count how many
 * @returns {i32} what a pattern takes from a cell
 */
const destructured = (count) => {
	const scope = new Scope();
	refill(scope, count);
	const { seen, size } = scope;
	const sum = seen.length + size;
	refill(scope, count + 2);
	return sum * 10 + scope.seen.length;
};

/**
 * @param {Borrowed<Map<string, i32[]>>} map a map
 * @returns {string} what it holds
 */
const shown = (map) => {
	let out = "";
	for (const key of [...map.keys()]) {
		const list = map.get(key);
		if (list !== undefined) {
			out += key;
			for (const at of list) out += String(at);
		}
	}
	return out;
};

class Places {
	constructor() {
		/** @type {RefCell<Map<string, i32[]>>} */
		this.byName = new Map();
	}

	/**
	 * @param {string} name a name
	 * @param {i32} at where it is
	 * @returns {void}
	 */
	add(name, at) {
		/** @type {MutablyBorrowed<i32[]> | undefined} */
		const list = this.byName.get(name);
		if (list === undefined) this.byName.set(name, [at]);
		else list.push(at);
	}

	/**
	 * @param {string} name a name
	 * @returns {i32} how many places it has, made one where it had none
	 */
	count(name) {
		const list = this.byName.get(name);
		if (list === undefined) {
			this.byName.set(name, [0]);
			return 1;
		}
		return list.length;
	}
}

class Lazy {
	/**
	 * @param {i32} size how many
	 */
	constructor(size) {
		/** @type {i32} */
		this.size = size;
		/** @type {RefCell<i32[] | null>} */
		this.made = null;
	}

	/**
	 * @returns {i32[]} the numbers, made on the first read
	 */
	get numbers() {
		if (this.made === null) this.made = [this.size, this.size * 2];
		return this.made;
	}
}

/**
 * @param {i32} size how many
 * @returns {i32} what a value made once gives, read again while it is borrowed
 */
const remembered = (size) => {
	const lazy = new Lazy(size);
	const first = lazy.numbers;
	const second = lazy.numbers;
	return first[0] * 10 + second[1];
};

/**
 * @param {string} text words, by commas
 * @returns {string} where each is
 */
const listed = (text) => {
	const places = new Places();
	let at = 0;
	for (const name of text.split(",")) places.add(name, at++);
	const count = places.count("a") * 10 + places.count("z");
	return `${shown(places.byName)} ${count}`;
};

module.exports = {
	borrowedMutably,
	cached,
	destructured,
	grouped,
	inherited,
	lentOut,
	listed,
	met,
	nested,
	recorded,
	remembered,
	replaced,
	replacedState,
	shifted,
	sorted,
	taken,
	visited,
	written
};
