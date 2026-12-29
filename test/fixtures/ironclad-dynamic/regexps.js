"use strict";

/**
 * Regular expressions of the dynamic mode, against Node.js's own.
 */

const thrown = (run) => {
	try {
		return run();
	} catch (err) {
		return `${err.name}: ${err.message}`;
	}
};
// What the host copies of an object does not tell that it has no prototype.
const named = ({ groups, indices, ...rest }) => [
	rest,
	{ ...groups },
	[...indices],
	{ ...indices.groups }
];
const all = (regexp, text) => {
	const found = [];
	let match;
	while ((match = regexp.exec(text)) !== null) {
		found.push([match.index, ...match]);
		if (match[0] === "") regexp.lastIndex++;
	}
	return found;
};

exports.execs = () => [
	/b(c)?(d)/.exec("abcd"),
	named(/(?<year>\d{4})-(?<month>\d\d)/d.exec("on 2024-05")),
	/(z)((a+)?(b+)?(c))*/.exec("zaacbbbcac"),
	/(?=(a+))a*b\1/.exec("baaabac"),
	/(.*?)a(?!(a+)b\2c)\2(.*)/.exec("baaabaac"),
	/(?:a*?)*?b/.exec("aab"),
	/(?:(a)|b)*/.exec("ab"),
	/(a*)*/.exec("b"),
	/(?:){3}x??/.exec("x")
];
exports.lookbehinds = () => [
	/(?<=\$)\d+(\.\d*)?/.exec("USD $10.89"),
	/(?<!\$)\b\d+/.exec("$10 20"),
	/(?<=(\d+)(\d+))$/.exec("1053"),
	/(?<=\1(a))aa/.exec("baaaa"),
	/(?<=^\s*)\w/g[Symbol.match]("  ab"),
	/(?<=([abc]+)).\1/.exec("abcdbcabc"),
	/(?<=\u{1F600})./u.exec("\u{1F600}x")
];
exports.sticky = () => {
	const regexp = /a(b)?/y;
	return [
		regexp.test("aab"),
		regexp.lastIndex,
		regexp.exec("aab"),
		regexp.lastIndex,
		regexp.exec("aab"),
		regexp.lastIndex
	];
};
exports.cases = () => [
	/ſ/i.test("s"),
	/ſ/iu.test("s"),
	/[^x]/iu.test("X"),
	/\w/iu.test("\u212A"),
	/σ+/i.exec("ΣσςΣ"),
	/[à-ý]+/i.exec("ÀÉÿ"),
	/\u{10400}/iu.test("\u{10428}"),
	/(ä)\1/i.exec("äÄ"),
	/[\w-a]/.test("-"),
	/ß/i.test("ẞ"),
	/ß/iu.test("ẞ")
];
exports.properties = () => [
	"aBç Ωж中\u{1F600}1٣ _".match(/\p{L}/gu),
	"aBç Ωж中".match(/\p{Lu}|\p{Script=Greek}/gu),
	"aBç Ωж中".replace(/\P{Ll}/gu, "."),
	/^\p{Emoji_Presentation}$/u.test("\u{1F600}"),
	/^\p{RGI_Emoji}+$/v.test("👨‍👩‍👧‍👦👍🏽🇨🇭#️⃣"),
	"👨‍👩‍👧‍👦👍🏽🇨🇭".match(/\p{RGI_Emoji}/gv),
	/[\p{L}--[a-z]]/v.exec("abÇ"),
	/[\p{L}&&\p{ASCII}]+/v.exec("çabÇ"),
	/^[\q{abc|d|}x]$/v.test("abc"),
	/\p{scx=Hira}/u.test("ー"),
	/\p{sc=Hira}/u.test("ー")
];
exports.errors = () =>
	[
		["(", ""],
		[")", ""],
		["[", ""],
		["[b-a]", ""],
		["*", ""],
		["a**", ""],
		["\\", ""],
		["a{2,1}", ""],
		["(?<n", ""],
		["(?<n>a)(?<n>b)", ""],
		["\\k<a>(?<b>)", ""],
		["(?a)", ""],
		["\\p{Nothing}", "u"],
		["\\u{110000}", "u"],
		["\\-", "u"],
		["{", "u"],
		["a{", "u"],
		["[\\d-z]", "u"],
		["\\1", "u"],
		["(?=a)*", "u"],
		["(?<=a)*", ""],
		["[a&&&b]", "v"],
		["[(]", "v"],
		["[^\\p{RGI_Emoji}]", "v"],
		["a", "gg"],
		["a", "uv"],
		["a", "x"],
		["(/\n", "g"]
	].map(([source, flags]) => thrown(() => new RegExp(source, flags)));
