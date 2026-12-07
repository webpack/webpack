"use strict";

// cspell:ignore filedirname hashid wrapperless

require("./helpers/warmup-webpack");

const fs = require("fs");
const path = require("path");
const rimraf = require("rimraf");
const { TestRunner } = require("./harness/runner");
const prepareOptions = require("./helpers/prepareOptions");

/** @import { Compilation, Compiler, Configuration, MultiCompiler } from ".." */

// Every config case built twice, then closed: a rebuild must free the build
// before it, and a closed compiler must free everything. `yarn test:leak` runs
// it; how to read a failure: TESTING_DOCS.md#leak-cases.

const casesPath = path.join(__dirname, "configCases");

// Cases matching `LEAK_CASES` (`category/name`), to check a few by hand.
const filter = process.env.LEAK_CASES
	? new RegExp(process.env.LEAK_CASES)
	: null;

// `LEAK_SHARD=<index>/<count>` runs every `count`th case, from `index`: dealt by
// case, not category, as one category can take most of the run.
const [shardIndex, shardCount] = (process.env.LEAK_SHARD || "1/1")
	.split("/")
	.map(Number);

/**
 * @param {[string, string[]][]} groups each reason, with the cases it explains
 * @returns {Map<string, string>} each case's reason, by `category/name`
 */
const byCase = (groups) => {
	/** @type {Map<string, string>} */
	const reasons = new Map();
	for (const [reason, names] of groups) {
		for (const name of names) reasons.set(name, reason);
	}
	return reasons;
};

