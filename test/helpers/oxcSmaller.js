"use strict";

// cspell:ignore argname argnames autowhatever chartjs concattenating constdef cryptojs defun dont elad expname fargs firestore fnames funs hoofd instancesearch joda lvalues noinline nonmatching outstatic propmangle writeonce

// What oxc's minifier does that webpack's does not yet, each with the sources
// whose output under the default minimizer's options is bigger than oxc's.
// Biggest group first: retire a source once it is no longer bigger.

/** @type {[string, string[]][]} */
const OXC_SMALLER_BY_REASON = [
	[
		"oxc removes the else after a returning branch inside a nested if",
		[
			"oxc minifier: peephole/minimize_if_statement.rs:test_minimize_if:d8680617"
		]
	],
	[
		"a second pass of webpack's own output closes it, which the one pass is still to do: `JS_PASSES=2` measures it",
		[
			"oxc minifier: ecmascript/is_literal_value.rs:test_object_expression:d354a195",
			"oxc minifier: ecmascript/value_type.rs:logical_tests:a75ae814",
			"oxc minifier: peephole/inline.rs:inline_constant_iife_arguments:dfbac248",
			"oxc minifier: peephole/inline_single_use_variable.rs:test_inline_single_use_variable:c33cbaec",
			"oxc minifier: peephole/remove_unused_expression.rs:test_fold_iife:b7551dcf",
			"oxc minifier: peephole/statement_fusion.rs:fuse_into_label:0b9d916c",
			"swc exec: issue_6903_3",
			"swc minifier: fixture/issues/11082/input.js",
			"swc minifier: fixture/issues/react/hooks/2/input.js",
			"swc minifier: fixture/issues/react/hooks/4/input.js",
			"swc minifier: fixture/next/47005/input.js",
			"swc minifier: fixture/reduced/2/input.js",
			"terser compress: collapse_vars/boolean_binary_1",
			"terser compress: collapse_vars/boolean_binary_2",
			"terser compress: conditionals/issue_1154",
			"terser compress: drop-unused/class_used_within_itself_3_var_expname",
			"terser compress: drop-unused/issue_1715_3",
			"terser compress: issue-1052/not_hoisted_when_already_nested",
			"terser compress: reduce_vars/unsafe_evaluate_side_effect_free_2",
			"terser compress: sequences/side_effects_cascade_3"
		]
	],
	[
		"a second pass makes additional reductions but still leaves a gap: `JS_PASSES=2` measures the remaining difference",
		[
			"swc exec: issue_11517_continue",
			"swc minifier: fixture/projects/backbone/5/input.js"
		]
	],
	[
		"oxc evaluates built-in calls and reads on literals at build time",
		[
			"oxc minifier: peephole/replace_known_methods.rs:string_concat_preserves_coercion_order:afe13551",
			"oxc minifier: peephole/replace_known_methods.rs:string_concat_preserves_coercion_order:0c2bd958",
			"oxc minifier: peephole/replace_known_methods.rs:string_concat_chains_preserve_call_boundaries:381d0bbf"
		]
	],
	[
		"oxc applies esbuild's shortenings, as oxc's `peephole/esbuild.rs` tests show",
		[
			"oxc minifier: peephole/esbuild.rs:test_minimize_exit_statements:e5203c2d",
			"oxc minifier: peephole/esbuild.rs:test_minimize_exit_statements:76380dab",
			"oxc minifier: peephole/esbuild.rs:test_remove_dead_expr:145b43a1",
			"oxc minifier: peephole/esbuild.rs:test_inline_single_use_variable:f8b9d952"
		]
	],
	[
		"oxc knows more expressions have no side effects and drops them when their value is unused, as oxc's `ecmascript/may_have_side_effects.rs` tests show",
		["swc minifier: fixture/issues/9460/side-effects/input.js"]
	],
	[
		"webpack writes the same program in a spelling longer or compressing worse than oxc's",
		[
			"oxc minifier: peephole/dead_code_elimination.rs:preserve_legal_comment_when_dce_removes_anchor:f30f12bc",
			"oxc minifier: peephole/esbuild.rs:js_parser_test:1e6acb91",
			"oxc minifier: peephole/inline.rs:unmapped_parameters_allow_unused_writes:a2a3e5f1",
			"oxc minifier: peephole/minimize_exit_points.rs:test_function_return_optimization:83d430dd",
			"swc exec: terser_reduce_vars_unsafe_evaluate_escaped",
			"swc minifier: benches-full/three.js",
			"swc minifier: fixture/issues/11684/bindings/input.js",
			"swc minifier: fixture/issues/11684/identifier-preserved/input.js",
			"swc minifier: fixture/issues/12218/dynamic-spread/input.js",
			"swc minifier: fixture/issues/do-while-false-terminal-jump/labels/input.js",
			"swc minifier: fixture/next/feedback-3/579-dcac359116b2707c/input.js",
			"swc minifier: fixture/projects/next/.archive-4/polyfills-6437a4964f697e5b0b3e/input.js",
			"swc minifier: fixture/projects/underscore/18/input.js",
			"terser compress: asm/asm_mixed",
			"terser compress: issue-1656/f7",
			"terser compress: object/concise_methods",
			"terser compress: reduce_vars/unsafe_evaluate_escaped",
			"terser compress: transform/if_return"
		]
	],
	[
		"oxc drops more unused expressions, as oxc's `peephole/remove_unused_expression.rs` tests show",
		[
			"oxc minifier: peephole/remove_unused_expression.rs:remove_unused_assignment_expression:8afc5079"
		]
	],
	[
		"oxc writes conditions shorter, as oxc's `peephole/minimize_conditions.rs` tests show",
		[
			"oxc minifier: peephole/minimize_conditions.rs:test_derived_constructor_this_captured_by_arrow:7be56e2e"
		]
	],
	[
		"oxc goes further than webpack on what swc's `exec.rs` tests cover",
		[
			"swc exec: emotion_react_1",
			"swc exec: terser_destructuring_destructuring_assign_of_computed_key",
			"swc exec: terser_issue_1639_issue_1639_1",
			"swc exec: terser_functions_issue_2783"
		]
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
			"oxc minifier: peephole/remove_dead_code.rs:test_remove_no_op_labelled_statement:0b6582b2",
			"oxc minifier: peephole/remove_dead_code.rs:test_fold_useless_for:166b57e4"
		]
	],
	[
		"oxc goes further than webpack on what oxc's `peephole/minimize_conditional_expression.rs` tests cover",
		[
			"oxc minifier: peephole/minimize_conditional_expression.rs:minimize_conditional_exprs:d22ba215"
		]
	],
	[
		"oxc goes further than webpack on what oxc's `peephole/minimize_statements.rs` tests cover",
		[
			"oxc minifier: peephole/minimize_statements.rs:test_inline_single_use_function_declaration:0f3efe27"
		]
	],
	[
		"`,` vs `;` statements: the same statements joined into one sequence where the rival writes them apart, or a sequence's expressions lifted out or kept in another order",
		[
			"swc minifier: fixture/projects/next/extra/if_return/.4/input.js",
			"terser compress: yield/yield_before_punctuators"
		]
	],
	[
		"oxc goes further than webpack on what terser's `collapse_vars` tests cover",
		["terser compress: collapse_vars/collapse_vars_switch"]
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
			"swc minifier: fixture/issues/do-while-false-terminal-jump/loops-disabled/input.js",
			"swc minifier: fixture/next/36127/2/3/input.js",
			"swc minifier: fixture/projects/backbone/7/input.js",
			"terser compress: collapse_vars/collapse_vars_side_effects_2",
			"terser compress: reduce_vars/issue_3140_1"
		]
	],
	[
		"webpack repeats a kept string constant as a whole call argument, where oxc keeps the short binding read",
		[
			"swc exec: terser_array_constructor_unsafe",
			"swc exec: terser_destructuring_unused_destructuring_getter_side_effect_2",
			"terser compress: destructuring/unused_destructuring_assign_2",
			"terser compress: destructuring/unused_destructuring_getter_side_effect_1",
			"terser compress: destructuring/unused_destructuring_getter_side_effect_2"
		]
	],
	[
		"webpack writes a returned conditional's undefined arm as void 0, where oxc guards the value return with an if",
		[
			"oxc minifier: peephole/esbuild.rs:test_minimize_exit_statements:1d33080f",
			"swc minifier: fixture/issues/10250/input.js"
		]
	],
	[
		"webpack chooses decimal for integer literals tied with hex, where oxc's hexadecimal spellings compress better",
		["swc minifier: fixture/issues/number-radix-conversion/input.js"]
	],
	[
		"mangled-name choice: the same program with other mangled names, or one name given to other bindings",
		[
			"terser compress: async/for_await_of",
			"terser compress: async/for_await_of_2"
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
		"oxc goes further than webpack on what terser's `switch` tests cover",
		[
			"terser compress: switch/collapse_same_branches_not_in_a_row_ensure_no_evaluate_elad"
		]
	],
	[
		"oxc inlines more constants and functions, as oxc's `peephole/inline.rs` tests show",
		[]
	],
	[
		"oxc keeps an unset binding a value's place reads twice, where `void 0` at each read gzips bigger",
		[
			"oxc minifier: peephole/inline.rs:keep_value_context_read_of_uninitialized_binding:d4f132e4"
		]
	],
	[
		"oxc writes a variable's value at its one read and drops the variable, as oxc's `peephole/inline_single_use_variable.rs` tests show",
		[
			"oxc minifier: peephole/inline_single_use_variable.rs:test_inline_single_use_variable:97e094a0"
		]
	],
	[
		"oxc goes further than webpack on what terser's `conditionals` tests cover",
		[
			"terser compress: conditionals/ifs_5",
			"terser compress: conditionals/cond_7",
			"terser compress: conditionals/ifs_same_consequent"
		]
	],
	[
		"oxc goes further than webpack on what terser's `evaluate` tests cover",
		["terser compress: evaluate/bitwise_1"]
	],
	[
		"oxc writes `if` statements shorter, as oxc's `peephole/minimize_if_statement.rs` tests show",
		[
			"oxc minifier: peephole/minimize_if_statement.rs:test_minimize_if:a0349765",
			"oxc minifier: peephole/minimize_if_statement.rs:test_minimize_if:fdd168a6",
			"oxc minifier: peephole/minimize_if_statement.rs:test_minimize_if:b08316f7"
		]
	],
	[
		"oxc goes further than webpack on what terser's `if_return` tests cover",
		["terser compress: if_return/issue_2747"]
	],
	[
		"oxc goes further than webpack on what terser's `functions` tests cover",
		["terser compress: functions/issue_2783"]
	],
	[
		"inlining: a function, a call in place or a single-use value written where it is used by one side and kept apart by the other",
		[
			"terser compress: collapse_vars/collapse_vars_array",
			"terser compress: collapse_vars/collapse_vars_object"
		]
	],
	[
		'oxc converts the operands of `Math.pow` or `"".concat` in another order, writing `a ** +b`, a template or one `concat` for a chain of them, where a getter or `valueOf` of one may see what converting the other did',
		[
			"oxc minifier: peephole/replace_known_methods.rs:test_fold_math_functions_pow:99383491"
		]
	],
	[
		"oxc goes further than webpack on what terser's `harmony` tests cover",
		["terser compress: harmony/class_extends"]
	],
	[
		"oxc goes further than webpack on what terser's `destructuring` tests cover",
		[
			"terser compress: destructuring/destructuring_remove_unused_2",
			"terser compress: destructuring/destructuring_decl_of_computed_key",
			"terser compress: destructuring/destructuring_assign_of_computed_key"
		]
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
		"constant folding: webpack writes a computed value (a string, `NaN`, an element) where the rival keeps the expression that makes it",
		[
			"terser compress: template-string/template_string_with_predefined_constants"
		]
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
		"oxc goes further than webpack on what terser's `issue-1639` tests cover",
		["terser compress: issue-1639/issue_1639_1"]
	],
	[
		"oxc goes further than webpack on what swc's `fixture/pr` tests cover",
		["swc minifier: fixture/pr/11987/input.js"]
	],
	[
		"oxc writes a variable's value at its one read and drops the variable, or an alias of another binding",
		["swc minifier: fixture/issues/firebase/dist/1/input.js"]
	],
	[
		"oxc restructures conditionals: an `if` as `&&` or `?:`, a shared tail factored out, a redundant branch or jump dropped",
		[
			"swc minifier: fixture/issues/do-while-false-terminal-jump/rejected/input.js",
			"swc minifier: fixture/issues/framer-motion/1/input.js",
			"swc minifier: fixture/projects/jquery/12/input.js"
		]
	],
	[
		"oxc's output is wrong: it drops a write in a `for…of` or `for…in` right side to the loop's own `let`, which throws a ReferenceError there, as its own test keeps it",
		[]
	],
	[
		"a shorter operator oxc writes: `**` for `Math.pow` of numbers",
		["terser compress: evaluate/issue_2207_1"]
	],
	[
		"oxc goes further than webpack on what terser's `issue-1006` tests cover",
		["terser compress: issue-1006/issue_1006"]
	],
	[
		"oxc goes further than webpack on what terser's `issue-368` tests cover",
		["terser compress: issue-368/collapse"]
	],
	[
		"webpack reads `o.p` off `var o={p:1}` as `1` where oxc keeps the object: raw shrinks, yet deflate matches the three functions alike, each keeping its object, better than one left without it",
		[
			"terser compress: reduce_vars/unsafe_evaluate_side_effect_free_1",
			"swc exec: terser_reduce_vars_unsafe_evaluate_side_effect_free_1"
		]
	],
	[
		"oxc simplifies numeric coercions and arithmetic constants",
		["swc minifier: fixture/issues/12634/input.js"]
	],
	[
		"oxc turns switches and their shared return or throw into expressions",
		[
			"oxc minifier: peephole/minimize_conditions.rs:test_substitute_return:a8ef0b7a",
			"oxc minifier: peephole/minimize_conditions.rs:test_substitute_break_for_throw:8e4078ea"
		]
	],
	[
		"oxc drops unread `==` and `!=` after keeping their operands' effects; webpack keeps possible operand conversion by default unless one side is `null` or `undefined`",
		["terser compress: lhs_constants/lhs_constants"]
	],
	[
		"oxc extracts an unused class's instance computed keys without converting them to property keys; webpack keeps the class where those keys are not known primitives",
		[
			"oxc minifier: peephole/remove_unused_expression.rs:test_remove_unused_this:1fd47091"
		]
	],
	[
		"oxc takes a relation of unknown operands, and a class's static computed key, as converting nothing; webpack keeps the coercion they may run unless `unsafe`",
		[
			"terser compress: typescript/typescript_disabled_call_type_parameters_are_valid_js"
		]
	],
	[
		"oxc removes unused classes extending an unknown name or call result; webpack keeps constructor validation and possible prototype access",
		[
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:647ab395",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:6b2ace17",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_class_expression:8bf3ec35",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_class_expression:dc49b3e8",
			"oxc minifier: peephole/remove_unused_declaration.rs:remove_unused_class_identifier_heritage_under_assumptions:f76f0549",
			"oxc minifier: peephole/remove_unused_expression.rs:remove_unused_class_expression:466a2c39",
			"oxc minifier: peephole/remove_unused_expression.rs:remove_unused_class_expression:78c9bc9b",
			"swc minifier: fixture/issues/11730_class_expr/input.js",
			"swc minifier: fixture/issues/cycle-1/input.js",
			"swc minifier: fixture/issues/cycle-2/input.js",
			"terser compress: drop-unused/unused_class_which_extends_might_throw"
		]
	],
	[
		"oxc removes an unused class extending an exported var initialized to a class expression; webpack only proves settled class declarations here",
		[
			"oxc minifier: peephole/dead_code_elimination.rs:dce_remove_unused_class_identifier_heritage_under_assumptions:79c52498"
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
			"swc exec: terser_collapse_vars_cond_branch_2",
			"swc minifier: fixture/issues/10807/input.js",
			"terser compress: collapse_vars/cond_branch_2",
			"terser compress: collapse_vars/issue_2908"
		]
	]
];

/** @type {Record<string, string>} */
const OXC_SMALLER = {};
for (const [reason, sources] of OXC_SMALLER_BY_REASON) {
	for (const source of sources) OXC_SMALLER[source] = reason;
}

module.exports = OXC_SMALLER;
