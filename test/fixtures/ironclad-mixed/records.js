"use strict";

// An object strict code gives has the fields it wrote, in the order it did.

const {
	eachMark,
	fill,
	markOf,
	markWith,
	marksOf,
	movedTo
} = require("./files/records");

const shown = (value) => JSON.stringify(value);
const keysOf = (value) => Object.keys(value).join();

module.exports.turned = `${shown(markOf(true))} ${shown(markOf(false))}`;
module.exports.written = [
	[false, false],
	[true, false],
	[false, true],
	[true, true]
]
	.map(([hasLine, hasColumn]) => shown(markWith("one", hasLine, hasColumn)))
	.join(" ");
module.exports.list = shown(marksOf(5));

// A spread has the order of what it copies, whoever made that.
module.exports.spread = [
	movedTo({ column: 1, line: 2, name: "mine" }, 9),
	movedTo({ line: 2, name: "mine" }, 9),
	movedTo(markOf(true), 9),
	movedTo({ name: "mine", line: undefined }, 9)
]
	.map((mark) => `${shown(mark)}${keysOf(mark)}`)
	.join(" ");

const filled = { name: "filled" };
fill(filled, true);
const again = { line: 1, name: "again" };
fill(again, true);
const empty = { name: "empty" };
fill(empty, false);
module.exports.filled = [filled, again, empty]
	.map((mark) => `${shown(mark)}${keysOf(mark)}`)
	.join(" ");

const taken = [];
eachMark((mark) => taken.push(`${shown(mark)}${"line" in mark}`));
module.exports.taken = taken.join(" ");

// One with a field strict code knows no name of keeps it.
const other = { name: "other", more: 1 };
fill(other, true);
module.exports.other = shown(other);
