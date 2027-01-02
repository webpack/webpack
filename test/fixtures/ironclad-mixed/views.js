"use strict";

// Typed arrays, whose bytes both sides have: what one writes, the other reads.

const views = require("./files/views");

const { Tree } = views;

exports.fields = () => {
	const tree = new Tree(2);
	tree.add(5);
	const { types } = tree;
	const before = [types.length, types[0], types[1], types[2]];
	tree.add(6);
	types[0] = 50;
	tree.types[1]++;
	const shared = [tree.sum(), types === tree.types, [...types]];
	types.extra = "kept";
	tree.add(7);
	// `types` is what the tree had before it grew.
	types[0] = 1;
	return [
		before,
		shared,
		tree.types.length,
		types === tree.types,
		[...types],
		[...tree.types],
		tree.sum(),
		types.extra,
		tree.types.map((type) => type + 0.5),
		[...tree.types.subarray(1, 3)],
		tree.types.indexOf(7),
		tree.flags,
		Object.prototype.toString.call(tree.flags),
		tree.flags.buffer === tree.flags.buffer,
		tree.flags.buffer.byteLength,
		JSON.stringify(tree.types)
	];
};
exports.writes = () => {
	const tree = new Tree(4);
	for (let i = 0; i < 4; i++) tree.add(i);
	tree.types.fill(9, 2);
	new Uint8Array(tree.types.buffer)[0] = 7;
	tree.types.set([1.9, -1], 1);
	const shown = [...tree.types];
	tree.types = new Int32Array([1, 2]);
	tree.count = 2;
	return [shown, tree.sum(), [...tree.types]];
};
exports.adopted = () => {
	const own = new Int32Array([1, 2, 3]);
	const other = new Uint8Array(own.buffer);
	const tree = new Tree(1);
	tree.adopt(own);
	own[0] = 10;
	other[4] = 20;
	const first = [tree.sum(), tree.types === own];
	const second = new Tree(1);
	// Node.js lets two objects have one.
	second.adopt(own);
	second.types[2] = 30;
	tree.add(4);
	const given = second.release();
	given[0]++;
	return [
		first,
		tree.sum(),
		given === own,
		[...own],
		[...second.types],
		[...tree.types]
	];
};
exports.dropped = () => {
	const kept = [];
	for (let i = 0; i < 20; i++) {
		const tree = new Tree(3);
		tree.add(i);
		kept.push(i % 2 === 0 ? tree.types : tree.types.buffer);
	}
	return kept.map((each) =>
		each instanceof ArrayBuffer ? new Int32Array(each)[0] : each[0]
	);
};
exports.lent = () => {
	const tree = new Tree(3);
	tree.add(4);
	const seen = [];
	const result = tree.lend((types, count) => {
		seen.push(types === tree.types, types.length, count);
		types[0] += 2;
		return types[0];
	});
	return [seen, result, tree.sum()];
};
exports.filled = () => {
	const whole = new Int32Array([1, 2, 3]);
	const log = [];
	const last = views.fill(whole, () => {
		log.push([...whole]);
		whole[2] = 7;
	});
	const wide = new Int32Array([1, 2, 3, 4, 5]);
	const part = wide.subarray(1, 4);
	const lastOfPart = views.fill(part, () => {
		log.push([...wide]);
		wide[3] = 70;
		log.push(views.sumOf(part));
	});
	return [log, last, lastOfPart, whole, wide];
};
exports.parts = () => {
	const wide = new Int32Array([1, 2, 3, 4, 5]);
	return [
		views.sumOf(wide.subarray(2)),
		views.sumAll([wide, wide.subarray(0, 2), wide, new Int32Array(wide.buffer)]),
		views.sumAll([]),
		views.sumOf(new Int32Array(new ArrayBuffer(8, { maxByteLength: 16 })))
	];
};
exports.given = () => {
	const own = new Int32Array([1, 2]);
	const twice = views.doubled(own);
	const made = new Int32Array([1, 2, 3, 4]);
	return [
		twice === own,
		[...own],
		views.sumMade((size) => new Int32Array(size).fill(3)),
		views.sumMade(() => made),
		[...made]
	];
};
exports.constants = () => [
	[...views.KINDS],
	views.KINDS === views.KINDS,
	views.kindAt(2)
];
