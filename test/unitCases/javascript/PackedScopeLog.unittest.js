"use strict";

const { ReplaceSource, RawSource } = require("webpack-sources");
const {
	packScopeLog,
	scopeLogOfEdited,
	scopeLogOfSource
} = require("../../../lib/javascript/PackedScopeLog");
const analyzeScope = require("../../../lib/javascript/ScopeAnalyzer");
const {
	insertedTextsOf,
	replaceLogged
} = require("../../../lib/javascript/insertedNames");
const { parseProgram, ScopeLog } =
	require("../../../lib/javascript/syntax").parser;

/** @typedef {[number, number, string, InsertedName[]?]} Edit start, inclusive end and text of a replacement, and the declarations its generator logged */
/** @import { InsertedName } from "../../../lib/javascript/insertedNames" */
/** @typedef {{ title: string, source: string, edits: Edit[], prefix?: string, suffix?: string }} EditCase */

// Each case names the fixture the build parses, with the edits code
// generation makes and the text it puts around them.

/** @type {EditCase[]} */
const mapped = [
	{
		title: "a dynamic import made a promise",
		source: 'export const p = import("./a");\n',
		edits: [
			[
				17,
				29,
				"Promise.resolve(/*! import() */).then(() => (__webpack_require__(/*! ./a */ 1)))"
			]
		]
	},
	{
		title: "a module reference spread",
		source: "export const m = Math.max(...a.items);\n",
		edits: [[29, 35, "__WEBPACK_MODULE_REFERENCE__1_ns__._"]]
	},
	{
		title: "a logged default export declaration",
		source: "export default 1;\n",
		edits: [
			[
				0,
				14,
				"/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (",
				[["const", "__WEBPACK_DEFAULT_EXPORT__", true]]
			],
			[16, 15, ")"]
		]
	},
	{
		title: "an argument added before a call's `)`",
		source: 'new Worker(new URL("./w.js", import.meta.url));\n',
		edits: [[45, 44, ', { type: "module" }']]
	},
	{
		title: "an object with a shorthand removed as dead code",
		source: "const val = 1;\nexport const p = c ? { val } : {};\n",
		edits: [[36, 42, "0"]]
	},
	{
		title: "a shorthand made a spread",
		source: "const x = 1;\nexport default { x };\n",
		edits: [[30, 30, "...void (x)"]]
	},
	{
		title: "a shorthand made a computed key",
		source: "const __proto__ = 1;\nexport const o = { __proto__ };\n",
		edits: [[40, 48, '["__proto__"]: y']]
	},
	{
		title:
			"a default export of class {\n\tm() {\n\t\treturn c;\n\t}\n} made an operand",
		source: "export default class {\n\tm() {\n\t\treturn c;\n\t}\n}\n",
		edits: [
			[
				0,
				14,
				"/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (",
				[["const", "__WEBPACK_DEFAULT_EXPORT__", true]]
			],
			[46, 45, ");"]
		]
	},
	{
		title: "a default export of function () {\n\treturn c;\n} made an operand",
		source: "export default function () {\n\treturn c;\n}\n",
		edits: [
			[
				0,
				14,
				"/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (",
				[["const", "__WEBPACK_DEFAULT_EXPORT__", true]]
			],
			[41, 40, ");"]
		]
	},
	{
		title: "a default export of function* () {\n\tyield c;\n} made an operand",
		source: "export default function* () {\n\tyield c;\n}\n",
		edits: [
			[0, 14, "f(c, "],
			[41, 40, ");"]
		]
	},
	{
		title: "a default export of (e) => {\n\treturn e;\n} made an operand",
		source: "export default (e) => {\n\treturn e;\n}\n",
		edits: [
			[
				0,
				14,
				"/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (",
				[["const", "__WEBPACK_DEFAULT_EXPORT__", true]]
			],
			[36, 35, ");"]
		]
	},
	{
		title: "a destructured shorthand given a key",
		source: "const { value, other } = o;\nexport default value + other;\n",
		edits: [
			[8, 12, '/* value */ "U": value'],
			[15, 19, "/* other */ b: other"]
		]
	},
	{
		title: "a template's head replaced",
		source: "export const f = (x) => import(`./dir/${x}.js`);\n",
		edits: [[31, 37, "`./"]]
	},
	{
		title: "a template's tail replaced",
		source: "export const f = (x) => import(`./dir/${x}.js`);\n",
		edits: [[42, 45, "`"]]
	},
	{
		title: "a list one edit opens and another ends",
		source: "export const b = f(c, d);\n",
		edits: [
			[17, 16, "Object.assign({}, ["],
			[24, 23, "], { d: c })"]
		]
	},
	{
		title: "statements after a comment and `else` removed as dead code",
		source:
			"export function f(g) {\n\tif (g) {\n\t\th();\n\t} else {\n\t\tconst { a } = g;\n\t\th(a);\n\t}\n\t// a comment\n\tg.forEach((x) => h(x));\n}\n",
		edits: [
			[48, 78, "// removed by dead control flow\n{}"],
			[95, 117, "// removed by dead control flow\n"]
		]
	},
	{
		title: "a statement replaced after a comment ending in a dot",
		source: "// it runs.\nexports.e = [];\n",
		edits: [[12, 20, "exports.U"]]
	},
	{
		title: "a method's key renamed",
		source:
			"export const o = {\n\trecord(entry) {\n\t\treturn entry;\n\t}\n};\n",
		edits: [[20, 25, "g"]]
	},
	{
		title: "an anonymous default export function named by an edit",
		source: "export default function() {\n\tc();\n}\n",
		edits: [
			[0, 14, "/* harmony default export */ "],
			[0, 14, ""],
			[
				15,
				25,
				"function __WEBPACK_DEFAULT_EXPORT__() ",
				[["function", "__WEBPACK_DEFAULT_EXPORT__", false]]
			]
		]
	},
	{
		title:
			"an anonymous default export function with parameters named by an edit",
		source: "export default function(name) {\n\treturn name;\n}\n",
		edits: [
			[0, 14, "/* harmony default export */ "],
			[0, 14, ""],
			[
				15,
				23,
				"function __WEBPACK_DEFAULT_EXPORT__(",
				[["function", "__WEBPACK_DEFAULT_EXPORT__", false]]
			]
		]
	},
	{
		title: "an anonymous default export generator named by an edit",
		source: "export default function* () {\n\tyield c;\n}\n",
		edits: [
			[0, 14, "/* harmony default export */ "],
			[0, 14, ""],
			[
				15,
				27,
				"function* __WEBPACK_DEFAULT_EXPORT__() ",
				[["function", "__WEBPACK_DEFAULT_EXPORT__", false]]
			]
		]
	},
	{
		title: "a call's arguments replaced by a list",
		source: "export const b = f(c, d);\n",
		edits: [[19, 22, "/* list */ x.p + y, z"]]
	},
	{
		title: "a call closed by text that opens another call with arguments",
		source: "export const b = f(c, d);\n",
		edits: [[22, 23, "d).bind(null, e)"]]
	},
	{
		title:
			"an arrow's body replaced by text that opens with a space and a comment",
		source: "export const f = (a, b) => a && b;\n",
		edits: [[27, 32, " /* evaluated */ false && 0"]]
	},
	{
		title: "renames and removed imports",
		source:
			'import { a } from "./a";\nfunction f(x) { return a + x; }\nexport const b = f(a);\n',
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
			'import { a } from "./a";\nexport const list = [\n\t// the end.\n\ta\n];\n',
		edits: [
			[0, 24, ""],
			[61, 61, "REF._"]
		]
	},
	{
		title: "a shorthand property given a key",
		source: 'import { a } from "./a";\nexport const o = { a };\n',
		edits: [
			[0, 24, ""],
			[45, 44, ": A_ref"]
		]
	},
	{
		title: "a shorthand property replaced by its key and a reference",
		source: 'import { a } from "./a";\nexport const o = { a };\n',
		edits: [
			[0, 24, ""],
			[44, 44, "a: REF._"]
		]
	},
	{
		title: "a shorthand property kept or renamed",
		source:
			'import { a } from "./a";\nexport const o = { a };\nexport const p = { a };\n',
		edits: [
			[0, 24, ""],
			[44, 44, "A_ref"]
		]
	},
	{
		title: "a scope opening on an edit's text",
		source: "export const f = () => 1;\n",
		edits: [[17, 17, "("]]
	},
	{
		title: "a line comment ending at a carriage return",
		source: "export const b = 1;\n",
		edits: [],
		suffix: "\nvoid (c // x\r + d);\n"
	},
	{
		title:
			"references put in place of names after the declarations reading them",
		source:
			'import { a } from "./a";\nexport const x0 = a;\nexport const x1 = a;\nexport const x2 = a;\nexport const x3 = a;\nexport const x4 = a;\nexport const x5 = a;\nexport const x6 = a;\nexport const x7 = a;\nexport const x8 = a;\nexport const x9 = a;\nexport const x10 = a;\nexport const x11 = a;\nexport const x12 = a;\nexport const x13 = a;\nexport const x14 = a;\nexport const x15 = a;\nexport const x16 = a;\nexport const x17 = a;\nexport const x18 = a;\nexport const x19 = a;\n',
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
		source: "export const f = () => o;\n",
		edits: [[23, 23, "REF._"]]
	},
	{
		title: "scopes of several kinds",
		source:
			"const f = () => 1;\nfunction g() {}\nconst h = () => 2;\nexport { f, g, h };\n",
		edits: []
	},
	{
		title: "a declaration after a comment put before it",
		source: "export class A {}\n",
		edits: [[0, 6, "/* a */ /* b */ "]]
	},
	{
		title: "a prefix with a guarded statement",
		source: "export const b = 1;\n",
		edits: [],
		prefix: 'if(o(c, "d")) d(e, {});\n'
	},
	{
		title: "a prefix with `import.meta`",
		source: "export const b = 1;\n",
		edits: [],
		prefix: "f(import.meta.url, c);\n"
	},
	{
		title: "inserted text with an arrow's parenthesized body",
		source: "export const b = 1;\n",
		edits: [[17, 17, "f(() => (c))"]]
	},
	{
		title: "inserted text with a nested arrow",
		source: "export const b = 1;\n",
		edits: [[17, 17, "f(() => (g(() => (c))))"]]
	},
	{
		title: "inserted text with a conditional expression",
		source: "export const b = 1;\n",
		edits: [[17, 17, "(c ? c : 1)"]]
	},
	{
		title: "inserted text with computed string keys",
		source: "export const b = 1;\n",
		edits: [[17, 17, "({ [\"a\"]: () => (c), ['b']: 1 })"]]
	},
	{
		title: "inserted text with a spread in an object",
		source: "export const b = 1;\n",
		edits: [[17, 17, "({ ...c, d: 1, ...(e) })"]]
	},
	{
		title: "a field's value an import made a member",
		source: 'import { a } from "./a";\nexport class C {\n\tstatic n = a;\n}\n',
		edits: [[54, 54, "_a__WEBPACK_IMPORTED_MODULE_0__.a"]]
	},
	{
		title: "a field's value an import made an indirect callee",
		source: 'import { a } from "./a";\nexport class C {\n\tstatic n = a;\n}\n',
		edits: [[54, 54, "(0,_a__WEBPACK_IMPORTED_MODULE_0__.a)"]]
	},
	{
		title: "a declaring keyword cut off its names",
		source: "export let a = 1, b = [c];\nexport var d = a;\n",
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
		source: "export let a = (d) => d;\n",
		edits: [
			[0, 10, ""],
			[11, 11, "A"]
		]
	},
	{
		title: "a property named as a declaring keyword",
		source: 'import { a } from "./a";\nexport const b = a.class;\n',
		edits: [[42, 48, "_a__WEBPACK_IMPORTED_MODULE_0__.a.class"]]
	},
	{
		title: "a field's call whose callee an import made a member",
		source:
			'import { a } from "./a";\nexport class C {\n\tstatic n = a();\n}\n',
		edits: [[54, 54, "_a__WEBPACK_IMPORTED_MODULE_0__.a"]]
	},
	{
		title: "a field's call whose callee an import made an indirect callee",
		source:
			'import { a } from "./a";\nexport class C {\n\tstatic n = a.b + 1;\n}\n',
		edits: [[54, 54, "(0,_a__WEBPACK_IMPORTED_MODULE_0__.a)"]]
	},
	{
		title: "a string put in an object a later edit closes",
		source: 'export const w = f("chat");\n',
		edits: [
			[19, 18, "{ name: "],
			[25, 24, ', type: "module" }']
		]
	},
	{
		title: "an unused pure field value wrapped",
		source: "export class A {\n\tstatic v = () => c;\n\tw = d;\n}\n",
		edits: [
			[29, 28, "(/* unused pure expression or super */ null && ("],
			[36, 35, "))"],
			[43, 42, "(/* unused pure expression or super */ null && ("],
			[44, 43, "))"]
		]
	},
	{
		title: "inserted text with a computed key reading a name",
		source: "export const b = 1;\n",
		edits: [[17, 17, "({ [c]: 1 })"]]
	}
];

