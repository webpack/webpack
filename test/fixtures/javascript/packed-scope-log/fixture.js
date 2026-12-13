"use strict";

// The sources `PackedScopeLog.unittest.js` packs the build log of, each with
// the edits code generation makes and the text it puts around them.

const fs = require("fs");
const path = require("path");

const imported = 'import { a } from "./a";\n';

/**
 * @param {string} original the source
 * @param {string} needle text in it, starting with a name or keyword
 * @returns {[number, number]} the start and inclusive end of the needle's first word
 */
const rangeOf = (original, needle) => {
	const start = original.indexOf(needle);
	const word = /** @type {RegExpExecArray} */ (/^[\w$]+/.exec(needle))[0];
	return [start, start + word.length - 1];
};

/** @typedef {[number, number, string]} Edit start, inclusive end and text of a replacement */
/** @typedef {{ title: string, original: string, edits: Edit[], prefix?: string, suffix?: string }} EditCase */

const renamed = fs.readFileSync(path.join(__dirname, "index.js"), "utf8");
const list = `${imported}export const list = [\n\t// the end.\n\ta\n];\n`;
const declared = "export const b = 1;\n";
const keyed = `${imported}export const o = { a };\n`;
const twice = `${imported}export const o = { a };\nexport const p = { a };\n`;
const arrow = "export const f = () => 1;\n";
const guarded = "export const f = (a, b) => a && b;\n";
const called = "export const b = f(c, d);\n";
const defaultFunction = "export default function() {\n\tc();\n}\n";
const arrowRead = "export const f = () => o;\n";
const classDeclaration = "export class A {}\n";
const read = "export const b = c;\n";
const references = `${imported}${Array.from(
	{ length: 20 },
	(_, index) => `export const x${index} = a;\n`
).join("")}`;

/**
 * @param {string} original a default export of an expression
 * @param {string} open the text put in place of `export default `
 * @param {string=} close the text put after the export
 * @returns {EditCase} the export made a declarator's parenthesized value
 */
const wrapped = (original, open, close = ");") => {
	const end = original.lastIndexOf("}") + 1;
	return {
		title: `a default export of ${original.slice(15, end)} made an operand`,
		original,
		edits: [
			[0, 14, open],
			[end, end - 1, close]
		]
	};
};
const templated = "export const f = (x) => import(`./dir/${x}.js`);\n";
const deadElse =
	"export function f(g) {\n\tif (g) {\n\t\th();\n\t} else {\n\t\tvar i = 1, a = { b: 2 };\n\t\th(i, a);\n\t}\n\treturn i;\n}\n";
const declaratorOpen =
	"/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (";
const method = "export const o = {\n\trecord(entry) {\n\t\treturn entry;\n\t}\n};\n";

