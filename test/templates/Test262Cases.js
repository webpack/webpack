"use strict";

require("../helpers/warmup-webpack");

const fs = require("fs");
const path = require("path");
const url = require("url");
const v8 = require("v8");
const vm = require("vm");
const { CachedInputFileSystem } = require("enhanced-resolve");
const MinimizerPlugin = require("minimizer-webpack-plugin");
const webpack = require("../..");
const jsMinify = require("../../lib/javascript/js-minify");
const expectNoDeprecations = require("../helpers/expectNoDeprecations");
const { isInPart } = require("../helpers/testParts");

/** @import { Configuration, InputFileSystem, OutputFileSystem, Stats } from "../../" */
/** @import { Context, Module as VmModule, RunningCodeOptions, Script } from "vm" */
/** @import { Input } from "minimizer-webpack-plugin" */
/** @import NormalModule from "../../lib/module/NormalModule.js" */

const needDebug = typeof process.env.DEBUG !== "undefined";

/**
 * The file system builds write to: the disk's when debugging, else in memory.
 * @typedef {OutputFileSystem & {
 * readFileSync: ((file: string) => string | Buffer) & ((file: string, encoding: "utf8") => string),
 * writeFileSync: (file: string, content: string | Buffer) => void,
 * mkdirSync: (directory: string, options: { recursive: true }) => string | undefined | void,
 * rmSync: (directory: string, options: { recursive: true, force: true }) => void,
 * promises: { readFile: (file: string, encoding: "utf8") => Promise<string> },
 * }} CaseFileSystem
 */

const outputFileSystem = /** @type {CaseFileSystem} */ (
	needDebug
		? require("fs")
		: (() => {
				const { Volume, createFsFromVolume } = require("memfs");

				return createFsFromVolume(new Volume());
			})()
);

// One cache for every build: the corpus never changes during a run, and each
// build would otherwise stat the same directories up to the root again.
const inputFileSystem = new CachedInputFileSystem(fs, 60000);

const test262Dir = path.resolve(__dirname, "../external/test262-cases/");
const test262HarnessDir = path.resolve(test262Dir, "./harness");

/** @type {Map<string, Promise<string>>} */
const harnessFiles = new Map();

/**
 * Reads a harness file once for every case that includes it.
 * @param {string} include its name in the harness directory
 * @returns {Promise<string>} its contents
 */
const readHarnessFile = (include) => {
	let content = harnessFiles.get(include);
	if (content === undefined) {
		content = fs.promises.readFile(
			path.resolve(test262HarnessDir, include),
			"utf8"
		);
		harnessFiles.set(include, content);
	}
	return content;
};
/** @typedef {Parameters<typeof jsMinify>} MinifyArguments */

const strictModeLoader = path.resolve(
	__dirname,
	"../helpers/test262StrictModeLoader.js"
);

/* cspell:disable */
const knownV8EvalBugs = [
	"eval-code/direct/async-gen-func-decl-fn-body-cntns-arguments-func-decl-declare-arguments-and-assign.js",
	"eval-code/direct/async-gen-func-decl-fn-body-cntns-arguments-func-decl-declare-arguments.js",
	"eval-code/direct/async-gen-func-decl-fn-body-cntns-arguments-lex-bind-declare-arguments-and-assign.js",
	"eval-code/direct/async-gen-func-decl-fn-body-cntns-arguments-lex-bind-declare-arguments.js",
	"eval-code/direct/async-gen-func-decl-fn-body-cntns-arguments-var-bind-declare-arguments-and-assign.js",
	"eval-code/direct/async-gen-func-decl-fn-body-cntns-arguments-var-bind-declare-arguments.js",
	"eval-code/direct/async-gen-named-func-expr-fn-body-cntns-arguments-lex-bind-declare-arguments.js",
	"eval-code/direct/async-gen-named-func-expr-fn-body-cntns-arguments-var-bind-declare-arguments-and-assign.js",
	"eval-code/direct/async-gen-named-func-expr-fn-body-cntns-arguments-var-bind-declare-arguments.js",
	"eval-code/direct/func-decl-fn-body-cntns-arguments-func-decl-declare-arguments-and-assign.js",
	"eval-code/direct/func-decl-fn-body-cntns-arguments-func-decl-declare-arguments.js",
	"eval-code/direct/func-decl-fn-body-cntns-arguments-lex-bind-declare-arguments-and-assign.js",
	"eval-code/direct/func-decl-fn-body-cntns-arguments-lex-bind-declare-arguments.js",
	"eval-code/direct/func-decl-fn-body-cntns-arguments-var-bind-declare-arguments-and-assign.js",
	"eval-code/direct/func-decl-fn-body-cntns-arguments-var-bind-declare-arguments.js",
	"eval-code/direct/func-decl-no-pre-existing-arguments-bindings-are-present-declare-arguments-and-assign.js",
	"eval-code/direct/func-decl-no-pre-existing-arguments-bindings-are-present-declare-arguments.js",
	"eval-code/direct/func-expr-fn-body-cntns-arguments-func-decl-declare-arguments-and-assign.js",
	"eval-code/direct/func-expr-fn-body-cntns-arguments-func-decl-declare-arguments.js",
	"eval-code/direct/func-expr-fn-body-cntns-arguments-lex-bind-declare-arguments-and-assign.js",
	"eval-code/direct/func-expr-fn-body-cntns-arguments-lex-bind-declare-arguments.js",
	"eval-code/direct/func-expr-fn-body-cntns-arguments-var-bind-declare-arguments-and-assign.js",
	"eval-code/direct/func-expr-fn-body-cntns-arguments-var-bind-declare-arguments.js",
	"eval-code/direct/func-expr-no-pre-existing-arguments-bindings-are-present-declare-arguments-and-assign.js",
	"eval-code/direct/func-expr-no-pre-existing-arguments-bindings-are-present-declare-arguments.js",
	"eval-code/direct/gen-func-decl-fn-body-cntns-arguments-func-decl-declare-arguments-and-assign.js",
	"eval-code/direct/gen-func-decl-fn-body-cntns-arguments-func-decl-declare-arguments.js",
	"eval-code/direct/gen-func-decl-fn-body-cntns-arguments-lex-bind-declare-arguments-and-assign.js",
	"eval-code/direct/gen-func-decl-fn-body-cntns-arguments-lex-bind-declare-arguments.js",
	"eval-code/direct/gen-func-decl-fn-body-cntns-arguments-var-bind-declare-arguments-and-assign.js",
	"eval-code/direct/gen-func-decl-fn-body-cntns-arguments-var-bind-declare-arguments.js",
	"eval-code/direct/gen-func-decl-no-pre-existing-arguments-bindings-are-present-declare-arguments-and-assign.js",
	"eval-code/direct/gen-func-decl-no-pre-existing-arguments-bindings-are-present-declare-arguments.js",
	"eval-code/direct/gen-func-expr-named-fn-body-cntns-arguments-func-decl-declare-arguments-and-assign.js",
	"eval-code/direct/gen-func-expr-named-fn-body-cntns-arguments-func-decl-declare-arguments.js",
	"eval-code/direct/gen-func-expr-named-fn-body-cntns-arguments-lex-bind-declare-arguments-and-assign.js",
	"eval-code/direct/gen-func-expr-named-fn-body-cntns-arguments-lex-bind-declare-arguments.js",
	"eval-code/direct/gen-func-expr-named-fn-body-cntns-arguments-var-bind-declare-arguments-and-assign.js",
	"eval-code/direct/gen-func-expr-named-fn-body-cntns-arguments-var-bind-declare-arguments.js",
	"eval-code/direct/gen-func-expr-named-no-pre-existing-arguments-bindings-are-present-declare-arguments-and-assign.js",
	"eval-code/direct/gen-func-expr-named-no-pre-existing-arguments-bindings-are-present-declare-arguments.js",
	"eval-code/direct/gen-func-expr-nameless-fn-body-cntns-arguments-func-decl-declare-arguments-and-assign.js",
	"eval-code/direct/gen-func-expr-nameless-fn-body-cntns-arguments-func-decl-declare-arguments.js",
	"eval-code/direct/gen-func-expr-nameless-fn-body-cntns-arguments-lex-bind-declare-arguments-and-assign.js",
	"eval-code/direct/gen-func-expr-nameless-fn-body-cntns-arguments-lex-bind-declare-arguments.js",
	"eval-code/direct/gen-func-expr-nameless-fn-body-cntns-arguments-var-bind-declare-arguments-and-assign.js",
	"eval-code/direct/gen-func-expr-nameless-fn-body-cntns-arguments-var-bind-declare-arguments.js",
	"eval-code/direct/gen-func-expr-nameless-no-pre-existing-arguments-bindings-are-present-declare-arguments-and-assign.js",
	"eval-code/direct/gen-func-expr-nameless-no-pre-existing-arguments-bindings-are-present-declare-arguments.js",
	"eval-code/direct/gen-meth-fn-body-cntns-arguments-func-decl-declare-arguments-and-assign.js",
	"eval-code/direct/gen-meth-fn-body-cntns-arguments-func-decl-declare-arguments.js",
	"eval-code/direct/gen-meth-fn-body-cntns-arguments-lex-bind-declare-arguments-and-assign.js",
	"eval-code/direct/gen-meth-fn-body-cntns-arguments-lex-bind-declare-arguments.js",
	"eval-code/direct/gen-meth-fn-body-cntns-arguments-var-bind-declare-arguments-and-assign.js",
	"eval-code/direct/gen-meth-fn-body-cntns-arguments-var-bind-declare-arguments.js",
	"eval-code/direct/gen-meth-no-pre-existing-arguments-bindings-are-present-declare-arguments-and-assign.js",
	"eval-code/direct/gen-meth-no-pre-existing-arguments-bindings-are-present-declare-arguments.js",
	"eval-code/direct/meth-fn-body-cntns-arguments-func-decl-declare-arguments-and-assign.js",
	"eval-code/direct/meth-fn-body-cntns-arguments-func-decl-declare-arguments.js",
	"eval-code/direct/meth-fn-body-cntns-arguments-lex-bind-declare-arguments-and-assign.js",
	"eval-code/direct/meth-fn-body-cntns-arguments-lex-bind-declare-arguments.js",
	"eval-code/direct/meth-fn-body-cntns-arguments-var-bind-declare-arguments-and-assign.js",
	"eval-code/direct/meth-fn-body-cntns-arguments-var-bind-declare-arguments.js",
	"eval-code/direct/meth-no-pre-existing-arguments-bindings-are-present-declare-arguments-and-assign.js",
	"eval-code/direct/meth-no-pre-existing-arguments-bindings-are-present-declare-arguments.js",
	"eval-code/direct/async-gen-func-decl-no-pre-existing-arguments-bindings-are-present-declare-arguments.js",
	"eval-code/direct/async-gen-func-decl-no-pre-existing-arguments-bindings-are-present-declare-arguments-and-assign.js",
	"eval-code/direct/async-gen-func-expr-fn-body-cntns-arguments-var-bind-declare-arguments.js",
	"eval-code/direct/async-gen-func-expr-fn-body-cntns-arguments-var-bind-declare-arguments-and-assign.js",
	"eval-code/direct/async-gen-func-expr-fn-body-cntns-arguments-lex-bind-declare-arguments.js",
	"eval-code/direct/async-gen-func-expr-fn-body-cntns-arguments-lex-bind-declare-arguments-and-assign.js",
	"eval-code/direct/async-gen-func-expr-fn-body-cntns-arguments-func-decl-declare-arguments.js",
	"eval-code/direct/async-gen-func-expr-fn-body-cntns-arguments-func-decl-declare-arguments-and-assign.js",
	"eval-code/direct/async-gen-func-expr-no-pre-existing-arguments-bindings-are-present-declare-arguments-and-assign.js",
	"eval-code/direct/async-gen-meth-fn-body-cntns-arguments-var-bind-declare-arguments-and-assign.js",
	"eval-code/direct/async-gen-meth-fn-body-cntns-arguments-lex-bind-declare-arguments.js",
	"eval-code/direct/async-gen-meth-fn-body-cntns-arguments-lex-bind-declare-arguments-and-assign.js",
	"eval-code/direct/async-gen-meth-fn-body-cntns-arguments-func-decl-declare-arguments.js",
	"eval-code/direct/async-gen-meth-fn-body-cntns-arguments-func-decl-declare-arguments-and-assign.js",
	"eval-code/direct/async-gen-func-expr-no-pre-existing-arguments-bindings-are-present-declare-arguments.js",
	"eval-code/direct/async-gen-named-func-expr-fn-body-cntns-arguments-lex-bind-declare-arguments-and-assign.js",
	"eval-code/direct/async-gen-named-func-expr-fn-body-cntns-arguments-func-decl-declare-arguments.js",
	"eval-code/direct/async-gen-named-func-expr-fn-body-cntns-arguments-func-decl-declare-arguments-and-assign.js",
	"eval-code/direct/async-gen-meth-no-pre-existing-arguments-bindings-are-present-declare-arguments.js",
	"eval-code/direct/async-gen-meth-no-pre-existing-arguments-bindings-are-present-declare-arguments-and-assign.js",
	"eval-code/direct/async-gen-meth-fn-body-cntns-arguments-var-bind-declare-arguments.js",
	"eval-code/direct/async-gen-named-func-expr-no-pre-existing-arguments-bindings-are-present-declare-arguments-and-assign.js",
	"eval-code/direct/async-gen-named-func-expr-no-pre-existing-arguments-bindings-are-present-declare-arguments.js"
];
/* cspell:enable */

