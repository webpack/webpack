"use strict";

// cspell:ignore argname argnames autowhatever chartjs concattenating constdef cryptojs defun dont elad expname fargs firestore fnames funs hoofd instancesearch joda lvalues noinline nonmatching outstatic propmangle writeonce

// What oxc's minifier does that webpack's does not yet, each with the sources
// whose output under the default minimizer's options is bigger than oxc's.
// Biggest group first: retire a source once it is no longer bigger.

/** @type {[string, string[]][]} */
const OXC_SMALLER_BY_REASON = [
	[
		"webpack keeps a parameter's typeof and strict null checks apart; a loose !=null comparison preserves their behavior for document.all and saves gzip here",
		[]
	],
	["oxc removes the else after a returning branch inside a nested if", []],
	["oxc evaluates built-in calls and reads on literals at build time", []],
	[
		"oxc knows more expressions have no side effects and drops them when their value is unused, as oxc's `ecmascript/may_have_side_effects.rs` tests show",
		["swc exec: issue_12400_class_decl_self_ref_in_unused_local"]
	],
	[
		"webpack writes the same program in a spelling longer or compressing worse than oxc's",
		[
			"swc minifier: fixture/issues/6175/1/input.js",
			"terser compress: collapse_vars/collapse_rhs_boolean_2",
			"terser compress: collapse_vars/ref_scope",
			"terser compress: issue-281/ref_scope",
			"terser compress: dead-code/issue_2233_2",
			"terser compress: dead-code/issue_2233_3",
			"swc minifier: benches-full/three.js"
		]
	],
	[
		"oxc drops more unused expressions, as oxc's `peephole/remove_unused_expression.rs` tests show",
		[]
	],
	["oxc goes further than webpack on what swc's `exec.rs` tests cover", []],
	[
		"real-world code under the default minimizer's options: oxc's `&&` and `?:` for guarded `if`s, which webpack's measured `if` rule keeps, `for(;…;)` for `while` and swapped conditional branches; under the test's own `toplevel` options webpack gzips 1577 B to oxc's 1621",
		["swc exec: emotion_react_1"]
	],
	[
		"oxc joins an expression and conditional calls in a loop whose branches all continue",
		[]
	],
	[
		"oxc joins a var hoisted out of an unreachable labeled tail with the assignment that follows",
		[]
	],
	[
		"oxc moves the script setup into an else after the first callback, removes the unused formal and uses a different sequence and mangled names",
		["swc minifier: fixture/projects/next/extra/if_return/.4/input.js"]
	],
	[
		"mangled-name choice: discounting renamed source identifiers changes webpack's frequency ranking, and the chosen short names gzip worse here",
		[]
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
		[]
	],
	[
		"oxc inlines more constants and functions, as oxc's `peephole/inline.rs` tests show",
		[
			"oxc minifier: peephole/inline.rs:redeclared_falsy_var_is_not_assumed_falsy:852d5570",
			"oxc minifier: peephole/inline.rs:redeclared_var_facts_are_disabled_before_first_use:5b5f70d3",
			"terser compress: reduce_vars/issue_3113_3"
		]
	],
	[
		"oxc writes a variable's value at its one read and drops the variable, as oxc's `peephole/inline_single_use_variable.rs` tests show",
		[
			"oxc minifier: peephole/inline_single_use_variable.rs:integration:4454b44c",
			"terser compress: collapse_vars/collapse_vars_constants",
			"terser compress: issue-281/collapse_vars_constants",
			"swc minifier: fixture/issues/7241/input.js",
			"terser compress: functions/empty_body"
		]
	],
	[
		"oxc goes further than webpack on what terser's `conditionals` tests cover",
		[]
	],
	[
		"oxc goes further than webpack on what terser's `if_return` tests cover",
		[]
	],
	[
		"mangled-name choice: oxc reuses the same parameter names across three functions",
		[]
	],
	[
		"oxc's mangler picks shorter or better-compressing names",
		[
			"swc minifier: benches-full/d3.js",
			"swc minifier: benches-full/lodash.js",
			"swc minifier: benches-full/vue.js",
			"swc minifier: fixture/next/regression-1/framework-798bab57daac3897/input.js",
			"swc minifier: fixture/projects/next/.archive-4/framework-054ead69ea8124b4cb27/input.js",
			"swc minifier: fixture/projects/next/.archive-4/polyfills-6437a4964f697e5b0b3e/input.js",
			"swc minifier: fixture/next/31077/static/chunks/1606726a.10299989c08cb523/input.js",
			"terser compress: issue-1733/function_iife_catch",
			"terser compress: rename/function_iife_catch",
			"swc exec: terser_rename_function_iife_catch",
			"terser compress: issue-1733/function_iife_catch_ie8",
			"terser compress: rename/function_iife_catch_ie8",
			"swc minifier: mangle/issue-6345/1/input.js",
			"swc minifier: fixture/projects/yui/14/input.js"
		]
	],
	[
		"oxc writes a variable's value at its one read and drops the variable, or an alias of another binding",
		["swc minifier: fixture/issues/8284/input.js"]
	],
	[
		"oxc restructures conditionals: an `if` as `&&` or `?:`, a shared tail factored out, a redundant branch or jump dropped",
		[
			"swc minifier: fixture/issues/firebase/dist/1/input.js",
			"swc minifier: fixture/next/47005/input.js",
			"swc minifier: fixture/projects/jquery/1/input.js"
		]
	],
	[
		"oxc's output is wrong: it drops a write in a `for…of` or `for…in` right side to the loop's own `let`, which throws a ReferenceError there, as its own test keeps it",
		[]
	],
	["a shorter operator oxc writes: `**` for `Math.pow` of numbers", []],
	[
		"oxc writes an `if` without `else` as `t&&e` or `t||e`, `foo||(bar(),baz())` or `a()||b()&&c()`; webpack keeps the `if`, as `t&&e` for an `if` without `else` measured larger once gzipped",
		[]
	],
	[
		"oxc goes further than webpack on what terser's `issue-368` tests cover",
		[]
	],
	[
		"webpack reads `o.p` off `var o={p:1}` as `1` where oxc keeps the object: raw shrinks, yet deflate matches the three functions alike, each keeping its object, better than one left without it",
		[]
	],
	[
		"oxc shares a switch case return with the return that follows the switch, keeping the default call conditional; webpack's `switch` prints as an `if` only after the `if…return` fold is decided, so a second pass of its own output closes it",
		[]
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
		["swc minifier: fixture/projects/jquery/12/input.js"]
	],
	[
		"a direct `eval` anywhere marks the global scope as reached by `eval`, so `new Error` keeps its `new`",
		[]
	],
	[
		"oxc drops a `continue` that ends a loop's body and an empty `try`, as oxc's `peephole/minimize_exit_points.rs` tests show",
		[]
	],
	[
		"oxc prints a `switch` of one case, or of one and a `default`, as `&&` or `?:` where an `if` holds its `break`",
		[]
	],
	[
		"oxc inlines a function declared in a nested block and simplifies what is left",
		[
			"oxc minifier: peephole/dead_code_elimination.rs:dce_remove_unreachable_after_terminating_statement:84da5db4"
		]
	],
	[
		"oxc writes an update and the read after it as one, `return++n` for `return n++,n`",
		[]
	],
	[
		"oxc prints an immediately called function as its statements or its value where webpack keeps the call",
		[
			"oxc minifier: peephole/remove_unused_expression.rs:test_fold_iife:37c77db7",
			"swc minifier: fixture/issues/9176/input.js",
			"terser compress: collapse_vars/optional_chain_call_argument_side_effect"
		]
	],
	[
		"oxc runs a sequence's first expressions before the call it is an argument of; webpack leaves the whole sequence in the argument",
		[
			"oxc minifier: peephole/inline.rs:inline_iife_arguments_preserves_side_effects:92ae7a52",
			"swc minifier: fixture/issues/7287/1/input.js"
		]
	],
	[
		"webpack joins a sum among an array's elements into the joined string (-23 B raw, +5 B gzip on its own output before); keeping such an array costs 173 B gzip over the fixtures",
		["terser compress: arrays/constant_join"]
	],
	[
		"webpack prints a top-level `var` set again as an assignment (-4 B raw, +5 B gzip on its own output before); keeping the `var` saves 19 B gzip but costs 131 B raw over terser's cases and the fixtures",
		[
			"terser compress: drop-unused/drop_var",
			"swc exec: terser_drop_unused_drop_var"
		]
	],
	[
		"webpack declares a `var` once, at the first one: `var a,c,d;` for `var a;` and a later `var c,d` (-4 B raw, +2 B gzip on its own output before)",
		["terser compress: sequences/hoist_decl"]
	],
	[
		"webpack prints `0/0` for `1/0*void 0` (-7 B raw, +1 B gzip on its own output before), no fix tried",
		[
			"terser compress: issue-597/beautify_off_1",
			"terser compress: issue-597/beautify_on_1"
		]
	],
	[
		"webpack keeps repeated `x()&&y()` statements apart by `;` where commas gzip smaller (0 B raw, +3 B gzip on its own output before); joining them makes terser's evaluate/issue_2535_2 4 B gzip bigger and costs 8 B gzip over terser's cases and 3 over the fixtures",
		["terser compress: conditionals/issue_2535_1"]
	],
	[
		"oxc keeps the read of a `var` nothing sets, `use(()=>e)`; webpack prints `use(()=>{})` (+1 B raw, +1 B gzip on its own output before), no fix tried",
		[
			"oxc minifier: peephole/dead_code_elimination.rs:dce_remove_unreachable_after_terminating_statement:a6898fea",
			"oxc minifier: peephole/remove_dead_code.rs:remove_unreachable:18281f40"
		]
	],
	[
		"oxc keeps `!(foo&&bar)`; webpack prints `!foo||!bar` (-3 B raw, +3 B gzip on its own output before), no fix tried",
		["oxc minifier: peephole/oxc.rs:integration:a8444c20"]
	],
	[
		"oxc keeps both `.concat` calls; webpack joins the first into the string (-6 B raw, +1 B gzip on its own output before), no fix tried",
		[
			"oxc minifier: peephole/replace_known_methods.rs:string_concat_chains_preserve_call_boundaries:328a30bb"
		]
	],
	[
		"webpack prints an early return as `a()&&b&&c()` where oxc prints `!a()||!b||c()` (-1 B raw, +1 B gzip on its own output before), no fix tried",
		["swc minifier: fixture/projects/backbone/5/input.js"]
	],
	[
		"webpack prints `if(!a)throw i();try{…}` where oxc keeps `if(a)try{…}else throw i()` (-3 B raw, +1 B gzip on its own output before), and shortens yui/13 by 4 B raw for 1 to 3 B gzip",
		[
			"oxc minifier: peephole/minimize_exit_points.rs:test_try_catch_termination:ed5edc58",
			"swc minifier: fixture/projects/yui/13/input.js"
		]
	],
	[
		"webpack keeps `!!(a&&b)` where oxc prints `!(!a||!b)` (+1 B raw, +1 B gzip on its own output before), as keeping it saves 74 B gzip over the packages",
		[
			"oxc minifier: peephole/esbuild.rs:js_parser_test:aeb8192d",
			"oxc minifier: peephole/esbuild.rs:js_parser_test:afd9a1f4",
			"oxc minifier: peephole/minimize_not_expression.rs:minimize_nots_with_de_morgan_negative_cases:fbd2f67a"
		]
	],
	[
		"webpack quotes strings with a backtick only where the program holds enough templates (+1 B gzip on its own output before), which saves about 950 B gzip over the packages",
		[
			"terser compress: class-properties/mangle_class_properties_keep_quoted",
			"terser compress: object/getter_setter",
			"terser compress: properties/mangle_properties"
		]
	]
];

/** @type {Record<string, string>} */
const OXC_SMALLER = {};
for (const [reason, sources] of OXC_SMALLER_BY_REASON) {
	for (const source of sources) OXC_SMALLER[source] = reason;
}

module.exports = OXC_SMALLER;