/** @type {EditCase[]} */
module.exports.mapped = [
	{
		title: "an AMD define made a sequence",
		original: "define([\"./a\"], function (a) {\n\treturn a;\n});\n",
		edits: [
			[0, 6, "!(__WEBPACK_AMD_DEFINE_ARRAY__ = "],
			[8, 12, "__webpack_require__(/*! ./a */ 1)"],
			[14, 15, ", __WEBPACK_AMD_DEFINE_RESULT__ = ("],
			[
				43,
				43,
				").apply(exports, __WEBPACK_AMD_DEFINE_ARRAY__),\n__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__))"
			]
		],
		prefix: "var __WEBPACK_AMD_DEFINE_ARRAY__, __WEBPACK_AMD_DEFINE_RESULT__;\n"
	},
	{
		title: "an argument added before a call's `)`",
		original: "new Worker(new URL(\"./w.js\", import.meta.url));\n",
		edits: [[45, 44, ', { type: "module" }']]
	},
	{
		title: "an object with a shorthand removed as dead code",
		original: "const val = 1;\nexport const p = c ? { val } : {};\n",
		edits: [[36, 42, "0"]]
	},
	{
		title: "a shorthand made a spread",
		original: "const x = 1;\nexport default { x };\n",
		edits: [[30, 30, "...void (x)"]]
	},
	{
		title: "a shorthand made a computed key",
		original: "const __proto__ = 1;\nexport const o = { __proto__ };\n",
		edits: [[40, 48, '["__proto__"]: y']]
	},
	wrapped("export default class {\n\tm() {\n\t\treturn c;\n\t}\n}\n", declaratorOpen),
	wrapped("export default function () {\n\treturn c;\n}\n", declaratorOpen),
	wrapped("export default function* () {\n\tyield c;\n}\n", "f(c, "),
	wrapped("export default (e) => {\n\treturn e;\n}\n", declaratorOpen),
	wrapped("export default class {}\n", "/* x */ const d = [(", ")];"),
	{
		title: "an anonymous class made an operand",
		original: "export default class {}\n",
		edits: [
			[0, 14, "const D = null && ("],
			[23, 22, ")"]
		]
	},
	{
		title: "a destructured shorthand given a key",
		original: "const { value, other } = o;\nexport default value + other;\n",
		edits: [
			[8, 12, '/* value */ "U": value'],
			[15, 19, "/* other */ b: other"]
		]
	},
	{
		title: "statements removed as dead code",
		original:
			'import { a } from "./a";\nif (false) {\n\tconst b = a;\n\tf(b);\n}\nvar c = 1;\nexport { c };\n',
		edits: [
			[0, 23, ";"],
			[36, 59, "// removed by dead control flow\n{}"],
			[61, 70, "// removed by dead control flow\n var c; "]
		]
	},
	{
		title: "a template's head replaced",
		original: templated,
		edits: [[templated.indexOf("`"), templated.indexOf("$") - 1, "`./"]]
	},
	{
		title: "a template's tail replaced",
		original: templated,
		edits: [[templated.indexOf("}") + 1, templated.lastIndexOf("`"), "`"]]
	},
	{
		title: "a call one edit opens and another gives arguments",
		original: "export let b = 1;\nexport const f = () => {\n\tb = 2;\n};\n",
		edits: [
			[44, 43, "s(("],
			[49, 48, "), c)"]
		]
	},
	{
		title: "a call's arguments split over edits",
		original: called,
		edits: [
			[17, 16, "!(r = "],
			[24, 23, ", q = (c))"]
		]
	},
	{
		title: "a list one edit opens and another ends",
		original: called,
		edits: [
			[17, 16, "Object.assign({}, ["],
			[24, 23, "], { d: c })"]
		]
	},
	{
		title: "statements after a comment and `else` removed as dead code",
		original:
			"export function f(g) {\n\tif (g) {\n\t\th();\n\t} else {\n\t\tconst { a } = g;\n\t\th(a);\n\t}\n\t// a comment\n\tg.forEach((x) => h(x));\n}\n",
		edits: [
			[48, 78, "// removed by dead control flow\n{}"],
			[95, 117, "// removed by dead control flow\n"]
		]
	},
	{
		title: "a dead `else` block keeping its `var` names",
		original: deadElse,
		edits: [
			[
				deadElse.indexOf("{\n\t\tvar"),
				deadElse.indexOf("}\n\treturn"),
				"// removed by dead control flow\n{ var i, a; }"
			]
		]
	},
	{
		title: "a statement replaced after a comment ending in a dot",
		original: "// it runs.\nexports.e = [];\n",
		edits: [[12, 20, "exports.U"]]
	},
	{
		title: "a method's key renamed",
		original: method,
		edits: [[method.indexOf("record"), method.indexOf("record") + 5, "g"]]
	},
	{
		title: "an anonymous default export function named by an edit",
		original: defaultFunction,
		edits: [
			[0, 14, "/* harmony default export */ "],
			[0, 14, ""],
			[15, 25, "function __WEBPACK_DEFAULT_EXPORT__() "]
		]
	},
	{
		title: "an anonymous default export function with parameters named by an edit",
		original: "export default function(name) {\n\treturn name;\n}\n",
		edits: [
			[0, 14, "/* harmony default export */ "],
			[0, 14, ""],
			[15, 23, "function __WEBPACK_DEFAULT_EXPORT__("]
		]
	},
	{
		title: "an anonymous default export generator named by an edit",
		original: "export default function* () {\n\tyield c;\n}\n",
		edits: [
			[0, 14, "/* harmony default export */ "],
			[0, 14, ""],
			[15, 27, "function* __WEBPACK_DEFAULT_EXPORT__() "]
		]
	},
	{
		title: "statements a generator writes around the original",
		original: declared,
		edits: [],
		prefix:
			"function g(req) {\n\ttry {\n\t\tif (!h(req)) { return { d: 1 }; } else { const e = 1; throw e; }\n\t} catch (err) { return err; } finally { k(); }\n}\n",
		suffix:
			"\ntry { const q = 1; } catch (e) { const r = e; }\nif (q) { w(); } else if (r) { v(); }\n"
	},
	{
		title: "guarded blocks around the original, one declaring lexically",
		original: declared,
		edits: [],
		prefix: "if (q) { w(); }\n",
		suffix: "\nif (q) { let e = 1; throw e; }\n"
	},
	{
		title: "a call's arguments replaced by a list",
		original: called,
		edits: [
			[called.indexOf("c, d"), called.indexOf("c, d") + 3, "/* list */ x.p + y, z"]
		]
	},
	{
		title: "a call closed by text that opens another call with arguments",
		original: called,
		edits: [[called.indexOf("d)"), called.indexOf("d)") + 1, "d).bind(null, e)"]]
	},
	{
		title: "an arrow's body replaced by text that opens with a space and a comment",
		original: guarded,
		edits: [
			[
				guarded.indexOf("a && b"),
				guarded.indexOf("a && b") + 5,
				" /* evaluated */ false && 0"
			]
		]
	},
	{
		title: "renames and removed imports",
		original: renamed,
		edits: [
			[0, imported.length - 1, ""],
			[...rangeOf(renamed, "f("), "g"],
			[...rangeOf(renamed, "a +"), "A_ref"],
			[...rangeOf(renamed, "export"), ""],
			[...rangeOf(renamed, "f(a)"), "g"],
			[...rangeOf(renamed, "a)"), "A_ref"]
		]
	},
	{
		title: "a property reference after a comment ending in a dot",
		original: list,
		edits: [
			[0, imported.length - 1, ""],
			[...rangeOf(list, "a\n]"), "REF._"]
		]
	},
	{
		title: "the names inserted text reads and declares",
		original: declared,
		edits: [
			[0, 6, "var v = w;\n"],
			[declared.length, declared.length - 1, '\nconst s = " c " + 1.5e3;']
		],
		prefix: "const p = (q, r);\nvar n;\n",
		suffix:
			'\nconst t = [...u, x.y, .5] /* a { comment */; // a line { comment\nvoid z, "\\"";\n'
	},
	{
		title: "a shorthand property given a key",
		original: keyed,
		edits: [
			[0, imported.length - 1, ""],
			[keyed.indexOf(" };"), keyed.indexOf(" };") - 1, ": A_ref"]
		]
	},
	{
		title: "a shorthand property replaced by its key and a reference",
		original: keyed,
		edits: [
			[0, imported.length - 1, ""],
			[keyed.lastIndexOf("a }"), keyed.lastIndexOf("a }"), "a: REF._"]
		]
	},
	{
		title: "a shorthand property kept or renamed",
		original: twice,
		edits: [
			[0, imported.length - 1, ""],
			[...rangeOf(twice, "a };\nexport const p"), "A_ref"]
		]
	},
	{
		title: "a scope opening on an edit's text",
		original: arrow,
		edits: [[arrow.indexOf("("), arrow.indexOf("("), "("]]
	},
	{
		title: "a line comment ending at a carriage return",
		original: declared,
		edits: [],
		suffix: "\nvoid (c // x\r + d);\n"
	},
	{
		title: "references put in place of names after the declarations reading them",
		original: references,
		edits: references
			.split("")
			.map((char, index) => index)
			.filter(
				(index) =>
					index >= imported.length &&
					references[index] === "a" &&
					references[index - 1] === " " &&
					references[index + 1] === ";"
			)
			.map((index) => [index, index, "REF._"])
	},
	{
		title: "a reference put in place of an arrow's body",
		original: arrowRead,
		edits: [
			[arrowRead.indexOf("o;"), arrowRead.indexOf("o;"), "REF._"]
		]
	},
	{
		title: "scopes of several kinds",
		original: "const f = () => 1;\nfunction g() {}\nconst h = () => 2;\nexport { f, g, h };\n",
		edits: []
	},
	{
		title: "a declaration after a comment put before it",
		original: classDeclaration,
		edits: [[0, 6, "/* a */ /* b */ "]]
	}
];