// Host bugs, not webpack ones: running the unbundled test262 file in a plain
// `vm` context fails exactly the same way.
/* cspell:disable */
const knownHostEvalBugs = [
	// V8 lets `function NaN(){}` be declared, so eval's declarations are
	// not abandoned and the `var` beside it reaches the global after all
	"eval-code/direct/non-definable-function-with-function.js",
	"eval-code/direct/non-definable-function-with-variable.js",
	"eval-code/indirect/non-definable-function-with-function.js",
	"eval-code/indirect/non-definable-function-with-variable.js"
];
/* cspell:enable */

// `import()` stringifies its argument, so these ask for a name nothing
// resolves ("[object Promise]", "object") and reject, as the spec requires.
const UNRESOLVED_SPECIFIER = /Cannot find module/;

// These abandon a rejected promise on purpose. jest blames the running test,
// so the count and reason are asserted and cleared below.
const expectedAbandonedRejections = new Map([
	[
		"statements/async-function/evaluation-body.js",
		{ count: 1, reason: /resolver/ }
	],
	[
		"expressions/optional-chaining/member-expression-async-identifier.js",
		{ count: 1, reason: /^undefined$/ }
	],
	[
		"expressions/dynamic-import/assignment-expression/unary-expr.js",
		{ count: 8, reason: UNRESOLVED_SPECIFIER }
	],
	[
		"expressions/dynamic-import/syntax/valid/nested-block-labeled-nested-imports.js",
		{ count: 2, reason: UNRESOLVED_SPECIFIER }
	],
	[
		"expressions/dynamic-import/syntax/valid/nested-block-nested-imports.js",
		{ count: 2, reason: UNRESOLVED_SPECIFIER }
	],
	[
		"expressions/dynamic-import/syntax/valid/nested-do-while-nested-imports.js",
		{ count: 2, reason: UNRESOLVED_SPECIFIER }
	],
	[
		"expressions/dynamic-import/syntax/valid/nested-else-braceless-nested-imports.js",
		{ count: 2, reason: UNRESOLVED_SPECIFIER }
	],
	[
		"expressions/dynamic-import/syntax/valid/nested-else-nested-imports.js",
		{ count: 2, reason: UNRESOLVED_SPECIFIER }
	],
	[
		"expressions/dynamic-import/syntax/valid/nested-if-braceless-nested-imports.js",
		{ count: 2, reason: UNRESOLVED_SPECIFIER }
	],
	[
		"expressions/dynamic-import/syntax/valid/nested-if-nested-imports.js",
		{ count: 2, reason: UNRESOLVED_SPECIFIER }
	],
	[
		"expressions/dynamic-import/syntax/valid/nested-while-nested-imports.js",
		{ count: 2, reason: UNRESOLVED_SPECIFIER }
	],
	[
		"expressions/dynamic-import/syntax/valid/nested-with-expression-nested-imports.js",
		{ count: 2, reason: UNRESOLVED_SPECIFIER }
	],
	[
		"expressions/dynamic-import/syntax/valid/nested-with-nested-imports.js",
		{ count: 2, reason: UNRESOLVED_SPECIFIER }
	],
	[
		"expressions/dynamic-import/syntax/valid/top-level-nested-imports.js",
		{ count: 2, reason: UNRESOLVED_SPECIFIER }
	]
]);

/* cspell:disable */
// Fail identically unbundled in a plain `vm` on the pinned Node.js, so the
// divergence is the host's and not webpack's.
const knownHostBugs = [
	// Adding a private field to a non-extensible object must throw, which the
	// pinned Node.js does not do, so it fails the same way unbundled.
	"import/import-defer/evaluation-triggers/ignore-private-name-access.js",
	"destructuring/binding/keyed-destructuring-property-reference-target-evaluation-order-with-bindings.js",
	"expressions/assignment/S11.13.1_A5_T1.js",
	"expressions/assignment/S11.13.1_A5_T2.js",
	"expressions/assignment/S11.13.1_A5_T3.js",
	"expressions/assignment/S11.13.1_A6_T1.js",
	"expressions/assignment/S11.13.1_A6_T2.js",
	"expressions/assignment/S11.13.1_A6_T3.js",
	"statements/class/elements/private-class-field-on-nonextensible-objects.js",
	"statements/class/subclass/private-class-field-on-nonextensible-return-override.js",
	"statements/variable/binding-resolution.js",
	"statements/with/get-binding-value-call-with-proxy-env.js",
	"statements/with/get-mutable-binding-binding-deleted-in-get-unscopables-strict-mode.js",
	"statements/with/get-binding-value-idref-with-proxy-env.js",
	"statements/with/set-mutable-binding-binding-deleted-in-get-unscopables-strict-mode.js",
	"statements/with/set-mutable-binding-binding-deleted-with-typed-array-in-proto-chain-strict-mode.js",
	"statements/with/set-mutable-binding-idref-compound-assign-with-proxy-env.js",
	"statements/with/set-mutable-binding-idref-with-proxy-env.js",
	"statements/with/unscopables-inc-dec.js",
	// `super[x]` must read the this binding before evaluating `x`, so the
	// `super()` in the index of a `delete` must not run. V8 evaluates it.
	"expressions/delete/super-property-uninitialized-this.js",
	// The store to an unresolvable name must throw before its right side
	// creates that name. V8 resolves it afterwards and finds it.
	"identifier-resolution/assign-to-global-undefined.js"
];
/* cspell:enable */

