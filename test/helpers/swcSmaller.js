"use strict";

// cspell:ignore argnames autowhatever chartjs concattenating cryptojs defun dont farg fargs firestore forof funarg hoofd instancesearch joda lvalues nonmatching outstatic redef syncfusion noinline assignement

// What swc's minifier does that webpack's does not yet, each with the tests
// whose output under their own options is bigger than swc's recorded one.
// Biggest group first: retire a test once it is no longer bigger.

/** @type {[string, string[]][]} */
const SWC_SMALLER_BY_REASON = [
	[
		"swc prints a conditional effect before a script global assignment instead of putting that effect in the assignment value",
		["terser compress: conditionals/cond_7"]
	],
	[
		"real-world code, where no one transform above accounts for half the gap: several cut opposite ways, or the rival restructures the program too far for a token diff to attribute",
		[
			"swc minifier: fixture/issues/arguments-canonical-index/input.js",
			"swc minifier: fixture/next/feedback-3/579-dcac359116b2707c/input.js",
			"swc minifier: fixture/next/octokit/static/chunks/357-72bd409f1472b1b8/input.js",
			"swc minifier: fixture/projects/wmr/archive-1/chunks/.compat.2f7d9500/input.js",
			"swc minifier: fixture/projects/next/.archive-4/polyfills-6437a4964f697e5b0b3e/input.js",
			"swc minifier: fixture/issues/quagga2/1.4.2/1/input.js",
			"swc minifier: fixture/projects/next/archive-2/pages/hmr/.error-in-gip-bd210c03b443f903b86d/input.js",
			"swc minifier: fixture/projects/next/archive-2/pages/hmr/.style-stateful-component-6cd7bdfa37b75acb9d04/input.js",
			"swc minifier: fixture/projects/next/archive-2/pages/.hmr-ce649615cbc9a3b4c1ce/input.js",
			"swc minifier: fixture/projects/next/.archive-4/266-aee26c928109d49d6151/input.js",
			"swc minifier: fixture/projects/next/archive-2/pages/.development-logs-2ac9e724502f3ba1f1de/input.js",
			"swc minifier: fixture/projects/next/archive-2/pages/.dynamic-098d0d54bd014f190920/input.js",
			"swc minifier: fixture/projects/next/.archive-4/pages/development-logs/link-with-no-prefetch-53313deb99cf94686856/input.js",
			"swc minifier: fixture/projects/next/.archive-4/pages/development-logs/link-with-prefetch-false-13db3186d6589f014e19/input.js",
			"swc minifier: fixture/issues/moment/1/input.js"
		]
	],
	[
		"webpack writes the same program in a spelling longer or compressing worse than swc's: `,` where swc keeps `;` between statements, operand order, `{0}` for an empty body",
		[
			"swc minifier: fixture/issues/3256/2/input.js",
			"swc minifier: fixture/projects/yui/12/input.js",
			"swc minifier: fixture/issues/react-autowhatever/1/input.js",
			"swc minifier: fixture/reduced/2/input.js",
			"swc minifier: fixture/issues/react-autosuggest/1/input.js"
		]
	],
	[
		"swc inlines a function into its call site, where terser keeps the call: one used once, a small one used a few times, or an IIFE unwrapped into statements",
		[
			"swc minifier: fixture/issues/10876/1/input.js",
			"swc minifier: fixture/issues/10876/2/input.js",
			"swc minifier: fixture/issues/10876/3/input.js",
			"swc minifier: fixture/issues/11512-exhaustive/fn-multi-use-default-side-effect/input.js",
			"swc minifier: fixture/issues/11512-exhaustive/iife-default-side-effect/input.js",
			"swc minifier: fixture/issues/11871/input.js",
			"swc minifier: fixture/issues/8271/input.js",
			"swc minifier: fixture/issues/9148/input.js",
			"swc minifier: fixture/pr/7690/input.js",
			"terser compress: functions/issue_2630_3",
			"terser compress: functions/issue_2630_4",
			"terser compress: functions/issue_2663_2",
			"terser compress: functions/issue_2737_1",
			"terser compress: functions/issue_2783",
			"terser compress: issue-t292/no_flatten_with_var_colliding_with_arg_value_inner_scope",
			"swc minifier: fixture/issues/11007/input.js",
			"swc minifier: fixture/issues/11158/input.js",
			"swc minifier: fixture/issues/11755/input.js",
			"swc minifier: fixture/issues/12177/input.js",
			"swc minifier: fixture/issues/12311/input.js",
			"swc minifier: fixture/issues/12545/iife_rest_escape_array/input.js",
			"swc minifier: fixture/issues/2011/actual/input.js",
			"swc minifier: fixture/issues/7241/input.js",
			"swc minifier: fixture/issues/7784/1/input.js",
			"swc minifier: fixture/issues/7784/2/input.js",
			"swc minifier: fixture/issues/8173/input.js",
			"swc minifier: fixture/issues/firebase-firestore/1/input.js",
			"swc minifier: fixture/next/33458/static/chunks/pages/spread-be872e60d968a0f7/input.js",
			"swc minifier: fixture/next/46887/input.js",
			"swc minifier: fixture/projects/next/archive-2/pages/._app-b4bcb0e52cac90b0d2d8/input.js",
			"swc minifier: fixture/projects/wmr/archive-1/chunks/prerender.93c6f601/input.js",
			"swc minifier: fixture/issues/7568/1/input.js",
			"swc minifier: fixture/issues/10041/input.js"
		]
	],
	[
		"swc writes a variable's value at its one read and drops the variable, an alias of another binding or an assignment folded into its next read included",
		[
			"swc minifier: fixture/pr/11446/input.js",
			"terser compress: functions/duplicate_argnames"
		]
	],
	[
		"swc goes further than webpack on what terser's `collapse_vars` tests cover",
		[]
	],
	[
		"swc goes further than webpack on what swc's `fixture/next` tests cover",
		[
			"swc minifier: fixture/next/33265/static/chunks/d6e1aeb5-38a8d7ae57119c23/input.js"
		]
	],
	["swc goes further than webpack on what terser's `evaluate` tests cover", []],
	[
		"swc goes further than webpack on what terser's `functions` tests cover",
		[
			"terser compress: functions/issue_2630_1",
			"terser compress: functions/recursive_inline_2"
		]
	],
	[
		"swc replaces calls to the export helper with direct property assignments",
		["swc minifier: fixture/simple/inline/4/input.js"]
	],
	[
		"swc goes further than webpack on what terser's `hoist_props` tests cover",
		[]
	],
	[
		"swc unwraps an immediate call with two guarded returns as a nested conditional",
		["terser compress: issue-281/safe_undefined"]
	],
	["swc goes further than webpack on what terser's `arrow` tests cover", []],
	[
		"inlining: a function, a call in place or a single-use value written where it is used by one side and kept apart by the other",
		[]
	],
	[
		"swc hoists an immediate call's parameter and initializes it from a script global before updating the namespace",
		["swc minifier: fixture/reduced/1/input.js"]
	],
	[
		"mangled-name choice: the same program with other mangled names, or one name given to other bindings",
		[]
	],
	[
		"swc inlines an object factory and writes undefined values for missing arguments",
		["swc minifier: fixture/object-factory-inline-cost/single-use/input.js"]
	],
	[
		"`if…return` chain vs `?:…void 0`: webpack folds the returns into one `return a?b:c?d:void 0` where the rival keeps `if(a)return b;if(c)return d`",
		["swc minifier: fixture/projects/next/extra/if_return/.4/input.js"]
	],
	[
		"webpack, as terser, collapses a variable into its one read in a first pass only: from a second pass on, which swc's `passes: 0` asks for, the variable stays",
		["swc minifier: fixture/issues/5910/1/input.js"]
	],
	[
		"swc moves a function reading caller.arguments into its one call; changes to the call chain need a caller-observation check",
		["terser compress: issue-2719/warn"]
	],
	[
		"swc extracts an unused class's instance computed keys without converting them to property keys; webpack keeps the class where those keys are not known primitives",
		[]
	],
	[
		"swc takes a relation of unknown operands, and a class's static computed key, as converting nothing; webpack keeps the coercion they may run unless `unsafe`",
		["swc minifier: fixture/pr/11814_class_effect_order/input.js"]
	],
	[
		"webpack keeps loop tests whose operands it has not proven primitive",
		["terser compress: loops/issue_2740_4"]
	],
	[
		"swc extracts an unused class's unknown heritage as a bare read; webpack keeps constructor validation and possible prototype access",
		["swc minifier: fixture/issues/11730_class_expr/input.js"]
	],
	[
		"webpack rewrites the singleton object method as a property arrow; swc keeps method syntax",
		["swc minifier: fixture/issues/12213/shadowed-object/input.js"]
	],
	[
		"swc inlines a single-use parameterized predicate into a for-of guard; webpack keeps the helper to avoid gzip regressions from moving predicates into loops",
		[]
	],
	[
		"swc turns guarded assignments into short-circuit expressions that combine with following statements or returns; webpack keeps their if statements to avoid emitted-bundle gzip regressions from that rewrite",
		[
			"swc minifier: fixture/projects/backbone/20/input.js",
			"swc minifier: fixture/projects/jquery/2/input.js",
			"swc minifier: fixture/projects/mootools/6/input.js",
			"swc minifier: fixture/projects/yui/9/input.js",
			"swc minifier: fixture/projects/next/extra/if_return/.3/input.js",
			"swc minifier: fixture/projects/jquery/12/input.js",
			"swc minifier: fixture/issues/8643/input.js",
			"swc minifier: fixture/projects/backbone/19/input.js",
			"swc minifier: fixture/issues/firebase/dist/1/input.js",
			"swc minifier: fixture/issues/vercel/006/input.js"
		]
	],
	[
		"a direct `eval` anywhere marks the global scope as reached by `eval`, so `new Error` keeps its `new` even where no `eval` can bind `Error`; `arguments.length!==2` stays strict, as reading an unwritten `arguments.length` as a number measured +2 B gzip on the 21 bundles",
		["swc minifier: fixture/issues/12187/input.js"]
	],
	[
		"a second pass drops more unused helpers and combines branches in the Firebase bundle",
		["swc minifier: fixture/issues/firebase-core/1/input.js"]
	],
	[
		"a second pass combines the remaining if/else into a conditional once both branches print as single calls",
		[
			"swc minifier: fixture/issues/react-instancesearch/002/input.js",
			"swc minifier: fixture/issues/react-instancesearch/003/input.js"
		]
	],
	[
		"a second pass moves the single-use helper call into the object spread after the surrounding module function has been simplified",
		["swc minifier: fixture/next/outstatic/1/input.js"]
	],
	[
		"when an object shorthand moves a function declaration into a literal, a second pass can pick that function off the literal at its call",
		["swc minifier: fixture/issues/11083/input.js"]
	],
	[
		"a second pass sees the closure returned by the first call and drops the remaining unset binding after its reads fold",
		["swc minifier: fixture/issues/12643/runtime/input.js"]
	],
	[
		"a second pass substitutes the constant key into the accessor after the inlined object is written, through the size decision that keeps the first-pass form",
		["swc minifier: fixture/issues/object-accessor-function-boundary/input.js"]
	],
	[
		"a second pass unwraps the immediate call in the unread object and moves the local function it declares",
		[
			"swc minifier: full/size/39ee86af2a2157bccd42915ff69b6d3abff2b725/input.js"
		]
	],
	[
		"a second pass collapses declarations into arithmetic after earlier dead stores and unused values go",
		["terser compress: collapse_vars/collapse_vars_lvalues_drop_assign"]
	],
	[
		"a second pass recounts calls after an unused caller is removed and moves the remaining helper into its index read",
		[
			"terser compress: issue-t292/no_flatten_with_arg_colliding_with_arg_value_inner_scope"
		]
	],
	[
		"a second pass sees the reduced switch cases after the immediate-call placement decision, and still keeps more than swc",
		["swc minifier: fixture/issues/8813/input.js"]
	],
	[
		"a second pass removes more calls after callee reduction, and still keeps calls that swc folds",
		["swc minifier: fixture/issues/pure-callee-call/input.js"]
	]
];

/** @type {Record<string, string>} */
const SWC_SMALLER = {};
for (const [reason, sources] of SWC_SMALLER_BY_REASON) {
	for (const source of sources) SWC_SMALLER[source] = reason;
}

module.exports = SWC_SMALLER;