// Cases that leak today, by what keeps them, skipped until the fix lands;
// remove the entry with the fix, or the case goes unchecked.
const KNOWN_LEAKS = byCase([
	[
		"the `new URL()` cache or the shared ignored-asset module (#23854, #23855)",
		[
			"analyzable/asset-url-base-uri",
			"analyzable/asset-url-base-uri-deferred",
			"analyzable/asset-url-base-uri-hash",
			"analyzable/asset-url-base-uri-shared-runtime",
			"analyzable/asset-url-deferred-hash-scheme",
			"analyzable/asset-url-function-chunk-filename",
			"analyzable/asset-url-function-public-path",
			"analyzable/asset-url-matrix",
			"analyzable/asset-url-mixed-serving",
			"analyzable/asset-url-relative-public-path",
			"analyzable/asset-url-shared-depths",
			"analyzable/asset-url-templated-public-path",
			"analyzable/asset-url-with-css-consumer",
			"analyzable/asset-url-wrapperless",
			"analyzable/asset-wrapper-retention",
			"analyzable/conformance-reads-only-written-names",
			"analyzable/deferred-before-source-maps",
			"analyzable/ensure-chunk-handlers",
			"analyzable/eval-devtool",
			"analyzable/fullhash-public-path",
			"analyzable/library-module-new-url",
			"analyzable/library-module-shipping",
			"analyzable/protocol-relative-base-uri",
			"analyzable/reference-integrity",
			"analyzable/served-both-ways",
			"analyzable/served-both-ways-with-depth",
			"analyzable/shared-runtime-base-uri",
			"analyzable/startup-hint-href",
			"asset-modules/base-uri",
			"asset-modules/build-http",
			"asset-modules/build-http-merge-conflict",
			"asset-modules/data-url",
			"asset-modules/data-url-broken",
			"asset-modules/data-url-extract",
			"asset-modules/different-query",
			"asset-modules/errored",
			"asset-modules/ignore",
			"asset-modules/input-data-url",
			"asset-modules/input-data-url-encoding",
			"asset-modules/minify-embedded-data-url",
			"asset-modules/minimize-fragment-names",
			"asset-modules/only-hash-url",
			"asset-modules/output-url-hints",
			"asset-modules/resource-hints-host-chunks",
			"asset-modules/resource-hints-manifest",
			"asset-modules/unsafe-cache-13827",
			"asset-modules/url-hint-pathinfo-line-break",
			"asset-modules/url-hints-logical-conditions",
			"asset-modules/url-hints-ssr-manifest",
			"asset-modules/url-module-analyzable",
			"asset-modules/url-module-eval-devtool",
			"asset-modules/url-module-public-path",
			"asset-modules/url-prefetch-preload",
			"asset-modules/url-prefetch-preload-analyzable",
			"asset-modules/url-prefetch-preload-defaults",
			"asset-modules/url-prefetch-preload-warnings",
			"asset-modules/url-relative",
			"asset-modules/url-target-node1",
			"asset-modules/url-target-node2",
			"asset-modules/url-target-node3",
			"asset-modules/url-target-web1",
			"asset-modules/url-target-web2",
			"asset-modules/url-target-webworker1",
			"asset-modules/url-target-webworker2",
			"concatenate-modules/cross-chunk-imports",
			"concatenate-modules/import-module",
			"context-modules/url-and-require-context",
			"css/external-in-node",
			"css/external-in-web",
			"css/no-extra-runtime-with-asset-modules",
			"css/runtime-issue",
			"css/url",
			"dynamic-import/self-import",
			"ecmaVersion/environment-flags",
			"ecmaVersion/es-versions",
			"ecmaVersion/es5-worker",
			"entry/base-uri-relative",
			"entry/entry-base-uri",
			"externals/asset-request-literal",
			"externals/asset-url",
			"externals/non-amd-externals-amd",
			"externals/side-effects-browser-types",
			"externals/side-effects-non-js",
			"filename-template/asset-name-delimiters",
			"html/asset-url-hints-split",
			"html/asset-url-prefetch-preload",
			"html/asset-url-preload-exported-page",
			"html/encoded-urls",
			"html/escaped-urls-in-attributes",
			"html/generated-srcset-urls",
			"html/ignored-source",
			"html/js-css-html",
			"html/minimize-embedded-nested",
			"html/minimize-embedded-script-productions",
			"html/page-text-stays-text",
			"html/resource-hints-none",
			"html/resource-hints-resolve-dependencies",
			"html/url-hints-rules",
			"loader-import-module/css",
			"loader-import-module/css-url-cjs",
			"loader-import-module/css-url-esm",
			"loader-import-module/css-url-esm-auto",
			"loader-import-module/css-url-esm-relative",
			"module/public-path-global-runtime",
			"optimization/minimize-xml",
			"optimization/minimize-xml-legacy-encoding",
			"parsing/bom",
			"parsing/filedirname-request-with-bang",
			"parsing/import-meta-resolve",
			"parsing/import-meta-resolve-bare-specifier",
			"parsing/import-meta-resolve-module-output",
			"parsing/import-meta-resolve-relative",
			"parsing/replacement-token-separation",
			"parsing/top-level-declarations",
			"parsing/url-ignore",
			"performance/analyzable-bailouts",
			"performance/analyzable-bailouts-clean",
			"performance/analyzable-bailouts-error",
			"performance/analyzable-bailouts-no-hints",
			"performance/analyzable-bailouts-stats",
			"plugins/manifest-plugin",
			"plugins/manifest-plugin-asset-named-like-chunk",
			"process-assets/update-info",
			"require/module-require",
			"runtime/base-uri-only-chunk-loading",
			"side-effects/url",
			"target/node-asset-prefetch",
			"target/universal",
			"target/universal-all-module-types",
			"target/universal-url-hints",
			"url/context-options",
			"url/disable-dynamic-url",
			"url/dynamic-template-literals-expr",
			"url/dynamic-url-object",
			"url/import-meta-disabled",
			"url/import-meta-url-directory",
			"url/keep-new-url-module",
			"url/parenthesized-arguments",
			"url/pure-dep",
			"wasm/full-hash-digest-filename",
			"web/base-uri-named-element",
			"worker/classic-worker-module-output",
			"worker/classic-worker-option",
			"worker/ignore",
			"worker/umd-worker",
			"worker/worklet",
			"worker/worklet-disabled"
		]
	],
	[
		"less keeps every less-loader context in its `PluginManager`",
		[
			"css/auto-less-loader",
			"css/css-auto",
			"css/css-loader",
			"css/import",
			"css/local-ident-name",
			"css/prefer-relative-css-import",
			"css/source-map-export-types",
			"html/css-modules",
			"html/css-modules-icss",
			"html/inline-body-lang",
			"layer/context-and-css"
		]
	],
	[
		"a rebuild reuses a module's diagnostics, whose stacks keep the build before (#23863)",
		[
			"css/css-modules",
			"css/css-modules-export-conflicts",
			"css/css-modules-keep-boundaries",
			"css/css-modules-value-at-rule-prelude",
			"css/css-modules-value-nested",
			"css/css-modules-value-resolved-idents",
			"css/css-modules-value-url-import",
			"css/custom-expansion-limit",
			"css/custom-media-long-values",
			"css/custom-media-type-use-limit",
			"css/custom-media-warnings",
			"css/custom-selector-keeps-rules",
			"css/external-import-conditions",
			"css/grid-area-scoping-implicit-import",
			"css/grid-area-scoping-import",
			"css/import-at-middle",
			"css/import-invalid-media",
			"css/import-media-invalid-query-escaped-space",
			"css/namespace",
			"css/parse-errors",
			"css/postcss-modules-plugins",
			"css/pure-parser-options",
			"css/webpack-ignore",
			"errors/assign-to-namespace-import",
			"loader-threads/emit-error",
			"loader-threads/warning-index",
			"parsing/import-meta-webpack-context-errors",
			"parsing/import-options-side-effects",
			"parsing/import-worker-entry-option-warning",
			"parsing/no-estree-objects",
			"parsing/strict-mode-module-output",
			"parsing/strict-mode-module-output-bindings",
			"parsing/strict-mode-module-output-future-defaults",
			"parsing/strict-mode-module-output-semantics",
			"parsing/strict-mode-module-output-semantics-future-defaults",
			"parsing/strict-mode-module-output-severity",
			"parsing/strict-mode-module-output-severity-error"
		]
	],
	[
		"ts-loader keeps the first build's loader context in its per-compiler instance",
		[
			"library/module-reexport-type",
			"require/cjs-and-mjs",
			"typescript/experiments-auto-and-scoped-ts-loader"
		]
	],
	[
		"leaks only after other cases ran; cause not traced yet",
		["lazy-barrel/bare-import", "parsing/hot-and-resolve-request-with-bang"]
	]
]);

