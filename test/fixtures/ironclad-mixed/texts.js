"use strict";

// Strings cross to a strict file and back, one and two bytes a unit, joined
// lazily or not, and each side lets go of its own.

const texts = require("./files/texts");
const { reversed: turned } = require("./files/letters");

const { join, part, same } = {
	join: texts.join,
	part: texts.part,
	same: texts.same
};

exports.constants = () => [texts.EMPTY, texts.GREETING];
exports.joined = () => [join("a", "b"), join("", ""), join("é", "✓")];
exports.ropes = () => {
	let long = "";
	for (let i = 0; i < 200; i++) long += `${i},`;
	return [part(long, 10, 40), same(long) === long, texts.reversed(long).length];
};
exports.sameValue = () => {
	const text = `${"wide ✓"} text`;
	return [same(text) === text, same("a") === "a", same(text).length];
};
exports.wideParts = () => {
	// One byte a unit is enough for this part of a string that needs two.
	const word = part("✓ name ✓", 2, 6);
	const object = { name: 1 };
	return [
		word,
		word === "name",
		object[word],
		new Map([["name", 2]]).get(word)
	];
};
exports.kept = () => {
	texts.swap("start");
	const seen = [];
	for (let i = 0; i < 50; i++) seen.push(texts.swap(`text ${i} ✓`));
	return seen;
};
exports.optional = () => [
	texts.firstWord("one two"),
	texts.firstWord("one"),
	texts.lengthOf(null),
	texts.lengthOf("four"),
	texts.ended("a", "b"),
	texts.ended("a"),
	texts.ended("a", undefined)
];
exports.reversed = () => [turned("abc"), turned === texts.reversed];
exports.many = () => {
	let total = 0;
	for (let i = 0; i < 20000; i++) total += join(`n${i}`, "x".repeat(20)).length;
	return total;
};
