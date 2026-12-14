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
		[
			"oxc minifier: ecmascript/is_literal_value.rs:test_object_expression:d354a195",
			"swc minifier: fixture/issues/11082/input.js",
			"swc minifier: fixture/reduced/2/input.js",
			"terser compress: drop-unused/issue_1715_3",
			"terser compress: issue-1052/not_hoisted_when_already_nested"
		]
	],
	[
		"a second pass makes additional reductions but still leaves a gap: `JS_PASSES=2` measures the remaining difference",
		["swc exec: issue_11517_continue"]
	],
	[
		"oxc evaluates built-in calls and reads on literals at build time",
		[
			"oxc minifier: peephole/replace_known_methods.rs:test_fold_string_replace_all:33f2c5d4",
			"oxc minifier: peephole/replace_known_methods.rs:test_fold_string_replace_all:6b077c8e",
			"oxc minifier: peephole/replace_known_methods.rs:test_fold_string_replace_all:b67e00ab"
		]
	],
	[
		"oxc applies esbuild's shortenings, as oxc's `peephole/esbuild.rs` tests show",
		["oxc minifier: peephole/esbuild.rs:test_remove_dead_expr:145b43a1"]
	],
	[
		"oxc knows more expressions have no side effects and drops them when their value is unused, as oxc's `ecmascript/may_have_side_effects.rs` tests show",
		[
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_call_expressions:14f36a4b"
		]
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
		"oxc drops a redundant last `return`, `break` or `continue`, as oxc's `peephole/minimize_exit_points.rs` tests show",
		[
			"oxc minifier: peephole/minimize_exit_points.rs:test_while_continue_optimization:16326839"
		]
	],
	[
		"oxc drops more unreachable code, as oxc's `peephole/remove_dead_code.rs` tests show",
		[
			"oxc minifier: peephole/remove_dead_code.rs:test_remove_no_op_labelled_statement:0b6582b2"
		]
	],
	[
		"`,` vs `;` statements: the same statements joined into one sequence where the rival writes them apart, or a sequence's expressions lifted out or kept in another order",
		[
			"swc minifier: fixture/projects/next/extra/if_return/.4/input.js",
			"terser compress: collapse_vars/collapse_vars_switch"
		]
	],
	[
		"mangled-name choice: discounting renamed source identifiers changes webpack's frequency ranking, and the chosen short names gzip worse here",
		[
			"oxc minifier: peephole/inline_single_use_variable.rs:test_inline_read_before_await_tdz:619c6113",
			"swc exec: issue_11517_class_method",
			"swc exec: issue_8864_1",
			"swc minifier: benches-full/d3.js",
			"swc minifier: fixture/issues/12188/input.js",
			"swc minifier: fixture/issues/6636/input.js",
			"swc minifier: fixture/issues/7412/input.js",
			"swc minifier: fixture/next/36127/2/3/input.js",
			"swc minifier: fixture/projects/backbone/7/input.js",
			"terser compress: collapse_vars/collapse_vars_side_effects_2",
			"terser compress: reduce_vars/issue_3140_1"
		]
	],
	[
		"mangled-name choice: the same program with other mangled names, or one name given to other bindings",
		[
			"terser compress: async/for_await_of",
			"terser compress: async/for_await_of_2",
			"swc minifier: fixture/issues/12797/nested-constructor/input.js",
			"swc minifier: fixture/issues/12797/sloppy-assign/input.js"
		]
	],
	[
		"oxc goes further than webpack on what terser's `drop-unused` tests cover",
		[]
	],
	[
		"oxc drops more unused declarations, as oxc's `peephole/remove_unused_declaration.rs` tests show",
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
		"inlining: a function, a call in place or a single-use value written where it is used by one side and kept apart by the other",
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
		"oxc goes further than webpack on what terser's `issue-1006` tests cover",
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
		"oxc turns switches and their shared return or throw into expressions",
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
		"oxc goes further than webpack on what oxc's `peephole/minimize_conditional_expression.rs` tests cover",
		[
			"oxc minifier: peephole/minimize_conditional_expression.rs:test_keep_names_on_merged_conditional_assignments:b706f213"
		]
	],
	[
		"oxc folds a parameter's assignment into the following `for…in` right side; webpack keeps the assignment as a separate statement",
		[
			"oxc minifier: peephole/statement_fusion.rs:collapse_assignment_into_following_read:629d1700"
		]
	],
	[
		"oxc drops what nothing reads or what has no effect: unused variables, functions, parameters and pure expressions",
		["swc minifier: fixture/issues/nested-spread-array/pure-call/input.js"]
	],
	[
		"where a declaration goes: a `let`, `var` or function declaration placed earlier or later, or its first value assigned apart",
		["swc minifier: fixture/issues/iife-loop-param-capture/input.js"]
	],
	[
		"oxc's output is wrong: dropping an unused class, it keeps a computed key's `()=>C` reading the class's name, no longer defined, and loses the TypeError of extending a non-constructor",
		[
			"swc minifier: fixture/issues/12797/class-expression/input.js",
			"swc minifier: fixture/issues/12797/class-expression-strict/input.js"
		]
	]
];

/** @type {Record<string, string>} */
const OXC_SMALLER = {};
for (const [reason, sources] of OXC_SMALLER_BY_REASON) {
	for (const source of sources) OXC_SMALLER[source] = reason;
}

module.exports = OXC_SMALLER;