/** @type {EditCase[]} */
const refused = [
	{
		title: "a default export declaration no generator logged",
		source: "export default 1;\n",
		edits: [
			[
				0,
				14,
				"/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("
			],
			[16, 15, ")"]
		]
	},
	{
		title: "a prefix calling a function named `async`",
		source: "b;\n",
		edits: [],
		prefix: "async(c);\n"
	},
	{
		title: "a prefix opening a body nothing closes",
		source: "b;\n",
		edits: [],
		prefix: "f(function () {\n"
	},
	{
		title: "a field's value replaced by a call",
		source: 'import { a } from "./a";\nexport class C {\n\tstatic n = a;\n}\n',
		edits: [[54, 54, "f(a)"]]
	},
	{
		title: "a prefix with an arrow's body in a conditional",
		source: "b;\n",
		edits: [],
		prefix: "f(c ? () => d : 1);\n"
	},
	{
		title: "a prefix with a loop its line break does not end",
		source: "b;\n",
		edits: [],
		prefix: "for (const k in o) if (k)\ng(k)\n"
	},
	{
		title: "a field's value made an operand",
		source: "export class A {\n\tstatic v = c ? 1 : () => {};\n}\n",
		edits: [
			[29, 28, "(null && ("],
			[46, 45, "))"]
		]
	},
	{
		title: "a template's head replaced by one reading a name",
		source: "export const f = (x) => import(`./dir/${x}.js`);\n",
		edits: [[31, 37, "`${c}/"]]
	},
	{
		title: "a template's tail replaced by one with a substitution",
		source: "export const f = (x) => import(`./dir/${x}.js`);\n",
		edits: [[42, 45, "${c}`"]]
	},
	{
		title: "a default export of class A {\n\tm() {}\n} made an operand",
		source: "export default class A {\n\tm() {}\n}\n",
		edits: [
			[
				0,
				14,
				"/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (",
				[["const", "__WEBPACK_DEFAULT_EXPORT__", true]]
			],
			[34, 33, ");"]
		]
	},
	{
		title: "a default export of function f() {\n\treturn c;\n} made an operand",
		source: "export default function f() {\n\treturn c;\n}\n",
		edits: [
			[
				0,
				14,
				"/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (",
				[["const", "__WEBPACK_DEFAULT_EXPORT__", true]]
			],
			[42, 41, ");"]
		]
	},
	{
		title: "a default export of class {} made an operand",
		source: "export default class {}\n",
		edits: [
			[0, 14, "const d = 1 + "],
			[23, 22, ";"]
		]
	},
	{
		title: "a default export of function () {} made an operand",
		source: "export default function () {}\n",
		edits: [
			[0, 14, "const d = c <= "],
			[29, 28, ";"]
		]
	},
	{
		title:
			"a named function head put before a block that is no function's body",
		source: "if (c) {\n\td();\n}\n",
		edits: [[0, 6, "0;\nfunction f() "]]
	},
	{
		title:
			"a named function head put before parentheses that are no function's parameters",
		source: "if (c) {\n\td();\n}\n",
		edits: [[0, 4, "0;\nfunction f("]]
	},
	{
		title: "a declaring keyword cut where a line break ends the declaration",
		source: "export let a = 1\n",
		edits: [
			[0, 10, ""],
			[11, 11, "b"]
		]
	},
	{
		title: "a declaring keyword cut off a pattern",
		source: "export let { x: a, b: [c = (d) => d] } = o;\n",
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
		source: "export let a = 1;\n",
		edits: [
			[7, 10, "/* let */ "],
			[11, 11, "b"]
		]
	},
	{
		title: "a pattern's shorthand turned into `key: value`",
		source: "const { a } = o;\nexport { a };\n",
		edits: [[8, 8, "a: b"]]
	},
	{
		title: "other text put in place of a shorthand property",
		source: 'import { a } from "./a";\nexport const o = { a };\n',
		edits: [[44, 44, "A_ref "]]
	},
	{
		title: "an edit cutting into a shorthand property",
		source: "const value = 1;\nexport const o = { value };\n",
		edits: [[37, 37, "L"]]
	},
	{
		title: "a scope opening inside an edit's text",
		source: "export const f = () => o;\n",
		edits: [[15, 17, "= ("]]
	},
	{
		title: "a comment an edit's text does not open",
		source: "export class A {}\n",
		edits: [[0, 6, "x */ "]]
	},
	{
		title: "a name glued before inserted text",
		source: "export const b = c;\n",
		edits: [[18, 17, "d"]]
	},
	{
		title: "a name glued after inserted text",
		source: "export const b = c;\n",
		edits: [[7, 6, "d"]]
	},
	{
		title: "inserted text after a property dot",
		source: "export const b = Math.max;\n",
		edits: [[22, 21, "min || "]]
	},
	{
		title: "an edit cutting through a name",
		source: "export const value = 1;\n",
		edits: [[13, 14, "V"]]
	},
	{
		title: "text put in place of a declared name",
		source: "const { value } = o;\nexport default value;\n",
		edits: [[8, 12, '/* value */ "U": v']]
	},
	{
		title: "text put in place of a declarator after a comma",
		source: "let a = 1, b = 2;\nexport { a, b };\n",
		edits: [[11, 15, "c"]]
	},
	{
		title: "a suffix only a parse reads",
		source: "b;\n",
		edits: [],
		suffix: "{ a: c }"
	},
	{
		title: "inserted text with a brace",
		source: "export const b = 1;\n",
		edits: [[17, 17, "({ c })"]]
	},
	{
		title: "inserted text with an object after a statement",
		source: "export const b = 1;\n",
		edits: [[17, 17, ";{ a: c }"]]
	},
	{
		title: "inserted text with a label",
		source: "export const b = 1;\n",
		edits: [[17, 17, "0;\nc: d"]]
	},
	{
		title: "inserted text with a division",
		source: "export const b = 1;\n",
		edits: [[17, 17, "(4 / 2)"]]
	},
	{
		title: "inserted text with an unclosed string",
		source: "export const b = 1;\n",
		edits: [[17, 17, '"c']]
	},
	{
		title: "inserted text with a line break in a string",
		source: "export const b = 1;\n",
		edits: [[17, 17, '"c\n"']]
	},
	{
		title: "inserted text with an unclosed comment",
		source: "export const b = 1;\n",
		edits: [[17, 17, "/* c"]]
	},
	{
		title: "inserted text with a template's substitution",
		source: "export const b = 1;\n",
		edits: [[17, 17, "`${c}`"]]
	},
	{
		title: "inserted text with a trailing dot",
		source: "export const b = 1;\n",
		edits: [[17, 17, "c."]]
	},
	{
		title: "a prefix with a string while declaring",
		source: "b;\n",
		edits: [],
		prefix: 'const "c";\n'
	},
	{
		title: "a prefix with a keyword declared",
		source: "b;\n",
		edits: [],
		prefix: "const in = 1;\n"
	},
	{
		title: "a prefix with a dangling declaration",
		source: "b;\n",
		edits: [],
		prefix: "var"
	},
	{
		title: "a prefix with a name glued before",
		source: "b;\n",
		edits: [],
		prefix: "c"
	},
	{
		title: "a prefix with a non-name after the keyword",
		source: "b;\n",
		edits: [],
		prefix: "const (c);\n"
	},
	{
		title: "a shorthand replaced by a list",
		source: "const val = 1;\nexport const p = c ? { val } : {};\n",
		edits: [[38, 40, "0, b"]]
	},
	{
		title: "an argument added before a parameter list's `)`",
		source: "export function f(a) { return b; }\n",
		edits: [[19, 18, ", b"]]
	},
	{
		title:
			"a comma after a renamed read and kept text closed what an edit opened",
		source: "export const a = (x) + y + z;\n",
		edits: [
			[17, 17, "f("],
			[23, 23, "w"],
			[28, 27, ", b = 2"]
		]
	},
	{
		title: "a line comment running past the edit",
		source: "export const value = VALUE + externalName\n;\n",
		edits: [[21, 25, "1 // note"]]
	},
	{
		title: "a grouped operand starting an arrow's body",
		source: "export const v = X;\n",
		edits: [[17, 17, "(() => (a) + b)"]]
	},
	{
		title: "a line break after `return`",
		source: "export const v = X;\n",
		edits: [[17, 17, "(function () { use(f); return\nfunction f() {} })()"]]
	},
	{
		title: "a label after an optional chain",
		source: "export const v = X;\n",
		edits: [[17, 17, "(function () { x?.y; lbl: f(); })()"]]
	},
	{
		title: "a loop declaring lexically",
		source: "b;\n",
		edits: [],
		prefix: "for (let i = 0; i < 1; i++) g(i);\n"
	},
	{
		title: "an `await` before a parenthesis",
		source: "b;\n",
		edits: [],
		prefix: "const v = await (p);\n"
	},
	{
		title: "an `await` before a line break",
		source: "b;\n",
		edits: [],
		prefix: "const v = await\np;\n"
	},
	{
		title: "a loop's body before `else`",
		source: "b;\n",
		edits: [],
		prefix: "for (const k in o) if (k) f(k); else g(k);\n"
	},
	{
		title: "a loop's body before `else` after a block",
		source: "b;\n",
		edits: [],
		prefix: "for (const k in o) if (k) { f(k); } else g(k);\n"
	},
	{
		title: "a loop's body in a `try` block",
		source: "b;\n",
		edits: [],
		prefix: "for (const k in o) try { f(k); } finally {}\n"
	},
	{
		title: "a head inside another head",
		source: "b;\n",
		edits: [],
		prefix: "for (const k in o) if (f(() => { if (x) g(); }))\nh(k);\n"
	},
	{
		title: "a comma after original text closed what an edit opened",
		source: "export const a = (x) + y;\n",
		edits: [
			[17, 17, "f("],
			[23, 23, "0, b = 2"]
		]
	}
];

