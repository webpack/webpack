/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Map` and `Set`: keys of every kind, order, and changes made while something
 * goes through one.
 */

const shared = {};
const symbol = Symbol("key");

exports.keys = () => {
	const map = new Map();
	const keys = [
		1,
		"1",
		1.5,
		NaN,
		0,
		-1,
		"",
		"漢",
		true,
		null,
		undefined,
		shared,
		symbol,
		10n,
		4294967296,
		-4294967296,
		Infinity,
		"a".repeat(40)
	];
	keys.forEach((key, i) => map.set(key, i));
	const joined = ["a", "a"].join("");
	map.set("aa", "joined");
	return [
		map.size,
		keys.map((key) => map.get(key)),
		map.get(joined),
		map.get(-0),
		map.get(0 / 0),
		map.get(BigInt("10")),
		map.has({}),
		map.has(11n),
		map.has(2)
	];
};

exports.order = () => {
	const map = new Map([
		["a", 1],
		["b", 2],
		["c", 3]
	]);
	map.set("a", 9);
	map.delete("b");
	map.set("b", 4);
	return [[...map], [...map.keys()], [...map.values()], [...map.entries()]];
};

exports.negativeZero = () => {
	const [key] = new Map([[-0, 1]]).keys();
	const [member] = new Set([-0]);
	return [Object.is(key, 0), Object.is(member, 0)];
};

exports.changesWhileIterating = () => {
	const seen = [];
	const map = new Map([
		[0, 0],
		[1, 1],
		[2, 2]
	]);
	for (const [key] of map) {
		seen.push(key);
		if (key < 40) map.set(key + 3, 0);
		map.delete(key);
	}
	const set = new Set([1, 2, 3]);
	set.forEach((item) => {
		seen.push(item);
		if (item === 1) {
			set.delete(1);
			set.delete(2);
			set.add(2);
		}
		if (item === 3) set.clear();
		if (item === 3) set.add("after");
	});
	const iterator = set.values();
	iterator.next();
	seen.push(iterator.next().done);
	set.add("late");
	seen.push(iterator.next().done);
	return [seen, map.size, [...set]];
};

exports.queue = () => {
	const map = new Map();
	let sum = 0;
	for (let i = 0; i < 5000; i++) {
		map.set(i, i);
		if (map.size > 100) {
			const { value } = map.keys().next();
			sum += value;
			map.delete(value);
		}
	}
	return [sum, map.size, [...map.keys()].slice(0, 3)];
};

exports.compacted = () => {
	const map = new Map();
	for (let i = 0; i < 100; i++) map.set(i, i);
	const iterator = map.keys();
	for (let i = 0; i < 50; i++) iterator.next();
	for (let i = 0; i < 90; i++) if (i % 3) map.delete(i);
	for (let i = 200; i < 400; i++) map.set(i, i);
	return [...iterator];
};

exports.groups = () => [
	[...Map.groupBy([1, 2, 3, 4], (item) => item % 2)],
	[...Map.groupBy("aab", (item) => item)]
];

exports.setMethods = () => {
	const first = new Set([1, 2, 3]);
	const second = new Set([3, 4]);
	return [
		[...first.union(second)],
		[...first.intersection(second)],
		[...second.intersection(first)],
		[...first.difference(second)],
		[...first.symmetricDifference(second)],
		new Set([3]).isSubsetOf(first),
		first.isSupersetOf(new Set([1])),
		first.isDisjointFrom(new Set([9])),
		[...first.union(new Map([["k", 1]]))]
	];
};

exports.refused = () => {
	const messages = [];
	for (const run of [
		() => Map(),
		() => new Map([1]),
		() => new Map(5),
		() => Map.prototype.get.call({}, 1),
		() => new Set([1]).forEach(),
		() => new Set([1]).union([1]),
		() => new Set().next()
	]) {
		try {
			run();
			messages.push("none");
		} catch (error) {
			messages.push(error.name);
		}
	}
	return messages;
};

exports.patched = () => {
	const added = [];
	const { add } = Set.prototype;
	Set.prototype.add = function (value) {
		added.push(value);
		return add.call(this, value);
	};
	try {
		return [new Set([1, 1]).size, added];
	} finally {
		Set.prototype.add = add;
	}
};

exports.subclass = () => {
	class Counter extends Map {
		count(key) {
			return this.set(key, (this.get(key) || 0) + 1);
		}
	}
	const counter = new Counter([["a", 1]]);
	return [
		counter.count("a").count("b") === counter,
		[...counter],
		counter.size
	];
};

exports.large = () => {
	const map = new Map();
	for (let i = 0; i < 30000; i++) map.set(`k${i % 9000}`, i);
	const set = new Set();
	for (let i = 0; i < 30000; i++) set.add((i * 31) % 10007);
	let sum = 0;
	for (const value of map.values()) sum += value;
	return [map.size, set.size, sum];
};
