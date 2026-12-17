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
		'A direct eval can assign a global: eval("Error=…") in any sloppy function replaces Error. Where the program holds one, new Error keeps its new, as the minifier does not read what an eval string runs.',
		["swc minifier: fixture/issues/12187/input.js"]
	],
	[
		"SWC_SMALLER",
		'A direct eval can assign a global: eval("Error=…") in any sloppy function replaces Error. Where the program holds one, new Error keeps its new, as the minifier does not read what an eval string runs. arguments.length!==2 stays strict, as reading an unwritten arguments.length as a number measured 2 bytes bigger gzipped on the 21 bundles.',
		["swc minifier: fixture/issues/12187/input.js"]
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
		"OXC_SMALLER",
		"Combining the additions reads b and converts its value before converting a. The source converts a before reading b.",
		["oxc minifier: peephole/esbuild.rs:test_remove_dead_expr:145b43a1"]
	],
	[
		"OXC_SMALLER",
		"A getter for console can throw and enter the catch block, where x() runs and its result converts. Dropping the read and the initializer skips both.",
		["terser compress: drop-unused/issue_1715_3"]
	],
	[
		"SWC_SMALLER",
		"swc writes a function at its call by binding each argument to a `var` first, `var option;…(option={…})`, which measured bigger once gzipped across the bundles and closed no case; webpack keeps the call",
		[
			"swc minifier: fixture/issues/6279/1/input.js",
			"swc minifier: fixture/issues/6279/2/input.js",
			"swc minifier: fixture/issues/7004/input.js",
			"swc minifier: fixture/issues/9468/input.js",
			"swc minifier: fixture/issues/emotion/react/2/input.js",
			"swc minifier: fixture/projects/react/10/input.js",
			"swc minifier: fixture/projects/react/12/input.js",
			"swc minifier: fixture/projects/react/7/input.js",
			"swc minifier: full/issues/8288/input.js",
			"swc minifier: full/vercel/ms/1/input.js",
			"terser compress: collapse_vars/issue_2436_4",
			"terser compress: collapse_vars/issue_2436_8"
		]
	],
	[
		"SWC_SMALLER",
		"swc moves a function read once into the loop calling it, which makes the function anew each turn; webpack moves one into a loop only where its call passes nothing and prints as the value it returns",
		[
			"swc minifier: fixture/issues/10807/input.js",
			"swc minifier: fixture/issues/12128/input.js",
			"terser compress: functions/issue_2476",
			"terser compress: functions/issue_2663_1",
			"terser compress: functions/issue_2663_3",
			"terser compress: issue-t120/issue_t120_1",
			"terser compress: issue-t120/issue_t120_2"
		]
	],
	[
		"SWC_SMALLER",
		"swc binds an argument its function reads in a nested call with `var a;a=t(8249)`, which measured bigger once gzipped across the bundles, and prints `export default (function(){})` as a declaration, which is hoisted and so callable earlier from an import cycle",
		["swc minifier: fixture/next/cryptojs/input.js"]
	],
	[
		"SWC_SMALLER",
		"swc prints an immediately called function's `let` bare at the top of a script, where it binds in the global lexical scope every script shares and a later script declaring the name throws; webpack keeps the function's statements in braces",
		["swc minifier: fixture/issues/12669/setter-default/input.js"]
	],
	[
		"SWC_SMALLER",
		"swc prints a function called in place as its statements where the call passes values its parameters substitute and the body runs more than two statements; webpack keeps the call there, as renaming those statements measured bigger once gzipped",
		["swc minifier: fixture/issues/6751/1/input.js"]
	],
	[
		"OXC_SMALLER",
		"Subtracting zero from an unknown BigInt throws a different TypeError message from unary plus; webpack preserves the original conversion error.",
		[
			"oxc minifier: ecmascript/is_literal_value.rs:test_binary_expressions:216308f1"
		]
	],
	[
		"OXC_SMALLER",
		"Math.pow coerces the imported base before the exponent. Applying unary plus to the exponent first reverses observable valueOf calls.",
		["swc minifier: fixture/issues/d3-color/1/input.js"]
	],
	[
		"SWC_SMALLER",
		"Reading Browser.version can replace the global setEngine before the branch calls it. Factoring the call reads the old function.",
		["swc minifier: fixture/projects/mootools/8/input.js"]
	],
	[
		"SWC_SMALLER",
		"Both forms use 600 bytes. Changing the local names reverses the one-byte gzip difference between the two placements of return and the string literal.",
		["swc minifier: fixture/projects/jquery/15/input.js"]
	],
	[
		"SWC_SMALLER",
		"Both forms use 389 bytes. Moving the assignment into the test saves one gzip byte. Renaming the locals reverses that advantage.",
		["swc minifier: fixture/projects/backbone/17/input.js"]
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
			"terser compress: numbers/unary_binary_parenthesis",
			"swc minifier: fixture/issues/framer-motion/1/input.js",
			"swc minifier: fixture/issues/12298/input.js",
			"terser compress: issue-597/beautify_off_1",
			"terser compress: issue-597/beautify_on_1",
			"terser compress: harmony/array_literal_with_spread_3b",
			"oxc minifier: peephole/replace_known_methods.rs:string_concat_chains_preserve_call_boundaries:328a30bb",
			"terser compress: collapse_vars/collapse_vars_if",
			"terser compress: functions/hoist_funs",
			"terser compress: harmony/issue_t80",
			"terser compress: reduce_vars/var_assign_5",
			"swc minifier: fixture/issues/8161/input.js",
			"swc minifier: fixture/issues/9238/input.js",
			"swc minifier: fixture/next/30498/1/input.js",
			"swc minifier: fixture/projects/react/12/input.js",
			"swc minifier: full/next-30498/1/input.js",
			"swc minifier: mangle/issue-9542/input.js",
			"swc minifier: pass-1/seq/1/input.js",
			"swc exec: terser_reduce_vars_shorthand_proto_null",
			"swc exec: terser_harmony_issue_t80",
			"oxc minifier: peephole/dead_code_elimination.rs:does_not_duplicate_large_tracked_strings_when_folding_addition:edc599d8",
			"oxc minifier: peephole/fold_constants.rs:test_does_not_duplicate_large_tracked_strings_when_folding_addition:edc599d8",
			"oxc minifier: peephole/minimize_conditions.rs:test_combine_ifs2:a65c42db",
			"oxc minifier: peephole/obscure_edge_cases.rs:test_esm_minification_edge_cases:f254c905",
			"oxc minifier: peephole/obscure_edge_cases.rs:test_advanced_esm_patterns:0ddaacbd",
			"oxc minifier: peephole/obscure_edge_cases.rs:test_advanced_esm_patterns:1e4702f5",
			"swc minifier: fixture/issues/string-from-char-code-uint16/input.js",
			"terser compress: issue-368/collapse",
			"oxc minifier: peephole/inline_single_use_variable.rs:test_inline_read_before_await_tdz:619c6113",
			"swc exec: issue_11517_class_method",
			"swc exec: issue_8864_1",
			"swc minifier: fixture/issues/12188/input.js",
			"swc minifier: fixture/issues/6636/input.js",
			"swc minifier: fixture/issues/7412/input.js",
			"swc minifier: fixture/projects/backbone/7/input.js",
			"terser compress: async/for_await_of",
			"terser compress: async/for_await_of_2",
			"terser compress: collapse_vars/collapse_vars_side_effects_2",
			"terser compress: reduce_vars/issue_3140_1",
			"terser compress: collapse_vars/collapse_vars_switch"
		]
	],
	[
		"SWC_SMALLER",
		"swc runs a transform the case's own options leave off (`evaluate`, `side_effects`, `unused`, `inline` levels, `keep_fargs`, `if_return`, the target `ecma`, or any when the case sets none), so the gap is the options, not a missing transform",
		[
			"swc minifier: fixture/issues/12226/input.js",
			"swc minifier: fixture/issues/12227/input.js",
			"swc minifier: fixture/issues/2262/1/input.js",
			"terser compress: collapse_vars/collapse_vars_self_reference",
			"terser compress: conditionals/issue_1645_1",
			"terser compress: dead-code/dead_code_2_should_warn",
			"terser compress: dead-code/dead_code_2_should_warn_strict",
			"terser compress: evaluate/Infinity_NaN_undefined_LHS",
			"terser compress: functions/empty_body",
			"terser compress: functions/issue_1841_2",
			"terser compress: functions/issue_2620_1",
			"terser compress: functions/issue_2620_4",
			"terser compress: issue-1609/chained_evaluation_2",
			"terser compress: issue-1656/f7",
			"terser compress: issue-2001/export_class_2",
			"terser compress: issue-2001/export_default_class_2",
			"terser compress: issue-2001/export_default_func_2",
			"terser compress: issue-2001/export_func_2",
			"terser compress: reduce_vars/issue_2450_4",
			"terser compress: reduce_vars/issue_3113_5",
			"terser compress: reduce_vars/perf_1",
			"terser compress: reduce_vars/perf_5",
			"terser compress: reduce_vars/var_assign_3",
			"terser compress: reduce_vars/var_assign_5",
			"terser compress: sequences/unsafe_undefined"
		]
	],
	[
		"SWC_SMALLER",
		"deflate's header: the program is no longer raw, yet gzips 1 to 3 bytes bigger, as the Huffman codes deflate writes for a small program cost more or less with which characters it holds (an operand's side, `let` or `const`, `NaN` or `0/0`); measured corpus-wide, no fixed spelling rule wins, each one making about as many programs bigger as smaller",
		[
			"swc minifier: fixture/issues/12669/class-methods/input.js",
			"swc minifier: fixture/issues/12669/constructor-default/input.js",
			"terser compress: async/async_function_declaration",
			"terser compress: drop-unused/issue_3192",
			"terser compress: collapse_vars/collapse_vars_eval_and_with",
			"terser compress: numbers/unary_binary_parenthesis",
			"terser compress: evaluate/issue_2207_3",
			"terser compress: sequences/lift_sequences_4",
			"swc minifier: fixture/issues/9238/input.js",
			"swc minifier: fixture/issues/9460/strict-mode/input.js",
			"swc minifier: fixture/issues/stylis/1/input.js",
			"swc minifier: fixture/issues/stylis/2/input.js",
			"swc minifier: pass-default/math-constant-folding/1/input.js",
			"terser compress: collapse_vars/issue_2858",
			"terser compress: comparing/keep_comparisons",
			"terser compress: harmony/object_rest_spread",
			"terser compress: html_comments/html_comment_after_multiline_comment",
			"terser compress: issue-281/ref_scope",
			"terser compress: properties/dot_properties_es5",
			"terser compress: unicode/check_escape_style",
			"swc minifier: fixture/issues/3173/1/input.js",
			"swc minifier: fixture/issues/6628/input.js",
			"swc minifier: fixture/issues/7634/1/input.js",
			"swc minifier: fixture/issues/8161/input.js",
			"swc minifier: fixture/issues/firebase/2/input.js",
			"swc minifier: fixture/simple/order/fn/1/input.js",
			"swc minifier: full/next-30498/1/input.js",
			"terser compress: issue-973/this_binding_side_effects",
			"swc minifier: fixture/projects/react/2/input.js",
			"terser compress: switch/if_else2",
			"terser compress: switch/if_else4",
			"terser compress: switch/if_else6"
		]
	],
	[
		"SWC_SMALLER",
		"Both forms use 303 bytes. webpack writes the constant last in a comparison, which compresses smaller across the corpora; these sources write it first throughout, which gzips 2 bytes smaller here.",
		["swc minifier: pass-1/4/input.js", "swc minifier: pass-1/5/input.js"]
	],
	[
		"SWC_SMALLER",
		"webpack joins expression statements into one comma sequence, as long or shorter. These sources gzip one or two bytes smaller with the statements apart.",
		[
			"swc minifier: fixture/issues/5588/input.js",
			"swc minifier: fixture/terser/issue-2535-2/2-1/input.js",
			"swc minifier: fixture/issues/6957/2/input.js",
			"swc minifier: fixture/terser/issue-2535-2/1/input.js"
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
		"Concatenating converts the call's result, which can run its toString before this._dsnObject is read. Folding both declarations reads the member after that conversion.",
		["swc minifier: fixture/issues/5693/input.js"]
	],
	[
		"OXC_SMALLER",
		"The if prints 3 bytes shorter than the && form, which gzips 2 bytes smaller.",
		["oxc minifier: peephole/oxc.rs:integration:a8444c20"]
	],
	[
		"OXC_SMALLER",
		"Inside with (x), undefined can read x.undefined. The rival prints void 0 there.",
		["oxc minifier: peephole/esbuild.rs:js_parser_test:1a1f3881"]
	],
	[
		"SWC_SMALLER",
		"An empty array literal's read prints shorter than void 0, as webpack keeps it. The rival's repeated void 0 prints 2 bytes longer and gzips smaller.",
		["swc minifier: fixture/member_expr/array_side_effects/input.js"]
	],
	[
		"SWC_SMALLER",
		"codePointAt came in ECMAScript 2015. Under this source's ECMAScript 5 options webpack keeps the call, as an engine of that edition may not have it.",
		["swc minifier: fixture/issues/12196/input.js"]
	],
	[
		"OXC_SMALLER",
		"An engine that ignores the final sigma context lowercases the last capital sigma as a small sigma, not a final one, so the call stays.",
		["oxc minifier: peephole/replace_known_methods.rs:test_to_lower:ff9f4d80"]
	],
	[
		"OXC_SMALLER",
		"The escaped string with lone surrogates prints 2 bytes longer than the call and gzips smaller.",
		[
			"oxc minifier: peephole/replace_known_methods.rs:test_fold_string_replace_all_empty_search_utf16:cfb85828"
		]
	],
	[
		"OXC_SMALLER",
		"A computed class key converts its value to a property key. Evaluating the expression alone skips conversion hooks and possible exceptions.",
		[
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:156dadf3",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:1d67a2fc",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:369df498",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:394a686b",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:a492ec49",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:b6119d66",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:cabc043b",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:d4988615",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:efc0b045",
			"oxc minifier: peephole/remove_unused_expression.rs:test_remove_unused_this:1fd47091",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_class_expression:c151d708",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_class_expression:ed6fc98f",
			"oxc minifier: peephole/remove_unused_expression.rs:remove_unused_class_expression:70ad205b",
			"oxc minifier: peephole/remove_unused_expression.rs:remove_unused_class_expression:73a182af",
			"oxc minifier: peephole/remove_unused_expression.rs:remove_unused_class_expression:e35a5f70",
			"terser compress: drop-unused/unused_class_which_might_throw_2",
			"terser compress: drop-unused/unused_class_which_might_throw_3",
			"terser compress: drop-unused/unused_class_which_might_throw_4"
		]
	],
	[
		"OXC_SMALLER",
		"Loose equality can call valueOf on an object compared with a primitive. Reading the operands alone skips that conversion.",
		[
			"oxc minifier: ecmascript/is_int32_or_uint32.rs:binary_tests:555ee678",
			"oxc minifier: ecmascript/is_int32_or_uint32.rs:binary_tests:cf3a7dde",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_binary_expressions:7e88047a",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_binary_expressions:815d85c1",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_binary_expressions:9208254b",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_binary_expressions:aaaa534d",
			"oxc minifier: ecmascript/value_type.rs:binary_tests:555ee678",
			"oxc minifier: ecmascript/value_type.rs:binary_tests:cf3a7dde",
			"oxc minifier: peephole/esbuild.rs:js_parser_test:91bc3c40",
			"oxc minifier: peephole/esbuild.rs:js_parser_test:c510d843",
			"oxc minifier: peephole/esbuild.rs:test_remove_dead_expr:7e88047a",
			"oxc minifier: peephole/esbuild.rs:test_remove_dead_expr:9208254b",
			"oxc minifier: peephole/esbuild.rs:test_remove_dead_expr:b547ada5",
			"oxc minifier: peephole/esbuild.rs:test_remove_dead_expr:f215918a",
			"oxc minifier: peephole/remove_dead_code.rs:test_fold_block:737815d1",
			"oxc minifier: peephole/remove_unused_expression.rs:test_fold_binary_expression:22c4b3b4",
			"oxc minifier: peephole/remove_unused_expression.rs:test_fold_binary_expression:4fa0b744"
		]
	],
	[
		"OXC_SMALLER",
		"A discarded comparison can invoke an operand's valueOf or throw on a Symbol. Reading the operands alone skips coercion.",
		[
			"oxc minifier: ecmascript/is_int32_or_uint32.rs:binary_tests:058afa31",
			"oxc minifier: ecmascript/is_int32_or_uint32.rs:binary_tests:7bd2777e",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_binary_expressions:05b9c5f0",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_binary_expressions:3a822217",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_binary_expressions:6707edcf",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_binary_expressions:92dd079c",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_binary_expressions:94cacb1f",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_binary_expressions:d5113039",
			"oxc minifier: ecmascript/value_type.rs:binary_tests:058afa31",
			"oxc minifier: ecmascript/value_type.rs:binary_tests:7bd2777e",
			"oxc minifier: peephole/manual_pure_functions.rs:relational:b7ef1faa",
			"oxc minifier: peephole/remove_unused_expression.rs:test_fold_binary_expression:1e74211c",
			"oxc minifier: peephole/remove_unused_expression.rs:test_fold_binary_expression:308ef147",
			"oxc minifier: peephole/remove_unused_expression.rs:test_fold_binary_expression:84b30fc1",
			"oxc minifier: peephole/remove_unused_expression.rs:test_fold_binary_expression:ffca1351",
			"terser compress: pure_funcs/relational"
		]
	],
	[
		"OXC_SMALLER",
		"The call to id can change the script binding prop before the computed key is read. A fixed key ignores that change.",
		[
			"terser compress: mangleprops-computed/computed_props_keep_quoted_inlined_sub_10",
			"terser compress: mangleprops-computed/computed_props_keep_quoted_optional_property_access_sub",
			"terser compress: mangleprops-computed/computed_props_keep_quoted_property_access_sub",
			"terser compress: mangleprops-computed/no_computed_props_keep_quoted_inlined_sub_10",
			"terser compress: mangleprops-computed/no_computed_props_keep_quoted_optional_property_access_sub",
			"terser compress: mangleprops-computed/no_computed_props_keep_quoted_property_access_sub",
			"terser compress: mangleprops-strict-computed/computed_props_keep_quoted_inlined_sub_10",
			"terser compress: mangleprops-strict-computed/computed_props_keep_quoted_optional_property_access_sub",
			"terser compress: mangleprops-strict-computed/computed_props_keep_quoted_property_access_sub",
			"terser compress: mangleprops-strict-computed/no_computed_props_keep_quoted_inlined_sub_10",
			"terser compress: mangleprops-strict-computed/no_computed_props_keep_quoted_optional_property_access_sub",
			"terser compress: mangleprops-strict-computed/no_computed_props_keep_quoted_property_access_sub"
		]
	],
	[
		"OXC_SMALLER",
		"A computed static key can invoke user code during coercion or throw if it resolves to prototype.",
		[
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:1858505e",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:5090748d",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_class_expression:3d0fe40c",
			"oxc minifier: peephole/remove_unused_expression.rs:remove_unused_class_expression:0afd5ce2",
			"oxc minifier: peephole/remove_unused_expression.rs:remove_unused_class_expression:2f9eb778"
		]
	],
	[
		"OXC_SMALLER",
		"window can be absent or expose a different Object through a getter. Bypassing the lookup changes behavior.",
		[
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_literal_object_constructors:0450771d",
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_literal_object_constructors:6ef0e0fe",
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_literal_object_constructors:de00fe20",
			"oxc minifier: peephole/substitute_alternate_syntax.rs:test_fold_literal_object_constructors:faa2a526"
		]
	],
	[
		"OXC_SMALLER",
		"A getter on console.log can change the script bindings before the arguments are evaluated. Folding the products assumes their initial values.",
		[
			"swc exec: terser_drop_unused_issue_t161_top_retain_15",
			"terser compress: drop-unused/issue_t161_top_retain_14",
			"terser compress: drop-unused/issue_t161_top_retain_15"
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
		"A computed key can define a conversion method. Keeping only the key skips both key conversion and the comparison.",
		[
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_binary_expressions:322c59dc",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_binary_expressions:f8f69924"
		]
	],
	[
		"OXC_SMALLER",
		"A getter for the script global a can return an object after the write. Comparing it with 100 can then invoke valueOf.",
		[
			"terser compress: issue-143/transformation_sort_order_equal",
			"terser compress: issue-143/transformation_sort_order_unequal"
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
		"Comparing the object with a string can call its conversion method. Dropping the comparison loses those effects.",
		[
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_binary_expressions:39cbe30b",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_binary_expressions:b09fd6d1"
		]
	],
	[
		"OXC_SMALLER",
		"Reading a after the assignment can invoke a getter that returns an object. The comparison then calls its conversion hooks.",
		[
			"terser compress: issue-143/transformation_sort_order_greater_or_equal",
			"terser compress: issue-143/transformation_sort_order_lesser_or_equal"
		]
	],
	[
		"OXC_SMALLER",
		"Subtracting the number 1 from a BigInt throws. Decrement would succeed.",
		[
			"oxc minifier: peephole/obscure_edge_cases.rs:test_assignment_optimization_edge_cases:441d72d5",
			"oxc minifier: peephole/real_world_patterns.rs:test_assignment_optimization:441d72d5"
		]
	],
	[
		"OXC_SMALLER",
		"The loop binding is uninitialized while the right side runs. Assigning to it throws before iteration.",
		[
			"oxc minifier: peephole/merge_assignments_to_declarations.rs:take_leading_assignments_edge_cases:36b86207",
			"oxc minifier: peephole/merge_assignments_to_declarations.rs:take_leading_assignments_edge_cases:67dfa8bc"
		]
	],
	[
		"OXC_SMALLER",
		"The property can hold an object. Comparing it with 1 can invoke valueOf even when the result is discarded.",
		[
			"swc exec: terser_reduce_vars_side_effects_assign",
			"terser compress: reduce_vars/side_effects_assign"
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
		"A regular expression is not a constructor. The class declaration throws even when the class is unused.",
		["terser compress: harmony/class_extends_regex"]
	],
	[
		"OXC_SMALLER",
		"A script can replace decodeURI. Dropping the call loses the replacement's effects.",
		[
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_throwing_global_calls:252e9263"
		]
	],
	[
		"OXC_SMALLER",
		"After decrement, a global getter for h can return an object. The comparison coerces it and can run user code.",
		["swc minifier: fixture/simple/sequences/.0001/input.js"]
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
		"An invalid superclass throws before either computed key runs. Reading all three names loses that check.",
		[
			"oxc minifier: peephole/remove_unused_expression.rs:remove_unused_class_expression:8aac6e9f"
		]
	],
	[
		"OXC_SMALLER",
		"Beyond 20 significant digits, engines may round parseFloat differently. Folding fixes the result to the build engine.",
		[
			"oxc minifier: peephole/replace_known_methods.rs:test_fold_parse_numbers:624d93e7"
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
		"Direct eval reads this.#used by name. Renaming the private field leaves the evaluated source invalid.",
		[
			"oxc minifier: peephole/remove_unused_private_members.rs:test_remove_unused_private_fields:b5575e50"
		]
	],
	[
		"OXC_SMALLER",
		"Dropping the comma expressions gives anonymous default functions the names b, d and f.",
		["terser compress: parameters/destructuring_arguments_3"]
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
		"The default clause assigns to an uninitialized binding after calling b. Keeping only the call loses the ReferenceError.",
		[
			"oxc minifier: peephole/minimize_switch_statements.rs:test_fold_switch_with_default_to_if:424cfbb5"
		]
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
		"The with object can supply a getter for a. Removing the read skips that getter.",
		["oxc minifier: peephole/esbuild.rs:test_remove_dead_expr:9efdba42"]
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
		"A script can replace Set or Map. Constructing one without an iterable can still run user code.",
		[
			"swc minifier: fixture/issues/12204/empty-controls/input.js",
			"swc minifier: fixture/issues/12204/nullish-arguments/input.js",
			"swc minifier: fixture/issues/9741_global_objects/input.js"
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
		"A global getter for y can run during the inner loop test. Dropping the test skips both the read and numeric conversion.",
		["terser compress: loops/issue_2740_4"]
	],
	[
		"SWC_SMALLER",
		"Adding the length values can invoke valueOf or throw on a Symbol. The two reads alone skip coercion.",
		["swc minifier: fixture/issues/5680/input.js"]
	],
	[
		"SWC_SMALLER",
		"Invalid heritage can throw before static initializers run. Replacing the class with calls also skips computed key coercion.",
		["swc minifier: fixture/pr/11814_class_effect_order/input.js"]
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
		"Computed class keys convert their values to property keys before static initialization. Bare calls omit that conversion.",
		[
			"terser compress: class-properties/class_expression_properties_side_effects"
		]
	],
	[
		"SWC_SMALLER",
		"Dropping slice skips a call to Array.prototype.slice, which can be replaced. The unsafe option is off.",
		["swc minifier: fixture/issues/7331/2/input.js"]
	],
	[
		"SWC_SMALLER",
		"Dropping the comma expressions gives anonymous default functions the names b, d and f.",
		["terser compress: parameters/destructuring_arguments_3"]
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
		"Passing the arrow directly loses its inferred name onDone. A replacement setTimeout can read the callback name.",
		["swc minifier: fixture/issues/12492/input.js"]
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
		"Removing the parentheses turns an expression into a hoisted declaration. A cyclic importer can read the default export before evaluation.",
		["swc minifier: fixture/next/46887-2/input.js"]
	],
	[
		"SWC_SMALLER",
		"String.prototype can supply a getter for a. Folding both reads to NaN skips those calls.",
		[]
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
		"The private brand check throws when getObject() returns a primitive. Keeping just the call loses that error.",
		["swc minifier: fixture/pr/11814_class_effect_guards/input.js"]
	],
	[
		"SWC_SMALLER",
		"The property can hold an object. Comparing it with 1 can invoke valueOf even when the result is discarded.",
		["terser compress: reduce_vars/side_effects_assign"]
	],
	[
		"SWC_SMALLER",
		"The property gives the function the name b. A custom valueOf can observe that name during addition.",
		["terser compress: evaluate/prop_function"]
	],
	[
		"SWC_SMALLER",
		"The rival folds conversions to other bases outside the safe integer range, where engines can round differently.",
		["swc minifier: fixture/issues/6957/number-tostring/input.js"]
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
		"Dropping the unused async parameter changes function length. The default keep_fargs setting preserves it.",
		["terser compress: identity/inline_identity_async"]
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
		"Only the short names differ. At equal raw size, the rival saves 1 gzip byte.",
		[
			"oxc minifier: peephole/inline_single_use_variable.rs:test_inline_read_before_await_tdz:ea77cd81",
			"oxc minifier: peephole/minimize_statements.rs:test_for_in_block_scoped_no_inline:9457a854",
			"oxc minifier: peephole/minimize_statements.rs:test_for_in_block_scoped_no_inline:b1a58ea3",
			"oxc minifier: peephole/remove_unused_expression.rs:test_property_write_side_effects:ef99659c",
			"swc exec: terser_issue_t292_no_flatten_with_arg_colliding_with_arg_value_inner_scope",
			"swc minifier: fixture/issues/12311/input.js",
			"swc minifier: fixture/projects/react/16/input.js",
			"swc minifier: pass-1/5/input.js",
			"terser compress: drop-unused/class_used_within_itself_7_var_expname",
			"terser compress: harmony/format_methods",
			"terser compress: inline/dont_inline_funcs_into_default_param_2",
			"terser compress: issue-t292/no_flatten_with_arg_colliding_with_arg_value_inner_scope"
		]
	],
	[
		"OXC_SMALLER",
		"Only the short names differ. At equal raw size, the rival saves 2 gzip bytes.",
		[
			"swc exec: issue_10095",
			"swc minifier: fixture/issues/2044/full/input.js",
			"swc minifier: fixture/issues/object-accessor-function-boundary/input.js",
			"swc minifier: fixture/projects/underscore/7/input.js",
			"terser compress: class-properties/private_properties_can_be_mangled",
			"terser compress: collapse_vars/issue_2313_1",
			"terser compress: issue_1014/ternary_and_private_methods",
			"terser compress: sequences/issue_2313"
		]
	],
	[
		"OXC_SMALLER",
		"Using parentheses around the call and different local names costs 1 raw byte but saves 1 gzip byte.",
		[
			"swc minifier: fixture/issues/10412/input.js",
			"swc minifier: fixture/issues/12669/class-methods/input.js",
			"terser compress: reduce_vars/reduce_funcs_in_array_1"
		]
	],
	[
		"OXC_SMALLER",
		"Folding the string and void 0 into one literal costs two raw bytes and saves one gzip byte.",
		[
			"terser compress: ie8/do_screw_try_catch_undefined",
			"terser compress: ie8/dont_screw_try_catch_undefined"
		]
	],
	[
		"OXC_SMALLER",
		"Inlining the two functions into the returned object saves six raw bytes but costs one gzip byte.",
		["swc exec: issue_6899_1", "swc exec: issue_6899_2"]
	],
	[
		"OXC_SMALLER",
		"Keeping const to match the exports costs 2 raw bytes but saves 1 gzip byte.",
		[
			"oxc minifier: peephole/dead_code_elimination.rs:does_not_duplicate_large_tracked_strings_when_folding_addition:f66fbcb4",
			"oxc minifier: peephole/fold_constants.rs:test_does_not_duplicate_large_tracked_strings_when_folding_addition:f66fbcb4"
		]
	],
	[
		"OXC_SMALLER",
		"Using parentheses around the call and different local names costs 1 raw byte but saves 2 gzip bytes.",
		["swc exec: terser_arguments_modified"]
	],
	[
		"OXC_SMALLER",
		"Both forms use 171 bytes. Reversing the equality test and swapping its branches saves one gzip byte here.",
		["terser compress: reduce_vars/escape_await"]
	],
	[
		"OXC_SMALLER",
		"Both forms use 474 bytes. The rival changes local names, quotes and the last guard for two fewer gzip bytes.",
		["swc minifier: fixture/projects/react/15/input.js"]
	],
	[
		"OXC_SMALLER",
		"Both forms use 62 bytes. Putting typeof first in the comparison saves one gzip byte here.",
		[
			"oxc minifier: peephole/inline_single_use_variable.rs:integration:f6a7c302"
		]
	],
	[
		"OXC_SMALLER",
		"Calling an async arrow directly saves 11 raw bytes but costs 6 gzip bytes here.",
		["terser compress: properties/issue_2208_8"]
	],
	[
		"OXC_SMALLER",
		"Changing quotes, comparison order, assignment placement and local names saves 1 gzip byte at equal raw size.",
		["swc minifier: fixture/issues/10473/input.js"]
	],
	[
		"OXC_SMALLER",
		"Joining declarations with comma expressions saves 4 raw bytes but costs 3 gzip bytes here.",
		[
			"swc minifier: full/size/54531ba076299b43c00a0d234240369f93371a41/input.js"
		]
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
		"Keeping else after the try statement costs 3 raw bytes but saves 1 gzip byte.",
		[
			"oxc minifier: peephole/minimize_exit_points.rs:test_try_catch_termination:ed5edc58"
		]
	],
	[
		"OXC_SMALLER",
		"Keeping repeated toPrecision calls costs 424 raw bytes but saves 18 gzip bytes.",
		["swc minifier: fixture/issues/6957/exponential/input.js"]
	],
	[
		"OXC_SMALLER",
		"Negating the function call instead of wrapping the function in parentheses saves 1 raw byte but costs 2 gzip bytes here.",
		["swc minifier: fixture/issues/arguments-canonical-index/input.js"]
	],
	[
		"OXC_SMALLER",
		"Repeating the value of the retained script constant costs 6 raw bytes but saves 1 gzip byte.",
		["oxc minifier: peephole/inline.rs:small_value:4ea70421"]
	],
	[
		"OXC_SMALLER",
		"Replacing Number.MIN_VALUE with 5e-324 saves 10 raw bytes but costs 5 gzip bytes here.",
		["terser compress: evaluate/issue_2207_3"]
	],
	[
		"OXC_SMALLER",
		"Replacing methods with arrows saves 12 raw bytes but costs 3 gzip bytes here.",
		[]
	],
	[
		"OXC_SMALLER",
		"Keeping the method saves 2 gzip bytes here. Keeping array-returning methods delays inlining in the singleton method fixture and leaves the 21-bundle gzip total unchanged.",
		["swc minifier: fixture/issues/12213/shadowed-object/input.js"]
	],
	[
		"OXC_SMALLER",
		"Reversing the typeof comparison saves 1 gzip byte at equal raw size.",
		[
			"oxc minifier: peephole/minimize_statements.rs:test_for_break_preserves_block_function_scope_in_module:b6a43d73"
		]
	],
	[
		"OXC_SMALLER",
		"Separate assignments and different local names cost one raw byte but save one gzip byte.",
		["swc minifier: fixture/issues/6864/input.js"]
	],
	[
		"OXC_SMALLER",
		"The rival keeps method syntax and joins calls with throw. Its output costs seven raw bytes and saves three gzip bytes.",
		[]
	],
	[
		"OXC_SMALLER",
		"Using an arrow for read and negating the outer call saves 7 raw bytes but costs 3 gzip bytes here.",
		["swc minifier: fixture/issues/12669/object-method/input.js"]
	],
	[
		"SWC_SMALLER",
		"Separating statements saves 1 gzip byte at equal raw size.",
		[
			"swc minifier: fixture/issues/11084/input.js",
			"swc minifier: fixture/terser/issue-2535-2/2/input.js",
			"swc minifier: fixture/terser/issue-2535-2/4/input.js"
		]
	],
	[
		"SWC_SMALLER",
		"Keeping braces around the outer loop costs 1 raw byte but saves 1 gzip byte.",
		[
			"terser compress: loops/issue_186_beautify_braces",
			"terser compress: loops/issue_186_braces"
		]
	],
	[
		"SWC_SMALLER",
		"Both forms use 250 raw bytes. Repeating 0/0 and -1/0 gzips to 145 bytes versus 148 with NaN and 1/-0.",
		["swc minifier: fixture/non-finite-number-literals/input.js"]
	],
	[
		"SWC_SMALLER",
		"Both forms use 32 raw bytes. Separate statements gzip to 50 bytes versus 52 with comma expressions.",
		["terser compress: loops/issue_2740_1"]
	],
	[
		"SWC_SMALLER",
		"Both forms use 419 bytes. Keeping expression statements separate saves two gzip bytes here.",
		["swc minifier: fixture/issues/11684/identifier-aliases/input.js"]
	],
	[
		"SWC_SMALLER",
		"Both forms use 452 bytes. Putting string constants first in the comparisons saves one gzip byte here.",
		["swc minifier: fixture/projects/angular/5/input.js"]
	],
	[
		"SWC_SMALLER",
		"Both forms use 526 bytes. Reversing the comparisons alone saves two gzip bytes here.",
		["swc minifier: fixture/projects/react/15/input.js"]
	],
	[
		"SWC_SMALLER",
		"Both forms use 63 bytes. Putting zero first in the equality test saves two gzip bytes here.",
		["swc minifier: fixture/projects/mootools/3/input.js"]
	],
	[
		"SWC_SMALLER",
		"Hoisting the function to join the log calls saves 2 gzip bytes at equal raw size.",
		["swc minifier: fixture/issues/12182/receiver-sensitive/input.js"]
	],
	[
		"SWC_SMALLER",
		"Joining declarations and negating function calls saves 8 raw bytes but costs 3 gzip bytes here.",
		["swc minifier: fixture/issues/12222/input.js"]
	],
	[
		"SWC_SMALLER",
		"Joining declarations with comma expressions saves 4 raw bytes but costs 3 gzip bytes here.",
		[
			"swc minifier: full/size/54531ba076299b43c00a0d234240369f93371a41/input.js"
		]
	],
	[
		"SWC_SMALLER",
		"Keeping if statements costs 14 raw bytes but saves 1 gzip byte.",
		["terser compress: blocks/keep_some_blocks"]
	],
	[
		"SWC_SMALLER",
		"Keeping if statements costs 2 raw bytes but saves 1 gzip byte.",
		["terser compress: dead-code/throw_assignment"]
	],
	[
		"SWC_SMALLER",
		"Keeping separate const declarations costs 6 raw bytes but saves 1 gzip byte.",
		["swc minifier: fixture/issues/11368/input.js"]
	],
	[
		"SWC_SMALLER",
		"Moving both functions before the variables saves 1 gzip byte at equal raw size.",
		["terser compress: collapse_vars/issue_1631_2"]
	],
	[
		"SWC_SMALLER",
		"Only the short names differ. At equal raw size, the rival saves 1 gzip byte.",
		["swc minifier: fixture/issues/9650/input.js"]
	],
	[
		"SWC_SMALLER",
		"Keeping the method saves 2 gzip bytes here. Keeping array-returning methods delays inlining in the singleton method fixture and leaves the 21-bundle gzip total unchanged.",
		["swc minifier: fixture/issues/12213/shadowed-object/input.js"]
	],
	[
		"SWC_SMALLER",
		"Reversing the strict comparisons with false saves 1 gzip byte at equal raw size.",
		["swc minifier: fixture/projects/jquery/5/input.js"]
	],
	[
		"SWC_SMALLER",
		"Separating statements saves 3 gzip bytes at equal raw size.",
		["swc minifier: fixture/terser/issue-2435-1/2/input.js"]
	],
	[
		"SWC_SMALLER",
		"Spelling out true and false to match the property keys costs 5 raw bytes but saves 1 gzip byte.",
		["terser compress: harmony/shorthand_keywords"]
	],
	[
		"SWC_SMALLER",
		"The rival puts the constant first and keeps const. This costs two raw bytes and saves three gzip bytes.",
		["terser compress: const/issue_1396"]
	],
	[
		"SWC_SMALLER",
		"The rival separates statements and folds more toPrecision calls. It spends 16 raw bytes to save 24 gzip bytes.",
		["swc minifier: fixture/issues/6957/exponential/input.js"]
	],
	[
		"SWC_SMALLER",
		"The two guard forms use equal space. The choice of && or || changes gzip by one byte.",
		[]
	],
	[
		"SWC_SMALLER",
		"Using separate statements and 0/0 for NaN costs 2 raw bytes but saves 2 gzip bytes.",
		["swc minifier: fixture/issues/non-finite-number-method-call/input.js"]
	],
	[
		"SWC_SMALLER",
		"The arrow shortens the first foo method. Keeping both method headers alike costs raw bytes but compresses better.",
		[]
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
		[
			"swc minifier: fixture/issues/11730_class_expr/input.js",
			"swc minifier: fixture/issues/11730/input.js"
		]
	],
	[
		"OXC_SMALLER",
		"The arrow shortens the iterator's next method. Repeating method syntax costs raw bytes but compresses better.",
		["swc minifier: fixture/issues/12218/dynamic-spread/input.js"]
	],
	[
		"OXC_SMALLER",
		"Removing the first do loop saves raw bytes. Keeping its body wrapped repeats the next loop's syntax and compresses better.",
		[]
	],
	[
		"OXC_SMALLER",
		"The arrow shortens the first foo method. Keeping both method headers alike costs raw bytes but compresses better.",
		[]
	],
	[
		"OXC_SMALLER",
		"An invalid superclass stops evaluation before the next declaration. Even if the earlier checks succeed, extending true throws.",
		["terser compress: harmony/class_extends"]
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
		"OXC_SMALLER",
		"Evaluating the superclass alone skips the constructor check and the read of its prototype. Either can throw even when the class is unused.",
		[
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:647ab395",
			"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:6b2ace17",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_class_expression:8bf3ec35",
			"oxc minifier: ecmascript/may_have_side_effects.rs:test_class_expression:dc49b3e8",
			"oxc minifier: peephole/remove_unused_declaration.rs:remove_unused_class_identifier_heritage_under_assumptions:f76f0549",
			"oxc minifier: peephole/remove_unused_expression.rs:remove_unused_class_expression:466a2c39",
			"oxc minifier: peephole/remove_unused_expression.rs:remove_unused_class_expression:78c9bc9b",
			"swc minifier: fixture/issues/11730_class_expr/input.js"
		]
	],
	[
		"OXC_SMALLER",
		"If the call returns a number, the class throws and the catch sets x to PASS. The call alone leaves x at FAIL.",
		["terser compress: drop-unused/unused_class_which_extends_might_throw"]
	],
	[
		"SWC_SMALLER",
		"The bitwise operations coerce the results of a, b and c. A returned object can run valueOf even when the numeric result is discarded.",
		["terser compress: issue-640/conditional"]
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
		"Keeping the property read before return saves one raw byte. Joining it to the return with a comma saves two gzip bytes.",
		["terser compress: collapse_vars/collapse_vars_unary"]
	],
	[
		"SWC_SMALLER",
		"The empty object can inherit bar from Object.prototype. Replacing the read with undefined always throws before the optional call.",
		["swc minifier: fixture/member_expr/callee/input.js"]
	],
	[
		"SWC_SMALLER",
		"Number converts a BigInt to a number. Unary plus throws on the same input.",
		[]
	],
	[
		"SWC_SMALLER",
		"The shorter output omits the assignment to i. A later read must see the string bigint.",
		["terser compress: typeof/typeof_evaluation"]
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
		"Dropping two unused constructor arguments saves four raw bytes. Here the repeated argument lists gzip one byte smaller.",
		[]
	],
	[
		"OXC_SMALLER",
		"The asm.js body keeps the double initializer 0.0 and separate integer coercions. Rewriting them like the ordinary function makes the two bodies compress better together.",
		["terser compress: asm/asm_mixed"]
	],
	[
		"OXC_SMALLER",
		"The two license comments each stay with their own declaration. Removing the comments for the size comparison still leaves two declarations.",
		[
			"oxc minifier: peephole/dead_code_elimination.rs:preserve_legal_comment_when_dce_removes_anchor:f30f12bc"
		]
	],
	[
		"OXC_SMALLER",
		"Removing one-trip loops saves 41 raw bytes. Keeping the repeated do and while wrappers saves one gzip byte here.",
		[]
	],
	[
		"OXC_SMALLER",
		"The comparison calls valueOf, which sets x to 1. Moving the earlier read of x after the comparison changes the second array element from undefined to 1.",
		[
			"oxc minifier: peephole/esbuild.rs:test_inline_single_use_variable:f8b9d952"
		]
	],
	[
		"OXC_SMALLER",
		"Webpack keeps the read of the mutable script binding four in the computed key. With toplevel enabled it folds the key to 3.",
		[]
	],
	[
		"OXC_SMALLER",
		"When sideEffectWith returns a number, evaluating the class throws a TypeError. Keeping just the call skips the superclass check.",
		[
			"swc minifier: fixture/issues/cycle-1/input.js",
			"swc minifier: fixture/issues/cycle-2/input.js"
		]
	],
	[
		"OXC_SMALLER",
		"When _a is document.all, the loose null test evaluates b. The nullish coalescing operator skips b.",
		[]
	],
	[
		"OXC_SMALLER",
		"Webpack keeps the mutable script binding i in the case tests. With toplevel enabled it folds the switch to console.log(1).",
		[]
	],
	[
		"OXC_SMALLER",
		"Webpack evaluates the powers of four in the templates. Leaving those powers for runtime lets gzip reuse their common spelling.",
		[
			"terser compress: template-string/template_string_with_predefined_constants"
		]
	],
	[
		"OXC_SMALLER",
		"Webpack preserves the scope of direct eval even for an empty string. Removing the arrow would move that call into module scope.",
		["swc minifier: fixture/pr/11987/input.js"]
	],
	[
		"OXC_SMALLER",
		"Replacing the one read of the unset local with void 0 saves one raw byte. Keeping the declaration and reading its short name saves two gzip bytes.",
		[
			"oxc minifier: peephole/inline.rs:keep_value_context_read_of_uninitialized_binding:d4f132e4"
		]
	],
	[
		"OXC_SMALLER",
		"A global setter can ignore the assignment. Two following reads can invoke a getter twice and return different values.",
		[
			"oxc minifier: peephole/esbuild.rs:test_minimize_exit_statements:e5203c2d",
			"oxc minifier: peephole/esbuild.rs:test_minimize_exit_statements:76380dab"
		]
	],
	[
		"SWC_SMALLER",
		"Reading b[c] converts c to a property key. The conversion can call c.toString even if the property value is unused.",
		[
			"swc minifier: full/size/6d52ebcc72a64f1f1ef2594baecb5dcab49b1a32/input.js"
		]
	],
	[
		"SWC_SMALLER",
		"Function.prototype.toString includes the function source as printed, including whitespace. Returning a fixed string bypasses that read.",
		["terser compress: evaluate/issue_2919"]
	],
	[
		"SWC_SMALLER",
		"The object property names the anonymous function f. Moving it to the binding o_f changes the name observed when the function is passed as a value.",
		[
			"terser compress: hoist_props/issue_2508_5",
			"terser compress: hoist_props/issue_2508_6"
		]
	],
	[
		"SWC_SMALLER",
		"Moving the component assigned to ContextDemo.Provider changes the name visible to the JSX runtime.",
		["swc minifier: fixture/next/54192/1/input.js"]
	],
	[
		"OXC_SMALLER",
		"The function declaration gives the function the name f. Assigning an anonymous function to r.f leaves its name empty.",
		[
			"oxc minifier: peephole/minimize_statements.rs:test_inline_single_use_function_declaration:0f3efe27"
		]
	],
	[
		"OXC_SMALLER",
		"Math.pow converts its arguments to numbers. BigInt arguments throw a TypeError during that conversion, so webpack keeps the call.",
		[
			"oxc minifier: peephole/replace_known_methods.rs:test_fold_math_functions_pow:99383491"
		]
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
			"swc minifier: fixture/issues/10532/input.js",
			"swc minifier: fixture/issues/12587/top-level/input.js"
		]
	],
	[
		"OXC_SMALLER",
		"oxc drops an unread `a == 42`, which converts an object operand: `{ valueOf() { log(); } } == 42` calls `valueOf`. webpack keeps the comparison and its call.",
		["terser compress: lhs_constants/lhs_constants"]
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
		"OXC_SMALLER",
		"A non-strict callee or getter can observe the arrow as its caller. Inlining the call changes that value.",
		[
			"oxc minifier: peephole/remove_unused_expression.rs:test_fold_iife:b7551dcf"
		]
	],
	[
		"OXC_SMALLER",
		"The rival uses other mangled names and a parenthesized immediate call. Substituting only its names reduces webpack from 119 to 117 gzip bytes.",
		["terser compress: arguments/modified"]
	],
	[
		"OXC_SMALLER",
		"The rival uses other mangled names and a parenthesized immediate call. Neither change alone saves gzip bytes here, but together they save 1.",
		["terser compress: collapse_vars/issue_2878"]
	],
	[
		"SWC_SMALLER",
		"A getter for console.log can reenter the returned function. The rival reads console.log before incrementing walkingIndex, so reentry observes a different index.",
		["swc minifier: fixture/issues/5910/1/input.js"]
	]
];

/** @type {{ OXC_SMALLER: Record<string, string>, SWC_SMALLER: Record<string, string> }} */
const RIVAL_SMALLER_BY_DESIGN = { OXC_SMALLER: {}, SWC_SMALLER: {} };
for (const [table, reason, sources] of BY_DESIGN) {
	for (const source of sources) RIVAL_SMALLER_BY_DESIGN[table][source] = reason;
}

module.exports = RIVAL_SMALLER_BY_DESIGN;