// V8 rejects escaped `get`/`set` fields before a line break. Minification
// prints equivalent syntax the engine accepts, so only unminified modes need this.
const knownUnminifiedHostBugs = [
	"expressions/class/elements/escaped-get-field-asi-before-comment.js",
	"expressions/class/elements/escaped-get-field-asi-before-computed-field.js",
	"expressions/class/elements/escaped-get-field-asi-before-field.js",
	"expressions/class/elements/escaped-get-field-asi-before-method.js",
	"expressions/class/elements/escaped-get-field-asi-before-private-field.js",
	"expressions/class/elements/escaped-set-field-asi-before-comment.js",
	"expressions/class/elements/escaped-set-field-asi-before-computed-field.js",
	"expressions/class/elements/escaped-set-field-asi-before-field.js",
	"expressions/class/elements/escaped-set-field-asi-before-method.js",
	"expressions/class/elements/escaped-set-field-asi-before-private-field.js",
	"statements/class/elements/escaped-get-field-asi-before-comment.js",
	"statements/class/elements/escaped-get-field-asi-before-computed-field.js",
	"statements/class/elements/escaped-get-field-asi-before-field.js",
	"statements/class/elements/escaped-get-field-asi-before-method.js",
	"statements/class/elements/escaped-get-field-asi-before-private-field.js",
	"statements/class/elements/escaped-set-field-asi-before-comment.js",
	"statements/class/elements/escaped-set-field-asi-before-computed-field.js",
	"statements/class/elements/escaped-set-field-asi-before-field.js",
	"statements/class/elements/escaped-set-field-asi-before-method.js",
	"statements/class/elements/escaped-set-field-asi-before-private-field.js"
];

const knownV8WithBugs = [
	"expressions/compound-assignment/S11.13.2_A5.10_T1.js",
	"expressions/compound-assignment/S11.13.2_A5.10_T2.js",
	"expressions/compound-assignment/S11.13.2_A5.10_T3.js",
	"expressions/compound-assignment/S11.13.2_A5.11_T1.js",
	"expressions/compound-assignment/S11.13.2_A5.11_T2.js",
	"expressions/compound-assignment/S11.13.2_A5.11_T3.js",
	"expressions/compound-assignment/S11.13.2_A5.1_T1.js",
	"expressions/compound-assignment/S11.13.2_A5.1_T2.js",
	"expressions/compound-assignment/S11.13.2_A5.1_T3.js",
	"expressions/compound-assignment/S11.13.2_A5.2_T1.js",
	"expressions/compound-assignment/S11.13.2_A5.2_T2.js",
	"expressions/compound-assignment/S11.13.2_A5.2_T3.js",
	"expressions/compound-assignment/S11.13.2_A5.3_T1.js",
	"expressions/compound-assignment/S11.13.2_A5.3_T2.js",
	"expressions/compound-assignment/S11.13.2_A5.3_T3.js",
	"expressions/compound-assignment/S11.13.2_A5.4_T1.js",
	"expressions/compound-assignment/S11.13.2_A5.4_T2.js",
	"expressions/compound-assignment/S11.13.2_A5.4_T3.js",
	"expressions/compound-assignment/S11.13.2_A5.5_T1.js",
	"expressions/compound-assignment/S11.13.2_A5.5_T2.js",
	"expressions/compound-assignment/S11.13.2_A5.5_T3.js",
	"expressions/compound-assignment/S11.13.2_A5.6_T1.js",
	"expressions/compound-assignment/S11.13.2_A5.6_T2.js",
	"expressions/compound-assignment/S11.13.2_A5.6_T3.js",
	"expressions/compound-assignment/S11.13.2_A5.7_T1.js",
	"expressions/compound-assignment/S11.13.2_A5.7_T2.js",
	"expressions/compound-assignment/S11.13.2_A5.7_T3.js",
	"expressions/compound-assignment/S11.13.2_A5.8_T1.js",
	"expressions/compound-assignment/S11.13.2_A5.8_T2.js",
	"expressions/compound-assignment/S11.13.2_A5.8_T3.js",
	"expressions/compound-assignment/S11.13.2_A5.9_T1.js",
	"expressions/compound-assignment/S11.13.2_A5.9_T2.js",
	"expressions/compound-assignment/S11.13.2_A5.9_T3.js",
	"expressions/compound-assignment/S11.13.2_A6.10_T1.js",
	"expressions/compound-assignment/S11.13.2_A6.11_T1.js",
	"expressions/compound-assignment/S11.13.2_A6.1_T1.js",
	"expressions/compound-assignment/S11.13.2_A6.2_T1.js",
	"expressions/compound-assignment/S11.13.2_A6.3_T1.js",
	"expressions/compound-assignment/S11.13.2_A6.4_T1.js",
	"expressions/compound-assignment/S11.13.2_A6.5_T1.js",
	"expressions/compound-assignment/S11.13.2_A6.6_T1.js",
	"expressions/compound-assignment/S11.13.2_A6.7_T1.js",
	"expressions/compound-assignment/S11.13.2_A6.8_T1.js",
	"expressions/compound-assignment/S11.13.2_A6.9_T1.js"
];

const knownV8PrefixAndPostfixBugs = [
	// Updates lose the original reference or convert a computed key twice.
	"expressions/prefix-decrement/S11.4.5_A6_T3.js",
	"expressions/prefix-decrement/S11.4.5_A5_T3.js",
	"expressions/prefix-decrement/S11.4.5_A5_T2.js",
	"expressions/prefix-decrement/S11.4.5_A5_T1.js",
	"expressions/prefix-increment/S11.4.4_A6_T3.js",
	"expressions/prefix-increment/S11.4.4_A5_T3.js",
	"expressions/prefix-increment/S11.4.4_A5_T2.js",
	"expressions/prefix-increment/S11.4.4_A5_T1.js",
	"expressions/postfix-decrement/S11.3.2_A6_T3.js",
	"expressions/postfix-decrement/S11.3.2_A5_T3.js",
	"expressions/postfix-decrement/S11.3.2_A5_T2.js",
	"expressions/postfix-decrement/S11.3.2_A5_T1.js",
	"expressions/postfix-increment/S11.3.1_A6_T3.js",
	"expressions/postfix-increment/S11.3.1_A5_T3.js",
	"expressions/postfix-increment/S11.3.1_A5_T2.js",
	"expressions/postfix-increment/S11.3.1_A5_T1.js"
];

// A compound or logical assignment to `o[k]` converts `k` to a key once; V8
// converts it again for the store, so `toString` runs twice.
const knownV8ToPropertyKeyOnceBugs = [
	/* cspell:disable */
	"expressions/compound-assignment/left-hand-side-property-reference-topropertykey-once-add.js",
	"expressions/compound-assignment/left-hand-side-property-reference-topropertykey-once-sub.js",
	"expressions/compound-assignment/left-hand-side-property-reference-topropertykey-once-mult.js",
	"expressions/compound-assignment/left-hand-side-property-reference-topropertykey-once-div.js",
	"expressions/compound-assignment/left-hand-side-property-reference-topropertykey-once-mod.js",
	"expressions/compound-assignment/left-hand-side-property-reference-topropertykey-once-exp.js",
	"expressions/compound-assignment/left-hand-side-property-reference-topropertykey-once-lshift.js",
	"expressions/compound-assignment/left-hand-side-property-reference-topropertykey-once-rshift.js",
	"expressions/compound-assignment/left-hand-side-property-reference-topropertykey-once-srshift.js",
	"expressions/compound-assignment/left-hand-side-property-reference-topropertykey-once-bitand.js",
	"expressions/compound-assignment/left-hand-side-property-reference-topropertykey-once-bitor.js",
	"expressions/compound-assignment/left-hand-side-property-reference-topropertykey-once-bitxor.js",
	"expressions/logical-assignment/lgcl-and-assignment-operator-topropertykey-once.js",
	"expressions/logical-assignment/lgcl-or-assignment-operator-topropertykey-once.js",
	"expressions/logical-assignment/lgcl-nullish-assignment-operator-topropertykey-once.js"
	/* cspell:enable */
];

