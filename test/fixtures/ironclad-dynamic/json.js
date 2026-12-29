"use strict";

const attempt = (run) => {
	try {
		return run();
	} catch (err) {
		return `${err.name}: ${err.message}`;
	}
};

let seed = 1;
const random = (limit) => {
	seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff;
	return (seed >>> 8) % limit;
};

const WORDS = ["a", "b", "0", "10", "name", "__proto__", "x\"y", "é", "日本", "\n", "", "a\\b", "\ud800", "😀", "a long enough name to matter", "constructor", "with \u0001 inside"];
const NUMBERS = [0, -0, 1, -1, 1.5, 1e21, 1e-7, 123456789012, 0.1, 2147483648, -2147483648, 1.7976931348623157e308, 5e-324, NaN, Infinity, 100, 4294967295];

const make = (depth) => {
	const kind = random(depth > 4 ? 5 : 8);
	if (kind === 0) return NUMBERS[random(NUMBERS.length)];
	if (kind === 1) return WORDS[random(WORDS.length)];
	if (kind === 2) return [true, false, null, undefined][random(4)];
	if (kind === 3) return random(100000) - 50000;
	if (kind === 4) return random(1000000) / 1000;
	if (kind === 5) {
		const list = [];
		for (let i = random(6); i > 0; i--) list.push(make(depth + 1));
		return list;
	}
	const object = {};
	for (let i = random(6); i > 0; i--) object[WORDS[random(WORDS.length)]] = make(depth + 1);
	return object;
};

exports.written = () => {
	seed = 7;
	const out = [];
	for (let i = 0; i < 300; i++) {
		const value = make(0);
		out.push(JSON.stringify(value), JSON.stringify(value, null, i % 12), JSON.stringify(value, null, "é-"));
	}
	return out;
};

exports.readBack = () => {
	seed = 11;
	const out = [];
	for (let i = 0; i < 300; i++) {
		const text = JSON.stringify([make(0)], null, i % 3);
		out.push(JSON.parse(text));
		if (JSON.stringify(JSON.parse(text), null, i % 3) !== text) out.push(text);
	}
	return out;
};

exports.broken = () => {
	seed = 23;
	const out = [];
	const pieces = "{}[]:,\"\\u0x1-+.eEtrulfasn \n\t\r\u0001é日";
	for (let i = 0; i < 3000; i++) {
		let text = JSON.stringify([make(1), make(1)]);
		const at = random(text.length);
		const what = random(3);
		const piece = pieces[random(pieces.length)];
		if (what === 0) text = text.slice(0, at);
		else if (what === 1) text = text.slice(0, at) + piece + text.slice(at);
		else text = text.slice(0, at) + piece + text.slice(at + 1);
		out.push([text, attempt(() => JSON.stringify(JSON.parse(text)))]);
	}
	return out.filter((pair, i) => i % 4 === 0 || !pair[1].startsWith("[")).map(String);
};

exports.messages = () =>
	[
		"", " ", "undefined", "NaN", "Infinity", "[object Object]", "a", "{", "{a", "{,", "{\"a\"", "{\"a\":", "{\"a\":1", "{\"a\":1,", "{\"a\":1,}", "{\"a\" 1}", "[", "[1", "[1,", "[1,]", "[,", "[1 2]", "1 2", "1 \"a\"", "-", "-a", "01", "1.", "1.a", ".5", "1e", "1e+", "1ea", "\"", "\"a", "\"\\", "\"\\x\"", "\"\\u12\"", "\"\\u12", "\"\\u12g4\"", "\"\n\"", "tru", "trux", "fals", "nul", "nulls", "tr\"", "tr1", "tru-", "{\"a\":1 \"b\"}", "{1:2}", "[1}", "{\"a\":1]", "01]", "-01", "[\n\n  x]", "{\r\n\"a\":\r\n\n x}", "0123456789 abcdefghij klmnopqrst", "[0,1,2,3,4,5,6,7,8,x]", "[0,1,2,3,4,5,6,7,8,9,10,11,x,12,13,14,15,16,17]", "x,1,2,3,4,5,6,7,8,9,10,11", "[1,2,3,4,5,6,7,8,9,10,x]", "[日本語 日本語 日本語 日本語 日本語]", "\ufeff1", "\u00a01"
	].map((text) => `${text} → ${attempt(() => JSON.stringify(JSON.parse(text)))}`);

