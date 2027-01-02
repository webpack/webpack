"use strict";

// Functions in an array, a map or a record strict code gives: each is one
// function for good, and holds what it captured as long as it is called.

const {
	changesBy,
	changesByName,
	changesOf,
	giveChanges,
	half,
	recordsOf,
	same,
	twice
} = require("./files/makers");

const garbage = () => {
	const made = [];
	for (let i = 0; i < 200; i++) made.push({ i });
	return made.length;
};

const scaled = changesBy(5, true);
const plain = changesBy(5, false);
garbage();
module.exports.record = [
	Object.keys(scaled).join(),
	Object.keys(plain).join(),
	scaled.add(1),
	scaled.scale(4),
	plain.add(9),
	scaled.scale === twice,
	plain.add === changesBy(5, false).add,
	typeof scaled.add,
	scaled.add.length
];

const list = changesOf();
const byName = changesByName();
const records = recordsOf(4);
garbage();
module.exports.list = list.map((change) => change(10));
module.exports.known = [
	list[0] === list[2],
	list[0] === twice,
	list[1] === byName.get("half"),
	list[1] === half,
	[...byName.keys()].join()
];
module.exports.records = records.map(({ name, add }) => `${name}:${add(10)}`);
module.exports.different = new Set(records.map(({ add }) => add)).size;

const own = { name: "own", add: (value) => value - 1, scale: undefined };
const back = same(own);
module.exports.back = [back === own, back.add(3), same(scaled) === scaled];
module.exports.kept = same(scaled).add(7);

const given = [];
giveChanges(({ name, add, scale }) => given.push({ name, add, scale }));
garbage();
module.exports.given = given.map(({ name, add, scale }) =>
	[name, add(1), scale === undefined ? "none" : scale(2)].join()
);

let sum = 0;
for (let i = 0; i < 300; i++) sum += changesBy(i, true).add(i);
module.exports.sum = sum;
