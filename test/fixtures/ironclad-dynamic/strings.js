"use strict";
const attempt = (run) => {
	try {
		return run();
	} catch (error) {
		return [error.name, error.message];
	}
};
const text = "the quick brown fox";
const wide = "a\u00e9\u1234\ud83d\ude00z\ud800";
exports.positions = () => {
	const results = [];
	for (const at of [undefined, 0, 1, 5, 18, 19, 20, -1, -30, NaN, Infinity, -Infinity, "3", 2.7]) {
		for (const one of [text, wide]) {
			results.push([one.at(at), one.charAt(at), one.charCodeAt(at), one.codePointAt(at), one.slice(at), one.slice(2, at), one.substring(at), one.substring(4, at), one.substr(at), one.substr(at, 3), one.substr(1, at), one.indexOf("o", at), one.lastIndexOf("o", at), one.includes("k", at), one.startsWith("q", at), one.endsWith("e", at), one.indexOf("", at), one.lastIndexOf("", at)]);
		}
	}
	return results;
};
exports.build = () => ["ab".repeat(3), "".repeat(1e9), "x".padStart(10, "abc"), "x".padEnd(10, "abc"), "x".padStart(3, ""), "abc".padEnd(2), "é".padEnd(4, "\u1234"), "a".concat(1, null, undefined, [2, 3]), wide.concat("b"), String.fromCharCode(97, 0x1234, 65536 + 98, "99"), String.fromCharCode(), String.fromCodePoint(97, 0x1f600, 0xd800), String.raw`a\n${1}b${2}`, String.raw({ raw: "abc" }, 1, 2, 3)];
exports.split = () => ["a,b,c".split(","), "a,b,c".split(",", 2), "abc".split(""), "abc".split("", 2), "".split(""), "".split(","), "abc".split(), "abc".split(undefined, 0), "a--b--".split("--"), wide.split(""), "abc".split("abc"), "aXbX".split("X", -1)];
exports.replace = () => ["abcabc".replace("b", "[$$|$&|$`|$'|$1|$<a>|$]"), "abcabc".replaceAll("b", "<$`>"), "abc".replaceAll("", "-"), "abc".replace("", "-"), "aaa".replaceAll("a", (match, at, whole) => match + at + whole), "abc".replace("x", "y"), "aaaa".replaceAll("aa", "b"), "a\u1234b".replace("\u1234", "$&$&"), "abc".replace("b", () => "$&"), "abc".replace("b", undefined)];
exports.trim = () => ["\t\n\u00a0\ufeff a b \u2003\u2029", "abc", "", "   "].map((one) => [one.trim(), one.trimStart(), one.trimEnd()]);
exports.iterate = () => [[...wide], [...""], Array.from("a\ud83d\ude00"), (() => {
	const iterator = "ab"[Symbol.iterator]();
	return [iterator.next(), iterator.next(), iterator.next(), iterator.next(), iterator[Symbol.toStringTag]];
})()];
exports.html = () => ["a".anchor('"x"'), "a".big(), "a".blink(), "a".bold(), "a".fixed(), "a".fontcolor("red"), "a".fontsize(7), "a".italics(), "a".link("u"), "a".small(), "a".strike(), "a".sub(), "a".sup()];
exports.wellFormed = () => [wide.isWellFormed(), wide.toWellFormed(), "abc".isWellFormed(), "\udc00\ud800a\ud83d\ude00\ud83d".toWellFormed(), "\ud83d\ude00".isWellFormed()];
exports.objects = () => {
	const object = new String("abc");
	object[5] = "x";
	object.name = 1;
	return [Object.keys(object), object.length, object[1], typeof object, object + "d", object == "abc", object instanceof String, delete object[7], "1" in object, String(object), `${object}`, String(), String(null), String([1, [2, 3]]), String({}), String(Symbol("q")), new String("a").valueOf(), "abc".length, "abc"[1], "abc"[3], Object.keys("ab")];
};
exports.lengths = () => {
	const results = [];
	for (const name of ["at", "charAt", "concat", "endsWith", "includes", "indexOf", "lastIndexOf", "localeCompare", "match", "normalize", "padEnd", "repeat", "replace", "slice", "split", "startsWith", "substr", "substring", "toLowerCase", "trim", "valueOf"]) results.push([name, ""[name].length, ""[name].name]);
	return [results, String.length, String.fromCharCode.length, String.raw.length, "".trimLeft.name, ""[Symbol.iterator].name];
};
exports.errors = () =>
	[
		() => "a".repeat(-1),
		() => "a".repeat(Infinity),
		() => "abc".repeat(2 ** 28),
		() => "a".padEnd(2 ** 30),
		() => String.fromCodePoint(-1),
		() => String.fromCodePoint(1.5),
		() => String.fromCodePoint(0x110000),
		() => String.prototype.trim.call(null),
		() => String.prototype.at.call(undefined),
		() => String.prototype.toString.call({}),
		() => String.prototype.valueOf.call(1),
		() => String.prototype.indexOf.call(12345, 34),
		() => "a".indexOf(Symbol("a")),
		() => "a".includes({ [Symbol.match]: true }),
		() => "a".split({ [Symbol.split]: 1 }),
		() => "a".replace({ [Symbol.replace]: (one, two) => [one, two] }, "x"),
		() => String.raw(),
		() => `${Symbol("a")}`,
		() => ""[Symbol.iterator].call(null),
		() => ""[Symbol.iterator]().next.call({}),
		() => "a".normalize("x")
	].map(attempt);
exports.uris = () =>
	[
		() => encodeURIComponent("azAZ09-_.!~*'();/?:@&=+$,# %\u00e9\u1234\ud83d\ude00"),
		() => encodeURI("azAZ09-_.!~*'();/?:@&=+$,# %\u00e9\u1234\ud83d\ude00"),
		() => encodeURI("\ud800"),
		() => encodeURIComponent("\udc00a"),
		() => decodeURI("%3B%2F%23%41%c3%a9%F0%9F%98%80"),
		() => decodeURIComponent("%3B%2F%23%41%c3%a9%F0%9F%98%80"),
		() => decodeURI("%"),
		() => decodeURI("%e9"),
		() => decodeURI("%C0%80"),
		() => decodeURI("%ED%A0%80"),
		() => decodeURI("%F4%90%80%80"),
		() => decodeURI("%E1%80"),
		() => decodeURI("%zz"),
		() => escape("a @*_+-./\u00e9\u1234%"),
		() => unescape("%u1234%e9%E9%zz%u12%"),
		() => decodeURIComponent("abc")
	].map(attempt);
exports.symbols = () => [Symbol("a").toString(), Symbol("a").description, Symbol().description, Symbol("").description, Symbol.for("a") === Symbol.for("a"), Symbol.keyFor(Symbol.for("a")), Symbol.keyFor(Symbol("a")), Symbol.iterator.toString(), Object(Symbol("a")).toString(), typeof Object(Symbol.iterator), Symbol.length, Symbol.for.name, attempt(() => new Symbol()), attempt(() => Symbol() + ""), attempt(() => +Symbol()), attempt(() => Symbol.keyFor("a")), attempt(() => Symbol.prototype.toString.call(1)), Symbol.prototype[Symbol.toStringTag], attempt(() => Symbol(Symbol()))];
