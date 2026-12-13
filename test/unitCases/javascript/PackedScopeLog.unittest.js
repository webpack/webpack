"use strict";

const { ReplaceSource, RawSource } = require("webpack-sources");
const {
	packScopeLog,
	scopeLogOfEdited,
	scopeLogOfSource
} = require("../../../lib/javascript/PackedScopeLog");
const analyzeScope = require("../../../lib/javascript/ScopeAnalyzer");
const { parseProgram, ScopeLog } =
	require("../../../lib/javascript/syntax").parser;
const { fixture } = require("../../helpers/fixture");

/** @typedef {[number, number, string]} Edit start, inclusive end and text of a replacement */
/** @typedef {{ title: string, source: string, edits: Edit[], prefix?: string, suffix?: string }} EditCase */

// Each case names the fixture the build parses, with the edits code
// generation makes and the text it puts around them.

/** @type {EditCase[]} */
const mapped = [
	{
		title: "an AMD define made a sequence",
		source: "packed-scope-log-an-amd-define-made-a-sequence",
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
		source: "packed-scope-log-an-argument-added-before-a-call-s",
		edits: [[45, 44, ', { type: "module" }']]
	},
	{
		title: "an object with a shorthand removed as dead code",
		source: "packed-scope-log-conditional-shorthand",
		edits: [[36, 42, "0"]]
	},
	{
		title: "a shorthand made a spread",
		source: "packed-scope-log-a-shorthand-made-a-spread",
		edits: [[30, 30, "...void (x)"]]
	},
	{
		title: "a shorthand made a computed key",
		source: "packed-scope-log-a-shorthand-made-a-computed-key",
		edits: [[40, 48, '["__proto__"]: y']]
	},
	{
		title:
			"a default export of class {\n\tm() {\n\t\treturn c;\n\t}\n} made an operand",
		source:
			"packed-scope-log-a-default-export-of-class-m-return-c-made-an-operand",
		edits: [
			[
				0,
				14,
				"/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("
			],
			[46, 45, ");"]
		]
	},
	{
		title: "a default export of function () {\n\treturn c;\n} made an operand",
		source:
			"packed-scope-log-a-default-export-of-function-return-c-made-an-operand",
		edits: [
			[
				0,
				14,
				"/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("
			],
			[41, 40, ");"]
		]
	},
	{
		title: "a default export of function* () {\n\tyield c;\n} made an operand",
		source: "packed-scope-log-default-generator",
		edits: [
			[0, 14, "f(c, "],
			[41, 40, ");"]
		]
	},
	{
		title: "a default export of (e) => {\n\treturn e;\n} made an operand",
		source: "packed-scope-log-a-default-export-of-e-return-e-made-an-operand",
		edits: [
			[
				0,
				14,
				"/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("
			],
			[36, 35, ");"]
		]
	},
	{
		title: "a default export of class {} made an operand",
		source: "packed-scope-log-default-anonymous-class",
		edits: [
			[0, 14, "/* x */ const d = [("],
			[23, 22, ")];"]
		]
	},
	{
		title: "an anonymous class made an operand",
		source: "packed-scope-log-default-anonymous-class",
		edits: [
			[0, 14, "const D = null && ("],
			[23, 22, ")"]
		]
	},
	{
		title: "a destructured shorthand given a key",
		source: "packed-scope-log-a-destructured-shorthand-given-a-key",
		edits: [
			[8, 12, '/* value */ "U": value'],
			[15, 19, "/* other */ b: other"]
		]
	},
	{
		title: "statements removed as dead code",
		source: "packed-scope-log-statements-removed-as-dead-code",
		edits: [
			[0, 23, ";"],
			[36, 59, "// removed by dead control flow\n{}"],
			[61, 70, "// removed by dead control flow\n var c; "]
		]
	},
	{
		title: "a template's head replaced",
		source: "packed-scope-log-template-import",
		edits: [[31, 37, "`./"]]
	},
	{
		title: "a template's tail replaced",
		source: "packed-scope-log-template-import",
		edits: [[42, 45, "`"]]
	},
	{
		title: "a call one edit opens and another gives arguments",
		source:
			"packed-scope-log-a-call-one-edit-opens-and-another-gives-arguments",
		edits: [
			[44, 43, "s(("],
			[49, 48, "), c)"]
		]
	},
	{
		title: "a call's arguments split over edits",
		source: "packed-scope-log-call-two-arguments",
		edits: [
			[17, 16, "!(r = "],
			[24, 23, ", q = (c))"]
		]
	},
	{
		title: "a list one edit opens and another ends",
		source: "packed-scope-log-call-two-arguments",
		edits: [
			[17, 16, "Object.assign({}, ["],
			[24, 23, "], { d: c })"]
		]
	},
	{
		title: "statements after a comment and `else` removed as dead code",
		source:
			"packed-scope-log-statements-after-a-comment-and-else-removed-as-dead-code",
		edits: [
			[48, 78, "// removed by dead control flow\n{}"],
			[95, 117, "// removed by dead control flow\n"]
		]
	},
	{
		title: "a dead `else` block keeping its `var` names",
		source: "packed-scope-log-a-dead-else-block-keeping-its-var-names",
		edits: [[48, 89, "// removed by dead control flow\n{ var i, a; }"]]
	},
	{
		title: "a statement replaced after a comment ending in a dot",
		source:
			"packed-scope-log-a-statement-replaced-after-a-comment-ending-in-a-dot",
		edits: [[12, 20, "exports.U"]]
	},
	{
		title: "a method's key renamed",
		source: "packed-scope-log-a-method-s-key-renamed",
		edits: [[20, 25, "g"]]
	},
	{
		title: "an anonymous default export function named by an edit",
		source:
			"packed-scope-log-an-anonymous-default-export-function-named-by-an-edit",
		edits: [
			[0, 14, "/* harmony default export */ "],
			[0, 14, ""],
			[15, 25, "function __WEBPACK_DEFAULT_EXPORT__() "]
		]
	},
	{
		title:
			"an anonymous default export function with parameters named by an edit",
		source:
			"packed-scope-log-an-anonymous-default-export-function-with-parameters-named-by-an-edit",
		edits: [
			[0, 14, "/* harmony default export */ "],
			[0, 14, ""],
			[15, 23, "function __WEBPACK_DEFAULT_EXPORT__("]
		]
	},
	{
		title: "an anonymous default export generator named by an edit",
		source: "packed-scope-log-default-generator",
		edits: [
			[0, 14, "/* harmony default export */ "],
			[0, 14, ""],
			[15, 27, "function* __WEBPACK_DEFAULT_EXPORT__() "]
		]
	},
	{
		title: "statements a generator writes around the original",
		source: "packed-scope-log-declared-constant",
		edits: [],
		prefix:
			"function g(req) {\n\ttry {\n\t\tif (!h(req)) { return { d: 1 }; } else { const e = 1; throw e; }\n\t} catch (err) { return err; } finally { k(); }\n}\n",
		suffix:
			"\ntry { const q = 1; } catch (e) { const r = e; }\nif (q) { w(); } else if (r) { v(); }\n"
	},
	{
		title: "guarded blocks around the original, one declaring lexically",
		source: "packed-scope-log-declared-constant",
		edits: [],
		prefix: "if (q) { w(); }\n",
		suffix: "\nif (q) { let e = 1; throw e; }\n"
	},
	{
		title: "a call's arguments replaced by a list",
		source: "packed-scope-log-call-two-arguments",
		edits: [[19, 22, "/* list */ x.p + y, z"]]
	},
	{
		title: "a call closed by text that opens another call with arguments",
		source: "packed-scope-log-call-two-arguments",
		edits: [[22, 23, "d).bind(null, e)"]]
	},
	{
		title:
			"an arrow's body replaced by text that opens with a space and a comment",
		source:
			"packed-scope-log-an-arrow-s-body-replaced-by-text-that-opens-with-a-space-and-a-comment",
		edits: [[27, 32, " /* evaluated */ false && 0"]]
	},
	{
		title: "renames and removed imports",
		source: "packed-scope-log-renames-and-removed-imports",
		edits: [
			[0, 24, ""],
			[34, 34, "g"],
			[48, 48, "A_ref"],
			[57, 62, ""],
			[74, 74, "g"],
			[76, 76, "A_ref"]
		]
	},
	{
		title: "a property reference after a comment ending in a dot",
		source:
			"packed-scope-log-a-property-reference-after-a-comment-ending-in-a-dot",
		edits: [
			[0, 24, ""],
			[61, 61, "REF._"]
		]
	},
	{
		title: "the names inserted text reads and declares",
		source: "packed-scope-log-declared-constant",
		edits: [
			[0, 6, "var v = w;\n"],
			[20, 19, '\nconst s = " c " + 1.5e3;']
		],
		prefix: "const p = (q, r);\nvar n;\n",
		suffix:
			'\nconst t = [...u, x.y, .5] /* a { comment */; // a line { comment\nvoid z, "\\"";\n'
	},
	{
		title: "a shorthand property given a key",
		source: "packed-scope-log-shorthand-import",
		edits: [
			[0, 24, ""],
			[45, 44, ": A_ref"]
		]
	},
	{
		title: "a shorthand property replaced by its key and a reference",
		source: "packed-scope-log-shorthand-import",
		edits: [
			[0, 24, ""],
			[44, 44, "a: REF._"]
		]
	},
	{
		title: "a shorthand property kept or renamed",
		source: "packed-scope-log-a-shorthand-property-kept-or-renamed",
		edits: [
			[0, 24, ""],
			[44, 44, "A_ref"]
		]
	},
	{
		title: "a scope opening on an edit's text",
		source: "packed-scope-log-a-scope-opening-on-an-edit-s-text",
		edits: [[17, 17, "("]]
	},
	{
		title: "a line comment ending at a carriage return",
		source: "packed-scope-log-declared-constant",
		edits: [],
		suffix: "\nvoid (c // x\r + d);\n"
	},
	{
		title:
			"references put in place of names after the declarations reading them",
		source:
			"packed-scope-log-references-put-in-place-of-names-after-the-declarations-reading-them",
		edits: [
			[43, 43, "REF._"],
			[64, 64, "REF._"],
			[85, 85, "REF._"],
			[106, 106, "REF._"],
			[127, 127, "REF._"],
			[148, 148, "REF._"],
			[169, 169, "REF._"],
			[190, 190, "REF._"],
			[211, 211, "REF._"],
			[232, 232, "REF._"],
			[254, 254, "REF._"],
			[276, 276, "REF._"],
			[298, 298, "REF._"],
			[320, 320, "REF._"],
			[342, 342, "REF._"],
			[364, 364, "REF._"],
			[386, 386, "REF._"],
			[408, 408, "REF._"],
			[430, 430, "REF._"],
			[452, 452, "REF._"]
		]
	},
	{
		title: "a reference put in place of an arrow's body",
		source: "packed-scope-log-arrow-reading-name",
		edits: [[23, 23, "REF._"]]
	},
	{
		title: "scopes of several kinds",
		source: "packed-scope-log-scopes-of-several-kinds",
		edits: []
	},
	{
		title: "a declaration after a comment put before it",
		source: "packed-scope-log-class-declaration",
		edits: [[0, 6, "/* a */ /* b */ "]]
	},
	{
		title: "a prefix with getters defining exports",
		source: "packed-scope-log-declared-constant",
		edits: [],
		prefix:
			'__webpack_require__.d(e, { "b": () => (b), c: function () { return c; }, });\n'
	},
	{
		title: "a prefix with a guarded statement",
		source: "packed-scope-log-declared-constant",
		edits: [],
		prefix: 'if(o(c, "d")) d(e, {});\n'
	},
	{
		title: "a prefix with a star reexport's loop",
		source: "packed-scope-log-declared-constant",
		edits: [],
		prefix:
			'var r = {};\nfor(const k in o) if(["default"].indexOf(k) < 0) r[k] = () => o[k]\n/* x */ d(e, r);\n'
	},
	{
		title: "a prefix with a loop with a block",
		source: "packed-scope-log-declared-constant",
		edits: [],
		prefix: "for (let k of o) {\n\tconst v = k;\n\tg(v);\n}\n"
	},
	{
		title: "a prefix with arrows with expression bodies",
		source: "packed-scope-log-declared-constant",
		edits: [],
		prefix: "f(() => c, (d) => d.e, () => g(c) || c);\n"
	},
	{
		title: "a prefix with an empty block",
		source: "packed-scope-log-declared-constant",
		edits: [],
		prefix: "{}\n"
	},
	{
		title: "a prefix with `import.meta`",
		source: "packed-scope-log-declared-constant",
		edits: [],
		prefix: "f(import.meta.url, c);\n"
	},
	{
		title: "a prefix with a function expression",
		source: "packed-scope-log-declared-constant",
		edits: [],
		prefix: "void (function () {});\n"
	},
	{
		title: "inserted text with an arrow's parenthesized body",
		source: "packed-scope-log-declared-constant",
		edits: [[17, 17, "f(() => (c))"]]
	},
	{
		title: "inserted text with a nested arrow",
		source: "packed-scope-log-declared-constant",
		edits: [[17, 17, "f(() => (g(() => (c))))"]]
	},
	{
		title: "inserted text with a declared helper with parameters",
		source: "packed-scope-log-declared-constant",
		edits: [
			[17, 17, "0;\nfunction h(r, v) {\n\tg = v ? r : w;\n\treturn r;\n}\n"]
		]
	},
	{
		title: "inserted text with a named function expression that throws",
		source: "packed-scope-log-declared-constant",
		edits: [
			[
				17,
				17,
				'Object(function m() { const e = new Error("x"); e.code = 1; throw e; }())'
			]
		]
	},
	{
		title: "inserted text with a function with a parameter",
		source: "packed-scope-log-declared-constant",
		edits: [[17, 17, "(function (c) { return c; })"]]
	},
	{
		title: "inserted text with a conditional expression",
		source: "packed-scope-log-declared-constant",
		edits: [[17, 17, "(c ? c : 1)"]]
	},
	{
		title: "inserted text with arrows with parameters",
		source: "packed-scope-log-declared-constant",
		edits: [
			[
				17,
				17,
				'import("x").then((m, n) => ({ d: m })).then((q) => { return q; })'
			]
		]
	},
	{
		title: "inserted text with an empty class expression",
		source: "packed-scope-log-declared-constant",
		edits: [[17, 17, "f(q || class {})"]]
	},
	{
		title: "inserted text with an arrow's block body",
		source: "packed-scope-log-declared-constant",
		edits: [[17, 17, "f(() => {\n\treturn c;\n})"]]
	},
	{
		title: "inserted text with accessors and methods",
		source: "packed-scope-log-declared-constant",
		edits: [
			[
				17,
				17,
				'({ get d() { return c; }, set d(_) { throw new TypeError("x"); }, m(e, f) { return e(f); } })'
			]
		]
	},
	{
		title: "inserted text with computed string keys",
		source: "packed-scope-log-declared-constant",
		edits: [[17, 17, "({ [\"a\"]: () => (c), ['b']: 1 })"]]
	},
	{
		title: "inserted text with a template",
		source: "packed-scope-log-declared-constant",
		edits: [[17, 17, "`c`"]]
	},
	{
		title: "inserted text with an arrow",
		source: "packed-scope-log-declared-constant",
		edits: [[17, 17, "(() => c)"]]
	},
	{
		title: "inserted text with an arrow's parameter",
		source: "packed-scope-log-declared-constant",
		edits: [[17, 17, "(c => c)"]]
	},
	{
		title: "inserted text with arrows' bodies of literals",
		source: "packed-scope-log-declared-constant",
		edits: [[17, 17, 'f(() => 1, (d) => "e", g => [g], h => !h, k => (k))']]
	},
	{
		title: "inserted text with a spread in an object",
		source: "packed-scope-log-declared-constant",
		edits: [[17, 17, "({ ...c, d: 1, ...(e) })"]]
	},
	{
		title: "inserted text with a function wrapping an object with spread",
		source: "packed-scope-log-declared-constant",
		edits: [
			[
				17,
				17,
				'((o) => (typeof o === "string" ? { name: o } : { ...(o), type: void 0 }))(c)'
			]
		]
	},
	{
		title: "a field's value an import made a member",
		source: "packed-scope-log-static-field-import",
		edits: [[54, 54, "_a__WEBPACK_IMPORTED_MODULE_0__.a"]]
	},
	{
		title: "a field's value an import made an indirect callee",
		source: "packed-scope-log-static-field-import",
		edits: [[54, 54, "(0,_a__WEBPACK_IMPORTED_MODULE_0__.a)"]]
	},
	{
		title: "a declaring keyword cut off its names",
		source: "packed-scope-log-a-declaring-keyword-cut-off-its-names",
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
		source:
			"packed-scope-log-a-declaring-keyword-cut-off-a-name-holding-a-function",
		edits: [
			[0, 10, ""],
			[11, 11, "A"]
		]
	},
	{
		title: "a property named as a declaring keyword",
		source: "packed-scope-log-a-property-named-as-a-declaring-keyword",
		edits: [[42, 48, "_a__WEBPACK_IMPORTED_MODULE_0__.a.class"]]
	},
	{
		title: "a prefix with a second declarator",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix: "const c = 1, d = 2;\n"
	},
	{
		title: "a block suffix",
		source: "packed-scope-log-name-statement",
		edits: [],
		suffix: "{ c }"
	},
	{
		title: "a field's call whose callee an import made a member",
		source:
			"packed-scope-log-a-field-s-call-whose-callee-an-import-made-a-member",
		edits: [[54, 54, "_a__WEBPACK_IMPORTED_MODULE_0__.a"]]
	},
	{
		title: "a field's call whose callee an import made an indirect callee",
		source:
			"packed-scope-log-a-field-s-call-whose-callee-an-import-made-an-indirect-callee",
		edits: [[54, 54, "(0,_a__WEBPACK_IMPORTED_MODULE_0__.a)"]]
	},
	{
		title: "an anonymous default class put in an object a later edit closes",
		source:
			"packed-scope-log-an-anonymous-default-class-put-in-an-object-a-later-edit-closes",
		edits: [
			[0, 14, "/* harmony default export */ const D = { default: ("],
			[32, 31, ") }.default;"]
		]
	},
	{
		title: "a string put in an object a later edit closes",
		source: "packed-scope-log-a-string-put-in-an-object-a-later-edit-closes",
		edits: [
			[19, 18, "{ name: "],
			[25, 24, ', type: "module" }']
		]
	},
	{
		title: "statements in a try block text around them opens and closes",
		source:
			"packed-scope-log-statements-in-a-try-block-text-around-them-opens-and-closes",
		edits: [],
		prefix: "f(function (r) { try {\n",
		suffix: "\n} catch (e) { r(e); } });\n"
	},
	{
		title: "`var` statements in a try block text around them opens and closes",
		source: "packed-scope-log-var-statements",
		edits: [],
		prefix: "f(function (r) { try {\n",
		suffix: "\n} catch (e) { r(e); } });\n"
	},
	{
		title: "an async module's arrow wrapper",
		source: "packed-scope-log-an-async-module-s-arrow-wrapper",
		edits: [],
		prefix: "a(module, async (h, r) => { try {\n",
		suffix: "\nr();\n} catch(e) { r(e); } }, 1);\n"
	},
	{
		title: "an async module's function wrapper",
		source: "packed-scope-log-var-statements",
		edits: [],
		prefix: "a(module, async function (h, r) { try {\n",
		suffix: "\nr();\n} catch(e) { r(e); } }, 1);\n"
	},
	{
		title: "a function body one edit opens and another closes",
		source:
			"packed-scope-log-a-function-body-one-edit-opens-and-another-closes",
		edits: [
			[0, 7, "Promise.resolve().then(function() { "],
			[8, 7, "var A = "],
			[8, 12, "[r(1)]"],
			[13, 14, "; ("],
			[45, 45, ").apply(null, A);})"]
		]
	},
	{
		title: "an unused pure field value wrapped",
		source: "packed-scope-log-an-unused-pure-field-value-wrapped",
		edits: [
			[29, 28, "(/* unused pure expression or super */ null && ("],
			[36, 35, "))"],
			[43, 42, "(/* unused pure expression or super */ null && ("],
			[44, 43, "))"]
		]
	},
	{
		title: "an operator before a line break",
		source: "packed-scope-log-defined-value",
		edits: [[17, 17, "((x) => typeof\nx)(1)"]]
	},
	{
		title: "a prefix increment after a line break",
		source: "packed-scope-log-defined-value",
		edits: [[17, 17, "(() => { const f = (y) => true\n++y; return f; })()"]]
	},
	{
		title: "a statement ending inside a declarator's value",
		source: "packed-scope-log-defined-value",
		edits: [
			[
				17,
				17,
				"(() => { const a = (() => { return 1; })(), b = 2; return b; })()"
			]
		]
	},
	{
		title: "a declaration in a declarator's value",
		source: "packed-scope-log-defined-value",
		edits: [
			[
				17,
				17,
				"(() => { const a = (() => { const z = 1; return z; })(), b = 2; return b; })()"
			]
		]
	},
	{
		title: "a loop with an empty block",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix: "for (const k in o) {} f(k);\n"
	},
	{
		title: "a loop whose body holds an object",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix: "for (const k in o) r[k] = { v: k }.v + k;\n"
	},
	{
		title: "contextual words as names",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix:
			"const get = (m) => m, of = 1;\nf({ get: () => get, set: of }, get(of));\n"
	},
	{
		title: "a getter",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix: "f({ get v() { return get; } });\n"
	},
	{
		title: "a loop over a declared name",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix: "for (var k in o) g(k);\n"
	},
	{
		title: "a counting loop in a helper's body",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix:
			"f(() => {\n\tif (a) {\n\t\tfor (var k = Object.keys(a), i = 0; i < k.length; i++) g(k[i]);\n\t} else h();\n\treturn i;\n});\n"
	},
	{
		title: "a declaration its brackets end",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix: "f(() => { const a = 1 }, g([1, y]));\n"
	},
	{
		title: "a `while` loop",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix: "let i = 0;\nwhile (i < 3) { const j = i; i += j + 1; }\n"
	},
	{
		title: "an async wrapper awaiting names",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix:
			"f(async (deps, done) => { try {\nconst a = await deps;\nawait 1, await a;\ndone(); } catch (e) { done(e); } });\n"
	}
];