// Cases only the config case runner builds as meant, or that hold their build
// on purpose; what keeps them is no leak of webpack's.
const SKIPPED = byCase([
	[
		"its own assertions fail outside the config case runner, and the errors keep the build",
		[
			"concatenate-modules/commonjs-exports-template",
			"concatenate-modules/commonjs-require-asi-position",
			"concatenate-modules/commonjs-unused-reexport-asi-position",
			"concatenate-modules/commonjs-wrapped-assignment-asi-position",
			"concatenate-modules/commonjs-wrapped-assignment-asi-position-output-module",
			"concatenate-modules/commonjs-wrapped-assignment-asi-position-require",
			"concatenate-modules/commonjs-wrapped-body-asi-position",
			"concatenate-modules/commonjs-wrapped-external-new-expression",
			"concatenate-modules/commonjs-wrapped-new-expression-output-module",
			"concatenate-modules/commonjs-wrapped-reference-asi-position",
			"concatenate-modules/commonjs-wrapped-strict-esm-new-expression",
			"externals/side-effects-library-types",
			"lazy-barrel/import-and-reexport-order",
			"lazy-barrel/nested-default-reexport",
			"lazy-barrel/resolved-group-resend",
			"lazy-barrel/star-all-after-named",
			"lazy-barrel/star-unused-import",
			"library/concatenate-modules-named-import-externals",
			"library/modern-module-named-import-externals",
			"library/render-order-issue",
			"optimization/static-export-bindings",
			"side-effects/commonjs-exports-esm-output",
			"side-effects/pure-deferred-import",
			"side-effects/pure-harmony-import",
			"side-effects/pure-module-instantiation"
		]
	],
	[
		"its plugin adds a `done` tap per build, which keeps each compilation",
		["code-generation/release-rendered-module-sources"]
	],
	[
		"requests a local server only the config case runner starts",
		["asset-modules/http-url", "asset-modules/http-url-userinfo"]
	],
	[
		"checks a chunk group only the config case runner's setup creates",
		["chunk-graph/available-modules"]
	],
	[
		"reads a manifest another case writes, which may run on another shard",
		[
			"dll-plugin-entry/1-use-dll",
			"dll-plugin-entry/2-error-non-entry",
			"dll-plugin-side-effects/1-use-dll",
			"dll-plugin/1-issue-10475",
			"dll-plugin/1-use-dll",
			"dll-plugin/2-use-dll-without-scope",
			"dll-plugin/3-use-dll-with-hashid",
			"dll-plugin/4-use-dll-with-contenthash",
			"dll-plugin/5-use-dll-scope-index"
		]
	],
	[
		"its plugin throws inside a tap on purpose, which leaves the build unfinished",
		["errors/plugin-sync-throw"]
	],
	[
		"its `fs.symlink` mock keeps the compiler",
		["output/symlinked-directory-outside"]
	],
	[
		"its plugin expects the config case runner's progress callback",
		["plugins/progress-plugin"]
	],
	[
		"a loader waits on a 2s timer on purpose, which holds the build until it fires",
		["race-conditions/import-module", "race-conditions/load-module"]
	],
	[
		"its plugin wraps a cached source in a closure over the compilation, which the memory cache keeps",
		["source-map/eval-shared-module-namespace"]
	]
]);