const knownV8Bugs = [
	...knownV8EvalBugs,
	...knownHostEvalBugs,
	...knownV8WithBugs,
	...knownHostBugs,
	...knownV8PrefixAndPostfixBugs,
	...knownV8ToPropertyKeyOnceBugs
];

// cspell:ignore fnames DONT

// test262 breaks on purpose what minified code is assumed not to, so the
// minified mode builds with those assumptions off.
const MINIFY_OPTIONS = {
	compress: {
		passes: 2,
		// It reads properties that throw: of `null`, or through a getter.
		pure_getters: false,
		// It converts objects whose `valueOf` or `toString` runs code or throws.
		pure_conversions: false,
		// It extends what is no constructor.
		pure_heritage: false
	},
	// It reads functions' and classes' `name`.
	keep_fnames: true,
	keep_classnames: true
};

// test262 cases the minified mode fails, by `name (scenario)`, grouped by why.
// Each still runs and must fail; one passing fails the suite until removed, so
// the entries are what webpack's `correct` phase has left to fix.
/* cspell:disable */
/** @type {{ reason: string, tests: string[] }[]} */
const MINIFIED_FAILURES = [
	{
		reason:
			"a function in a block keeps its name where the outer `let` of that name is dropped or renamed, so Annex B hoists it to the function",
		tests: [
			"annexB/language/function-code/switch-case-func-skip-early-err-block.js (sloppy)",
			"annexB/language/function-code/switch-case-func-skip-early-err-for-in.js (sloppy)",
			"annexB/language/function-code/switch-case-func-skip-early-err-for-of.js (sloppy)",
			"annexB/language/function-code/switch-case-func-skip-early-err-for.js (sloppy)",
			"annexB/language/function-code/switch-case-func-skip-early-err-switch.js (sloppy)",
			"annexB/language/function-code/switch-case-func-skip-early-err-try.js (sloppy)",
			"annexB/language/function-code/switch-dflt-func-skip-early-err-block.js (sloppy)",
			"annexB/language/function-code/switch-dflt-func-skip-early-err-for-in.js (sloppy)",
			"annexB/language/function-code/switch-dflt-func-skip-early-err-for-of.js (sloppy)",
			"annexB/language/function-code/switch-dflt-func-skip-early-err-for.js (sloppy)",
			"annexB/language/function-code/switch-dflt-func-skip-early-err-switch.js (sloppy)",
			"annexB/language/function-code/switch-dflt-func-skip-early-err-try.js (sloppy)",
			"annexB/language/global-code/switch-case-global-skip-early-err-block.js (sloppy)",
			"annexB/language/global-code/switch-case-global-skip-early-err-for-in.js (sloppy)",
			"annexB/language/global-code/switch-case-global-skip-early-err-for-of.js (sloppy)",
			"annexB/language/global-code/switch-case-global-skip-early-err-for.js (sloppy)",
			"annexB/language/global-code/switch-case-global-skip-early-err-switch.js (sloppy)",
			"annexB/language/global-code/switch-case-global-skip-early-err-try.js (sloppy)",
			"annexB/language/global-code/switch-dflt-global-skip-early-err-block.js (sloppy)",
			"annexB/language/global-code/switch-dflt-global-skip-early-err-for-in.js (sloppy)",
			"annexB/language/global-code/switch-dflt-global-skip-early-err-for-of.js (sloppy)",
			"annexB/language/global-code/switch-dflt-global-skip-early-err-for.js (sloppy)",
			"annexB/language/global-code/switch-dflt-global-skip-early-err-switch.js (sloppy)",
			"annexB/language/global-code/switch-dflt-global-skip-early-err-try.js (sloppy)"
		]
	},
	{
		reason:
			"an unused `new` of a built-in collection or buffer is dropped, though a replaced `set` or `add` or a refused option throws",
		tests: [
			"built-ins/ArrayBuffer/options-maxbytelength-allocation-limit.js (sloppy)",
			"built-ins/ArrayBuffer/options-maxbytelength-allocation-limit.js (strict)",
			"built-ins/ArrayBuffer/options-maxbytelength-diminuitive.js (sloppy)",
			"built-ins/ArrayBuffer/options-maxbytelength-diminuitive.js (strict)",
			"built-ins/ArrayBuffer/options-maxbytelength-excessive.js (sloppy)",
			"built-ins/ArrayBuffer/options-maxbytelength-excessive.js (strict)",
			"built-ins/ArrayBuffer/options-maxbytelength-negative.js (sloppy)",
			"built-ins/ArrayBuffer/options-maxbytelength-negative.js (strict)",
			"built-ins/Map/get-set-method-failure.js (sloppy)",
			"built-ins/Map/get-set-method-failure.js (strict)",
			"built-ins/Map/map-iterable-throws-when-set-is-not-callable.js (sloppy)",
			"built-ins/Map/map-iterable-throws-when-set-is-not-callable.js (strict)",
			"built-ins/Set/set-get-add-method-failure.js (sloppy)",
			"built-ins/Set/set-get-add-method-failure.js (strict)",
			"built-ins/Set/set-iterable-throws-when-add-is-not-callable.js (sloppy)",
			"built-ins/Set/set-iterable-throws-when-add-is-not-callable.js (strict)",
			"built-ins/WeakMap/get-set-method-failure.js (sloppy)",
			"built-ins/WeakMap/get-set-method-failure.js (strict)",
			"built-ins/WeakMap/set-not-callable-throws.js (sloppy)",
			"built-ins/WeakMap/set-not-callable-throws.js (strict)",
			"built-ins/WeakSet/add-not-callable-throws.js (sloppy)",
			"built-ins/WeakSet/add-not-callable-throws.js (strict)",
			"built-ins/WeakSet/get-add-method-failure.js (sloppy)",
			"built-ins/WeakSet/get-add-method-failure.js (strict)"
		]
	},
	{
		reason:
			"an unused computed key is dropped, though converting it to a property key throws",
		tests: [
			"staging/sm/expressions/computed-property-side-effects.js (sloppy)",
			"staging/sm/expressions/computed-property-side-effects.js (strict)"
		]
	},
	{
		reason: "it reads a function's source, which minifying changes",
		tests: [
			"staging/sm/async-functions/toString.js (sloppy)",
			"staging/sm/async-functions/toString.js (strict)",
			"staging/sm/class/parenExprToString.js (sloppy)",
			"staging/sm/class/parenExprToString.js (strict)",
			"staging/sm/generators/runtime.js (sloppy)",
			"staging/sm/generators/runtime.js (strict)"
		]
	}
];
/* cspell:enable */

// The cases listed as failing that passed, which the suite reports together so
// one run names every entry to retire rather than one of them.
/** @type {string[]} */
const stale = [];

// The minified mode's failing tests, by `name (scenario)`, with the reason.
/** @type {Map<string, string>} */
const minifiedFailures = new Map();
for (const { reason, tests } of MINIFIED_FAILURES) {
	for (const test of tests) minifiedFailures.set(test, reason);
}

/**
 * @typedef {object} CaseBuild
 * @property {Stats} stats the build's stats
 * @property {Map<string, string | Buffer>} assets what the minimizer was given, by asset name
 * @property {Pick<Stats["compilation"], "errors" | "warnings">} beforeMinify the errors and warnings before the minimizer ran, which are webpack's own
 */

// Each mode the suite builds with, and the bundles of it that run. Production
// runs as webpack wrote it, so what fails there is webpack's own, then as its
// printer minified it: `minimize` only adds the minimizer, so one build has both.
/** @type {{ mode: "development" | "production", bundles: { label: string, minify?: "printer" }[] }[]} */
const MODES = [
	{ mode: "development", bundles: [{ label: "" }] },
	{
		mode: "production",
		bundles: [
			{ label: ", unminified" },
			{ label: ", minified", minify: "printer" }
		]
	}
];

/** @typedef {"module" | "strict" | "sloppy"} Scenario */
/** @typedef {Map<string, VmModule>} ModuleCache */
/** @typedef {{ evalScript: (code: string, options?: RunningCodeOptions) => RuntimeValue, detachArrayBuffer: (buffer: ArrayBuffer) => null, gc: () => void, createRealm: () => Host, global?: Context }} Host the `$262` object */
/**
 * @typedef {object} CompileOptions
 * @property {"error" | false=} exportsPresence how a missing export is reported
 * @property {((input: Input) => void)=} onMinifierInput called with what the minimizer is given
 * @property {(diagnostics: CaseBuild["beforeMinify"]) => void} onBeforeMinify called before the minimizer runs
 */

/**
 * @param {string} entry the entry file
 * @param {Scenario} scenario how the case runs
 * @param {CompileOptions & Pick<Configuration, "mode" | "output">} options what this build adds
 * @returns {Promise<Stats>} the build's stats
 */