for (const [title, prefix] of [
	[
		"getters defining exports",
		'__webpack_require__.d(e, { "b": () => (b), c: function () { return c; }, });\n'
	],
	["a guarded statement", "if(o(c, \"d\")) d(e, {});\n"],
	[
		"a star reexport's loop",
		'var r = {};\nfor(const k in o) if(["default"].indexOf(k) < 0) r[k] = () => o[k]\n/* x */ d(e, r);\n'
	],
	["a loop with a block", "for (let k of o) {\n\tconst v = k;\n\tg(v);\n}\n"],
	["arrows with expression bodies", "f(() => c, (d) => d.e, () => g(c) || c);\n"],
	["an empty block", "{}\n"],
	["`import.meta`", "f(import.meta.url, c);\n"],
	["a function expression", "void (function () {});\n"]
]) {
	module.exports.mapped.push({
		title: `a prefix with ${title}`,
		original: declared,
		edits: [],
		prefix
	});
}

for (const [title, text] of [
	["an arrow's parenthesized body", "f(() => (c))"],
	["a nested arrow", "f(() => (g(() => (c))))"],
	["a declared helper with parameters", "0;\nfunction h(r, v) {\n\tg = v ? r : w;\n\treturn r;\n}\n"],
	[
		"a named function expression that throws",
		"Object(function m() { const e = new Error(\"x\"); e.code = 1; throw e; }())"
	],
	["a function with a parameter", "(function (c) { return c; })"],
	["a conditional expression", "(c ? c : 1)"],
	["arrows with parameters", "import(\"x\").then((m, n) => ({ d: m })).then((q) => { return q; })"],
	["an empty class expression", "f(q || class {})"],
	["an arrow's block body", "f(() => {\n\treturn c;\n})"],
	[
		"accessors and methods",
		'({ get d() { return c; }, set d(_) { throw new TypeError("x"); }, m(e, f) { return e(f); } })'
	],
	["computed string keys", '({ ["a"]: () => (c), [\'b\']: 1 })'],
	["a template", "`c`"],
	["an arrow", "(() => c)"],
	["an arrow's parameter", "(c => c)"],
	["arrows' bodies of literals", "f(() => 1, (d) => \"e\", g => [g], h => !h, k => (k))"],
	["a spread in an object", "({ ...c, d: 1, ...(e) })"],
	["a function wrapping an object with spread", "((o) => (typeof o === \"string\" ? { name: o } : { ...(o), type: void 0 }))(c)"]
]) {
	const at = declared.indexOf("1");
	module.exports.mapped.push({
		title: `inserted text with ${title}`,
		original: declared,
		edits: [[at, at, text]]
	});
}

