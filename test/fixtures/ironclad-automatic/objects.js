"use strict";

// Functions that read objects, arrays and collections: they stay dynamic, and
// what their types say is tried first.

const { Point, distance, firstSpace } = require("./files/points");

/**
 * What a tree keeps of each node, a column for each.
 */
class Tree {
	/**
	 * @param {number} size how many nodes it has room for
	 */
	constructor(size) {
		/** @type {Uint8Array} */
		this.types = new Uint8Array(size);
		/** @type {Int8Array} */
		this.depths = new Int8Array(size);
		/** @type {Uint16Array} */
		this.widths = new Uint16Array(size);
		/** @type {Int16Array} */
		this.shifts = new Int16Array(size);
		/** @type {Uint32Array} */
		this.hashes = new Uint32Array(size);
		/** @type {Int32Array} */
		this.starts = new Int32Array(size);
		/** @type {string} */
		this.input = "";
		/** @type {number} */
		this.count = 0;
	}

	/** @returns {number} the last node */
	get last() {
		return this.count;
	}

	/**
	 * @param {number} node a node
	 * @returns {number} its type
	 */
	type(node) {
		return this.types[node];
	}

	/**
	 * @param {number} type its type
	 * @param {number} start where it starts
	 * @returns {number} a new node
	 */
	add(type, start) {
		const node = this.count++;
		this.types[node] = type;
		this.depths[node] = type;
		this.widths[node] = type;
		this.shifts[node] = type;
		this.hashes[node] = type;
		this.starts[node] = start;
		return node;
	}
}

/**
 * @param {Tree} tree a tree
 * @param {string} text what it is of
 * @returns {number} how many words it has a node for
 */
const read = (tree, text) => {
	tree.input = text;
	for (let i = 0; i < text.length; i++) {
		if (text.charCodeAt(i) !== 32) tree.add(text.charCodeAt(i), i);
	}
	return tree.last;
};

/**
 * @param {Tree} tree a tree
 * @returns {number[][]} its columns
 */
const columns = (tree) =>
	[
		tree.types,
		tree.depths,
		tree.widths,
		tree.shifts,
		tree.hashes,
		tree.starts
	].map((column) => Array.from(column));

exports.fills = () => {
	const tree = new Tree(12);
	return [
		read(tree, "a bc \u20acé"),
		columns(tree),
		tree.type(1),
		tree.type(99)
	];
};

exports.writesWhatAnElementTakes = () => {
	const results = [];
	for (const value of [
		-1,
		255.9,
		4294967295,
		-0,
		NaN,
		Infinity,
		1e20,
		2 ** 52,
		-(2 ** 51),
		"7",
		null,
		undefined,
		{ valueOf: () => 9 }
	]) {
		const tree = new Tree(1);
		tree.add(value, 5);
		results.push(columns(tree));
	}
	return results;
};

exports.throwsAsNodeDoes = () => {
	const results = [];
	for (const make of [
		() => read(null, "a"),
		() => read({ add() {} }, "ab"),
		() => read(new Tree(2), 5),
		() => read(new Tree(2), undefined),
		() => read(new Tree(2), { length: 2, charCodeAt: (i) => i }),
		() => new Tree(1).add(1n, 0),
		() => new Tree(1).add(Symbol.iterator, 0)
	]) {
		try {
			results.push(make());
		} catch (err) {
			results.push(`${err.name}: ${err.message}`);
		}
	}
	return results;
};

/**
 * @param {Uint8Array} bytes what is said to be bytes
 * @param {number} count how many
 * @returns {number} their sum
 */
const sum = (bytes, count) => {
	let total = 0;
	for (let i = 0; i < count; i++) total += bytes[i];
	return total;
};

exports.readsAnotherArray = () => [
	sum(Uint8Array.of(1, 2, 250), 3),
	sum(Uint8Array.of(1, 2, 250), 4),
	sum([1, 2.5, "x"], 3),
	sum(Float64Array.of(1.5, -0, NaN), 2),
	sum(new Uint8Array(new ArrayBuffer(8, { maxByteLength: 16 })), 8),
	sum("123", 3),
	sum(
		{
			0: 1,
			get 1() {
				return 2;
			}
		},
		2
	),
	sum(new Proxy([5, 6], {}), 2)
];

