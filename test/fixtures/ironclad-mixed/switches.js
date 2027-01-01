"use strict";

// What may be a number or a boolean, and one string too; and an options object
// that one strict file passes on to another.

const { scanAll } = require("./files/scanner");
const { bitsOf, pair } = require("./files/switches");

const all = [
	{ types: true },
	{ types: "strip" },
	{ types: false },
	{},
	{ plain: true, edition: "latest" },
	{ edition: 3, goal: "module", types: true }
];

exports.records = () => all.map((switches) => bitsOf(switches));
exports.passed = () =>
	all.map(({ types, edition }) => scanAll("a", { types, edition }));
exports.told = () => {
	const told = [];
	const out = scanAll("b", { types: "strip", tell: (text) => told.push(text) });
	return [out, told];
};
exports.given = () => [
	pair(true, 1.5),
	pair("strip", "latest"),
	pair(false, NaN)
];
