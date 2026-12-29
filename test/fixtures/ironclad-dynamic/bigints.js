"use strict";
let seed = 1;
const next = () => {
	seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff;
	return seed >>> 7;
};
const random = (words) => {
	let value = 0n;
	const kind = next() % 5;
	for (let i = 0; i < words; i++) {
		value = (value << 24n) | BigInt(kind === 0 ? 0xffffff : kind === 1 && i > 0 ? 0 : next());
	}
	return next() % 2 === 0 ? value : -value;
};
const each = (count, run) => () => {
	seed = 5;
	const results = [];
	for (let i = 0; i < count; i++) results[i] = run(random(next() % 12), random(next() % 9), next());
	return results;
};
exports.add = each(400, (a, b) => [a + b, a - b, b - a]);
exports.multiply = each(400, (a, b) => a * b);
exports.divide = each(1500, (a, b) => (b === 0n ? 0n : [a / b, a % b]));
exports.divideBack = each(600, (a, b, c) => {
	if (b === 0n) return 0n;
	const top = a * b + BigInt(c % 3) - 1n;
	return [top / b, top % b];
});
exports.bits = each(600, (a, b) => [a & b, a | b, a ^ b, ~a]);
exports.shifts = each(600, (a, b, c) => [a << BigInt(c % 200), a >> BigInt(c % 200), a << BigInt(-(c % 70)), a >> 32n, a >> 64n]);
exports.wrap = each(600, (a, b, c) => [BigInt.asIntN(c % 300, a), BigInt.asUintN(c % 300, a), BigInt.asIntN(64, a), BigInt.asUintN(64, a), BigInt.asIntN(32, a), BigInt.asIntN(33, a)]);
exports.numbers = each(600, (a, b, c) => [Number(a), Number(a >> BigInt(c % 100)), BigInt(Number(a)) === a, a < Number(a), a > Number(b), a == Number(a)]);
exports.halves = () => {
	const results = [];
	for (let i = 53n; i < 130n; i++) {
		const base = 1n << i;
		const half = base >> 53n;
		results[results.length] = [Number(base + half), Number(base + half + 1n), Number(base + half * 3n), Number(base + half - 1n), Number(base * 2n - 1n)];
	}
	return [results, Number((1n << 1024n) - 1n), Number((1n << 1024n) - (1n << 970n)), Number((1n << 1024n) - (1n << 970n) - 1n), Number(-(1n << 1025n))];
};
exports.text = each(200, (a, b, c) => {
	const radix = 2 + (c % 35);
	return [a.toString(radix), a.toString(), `${b}`, b.toString(16), b.toString(32), b.toString(2)];
});
exports.parse = each(200, (a) => {
	const m = a < 0n ? -a : a;
	return [BigInt(a.toString()) === a, BigInt(`0x${m.toString(16)}`) === m, BigInt(`0o${m.toString(8)}`) === m, BigInt(`0b${m.toString(2)}`) === m];
});
exports.power = each(100, (a, b, c) => [(a >> 200n) ** BigInt(c % 20), 3n ** BigInt(c % 300), (-2n) ** BigInt(c % 200), (-1n) ** BigInt(c)]);
const attempt = (run) => {
	try {
		return run();
	} catch (error) {
		return [error.name, error.message];
	}
};
exports.errors = () =>
	[
		() => 1n / 0n,
		() => 1n % 0n,
		() => 1n + 1,
		() => 1n >>> 0n,
		() => +1n,
		() => BigInt(1.5),
		() => BigInt("1.5"),
		() => BigInt("0x"),
		() => BigInt("-0x1"),
		() => BigInt(""),
		() => BigInt("  12\n"),
		() => BigInt(undefined),
		() => BigInt(null),
		() => BigInt(Symbol("a")),
		() => BigInt(true),
		() => BigInt.asIntN(-1, 1n),
		() => BigInt.asIntN(2 ** 53, 1n),
		() => BigInt.asIntN(3, "25"),
		() => BigInt.asIntN(3, 25),
		() => new BigInt(1),
		() => 1n << (1n << 40n),
		() => 1n >> (1n << 40n),
		() => -1n >> (1n << 40n),
		() => 2n ** (1n << 40n),
		() => 1n ** (1n << 40n),
		() => BigInt.prototype.toString.call(1),
		() => (5n).toString(1),
		() => Math.abs(1n),
		() => isNaN(1n)
	].map(attempt);
exports.compare = () => [1n < 1.5, 1n > 0.5, -1n < -0.5, 2n == 2, 2n == "2", 2n == "x", 2n < "x", 2n < NaN, 2n < Infinity, 0n == "", 0n == false, 1n == true, 1n === 1, 1n < "2", "1" < 2n, "2" >= 2n, 10n ** 30n > 1e30, 1n == {}, Object(1n) == 1n, Object.is(2n, 2n), Object.is(0n, -0n)];
exports.literals = () => [0xffn, 0b101n, 0o17n, 1_000n, -0n, 123456789012345678901234567890n, 0n ? 1 : 2, !5n, typeof Object(1n), (1234567n).toLocaleString("en-US"), (-123n).toLocaleString("en-US")];
exports.update = () => {
	let a = 5n;
	a++;
	++a;
	const b = a--;
	return [a, b, -a, a++, a, (a **= 3n), (a <<= 2n), (a -= 1n)];
};