const pattern = "const { a } = o;\nexport { a };\n";
const live = "export let a = 1;\n";
const destructured = "export let { x: a, b: [c = (d) => d] } = o;\n";
const property = `${imported}export const b = a.class;\n`;
const field = `${imported}export class C {\n\tstatic n = a;\n}\n`;

module.exports.mapped.push(
	{
		title: "a field's value an import made a member",
		original: field,
		edits: [[...rangeOf(field, "a;\n}"), "_a__WEBPACK_IMPORTED_MODULE_0__.a"]]
	},
	{
		title: "a field's value an import made an indirect callee",
		original: field,
		edits: [[...rangeOf(field, "a;\n}"), "(0,_a__WEBPACK_IMPORTED_MODULE_0__.a)"]]
	}
);

module.exports.mapped.push(
	{
		title: "a declaring keyword cut off its names",
		original: "export let a = 1, b = [c];\nexport var d = a;\n",
		edits: [
			[0, 10, ""],
			[11, 11, "A"],
			[18, 18, "B"],
			[27, 37, ""],
			[38, 38, "D"]
		]
	},
	{
		title: "a declaring keyword cut off a name holding a function",
		original: "export let a = (d) => d;\n",
		edits: [
			[0, 10, ""],
			[11, 11, "A"]
		]
	},
	{
		title: "a property named as a declaring keyword",
		original: property,
		edits: [
			[
				property.indexOf("a.class"),
				property.lastIndexOf(";") - 1,
				"_a__WEBPACK_IMPORTED_MODULE_0__.a.class"
			]
		]
	}
);

