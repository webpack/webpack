"use strict";

// A callback that calls strict code again while that still runs.

const { Reader, runsOf, scan } = require("./files/again");

exports.nested = () => {
	const seen = [];
	const go = (text, depth) =>
		scan(text, (word, at) => {
			seen.push(`${depth}:${word}@${at}`);
			if (depth < 3) seen.push(go(word.split("").join(" "), depth + 1));
		});
	return [go("one two", 1), seen, runsOf()];
};
exports.thrown = () => {
	const seen = [];
	try {
		scan("a b c", (word) => {
			try {
				scan("x y", (inner) => {
					if (inner === "y") throw new RangeError(`${word}${inner}`);
				});
			} catch (err) {
				seen.push(err.message);
			}
			if (word === "b") throw new TypeError("stop");
		});
	} catch (err) {
		seen.push(err.name, err.message);
	}
	return [seen, scan("still runs", () => {})];
};
exports.instance = () => {
	const reader = new Reader("p q r");
	const seen = [];
	scan("1 2", (word) => {
		seen.push(word, reader.next(), reader.at);
	});
	return [seen, reader.next(), reader.next()];
};
