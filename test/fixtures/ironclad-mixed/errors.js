"use strict";

// What a strict function throws is caught by a dynamic one as any other error.

const { positive, fail, decode } = require("./files/checks");

const caught = (run) => {
	try {
		return run();
	} catch (err) {
		return [
			err.name,
			err.message,
			err instanceof Error,
			err instanceof RangeError,
			err instanceof TypeError,
			err instanceof SyntaxError,
			`${err}`
		];
	}
};

exports.thrown = () => [
	caught(() => positive(3)),
	caught(() => positive(-3)),
	caught(() => fail("type")),
	caught(() => fail("syntax")),
	caught(() => fail("own")),
	caught(() => fail("")),
	caught(() => decode("%zz"))
];
exports.finally = () => {
	const seen = [];
	try {
		try {
			positive(-1);
		} finally {
			seen.push("finally");
		}
	} catch (err) {
		seen.push(err.message);
	}
	return seen;
};
exports.uncaught = () => positive(-7);
exports.many = () => {
	let count = 0;
	for (let i = 0; i < 2000; i++) {
		try {
			fail(`error ${i}`);
		} catch (err) {
			if (err.message === `error ${i}`) count++;
		}
	}
	return count;
};
