"use strict";

// Maps, sets, records and what holds them: each side has its own copy, which
// is written back or known again, so that neither shows.

const data = require("./files/data");

const { Box, Store } = data;

/**
 * @param {() => unknown} run what may throw
 * @returns {unknown} what it returned, or the error
 */
const attempt = (run) => {
	try {
		return run();
	} catch (err) {
		return String(err);
	}
};

exports.maps = () => {
	const counts = new Map([
		["gone", 5],
		["b", 1],
		["a", 2]
	]);
	const walk = counts.keys();
	walk.next();
	data.countAll(counts, ["a", "c", "a", "b", "d"]);
	return [
		data.weigh(
			new Map([
				["one", 1.5],
				["three", -0],
				["", Infinity]
			])
		),
		data.weigh(new Map()),
		[...counts],
		[...walk]
	];
};
exports.sets = () => {
	const seen = new Set([3, 1, 2]);
	return [
		data.sieve(seen, 1),
		[...seen],
		data.sieve(seen, 8),
		[...seen],
		data.longOf(new Set(["ab", "abc", "✓✓✓"]))
	];
};
exports.records = () => {
	const entry = { count: 4, name: "n", other: [1] };
	const same = entry;
	const shown = [data.show(entry)];
	data.bump(entry, 6);
	const made = data.entryOf("made", 9);
	made.extra = true;
	class Like {
		constructor() {
			this.name = "like";
			this.count = 7;
		}
	}
	return [
		shown,
		entry === same,
		entry,
		Object.keys(made),
		made,
		data.show(new Like()),
		data.show(Object.create({ name: "inherited", count: 1 })),
		data.maybe(true),
		data.maybe(false)
	];
};
exports.nested = () => {
	const first = [1];
	const groups = new Map([["a", first]]);
	const counts = [
		data.addTo(groups, "a", 5),
		data.addTo(groups, "b", 6),
		data.addTo(groups, "b", 7)
	];
	const entries = [data.entryOf("x", 1), { name: "y", count: 41 }];
	return [
		counts,
		first,
		groups.get("a") === first,
		[...groups],
		data.totalOf(entries),
		[...data.indexOf("to be or to")]
	];
};
exports.moved = () => {
	const row = [1, 2];
	const rows = [row, []];
	const back = data.widen(rows);
	const store = new Store();
	store.setNames(["a", "b"]);
	const counts = [
		store.setCounts(new Map([["k", 3]])),
		store.setCounts(
			new Map([
				["k", 4],
				["l", 5]
			])
		),
		store.countOf("k"),
		store.countOf("m")
	];
	return [back, back === rows, back[0] === row, row, store.joined(), counts];
};
exports.instances = () => {
	const all = data.boxes(3);
	const [first] = all;
	const size = data.sizeOf(all);
	data.grow(all);
	const own = new Box(5);
	return [
		size,
		all.map((box) => box.size),
		all[0] === first,
		first.size,
		all[3] instanceof Box,
		data.sizeOf([own]),
		data.sizeOf([first, own, all[3]]),
		own.size
	];
};
exports.absent = () => [
	data.countOf(null),
	data.countOf(null, undefined),
	data.countOf(new Set([1, 2]), ["a"]),
	data.countOf(new Set([1]))
];
exports.typed = () => {
	const made = data.squares(5);
	made[0] = 65537;
	return [made instanceof Uint16Array, Array.from(made), made.buffer.byteLength];
};
exports.called = () => {
	const values = [1, 2, 3];
	data.mapAll(values, (value) => value * value);
	const partly = [1, 2, -3, 4];
	return [values, attempt(() => data.stopAt(partly)), partly];
};
exports.constants = () => [
	data.LIMIT,
	data.WORDS,
	data.WORDS === data.WORDS,
	data.ENTRIES,
	[...data.TABLE],
	data.TABLE.get("x").length,
	[...data.NAMES],
	data.NAMES.has("q")
];
exports.many = () => {
	let total = 0;
	const counts = new Map();
	for (let i = 0; i < 300; i++) {
		data.countAll(counts, [`word ${i % 50}`, "x"]);
		total += data.indexOf("a b c").size + data.boxes(3).length;
		const rows = data.widen([[i], [i, i]]);
		total += rows[1].length + data.totalOf([data.entryOf("e", i)]);
	}
	return [total, counts.size, counts.get("x")];
};
