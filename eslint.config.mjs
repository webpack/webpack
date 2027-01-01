import crypto from "crypto";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { defineConfig, globalIgnores } from "eslint/config";
import config, { monomorphicCache } from "eslint-config-webpack";
import configs from "eslint-config-webpack/configs.js";
import globals from "globals";
import tseslint from "typescript-eslint";
import ironcladMarkers from "./tooling/ironclad/markers.js";

const root = path.dirname(fileURLToPath(import.meta.url));

/**
 * Reads one config out of `eslint-config-webpack`, failing with the reason when
 * it has none under that name. Otherwise `defineConfig` reports the `undefined`
 * without naming what produced it.
 * @param {string} name name of a config `eslint-config-webpack` publishes
 * @returns {import("eslint").Linter.Config} the config published under that name
 */
function getSharedConfig(name) {
	const sharedConfig = configs[name];

	if (!sharedConfig) {
		throw new Error(
			`eslint-config-webpack publishes no "${name}" config. The installed one is older than the version package.json asks for — run \`yarn setup\`.`
		);
	}

	return sharedConfig;
}

// The JSDoc tags `eslint-config-webpack` defines, and ironclad's
// `@ironclad`, a file's mode, which `tooling/ironclad` reads off the same comments.
const definedTags = [
	...config
		.flat(Infinity)
		.filter((entry) => entry.rules && entry.rules["jsdoc/check-tag-names"])
		.flatMap((entry) => entry.rules["jsdoc/check-tag-names"][1].definedTags),
	...ironcladMarkers.COMPILER_TAGS
];

/**
 * Hashes every source the typed projects can read a type from, and the lockfile for the dependencies' types.
 * A typed rule's result in one file depends on types in others, which `eslint --cache` alone would not notice.
 * @returns {string} the hash, which changes whenever any of those files does
 */
function hashTypedSources() {
	const hash = crypto.createHash("sha256");
	/**
	 * @param {string} file a file, relative to the root
	 * @returns {void}
	 */
	const add = (file) => {
		hash.update(`${file}\0`);
		hash.update(fs.readFileSync(path.join(root, file)));
	};
	for (const file of fs.readdirSync(root).sort()) {
		if (
			/^(?:tsconfig.*\.json|.*\.d\.ts|package\.json|yarn\.lock)$/.test(file)
		) {
			add(file);
		}
	}
	for (const directory of [
		"bin",
		"declarations",
		"examples",
		"lib",
		"schemas",
		"setup",
		"test/fixtures/markdown/_shared",
		"test/harness",
		"test/helpers",
		"tooling"
	]) {
		for (const file of fs
			.readdirSync(path.join(root, directory), { recursive: true })
			.map((name) => path.join(directory, String(name)))
			.sort()) {
			if (
				/\.(?:[cm]?js|ts|json)$/.test(file) &&
				!/(?:^|[/\\])node_modules[/\\]/.test(file) &&
				// An example's other files are its sources and outputs, which no config types
				(!file.startsWith("examples") ||
					/(?:^examples[/\\][^/\\]+|[/\\]internals[/\\].+|[/\\](?:webpack\.config|test\.filter)\.[cm]?js)$/.test(
						file
					)) &&
				fs.statSync(path.join(root, file)).isFile()
			) {
				add(file);
			}
		}
	}
	return hash.digest("hex");
}

const typedSourcesHash = hashTypedSources();

const unnecessaryTypeAssertion =
	getSharedConfig("webpack/types").plugins.webpack.rules[
		"no-unnecessary-type-assertion"
	];

/**
 * The shared rule, but for a cast to `usize`: TypeScript reads it as `number`,
 * while `tooling/ironclad/sizes.js` reads in it that the number is not negative.
 * @type {import("eslint").Rule.RuleModule}
 */
const unnecessaryTypeAssertionRule = {
	meta: unnecessaryTypeAssertion.meta,
	create: (context) =>
		unnecessaryTypeAssertion.create(
			Object.create(context, {
				report: {
					value: (descriptor) => {
						if (descriptor.data.type !== "usize") context.report(descriptor);
					}
				}
			})
		)
};

