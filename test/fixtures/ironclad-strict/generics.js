"use strict";

// A generic function, class or typedef is compiled as one copy for each set of
// types it is used with, as Rust compiles one.

// call: firsts()
// call: folded()
// call: passed()
// call: stacks()
// call: pooled(3)
// call: trees()
// call: named()
// call: containers()
// call: kinds()
// call: absent(true)
// call: absent(false)
// call: tuples()
// call: entries()
// call: older()
// call: tested()
// call: defaulted()
// call: failing(true)
// call: failing(false)

/**
 * @template T
 * @param {Borrowed<T[]>} list a list
 * @returns {T | undefined} its first item
 */
const first = (list) => (list.length > 0 ? list[0] : undefined);

/** @returns {string} the first of three lists */
const firsts = () => {
	/** @type {string[]} */
	const none = [];
	const number = first([1.5, 2]);
	const text = first(["a", "b"]);
	const flag = first([true]);
	return `${number}${text}${flag}${first(none) === undefined}`;
};

/**
 * @template T, R
 * @param {Borrowed<T[]>} list a list
 * @param {R} start what it starts from
 * @param {(sum: R, item: T) => R} fn what adds an item
 * @returns {R} each item added
 */
const fold = (list, start, fn) => {
	/** @type {Mutable<R>} */
	let sum = start;
	for (const item of list) sum = fn(sum, item);
	return sum;
};

/** @returns {string} a number, a text and one that captures */
const folded = () => {
	const by = 3;
	const sum = fold([1, 2, 3], 0, (total, item) => total + item * by);
	const text = fold([1, 2, 3], "", (total, item) => `${total}${item}`);
	return `${sum}${text}${fold(["ab", "c"], 0, (total, item) => total + item.length)}`;
};

/**
 * @template T
 * @param {T} value what it takes
 * @returns {T} it
 */
const identity = (value) => value;

const same = identity;

/**
 * @template T, R
 * @param {T} value what the function takes
 * @param {(value: T) => R} fn a function
 * @returns {R} what it gives
 */
const pipe = (value, fn) => fn(value);

/**
 * @param {number} value a number
 * @returns {number} twice that
 */
const double = (value) => value * 2;

/** @returns {number} what functions passed by name give */
const passed = () =>
	pipe(4, double) +
	pipe(2, identity) +
	same([1, 2].map(identity)).length +
	pipe(
		pipe(4, (value) => value + 1),
		(value) => `<${value}>`
	).length;

/** @template T */
class Stack {
	constructor() {
		/** @type {T[]} */
		this.items = [];
	}

	/**
	 * @param {T} item an item
	 * @returns {void}
	 */
	push(item) {
		this.items.push(item);
	}

	/** @returns {T | undefined} the last item, moved out */
	pop() {
		return this.items.length === 0 ? undefined : this.items.pop();
	}

	/** @returns {number} how many there are */
	get size() {
		return this.items.length;
	}
}

/** @returns {number} what a stack of each kind holds */
const stacks = () => {
	/** @type {Mutable<Stack<number>>} */
	const numbers = new Stack();
	numbers.push(1.5);
	numbers.push(2);
	/** @type {Mutable<Stack<string>>} */
	const texts = new Stack();
	texts.push(`a${numbers.size}`);
	/** @type {Mutable<Stack<number[]>>} */
	const lists = new Stack();
	lists.push([1, 2, 3]);
	lists.push([4]);
	const number = numbers.pop();
	const text = texts.pop();
	const list = lists.pop();
	return (
		(number === undefined ? 0 : number) +
		(text === undefined ? 0 : text.length) * 10 +
		(list === undefined ? 0 : list.length) * 100 +
		lists.size * 1000
	);
};

class Item {
	/**
	 * @param {number} id its id
	 */
	constructor(id) {
		/** @type {number} */
		this.id = id;
		/** @type {number[]} */
		this.marks = [id];
	}
}

/** @template T */
class Pool {
	/**
	 * @param {(id: number) => T} make what makes one
	 */
	constructor(make) {
		/** @type {Stack<T>} */
		this.free = new Stack();
		/** @type {(id: number) => T} */
		this.make = make;
	}

	/**
	 * @param {number} id the id of a new one
	 * @returns {T} one that is free, or a new one
	 */
	take(id) {
		const found = this.free.pop();
		return found === undefined ? this.make(id) : found;
	}

	/**
	 * @param {T} item one that is free again
	 * @returns {void}
	 */
	give(item) {
		this.free.push(item);
	}
}

/**
 * @param {number} id its id
 * @returns {Item} an item
 */
const makeItem = (id) => new Item(id);

/**
 * @param {number} count how many to take
 * @returns {number} the ids taken, added up
 */
