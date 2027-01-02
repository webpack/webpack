"use strict";

// What an accessor or a method returns: an array its instance keeps is read
// where it is, and a new one is dynamic code's own.

const { Row, addName, kept, widths } = require("./files/getters");

const row = new Row(4);
const { cells } = row;
const before = cells.join();
row.push(100);
module.exports.live = [
	before,
	cells.join(),
	cells.length,
	row.cells === cells,
	row.listed() === cells
];
cells[0] = 7;
module.exports.written = [row.cells[0], row.doubled.join()];
module.exports.made = [
	row.doubled === row.doubled,
	row.pair,
	row.pair === row.pair,
	row.shown,
	Object.keys(row.shown).join()
];
const own = row.doubled;
own.length = 9;
module.exports.own = own.length;

const left = (() => new Row(3).cells)();
for (let i = 0; i < 200; i++) new Row(1).push(i);
module.exports.left = left.join();
module.exports.widths = widths().length;

const names = kept();
addName("second");
module.exports.names = [names.join(), names === kept()];