/**
 * Lints files with the types of a TypeScript project, for the rules that need them.
 * @param {string} project the `tsconfig` file that types the files
 * @param {string[]} files patterns of the files it types
 * @returns {import("eslint").Linter.Config} the config for those files
 */
function typedConfig(project, files) {
	return {
		files,
		// ESLint reuses a cached result only for an unchanged config
		settings: { typedSourcesHash },
		languageOptions: {
			parser: tseslint.parser,
			parserOptions: {
				project,
				tsconfigRootDir: root,
				// WHY: CommonJS top-level bindings live in the module wrapper's scope;
				// without it they would shadow globals such as `Cache` and `crypto`
				ecmaFeatures: { globalReturn: true }
			}
		},
		plugins: {
			ironclad: {
				rules: { "no-unnecessary-type-assertion": unnecessaryTypeAssertionRule }
			}
		},
		rules: {
			"ironclad/no-unnecessary-type-assertion": "error",
			// WORKAROUND(eslint-plugin-unicorn): it types a key as written before its
			// JSDoc cast, so `[/** @type {number} */ (node)]` reads as an object key
			"unicorn/no-unsafe-property-key": "off"
		}
	};
}

export default defineConfig([
	globalIgnores([
		// Ignore some test files
		"test/**/*.*",
		"!test/*.js",
		"!test/*.cjs",
		"!test/*.mjs",
		"!test/**/webpack.config.js",
		"!test/**/test.config.js",
		"!test/**/test.filter.js",
		"test/cases/parsing/es2022/test.filter.js",
		"!test/**/errors.js",
		"!test/**/warnings.js",
		"!test/**/deprecations.js",
		"!test/**/infrastructure-log.js",
		"!test/helpers/*.*",
		"!test/helpers/syntaxInvariants/*.js",
		"!test/templates/*.js",
		"!test/specCases/**/*.js",
		"!test/benchmarkCases/**/*.mjs",
		// Only what these two directories hold directly: `runner/` and `snapshot/`
		// carry lint errors of their own, which are not this list's to unblock.
		"!test/harness/*.js",
		"!test/harness/runtimes/*.js",
		"!test/harness/benchmark/**/*.mjs",
		"!test/_helpers/**/*.mjs",
		"!test/runner/*.js",
		"test/js/**/*.*",
		"test/external/test262-cases/**/*.*",
		"test/external/wpt/**/*.*",
		"test/external/terser/**",
		"test/external/swc/**",
		"test/external/oxc/**",
		"test/external/xml-conformance-suite/**/*.*",

		// Ignore some folders
		"benchmark",
		"coverage",

		// Ignore generated files
		"*.check.js",

		// Ignore not supported files
		"**/*.d.ts",
		"**/*.d.json.ts",

		// Ignore precompiled schemas
		"schemas/**/*.check.js",

		// Ignore some examples files
		"examples/**/*.{js,cjs,mjs,jsx,ts,cts,mts,tsx,md}",
		"!examples/*.{js,cjs,mjs,jsx,ts,cts,mts,tsx,md}",
		"!examples/**/webpack.config.{js,cjs,mjs}",
		"!examples/**/test.filter.js",
		"!examples/**/internals/**/*.js"
	]),
	{
		ignores: ["lib/**/*.runtime.js", "hot/*.js"],
		extends: [
			config,
			{
				// Where the shared config sets it, with ironclad's markers added.
				files: ["**/*.{js,jsx,cjs,mjs}"],
				rules: { "jsdoc/check-tag-names": ["error", { definedTags }] }
			}
		],
		rules: {
			// Too noise
			"jsdoc/require-property-description": "off",
			// Indents are used for imports
			"jsdoc/check-indentation": "off",
			// We have helpers for the default configuration
			"new-cap": [
				"error",
				{
					newIsCapExceptions: [],
					capIsNewExceptions: ["A", "F", "D", "MODULES_GROUPERS"]
				}
			],
			// Revisit it in future
			"id-length": "off",
			// Revisit it in future
			"no-use-before-define": "off",

			// TODO We need allow to have `_arg` in tooling and use `after-used` value for `args`
			"no-unused-vars": [
				"error",
				{
					vars: "all",
					varsIgnorePattern: "^_",
					args: "none",
					argsIgnorePattern: "^_",
					caughtErrors: "all",
					caughtErrorsIgnorePattern: "^_",
					destructuredArrayIgnorePattern: "^_",
					ignoreRestSiblings: true,
					ignoreClassWithStaticInitBlock: false,
					reportUsedIgnorePattern: false
				}
			],

			// TODO Enable in future
			"prefer-destructuring": "off",
			"unicorn/prefer-single-object-destructuring": "off"
		}
	},
	getSharedConfig("webpack/special"),
	getSharedConfig("webpack/schemas"),
	getSharedConfig("webpack/comments"),
	typedConfig("./tsconfig.json", [
		// The JavaScript it checks, so the cast rules see every file it types
		"bin/*.js",
		"lib/**/*.js",
		"tooling/**/*.js",
		"setup/**/*.js",
		"examples/*.js",
		"examples/**/webpack.config.{js,cjs,mjs}",
		"examples/**/test.filter.js",
		"examples/**/internals/*.{js,mjs}"
	]),
	typedConfig("./tsconfig.types.test.json", ["test/helpers/**/*.js"]),
	{
		files: ["lib/sharing/semver.js"],
		rules: {
			// WHY: `tooling/generate-runtime-code.js` minifies these functions into
			// emitted runtime code, written in ES5 and kept short: `var`, `==`,
			// `apply` and function expressions. Holey arrays are the range format.
			"no-var": "off",
			eqeqeq: "off",
			"block-scoped-var": "off",
			"no-redeclare": "off",
			"no-implicit-coercion": "off",
			"no-sparse-arrays": "off",
			"no-lonely-if": "off",
			"prefer-spread": "off",
			"prefer-template": "off",
			"prefer-arrow-callback": "off",
			"func-style": "off",
			"func-names": "off",
			// Each export sits by its function, and each runtime code export in the
			// `//#region` the generator finds it by
			"import-x/order": "off",
			"@stylistic/spaced-comment": [
				"error",
				"always",
				{ line: { markers: ["#region", "#endregion"] } }
			]
		}
	},
	{
		files: [
			"lib/css/data.js",
			"lib/javascript/data.js",
			"lib/javascript/syntax-printer-data.js"
		],
		rules: {
			// Keep the order emitted by the syntax data generators.
			"import-x/order": "off"
		}
	},
	{
		files: ["declarations/WebpackOptions.ts"],
		rules: {
			// Union order is part of the schema round trip.
			"unicorn/prefer-type-literal-last": "off"
		}
	},
	{
		files: [
			"lib/devtool/SourceMapDevToolPlugin.js",
			"lib/logging/ProgressPlugin.js"
		],
		settings: { jsdoc: { tagNamePreference: { instanceof: "instanceof" } } }
	},
	{
		// The minifiers require webpack itself, resolved again inside the worker
		files: ["lib/{css,html,javascript}/*-minify.js"],
		settings: {
			"import-x/core-modules": ["webpack"]
		}
	},
	{
		files: ["bin/**/*.js"],
		// Allow to use `dynamic` import
		languageOptions: {
			ecmaVersion: 2020
		},
		rules: {
			"no-console": "off",

			// Allow to use `dynamic` import and hashbang
			"n/no-unsupported-features/es-syntax": [
				"error",
				{
					ignores: ["hashbang", "dynamic-import"]
				}
			]
		}
	},
	{
		// Loads a cached class's request with `import()`; Node.js 10 parses it
		files: ["lib/serialization/ObjectMiddleware.js"],
		languageOptions: {
			ecmaVersion: 2020
		},
		rules: {
			"n/no-unsupported-features/es-syntax": [
				"error",
				{
					ignores: ["dynamic-import"]
				}
			]
		}
	},
	{
		files: ["lib/**/*.runtime.js", "hot/*.js"],
		extends: [getSharedConfig("javascript/es5")],
		languageOptions: {
			sourceType: "commonjs",
			globals: {
				...globals.browser,
				...globals.es5,
				Promise: false,
				Map: false,
				Set: false,
				process: false
			}
		},
		rules: {
			strict: "off",

			"block-scoped-var": "off",

			// Allow logging
			"no-console": "off",

			// We replace `$VAR$` on real code
			"no-unused-vars": "off",
			"no-undef-init": "off",

			"id-length": "off",

			"jsdoc/require-jsdoc": "off",

			// Revisit it in future
			"no-use-before-define": "off",
			"func-names": "off",
			"func-style": "off"
		}
	},
	{
		files: ["hot/load-http.js"],
		languageOptions: {
			ecmaVersion: 2022,
			globals: {
				...globals.browser
			}
		}
	},
	{
		rules: {
			"webpack/require-license-comment": "off"
		}
	},
	{
		files: ["test/**/*.{js,cjs,mjs}"],
		rules: {
			"unicorn/prefer-https": "off"
		}
	},
	{
		files: [
			"test/helpers/EventSourceForNode.js",
			"test/helpers/jsFuzzProgram.js"
		],
		rules: {
			"unicorn/prefer-minimal-ternary": "off"
		}
	},
	{
		files: ["tooling/generate-internal-serializables.js"],
		rules: {
			"unicorn/prefer-regexp-exec": "off"
		}
	},
	{
		// Compiled to WebAssembly, where `Number(x)` turns an `i32` into an `f64`.
		files: ["tooling/ironclad/numerals.js"],
		rules: {
			"unicorn/no-useless-coercion": "off"
		}
	},
	{
		// NaN is told apart as compiled code does it, by comparing it with itself.
		files: ["tooling/ironclad/dynamic/*.js"],
		rules: {
			"no-self-compare": "off",
			"unicorn/no-subtraction-comparison": "off",
			"unicorn/no-double-comparison": "off",
			"unicorn/prefer-minimal-ternary": "off"
		}
	},
	{
		// Constants written in full, and operations that raise a flag or give a
		// NaN, as the algorithms they come from write them.
		files: ["tooling/ironclad/dynamic/math.js"],
		rules: {
			"no-loss-of-precision": "off",
			"unicorn/no-zero-fractions": "off",
			"unicorn/no-constant-zero-expression": "off"
		}
	},
	{
		// The built-ins of ironclad's dynamic mode, which `runtime` is the way
		// out of: they are what other code calls, so they call none of it.
		files: ["tooling/ironclad/dynamic/library/**/*.js"],
		languageOptions: {
			globals: { runtime: "readonly" },
			// Without types, as the programs this mode compiles.
			parserOptions: { project: null, projectService: false }
		},
		rules: {
			"new-cap": "off",
			// Its fix calls `Boolean`, which a program may have replaced.
			"no-implicit-coercion": "off",
			"no-self-compare": "off",
			"no-throw-literal": "off",
			"func-names": "off",
			"func-style": "off",
			"jsdoc/reject-function-type": "off",
			"jsdoc/no-restricted-syntax": "off",
			"unicorn/no-this-outside-of-class": "off",
			"unicorn/require-array-join-separator": "off",
			"unicorn/no-array-push-push": "off",
			"unicorn/no-constant-zero-expression": "off",
			"unicorn/no-subtraction-comparison": "off",
			"unicorn/no-thenable": "off",
			// The WHATWG names, which a program reads: `new TextDecoder().encoding`.
			"unicorn/text-encoding-identifier-case": "off",
			"unicorn/prefer-minimal-ternary": "off"
		}
	},
	{
		files: ["test/**/*.js"],
		rules: {
			// Some our tests contain `package.json` without `engines`, but tests should work on Node.js@10, so let's disable it
			"n/prefer-node-protocol": "off",

			// No need here, we have custom test logic, so except can be placed in different places
			"jest/no-standalone-expect": "off",

			// We have a lot of custom tests
			"jest/expect-expect": "off",

			// We have a lot of custom tests
			"jest/no-confusing-set-timeout": "off",

			"webpack/require-license-comment": "off"
		}
	},
	{
		files: ["test/helpers/**/*.{js,cjs,mjs}"],
		languageOptions: {
			globals: {
				...globals.jest
			}
		},
		rules: {
			"no-eval": "off",
			"no-console": "off",

			// Allow to use any builtins, syntax and node API in tests
			"n/no-unsupported-features/es-builtins": "off",
			"n/no-unsupported-features/es-syntax": "off",
			"n/no-unsupported-features/node-builtins": "off"
		}
	},
	{
		files: [
			"test/helpers/markdownReference.js",
			"test/helpers/runMinifiedUpstream.cjs"
		],
		// The packages they load are ESM and only run on modern Node.js.
		languageOptions: { ecmaVersion: 2020 }
	},
	{
		files: [
			"test/helpers/markdownFuzz.js",
			"test/helpers/syntaxInvariants/markdown.js",
			"test/specCases/fuzz.spectest.js",
			"test/specCases/markdown/invariants.spectest.js"
		],
		settings: { "import-x/core-modules": ["webpack"] }
	},
	{
		// The equivalence helpers are installed into the page, so they run in the
		// browser rather than in Node. So does what the color measurement hands to
		// `page.evaluate`.
		files: [
			"test/helpers/syntaxEquivalence.js",
			"test/helpers/syntaxInvariants/behavior.js",
			"tooling/measure-color-agreement.js"
		],
		languageOptions: {
			globals: {
				...globals.browser
			}
		}
	},
	{
		files: [
			"test/configCases/{dll-plugin-entry,dll-plugin-side-effects,dll-plugin}/**/webpack.config.js",
			"examples/dll-user/webpack.config.js",
			"test/unitCases/NodeTemplatePlugin.unittest.js",
			"test/unitCases/PersistentCaching.unittest.js"
		],
		rules: {
			"import-x/extensions": "off",
			"import-x/no-unresolved": "off"
		}
	},
	{
		files: [
			".changeset/**/*.mjs",
			"eslint.config.mjs",
			".github/scripts/**/*.mjs",
			"examples/**/*.js",
			"setup/**/*.js",
			"tooling/**/*.js",
			"test/*.benchmark.mjs",
			"test/harness/benchmark/**/*.mjs",
			"test/benchmarkCases/**/webpack.config.mjs",
			"test/benchmarkCases/**/options.mjs",
			"test/benchmarkCases/**/index.bench.mjs"
		],
		languageOptions: {
			ecmaVersion: 2025,
			globals: {
				...globals.browser
			}
		},
		rules: {
			"no-console": "off",

			"n/no-unsupported-features/es-builtins": "off",
			"n/no-unsupported-features/es-syntax": "off",
			"n/no-unsupported-features/node-builtins": "off",

			"webpack/require-license-comment": "off",
			"webpack/comment-length": "off"
		}
	},
	{
		files: ["assembly/**/*.ts"],
		languageOptions: { parser: tseslint.parser, sourceType: "module" },
		rules: {
			eqeqeq: "off",
			"no-undef": "off",
			"no-loss-of-precision": "off",
			"new-cap": ["error", { capIsNew: false }],
			strict: "off",
			"n/no-unsupported-features/es-syntax": "off",
			"unicorn/no-constant-zero-expression": "off"
		}
	},
	{
		// The option sources `tooling/generate-schemas.js` derives the schemas from
		// are modules, and their comments are what a schema says rather than prose.
		files: ["declarations/**/*.ts"],
		languageOptions: { parser: tseslint.parser, sourceType: "module" },
		rules: {
			"webpack/comment-length": "off",
			// They declare types and emit nothing, so the runtime baseline is moot
			"n/no-unsupported-features/es-syntax": "off",
			// TypeScript resolves the names here, including the ambient ones
			"no-undef": "off",
			// The spellings are the ones the option takes, not ones to choose from
			"unicorn/text-encoding-identifier-case": "off"
		}
	},
	{
		// Instances of one class share a hidden class, so property reads stay monomorphic
		files: ["lib/**/*.js"],
		ignores: ["lib/**/*.runtime.js"],
		rules: {
			"performance/monomorphic-class-shape": "error"
		}
	},
	// Last: `eslint --cache` lints a subclass again when a parent class changes
	...monomorphicCache({ cwd: root })
]);