const pooled = (count) => {
	/** @type {Mutable<Pool<Item>>} */
	const pool = new Pool(makeItem);
	let sum = 0;
	for (let i = 0; i < count; i++) {
		const one = pool.take(i);
		const other = pool.take(i + 10);
		sum += one.id * 100 + other.id + one.marks.length;
		pool.give(one);
		pool.give(other);
	}
	return sum;
};

/** @template T */
class Tree {
	/**
	 * @param {T} value what it holds
	 */
	constructor(value) {
		/** @type {T} */
		this.value = value;
		/** @type {Tree<T>[]} */
		this.children = [];
	}

	/**
	 * @param {Tree<T>} child a child
	 * @returns {void}
	 */
	add(child) {
		this.children.push(child);
	}

	/**
	 * @param {(value: T) => number} fn what counts one
	 * @returns {number} every one counted
	 */
	count(fn) {
		let total = fn(this.value);
		for (const child of this.children) total += child.count(fn);
		return total;
	}
}

/** @returns {number} the length of each text in a tree */
const trees = () => {
	/** @type {Mutable<Tree<string>>} */
	const root = new Tree("a");
	/** @type {Mutable<Tree<string>>} */
	const child = new Tree("bc");
	child.add(new Tree("def"));
	root.add(child);
	return root.count((text) => text.length);
};

/** @template T */
class Box {
	/**
	 * @param {T} value what it holds
	 */
	constructor(value) {
		/** @type {T} */
		this.value = value;
	}

	/** @returns {T} that, copied or lent */
	get() {
		return this.value;
	}

	/**
	 * @param {T} value another
	 * @returns {void}
	 */
	set(value) {
		this.value = value;
	}
}

/**
 * @template T
 * @extends {Box<T>}
 */
class Named extends Box {
	/**
	 * @param {T} value what it holds
	 * @param {string} name its name
	 */
	constructor(value, name) {
		super(value);
		/** @type {string} */
		this.name = name;
	}
}

/** @extends {Box<string>} */
class Word extends Box {
	/** @returns {number} how long it is */
	length() {
		return this.value.length;
	}
}

/**
 * @template T
 * @param {T} value what to hold
 * @returns {Box<T>} it, in a box
 */
const boxed = (value) => new Box(value);

/** @returns {string} what classes extending a copy give */
const named = () => {
	/** @type {Mutable<Named<number[]>>} */
	const list = new Named([1], "list");
	list.set([1, 2]);
	list.set([1, 2, 3]);
	const word = new Word("word");
	const nested = boxed(boxed(7));
	return `${list.name}${list.get().length}${word.length()}${word.get()}${nested.get().get()}`;
};

/**
 * @template T
 * @param {Iterable<T>} items some items
 * @returns {number} how many
 */
const count = (items) => {
	let total = 0;
	for (const _ of items) total++;
	return total;
};

/**
 * @template T
 * @param {ArrayLike<T>} one a list
 * @param {ArrayLike<T>} other another
 * @returns {boolean} whether they hold the same
 */
const equals = (one, other) => {
	if (one.length !== other.length) return false;
	for (let i = 0; i < one.length; i++) {
		if (one[i] !== other[i]) return false;
	}
	return true;
};

/**
 * @template K, V
 * @param {MutablyBorrowed<Map<K, V>>} map a map
 * @param {K} key a key
 * @param {() => V} make what makes its value
 * @returns {V} the value it has, made where it had none
 */
const getOrInsert = (map, key, make) => {
	const value = map.get(key);
	if (value !== undefined) return value;
	const made = make();
	map.set(key, made);
	return made;
};

/** @returns {string} what each kind of container gives */
const containers = () => {
	/** @type {Mutable<Map<string, number>>} */
	const map = new Map();
	const made = getOrInsert(map, "a", () => 5);
	const found = getOrInsert(map, "a", () => 6);
	return `${made}${found}${map.size}${count([1, 2])}${count(new Set(["a"]))}${equals(
		[1, 2],
		[1, 2]
	)}${equals(["a"], ["b"])}`;
};

/**
 * @template T
 * @param {T} value a value
 * @returns {string} what it is, decided in each copy
 */
const kind = (value) => {
	if (typeof value === "string") return `s${value.length}`;
	if (typeof value === "number") return `n${value + 1}`;
	return "other";
};

/** @returns {string} the kind of four values */
const kinds = () => `${kind("abc")}${kind(1)}${kind(true)}${kind([1])}`;

/**
 * @template T
 * @param {boolean} isFirst which
 * @param {T} one a value
 * @param {T} other another
 * @returns {T} that one
 */
const pick = (isFirst, one, other) => (isFirst ? one : other);

/**
 * @param {boolean} isFirst which
 * @returns {number} a number that may be absent, or one there is
 */