exports.losesItsBuffer = () => {
	const bytes = Uint8Array.of(1, 2, 3, 4);
	const seen = [];
	const trap = {
		/**
		 * @param {Uint8Array} array an array whose buffer goes away in the loop
		 * @returns {void}
		 */
		run(array) {
			for (let i = 0; i < 4; i++) {
				seen.push(array[i], array.length);
				if (i === 1) array.buffer.transfer();
				array[i] = 9;
			}
		}
	};
	trap.run(bytes);
	return seen;
};

/**
 * @param {Uint8Array} bytes bytes, which reading the text may take the buffer of
 * @param {string} text said to be a string
 * @returns {number[]} what a loop without a call sees
 */
const zipped = (bytes, text) => {
	/** @type {number[]} */
	const out = [];
	for (let i = 0; i < 4; i++) out[i] = bytes[i] + text.length + bytes[i];
	return out;
};

exports.forgetsWhatAGetterMoves = () => {
	const bytes = Uint8Array.of(1, 2, 3, 4);
	let reads = 0;
	const text = {
		get length() {
			if (++reads === 2) bytes.buffer.transfer();
			return 10;
		}
	};
	return [zipped(Uint8Array.of(1, 2, 3, 4), "abc"), zipped(bytes, text)];
};

/**
 * @param {Uint8Array} bytes bytes
 * @param {string} text a text
 * @returns {number[]} what a loop sees that calls one method, which may be another
 */
const mixed = (bytes, text) => {
	/** @type {number[]} */
	const out = [];
	for (let i = 0; i < 4; i++) {
		out[i] = bytes[i] + text.charCodeAt(i);
		bytes[i] = i;
	}
	return out;
};

exports.forgetsWhatAMethodMoves = () => {
	const { charCodeAt } = String.prototype;
	const results = [mixed(Uint8Array.of(1, 2, 3, 4), "ab")];
	try {
		const bytes = Uint8Array.of(1, 2, 3, 4);
		String.prototype.charCodeAt = function moved(at) {
			if (at === 2) bytes.buffer.transfer(9);
			return 100;
		};
		results.push(mixed(bytes, "abcd"));
	} finally {
		String.prototype.charCodeAt = charCodeAt;
	}
	results.push(
		mixed(Uint8Array.of(1, 2, 3, 4), {
			length: 4,
			charCodeAt: (at) => at / 2
		})
	);
	return results;
};

/**
 * @param {string} text a text
 * @param {(i: number) => void} disturb what may change the language
 * @returns {number[]} its units
 */
const units = (text, disturb) => {
	/** @type {number[]} */
	const out = [];
	for (let i = 0; i < 4; i++) {
		disturb(i);
		out.push(text.charCodeAt(i), text.indexOf("c"), text.length);
	}
	return out;
};

exports.usesAReplacedMethod = () => {
	const { charCodeAt, indexOf } = String.prototype;
	try {
		return units("abcd", (i) => {
			if (i === 2) {
				String.prototype.charCodeAt = () => -7;
				String.prototype.indexOf = () => -8;
			}
		});
	} finally {
		String.prototype.charCodeAt = charCodeAt;
		String.prototype.indexOf = indexOf;
	}
};

/**
 * @param {string} text a text
 * @param {string} part another
 * @param {number=} from where to start
 * @returns {(boolean | number | string)[]} what each method says
 */
const asked = (text, part, from) => [
	text.includes(part),
	text.startsWith(part),
	text.indexOf(part),
	text.includes(part, from),
	text.startsWith(part, from),
	text.indexOf(part, from),
	text.charAt(from),
	text.charCodeAt(from),
	text.length
];

exports.asksTexts = () => {
	const results = [];
	for (const text of ["", "banana", "b\u20acnana", "ab".repeat(400)]) {
		for (const part of ["", "an", "\u20ac", "bab"]) {
			for (const from of [undefined, 0, 2, -1, 1.5, NaN, 99]) {
				results.push(asked(text, part, from));
			}
		}
	}
	for (const [text, part] of [
		[["an", "b"], "an"],
		["1undefined", undefined],
		["a5", 5]
	]) {
		try {
			results.push(asked(text, part, 1));
		} catch (err) {
			results.push(`${err.name}: ${err.message}`);
		}
	}
	try {
		asked("a", /a/);
	} catch (err) {
		results.push(`${err.name}: ${err.message}`);
	}
	return results;
};

/**
 * @param {Map<string, number>} counts how often each was seen
 * @param {Set<number>} seen numbers
 * @param {string} key a key
 * @returns {unknown[]} what each method says
 */
const counted = (counts, seen, key) => {
	const before = counts.get(key);
	const same =
		counts.set(key, before === undefined ? 1 : before + 1) === counts;
	seen.add(-0).add(NaN);
	return [before, same, counts.has(key), seen.has(0), [...seen], [...counts]];
};