module.exports.mapped.push(
	{
		title: "a prefix with a second declarator",
		original: "b;\n",
		edits: [],
		prefix: "const c = 1, d = 2;\n"
	},
	{
		title: "a block suffix",
		original: "b;\n",
		edits: [],
		suffix: "{ c }"
	}
);

module.exports.mapped.push(
	{
		title: "a field's call whose callee an import made a member",
		original: `${imported}export class C {\n\tstatic n = a();\n}\n`,
		edits: [[54, 54, "_a__WEBPACK_IMPORTED_MODULE_0__.a"]]
	},
	{
		title: "a field's call whose callee an import made an indirect callee",
		original: `${imported}export class C {\n\tstatic n = a.b + 1;\n}\n`,
		edits: [[54, 54, "(0,_a__WEBPACK_IMPORTED_MODULE_0__.a)"]]
	}
);
const statements = "const b = c;\nfunction d() {}\nd(b);\n";
const varStatements = "var b = c;\nd(b);\n";
module.exports.mapped.push(
	{
		title: "an anonymous default class put in an object a later edit closes",
		original: "export default class {\n\tm() {}\n}\n",
		edits: [
			[0, 14, "/* harmony default export */ const D = { default: ("],
			[32, 31, ") }.default;"]
		]
	},
	{
		title: "a string put in an object a later edit closes",
		original: 'export const w = f("chat");\n',
		edits: [
			[19, 18, "{ name: "],
			[25, 24, ', type: "module" }']
		]
	},
	{
		title: "statements in a try block text around them opens and closes",
		original: statements,
		edits: [],
		prefix: "f(function (r) { try {\n",
		suffix: "\n} catch (e) { r(e); } });\n"
	},
	{
		title: "`var` statements in a try block text around them opens and closes",
		original: varStatements,
		edits: [],
		prefix: "f(function (r) { try {\n",
		suffix: "\n} catch (e) { r(e); } });\n"
	},
	{
		title: "an async module's arrow wrapper",
		original: `${statements}await d(b);\n`,
		edits: [],
		prefix: "a(module, async (h, r) => { try {\n",
		suffix: "\nr();\n} catch(e) { r(e); } }, 1);\n"
	},
	{
		title: "an async module's function wrapper",
		original: varStatements,
		edits: [],
		prefix: "a(module, async function (h, r) { try {\n",
		suffix: "\nr();\n} catch(e) { r(e); } }, 1);\n"
	},
	{
		title: "a function body one edit opens and another closes",
		original: 'require(["a"], function (a) {\n\tconst b = a;\n});\n',
		edits: [
			[0, 7, "Promise.resolve().then(function() { "],
			[8, 7, "var A = "],
			[8, 12, "[r(1)]"],
			[13, 14, "; ("],
			[45, 45, ").apply(null, A);})"]
		]
	}
);
module.exports.mapped.push({
	title: "an unused pure field value wrapped",
	original: "export class A {\n\tstatic v = () => c;\n\tw = d;\n}\n",
	edits: [
		[29, 28, "(/* unused pure expression or super */ null && ("],
		[36, 35, "))"],
		[43, 42, "(/* unused pure expression or super */ null && ("],
		[44, 43, "))"]
	]
});

