"use strict";

// cspell:ignore defun dont fargs funs

// Sources a rival prints smaller for a reason no change to webpack's minifier
// closes: observable behavior, compression overhead, or options that turn
// a transform off. Kept apart from `oxcSmaller.js` and `swcSmaller.js`, which
// list minifier work, and merged into their tables by the corpora spec.

/** @type {["OXC_SMALLER" | "SWC_SMALLER", string, string[]][]} */
const BY_DESIGN = [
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
			"swc minifier: fixture/issues/12298/input.js",
			"terser compress: issue-597/beautify_off_1",
			"terser compress: issue-597/beautify_on_1",
			"terser compress: harmony/array_literal_with_spread_3b",
			"oxc minifier: peephole/replace_known_methods.rs:string_concat_chains_preserve_call_boundaries:328a30bb",
			"terser compress: collapse_vars/collapse_vars_if",
			"terser compress: functions/hoist_funs",
			"terser compress: harmony/issue_t80",
			"terser compress: reduce_vars/var_assign_5",
			"terser compress: sequences/make_sequences_3",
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
			"swc minifier: fixture/issues/string-from-char-code-uint16/input.js"
		]
	],
	[
		"SWC_SMALLER",
		"swc runs a transform the case's own options leave off (`evaluate`, `side_effects`, `unused`, `inline` levels, `keep_fargs`, `if_return`, the target `ecma`, or any when the case sets none), so the gap is the options, not a missing transform",
		[
			"swc minifier: fixture/issues/12227/input.js",
			"swc minifier: fixture/issues/2262/1/input.js",
			"terser compress: collapse_vars/collapse_vars_self_reference",
			"terser compress: conditionals/cond_8c",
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
			"terser compress: async/async_function_declaration",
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
			"terser compress: sequences/make_sequences_3",
			"terser compress: template-string/equality",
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
			"swc minifier: projects/files/yui-3.12.0.js",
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
		"Spelling each hole as void 0 prints 6 bytes longer and gzips 1 byte smaller.",
		[
			"oxc minifier: peephole/esbuild.rs:test_flatten_values:d803dae3",
			"oxc minifier: peephole/esbuild.rs:test_flatten_values:06f6d234"
		]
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
	]
];

/** @type {{ OXC_SMALLER: Record<string, string>, SWC_SMALLER: Record<string, string> }} */
const RIVAL_SMALLER_BY_DESIGN = { OXC_SMALLER: {}, SWC_SMALLER: {} };
for (const [table, reason, sources] of BY_DESIGN) {
	for (const source of sources) RIVAL_SMALLER_BY_DESIGN[table][source] = reason;
}

module.exports = RIVAL_SMALLER_BY_DESIGN;
