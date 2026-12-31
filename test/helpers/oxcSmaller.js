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
		[]
	],
	[
		"webpack writes the same program in a spelling longer or compressing worse than oxc's",
		["swc minifier: benches-full/three.js"]
	],
	[
		"oxc drops more unused expressions, as oxc's `peephole/remove_unused_expression.rs` tests show",
		[]
	],
	["oxc goes further than webpack on what swc's `exec.rs` tests cover", []],
	[
		"real-world code under the default minimizer's options: oxc's `&&` and `?:` for guarded `if`s, which webpack's measured `if` rule keeps, `for(;…;)` for `while` and swapped conditional branches; under the test's own `toplevel` options webpack gzips 1577 B to oxc's 1621",
		[]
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
		[]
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
			"oxc minifier: peephole/inline_single_use_variable.rs:test_inline_single_use_variable:56aac854",
			"terser compress: block-scope/issue_508",
			"terser compress: collapse_vars/issue_1631_3",
			"terser compress: reduce_vars/unsafe_evaluate_side_effect_free_2"
		]
	],
	[
		"oxc writes a variable's value at its one read and drops the variable, as oxc's `peephole/inline_single_use_variable.rs` tests show",
		[
			"swc exec: terser_drop_unused_issue_2516_1",
			"swc exec: terser_drop_unused_issue_2516_2",
			"terser compress: drop-unused/issue_2516_1",
			"terser compress: drop-unused/issue_2516_2"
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
			"swc minifier: fixture/projects/yui/14/input.js",
			"terser compress: drop-unused/class_used_within_itself_7_var_expname",
			"swc minifier: benches-full/lodash.js",
			"swc minifier: benches-full/moment.js",
			"swc minifier: benches-full/react.js"
		]
	],
	[
		"oxc writes a variable's value at its one read and drops the variable, or an alias of another binding",
		[]
	],
	[
		"oxc restructures conditionals: an `if` as `&&` or `?:`, a shared tail factored out, a redundant branch or jump dropped",
		[
			"swc minifier: fixture/issues/firebase/dist/1/input.js",
			"swc minifier: fixture/projects/jquery/1/input.js",
			"oxc minifier: peephole/esbuild.rs:js_parser_test:fd9284ef",
			"swc minifier: fixture/issues/do-while-false-terminal-jump/labels/input.js",
			"swc minifier: fixture/issues/do-while-false-terminal-jump/rejected/input.js",
			"terser compress: issue-59/keep_continue"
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
		[]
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
		"oxc writes an update and the read after it as one, `return++n` for `return n++,n`",
		[]
	],
	[
		"oxc prints an immediately called function as its statements or its value where webpack keeps the call",
		["swc minifier: fixture/issues/8924/input.js"]
	],
	[
		"webpack keeps a free global read inside an arrow: a getter may observe the arrow as its caller",
		[]
	],
	[
		"oxc runs a sequence's first expressions before the call it is an argument of; webpack leaves the whole sequence in the argument",
		[]
	],
	[
		"webpack prints `0/0` for `1/0*void 0` (-7 B raw, +1 B gzip on its own output before), no fix tried",
		[]
	],
	[
		"webpack keeps repeated `x()&&y()` statements apart by `;` where commas gzip smaller (0 B raw, +3 B gzip on its own output before); joining them makes terser's evaluate/issue_2535_2 4 B gzip bigger and costs 8 B gzip over terser's cases and 3 over the fixtures",
		[]
	],
	[
		"oxc keeps `!(foo&&bar)`; webpack prints `!foo||!bar` (-3 B raw, +3 B gzip on its own output before), no fix tried",
		[]
	],

	[
		"webpack prints an early return as `a()&&b&&c()` where oxc prints `!a()||!b||c()` (-1 B raw, +1 B gzip on its own output before), no fix tried",
		[]
	],
	[
		"webpack keeps `!!(a&&b)` where oxc prints `!(!a||!b)` (+1 B raw, +1 B gzip on its own output before), as keeping it saves 74 B gzip over the packages",
		[]
	],
	[
		"webpack quotes strings with a backtick only where the program holds enough templates (+1 B gzip on its own output before), which saves about 950 B gzip over the packages",
		[]
	],
	[
		"oxc joins neighboring exported declarations of one kind, `export const a=1,b=2` for `export const a=1;export const b=2`",
		[
			"oxc minifier: peephole/dead_code_elimination.rs:dce_remove_unused_class_identifier_heritage_under_assumptions:79c52498",
			"oxc minifier: peephole/dead_code_elimination.rs:does_not_duplicate_large_tracked_strings_when_folding_addition:640fa7f4",
			"oxc minifier: peephole/dead_code_elimination.rs:does_not_duplicate_large_tracked_strings_when_folding_addition:edc599d8",
			"oxc minifier: peephole/dead_code_elimination.rs:does_not_duplicate_large_tracked_strings_when_folding_addition:f66fbcb4",
			"oxc minifier: peephole/fold_constants.rs:test_does_not_duplicate_large_tracked_strings_when_folding_addition:640fa7f4",
			"oxc minifier: peephole/fold_constants.rs:test_does_not_duplicate_large_tracked_strings_when_folding_addition:edc599d8",
			"oxc minifier: peephole/fold_constants.rs:test_does_not_duplicate_large_tracked_strings_when_folding_addition:f66fbcb4",
			"oxc minifier: peephole/fold_constants.rs:test_fold_int32_add_sub:4f2d04d3",
			"swc minifier: fixture/issues/3709/input.js",
			"swc minifier: fixture/issues/7678/input.js",
			"swc minifier: fixture/issues/8228/input.js",
			"swc minifier: fixture/pr/7856/2/input.js"
		]
	],
	[
		"oxc moves function declarations before the statements around them and joins those statements into one; webpack keeps the declarations in place",
		[
			"swc minifier: fixture/issues/12177/input.js",
			"swc minifier: fixture/issues/12634/input.js",
			"swc minifier: fixture/projects/react/5/input.js",
			"terser compress: collapse_vars/issue_2437_1",
			"terser compress: reduce_vars/defun_assign"
		]
	],
	[
		"oxc unwraps a `do…while` whose condition is constant and falsy, also around a `break` or under `void 0`",
		[
			"swc minifier: fixture/issues/do-while-false-hoisted-bindings/input.js",
			"swc minifier: fixture/issues/do-while-false-terminal-jump/simple/input.js"
		]
	],
	[
		"oxc hoists a `var` out of an `if` and writes both branches' assignments as one `?:`",
		[
			"oxc minifier: peephole/minimize_conditions.rs:test_fold_conditional_var_declaration:07d2bd7d",
			"oxc minifier: peephole/minimize_conditions.rs:test_fold_conditional_var_declaration:458f6fa7"
		]
	],
	[
		"oxc folds a read off an object literal that also holds an accessor or `__proto__`",
		[
			"oxc minifier: peephole/esbuild.rs:test_flatten_values:55582c16",
			"terser compress: properties/accessor_2"
		]
	],
	[
		"oxc joins the statement before a case's `return` into it",
		[
			"swc minifier: fixture/issues/do-while-false-terminal-jump/defaults-mangle/input.js"
		]
	],
	[
		"webpack writes a constant's value at its reads though the constant stays declared, where the name is shorter",
		[
			"swc exec: issue_9741_global_objects_collision",
			"terser compress: classes/class_static_block_pinned"
		]
	]
];

/** @type {Record<string, string>} */
const OXC_SMALLER = {};
for (const [reason, sources] of OXC_SMALLER_BY_REASON) {
	for (const source of sources) OXC_SMALLER[source] = reason;
}

module.exports = OXC_SMALLER;
