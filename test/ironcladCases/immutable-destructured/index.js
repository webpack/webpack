"use strict";

// Every name a pattern binds is its own binding, as in Rust's
// `let (a, mut b) = …`: immutable unless it says `@mut`.
module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const { list, /** @mut */ cache } = { list: [], cache: new Map() };
		list.push(i);
		cache.set(i, i);
		let [first, /** @mut */ second] = [[], []];
		first.push(i);
		second.push(i);
		first = [];
		for (const { items } of [{ items: [] }]) items.push(i);
		/** @mut */
		const [left, right] = [[], []];
		left.push(right.push(i));
	}
};