/** A name spelled with an escape, whose packed log keeps its spelling. */
const escaped = "const \\u0061b = 1;\nexport default ab;\n";
/** A source no edit touches. */
const declared = "export const b = 1;\n";
/** A module the build parses, which a render hook may rewrite. */
const rendered = "const value = 42;\nconsume(value);\n";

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
	for (const [start, end, text, names] of edits) {
		if (names === undefined) source.replace(start, end, text);
		else replaceLogged(source, start, end, text, names);
	}
	const code = `${prefix}${source.source()}${suffix}`;
	const log = scopeLogOfEdited(
		packed,
		original,
		source.getReplacements(),
		insertedTextsOf(source),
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
			const original = source;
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
			const original = source;
			expect(mapEdits(original, edits, prefix, suffix).log).toBeUndefined();
		}
	);

	it("should keep an escaped name", () => {
		const buildLog = new ScopeLog();
		parseProgram(escaped, 0, { sourceType: "module", scopes: buildLog });
		const packed = packScopeLog(buildLog);
		const log = scopeLogOfEdited(packed, escaped, [], undefined, "", escaped);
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
		expect(
			scopeLogOfEdited(packed, declared, [], undefined, "x", declared)
		).toBe(undefined);
		expect(
			scopeLogOfEdited(packed, declared, [], undefined, "", declared.slice(1))
		).toBe(undefined);
	});
});