const compile = async (entry, scenario, options) =>
	new Promise((resolve, reject) => {
		const {
			exportsPresence = false,
			onMinifierInput,
			onBeforeMinify,
			...webpackOptions
		} = options;
		const compiler = webpack({
			...webpackOptions,
			entry,
			context: path.dirname(entry),
			output: {
				// A Cyclic Module Record keeps its [[EvaluationError]] forever. Off
				// by default for CommonJS's sake, so the suite opts in.
				strictModuleErrorHandling: true,
				...webpackOptions.output,
				...(scenario === "module" ? { module: true } : { iife: false })
			},
			mode: options.mode || "development",
			target: "node",
			devtool: false,
			stats: "errors-warnings",
			performance: false,
			experiments: {
				deferImport: true,
				sourceImport: true
			},
			optimization: {
				emitOnErrors: true,
				minimize: Boolean(onMinifierInput),
				// The plugin and minify function production uses, run in this process:
				// a worker pool per build would cost more than the build.
				...(onMinifierInput && {
					minimizer: [
						new MinimizerPlugin({
							test: /\.[cm]?js$/i,
							minify: Object.assign(
								(/** @type {MinifyArguments} */ ...args) => {
									onMinifierInput(args[0]);
									return jsMinify(...args);
								},
								jsMinify
							),
							minimizerOptions: MINIFY_OPTIONS,
							parallel: false
						})
					]
				})
			},
			cache: false,
			module: {
				parser: {
					javascript: {
						// For dynamic import test cases
						exprContextRegExp: /.*_FIXTURE\.js$/,
						exprContextRequest: path.dirname(entry),
						exprContextCritical: false,
						// The suite asserts spec namespace semantics, which cost runtime
						// code a normal build should not pay for.
						specNamespaceObject: true,
						// A Script's top-level `this` is the realm's global object, not
						// the exports object a CommonJS module gets.
						topLevelThis: "global",
						// For testing purposes, where the `export` is tested that it is not defined
						exportsPresence,
						reexportExportsPresence: exportsPresence
					}
				},
				rules:
					// For top level await, maybe we can improve our parser to detect and switch to module
					scenario === "module"
						? [
								{
									// Avoid override `type` when we have `bytes` or `text` type
									with: {
										type: (value) => value !== "bytes" && value !== "text"
									},
									test: /\.js$/,
									type: "javascript/esm"
								}
							]
						: [
								// A file without the `module` flag is a Script, and only the
								// Script goal rejects what is legal in a Module.
								{
									test: (/** @type {string} */ resource) => resource === entry,
									// A self-import is a Module, separate from the entry Script.
									issuer: (issuer) => !issuer,
									type: "javascript/dynamic"
								},
								// Whatever the entry reaches through `import()` is a Module,
								// whichever goal the entry itself was parsed under.
								{
									// Avoid override `type` when we have `bytes` or `text` type
									with: {
										type: (value) => value !== "bytes" && value !== "text"
									},
									test: /\.js$/,
									issuer: Boolean,
									type: "javascript/esm"
								},
								// The "strict" directive has to reach the parser, not only the
								// bundle: a sloppy parse accepts what only strict mode rejects.
								...(scenario === "strict"
									? [
											{
												test: (/** @type {string} */ resource) =>
													resource === entry,
												use: strictModeLoader
											}
										]
									: [])
							]
			},
			plugins: [
				(compiler) => {
					compiler.hooks.thisCompilation.tap("Test262", (compilation) => {
						compilation.hooks.processAssets.tap(
							{
								name: "Test262",
								stage:
									webpack.Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE - 1
							},
							() => {
								onBeforeMinify({
									errors: [...compilation.errors],
									warnings: [...compilation.warnings]
								});
							}
						);
					});
				}
			],
			externals: [
				({ context, request }, callback) => {
					// Ignore empty string in dynamic `import`
					if (request === "") {
						return callback(null, "undefined");
					}
					callback();
				}
			]
		});

		compiler.inputFileSystem = /** @type {InputFileSystem} */ (inputFileSystem);
		compiler.outputFileSystem = outputFileSystem;
		compiler.run((err, stats) => {
			if (err) {
				reject(err);
				return;
			}

			compiler.close((err) => {
				if (err) {
					reject(err);
					return;
				}

				resolve(/** @type {Stats} */ (stats));
			});
		});
	});

/**
 * @param {string} meta a case's front matter
 * @param {string} key the list's name
 * @returns {string[]} its items
 */