const valued = "export const v = X;\n";
/**
 * @param {string} title the case's title
 * @param {string} text text put in place of the value `X`
 * @returns {EditCase} the case
 */
const valuedBy = (title, text) => ({
	title,
	original: valued,
	edits: [[17, 17, text]]
});
/**
 * @param {string} title the case's title
 * @param {string} prefix statements before the original
 * @returns {EditCase} the case
 */
const prefixed = (title, prefix) => ({
	title,
	original: "b;\n",
	edits: [],
	prefix
});

module.exports.mapped.push(
	valuedBy("an operator before a line break", "((x) => typeof\nx)(1)"),
	valuedBy(
		"a prefix increment after a line break",
		"(() => { const f = (y) => true\n++y; return f; })()"
	),
	valuedBy(
		"a statement ending inside a declarator's value",
		"(() => { const a = (() => { return 1; })(), b = 2; return b; })()"
	),
	valuedBy(
		"a declaration in a declarator's value",
		"(() => { const a = (() => { const z = 1; return z; })(), b = 2; return b; })()"
	),
	prefixed("a loop with an empty block", "for (const k in o) {} f(k);\n"),
	prefixed(
		"a loop whose body holds an object",
		"for (const k in o) r[k] = { v: k }.v + k;\n"
	),
	prefixed(
		"contextual words as names",
		"const get = (m) => m, of = 1;\nf({ get: () => get, set: of }, get(of));\n"
	),
	prefixed("a getter", "f({ get v() { return get; } });\n"),
	prefixed("a loop over a declared name", "for (var k in o) g(k);\n"),
	prefixed(
		"a counting loop in a helper's body",
		"f(() => {\n\tif (a) {\n\t\tfor (var k = Object.keys(a), i = 0; i < k.length; i++) g(k[i]);\n\t} else h();\n\treturn i;\n});\n"
	),
	prefixed(
		"a declaration its brackets end",
		"f(() => { const a = 1 }, g([1, y]));\n"
	),
	prefixed("a `while` loop", "let i = 0;\nwhile (i < 3) { const j = i; i += j + 1; }\n"),
	prefixed(
		"an async wrapper awaiting names",
		"f(async (deps, done) => { try {\nconst a = await deps;\nawait 1, await a;\ndone(); } catch (e) { done(e); } });\n"
	)
);

/** @type {EditCase[]} */
const refusedByScan = [
	{
		title: "a shorthand replaced by a list",
		original: "const val = 1;\nexport const p = c ? { val } : {};\n",
		edits: [[38, 40, "0, b"]]
	},
	{
		title: "an argument added before a parameter list's `)`",
		original: "export function f(a) { return b; }\n",
		edits: [[19, 18, ", b"]]
	},
	{
		title: "a comma after a renamed read and kept text closed what an edit opened",
		original: "export const a = (x) + y + z;\n",
		edits: [
			[17, 17, "f("],
			[23, 23, "w"],
			[28, 27, ", b = 2"]
		]
	},
	{
		title: "a line comment running past the edit",
		original: "export const value = VALUE + externalName\n;\n",
		edits: [[21, 25, "1 // note"]]
	},
	valuedBy("a grouped operand starting an arrow's body", "(() => (a) + b)"),
	valuedBy(
		"a line break after `return`",
		"(function () { use(f); return\nfunction f() {} })()"
	),
	valuedBy(
		"a label after an optional chain",
		"(function () { x?.y; lbl: f(); })()"
	),
	prefixed("a loop declaring lexically", "for (let i = 0; i < 1; i++) g(i);\n"),
	prefixed("an `await` before a parenthesis", "const v = await (p);\n"),
	prefixed("an `await` before a line break", "const v = await\np;\n"),
	prefixed("a loop's body before `else`", "for (const k in o) if (k) f(k); else g(k);\n"),
	prefixed(
		"a loop's body before `else` after a block",
		"for (const k in o) if (k) { f(k); } else g(k);\n"
	),
	prefixed("a loop's body in a `try` block", "for (const k in o) try { f(k); } finally {}\n"),
	prefixed(
		"a head inside another head",
		"for (const k in o) if (f(() => { if (x) g(); }))\nh(k);\n"
	),
	{
		title: "a comma after original text closed what an edit opened",
		original: "export const a = (x) + y;\n",
		edits: [
			[17, 17, "f("],
			[23, 23, "0, b = 2"]
		]
	}
];

