"use strict";
let seed = 1;
const next = () => {
	seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff;
	return seed / 0x80000000;
};
const numbers = (count) => {
	const list = [0, -0, 1, -1, 0.5, 1.5, 2.5, 1e21, 1e-7, 123.456, NaN, Infinity, -Infinity, 5e-324, 1.7976931348623157e308, 0.000001, 1.005, 1.45, 8.345, 25, 0.1, 0.3, 1e20, 123456789012345680000, 2 ** 53, 2 ** 60, 2 ** 70 + 2 ** 20, 1 - 2 ** -53];
	for (let i = 0; i < count; i++) {
		const value = next() + next() / 0x80000000;
		const kind = i % 4;
		list[list.length] = kind === 0 ? value : kind === 1 ? -value * 1e6 : kind === 2 ? value * 2 ** (next() * 600 - 300) : Math.round(value * 1e9) / 1000;
	}
	return list;
};
const each = (count, run) => () => {
	seed = 11;
	const list = numbers(count);
	const results = [];
	for (let i = 0; i < list.length; i++) results[i] = run(list[i], i);
	return results;
};
exports.radix = each(1500, (x, i) => [x.toString(2 + (i % 35)), x.toString(2), x.toString(16), x.toString(36), x.toString(3)]);
exports.fixed = each(400, (x, i) => [x.toFixed(), x.toFixed(i % 20), x.toFixed(2)]);
exports.exponential = each(400, (x, i) => [x.toExponential(), x.toExponential(i % 20), x.toExponential(0), x.toExponential(100)]);
exports.precision = each(400, (x, i) => [x.toPrecision(), x.toPrecision(1 + (i % 20)), x.toPrecision(3), x.toPrecision(100)]);
exports.text = each(400, (x) => [`${x}`, x.toString(), Number(`${x}`), parseFloat(`${x}`), parseInt(`${x}`), x.toString(10)]);
exports.locale = each(400, (x) => x.toLocaleString("en-US"));
exports.localeTies = () => [1.0005, 2.0005, 0.0005, 0.00049, 0.0015, 999.9995, 1234.5675, 999999.9999, 1e15 / 7, 0.05, 0.005, 10.01].map((x) => x.toLocaleString("en-US"));
exports.parse = () =>
	["", " 12 ", "0x1F", "-0x1F", "0b11", "0o17", "1e3", ".5", "5.", "+.5e-3x", "Infinity", "-Infinityx", "1_000", "\u00a012\ufeff", "abc", "0.0000001", "1e1000", "-", "e5", "00012", "\n", "1e", "1e+", "0x", "123456789012345678901234567890"].map((x) => [Number(x), parseFloat(x), parseInt(x), parseInt(x, 16), parseInt(x, 36), parseInt(x, 2), parseInt(x, 37), parseInt(x, 1), +x]);
const attempt = (run) => {
	try {
		return run();
	} catch (error) {
		return [error.name, error.message];
	}
};
exports.errors = () =>
	[
		() => (1).toFixed(101),
		() => (1).toFixed(-1),
		() => (1).toPrecision(0),
		() => (1).toExponential(101),
		() => (1).toString(37),
		() => Number.prototype.toFixed.call("1"),
		() => Number.prototype.toString.call("1"),
		() => Number.prototype.valueOf.call({}),
		() => Number(Symbol("a")),
		() => Number(5n),
		() => Number({ valueOf: () => 7 }),
		() => Boolean.prototype.toString.call(1),
		() => new Number(5) + 1,
		() => typeof new Number(5),
		() => new Boolean(false) ? 1 : 2,
		() => NaN.toString(2),
		() => (-0).toString(2),
		() => Infinity.toExponential(200),
		() => NaN.toFixed(2),
		() => (1e21).toFixed(3)
	].map(attempt);
exports.properties = () => [Number.length, Number.name, Number.MAX_SAFE_INTEGER, Number.EPSILON, Number.MIN_VALUE, Number.isInteger(5.0), Number.isInteger("5"), Number.isSafeInteger(2 ** 53), Number.isNaN("a"), isNaN("a"), isFinite("5"), Number.isFinite("5"), Number.parseInt === parseInt, Number.prototype.toString.length, Number.prototype.toFixed.length, parseInt.length, Number(), Number(undefined), Number(null), Number([]), Number([5]), Number(true)];
