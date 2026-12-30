"use strict";

let calls = 0;
const table = new Uint8Array(256);
for (let i = 0; i < 256; i++) table[i] = i % 7;
const deltas = new Int8Array([-3, -2, -1, 0, 1, 2]);
const words = new Int32Array([-2147483648, -1, 0, 1, 2147483647]);
const wide = new Uint32Array([0, 1, 2147483648, 4294967295]);

/**
 * @param {string} input text
 * @param {i32} position where
 * @returns {unknown[]} what the places from there are
 */
const scan = (input, position) => {
	calls++;
	const found = [];
	let quote = 0;
	for (let i = position; i < input.length; i++) {
		const unit = input.charCodeAt(i);
		if (unit === 34 || unit === 39) {
			if (quote === unit) quote = 0;
			else if (quote === 0) quote = unit;
			found.push(quote);
			continue;
		}
		if ((unit | 32) >= 97 && (unit | 32) <= 122) found.push("letter");
		else if (unit < 48) found.push("low");
		else if (unit <= 57 && 48 <= unit) found.push(unit - 48);
		else if (unit > 0xffff) found.push("never");
		else found.push(typeof unit, table[unit], unit & 1 ? "odd" : "even");
	}
	const past = input.charCodeAt(position + input.length);
	found.push(
		past,
		past < 1,
		past > 1,
		past >= 0,
		past <= 0,
		!(past < 5),
		past === past,
		past | 0,
		~past,
		table[past],
		past ? "yes" : "no",
		position + 1,
		1 / position,
		-position,
		`${input}${position}`,
		input.length * position
	);
	return found;
};

/**
 * @param {string} input text
 * @param {number} at where
 * @returns {unknown} what is there
 */
const place = (input, at) => {
	calls++;
	const unit = input.charCodeAt(at);
	at += 1;
	const next = input.charCodeAt(at);
	return [unit, next, unit === next, at, input[at], input.length > at];
};

/**
 * @param {Uint8Array} bytes an array
 * @param {i32} at a place in it
 * @returns {unknown[]} what its element is taken for
 */
const element = (bytes, at) => {
	calls++;
	let value = bytes[at];
	const all = [
		value === 0,
		value === 3,
		value === -1,
		value < 3,
		value >= 0,
		value | 1,
		value << 30,
		value >>> 1,
		value ? 1 : 2,
		table[value],
		value === undefined
	];
	if (value > 2) value = "text";
	all.push(value, value === "text", value === 2, value < 2);
	const copy = table.slice();
	copy[value] = 9;
	all.push(copy[value], copy[0], copy[2]);
	return all;
};

/**
 * @param {string} text one
 * @param {string} other another
 * @returns {unknown} both
 */
const join = (text, other) => {
	calls++;
	let made = text;
	if (made.length > 2) made += other;
	const joined = made + other;
	return [joined.length, joined, made.length + other.length, typeof joined];
};

const show = (make) => {
	try {
		return make();
	} catch (err) {
		return `${err.name}: ${err.message}`;
	}
};

exports.scan = () => [
	scan("a'b\"c' Z09~{\u{1f600}", 0),
	scan("a1", 1),
	scan("", 0),
	scan("aé\u4e2d", 0)
];
exports.scanOthers = () => [
	show(() => scan("ab", -0)),
	show(() => scan("ab", 0.5)),
	show(() => scan("ab", NaN)),
	show(() => scan("ab", "1")),
	show(() => scan("ab", undefined)),
	show(() => scan("ab", -2)),
	show(() => scan("ab", 2147483648)),
	show(() => scan(["x", "y"], 0)),
	show(() => scan(null, 0)),
	show(() => scan(12, 0)),
	show(() => scan(new String("ab'c"), 0)),
	show(() =>
		scan(
			{ length: 3, charCodeAt: (i) => [39, "39", { valueOf: () => 97 }][i] },
			0
		)
	),
	show(() => scan({ length: 3, charCodeAt: () => 10n }, 0)),
	show(() => scan({ length: 1, charCodeAt: () => Symbol("s") }, 0))
];
exports.place = () => [
	place("abc", 0),
	place("abc", 2),
	place("abc", -1),
	place("abb", 1.5),
	place("aab", "0"),
	place("aab", null),
	place("aab", -0)
];
exports.element = () => [
	...[0, 1, 2, 3, 7].map((at) => element(new Uint8Array([0, 1, 2, 3]), at)),
	...[0, 1, 3, 5].map((at) => element(deltas, at)),
	...[0, 1, 2, 3, 4].map((at) => element(words, at)),
	...[2, 3].map((at) => element(wide, at)),
	element([1.5], 0),
	element(["2"], 0),
	element({}, 0),
	element(new Float64Array([-0, 0.5]), 0),
	element(new Float64Array([-0, 0.5]), 1)
];
exports.patched = () => {
	const { charCodeAt } = String.prototype;
	const answers = [39, "a", undefined, null, 1.5, -1, {}, true, NaN, -0];
	let i = 0;
	String.prototype.charCodeAt = function patched() {
		return answers[i++ % answers.length];
	};
	try {
		return [scan("0123456789", 0), scan("0123456789", 0), place("ab", 0)];
	} finally {
		String.prototype.charCodeAt = charCodeAt;
	}
};
exports.join = () => [
	join("a", "b"),
	join("abc", "d".repeat(40)),
	join(["a", "b", "c"], { toString: () => "z" }),
	join("abc", 4),
	show(() => join(null, "a"))
];
exports.kept = () => {
	const lists = [];
	for (let i = 0; i < 60; i++) lists.push(scan(`${i}'x"${i}`, i % 3));
	return [lists[7], lists[59], calls > 0];
};