/** @type {EditCase[]} */
const refused = [
	{
		title: "inserted text with a computed key reading a name",
		source: "packed-scope-log-declared-constant",
		edits: [[17, 17, "({ [c]: 1 })"]]
	},
	{
		title: "a prefix calling a function named `async`",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix: "async(c);\n"
	},
	{
		title: "a prefix opening a body nothing closes",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix: "f(function () {\n"
	},
	{
		title: "a field's value replaced by a call",
		source: "packed-scope-log-static-field-import",
		edits: [[54, 54, "f(a)"]]
	},
	{
		title: "a prefix with an arrow's body in a conditional",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix: "f(c ? () => d : 1);\n"
	},
	{
		title: "a prefix with a loop its line break does not end",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix: "for (const k in o) if (k)\ng(k)\n"
	},
	{
		title: "a field's value made an operand",
		source: "packed-scope-log-a-field-s-value-made-an-operand",
		edits: [
			[29, 28, "(null && ("],
			[46, 45, "))"]
		]
	},
	{
		title: "a sequence after the group an earlier edit opened",
		source: "packed-scope-log-call-two-arguments",
		edits: [
			[17, 16, "("],
			[24, 23, "), d"]
		]
	},
	{
		title: "a sequence after a group an edit closes and did not open",
		source:
			"packed-scope-log-a-sequence-after-a-group-an-edit-closes-and-did-not-open",
		edits: [[25, 25, "), d)"]]
	},
	{
		title: "a template's head replaced by one reading a name",
		source: "packed-scope-log-template-import",
		edits: [[31, 37, "`${c}/"]]
	},
	{
		title: "a template's tail replaced by one with a substitution",
		source: "packed-scope-log-template-import",
		edits: [[42, 45, "${c}`"]]
	},
	{
		title: "a default export of class A {\n\tm() {}\n} made an operand",
		source: "packed-scope-log-a-default-export-of-class-a-m-made-an-operand",
		edits: [
			[
				0,
				14,
				"/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("
			],
			[34, 33, ");"]
		]
	},
	{
		title: "a default export of function f() {\n\treturn c;\n} made an operand",
		source:
			"packed-scope-log-a-default-export-of-function-f-return-c-made-an-operand",
		edits: [
			[
				0,
				14,
				"/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("
			],
			[42, 41, ");"]
		]
	},
	{
		title: "a default export of class {} made an operand",
		source: "packed-scope-log-default-anonymous-class",
		edits: [
			[0, 14, "const d = 1 + "],
			[23, 22, ";"]
		]
	},
	{
		title: "a default export of function () {} made an operand",
		source: "packed-scope-log-a-default-export-of-function-made-an-operand",
		edits: [
			[0, 14, "const d = c <= "],
			[29, 28, ";"]
		]
	},
	{
		title:
			"a named function head put before a block that is no function's body",
		source: "packed-scope-log-if-block",
		edits: [[0, 6, "0;\nfunction f() "]]
	},
	{
		title:
			"a named function head put before parentheses that are no function's parameters",
		source: "packed-scope-log-if-block",
		edits: [[0, 4, "0;\nfunction f("]]
	},
	{
		title: "a sequence put in place of a declarator's value",
		source: "packed-scope-log-call-two-arguments",
		edits: [[17, 23, "g(c), d"]]
	},
	{
		title: "a declaring keyword cut where a line break ends the declaration",
		source:
			"packed-scope-log-a-declaring-keyword-cut-where-a-line-break-ends-the-declaration",
		edits: [
			[0, 10, ""],
			[11, 11, "b"]
		]
	},
	{
		title: "a declaring keyword cut off a pattern",
		source: "packed-scope-log-a-declaring-keyword-cut-off-a-pattern",
		edits: [
			[0, 10, ""],
			[11, 10, "("],
			[16, 16, "A"],
			[23, 23, "C"],
			[42, 41, ")"]
		]
	},
	{
		title: "a declaring keyword replaced by other text",
		source: "packed-scope-log-a-declaring-keyword-replaced-by-other-text",
		edits: [
			[7, 10, "/* let */ "],
			[11, 11, "b"]
		]
	},
	{
		title: "a pattern's shorthand turned into `key: value`",
		source: "packed-scope-log-a-pattern-s-shorthand-turned-into-key-value",
		edits: [[8, 8, "a: b"]]
	},
	{
		title: "other text put in place of a shorthand property",
		source: "packed-scope-log-shorthand-import",
		edits: [[44, 44, "A_ref "]]
	},
	{
		title: "an edit cutting into a shorthand property",
		source: "packed-scope-log-an-edit-cutting-into-a-shorthand-property",
		edits: [[37, 37, "L"]]
	},
	{
		title: "a scope opening inside an edit's text",
		source: "packed-scope-log-arrow-reading-name",
		edits: [[15, 17, "= ("]]
	},
	{
		title: "a comment an edit's text does not open",
		source: "packed-scope-log-class-declaration",
		edits: [[0, 6, "x */ "]]
	},
	{
		title: "a name glued before inserted text",
		source: "packed-scope-log-read-name",
		edits: [[18, 17, "d"]]
	},
	{
		title: "a name glued after inserted text",
		source: "packed-scope-log-read-name",
		edits: [[7, 6, "d"]]
	},
	{
		title: "inserted text after a property dot",
		source: "packed-scope-log-inserted-text-after-a-property-dot",
		edits: [[22, 21, "min || "]]
	},
	{
		title: "an edit cutting through a name",
		source: "packed-scope-log-an-edit-cutting-through-a-name",
		edits: [[13, 14, "V"]]
	},
	{
		title: "text put in place of a declared name",
		source: "packed-scope-log-text-put-in-place-of-a-declared-name",
		edits: [[8, 12, '/* value */ "U": v']]
	},
	{
		title: "text put in place of a declarator after a comma",
		source: "packed-scope-log-text-put-in-place-of-a-declarator-after-a-comma",
		edits: [[11, 15, "c"]]
	},
	{
		title: "a sequence put in an arrow's body",
		source: "packed-scope-log-a-sequence-put-in-an-arrow-s-body",
		edits: [[16, 16, "o, p"]]
	},
	{
		title: "a sequence put in a declaration",
		source: "packed-scope-log-a-sequence-put-in-a-declaration",
		edits: [[10, 10, "o, p"]]
	},
	{
		title: "a suffix only a parse reads",
		source: "packed-scope-log-name-statement",
		edits: [],
		suffix: "{ a: c }"
	},
	{
		title: "inserted text with a brace",
		source: "packed-scope-log-declared-constant",
		edits: [[17, 17, "({ c })"]]
	},
	{
		title: "inserted text with a statement in an edit",
		source: "packed-scope-log-declared-constant",
		edits: [[17, 17, "if(c) d"]]
	},
	{
		title: "inserted text with an object after a statement",
		source: "packed-scope-log-declared-constant",
		edits: [[17, 17, ";{ a: c }"]]
	},
	{
		title: "inserted text with a label",
		source: "packed-scope-log-declared-constant",
		edits: [[17, 17, "0;\nc: d"]]
	},
	{
		title: "inserted text with a division",
		source: "packed-scope-log-declared-constant",
		edits: [[17, 17, "(4 / 2)"]]
	},
	{
		title: "inserted text with an unclosed string",
		source: "packed-scope-log-declared-constant",
		edits: [[17, 17, '"c']]
	},
	{
		title: "inserted text with a line break in a string",
		source: "packed-scope-log-declared-constant",
		edits: [[17, 17, '"c\n"']]
	},
	{
		title: "inserted text with an unclosed comment",
		source: "packed-scope-log-declared-constant",
		edits: [[17, 17, "/* c"]]
	},
	{
		title: "inserted text with a template's substitution",
		source: "packed-scope-log-declared-constant",
		edits: [[17, 17, "`${c}`"]]
	},
	{
		title: "inserted text with a trailing dot",
		source: "packed-scope-log-declared-constant",
		edits: [[17, 17, "c."]]
	},
	{
		title: "a prefix with a string while declaring",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix: 'const "c";\n'
	},
	{
		title: "a prefix with a keyword declared",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix: "const in = 1;\n"
	},
	{
		title: "a prefix with a dangling declaration",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix: "var"
	},
	{
		title: "a prefix with a name glued before",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix: "c"
	},
	{
		title: "a prefix with a non-name after the keyword",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix: "const (c);\n"
	},
	{
		title: "a shorthand replaced by a list",
		source: "packed-scope-log-conditional-shorthand",
		edits: [[38, 40, "0, b"]]
	},
	{
		title: "an argument added before a parameter list's `)`",
		source: "packed-scope-log-an-argument-added-before-a-parameter-list-s",
		edits: [[19, 18, ", b"]]
	},
	{
		title:
			"a comma after a renamed read and kept text closed what an edit opened",
		source:
			"packed-scope-log-a-comma-after-a-renamed-read-and-kept-text-closed-what-an-edit-opened",
		edits: [
			[17, 17, "f("],
			[23, 23, "w"],
			[28, 27, ", b = 2"]
		]
	},
	{
		title: "a line comment running past the edit",
		source: "packed-scope-log-a-line-comment-running-past-the-edit",
		edits: [[21, 25, "1 // note"]]
	},
	{
		title: "a grouped operand starting an arrow's body",
		source: "packed-scope-log-defined-value",
		edits: [[17, 17, "(() => (a) + b)"]]
	},
	{
		title: "a line break after `return`",
		source: "packed-scope-log-defined-value",
		edits: [[17, 17, "(function () { use(f); return\nfunction f() {} })()"]]
	},
	{
		title: "a label after an optional chain",
		source: "packed-scope-log-defined-value",
		edits: [[17, 17, "(function () { x?.y; lbl: f(); })()"]]
	},
	{
		title: "a loop declaring lexically",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix: "for (let i = 0; i < 1; i++) g(i);\n"
	},
	{
		title: "an `await` before a parenthesis",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix: "const v = await (p);\n"
	},
	{
		title: "an `await` before a line break",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix: "const v = await\np;\n"
	},
	{
		title: "a loop's body before `else`",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix: "for (const k in o) if (k) f(k); else g(k);\n"
	},
	{
		title: "a loop's body before `else` after a block",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix: "for (const k in o) if (k) { f(k); } else g(k);\n"
	},
	{
		title: "a loop's body in a `try` block",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix: "for (const k in o) try { f(k); } finally {}\n"
	},
	{
		title: "a head inside another head",
		source: "packed-scope-log-name-statement",
		edits: [],
		prefix: "for (const k in o) if (f(() => { if (x) g(); }))\nh(k);\n"
	},
	{
		title: "a comma after original text closed what an edit opened",
		source:
			"packed-scope-log-a-comma-after-original-text-closed-what-an-edit-opened",
		edits: [
			[17, 17, "f("],
			[23, 23, "0, b = 2"]
		]
	}
];