exports.replaces = () => [
	"abcabc".replace(/b(c)/, "[$&|$1|$2|$`|$'|$$|$01]"),
	"abcabc".replace(/b(c)/g, "<$1>"),
	"john smith".replace(/(?<first>\w+) (?<last>\w+)/, "$<last> $<first> $<no>"),
	"abc".replace(/(?:)/g, "-"),
	"\u{1F600}x".replace(/(?:)/gu, "-"),
	"\u{1F600}x".replace(/(?:)/g, "-").length,
	"a-b-c".replace(/-(.)/g, (match, letter, index, text) =>
		[match, letter.toUpperCase(), index, text].join()
	),
	"aXb".replace(/(?<x>X)/, (...args) => `${args.slice(0, 4)}${args[4].x}`),
	"aaa".replace(/a/y, "b"),
	"aaba".replace(/a/gy, "é"),
	"x".replaceAll(/x/g, "$&$&"),
	"none".replace(/q/, "z")
];
exports.splits = () => [
	"a1b2c".split(/\d/),
	"a1b2c".split(/(\d)/),
	"a1b2c".split(/(\d)/, 3),
	"abc".split(/(?:)/),
	"".split(/x/),
	"".split(/(?:)/),
	"\u{1F600}a".split(/(?:)/u),
	"aXbxc".split(/x/i),
	"ab".split(/a*?/),
	"A<B>bold</B>and<CODE>coded</CODE>".split(/<(\/)?([^<>]+)>/),
	"abc".split(/b/, 0)
];
exports.matches = () => [
	"test1test2".match(/t(e)(st(\d?))/),
	"test1test2".match(/t(e)(st(\d?))/g),
	"x".match(/y/g),
	[..."test1test2".matchAll(/t(e)(st(\d?))/g)],
	"abc".search(/c/),
	"abc".search(/d/),
	thrown(() => "a".matchAll(/a/))
];
exports.lines = () => [
	"a\nb\r\nc".match(/^.$/gm),
	"a\nb\r\nc".match(/^.*$/),
	"a\nb".match(/a.b/),
	"a\nb".match(/a.b/s),
	all(/^/gm, "a\n\nb"),
	all(/$/gm, "a\n\nb")
];
exports.texts = () => [
	String(/a\/[/]b/gimsuy),
	new RegExp("/\n").source,
	new RegExp("").source,
	String(new RegExp(/x/g, "i")),
	/a/dgimsy.flags,
	/a/v.unicodeSets,
	Object.prototype.toString.call(/a/),
	Object.getOwnPropertyNames(/a/),
	RegExp.length,
	RegExp.name,
	RegExp(/a/) === /a/
];
exports.legacy = () => {
	const regexp = /(b)(c)?/;
	regexp.exec("abd");
	const before = [
		RegExp.$1,
		RegExp.$2,
		RegExp.$3,
		RegExp.lastMatch,
		RegExp["$`"],
		RegExp["$'"],
		RegExp.input,
		RegExp.lastParen
	];
	regexp.compile("x", "g");
	return [before, String(regexp), regexp.global];
};
exports.subclass = () => {
	class Counting extends RegExp {
		exec(text) {
			this.count = (this.count || 0) + 1;
			return super.exec(text);
		}
	}
	const regexp = new Counting("a", "g");
	return [
		"banana".replace(regexp, "o"),
		regexp.count,
		"abab".split(new Counting("b"))
	];
};
exports.patched = () => {
	const regexp = /a/;
	regexp.exec = () => ({ index: 1, 0: "b", length: 1 });
	return ["abc".replace(regexp, "_"), regexp.test("z"), "abc".match(regexp)];
};
exports.long = () => {
	const text = `${"x".repeat(200000)}y`;
	return [
		/(?:x|z)*y/.exec(text).index,
		/^(?:.|\n)*$/.test(text),
		/x*?y/.exec(text)[0].length,
		/(x+x+)+z/.test(`${"x".repeat(18)}`),
		text.replace(/x{1000}/g, "-")
	];
};
exports.reuse = () => {
	const made = [];
	for (let i = 0; i < 300; i++)
		made.push(new RegExp(`a{${i % 100}}b`).test("aaab"));
	return made.filter(Boolean).length;
};
exports.nested = () => [
	/((a)|(b))*?c/.exec("abc"),
	/(?:(\w+)\s*=\s*(\d+);?\s*)+/.exec("a = 1; b=22;"),
	/^(?:\+|-)?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.exec("-1.5e+10"),
	/"(?:[^"\\]|\\.)*"/.exec('say "a \\" b" now'),
	/(a?)*?b/.exec("aab"),
	/(?:a|ab)(?:c|bcd)(d*)/.exec("abcd"),
	/([^]{2,3}?)+x/.exec("abcdefx")
];
