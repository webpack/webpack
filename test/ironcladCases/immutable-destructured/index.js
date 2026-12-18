"use strict";

// Every name a pattern binds is its own binding, as in Rust's
// `let (a, mut b) = …`: immutable unless its field's type is `Mutable<T>`.
module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		/** @type {{ list: number[], cache: Mutable<Map<number, number>> }} */
		const { list, cache } = { list: [], cache: new Map() };
		list.push(i);
		cache.set(i, i);
		/** @type {[number[], Mutable<number[]>]} */
		let [first, second] = [[], []];
		first.push(i);
		second.push(i);
		first = [];
		for (const { items } of [{ items: [] }]) items.push(i);
		/** @type {Mutable<[number[], number[]]>} */
		const [left, right] = [[], []];
		left.push(right.push(i));
	}
};