/** A name spelled with an escape, whose packed log keeps its spelling. */
const escaped = fixture("javascript", "packed-scope-log-an-escaped-name");
/** A source no edit touches. */
const declared = fixture("javascript", "packed-scope-log-declared-constant");
/** A module the build parses, which a render hook may rewrite. */
const rendered = fixture(
	"javascript",
	"packed-scope-log-a-module-a-render-hook-rewrites"
);

/**
 * Packs the log of the original's parse and maps it through the edits.
 * @param {string} original the source the build parses
 * @param {Edit[]} edits the replacements code generation makes
 * @param {string=} prefix generated text before the edited original
 * @param {string=} suffix generated text after it
 * @returns {{ code: string, log: InstanceType<typeof ScopeLog> | undefined }} the generated code and its mapped log
 */
const mapEdits = (original, edits, prefix = "", suffix = "") => {
	const buildLog = new ScopeLog();
	parseProgram(original, 0, { sourceType: "module", scopes: buildLog });
	const packed = packScopeLog(buildLog);
	const source = new ReplaceSource(new RawSource(original));
	for (const [start, end, text] of edits) source.replace(start, end, text);
	const code = `${prefix}${source.source()}${suffix}`;
	const log = scopeLogOfEdited(
		packed,
		original,
		source.getReplacements(),
		prefix,
		code
	);
	return { code, log };
};

