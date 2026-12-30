// What a source that does not parse is refused with.
const evaluate = eval;
const refusal = (f) => {
	try {
		f();
		return "none";
	} catch (err) {
		return `${err.name}: ${err.message}`;
	}
};
exports.sources = () =>
	[
		"[...a, b] = 1",
		"[...[1], a] = 1",
		"[1, ...[], 2] = []",
		"function f(...a, b) {}",
		"(...a, b) => 1",
		"/foo/\\u0069",
		"/foo/gg",
		"({ void && null })",
		"({ void 1 })",
		"({ a, 1 })",
		"({ 'b' })",
		"({ if, a })",
		"new { native, 0.2 }",
		"f(1 2)",
		"f(a b)",
		"f(a.b c)",
		"f(a,,b)",
		"f(,)",
		"if (a b) ;",
		"f(1",
		"new.targe",
		"function () {}",
		"await 1",
		"a ?? b || c",
		"a || b ?? c",
		'"\\x"',
		'"\\u12"',
		"`\\u12`",
		"\\",
		"a.0.2",
		"'use strict'; [01, 08]",
		"'use strict'; 010",
		"1.isNull"
	].map((code) => `${code}: ${refusal(() => evaluate(code))}`);
exports.functions = () =>
	[
		["}), x = this, (function() {"],
		["a", "}"],
		["a", "}{"],
		["/*", "*/){"],
		["a){", "}"],
		["", "}, function(){"],
		["a b", ""],
		["a=", "1"],
		["a", "return a"],
		["", "//"]
	].map((parts) => refusal(() => Function(...parts)));
