"use strict";

// A strict file calls the functions of a dynamic one, by the types it declares.

const {
	across,
	caught,
	known,
	remembered,
	rethrown,
	through,
	twice
} = require("./files/calls");

const outcome = (run) => {
	try {
		return run();
	} catch (err) {
		return [
			err instanceof RangeError,
			err.name,
			err.message,
			err.extra,
			err.custom
		];
	}
};

exports.values = () => [
	twice(1),
	twice(3),
	known("one"),
	known("two"),
	known("something")
];
exports.kept = () => [remembered(5), remembered(0)];
exports.caught = () => [
	caught("own"),
	caught("reference"),
	caught("null"),
	caught("nothing")
];
exports.through = () => [
	outcome(() => through("own")),
	outcome(() => through("value")),
	outcome(() => through("reference")),
	outcome(() => rethrown("own")),
	outcome(() => rethrown("value")),
	through("nothing")
];
exports.same = () => {
	const thrown = [];
	for (let i = 0; i < 3; i++) {
		try {
			through("own");
		} catch (err) {
			thrown.push(err);
		}
	}
	return (
		thrown[0] !== thrown[1] && thrown.every((error) => error.extra === "kept")
	);
};
exports.collected = () => {
	const texts = [];
	for (let i = 0; i < 30; i++)
		texts.push(across(`${"text"} number ${i} ✓`, 3000));
	return texts;
};
exports.many = () => {
	let caughtCount = 0;
	for (let i = 0; i < 3000; i++) {
		if (outcome(() => through(i % 2 === 0 ? "own" : "nothing")) !== "")
			caughtCount++;
	}
	return caughtCount;
};
