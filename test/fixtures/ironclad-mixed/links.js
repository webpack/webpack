"use strict";

// Records that hold themselves.

const { chain, first, logAll, sum } = require("./files/links");

exports.taken = () => sum({ value: 1, next: { value: 2, next: null } });
exports.given = () => [chain(0), chain(3)];
exports.back = () => sum(chain(4));
exports.called = () => {
	const seen = [];
	const given = first({ value: 4, next: chain(1) }, (value) => {
		seen.push(value);
		return value * 2;
	});
	return [given, seen];
};
exports.logged = () => {
	const seen = [];
	const log = (text) => {
		seen.push(text);
	};
	return [logAll([{ log }, { size: 1 }, { log }]), seen];
};