/**
 * @param {WeakRef<object>[]} refs what should be collected
 * @returns {Promise<number>} how many are still alive after ten collections 50ms apart, once the job that read them ended
 */
const collect = async (refs) => {
	let alive = refs.length;
	for (let round = 0; round < 10 && alive > 0; round++) {
		// A `WeakRef` keeps its target alive until the job that made or read it ends,
		// what a finalizer frees needs another collection, and file system work a
		// build started but never waited for still holds it until it completes.
		await /** @type {Promise<void>} */ (
			new Promise((resolve) => {
				setTimeout(resolve, 50);
			})
		);
		/** @type {() => void} */ (global.gc)();
		alive = refs.filter((ref) => ref.deref() !== undefined).length;
	}
	// ends the job that read them, so a heap snapshot shows only real retainers
	await /** @type {Promise<void>} */ (
		new Promise((resolve) => {
			setImmediate(resolve);
		})
	);
	return alive;
};

/**
 * `LEAK_SNAPSHOTS=<dir>` keeps a heap snapshot of each case that leaks.
 * @param {string} name the snapshot's name
 * @returns {void}
 */
const snapshot = (name) => {
	const directory = process.env.LEAK_SNAPSHOTS;
	if (!directory) return;
	fs.mkdirSync(directory, { recursive: true });
	require("v8").writeHeapSnapshot(
		path.join(directory, `${name.replace("/", "-")}.heapsnapshot`)
	);
};

/**
 * @param {Compiler | MultiCompiler} compiler what to run
 * @returns {Promise<void>} resolves once it ran, whether the build failed or not
 */
const run = (compiler) =>
	new Promise((resolve) => {
		compiler.run(() => resolve());
	});

/**
 * @param {Compiler | MultiCompiler} compiler what to close
 * @returns {Promise<void>} resolves once it closed
 */
const close = (compiler) =>
	new Promise((resolve) => {
		compiler.close(() => resolve());
	});

/**
 * @param {string} testDirectory the case
 * @param {string} outputDirectory where it emits
 * @param {string} name `category/name`, for its heap snapshot
 * @returns {Promise<{ heldPrevious: number, all: WeakRef<Compiler | Compilation>[] }>} how many of the first build's compilations the open compiler kept after the second, and everything both builds made
 */
