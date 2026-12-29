"use strict";
// Every function of Math on the same random inputs, compared to the last bit.
let seed = 1;
const next = () => {
	seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff;
	return seed / 0x80000000;
};
const inputs = (count) => {
	const list = [0, -0, 1, -1, 0.5, -0.5, 2, NaN, Infinity, -Infinity, 5e-324, 1e300, 709.5, -745, 2 ** 53, 1e22, 6.5e18];
	for (let i = 0; i < count; i++) {
		const kind = i % 6;
		const value = next() + next() / 0x80000000;
		list[list.length] =
			kind === 0 ? value * 2 - 1 : kind === 1 ? (value - 0.5) * 20 : kind === 2 ? (value - 0.5) * 1500 : kind === 3 ? 1 + (value - 0.5) * 1e-3 : kind === 4 ? (value - 0.5) * 2 ** (next() * 1000) : (value - 0.5) * 2 ** (next() * -1000);
	}
	return list;
};
const unary = (name) => () => {
	seed = 7;
	const list = inputs(3000);
	const results = [];
	for (let i = 0; i < list.length; i++) results[i] = Math[name](list[i]);
	return results;
};
const binary = (name) => () => {
	seed = 9;
	const list = inputs(3000);
	const results = [];
	for (let i = 1; i < list.length; i++) results[i - 1] = Math[name](list[i], list[(i * 7) % list.length]);
	for (let i = 0; i < 17; i++) for (let j = 0; j < 17; j++) results[results.length] = Math[name](list[i], list[j]);
	return results;
};
exports.acos = unary("acos");
exports.acosh = unary("acosh");
exports.asin = unary("asin");
exports.asinh = unary("asinh");
exports.atan = unary("atan");
exports.atanh = unary("atanh");
exports.cbrt = unary("cbrt");
exports.ceil = unary("ceil");
exports.clz32 = unary("clz32");
exports.cos = unary("cos");
exports.cosh = unary("cosh");
exports.exp = unary("exp");
exports.expm1 = unary("expm1");
exports.floor = unary("floor");
exports.fround = unary("fround");
exports.log = unary("log");
exports.log10 = unary("log10");
exports.log1p = unary("log1p");
exports.log2 = unary("log2");
exports.round = unary("round");
exports.sign = unary("sign");
exports.sin = unary("sin");
exports.sinh = unary("sinh");
exports.sqrt = unary("sqrt");
exports.tan = unary("tan");
exports.tanh = unary("tanh");
exports.trunc = unary("trunc");
exports.abs = unary("abs");
exports.atan2 = binary("atan2");
exports.pow = binary("pow");
exports.hypot = binary("hypot");
exports.max = binary("max");
exports.min = binary("min");
exports.imul = binary("imul");
exports.power = () => {
	const list = inputs(1000);
	const results = [];
	for (let i = 1; i < list.length; i++) results[i - 1] = list[i] ** list[i - 1];
	return results;
};
exports.hypots = () => [Math.hypot(), Math.hypot(1), Math.hypot(1, 2, 3, 4), Math.hypot(NaN, Infinity), Math.hypot(1e200, 1e200), Math.max(), Math.max(1, NaN, 3), Math.min(0, -0), Math.max(-0, 0)];
exports.toInt32 = () => {
	seed = 3;
	const list = inputs(2000);
	const results = [];
	for (let i = 0; i < list.length; i++) results[i] = [list[i] | 0, list[i] >>> 0, list[i] % 7, 1e300 % list[i]];
	return results;
};