/** @type {EditCase[]} */
const refused = [
	{
		title: "inserted text with a computed key reading a name",
		original: declared,
		edits: [[declared.indexOf("1"), declared.indexOf("1"), "({ [c]: 1 })"]]
	},
	{
		title: "a prefix calling a function named `async`",
		original: "b;\n",
		edits: [],
		prefix: "async(c);\n"
	},
	{
		title: "a prefix opening a body nothing closes",
		original: "b;\n",
		edits: [],
		prefix: "f(function () {\n"
	},
	{
		title: "a field's value replaced by a call",
		original: field,
		edits: [[...rangeOf(field, "a;\n}"), "f(a)"]]
	},
	{
		title: "a prefix with an arrow's body in a conditional",
		original: "b;\n",
		edits: [],
		prefix: "f(c ? () => d : 1);\n"
	},
	{
		title: "a prefix with a loop its line break does not end",
		original: "b;\n",
		edits: [],
		prefix: "for (const k in o) if (k)\ng(k)\n"
	},
	{
		title: "a field's value made an operand",
		original: "export class A {\n\tstatic v = c ? 1 : () => {};\n}\n",
		edits: [
			[29, 28, "(null && ("],
			[46, 45, "))"]
		]
	},
	{
		title: "a sequence after the group an earlier edit opened",
		original: called,
		edits: [
			[17, 16, "("],
			[24, 23, "), d"]
		]
	},
	{
		title: "a sequence after a group an edit closes and did not open",
		original: "export const f = () => (c);\n",
		edits: [[25, 25, "), d)"]]
	},
	{
		title: "a template's head replaced by one reading a name",
		original: templated,
		edits: [[templated.indexOf("`"), templated.indexOf("$") - 1, "`${c}/"]]
	},
	{
		title: "a template's tail replaced by one with a substitution",
		original: templated,
		edits: [[templated.indexOf("}") + 1, templated.lastIndexOf("`"), "${c}`"]]
	},
	wrapped("export default class A {\n\tm() {}\n}\n", declaratorOpen),
	wrapped("export default function f() {\n\treturn c;\n}\n", declaratorOpen),
	wrapped("export default class {}\n", "const d = 1 + ", ";"),
	wrapped("export default function () {}\n", "const d = c <= ", ";"),
	{
		title: "a named function head put before a block that is no function's body",
		original: "if (c) {\n\td();\n}\n",
		edits: [[0, 6, "0;\nfunction f() "]]
	},
	{
		title: "a named function head put before parentheses that are no function's parameters",
		original: "if (c) {\n\td();\n}\n",
		edits: [[0, 4, "0;\nfunction f("]]
	},
	{
		title: "a sequence put in place of a declarator's value",
		original: called,
		edits: [[called.indexOf("f("), called.indexOf(";") - 1, "g(c), d"]]
	},
	{
		title: "a declaring keyword cut where a line break ends the declaration",
		original: "export let a = 1\n",
		edits: [
			[0, 10, ""],
			[11, 11, "b"]
		]
	},
	{
		title: "a declaring keyword cut off a pattern",
		original: destructured,
		edits: [
			[0, 10, ""],
			[11, 10, "("],
			[...rangeOf(destructured, "a,"), "A"],
			[...rangeOf(destructured, "c ="), "C"],
			[destructured.indexOf(";"), destructured.indexOf(";") - 1, ")"]
		]
	},
	{
		title: "a declaring keyword replaced by other text",
		original: live,
		edits: [
			[7, 10, "/* let */ "],
			[11, 11, "b"]
		]
	},
	{
		title: "a pattern's shorthand turned into `key: value`",
		original: pattern,
		edits: [[pattern.indexOf("a }"), pattern.indexOf("a }"), "a: b"]]
	},
	{
		title: "other text put in place of a shorthand property",
		original: keyed,
		edits: [[keyed.lastIndexOf("a }"), keyed.lastIndexOf("a }"), "A_ref "]]
	},
	{
		title: "an edit cutting into a shorthand property",
		original: "const value = 1;\nexport const o = { value };\n",
		edits: [[37, 37, "L"]]
	},
	{
		title: "a scope opening inside an edit's text",
		original: arrowRead,
		edits: [
			[arrowRead.indexOf("= ("), arrowRead.indexOf("= (") + 2, "= ("]
		]
	},
	{
		title: "a comment an edit's text does not open",
		original: classDeclaration,
		edits: [[0, 6, "x */ "]]
	},
	{
		title: "a name glued before inserted text",
		original: read,
		edits: [[read.indexOf("c;") + 1, read.indexOf("c;"), "d"]]
	},
	{
		title: "a name glued after inserted text",
		original: read,
		edits: [[read.indexOf("c"), read.indexOf("c") - 1, "d"]]
	},
	{
		title: "inserted text after a property dot",
		original: "export const b = Math.max;\n",
		edits: [[22, 21, "min || "]]
	},
	{
		title: "an edit cutting through a name",
		original: "export const value = 1;\n",
		edits: [[13, 14, "V"]]
	},
	{
		title: "text put in place of a declared name",
		original: "const { value } = o;\nexport default value;\n",
		edits: [[8, 12, '/* value */ "U": v']]
	},
	{
		title: "text put in place of a declarator after a comma",
		original: "let a = 1, b = 2;\nexport { a, b };\n",
		edits: [[11, 15, "c"]]
	},
	{
		title: "a sequence put in an arrow's body",
		original: "const f = () => o;\nexport default f;\n",
		edits: [[16, 16, "o, p"]]
	},
	{
		title: "a sequence put in a declaration",
		original: "const f = o;\nexport default f;\n",
		edits: [[10, 10, "o, p"]]
	},
	{
		title: "a suffix only a parse reads",
		original: "b;\n",
		edits: [],
		suffix: "{ a: c }"
	}
];

