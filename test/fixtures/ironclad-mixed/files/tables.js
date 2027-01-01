"use strict";

let last;

exports.ROWS = [
	["a", "b"],
	["c", "✓"]
];
exports.KINDS = { first: "one", second: "two" };
exports.COUNTS = new Map([
	["a", 1],
	["b", 2]
]);
exports.PAIRS = [
	{ name: "x", places: [1, 2] },
	{ name: "y", places: [] }
];
exports.splitAt = (text, by) => text.split(by);
exports.joinAll = (parts, by) => parts.join(by);
exports.addAll = (values, more) => {
	for (const value of more) values.push(value);
	values[0] = -1;
	return values.length;
};
exports.note = (entry) => {
	entry.count++;
	last = Object.keys(entry).join();
	return { name: `${entry.name}!`, count: entry.count };
};
exports.group = (words) => {
	const groups = new Map();
	for (const word of words) {
		const known = groups.get(word[0]);
		if (known === undefined) groups.set(word[0], [word]);
		else known.push(word);
	}
	return groups;
};
exports.keep = (words) => {
	last = words;
	return words.length;
};
exports.last = () => last;
exports.apply = (run, text) => run(run(text));
