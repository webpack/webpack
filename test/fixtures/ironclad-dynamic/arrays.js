/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Array`: each export returns what Node.js returns, with holes, array-likes,
 * subclasses and changes made while a method runs.
 */

const holey = () => [1, , 3, undefined, , 6];

exports.construct = () => [
	new Array(3),
	Array(1, 2),
	new Array("3"),
	Array.of(7),
	Array.from({ length: 2, 0: "a" }),
	Array.from("a😀b", (item, i) => item + i),
	Array.isArray([]),
	Array.isArray({ __proto__: Array.prototype })
];

exports.badLength = () => new Array(-1);
exports.badLengthSet = () => {
	const list = [];
	list.length = 1.5;
};

exports.ends = () => {
	const list = [1, 2, 3];
	return [
		list.push(4, 5),
		list.pop(),
		list.shift(),
		list.unshift(8, 9),
		list,
		[].pop(),
		[].shift(),
		list.push(),
		list.length
	];
};

exports.pushOnObject = () => {
	const object = { length: 2 };
	return [Array.prototype.push.call(object, "x"), object];
};

exports.slices = () => [
	holey().slice(1, 5),
	holey().slice(-3),
	holey().slice(4, 1),
	[1, 2, 3].slice(-100, 100),
	Array.prototype.slice.call({ length: 3, 1: "b" }),
	Array.prototype.slice.call("abc", 1)
];

exports.splices = () => {
	const list = holey();
	const removed = list.splice(1, 2, "a", "b", "c");
	const rest = [1, 2, 3, 4, 5];
	return [
		removed,
		list,
		rest.splice(-2),
		rest,
		rest.splice(1, 0, 9),
		rest,
		rest.splice(),
		rest.splice(0, 1),
		rest,
		[1, 2, 3].toSpliced(1, 1, "x", "y"),
		holey().toSpliced(0, 1)
	];
};

exports.concats = () => [
	[1].concat(2, [3, , 4], [[5]]),
	[1, ,].concat([, 2]).length,
	[].concat({ length: 2, 0: "a", [Symbol.isConcatSpreadable]: true }),
	Array.prototype.concat.call(1, 2).length
];

exports.joins = () => [
	[1, null, undefined, "a", true, 1.5].join(),
	[1, 2].join(""),
	[[1, [2, 3]], {}].join("; "),
	["a", "é", "漢"].join("-"),
	[].join(),
	new Array(4).join("x"),
	String([1, [2, 3]])
];

exports.cyclic = () => {
	const list = [1];
	list.push(list, 2);
	return list.join();
};

exports.searches = () => [
	[1, 2, 1].indexOf(1, 1),
	[NaN].indexOf(NaN),
	[NaN].includes(NaN),
	[-0].includes(0),
	[1, 2, 1].lastIndexOf(1),
	[1, 2, 1].lastIndexOf(1, -2),
	[1, 2, 1].lastIndexOf(1, undefined),
	["ab", "cd"].indexOf(["c", "d"].join("")),
	[, 1].indexOf(undefined),
	[, 1].includes(undefined),
	[1, 2, 3].find((item) => item > 1),
	[1, 2, 3].findIndex((item) => item > 5),
	[1, 2, 3].findLast((item) => item < 3),
	[1, 2, 3].findLastIndex((item) => item < 3),
	[1, 2, 3].at(-1),
	[1, 2, 3].at(5)
];

exports.callbacks = () => {
	const seen = [];
	holey().forEach((item, i) => seen.push([i, item]));
	return [
		seen,
		holey().map((item) => item),
		holey().filter(() => true),
		holey().some((item) => item === undefined),
		holey().every((item) => item !== 5),
		holey().reduce((sum, item) => `${sum}${item}`),
		holey().reduceRight((sum, item) => `${sum}${item}`, ""),
		[1, 2].map(
			function () {
				return this.x;
			},
			{ x: 5 }
		)
	];
};

exports.emptyReduce = () => [, ,].reduce((a, b) => a + b);
exports.notCallable = () => [1].map("x");
exports.onUndefined = () => Array.prototype.forEach.call(undefined, () => {});

exports.changesWhileRunning = () => {
	const list = [1, 2, 3, 4];
	const seen = [];
	list.forEach((item) => {
		seen.push(item);
		if (item === 1) list.shift();
		if (item === 3) list.push(9, 10);
	});
	const grown = [1, 2, 3];
	for (const item of grown) if (grown.length < 6) grown.push(item * 2);
	return [seen, list, grown];
};

exports.sorts = () => {
	const pairs = [];
	for (let i = 0; i < 100; i++) pairs.push({ key: (i * 7) % 5, i });
	pairs.sort((a, b) => a.key - b.key);
	return [
		[10, 9, 1, undefined, 100, , "b", null, "B"].sort(),
		[3, 1, 2].sort((a, b) => b - a),
		["é", "e", "z", "漢"].sort(),
		pairs.map(({ key, i }) => `${key}:${i}`).join(),
		[3, , 1].toSorted(),
		[true, false, 10, 1n].sort(),
		[5, 1, 4].sort(() => 0),
		[2, 1].sort((a, b) => ({ valueOf: () => a - b }))
	];
};
exports.badComparator = () => [2, 1].sort({});
exports.throwingComparator = () =>
	[2, 1].sort(() => {
		throw new RangeError("no");
	});

exports.copies = () => [
	[1, 2, 3, 4, 5].copyWithin(0, 3),
	[1, 2, 3, 4, 5].copyWithin(1, 0, 3),
	holey().copyWithin(0, 1),
	new Array(3).fill(0),
	[1, 2, 3].fill(9, 1, -1),
	[1, 2, 3].reverse(),
	holey().reverse(),
	[1, 2, 3].toReversed(),
	[1, 2, 3].with(-1, 9)
];
exports.badWith = () => [1].with(5, 1);

exports.flats = () => [
	[1, [2, [3, [4]]]].flat(),
	[1, [2, [3, [4]]]].flat(Infinity),
	[1, , [2, ,]].flat(),
	[1, 2].flatMap((item) => [item, [item]])
];

exports.iterators = () => [
	[...["a", "b"].entries()],
	[...[, 1].keys()],
	[...[, 1].values()],
	Object.prototype.toString.call([].values()),
	[].values().next()
];

exports.subclass = () => {
	class Stack extends Array {
		top() {
			return this[this.length - 1];
		}
	}
	const stack = new Stack();
	stack.push(1, 2);
	const mapped = stack.map((item) => item * 2);
	class Plain extends Array {
		static get [Symbol.species]() {
			return Array;
		}
	}
	return [
		stack.top(),
		mapped instanceof Stack,
		mapped.top(),
		new Plain(1, 2).filter(Boolean) instanceof Plain,
		Stack.from([1]).top(),
		stack.length,
		stack.concat([3]).top()
	];
};

exports.sparse = () => {
	const list = [];
	list[5000000] = 1;
	list[3] = 2;
	const keys = Object.keys(list);
	list.length = 4;
	return [keys, list, list.length, list.indexOf(2)];
};

exports.frozen = () => {
	const list = Object.freeze([1, 2]);
	const results = [];
	for (const name of ["push", "pop", "shift", "reverse", "sort"]) {
		try {
			list[name](1);
			results.push("no");
		} catch (error) {
			results.push(error.name);
		}
	}
	return [results, list];
};

exports.setterOnPrototype = () => {
	const seen = [];
	Object.defineProperty(Array.prototype, "1", {
		configurable: true,
		set(value) {
			seen.push(value);
		},
		get() {
			return "proto";
		}
	});
	try {
		const list = [0];
		return [
			[...[0, , 2]],
			[0, , 2].indexOf("proto"),
			list.push(5),
			list.length
		];
	} finally {
		delete Array.prototype[1];
	}
};

exports.large = () => {
	const list = [];
	for (let i = 0; i < 20000; i++) list.push((i * 7919) % 20011);
	const sorted = [...list].sort((a, b) => a - b);
	let sum = 0;
	while (list.length > 100) sum += list.pop() - list.shift();
	return [sorted[0], sorted[19999], sorted[1234], sum, list.length];
};

exports.unscopables = () => Object.keys(Array.prototype[Symbol.unscopables]);
exports.lengths = () =>
	Object.getOwnPropertyNames(Array.prototype)
		.filter((name) => typeof Array.prototype[name] === "function")
		.map((name) => `${name} ${Array.prototype[name].length}`)
		.sort();