for (const [title, text] of [
	["a brace", "({ c })"],
	["a statement in an edit", "if(c) d"],
	["an object after a statement", ";{ a: c }"],
	["a label", "0;\nc: d"],
	["a division", "(4 / 2)"],
	["an unclosed string", '"c'],
	["a line break in a string", '"c\n"'],
	["an unclosed comment", "/* c"],
	["a template's substitution", "`${c}`"],
	["a trailing dot", "c."]
]) {
	const at = declared.indexOf("1");
	refused.push({
		title: `inserted text with ${title}`,
		original: declared,
		edits: [[at, at, text]]
	});
}

for (const [title, prefix] of [
	["a string while declaring", 'const "c";\n'],
	["a keyword declared", "const in = 1;\n"],
	["a dangling declaration", "var"],
	["a name glued before", "c"],
	["a non-name after the keyword", "const (c);\n"]
]) {
	refused.push({
		title: `a prefix with ${title}`,
		original: "b;\n",
		edits: [],
		prefix
	});
}

module.exports.refused = [...refused, ...refusedByScan];

/** A name spelled with an escape, whose packed log keeps its spelling. */
module.exports.escaped = "const \\u0061b = 1;\nexport default ab;\n";

/** A source no edit touches. */
module.exports.declared = declared;
// a module the build parses, which a render hook may rewrite
module.exports.rendered = "const value = 42;\nconsume(value);\n";
