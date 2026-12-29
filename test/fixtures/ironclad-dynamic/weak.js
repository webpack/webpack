/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `WeakMap`, `WeakSet`, `WeakRef` and `FinalizationRegistry`, as far as a
 * program can tell without knowing when the collector runs.
 */

exports.maps = () => {
	const first = {};
	const symbol = Symbol("s");
	const map = new WeakMap([[first, 1]]);
	map.set(symbol, 2);
	return [
		map.get(first),
		map.get(symbol),
		map.get({}),
		map.get(1),
		map.has(first),
		map.delete(first),
		map.delete(first),
		map.has(first)
	];
};

exports.refused = () => {
	const messages = [];
	for (const run of [
		() => new WeakMap().set(1, 1),
		() => new WeakMap().set(Symbol.for("x"), 1),
		() => new WeakSet().add("a"),
		() => new WeakRef(1),
		() => new FinalizationRegistry(1),
		() => {
			const target = {};
			new FinalizationRegistry(() => {}).register(target, target);
		}
	]) {
		try {
			run();
			messages.push("none");
		} catch (error) {
			messages.push(`${error.name}: ${error.message}`);
		}
	}
	return messages;
};

exports.references = () => {
	const target = { a: 1 };
	const reference = new WeakRef(target);
	const registry = new FinalizationRegistry(() => {});
	registry.register(target, 1, target);
	return [
		reference.deref() === target,
		registry.unregister(target),
		registry.unregister(target)
	];
};

// Keys and values that reach each other must not stay: a leak check runs this twice.
exports.cycles = () => {
	const map = new WeakMap();
	for (let i = 0; i < 1000; i++) {
		const key = {};
		map.set(key, { key, map });
	}
	const chain = [];
	let key = {};
	const start = key;
	for (let i = 0; i < 100; i++) {
		const next = { i };
		map.set(key, next);
		key = next;
	}
	for (let i = 0; i < 20000; i++) chain[i % 10] = `${i} garbage ${i}`;
	let count = 0;
	for (let at = start; map.has(at); at = map.get(at)) count++;
	return count;
};