const buildTwice = async (testDirectory, outputDirectory, name) => {
	const webpack = require("..");

	/** @type {ReturnType<typeof prepareOptions> | undefined} */
	let loaded;
	// each case gets fresh modules, so nothing of its config outlives the test
	jest.isolateModules(() => {
		loaded = prepareOptions(
			require(path.join(testDirectory, "webpack.config.js")),
			{ testPath: outputDirectory }
		);
	});
	const options = await loaded;
	const list = /** @type {Configuration[]} */ (
		Array.isArray(options) ? options : [options]
	);
	// the config case runner's defaults, which a case's own assertions expect
	for (const [index, each] of list.entries()) {
		if (!each.context) each.context = testDirectory;
		if (!each.mode) each.mode = "production";
		if (!each.optimization) each.optimization = {};
		if (each.optimization.minimize === undefined) {
			each.optimization.minimize = false;
		}
		if (!each.entry) each.entry = "./index.js";
		if (!each.target) each.target = "async-node";
		if (!each.output) each.output = {};
		if (!each.output.path) each.output.path = outputDirectory;
		if (each.output.pathinfo === undefined) each.output.pathinfo = true;
		if (each.output.strictModuleResolution === undefined) {
			each.output.strictModuleResolution = true;
		}
		if (!each.output.filename) {
			each.output.filename = `bundle${index}${
				TestRunner.isModuleOutput(each) ? ".mjs" : ".js"
			}`;
		}
		each.infrastructureLogging = { level: "none" };
		if (!each.snapshot) each.snapshot = {};
		if (!each.snapshot.managedPaths) {
			each.snapshot.managedPaths = [path.resolve(__dirname, "../node_modules")];
		}
	}
	/** @type {WeakRef<Compiler | Compilation>[]} */
	const all = [];
	/** @type {WeakRef<Compilation>[]} */
	const previous = [];
	/** @type {WeakRef<Compilation>[]} */
	const current = [];
	/** @type {Compiler | MultiCompiler} */
	let compiler;
	try {
		if (list.length === 1) compiler = webpack(list[0]);
		else compiler = webpack(list);
	} catch (_err) {
		// an invalid configuration is the case's subject: nothing was built
		return { heldPrevious: 0, all };
	}
	/**
	 * @param {Compilation} compilation a build's compilation
	 */
	const track = (compilation) => {
		const ref = new WeakRef(compilation);
		all.push(ref);
		current.push(ref);
	};
	for (const each of "compilers" in compiler
		? compiler.compilers
		: [compiler]) {
		all.push(new WeakRef(each));
		each.hooks.thisCompilation.tap("LeakConfigCases", track);
	}
	try {
		await run(compiler);
		previous.push(...current.splice(0));
		await run(compiler);
		// a rebuild must free the build before it while the compiler is still open
		const heldPrevious = await collect(previous);
		if (heldPrevious > 0) snapshot(`${name}-rebuild`);
		return { heldPrevious, all };
	} finally {
		await close(compiler);
	}
};

/**
 * @param {string} testDirectory the case
 * @param {string} outputDirectory where it emits
 * @param {string} name `category/name`, for its heap snapshot
 * @returns {Promise<{ heldPrevious: number, alive: number }>} how many of the first build's compilations the rebuild kept, and how many compilers and compilations outlived closing
 */
const leaked = async (testDirectory, outputDirectory, name) => {
	rimraf.sync(outputDirectory);
	const { heldPrevious, all } = await buildTwice(
		testDirectory,
		outputDirectory,
		name
	);
	const alive = await collect(all);
	if (alive > 0) snapshot(name);
	return { heldPrevious, alive };
};

describe("LeakConfigCases", () => {
	if (typeof global.gc !== "function") {
		it("needs --expose-gc", () => {
			throw new Error("run with node --expose-gc, as `yarn test:leak` does");
		});

		return;
	}
	// `describe` runs its callback at once, so the cases are dealt in this order
	const dealt = { count: 0 };
	for (const category of fs.readdirSync(casesPath).sort()) {
		const categoryDirectory = path.join(casesPath, category);
		if (!fs.statSync(categoryDirectory).isDirectory()) continue;

		describe(category, () => {
			for (const testName of fs.readdirSync(categoryDirectory).sort()) {
				const name = `${category}/${testName}`;
				const testDirectory = path.join(categoryDirectory, testName);
				if (!fs.existsSync(path.join(testDirectory, "webpack.config.js"))) {
					continue;
				}
				if (dealt.count++ % shardCount !== shardIndex - 1) continue;
				if (filter && !filter.test(name)) continue;
				if (SKIPPED.has(name)) continue;
				const filterPath = path.join(testDirectory, "test.filter.js");
				if (
					fs.existsSync(filterPath) &&
					!require(filterPath)({ name: "LeakConfigCases" })
				) {
					continue;
				}
				const outputDirectory = path.join(
					__dirname,
					"js",
					"LeakConfigCases",
					category,
					testName
				);
				const known = KNOWN_LEAKS.get(name);

				(known === undefined ? it : it.skip)(
					known === undefined
						? `${testName} frees every compiler and compilation`
						: `${testName} leaks: ${known}`,
					async () => {
						expect(await leaked(testDirectory, outputDirectory, name)).toEqual({
							heldPrevious: 0,
							alive: 0
						});
					},
					120000
				);
			}
		});
	}
});
