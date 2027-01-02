"use strict";

// cspell:ignore cryptojs defun dont elad expname fargs feeback funs mangleprop mangleprops plotly

// Sources a rival prints smaller for a reason no change to webpack's minifier
// closes: observable behavior, compression overhead, or options that turn
// a transform off. Kept apart from `oxcSmaller.js` and `swcSmaller.js`, which
// list minifier work, and merged into their tables by the corpora spec.

/** @type {["OXC_SMALLER" | "SWC_SMALLER", string, string[]][]} */
const BY_DESIGN = [
	[
		"OXC_SMALLER",
		"The names repeat less than oxc's. Trying other letters closes it, but prints every small chunk again, a fifth of its minify time.",
		[
			"oxc minifier: peephole/inline_single_use_variable.rs:test_inline_read_before_await_tdz:619c6113",
			"oxc minifier: peephole/inline_single_use_variable.rs:test_inline_read_before_await_tdz:ea77cd81",
			"swc exec: issue_10095",
			"swc exec: issue_8864_1",
			"swc exec: terser_issue_t292_no_flatten_with_arg_colliding_with_arg_value_inner_scope",
			"swc minifier: fixture/issues/10412/input.js",
			"swc minifier: fixture/issues/12186/nested-bitwise/input.js",
			"swc minifier: fixture/issues/12311/input.js",
			"swc minifier: fixture/issues/6636/input.js",
			"swc minifier: fixture/issues/7412/input.js",
			"swc minifier: fixture/issues/object-accessor-function-boundary/input.js",
			"swc minifier: fixture/projects/backbone/7/input.js",
			"swc minifier: fixture/projects/react/16/input.js",
			"swc minifier: fixture/projects/underscore/7/input.js",
			"swc minifier: fixture/projects/yui/12/input.js",
			"swc minifier: fixture/projects/yui/14/input.js",
			"terser compress: drop-unused/class_used_within_itself_7_var_expname",
			"terser compress: harmony/format_methods",
			"terser compress: issue-t292/no_flatten_with_arg_colliding_with_arg_value_inner_scope",
			"terser compress: reduce_vars/issue_3140_1"
		]
	],
	[
		"OXC_SMALLER",
		"oxc takes a conversion, a class's heritage or a read in the dead zone nobody reads as running nothing and not throwing. webpack keeps what it runs; `pure_conversions: true` drops it.",
		[
			"oxc minifier: ecmascript/is_int32_or_uint32.rs:binary_tests:555ee678",
			"oxc minifier: ecmascript/is_int32_or_uint32.rs:binary_tests:cf3a7dde",
			"oxc minifier: ecmascript/is_literal_value.rs:test_binary_expressions:216308f1",
			"oxc minifier: ecmascript/is_literal_value.rs:test_object_expression:05b49065",
			"oxc minifier: ecmascript/is_literal_value.rs:test_object_expression:13044955",
			"oxc minifier: ecmascript/is_literal_value.rs:test_object_expression:51da7b94",
			"oxc minifier: ecmascript/is_literal_value.rs:test_object_expression:5ec38236",
			"oxc minifier: ecmascript/is_literal_value.rs:test_object_expression:6245c67a",
			"oxc minifier: ecmascript/is_literal_value.rs:test_object_expression:63586de6",
			"oxc minifier: ecmascript/is_literal_value.rs:test_object_expression:84d193db",
			"oxc minifier: ecmascript/is_literal_value.rs:test_object_expression:d0175904",
			"oxc minifier: ecmascript/is_literal_value.rs:test_object_expression:d0fc36d8",
			"oxc minifier: ecmascript/is_literal_value.rs:test_object_expression:d354a195",
			"oxc minifier: ecmascript/is_literal_value.rs:test_object_expression:d66aa9ac",
			"oxc minifier: ecmascript/is_literal_value.rs:test_object_expression:ddf6ed3b",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:156dadf3",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:1858505e",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:1d67a2fc",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:323a29dd",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:369df498",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:394a686b",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:3badf815",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:5090748d",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:6175be91",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:647ab395",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:6b2ace17",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:70ba3034",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:a492ec49",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:b6119d66",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:ba8be61a",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:be3eb537",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:cabc043b",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:d1979e21",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:d4988615",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:efc0b045",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_binary_expressions:322c59dc",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_binary_expressions:39cbe30b",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_binary_expressions:6707edcf",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_binary_expressions:7e88047a",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_binary_expressions:815d85c1",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_binary_expressions:9208254b",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_binary_expressions:94cacb1f",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_binary_expressions:aaaa534d",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_binary_expressions:b09fd6d1",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_binary_expressions:f8f69924",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_class_expression:3d0fe40c",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_class_expression:8bf3ec35",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_class_expression:c151d708",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_class_expression:dc49b3e8",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_class_expression:ed6fc98f",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_object_expression:0305b689",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_object_expression:2167a589",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_object_expression:3bc6d2f7",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_object_expression:7901b942",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_object_expression:b0efbec1",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_object_expression:e664ee5a",
			"oxc minifier: ecmascript/value_type.rs:binary_tests:2161f55e",
			"oxc minifier: ecmascript/value_type.rs:binary_tests:555ee678",
			"oxc minifier: ecmascript/value_type.rs:binary_tests:cf3a7dde",
			"oxc minifier: mangler/property_mangler.rs:quoted_behavior_is_per_occurrence:342cdf0c",
			"oxc minifier: peephole/dead_code_elimination.rs:keeps_numeric_identities:ef934d94",
			"oxc minifier: peephole/esbuild.rs:js_parser_test:91bc3c40",
			"oxc minifier: peephole/esbuild.rs:js_parser_test:c510d843",
			"oxc minifier: peephole/esbuild.rs:test_remove_dead_expr:00ce97ec",
			"oxc minifier: peephole/esbuild.rs:test_remove_dead_expr:7e88047a",
			"oxc minifier: peephole/esbuild.rs:test_remove_dead_expr:9208254b",
			"oxc minifier: peephole/esbuild.rs:test_remove_dead_expr:9efdba42",
			"oxc minifier: peephole/esbuild.rs:test_remove_dead_expr:b547ada5",
			"oxc minifier: peephole/esbuild.rs:test_remove_dead_expr:e237026e",
			"oxc minifier: peephole/esbuild.rs:test_remove_dead_expr:ed484119",
			"oxc minifier: peephole/esbuild.rs:test_remove_dead_expr:f215918a",
			"oxc minifier: peephole/esbuild.rs:test_remove_dead_expr:fd03a3b9",
			"oxc minifier: peephole/inline.rs:inline_iife_arguments_preserves_side_effects:a1755f63",
			"oxc minifier: peephole/manual_pure_functions.rs:relational:b7ef1faa",
			"oxc minifier: peephole/minimize_statements.rs:test_handle_switch_statement:b9fdf90f",
			"oxc minifier: peephole/minimize_switch_statements.rs:test_fold_switch_with_default_to_if:424cfbb5",
			"oxc minifier: peephole/obscure_edge_cases.rs:test_mathematical_expression_edge_cases:cdc6a5ea",
			"oxc minifier: peephole/obscure_edge_cases.rs:test_mathematical_expression_edge_cases:e7cb440a",
			"oxc minifier: peephole/remove_dead_code.rs:test_fold_block:737815d1",
			"oxc minifier: peephole/remove_unused_declaration.rs:remove_unused_class_identifier_heritage_under_assumptions:f76f0549",
			"oxc minifier: peephole/remove_unused_expression.rs:remove_unused_class_expression:0afd5ce2",
			"oxc minifier: peephole/remove_unused_expression.rs:remove_unused_class_expression:2f9eb778",
			"oxc minifier: peephole/remove_unused_expression.rs:remove_unused_class_expression:466a2c39",
			"oxc minifier: peephole/remove_unused_expression.rs:remove_unused_class_expression:70ad205b",
			"oxc minifier: peephole/remove_unused_expression.rs:remove_unused_class_expression:73a182af",
			"oxc minifier: peephole/remove_unused_expression.rs:remove_unused_class_expression:78c9bc9b",
			"oxc minifier: peephole/remove_unused_expression.rs:remove_unused_class_expression:8aac6e9f",
			"oxc minifier: peephole/remove_unused_expression.rs:remove_unused_class_expression:e35a5f70",
			"oxc minifier: peephole/remove_unused_expression.rs:test_fold_binary_expression:1e74211c",
			"oxc minifier: peephole/remove_unused_expression.rs:test_fold_binary_expression:22c4b3b4",
			"oxc minifier: peephole/remove_unused_expression.rs:test_fold_binary_expression:308ef147",
			"oxc minifier: peephole/remove_unused_expression.rs:test_fold_binary_expression:4fa0b744",
			"oxc minifier: peephole/remove_unused_expression.rs:test_fold_binary_expression:84b30fc1",
			"oxc minifier: peephole/remove_unused_expression.rs:test_fold_binary_expression:d89c7139",
			"oxc minifier: peephole/remove_unused_expression.rs:test_fold_binary_expression:ffca1351",
			"oxc minifier: peephole/remove_unused_expression.rs:test_object_literal:3599d002",
			"oxc minifier: peephole/remove_unused_expression.rs:test_object_literal:50888659",
			"oxc minifier: peephole/remove_unused_expression.rs:test_object_literal:6f661615",
			"oxc minifier: peephole/remove_unused_expression.rs:test_remove_unused_this:1fd47091",
			"swc exec: terser_reduce_vars_iife_new",
			"swc exec: terser_reduce_vars_side_effects_assign",
			"swc minifier: fixture/issues/11730_class_expr/input.js",
			"swc minifier: fixture/issues/6422/3/input.js",
			"swc minifier: fixture/issues/cycle-1/input.js",
			"swc minifier: fixture/issues/cycle-2/input.js",
			"swc minifier: fixture/simple/sequences/.0001/input.js",
			"terser compress: collapse_vars/optional_chain_call_prop_side_effect",
			"terser compress: drop-unused/unused_class_which_extends_might_throw",
			"terser compress: drop-unused/unused_class_which_might_throw_2",
			"terser compress: drop-unused/unused_class_which_might_throw_3",
			"terser compress: drop-unused/unused_class_which_might_throw_4",
			"terser compress: harmony/class_extends",
			"terser compress: harmony/class_extends_regex",
			"terser compress: issue-143/transformation_sort_order_equal",
			"terser compress: issue-143/transformation_sort_order_greater_or_equal",
			"terser compress: issue-143/transformation_sort_order_lesser_or_equal",
			"terser compress: issue-143/transformation_sort_order_unequal",
			"terser compress: lhs_constants/lhs_constants",
			"terser compress: object/prop_arrows_to_concise_method_various",
			"terser compress: object/prop_func_to_concise_method_various",
			"terser compress: pure_funcs/relational",
			"terser compress: reduce_vars/iife_new",
			"terser compress: reduce_vars/side_effects_assign"
		]
	],
	[
		"OXC_SMALLER",
		'oxc prints `typeof a === "undefined"` as `a === void 0`, which differs for `document.all`. webpack keeps it; `typeofs: true` shortens it.',
		[
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_typeof_guard_patterns:3742b50e",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_typeof_guard_patterns:6211b53e",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_typeof_guard_patterns:71b597ef",
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_is_typeof_equals_undefined_resolved:145c5325",
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_is_typeof_equals_undefined_resolved:20042079",
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_is_typeof_equals_undefined_resolved:25a638c5",
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_is_typeof_equals_undefined_resolved:2b4b89ac",
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_is_typeof_equals_undefined_resolved:2b8c385b",
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_is_typeof_equals_undefined_resolved:4158198f",
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_is_typeof_equals_undefined_resolved:450bd79b",
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_is_typeof_equals_undefined_resolved:4f84b056",
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_is_typeof_equals_undefined_resolved:701f52bc",
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_is_typeof_equals_undefined_resolved:8e12edfd",
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_is_typeof_equals_undefined_resolved:9c3cf594",
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_is_typeof_equals_undefined_resolved:a7d0b0be",
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_is_typeof_equals_undefined_resolved:e64256ab",
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_is_typeof_equals_undefined_resolved:eaa7f3ac",
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_is_typeof_equals_undefined_resolved:eb31c303",
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_is_typeof_equals_undefined_resolved:f8765d10",
			"swc minifier: fixture/projects/angular/1/input.js",
			"swc minifier: fixture/projects/jquery/.17/input.js"
		]
	],
	[
		"SWC_SMALLER",
		"swc takes a conversion, a class's heritage or a read in the dead zone nobody reads as running nothing and not throwing. webpack keeps what it runs; `pure_conversions: true` drops it.",
		[
			"swc minifier: fixture/issues/11730_class_expr/input.js",
			"swc minifier: fixture/issues/12186/nested-bitwise/input.js",
			"swc minifier: fixture/member_expr/undetermined_prop/input.js",
			"swc minifier: fixture/pr/11814_class_effect_order/input.js",
			"terser compress: class-properties/class_expression_properties_side_effects",
			"terser compress: conditionals/ifs_3_should_warn",
			"terser compress: dead-code/dead_code_constant_boolean_should_warn_more",
			"terser compress: dead-code/dead_code_constant_boolean_should_warn_more_strict",
			"terser compress: loops/issue_2740_4",
			"terser compress: object/computed_property_names_side_effects",
			"terser compress: object/prop_arrows_to_concise_method_various",
			"terser compress: reduce_vars/side_effects_assign"
		]
	],
	[
		"SWC_SMALLER",
		'swc prints `typeof a === "undefined"` as `a === void 0`, which differs for `document.all`. webpack keeps it; `typeofs: true` shortens it.',
		[
			"swc minifier: fixture/projects/angular/1/input.js",
			"swc minifier: fixture/projects/jquery/.17/input.js"
		]
	],
	[
		"SWC_SMALLER",
		"swc moves a local's value past the conversions of what is read before it, which a `valueOf` may see; oxc keeps them in order too.",
		["swc minifier: fixture/issues/moment/1/input.js"]
	],
	[
		"SWC_SMALLER",
		"swc spreads a function called in the middle of an expression into a sequence, its `var` in the function around; oxc keeps the call too.",
		["swc minifier: fixture/issues/2558/1/input.js"]
	],
	[
		"SWC_SMALLER",
		"webpack prints 465 bytes less. The names it gives repeat less than swc's.",
		["swc minifier: fixture/next/feedback-3/579-dcac359116b2707c/input.js"]
	],
	[
		"SWC_SMALLER",
		"The same length: swc writes a constant first in a comparison, webpack last, which is smaller in total over real files.",
		["swc minifier: fixture/projects/yui/13/input.js"]
	],
	[
		"OXC_SMALLER",
		"webpack prints 68 bytes less. The names it gives the longer code it leaves out of oxc's repeat less.",
		["swc minifier: benches-full/react.js"]
	],
	[
		"SWC_SMALLER",
		"The same length: swc declares `a` before the array and ends statements with `;` where webpack joins them with `,`.",
		["swc minifier: fixture/issues/8119/input.js"]
	],
	[
		"SWC_SMALLER",
		"webpack keeps each function under the license comment before it. Printed without comments its output is smaller.",
		["swc minifier: fixture/issues/firebase/dist/1/input.js"]
	],
	[
		"OXC_SMALLER",
		"webpack keeps each function under the license comment before it. Printed without comments its output is smaller.",
		["swc minifier: fixture/issues/firebase/dist/1/input.js"]
	],
	[
		"SWC_SMALLER",
		"`export default(function(){})` keeps its parentheses: without them a module cycle reads the function before the module runs.",
		["swc minifier: fixture/next/cryptojs/input.js"]
	],
	[
		"SWC_SMALLER",
		"Another script, or a setter or getter the script runs, can set a script global to a function that reads arguments. swc drops the arguments its declaration does not take.",
		[
			"swc minifier: fixture/issues/11645/control-known-arity-drop/input.js",
			"swc minifier: fixture/issues/11684/identifier-reduce-vars-only/input.js",
			"swc minifier: fixture/issues/11684/identifier-unused-only/input.js",
			"swc minifier: fixture/issues/12212/safe-unused-rest/input.js"
		]
	],
	[
		"SWC_SMALLER",
		"swc splits a constant object into variables where its members are called: `React.createElement(x)` hands an imported function the object as `this`, which the split takes away.",
		[
			"swc minifier: fixture/projects/wmr/archive-1/chunks/.compat.2f7d9500/input.js"
		]
	],
	[
		"SWC_SMALLER",
		"An unused derived class still checks that its heritage is a constructor or null. A bare call to sideEffectWith accepts a number and can run a second call the source never reaches.",
		[
			"swc minifier: fixture/issues/cycle-1/input.js",
			"swc minifier: fixture/issues/cycle-2/input.js"
		]
	],
	[
		"SWC_SMALLER",
		"Reading index 1 of a one-element array can invoke a getter on Array.prototype. Replacing the read with undefined skips the getter.",
		["swc minifier: fixture/pr/6169/1/input.js"]
	],
	[
		"SWC_SMALLER",
		"Reading the x property of a string can invoke a getter on String.prototype. Its result decides whether the function logs the string.",
		["terser compress: block-scope/issue_334"]
	],
	[
		"SWC_SMALLER",
		"swc writes a function at its call by binding each argument to a `var` first, `var option;…(option={…})`, which measured bigger once gzipped across the bundles and closed no case; webpack keeps the call",
		[
			"swc minifier: fixture/issues/6279/2/input.js",
			"swc minifier: fixture/issues/9468/input.js",
			"swc minifier: full/issues/8288/input.js",
			"swc minifier: full/vercel/ms/1/input.js",
			"terser compress: collapse_vars/issue_2436_8"
		]
	],
	[
		"SWC_SMALLER",
		"swc moves a function read once into the loop calling it, which makes the function anew each turn; webpack keeps the function outside unless it can eliminate the call without recreating the function",
		["terser compress: functions/issue_2476"]
	],
	[
		"SWC_SMALLER",
		"swc prints an immediately called function's `let` bare at the top of a script, where it binds in the global lexical scope every script shares and a later script declaring the name throws; webpack keeps the function's statements in braces",
		["swc minifier: fixture/issues/12669/setter-default/input.js"]
	],
	[
		"SWC_SMALLER",
		"The source reads lineNumber before converting the result of replace to a string. Inlining both reads into the concatenation lets that conversion run before the getter.",
		["swc minifier: fixture/projects/react/12/input.js"]
	],
	[
		"SWC_SMALLER",
		"A script global can have a setter and getter. Reading the switch case can yield a different value from the initializer.",
		["terser compress: issue-1750/case_2"]
	],
	[
		"OXC_SMALLER",
		"Math.random can replace alert before the selected branch reads it. Factoring the call reads alert first.",
		[
			"oxc minifier: peephole/minimize_conditions.rs:test_dont_remove_duplicate_statements_without_normalization:aba12567"
		]
	],
	[
		"OXC_SMALLER",
		"The unreachable Annex B block function still creates a var binding. Without it the call throws ReferenceError instead of TypeError in a fresh script.",
		["oxc minifier: peephole/esbuild.rs:test_remove_dead_expr_other:d7a1df5d"]
	],
	[
		"SWC_SMALLER",
		"A default function declaration initializes the export before evaluation. A cyclic importer can observe the original expression export in its temporal dead zone.",
		[
			"swc minifier: fixture/projects/wmr/archive-1/chunks/alias-outside.6e8773c7/input.js",
			"swc minifier: fixture/projects/wmr/archive-1/chunks/index.5a544c41/input.js",
			"swc minifier: fixture/projects/wmr/archive-1/chunks/index.ddc4110d/input.js"
		]
	],
	[
		"SWC_SMALLER",
		"A default function declaration changes the observable name of the printed function expression to default.",
		[
			"swc minifier: fixture/issues/8465/input.js",
			"swc minifier: full/helpers/1/input.js"
		]
	],
	[
		"SWC_SMALLER",
		"The anonymous class changes the observable constructor name. Keeping the class name in the rival spelling still leaves a gzip gap.",
		[
			"swc minifier: fixture/projects/wmr/archive-1/chunks/class-fields.43d5f69c/input.js"
		]
	],
	[
		"OXC_SMALLER",
		"deflate's header: the program is no longer raw, yet gzips 1 to 3 bytes bigger, as the Huffman codes deflate writes for a small program cost more or less with which characters it holds (an operand's side, `let` or `const`, `NaN` or `0/0`, a backtick or a quote); measured corpus-wide, no fixed spelling rule wins, each one making about as many programs bigger as smaller",
		[
			"oxc minifier: peephole/inline_single_use_variable.rs:test_inline_read_before_await_tdz:d6562713",
			"terser compress: reduce_vars/var_assign_5"
		]
	],
	[
		"SWC_SMALLER",
		"swc runs a transform the case's own options leave off (`evaluate`, `side_effects`, `unused`, `inline` levels, `keep_fargs`, `if_return`, the target `ecma`, or any when the case sets none), so the gap is the options, not a missing transform",
		[
			"swc minifier: fixture/issues/12226/input.js",
			"terser compress: collapse_vars/collapse_vars_self_reference",
			"terser compress: conditionals/issue_1645_1",
			"terser compress: functions/issue_1841_2",
			"terser compress: functions/issue_2620_1",
			"terser compress: functions/issue_2620_4",
			"terser compress: issue-1609/chained_evaluation_2",
			"terser compress: issue-1656/f7",
			"terser compress: issue-2001/export_class_2",
			"terser compress: issue-2001/export_default_class_2",
			"terser compress: issue-2001/export_default_func_2",
			"terser compress: issue-2001/export_func_2",
			"terser compress: reduce_vars/var_assign_5"
		]
	],
	[
		"SWC_SMALLER",
		"deflate's header: the program is no longer raw, yet gzips 1 to 3 bytes bigger, as the Huffman codes deflate writes for a small program cost more or less with which characters it holds (an operand's side, `let` or `const`, `NaN` or `0/0`); measured corpus-wide, no fixed spelling rule wins, each one making about as many programs bigger as smaller",
		[
			"terser compress: async/async_function_declaration",
			"terser compress: drop-unused/issue_3192",
			"swc minifier: fixture/issues/9238/input.js",
			"swc minifier: fixture/issues/stylis/1/input.js",
			"terser compress: collapse_vars/issue_2858",
			"swc minifier: fixture/issues/7634/1/input.js"
		]
	],
	[
		"SWC_SMALLER",
		"A getter on console.log can read the script global the assignment sets. Moving the assignment into the call reads console.log first.",
		[
			"terser compress: sequences/lift_sequences_2",
			"terser compress: sequences/lift_sequences_5"
		]
	],
	[
		"SWC_SMALLER",
		"leak() can replace console.log before the call reads it. Moving the assignment into the call reads console.log first.",
		["terser compress: sequences/lift_sequences_6"]
	],
	[
		"SWC_SMALLER",
		"The moved call, construction or getter can replace the global function it is passed to. Moving it into the arguments reads that function first.",
		[
			"swc minifier: fixture/issues/5846/input.js",
			"swc minifier: fixture/issues/6049/1/input.js",
			"swc minifier: fixture/issues/8643/input.js",
			"swc minifier: fixture/projects/react/11/input.js",
			"swc minifier: fixture/reduced/3/input.js"
		]
	],
	[
		"SWC_SMALLER",
		"Concatenating converts the call's result, which can run its toString before this._dsnObject is read. Folding both declarations reads the member after that conversion.",
		["swc minifier: fixture/issues/5693/input.js"]
	],
	[
		"OXC_SMALLER",
		"Inside with (x), undefined can read x.undefined. The rival prints void 0 there.",
		["oxc minifier: peephole/esbuild.rs:js_parser_test:1a1f3881"]
	],
	[
		"OXC_SMALLER",
		"window can be absent or expose a different Object through a getter. Bypassing the lookup changes behavior.",
		[
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_literal_object_constructors:3b2111d9",
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_literal_object_constructors:0450771d",
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_literal_object_constructors:6ef0e0fe",
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_literal_object_constructors:de00fe20",
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_literal_object_constructors:faa2a526"
		]
	],
	[
		"OXC_SMALLER",
		"The first concat can read Symbol.isConcatSpreadable and change the next argument. Merging calls reads that argument too early.",
		[
			"oxc minifier: peephole/replace_known_methods.rs:test_fold_concat_chaining:a3b8a6ac",
			"oxc minifier: peephole/replace_known_methods.rs:test_fold_concat_chaining:c353c716",
			"oxc minifier: peephole/replace_known_methods.rs:test_fold_concat_chaining:fa28ffb8"
		]
	],
	[
		"OXC_SMALLER",
		"AggregateError consumes the iterable even when the error is unused. A custom iterator can run user code.",
		[
			"oxc minifier: peephole/normalize.rs:pure_constructors:19674926",
			"oxc minifier: peephole/normalize.rs:pure_constructors:b1b6b588"
		]
	],
	[
		"OXC_SMALLER",
		"The with object can inherit a setter for foo from Number.prototype. Removing the assignment skips that setter.",
		[
			"terser compress: issue-1105/compress_with_with_in_other_scope",
			"terser compress: issue-1105/with_in_function_scope"
		]
	],
	[
		"OXC_SMALLER",
		"A cyclic importer can call f before the exported var initializer runs. The undefined flag selects the other branch.",
		[
			"oxc minifier: peephole/inline.rs:unconditional_var_declarator_positions_still_inline:bf87dce3"
		]
	],
	[
		"OXC_SMALLER",
		"A getter for a global such as Promise can throw. Dropping those reads skips the catch block.",
		["terser compress: pure_globals/globals_whose_access_is_pure"]
	],
	[
		"OXC_SMALLER",
		"An empty object can inherit a setter for x. Dropping the assignment skips that setter.",
		[
			"oxc minifier: peephole/remove_unused_expression.rs:remove_unused_assignment_expression:daa71f8e"
		]
	],
	[
		"OXC_SMALLER",
		"Destructuring opens and closes the arguments iterator. A return method on the iterator prototype can run even for an empty pattern.",
		[
			"oxc minifier: peephole/remove_unused_declaration.rs:remove_unused_variable_declaration:0eed9e73"
		]
	],
	[
		"OXC_SMALLER",
		"Entering case 1 skips the declaration in case 2. Reading the uninitialized binding throws instead of returning 1.",
		[
			"oxc minifier: peephole/minimize_switch_statements.rs:test_drop_unreachable_switch_cases_tdz_in_case:b7c87873"
		]
	],
	[
		"OXC_SMALLER",
		"If the sum is a BigInt, Math.pow throws before converting the exponent. Unary plus on the exponent can run user code first.",
		[
			"oxc minifier: peephole/replace_known_methods.rs:test_fold_math_functions_pow:7f63fa9b"
		]
	],
	[
		"OXC_SMALLER",
		"Iterating arguments can invoke a custom iterator. Reading the binding alone cannot reproduce those effects.",
		[
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_array_expression:2e79a050"
		]
	],
	[
		"OXC_SMALLER",
		"Later scripts can assign transform and hook before calling the exposed functions. Folding both bindings to undefined disables those calls.",
		["swc minifier: fixture/issues/12643/runtime/input.js"]
	],
	[
		"OXC_SMALLER",
		"Math.pow converts the base first. Unary plus on the exponent runs its conversion before the base can change it.",
		[
			"oxc minifier: peephole/replace_known_methods.rs:test_fold_math_functions_pow:365c2ee7"
		]
	],
	[
		"OXC_SMALLER",
		"Reading the global log can run a getter that changes foo before the argument is read.",
		["oxc minifier: peephole/inline.rs:r:e43f16b0"]
	],
	[
		"OXC_SMALLER",
		"The line break makes name a separate global read. It can invoke a getter or throw.",
		["terser compress: typescript/typescript_disabled_interface"]
	],
	[
		"OXC_SMALLER",
		"The with object can supply LocalCtor. Renaming the constructor changes which property the call looks up.",
		["swc minifier: fixture/issues/11684/with-scope/input.js"]
	],
	[
		"OXC_SMALLER",
		"The with object can supply f. Renaming the assignment target to t changes which property receives the function.",
		[
			"swc minifier: fixture/issues/11645/with-parent-scope-nested-block/input.js"
		]
	],
	[
		"OXC_SMALLER",
		"The with object can supply the method slot. Renaming the binding looks up a different property.",
		[
			"oxc minifier: peephole/dead_code_elimination.rs:fold_optional_chain_on_undefined_var_binding:c86f6e8d"
		]
	],
	[
		"OXC_SMALLER",
		"document.all compares loosely equal to null. Optional chaining would still read its properties.",
		[
			"oxc minifier: peephole/minimize_conditional_expression.rs:minimize_conditional_exprs:20fe2370"
		]
	],
	[
		"SWC_SMALLER",
		"A console.log getter can observe the script binding. Moving the assignment into the argument delays the write.",
		[
			"swc minifier: fixture/issues/8718/4/input.js",
			"terser compress: functions/issue_2601_1",
			"terser compress: functions/issue_2620_2"
		]
	],
	[
		"SWC_SMALLER",
		"The bitwise result can be a BigInt. Combining it with the number zero throws, while returning it directly succeeds.",
		[
			"swc minifier: fixture/issues/10281/input.js",
			"swc minifier: fixture/issues/12186/signed-shift/input.js"
		]
	],
	[
		"SWC_SMALLER",
		"A getter on console.log can read the script global a. Moving the increment into the call reads console.log first.",
		["terser compress: issue-1639/issue_1639_3"]
	],
	[
		"SWC_SMALLER",
		"A getter on the script global pc can return a different value after its setter runs. Returning the assignment skips that read.",
		["terser compress: collapse_vars/issue_1631_1"]
	],
	[
		"SWC_SMALLER",
		"Adding the length values can invoke valueOf or throw on a Symbol. The two reads alone skip coercion.",
		["swc minifier: fixture/issues/5680/input.js"]
	],
	[
		"SWC_SMALLER",
		"An omitted argument can expose an inherited getter through the arguments object. The parameter would read as undefined.",
		["swc minifier: fixture/issues/12209/input.js"]
	],
	[
		"OXC_SMALLER",
		"webpack drops the strict function's unread `n=2`, printing 4 bytes shorter. The two sloppy functions keep the same `n=2,arguments[0]`, which the strict one repeated, so deflate codes 4 bytes more.",
		["swc minifier: fixture/issues/12209/input.js"]
	],
	[
		"SWC_SMALLER",
		"Both additions coerce a. Evaluating only the selected addition skips a possible valueOf call.",
		["terser compress: collapse_vars/conditional_2"]
	],
	[
		"SWC_SMALLER",
		"Both log calls update x and print a value. The rival drops the second call.",
		["terser compress: numbers/issue_1710"]
	],
	[
		"SWC_SMALLER",
		"Dropping slice skips a call to Array.prototype.slice, which can be replaced. The unsafe option is off.",
		["swc minifier: fixture/issues/7331/2/input.js"]
	],
	[
		"SWC_SMALLER",
		"EXTERNAL can replace the script global _inherits. Inlining the argument reads the old function before EXTERNAL runs.",
		["terser compress: reduce_vars/issue_308"]
	],
	[
		"SWC_SMALLER",
		"Engines can approximate sin, cos and pow differently. Folding them fixes the result to the build engine.",
		["terser compress: evaluate/issue_2207_1"]
	],
	[
		"SWC_SMALLER",
		"Moving the sign test past Math.abs reverses two conversions of t. Its valueOf can return different numbers.",
		["swc minifier: fixture/issues/react-countup/2/input.js"]
	],
	[
		"SWC_SMALLER",
		"Moving x + y past side_effect() delays observable valueOf calls.",
		["terser compress: collapse_vars/collapse_vars_array"]
	],
	[
		"SWC_SMALLER",
		"Reading h after the decrement can call a global getter again. Its result can also throw during comparison with zero.",
		["swc minifier: fixture/simple/sequences/.0001/input.js"]
	],
	[
		"SWC_SMALLER",
		"Reading x.y or coercing it can replace the global print before the call. Inlining reads print first.",
		["terser compress: collapse_vars/var_side_effects_2"]
	],
	[
		"SWC_SMALLER",
		"Subtracting a can run valueOf and change o.run. Inlining the subtraction reads the method too early.",
		["terser compress: collapse_vars/issue_2364_5"]
	],
	[
		"SWC_SMALLER",
		"The empty argument can inherit sidebarWidth or breakpoint. Converting those values to strings can run user code or throw.",
		["swc minifier: fixture/issues/vercel/007/input.js"]
	],
	[
		"SWC_SMALLER",
		"The global src can have a setter and a getter. The assignment result need not equal the next read.",
		["swc minifier: fixture/projects/yui/11/input.js"]
	],
	[
		"SWC_SMALLER",
		"The in and instanceof checks can trigger a proxy trap, invoke Symbol.hasInstance or throw on an invalid operand.",
		["terser compress: pure_funcs/relational"]
	],
	[
		"SWC_SMALLER",
		"The local FOO shadows the configured global. Substituting the global value changes the first log from 0 to a string.",
		["terser compress: global_defs/mixed"]
	],
	[
		"SWC_SMALLER",
		"The property gives the function the name b. A custom valueOf can observe that name during addition.",
		["terser compress: evaluate/prop_function"]
	],
	[
		"SWC_SMALLER",
		"The router call or its property getters can change the live useProject import. Nesting the calls reads that import first.",
		["swc minifier: fixture/issues/react/hooks/1/input.js"]
	],
	[
		"SWC_SMALLER",
		"The script declares ENV as 3 and writes DEBUG. Replacing both reads from global_defs passes 10 and 0 to f instead of 30 and 3.",
		["terser compress: issue-208/mixed"]
	],
	[
		"SWC_SMALLER",
		"With two BigInt operands the shift succeeds, but combining the count with numeric zero throws.",
		["terser compress: pure_funcs/assign"]
	],
	[
		"OXC_SMALLER",
		"Object.hasOwn can be missing or replaced. Dropping the call can hide a TypeError or user code.",
		[
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_proxy_sensitive_object_methods:7e4b6bf9"
		]
	],
	[
		"OXC_SMALLER",
		"The target can lack URL.canParse. Dropping the call hides the TypeError.",
		[
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_throwing_global_calls:2ecf7f15"
		]
	],
	[
		"SWC_SMALLER",
		"drop_console removes logging calls. Dropping a custom capture call on console.error also loses its effects or a TypeError.",
		[
			"swc minifier: fixture/issues/drop-console-computed/input.js",
			"swc minifier: fixture/issues/drop-console-value-refs/input.js"
		]
	],
	[
		"SWC_SMALLER",
		"Removing the braces requires Annex B support for a function declaration directly after if. Keeping the block avoids that syntax extension.",
		["swc minifier: fixture/issues/12565/if_plain_cons/input.js"]
	],
	[
		"SWC_SMALLER",
		"With compression defaults disabled, the printer preserves both instanceof statements even after a throwing in expression.",
		["terser compress: comparing/dont_change_in_or_instanceof_expressions"]
	],
	[
		"OXC_SMALLER",
		"Keeping braces around the inner if and changing local names costs 2 raw bytes but saves 2 gzip bytes.",
		[
			"oxc minifier: peephole/minimize_exit_points.rs:test_function_return_optimization:0fdbf8eb"
		]
	],
	[
		"OXC_SMALLER",
		"Using an arrow for read and negating the outer call saves 7 raw bytes but costs 3 gzip bytes here.",
		["swc minifier: fixture/issues/12669/object-method/input.js"]
	],
	[
		"SWC_SMALLER",
		"Keeping if statements costs 2 raw bytes but saves 1 gzip byte.",
		["terser compress: dead-code/throw_assignment"]
	],
	[
		"SWC_SMALLER",
		"Moving both functions before the variables saves 1 gzip byte at equal raw size.",
		["terser compress: collapse_vars/issue_1631_2"]
	],
	[
		"SWC_SMALLER",
		"The call can install getters on Array.prototype or Object.prototype. Replacing the missing properties with undefined skips those getters.",
		["swc minifier: fixture/member_expr/seq/input.js"]
	],
	[
		"SWC_SMALLER",
		"A match on bar skips the remaining case tests. Reading baz unconditionally can invoke a getter or throw before qux runs.",
		[
			"terser compress: switch/issue_441_1",
			"terser compress: switch/issue_441_2"
		]
	],
	[
		"SWC_SMALLER",
		"Evaluating the superclass alone skips the constructor check and the read of its prototype. Either can throw even when the class is unused.",
		["swc minifier: fixture/issues/11730/input.js"]
	],
	[
		"OXC_SMALLER",
		"The object in with can inherit a setter for foo. Dropping the initializer skips that setter.",
		[
			"terser compress: issue-1105/check_drop_unused_in_peer_function",
			"terser compress: issue-1105/with_using_existing_variable_outside_scope"
		]
	],
	[
		"SWC_SMALLER",
		"Adding b to c can call valueOf on b. Reading c alone skips that call and the subsequent read of a.",
		["terser compress: drop-unused/global_var"]
	],
	[
		"SWC_SMALLER",
		"The discarded shift and decrement still coerce their operands. Passing a Symbol to f3 must throw.",
		["terser compress: drop-unused/issue_2226_1"]
	],
	[
		"SWC_SMALLER",
		"Marking foo as pure says nothing about coercion of its result. Subtracting the result of bar can still invoke valueOf.",
		["terser compress: pure_funcs/arithmetic"]
	],
	[
		"SWC_SMALLER",
		"The pure Math.floor call still evaluates c divided by b. Reading c alone skips conversion of b and can lose a TypeError.",
		["terser compress: pure_funcs/array"]
	],
	[
		"SWC_SMALLER",
		"With two BigInt arguments the addition succeeds, then XOR with a string throws. Testing the sum alone skips that error.",
		["terser compress: sequences/side_effects_cascade_3"]
	],
	[
		"SWC_SMALLER",
		"The last addition can invoke valueOf or throw if foo returns a Symbol. Calling foo alone skips that conversion.",
		["terser compress: typeof/typeof_in_boolean_context"]
	],
	[
		"SWC_SMALLER",
		"The wrapper captures the imported functions and supplies their receiver. Calling the imports directly changes this and reads the current bindings.",
		["swc minifier: fixture/next/66378/input.js"]
	],
	[
		"SWC_SMALLER",
		"The var declaration can shadow NaN inside a script wrapper. Its value then starts as undefined, so calling toString throws.",
		[
			"terser compress: issue-597/beautify_off_1",
			"terser compress: issue-597/beautify_on_1"
		]
	],
	[
		"SWC_SMALLER",
		"The empty object can inherit bar from Object.prototype. Replacing the read with undefined always throws before the optional call.",
		["swc minifier: fixture/member_expr/callee/input.js"]
	],
	[
		"SWC_SMALLER",
		"Moving a function declaration ahead of the strict directive makes the fallback return the global object. In strict mode it returns undefined.",
		["swc minifier: fixture/issues/8284/input.js"]
	],
	[
		"SWC_SMALLER",
		"A getter for console.log can install a getter on the script binding indexed before the comparison. If indexed[0] returns 1 and then the string 1, strict equality returns false and loose equality returns true.",
		["swc minifier: fixture/issues/12307/input.js"]
	],
	[
		"OXC_SMALLER",
		"The asm.js body keeps the double initializer 0.0 and separate integer coercions. Rewriting them like the ordinary function makes the two bodies compress better together.",
		["terser compress: asm/asm_mixed"]
	],
	[
		"OXC_SMALLER",
		"Webpack preserves the scope of direct eval even for an empty string. Removing the arrow would move that call into module scope.",
		["swc minifier: fixture/pr/11987/input.js"]
	],
	[
		"SWC_SMALLER",
		"Function.prototype.toString includes the function source as printed, including whitespace. Returning a fixed string bypasses that read.",
		["terser compress: evaluate/issue_2919"]
	],
	[
		"SWC_SMALLER",
		"Reading a bound console method exposes its name and whether it is constructible. Replacing it with a bound arrow changes those properties.",
		["swc minifier: fixture/issues/drop-console-es2015/input.js"]
	],
	[
		"SWC_SMALLER",
		"A global setter can ignore the assignment. Reading the binding afterward invokes its getter and can return a different value.",
		[
			"terser compress: collapse_vars/cascade_forin",
			"swc minifier: fixture/issues/12587/top-level/input.js"
		]
	],
	[
		"SWC_SMALLER",
		"Both outputs use 475 raw bytes. SWC moves the top-level let earlier and joins calls across a function declaration, saving 3 gzip bytes (197 vs. 200). Moving the let can shorten its temporal dead zone across calls.",
		["swc minifier: fixture/issues/12192/input.js"]
	],
	[
		"SWC_SMALLER",
		"A getter for console.log can re-enter the arrow after it writes y and before its argument reads y. SWC reads the outer argument and prints A1 where the source prints A2.",
		["terser compress: harmony/issue_2874_3"]
	],
	[
		"SWC_SMALLER",
		"A global setter can ignore the assignment to a and its getter can return an object. Removing --b then skips the object's valueOf call.",
		["terser compress: drop-unused/issue_2768"]
	],
	[
		"SWC_SMALLER",
		"A getter for console.log can reenter the returned function. The rival reads console.log before incrementing walkingIndex, so reentry observes a different index.",
		["swc minifier: fixture/issues/5910/1/input.js"]
	],
	[
		"SWC_SMALLER",
		"webpack prints the call of a function returning nothing as `void(n--&&h())`, 9 bytes shorter than swc's `function(){n--&&h()}()`. The `function` it drops repeated the one `function h` keeps, so deflate codes 1 byte more.",
		["terser compress: reduce_vars/issue_3140_5"]
	],
	[
		"OXC_SMALLER",
		"Adding a number to an object literal calls the `valueOf` and `toString` it inherits, which a program can replace. The folded text ignores them.",
		[
			"swc exec: terser_evaluate_unsafe_float_key_complex",
			"terser compress: evaluate/unsafe_float_key_complex"
		]
	],
	[
		"OXC_SMALLER",
		"webpack prints `f0`'s array as `[][1]=2`, 8 bytes shorter. The `var e=[` it drops repeated the ones `f1` and `f2` keep, so deflate codes 1 or 2 bytes more.",
		["terser compress: reduce_vars/unsafe_evaluate_array_1"]
	]
];
/** @type {{ OXC_SMALLER: Record<string, string>, SWC_SMALLER: Record<string, string> }} */
const RIVAL_SMALLER_BY_DESIGN = { OXC_SMALLER: {}, SWC_SMALLER: {} };
for (const [table, reason, sources] of BY_DESIGN) {
	for (const source of sources) RIVAL_SMALLER_BY_DESIGN[table][source] = reason;
}

module.exports = RIVAL_SMALLER_BY_DESIGN;
