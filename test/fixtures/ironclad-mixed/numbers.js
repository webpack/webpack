"use strict";

// A dynamic file calls the functions of a strict one, with numbers and booleans.

const {
	gcd,
	mean,
	isEven,
	not,
	advance,
	tick,
	reset,
	flip
} = require("./files/numbers");
const all = require("./files/numbers");

exports.integers = () => [gcd(48, 36), gcd(17, 5), gcd(-12, 18), gcd(0, 7)];
exports.floats = () => [
	mean(1, 2),
	mean(0.1, 0.2),
	mean(NaN, 1),
	mean(Infinity, 1),
	mean(-0, -0)
];
exports.booleans = () => [
	isEven(4),
	isEven(7),
	not(true),
	not(false),
	!not(isEven(3))
];
exports.defaults = () => [advance(1), advance(1, 5), advance(1, undefined)];
exports.constants = () => [all.LIMIT, all.Kind.WORD, Object.keys(all.Kind)];
exports.state = () => {
	reset();
	tick();
	tick();
	return tick();
};
exports.bytes = () => [flip(0), flip(255), flip(15)];
exports.shape = () => [
	gcd.name,
	gcd.length,
	mean.name,
	mean.length,
	advance.length,
	typeof gcd
];
exports.inCallbacks = () =>
	[1, 2, 3, 4].map((item) => gcd(item, 4)).filter((item) => isEven(item));
exports.many = () => {
	let sum = 0;
	for (let i = 1; i < 20000; i++) sum += gcd(i, 360);
	return sum;
};