exports.arguments = () => [
	attempt(() => JSON.parse(undefined)),
	attempt(() => JSON.parse({})),
	attempt(() => JSON.parse([])),
	attempt(() => JSON.parse([1])),
	attempt(() => JSON.parse(null)),
	attempt(() => JSON.parse(Symbol("a"))),
	attempt(() => JSON.stringify(1n)),
	JSON.stringify(undefined),
	JSON.stringify(() => {}),
	JSON.stringify(Symbol("a")),
	JSON.stringify([undefined, () => {}, Symbol("a")]),
	JSON.stringify({ a: undefined, b: () => {}, c: Symbol("a"), [Symbol("d")]: 1 }),
	JSON.stringify(new Number(3)), JSON.stringify(new String("s")), JSON.stringify(new Boolean(false)),
	JSON.stringify({ a: [new Number(3), new String("x"), new Boolean(true), Object(Symbol("a"))] }),
	JSON.stringify(new Map([[1, 2]])), JSON.stringify(new Error("x")), JSON.stringify([, 1]),
	JSON.stringify("\u2028\u2029\u007f\u0000\ud83d\ude00\ude00\ud83d"),
	JSON.stringify({ a: 1, b: [1, { c: 2 }] }, ["b", "c"]),
	JSON.stringify({ 1: 1, 2: 2, a: 3 }, [2, new Number(1), new String("a"), {}, "a"]),
	JSON.stringify({ a: [1, 2] }, null, "123456789012345"),
	JSON.stringify({ a: [], b: {} }, null, 20),
	JSON.stringify([[], {}], null, new Number(2)),
	JSON.stringify({ toJSON() { return { a: this === undefined }; } }),
	JSON.stringify({ a: { toJSON(key) { return `${key}!`; } }, b: [{ toJSON(key) { return `${key}?`; } }] }),
	JSON.stringify({ get a() { return 5; }, b: Object.create({ inherited: 1 }, { own: { value: 1, enumerable: true }, hidden: { value: 2 } }) }),
	JSON.stringify(Object.freeze([1, Object.freeze({ a: 1 })])),
	JSON.stringify(new Proxy([1, 2], {})), JSON.stringify(new Proxy({ a: 1 }, {}))
];

exports.circles = () => {
	const one = { x: 1 };
	one.self = one;
	const a = { name: "a" };
	const b = { a };
	const c = [0, b];
	a.c = c;
	class Tree {
		constructor() {
			this.left = { up: this };
		}
	}
	const long = {};
	let at = long;
	for (let i = 0; i < 8; i++) at = at[`p${i}`] = {};
	at.back = long;
	const list = [1, [2]];
	list[1].push(list);
	return [one, a, c, new Tree(), { q: long }, long, list].map((value) => attempt(() => JSON.stringify(value)));
};

exports.replacers = () => {
	const seen = [];
	const text = JSON.stringify({ a: [1, { b: 2 }], c: "d", e: null }, function (key, value) {
		seen.push([key, Array.isArray(this), typeof value]);
		if (key === "c") return undefined;
		return typeof value === "number" ? value + 1 : value;
	}, 1);
	return [text, seen];
};

exports.revivers = () => {
	const seen = [];
	const value = JSON.parse("{\"b\":[1.0,2e1,\"\\u0041\",{\"c\":null}],\"a\":true,\"1\":-0,\"b\":[1,2,[3]]}", function (key, held, context) {
		seen.push([key, held, context && context.source, Array.isArray(this)]);
		if (key === "0") return undefined;
		return typeof held === "number" ? held * 2 : held;
	});
	return [value, seen, JSON.parse("[1,2,3]", function (key, held) {
		if (key === "0") this[1] = 22;
		return held;
	})];
};

exports.raw = () => {
	const raw = JSON.rawJSON("1e1000");
	return [
		JSON.stringify({ a: raw, b: [JSON.rawJSON("\"x\"")] }),
		JSON.stringify(raw), JSON.isRawJSON(raw), JSON.isRawJSON({}), Object.isFrozen(raw), Object.getPrototypeOf(raw), Object.keys(raw),
		...["", " 1", "1 ", "{}", "[]", "x", "\n"].map((text) => attempt(() => JSON.rawJSON(text)))
	];
};

exports.deep = () => {
	const deep = JSON.parse("[".repeat(100000) + "]".repeat(100000));
	let at = deep;
	let count = 0;
	while (at.length > 0) {
		at = at[0];
		count++;
	}
	let nested = 1;
	for (let i = 0; i < 1500; i++) nested = { nested };
	return [count, JSON.stringify(nested).length, attempt(() => {
		let big = [];
		for (let i = 0; i < 1000000; i++) big = [big];
		return JSON.stringify(big).length;
	})];
};

exports.keys = () => {
	const list = JSON.parse("[{\"a\":1,\"b\":2},{\"a\":1,\"b\":2},{\"a\":3,\"c\":2},{\"b\":1,\"a\":2},{\"a\":1,\"a\":2,\"b\":3},{\"\\u0061\":5,\"b\":6}]");
	list[0].z = 1;
	const many = {};
	for (let i = 0; i < 600; i++) many[`key${i * 7 % 600}`] = i;
	many[5] = 1;
	const text = JSON.stringify(many);
	return [list, JSON.stringify(list), JSON.stringify(JSON.parse(text)) === text, Object.keys(JSON.parse("{\"__proto__\":1,\"2\":1,\"1\":2}"))];
};

exports.numbers = () => {
	seed = 3;
	const out = [];
	for (let i = 0; i < 3000; i++) {
		let text = random(2) ? "-" : "";
		text += random(3) === 0 ? "0" : String(1 + random(9)) + "0123456789".repeat(3).slice(random(10), 10 + random(20));
		if (random(2)) text += `.${random(1000000)}${random(3) === 0 ? random(1000000) : ""}`;
		if (random(3) === 0) text += `e${["", "+", "-"][random(3)]}${random(330)}`;
		out.push(JSON.parse(text) === Number(text) ? JSON.stringify(JSON.parse(text)) : text);
	}
	return out;
};