/**
 * @param {string} code generated code
 * @returns {import("../../../lib/javascript/ScopeAnalyzer").ScopeAnalysis} the analysis of its parse
 */
const analyzeParsed = (code) =>
	analyzeScope(parseProgram(code, 0, { sourceType: "module", scopes: true }));

/**
 * @param {InstanceType<typeof ScopeLog>} log a log
 * @returns {number} how many of its events start before an event logged earlier
 */
const lateEvents = (log) => {
	let late = 0;
	let last = -1;
	for (let i = 0; i < log.count; i++) {
		if (log.starts[i] < last) late++;
		else last = log.starts[i];
	}
	return late;
};

/**
 * @param {string} code generated code
 * @returns {InstanceType<typeof ScopeLog>} the log its parse writes
 */
const logOfParse = (code) => {
	const log = new ScopeLog();
	parseProgram(code, 0, { sourceType: "module", scopes: log });
	return log;
};

describe("PackedScopeLog", () => {
	it.each(mapped)(
		"should map a log through $title",
		({ source, edits, prefix, suffix }) => {
			const original = fixture("javascript", source);
			const { code, log } = mapEdits(original, edits, prefix, suffix);
			expect(log).toBeDefined();
			const analysis = analyzeScope.analyzeScopeLog(
				/** @type {InstanceType<typeof ScopeLog>} */ (log),
				0
			);
			const parsed = analyzeParsed(code);
			expect(analysis.unresolvedReferences).toEqual(
				parsed.unresolvedReferences
			);
			expect(analysis.shorthandIdentifierStarts).toEqual(
				parsed.shorthandIdentifierStarts
			);
			expect(analysis.moduleScope).toEqual(parsed.moduleScope);
			// the analysis sorts events by start, in linear time when few come late
			expect(
				lateEvents(/** @type {InstanceType<typeof ScopeLog>} */ (log))
			).toBeLessThanOrEqual(lateEvents(logOfParse(code)));
		}
	);

	it.each(refused)(
		"should refuse $title",
		({ source, edits, prefix, suffix }) => {
			const original = fixture("javascript", source);
			expect(mapEdits(original, edits, prefix, suffix).log).toBeUndefined();
		}
	);

	it("should keep an escaped name and an unaligned buffer", () => {
		const buildLog = new ScopeLog();
		parseProgram(escaped, 0, { sourceType: "module", scopes: buildLog });
		const packed = packScopeLog(buildLog);
		const unaligned = Buffer.alloc(packed.data.length + 1);
		packed.data.copy(unaligned, 1);
		packed.data = unaligned.subarray(1);
		const log = scopeLogOfEdited(packed, escaped, [], "", escaped);
		expect(log).toBeDefined();
		expect(
			analyzeScope.analyzeScopeLog(
				/** @type {InstanceType<typeof ScopeLog>} */ (log),
				0
			).moduleScope
		).toEqual(analyzeParsed(escaped).moduleScope);
	});

	it("should map only edits of the source the build parsed", () => {
		const text = rendered;
		const parsed = new RawSource(text);
		const buildLog = new ScopeLog();
		parseProgram(text, 0, { sourceType: "module", scopes: buildLog });
		const packed = packScopeLog(buildLog);
		const own = new ReplaceSource(parsed);
		expect(scopeLogOfSource(packed, own, text, parsed)).toBeDefined();
		// a render hook's edits of other text at the same offsets
		const other = "      value = 42;\nconsume(value);\n";
		const hooked = new ReplaceSource(new RawSource(other));
		expect(scopeLogOfSource(packed, hooked, other, parsed)).toBeUndefined();
		// white space blanking parts of the parsed text keeps every offset
		const blanked = new ReplaceSource(parsed);
		blanked.replace(0, 4, "     ");
		const blankedCode = /** @type {string} */ (blanked.source());
		const ownOfBlanked = new ReplaceSource(blanked);
		expect(
			scopeLogOfSource(packed, ownOfBlanked, blankedCode, parsed)
		).toBeDefined();
		const rewritten = new ReplaceSource(parsed);
		rewritten.replace(0, 4, "let  ");
		expect(
			scopeLogOfSource(
				packed,
				new ReplaceSource(rewritten),
				/** @type {string} */ (rewritten.source()),
				parsed
			)
		).toBeUndefined();
	});

	it("should refuse code that does not hold the edited original", () => {
		const buildLog = new ScopeLog();
		parseProgram(declared, 0, { sourceType: "module", scopes: buildLog });
		const packed = packScopeLog(buildLog);
		expect(scopeLogOfEdited(packed, declared, [], "x", declared)).toBe(
			undefined
		);
		expect(scopeLogOfEdited(packed, declared, [], "", declared.slice(1))).toBe(
			undefined
		);
	});
});
