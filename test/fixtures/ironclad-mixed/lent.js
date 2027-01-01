"use strict";

// What strict code lends, gives and takes of dynamic code, and the functions
// of it that it keeps.

const lent = require("./files/lent");
const tables = require("./files/tables");

exports.taken = () => [
	lent.turned("a,b,✓"),
	lent.turned(""),
	lent.filled(3),
	lent.noted("n"),
	tables.last(),
	lent.grouped(["ab", "b", "ac"]),
	lent.tables()
];
exports.given = () => {
	const count = lent.given(2);
	const words = tables.last();
	words.push("own");
	return [count, words, lent.given(0), tables.last()];
};
exports.callbacks = () => {
	const values = [1, 2, 3, 4];
	lent.zeroUnless(values, (all, at) => all[at] % 2 === 0 || all.length < 2);
	return [
		lent.readRows(3, (rows) => rows.map((row) => row.join("+"))),
		lent.readRows(0, () => []),
		values
	];
};
exports.kept = () => {
	const bus = new lent.Bus();
	const told = [];
	const listen = (name, value) => {
		told.push([name, value]);
	};
	bus.on(listen);
	bus.then((name) => {
		told.push(name.length);
	});
	const counts = [bus.tell("one", 1)];
	const limit = bus.setOptions({
		filter: (name) => name !== "no",
		limit: 7
	});
	counts.push(bus.tell("no", 2), bus.tell("yes", 3));
	bus.setOptions({ filter: undefined, limit: 8 });
	counts.push(bus.tell("no", 4));
	return [told, counts, limit];
};
exports.errors = () => {
	const thrown = (run) => {
		try {
			return lent.kindOf(run);
		} catch (err) {
			return [err instanceof lent.LentError, err.name, err.message];
		}
	};
	return [
		thrown(() => {
			throw new lent.LentError("made here");
		}),
		thrown(() => {
			throw new RangeError("a range");
		}),
		thrown(() => {
			throw new TypeError("a type");
		}),
		thrown(() => {})
	];
};
exports.named = () => lent.named(3);
exports.many = () => {
	let total = 0;
	for (let i = 0; i < 200; i++) {
		const bus = new lent.Bus();
		bus.on((name, value) => {
			total += value;
		});
		bus.tell("x", i);
		total += lent.turned(`a,${i}`).length + lent.given(3);
		total += lent.readRows(2, (rows) => [String(rows.length)]).length;
	}
	return total;
};
