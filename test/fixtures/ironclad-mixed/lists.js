"use strict";

// Arrays a strict function borrows are read as it starts and written back as
// it returns; one it gives away is the dynamic side's.

const {
	Bag,
	halve,
	makeItems,
	pick,
	shifted,
	spaces,
	sum,
	turn
} = require("./files/lists");

exports.read = () => [
	sum([1, 2.5, -0]),
	sum([]),
	sum([NaN]),
	pick(["one", "two ✓", "three"], (word) => word.length > 3),
	pick([], () => true)
];
exports.written = () => {
	const values = [10, 11, -3, 4];
	const taken = halve(values, 3);
	const few = [7];
	halve(few, 2);
	const same = [1, 0];
	halve(same, 2);
	return [taken, values, few, same];
};
exports.typed = () => {
	const bytes = new Uint8Array([1, 2, 255, 250]);
	const view = bytes.subarray(1);
	turn(view, new Int32Array([1, 10]));
	turn(bytes, Int32Array.of(-1));
	return [Array.from(bytes), view.length];
};
exports.given = () => {
	const items = makeItems(4);
	items[0].name = "changed";
	return [
		items.map((item) => item.name),
		items[1] === items[2],
		makeItems(0),
		spaces("a b "),
		Array.isArray(items)
	];
};
exports.methods = () => {
	const bag = new Bag();
	const counts = [bag.add(["a", "b"]), bag.add([]), bag.add(["c"])];
	const all = bag.all();
	all.push("own");
	return [counts, all, bag.all()];
};
exports.shifted = () => [shifted(1), shifted(10)];
exports.many = () => {
	let total = 0;
	for (let i = 0; i < 500; i++) {
		total += pick([`word ${i}`, "x"], (word) => word !== "x")[0].length;
		total += makeItems(3)[2].name.length;
	}
	return total;
};
