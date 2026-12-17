"use strict";

// cspell:ignore argname argnames autowhatever chartjs concattenating constdef cryptojs defun dont elad expname fargs firestore fnames funs hoofd instancesearch joda lvalues noinline nonmatching outstatic propmangle writeonce

// What oxc's minifier does that webpack's does not yet, each with the sources
// whose output under the default minimizer's options is bigger than oxc's.
// Biggest group first: retire a source once it is no longer bigger.

/** @type {[string, string[]][]} */
const OXC_SMALLER_BY_REASON = [
	["oxc removes the else after a returning branch inside a nested if", []],
	[
		"a second pass of webpack's own output closes it, which the one pass is still to do: `JS_PASSES=2` measures it",
		["terser compress: issue-1052/not_hoisted_when_already_nested"]
	],
	["oxc evaluates built-in calls and reads on literals at build time", []],
	[
		"oxc knows more expressions have no side effects and drops them when their value is unused, as oxc's `ecmascript/may_have_side_effects.rs` tests show",
		[]
	],
	[
		"webpack writes the same program in a spelling longer or compressing worse than oxc's",
		[
			"swc minifier: benches-full/three.js",
			"swc minifier: fixture/next/feedback-3/579-dcac359116b2707c/input.js",
			"swc minifier: fixture/projects/next/.archive-4/polyfills-6437a4964f697e5b0b3e/input.js",
			"swc minifier: fixture/projects/underscore/18/input.js",
			"terser compress: transform/if_return"
		]
	],
	[
		"oxc drops more unused expressions, as oxc's `peephole/remove_unused_expression.rs` tests show",
		[]
	],
	[
		"oxc goes further than webpack on what swc's `exec.rs` tests cover",
		["swc exec: emotion_react_1"]
	],
	[
		"oxc joins an expression and conditional calls in a loop whose branches all continue",
		[
			"oxc minifier: peephole/minimize_exit_points.rs:test_while_continue_optimization:16326839"
		]
	],
	[
		"oxc joins a var hoisted out of an unreachable labeled tail with the assignment that follows",
		[
			"oxc minifier: peephole/remove_dead_code.rs:test_remove_no_op_labelled_statement:0b6582b2"
		]
	],
	[
		"`,` vs `;` statements: the same statements joined into one sequence where the rival writes them apart, or a sequence's expressions lifted out or kept in another order",
		["swc minifier: fixture/projects/next/extra/if_return/.4/input.js"]
	],
	[
		"mangled-name choice: discounting renamed source identifiers changes webpack's frequency ranking, and the chosen short names gzip worse here",
		[
			"swc minifier: benches-full/d3.js",
			"swc minifier: fixture/next/36127/2/3/input.js"
		]
	],
	[
		"mangled-name choice: the same program with other mangled names, or one name given to other bindings",
		[]
	],
	[
		"oxc goes further than webpack on what terser's `drop-unused` tests cover",
		[]
	],
	[
		"oxc joins a hoisted var and the assignment to its catch binding before a call",
		[
			"oxc minifier: peephole/remove_unused_declaration.rs:regenerated_var_preserves_surviving_catch_binding:ab4d900a"
		]
	],
	[
		"oxc inlines more constants and functions, as oxc's `peephole/inline.rs` tests show",
		[]
	],
	[
		"oxc writes a variable's value at its one read and drops the variable, as oxc's `peephole/inline_single_use_variable.rs` tests show",
		[]
	],
	[
		"oxc goes further than webpack on what terser's `conditionals` tests cover",
		[
			"terser compress: conditionals/ifs_5",
			"terser compress: conditionals/ifs_same_consequent"
		]
	],
	[
		"oxc goes further than webpack on what terser's `if_return` tests cover",
		[]
	],
	[
		"mangled-name choice: oxc reuses the same parameter names across three functions",
		["terser compress: collapse_vars/collapse_vars_array"]
	],
	[
		"oxc drops a `var` written in a `with` body, where the write may set a property of the `with` object instead",
		[
			"terser compress: issue-1105/check_drop_unused_in_peer_function",
			"terser compress: issue-1105/with_using_existing_variable_outside_scope"
		]
	],
	[
		"boolean and conditional forms: `!a&&b` vs `a?!1:b`, `!!a` vs `a&&!0`, `x||void 0` vs `if(x)`, an `if` with or without braces, a test's branches swapped",
		["terser compress: collapse_vars/issue_2878"]
	],
	[
		"oxc writes `const` as `let` and joins neighboring declarations",
		["terser compress: arguments/modified"]
	],
	[
		"oxc's mangler picks shorter or better-compressing names",
		["swc minifier: fixture/projects/mootools/8/input.js"]
	],
	[
		"oxc writes a variable's value at its one read and drops the variable, or an alias of another binding",
		[]
	],
	[
		"oxc restructures conditionals: an `if` as `&&` or `?:`, a shared tail factored out, a redundant branch or jump dropped",
		["swc minifier: fixture/issues/framer-motion/1/input.js"]
	],
	[
		"oxc's output is wrong: it drops a write in a `for…of` or `for…in` right side to the loop's own `let`, which throws a ReferenceError there, as its own test keeps it",
		[]
	],
	["a shorter operator oxc writes: `**` for `Math.pow` of numbers", []],
	[
		"oxc short-circuits a guarded property read after a strict undefined test",
		["terser compress: issue-1006/issue_1006"]
	],
	[
		"oxc goes further than webpack on what terser's `issue-368` tests cover",
		[]
	],
	[
		"webpack reads `o.p` off `var o={p:1}` as `1` where oxc keeps the object: raw shrinks, yet deflate matches the three functions alike, each keeping its object, better than one left without it",
		[
			"terser compress: reduce_vars/unsafe_evaluate_side_effect_free_1",
			"swc exec: terser_reduce_vars_unsafe_evaluate_side_effect_free_1"
		]
	],
	[
		"oxc shares a switch case return with the return that follows the switch, keeping the default call conditional",
		[
			"oxc minifier: peephole/minimize_conditions.rs:test_substitute_return:a8ef0b7a"
		]
	],
	[
		"webpack puts string constants before typeof comparisons; oxc's typeof-first spelling compresses better",
		[]
	],
	[
		"oxc joins nested guarded assignments and the following return into one returned sequence; webpack retains the nested if statements.",
		["swc minifier: fixture/projects/yui/12/input.js"]
	],
	[
		"oxc turns guarded assignments into short-circuit expressions; webpack keeps their if statements to avoid emitted-bundle gzip regressions from that rewrite",
		[
			"swc minifier: fixture/issues/10807/input.js",
			"swc minifier: fixture/projects/jquery/12/input.js"
		]
	],
	[
		"a direct `eval` anywhere marks the global scope as reached by `eval`, so `new Error` keeps its `new` even where no `eval` can bind `Error`",
		["swc minifier: fixture/issues/12187/input.js"]
	],
	[
		"A second pass unwraps the default parameter’s immediate call after its local temporary becomes an optional chain.",
		["swc minifier: fixture/issues/11082/input.js"]
	],
	[
		"A second pass combines the branches in the properties loop once its else block prints as a sequence of generator calls.",
		["swc minifier: fixture/reduced/2/input.js"]
	],
	[
		"A second pass combines the final two loop actions but leaves the first continue; oxc can represent all three actions as one conditional.",
		["swc exec: issue_11517_continue"]
	]
];

/** @type {Record<string, string>} */
const OXC_SMALLER = {};
for (const [reason, sources] of OXC_SMALLER_BY_REASON) {
	for (const source of sources) OXC_SMALLER[source] = reason;
}

module.exports = OXC_SMALLER;