const extractYamlArray = (meta, key) => {
	// `key: [a, b]`, or a `- a` line for each item
	const match = new RegExp(
		`^${key}:[^\\S\\n]*(?:\\[([^\\]]*)\\]|((?:\\r?\\n\\s*- .*)+))`,
		"m"
	).exec(meta);
	if (!match) return [];

	return (match[1] || match[2] || "")
		.split(/,|\n\s*- /)
		.map((s) => s.trim().replace(/['"]/g, ""))
		.filter(Boolean);
};

/** @typedef {{ features: string[], flags: string[], includes: string[], negative: { phase: string, type: string } | null }} Meta */

/**
 * @param {string} content a case's source
 * @returns {Meta} what its front matter states
 */
const getTest262Meta = (content) => {
	const metaMatch = /\/\*---([\s\S]*?)---\*\//.exec(content);
	if (!metaMatch) {
		return { flags: [], features: [], includes: [], negative: null };
	}

	const meta = metaMatch[1];

	const features = extractYamlArray(meta, "features");
	const flags = extractYamlArray(meta, "flags");

	const includes = extractYamlArray(meta, "includes");

	const negativeMatch = meta.match(
		/negative:[\s\S]*?phase:\s*(\w+)[\s\S]*?type:\s*(\w+)/
	);
	const negative = negativeMatch
		? { phase: negativeMatch[1], type: negativeMatch[2] }
		: null;

	return { features, flags, includes, negative };
};

/**
 * @param {string} currentDir the folder requests resolve from
 * @param {Context=} context the realm modules run in
 * @returns {(modulePath: string) => RuntimeValue} a `require` for it
 */
const createRequire = (currentDir, context) =>
	function require(modulePath) {
		const resolvedPath = path.resolve(
			currentDir,
			modulePath.endsWith(".js") ? modulePath : `${modulePath}.js`
		);

		const code = outputFileSystem.readFileSync(resolvedPath, "utf8");

		const module = { exports: {} };
		const exports = module.exports;

		const wrapper = vm.runInNewContext(
			`(function(exports, require, module, __filename, __dirname) { ${code} \n})`,
			context
		);

		wrapper(
			exports,
			createRequire(path.dirname(resolvedPath)),
			module,
			resolvedPath,
			path.dirname(resolvedPath)
		);

		return module.exports;
	};

// WHY: a case looping forever blocks its worker, where jest's timeout cannot
// fire. Bounded, it fails as that case; the bound leaves a loaded runner time
// for heavy cases (a regexp per code unit) inside jest's 30 s for the build too.
const RUN_TIMEOUT = 20000;

/** @type {((options: { type: "minor" }) => void) | undefined} */
let engineCollectGarbage;

/**
 * Collects garbage whether or not Node.js was started with `--expose-gc`. Only
 * young objects, as a full collection walks all the worker holds, over 1 GB late in a run, and no case checks what was collected.
 * @returns {void}
 */
const collectGarbage = () => {
	if (engineCollectGarbage === undefined) {
		v8.setFlagsFromString("--expose-gc");
		engineCollectGarbage =
			/** @type {(options: { type: "minor" }) => void} */
			(vm.runInNewContext("gc"));
	}
	engineCollectGarbage({ type: "minor" });
};

/**
 * @param {Context} context the realm
 * @returns {Host} its `$262`
 */
const create262Host = (context) => ({
	evalScript(code, options = {}) {
		return vm.runInContext(code, context, { timeout: RUN_TIMEOUT, ...options });
	},
	detachArrayBuffer(buffer) {
		structuredClone(buffer, { transfer: [buffer] });
		return null;
	},
	gc: collectGarbage,
	createRealm() {
		const newContext = vm.createContext(vm.constants.DONT_CONTEXTIFY);
		const newHost = create262Host(newContext);

		newHost.global = newContext;

		return newHost;
	}
});

/**
 * @param {Context} context the realm
 * @param {string} testFile the case
 * @param {ModuleCache} moduleCache the modules loaded so far
 * @returns {(specifier: string, referencing: VmModule | Script) => Promise<VmModule>} what loads an import
 */
const createImportModuleDynamically =
	(context, testFile, moduleCache) => async (specifier, referencing) => {
		const { identifier: from } = /** @type {VmModule} */ (referencing);
		const identifier = path.resolve(path.dirname(from || testFile), specifier);

		const cached = moduleCache.get(identifier);
		if (cached !== undefined) return cached;

		const code = await outputFileSystem.promises.readFile(identifier, "utf8");
		const module = new vm.SourceTextModule(code, {
			context,
			identifier,
			importModuleDynamically: createImportModuleDynamically(
				context,
				testFile,
				moduleCache
			)
		});

		moduleCache.set(identifier, module);

		await module.link(
			createImportModuleDynamically(context, testFile, moduleCache)
		);
		// Evaluate here so `import()` resolves to a fully evaluated module (the
		// Node.js contract for `importModuleDynamically`); otherwise a top-level
		// `await import(...)` never settles.
		await module.evaluate({ timeout: RUN_TIMEOUT });

		return module;
	};

// A case loading a module, itself included: run unbundled nothing links it, so
// it would fail there whatever the engine supports.
const LOADS_MODULES =
	/\bimport\s*[.(]|^\s*(?:import\b|export\b[^;]*\bfrom\s*["'])/m;

/**
 * @param {Context} context the realm
 * @param {string} code the source
 * @param {string} identifier its file
 * @param {string} testFile the case
 * @param {ModuleCache} moduleCache the modules loaded so far
 * @returns {Promise<VmModule>} the evaluated module
 */
const runModule = async (context, code, identifier, testFile, moduleCache) => {
	const module = new vm.SourceTextModule(code, {
		context,
		identifier,
		importModuleDynamically: createImportModuleDynamically(
			context,
			testFile,
			moduleCache
		),
		initializeImportMeta: (meta) => {
			meta.url = url.pathToFileURL(identifier).toString();
		}
	});

	await module.link(
		async () =>
			/** @type {VmModule} */ (/** @type {VmModule | undefined} */ (undefined))
	);
	await module.evaluate({ timeout: RUN_TIMEOUT });

	return module;
};

/**
 * @param {Context} context the realm
 * @param {string} code the source
 * @param {string} identifier its file
 * @param {string} testFile the case
 * @param {ModuleCache} moduleCache the modules loaded so far
 * @param {{ lineOffset?: number, columnOffset?: number }} options where the source starts
 * @returns {Promise<void>} settled once the script and what it queued ran
 */
const runScript = async (
	context,
	code,
	identifier,
	testFile,
	moduleCache,
	options = {}
) => {
	const script = new vm.Script(code, {
		filename: identifier,
		lineOffset: options.lineOffset || 0,
		columnOffset: options.columnOffset || 0,
		importModuleDynamically: createImportModuleDynamically(
			context,
			testFile,
			moduleCache
		)
	});

	script.runInContext(context, {
		displayErrors: true,
		timeout: RUN_TIMEOUT
	});

	await /** @type {Promise<void>} */ (
		new Promise((resolve) => {
			setImmediate(resolve);
		})
	);
};

/**
 * What runs before a case: the strict directive and the harness.
 * @param {Meta} meta what the case states
 * @param {Scenario} scenario how it runs
 * @returns {Promise<string>} the code
 */
const getHarnessCode = async (meta, scenario) => {
	const includes = meta.flags.includes("raw")
		? []
		: [
				"sta.js",
				"assert.js",
				// We override `$MAX_ITERATIONS` below
				...meta.includes.filter((item) => item !== "tcoHelper.js")
			];
	return [
		scenario === "strict" ? "'use strict';" : "",
		...(await Promise.all(includes.map(readHarnessFile)))
	].join("\n");
};

/**
 * @typedef {object} RunOptions
 * @property {Scenario} scenario how the case runs
 * @property {boolean} isAsync whether it ends by calling `$DONE`
 * @property {string} outputPath the folder requests resolve from
 * @property {string} outputFile the file the code is run as
 * @property {string} testFile the case
 */

/**
 * Runs a case in a realm of its own.
 * @param {string} codeBefore what runs before it
 * @param {string} caseCode the case, bundled or as written
 * @param {RunOptions} options how it runs
 * @returns {Promise<void>} settled once it ended, rejected with what it threw
 */
const runInRealm = async (
	codeBefore,
	caseCode,
	{ scenario, isAsync, outputPath, outputFile, testFile }
) => {
	const code = [codeBefore, caseCode].join("\n");
	/** @type {ModuleCache} */
	const moduleCache = new Map();
	// Use the realm's actual global object so global declarations and
	// Object.preventExtensions follow Script semantics.
	const context = vm.createContext(
		vm.constants.DONT_CONTEXTIFY,
		// Module evaluation needs microtasks while top-level await runs.
		scenario === "module" ? {} : { microtaskMode: "afterEvaluate" }
	);
	const sandbox = context;

	sandbox.$MAX_ITERATIONS = 1;

	/** @type {Promise<void> | undefined} */
	let asyncPromise;

	if (isAsync) {
		asyncPromise = new Promise((res, rej) => {
			sandbox.$DONE = (/** @type {Error=} */ err) => {
				if (err) rej(err);
				else res();
			};
		});
	}

	sandbox.globalThis = sandbox;
	sandbox.Buffer = Buffer;
	sandbox.$262 = create262Host(context);
	// For debug
	sandbox.console = console;

	if (scenario === "module") {
		await runModule(context, code, outputFile, testFile, moduleCache);
	} else {
		sandbox.require = createRequire(outputPath, context);
		await runScript(context, code, outputFile, testFile, moduleCache, {
			lineOffset: -codeBefore.split("\n").length
		});
	}

	if (isAsync) {
		await asyncPromise;
	}
};

/**
 * Takes the rejections nothing handled off the running test, which jest would
 * fail for them.
 * @returns {Promise<string[]>} their reasons
 */
const takeAbandonedRejections = async () => {
	// A rejection settles a microtask after the body that abandoned it, so
	// drain before reading jest's tally.
	await /** @type {Promise<void>} */ (
		new Promise((resolve) => {
			setImmediate(resolve);
		})
	);
	const runningTest =
		globalThis.JEST_STATE_SYMBOL &&
		globalThis.JEST_STATE_SYMBOL.currentlyRunningTest;
	const byPromise = runningTest && runningTest.unhandledRejectionErrorByPromise;
	if (!byPromise) return [];
	const reasons = [...byPromise.values()].map((reason) =>
		String(reason && reason.message ? reason.message : reason)
	);
	byPromise.clear();
	return reasons;
};

/**
 * Runs a case as written, to tell what the engine fails from what webpack does.
 * @param {string} content the case's source
 * @param {Meta} meta what it states
 * @param {RunOptions} options how it runs
 * @returns {Promise<{ failed: boolean, abandoned: string[] }>} whether it fails, and the rejections it abandons
 */
const runUnbundled = async (content, meta, options) => {
	let failed = false;
	try {
		await runInRealm(
			await getHarnessCode(meta, options.scenario),
			content,
			options
		);
	} catch (_err) {
		failed = true;
	}
	return { failed, abandoned: await takeAbandonedRejections() };
};

/* cspell:disable */
// The spec rejects `import()` for these link errors; webpack, like rollup,
// esbuild and bun, resolves linking at build time and reports them there.
const linkErrorsAtBuildTime = new Set([
	// A module that fails to resolve is a build error, deferred or not.
	"import/import-defer/errors/resolution-error/import-defer-of-missing-module-fails.js",
	// Assigning to a namespace import is a build error, earlier than the
	// spec's runtime TypeError.
	"module-code/instn-star-binding.js",
	// ambiguous star re-export
	"expressions/dynamic-import/catch/nested-arrow-import-catch-instn-iee-err-ambiguous-import.js",
	"expressions/dynamic-import/catch/nested-async-arrow-function-return-await-instn-iee-err-ambiguous-import.js",
	"expressions/dynamic-import/catch/nested-async-function-await-instn-iee-err-ambiguous-import.js",
	"expressions/dynamic-import/catch/nested-async-function-instn-iee-err-ambiguous-import.js",
	"expressions/dynamic-import/catch/nested-async-function-return-await-instn-iee-err-ambiguous-import.js",
	"expressions/dynamic-import/catch/nested-async-gen-await-instn-iee-err-ambiguous-import.js",
	"expressions/dynamic-import/catch/nested-async-gen-return-await-instn-iee-err-ambiguous-import.js",
	"expressions/dynamic-import/catch/nested-block-import-catch-instn-iee-err-ambiguous-import.js",
	"expressions/dynamic-import/catch/nested-block-labeled-instn-iee-err-ambiguous-import.js",
	"expressions/dynamic-import/catch/nested-do-while-instn-iee-err-ambiguous-import.js",
	"expressions/dynamic-import/catch/nested-else-import-catch-instn-iee-err-ambiguous-import.js",
	"expressions/dynamic-import/catch/nested-function-import-catch-instn-iee-err-ambiguous-import.js",
	"expressions/dynamic-import/catch/nested-if-import-catch-instn-iee-err-ambiguous-import.js",
	"expressions/dynamic-import/catch/nested-while-import-catch-instn-iee-err-ambiguous-import.js",
	"expressions/dynamic-import/catch/top-level-import-catch-instn-iee-err-ambiguous-import.js",

	// circular re-export chain
	"expressions/dynamic-import/catch/nested-arrow-import-catch-instn-iee-err-circular.js",
	"expressions/dynamic-import/catch/nested-async-arrow-function-return-await-instn-iee-err-circular.js",
	"expressions/dynamic-import/catch/nested-async-function-await-instn-iee-err-circular.js",
	"expressions/dynamic-import/catch/nested-async-function-instn-iee-err-circular.js",
	"expressions/dynamic-import/catch/nested-async-function-return-await-instn-iee-err-circular.js",
	"expressions/dynamic-import/catch/nested-async-gen-await-instn-iee-err-circular.js",
	"expressions/dynamic-import/catch/nested-async-gen-return-await-instn-iee-err-circular.js",
	"expressions/dynamic-import/catch/nested-block-import-catch-instn-iee-err-circular.js",
	"expressions/dynamic-import/catch/nested-block-labeled-instn-iee-err-circular.js",
	"expressions/dynamic-import/catch/nested-do-while-instn-iee-err-circular.js",
	"expressions/dynamic-import/catch/nested-else-import-catch-instn-iee-err-circular.js",
	"expressions/dynamic-import/catch/nested-function-import-catch-instn-iee-err-circular.js",
	"expressions/dynamic-import/catch/nested-if-import-catch-instn-iee-err-circular.js",
	"expressions/dynamic-import/catch/nested-while-import-catch-instn-iee-err-circular.js",
	"expressions/dynamic-import/catch/top-level-import-catch-instn-iee-err-circular.js"
]);

const knownBugs = [
	// These global declaration failures reproduce without bundling: V8 uses
	// the wrong error type and creates bindings before failed checks.
	"global-code/script-decl-func-err-non-configurable.js",
	"global-code/script-decl-var-collision.js",

	// The specifier is written inside an `eval`, so this import never reaches
	// the module graph.
	"expressions/dynamic-import/usage-from-eval.js",
	// The spec builds it from the intrinsic %Promise%; our chunk loading reads the
	// global binding, which this test replaces before importing.
	"expressions/dynamic-import/returns-promise.js",
	// The spec aggregates evaluation promises with SafePerformPromiseAll, which
	// never reads `then`; our runtime uses `Promise.all` and `.then` and is seen.
	"expressions/dynamic-import/import-defer/import-defer-transitive-async-module/promise-prototype-then-not-called.js",
	// For the web a sloppy call as an assignment's target fails only once it
	// runs; our parser, like acorn's, refuses it.
	"annexB/language/expressions/assignmenttargettype/callexpression-as-for-in-lhs.js",
	"annexB/language/expressions/assignmenttargettype/callexpression-as-for-of-lhs.js",
	"annexB/language/expressions/assignmenttargettype/callexpression-in-compound-assignment.js",
	"annexB/language/expressions/assignmenttargettype/callexpression-in-postfix-update.js",
	"annexB/language/expressions/assignmenttargettype/callexpression-in-prefix-update.js",
	"annexB/language/expressions/assignmenttargettype/callexpression.js",
	"annexB/language/expressions/assignmenttargettype/cover-callexpression-and-asyncarrowhead.js"
];

// A notified waiter resumes from the engine's own task, after which the realm's
// microtasks never run, so these never end here, bundled or not.
const knownHostHangs = [
	"built-ins/Atomics/waitAsync/bigint/undefined-for-timeout.js",
	"built-ins/Atomics/waitAsync/implicit-infinity-for-timeout.js",
	"built-ins/Atomics/waitAsync/returns-result-object-value-is-promise-resolves-to-ok.js",
	"built-ins/Atomics/waitAsync/undefined-for-timeout.js"
];

// V8 rejects `arguments` labels in class initializers; minification removes them.
const knownUnminifiedBugs = [
	"statements/class/elements/arrow-body-arguments-label.js",
	"statements/class/static-init-arguments-label.js"
];

// A Script runs as CommonJS, which may return at its top level, so webpack
// builds these where the spec rejects them.
const deliberateDivergences = [
	"global-code/return.js",
	"statements/return/S12.9_A1_T1.js",
	"statements/return/S12.9_A1_T2.js",
	"statements/return/S12.9_A1_T3.js",
	"statements/return/S12.9_A1_T4.js",
	"statements/return/S12.9_A1_T5.js",
	"statements/return/S12.9_A1_T6.js",
	"statements/return/S12.9_A1_T7.js",
	"statements/return/S12.9_A1_T8.js",
	"statements/return/S12.9_A1_T9.js",
	"statements/return/S12.9_A1_T10.js"
];
/* cspell:enable */

expectNoDeprecations();

/**
 * Where a case's files are written.
 * @param {string} directory the directory of one kind of bundle
 * @param {string} name the case's name
 * @returns {string} an absolute path of the case alone
 */
const getOutputPath = (directory, name) =>
	path.resolve(
		__dirname,
		"../js/test262-cases",
		directory,
		path.dirname(name),
		path.basename(name, path.extname(name))
	);

// The one build kept, for the bundles of a case that share it.
/** @type {{ key: string | undefined, path: string, result: Promise<CaseBuild> | undefined }} */
const lastBuild = { key: undefined, path: "", result: undefined };

/**
 * Drops the kept build and its output, however many of its bundles ran.
 * @returns {void}
 */
const freeLastBuild = () => {
	if (lastBuild.key === undefined) return;
	if (!needDebug) {
		outputFileSystem.rmSync(lastBuild.path, { recursive: true, force: true });
	}
	lastBuild.key = undefined;
	lastBuild.result = undefined;
};

/**
 * @typedef {object} CasesOptions
 * @property {string} name the suite's name
 * @property {string} baseDirectory the directory under `test/` cases are named from
 * @property {string[]} directories the directories in it whose cases run
 * @property {boolean=} comparesUnbundled whether a failing case that fails unbundled too is the engine's
 */

/**
 * Builds and runs test262's cases.
 * @param {CasesOptions} options which cases run
 * @returns {void}
 */
const describeCases = ({
	name: suiteName,
	baseDirectory,
	directories,
	comparesUnbundled = false
}) => {
	describe(suiteName, () => {
		const baseDir = path.posix.resolve(test262Dir, "./test", baseDirectory);
		// `--parts=<n>` splits the files across workers by a hash of each one's name.
		const testFilesOfPart = directories
			.flatMap((directory) => fs.globSync(`${baseDir}/${directory}/**/*.js`))
			.filter(
				(testFile) =>
					!/_FIXTURE\.js$/i.test(testFile) &&
					isInPart(path.posix.relative(baseDir, testFile))
			);

		for (const { mode, bundles } of MODES) {
			describe(mode, () => {
				for (const testFile of testFilesOfPart) {
					const name = path.posix.relative(baseDir, testFile);
					const content = fs.readFileSync(testFile, "utf8");
					const meta = getTest262Meta(content);

					if (
						meta.negative &&
						!["parse", "runtime", "resolution"].includes(meta.negative.phase)
					) {
						throw new Error(
							`Error in test file "${testFile}", unknown "${meta.negative.phase}" negative phase`
						);
					}

					const isSkipped =
						// Agents are the host's threads: no bundle runs in them.
						/\$262\.agent\b/.test(content) ||
						meta.includes.includes("atomicsHelper.js") ||
						// Decorators and auto-accessors are unsupported. A newline after
						// `accessor` makes these ordinary fields instead.
						(meta.features.includes("decorators") &&
							!name.endsWith(
								"field-definition-accessor-no-line-terminator.js"
							)) ||
						// Source modules and their host are not implemented here. Parse errors
						// and abrupt specifier coercion can run without loading a module.
						((meta.features.includes("source-phase-imports") ||
							meta.features.includes("source-phase-imports-module-source")) &&
							!(meta.negative && meta.negative.phase === "parse") &&
							!name.endsWith(
								"import-source-specifier-tostring-abrupt-rejects.js"
							)) ||
						knownBugs.includes(name) ||
						knownHostHangs.includes(name) ||
						deliberateDivergences.includes(name);
					const bundlesToRun = bundles.filter(
						({ minify }) =>
							!isSkipped &&
							!(minify === undefined && knownUnminifiedBugs.includes(name)) &&
							// These compare a function's source with what was written.
							(minify === undefined || !name.startsWith("built-ins/Function/prototype/toString/"))
					);

					for (const bundle of bundles) {
						if (bundlesToRun.includes(bundle)) continue;

						// eslint-disable-next-line jest/no-disabled-tests
						it.skip(`${name}${bundle.label}`, () => {});
					}

					if (bundlesToRun.length === 0) continue;

					/** @type {Scenario[]} */
					let scenarios;

					if (meta.flags.includes("module")) {
						scenarios = ["module"];
					} else if (meta.flags.includes("raw")) {
						scenarios = ["sloppy"];
					} else if (meta.flags.includes("onlyStrict")) {
						scenarios = ["strict"];
					} else if (meta.flags.includes("noStrict")) {
						scenarios = ["sloppy"];
					} else {
						scenarios = ["sloppy", "strict"];
					}

					const buildPath = getOutputPath(mode, name);

					for (const scenario of scenarios) {
						// A link error is a build error for webpack, not a throw, so the
						// presence checks the other tests disable must be on.
						const isLinkErrorTest =
							(meta.negative && meta.negative.phase === "resolution") ||
							linkErrorsAtBuildTime.has(name);

						const buildKey = `${mode} ${name} ${scenario}`;

						/**
						 * Builds the case once for every bundle of it that runs.
						 * @returns {Promise<CaseBuild>} the build
						 */
						const build = () => {
							if (lastBuild.key === buildKey) {
								return /** @type {Promise<CaseBuild>} */ (lastBuild.result);
							}
							freeLastBuild();
							/** @type {Map<string, string | Buffer>} */
							const assets = new Map();
							/** @type {CaseBuild["beforeMinify"] | undefined} */
							let beforeMinify;
							lastBuild.key = buildKey;
							lastBuild.path = buildPath;
							lastBuild.result = compile(testFile, scenario, {
								mode,
								...(mode === "production" && {
									onMinifierInput: (/** @type {Input} */ input) => {
										for (const asset of Object.keys(input)) {
											assets.set(asset, input[asset]);
										}
									}
								}),
								onBeforeMinify: (diagnostics) => {
									beforeMinify = diagnostics;
								},
								...(isLinkErrorTest && { exportsPresence: "error" }),
								output: { path: buildPath, filename: "main.js" }
							}).then((stats) => ({
								stats,
								assets,
								beforeMinify: beforeMinify || stats.compilation
							}));
							return /** @type {Promise<CaseBuild>} */ (lastBuild.result);
						};

						for (const { label, minify } of bundlesToRun) {
							const isUnminified =
								mode === "production" && minify === undefined;
							const outputPath = isUnminified
								? getOutputPath("production-unminified", name)
								: buildPath;
							const outputFile = path.resolve(outputPath, "./main.js");

							const runCase = async () => {
								if (needDebug) {
									process.stdout.write(
										`Running ${name} ("${scenario}"${label})\n`
									);
								}

								const { stats, assets, beforeMinify } = await build();
								if (isUnminified) {
									for (const { name: asset } of stats.compilation.getAssets()) {
										const file = path.resolve(outputPath, asset);
										outputFileSystem.mkdirSync(path.dirname(file), {
											recursive: true
										});
										outputFileSystem.writeFileSync(
											file,
											assets.has(asset)
												? /** @type {string | Buffer} */ (assets.get(asset))
												: outputFileSystem.readFileSync(
														path.resolve(buildPath, asset)
													)
										);
									}
								}

								if (isLinkErrorTest) {
									// The bundle must not run: linking failed, so the body these
									// tests guard against evaluation was never reached.
									if (beforeMinify.errors.length === 0) {
										throw new Error(
											`Error in test file "${outputFile}" ("${testFile}"), expected a link error`
										);
									}

									return;
								}

								const codeBefore = await getHarnessCode(meta, scenario);
								const isAsync = meta.flags.includes("async");
								const bundledCode = await outputFileSystem.promises.readFile(
									outputFile,
									"utf8"
								);
								/** @type {Error | undefined} */
								let errored;

								try {
									await runInRealm(codeBefore, bundledCode, {
										scenario,
										isAsync,
										outputPath,
										outputFile,
										testFile
									});

									if (meta.negative) {
										throw new Error(
											`Error in test file "${outputFile}" ("${testFile}"), expected ${
												meta.negative.phase === "parse"
													? "parse"
													: meta.negative.phase === "runtime"
														? "runtime"
														: ""
											} error`
										);
									}
								} catch (err) {
									errored = /** @type {Error} */ (err);
								}

								// The engine misses some of what the library cases test, and some
								// abandon a rejection, which the unbundled case tells apart.
								if (comparesUnbundled && !LOADS_MODULES.test(content)) {
									const abandoned = await takeAbandonedRejections();
									if (abandoned.length > 0 || (errored && !meta.negative)) {
										const unbundled = await runUnbundled(content, meta, {
											scenario,
											isAsync,
											outputPath,
											outputFile: testFile,
											testFile
										});
										if (errored && unbundled.failed) return;
										if (
											!errored &&
											abandoned.length !== unbundled.abandoned.length
										) {
											throw new Error(
												`Error in test file "${outputFile}" ("${testFile}"), abandoned rejections: ${JSON.stringify(
													abandoned
												)}, unbundled: ${JSON.stringify(unbundled.abandoned)}`
											);
										}
									}
								}

								const abandoned = expectedAbandonedRejections.get(name);
								if (abandoned !== undefined) {
									const reasons = await takeAbandonedRejections();
									if (
										reasons.length !== abandoned.count ||
										reasons.some((reason) => !abandoned.reason.test(reason))
									) {
										throw new Error(
											`Error in test file "${outputFile}" ("${testFile}"), expected ${
												abandoned.count
											} abandoned rejection(s) matching ${
												abandoned.reason
											} but got ${reasons.length}: ${JSON.stringify(reasons)}`
										);
									}
								}

								if (
									errored &&
									(knownV8Bugs.includes(name) ||
										(minify === undefined &&
											knownUnminifiedHostBugs.includes(name)))
								) {
									return;
								}

								const { warnings, errors } = isUnminified
									? beforeMinify
									: stats.compilation;

								// webpack reports the parse error, or the engine throws it loading the
								// bundle; a bundle that runs into the test's unreachable call is not one.
								const isExpectedParseError =
									errored &&
									meta.negative &&
									meta.negative.phase === "parse" &&
									errors.every((item) => item.name === "ModuleParseError") &&
									(errors.length > 0 ||
										(typeof errored === "object" &&
											errored.name === "SyntaxError"));

								const isExpectedRuntimeError =
									errored &&
									meta.negative &&
									meta.negative.phase === "runtime" &&
									errored.constructor.name === meta.negative.type;

								if (
									errored &&
									!isExpectedParseError &&
									!isExpectedRuntimeError
								) {
									throw new Error(
										`Error in test file "${outputFile}" ("${testFile}")`,
										{
											cause:
												errored instanceof Error ? errored : new Error(errored)
										}
									);
								}

								// The `_FIXTURE` context dependency bundles every fixture beside
								// the test, so a circular reexport in one warns on tests that
								// never import it.
								const unexpectedWarnings = warnings.filter(
									(item) =>
										!/is part of a circular reexport chain in '\.\/[^']*_FIXTURE\.js'/.test(
											item.message
										) &&
										// these pass options only known at runtime on purpose, which
										// webpack can't read import attributes from at build time
										!(
											name.startsWith(
												"expressions/dynamic-import/import-attributes/2nd-param-"
											) &&
											/The import attributes of the import\(\) options can't be determined at build time/.test(
												item.message
											)
										)
								);

								if (
									unexpectedWarnings.length > 0 &&
									// Just syntax test
									name !==
										"module-code/top-level-await/syntax/await-expr-dyn-import.js"
								) {
									throw new Error(
										`Warnings in test file "${outputFile}" ("${testFile}")`,
										{
											cause: new Error(
												`Errors:\n\n${unexpectedWarnings.join("\n")}`
											)
										}
									);
								}

								const hasUnexpectedErrors = errors.some(
									(item) =>
										!/Can't resolve '\.\/THIS_FILE_DOES_NOT_EXIST\.js'/.test(
											String(item)
										) &&
										// `script-code_FIXTURE.js` only parses as a script; webpack
										// reports the `SyntaxError` the test expects at build time
										!(
											item.name === "ModuleParseError" &&
											"module" in item &&
											item.module &&
											/script-code_FIXTURE\.js$/.test(
												/** @type {NormalModule} */ (item.module).resource
											)
										)
								);

								if (!isExpectedParseError && hasUnexpectedErrors) {
									throw new Error(
										`Errors in test file "${outputFile}" ("${testFile}")`,
										{
											cause: new Error(`Errors:\n\n${errors.join("\n")}`)
										}
									);
								}

								if (needDebug) {
									process.stdout.write(
										`Finished ${name} ("${scenario}"${label})\n`
									);
								}
							};
							// A bundle is read only while its case runs, and every one kept
							// would stay on the heap until the part ends.
							const runCaseAndFree = async () => {
								try {
									await runCase();
								} finally {
									// The next build frees the one its bundles share.
									if (isUnminified && !needDebug) {
										outputFileSystem.rmSync(outputPath, {
											recursive: true,
											force: true
										});
									}
								}
							};
							const expected =
								minify === undefined
									? undefined
									: minifiedFailures.get(`${name} (${scenario})`);

							it(`${name} ("${scenario}"${label})`, async () => {
								if (expected === undefined) return runCaseAndFree();
								let failed = false;
								try {
									await runCaseAndFree();
								} catch (_err) {
									failed = true;
								}
								// An async case can fail after its body settles, as a rejection
								// nothing handles; count those as its failure.
								if ((await takeAbandonedRejections()).length > 0) failed = true;
								if (failed) return;
								stale.push(`${minify}: ${name} (${scenario}) — ${expected}`);
							});
						}
					}
				}
			});
		}

		it("should list no case in MINIFIED_FAILURES that passes", () => {
			if (stale.length === 0) return;
			throw new Error(
				`${
					stale.length
				} case(s) in MINIFIED_FAILURES pass now and must leave it:\n${stale.join(
					"\n"
				)}`
			);
		});
	});
};

// eslint-disable-next-line jest/no-export
module.exports.describeCases = describeCases;
