"use strict";

// Functions cross both ways: a dynamic one a strict function calls, and a
// strict one it hands to dynamic code.

const {
	byteOf,
	eachWord,
	lend,
	Tally,
	maybe,
	passOn,
	square,
	sumOf,
	tallied,
	thrownBy
} = require("./files/functions");

exports.called = () => {
	let seen = 0;
	return [
		sumOf((value) => value * 2, 5),
		sumOf((value) => {
			seen += value;
			return seen;
		}, 4),
		sumOf(square, 4),
		byteOf(() => 255)
	];
};
exports.texts = () => [
	eachWord("one two ✓", (word, at) => `${word.toUpperCase()}${at}`),
	eachWord("", () => "")
];
exports.optional = () => {
	const told = [];
	const tell = (kind) => {
		told.push(kind);
	};
	return [
		maybe(),
		maybe((value) => value > 1),
		maybe(undefined, tell),
		maybe((value) => value > 2, null),
		maybe((value) => value > 2, tell),
		told
	];
};
exports.lent = () => {
	const seen = [];
	const given = lend((run) => {
		seen.push([typeof run, run.length, run(2), run === square]);
		return run(3);
	}, 10);
	return [given, seen];
};
exports.passed = () => {
	const own = (value) => value;
	return [
		passOn(own, (run) => run === own),
		passOn(square, (run) => run === square),
		passOn(own, (run) => run(4) === 4)
	];
};
exports.thrown = () => {
	const error = new RangeError("too far");
	const outcomes = [
		thrownBy(() => {}),
		thrownBy(() => {
			throw error;
		})
	];
	try {
		sumOf(() => {
			throw error;
		}, 2);
	} catch (err) {
		outcomes.push(err === error);
	}
	return outcomes;
};
exports.nested = () =>
	sumOf(
		(value) => sumOf((inner) => inner * value, 4) + sumOf(square, value),
		5
	);
exports.collected = () => {
	const texts = [];
	for (let i = 0; i < 20; i++) {
		texts.push(
			eachWord(`a${i} b${i}`, (word, at) => {
				const kept = [];
				for (let j = 0; j < 100; j++) kept.push({ word, j });
				return kept[at].word;
			})
		);
	}
	return texts;
};
exports.constructed = () => [
	new Tally((value) => value * 3, 4).sum,
	tallied(10, 3)
];
exports.many = () => {
	let sum = 0;
	for (let i = 0; i < 3000; i++) sum += lend((run) => run(i % 7), 1);
	return sum;
};