exports.countsInCollections = () => {
	const results = [];
	class Loud extends Map {
		get(key) {
			return `${key}!`;
		}
	}
	const own = Object.assign(new Map(), { has: () => "own" });
	for (const counts of [
		new Map([
			["a", 1],
			["abc", 2]
		]),
		new Loud(),
		own,
		new WeakMap(),
		Object.create(Map.prototype),
		[]
	]) {
		for (const key of ["a", "b", `a${"bc"}`]) {
			try {
				results.push(counted(counts, new Set([1]), key));
			} catch (err) {
				results.push(`${err.name}: ${err.message}`);
			}
		}
	}
	return results;
};

exports.readsAcrossFiles = () => {
	const point = new Point(3, 4);
	const other = Object.create(point);
	return [
		distance(point),
		distance({ x: 6, y: 8 }),
		distance({ x: 1, y: 1, scale: 2 }),
		distance(other),
		point.length,
		other.length,
		firstSpace("one two"),
		firstSpace("none")
	];
};

/**
 * @param {Point} point a point
 * @returns {number} what a loop reads of it
 */
const lengths = (point) => {
	let total = 0;
	for (let i = 0; i < 3; i++) total += point.length;
	return total;
};

exports.callsTheGetterThereIs = () => {
	const point = new Point(3, 4);
	const results = [lengths(point), lengths({ length: 7 }), lengths([1, 2])];
	class Longer extends Point {
		get length() {
			return super.length * 2;
		}
	}
	results.push(lengths(new Longer(3, 4)));
	const { get } = Object.getOwnPropertyDescriptor(Point.prototype, "length");
	Object.defineProperty(Point.prototype, "length", {
		configurable: true,
		get: () => -1
	});
	results.push(lengths(point));
	Object.defineProperty(Point.prototype, "length", { configurable: true, get });
	results.push(lengths(point));
	Object.defineProperty(Point.prototype, "length", {
		configurable: true,
		value: 5
	});
	results.push(lengths(point));
	Object.defineProperty(Point.prototype, "length", { configurable: true, get });
	results.push(lengths(point));
	Object.defineProperty(point, "length", { value: 11 });
	results.push(lengths(point));
	try {
		lengths(null);
	} catch (err) {
		results.push(err.message);
	}
	return results;
};

exports.callsTheMethodThereIs = () => {
	const tree = new Tree(4);
	const results = [read(tree, "ab")];
	const { add } = Tree.prototype;
	Tree.prototype.add = function replaced(type) {
		return add.call(this, type + 1, 0);
	};
	results.push(read(tree, "a"), [...tree.types]);
	Tree.prototype.add = add;
	tree.add = 5;
	try {
		read(tree, "b");
	} catch (err) {
		results.push(err.message);
	}
	return results;
};

/**
 * @param {number[]} list numbers
 * @param {number} count how many to read, holes and what is past the end too
 * @returns {unknown[]} them
 */
const elements = (list, count) => {
	const out = [];
	for (let i = -1; i < count; i++) out.push(list[i]);
	return out;
};

exports.readsHolesOfArrays = () => {
	const results = [elements([1, , 3], 4), elements("ab", 3)];
	Array.prototype[1] = "above";
	results.push(elements([1, , 3], 4));
	delete Array.prototype[1];
	return results;
};

/**
 * @param {string} name a name
 * @returns {{ start: string, value: string }} an object whose getter replaces itself
 */
const lazy = (name) => {
	const made = [name];
	class Lazy {
		/** @returns {string} what is made once */
		get value() {
			const { length } = made;
			Object.defineProperty(Lazy.prototype, "value", {
				configurable: true,
				value: `${name} ${length}`
			});
			for (let i = 0; i < 300; i++) made.push(`${i} ${name}`);
			return `${name} ${made.length}`;
		}
	}
	/**
	 * @param {Lazy} object one
	 * @returns {string[]} its value, read twice
	 */
	const twice = (object) => [object.value, object.value];
	return twice(new Lazy());
};

exports.replacesItsGetter = () => [lazy("a"), lazy("b")];

/**
 * Calls itself through a getter until the stack ends.
 */
class Deep {
	/** @returns {number} never */
	get end() {
		return this.end;
	}
}

exports.endsTheStack = () => {
	try {
		return new Deep().end;
	} catch (err) {
		return err instanceof RangeError;
	}
};
