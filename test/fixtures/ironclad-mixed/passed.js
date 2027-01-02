"use strict";

// An error of dynamic code that strict code throws on after it caught another.

const { cleaned } = require("./files/passed");

const first = new RangeError("first");
first.own = 1;
const second = new TypeError("second");
second.own = 2;
const caught = (run, clean) => {
	try {
		cleaned(run, clean);
	} catch (error) {
		return [error === first, error === second, error.message, error.own];
	}
};
const fail = (error) => () => {
	throw error;
};
exports.both = () => caught(fail(first), fail(second));
exports.one = () => caught(fail(second), () => {});
exports.same = () => caught(fail(first), fail(first));
exports.nested = () =>
	caught(
		() => cleaned(fail(first), fail(second)),
		() => caught(fail(second), fail(first))
	);
exports.again = () => caught(fail(first), fail(second));