const absent = (isFirst) => {
	/** @type {number | undefined} */
	const none = isFirst ? undefined : 4;
	const picked = pick(isFirst, none, 5);
	return (picked === undefined ? -1 : picked) * pick(false, [1], [2, 3]).length;
};

/**
 * @template A, B
 * @param {A} one a value
 * @param {B} other another
 * @returns {[A, B]} both
 */
const pair = (one, other) => [one, other];

/**
 * @template A, B
 * @param {[A, B]} given both
 * @returns {[B, A]} the other way round
 */
const swap = ([one, other]) => [other, one];

/** @returns {string} a pair, swapped */
const tuples = () => {
	const [number, text] = swap(pair("x", 2));
	return `${number}${text}`;
};

/**
 * @template T
 * @typedef {object} Entry
 * @property {string} key its key
 * @property {T} value its value
 */

/**
 * @template A, B
 * @typedef {(value: A) => B} Mapping
 */

/**
 * @template T
 * @param {Borrowed<Entry<T>[]>} list entries
 * @param {string} key a key
 * @param {T} otherwise what it gives where there is none
 * @returns {T} its value
 */
const read = (list, key, otherwise) => {
	for (const entry of list) if (entry.key === key) return entry.value;
	return otherwise;
};

/**
 * @template T, R
 * @param {Borrowed<Entry<T>>} entry an entry
 * @param {Mapping<T, R>} fn what gives its new value
 * @returns {Entry<R>} another
 */
const mapEntry = (entry, fn) => ({ key: entry.key, value: fn(entry.value) });

/** @returns {string} what entries of numbers and of texts give */
const entries = () => {
	/** @type {Entry<number>[]} */
	const numbers = [
		{ key: "a", value: 1 },
		{ key: "b", value: 2 }
	];
	const text = mapEntry(numbers[1], (value) => `<${value}>`);
	return `${read(numbers, "b", 0)}${read(numbers, "c", 9)}${text.value}`;
};

class Animal {
	/**
	 * @param {number} age its age
	 */
	constructor(age) {
		/** @type {number} */
		this.age = age;
	}
}

class Dog extends Animal {
	/**
	 * @param {number} age its age
	 * @param {string} name its name
	 */
	constructor(age, name) {
		super(age);
		/** @type {string} */
		this.name = name;
	}
}

/**
 * @template {Animal} T
 * @param {T} one an animal
 * @param {T} other another
 * @returns {T} the older one, still what it was given as
 */
const olderOf = (one, other) => (one.age > other.age ? one : other);

/**
 * @template {{ length: number }} T
 * @param {Borrowed<T>} value something with a length
 * @returns {number} its length
 */
const lengthOf = (value) => value.length;

/** @returns {string} what templates with bounds give */
const older = () =>
	`${olderOf(new Dog(3, "a"), new Dog(5, "b")).name}${
		olderOf(new Animal(3), new Dog(2, "c")).age
	}${lengthOf("abc")}${lengthOf([1])}`;

class None {
	constructor() {
		/** @type {number} */
		this.reason = 7;
	}
}

/**
 * @param {Borrowed<Box<string> | None>} given a box, or nothing
 * @returns {number} what it holds, or why not
 */
const unboxed = (given) =>
	given instanceof Box ? given.value.length : given.reason;

/** @returns {number} each side of a union */
const tested = () => unboxed(new Box("abc")) * 10 + unboxed(new None());

/** @template [T=string] */
class Bag {
	constructor() {
		/** @type {T[]} */
		this.items = [];
	}

	/**
	 * @param {T} item an item
	 * @returns {number} how many there are
	 */
	add(item) {
		return this.items.push(item);
	}
}

/** @returns {number} what a bag of numbers, and one of its default, hold */
const defaulted = () => {
	/** @type {Mutable<Bag<number>>} */
	const numbers = new Bag();
	/** @type {Mutable<Bag>} */
	const texts = new Bag();
	numbers.add(1);
	return texts.add("a") + numbers.add(4) * 10;
};

/**
 * @template T
 * @param {T} value a value, taken
 * @param {boolean} fails whether it throws
 * @returns {T} it
 */
const checked = (value, fails) => {
	if (fails) throw new Error("failed");
	return value;
};

/**
 * @param {boolean} fails whether it throws
 * @returns {number} what it took, let go of either way
 */
const failing = (fails) => {
	try {
		return checked([1, 2, 3], fails).length + checked("ab", fails).length;
	} catch (_err) {
		return -1;
	}
};

module.exports = {
	absent,
	containers,
	defaulted,
	entries,
	failing,
	first,
	firsts,
	folded,
	kinds,
	named,
	older,
	passed,
	pooled,
	stacks,
	tested,
	trees,
	tuples
};
