"use strict";

const fs = require("graceful-fs");
const path = require("path");
const rimraf = /** @type {{ sync: (path: string) => void }} */ (
	require("rimraf")
);
const schemaUtils = require("schema-utils");

// before webpack loads `schema-utils` and keeps its `validate`
const validateSpy = jest.spyOn(schemaUtils, "validate");

const webpack = require("../..");
const {
	MAX_KEYS,
	getValidatedKeys,
	getValidationKey,
	validateLoaderOptions
} = require("../../lib/loaders/validatedLoaderOptions");

/** @typedef {import("../../lib/Compilation")} Compilation */
/** @typedef {import("../../lib/loaders/validatedLoaderOptions").Schema} Schema */
/** @typedef {jest.Mock<void, Parameters<Parameters<typeof validateLoaderOptions>[3]>, void>} ValidateMock */

const Compiler = require("../../lib/Compiler");
const { applyWebpackOptionsDefaults } = require("../../lib/config/defaults");
const {
	getNormalizedWebpackOptions
} = require("../../lib/config/normalization");

const root = path.resolve(
	__dirname,
	"../fixtures/temp-loader-options-validation"
);
const loaderFile = path.join(root, "loader.js");

const SCHEMA_TITLE = "Counted Loader options";
const HASH = "xxhash64";

/**
 * Counts the validations of the test loader's options.
 * @returns {number} count
 */
const countValidations = () =>
	validateSpy.mock.calls.filter(
		([schema]) =>
			/** @type {{ title?: string }} */ (schema).title === SCHEMA_TITLE
	).length;

/**
 * @param {Compiler} compiler compiler
 * @returns {Compilation} a compilation of the compiler
 */
const fakeCompilation = (compiler) =>
	compiler.createCompilation(compiler.newCompilationParams());

/**
 * @returns {Compiler} a compiler hashing with `HASH`
 */
const fakeCompiler = () => {
	const options = getNormalizedWebpackOptions({
		output: { hashFunction: HASH }
	});
	applyWebpackOptionsDefaults(options);
	return new Compiler(root, options);
};

describe("loader options validation", () => {
	describe("getValidationKey", () => {
		/** @type {Schema} */
		const schema = { type: "object" };

		it("gives the same key for the same content", () => {
			expect(getValidationKey(schema, { a: [1, "b"] }, HASH)).toBe(
				getValidationKey({ type: "object" }, { a: [1, "b"] }, HASH)
			);
		});

		it("digests with the given hash function", () => {
			const options = { a: 1 };
			const xxhash = /** @type {string} */ (
				getValidationKey(schema, options, HASH)
			);
			const sha = /** @type {string} */ (
				getValidationKey(schema, options, "sha256")
			);

			expect(xxhash).not.toBe(sha);
			// two hex digests: 16 characters each for xxhash64, 64 for sha256
			expect(xxhash).toHaveLength(16 * 2 + 1);
			expect(sha).toHaveLength(64 * 2 + 1);
		});

		it("tells apart what JSON would make equal", () => {
			const keys = [
				getValidationKey(schema, {}, HASH),
				getValidationKey(schema, { a: undefined }, HASH),
				getValidationKey(schema, { a: null }, HASH),
				getValidationKey(schema, { a: "1" }, HASH),
				getValidationKey(schema, { a: 1 }, HASH)
			];

			expect(new Set(keys).size).toBe(keys.length);
		});

		it("gives no key for what is not plain data", () => {
			/** @typedef {{ self?: Cyclic }} Cyclic */
			/** @type {Cyclic} */
			const cyclic = {};
			cyclic.self = cyclic;

			expect(getValidationKey(schema, { a: /a/ }, HASH)).toBeUndefined();
			expect(getValidationKey(schema, { a: () => {} }, HASH)).toBeUndefined();
			expect(
				getValidationKey(schema, { a: new Date(0) }, HASH)
			).toBeUndefined();
			expect(getValidationKey(schema, { a: Number.NaN }, HASH)).toBeUndefined();
			expect(getValidationKey(schema, cyclic, HASH)).toBeUndefined();
			expect(
				getValidationKey(
					schema,
					Object.defineProperty({}, "name", { value: 1 }),
					HASH
				)
			).toBeUndefined();
			expect(
				getValidationKey({ instanceof: /a/ }, { a: 1 }, HASH)
			).toBeUndefined();
		});

		it("gives no key for what the validator could read differently", () => {
			const iterated = [123];
			iterated[Symbol.iterator] = () => [456][Symbol.iterator]();
			const extra = Object.assign([1], { name: 1 });
			// eslint-disable-next-line no-sparse-arrays
			const holey = [, 1];

			expect(getValidationKey(schema, { a: iterated }, HASH)).toBeUndefined();
			expect(getValidationKey(schema, { a: extra }, HASH)).toBeUndefined();
			expect(getValidationKey(schema, { a: holey }, HASH)).toBeUndefined();
			expect(
				getValidationKey(
					schema,
					{
						get name() {
							return 1;
						}
					},
					HASH
				)
			).toBeUndefined();
			expect(getValidationKey(schema, { a: [1, "b"] }, HASH)).toBeDefined();
		});
	});

	describe("validateLoaderOptions", () => {
		/** @type {Schema} */
		const schema = { type: "object" };

		it("validates the same options once per compilation and compiler", () => {
			const compiler = fakeCompiler();
			/** @type {ValidateMock} */
			const validate = jest.fn();
			const options = { a: 1 };

			validateLoaderOptions(
				fakeCompilation(compiler),
				schema,
				options,
				validate
			);
			validateLoaderOptions(
				fakeCompilation(compiler),
				schema,
				{ a: 1 },
				validate
			);

			expect(validate).toHaveBeenCalledTimes(1);
			expect(getValidatedKeys(compiler).changed).toBe(true);
		});

		it("validates options that are not plain data on every call", () => {
			const compilation = fakeCompilation(fakeCompiler());
			/** @type {ValidateMock} */
			const validate = jest.fn();
			const options = { test: /a/ };

			validateLoaderOptions(compilation, schema, options, validate);
			validateLoaderOptions(compilation, schema, options, validate);

			expect(validate).toHaveBeenCalledTimes(2);
			expect(getValidatedKeys(compilation.compiler).keys.size).toBe(0);
		});

		it("validates an options object again after a loader changes it", () => {
			const compilation = fakeCompilation(fakeCompiler());
			/** @type {ValidateMock} */
			const validate = jest.fn();
			/** @type {{ name: string | number }} */
			const options = { name: "a" };

			validateLoaderOptions(compilation, schema, options, validate);
			options.name = 1;
			validateLoaderOptions(compilation, schema, options, validate);

			expect(validate).toHaveBeenCalledTimes(2);
		});

		it("validates invalid options every time", () => {
			const compilation = fakeCompilation(fakeCompiler());
			/** @type {ValidateMock} */
			const validate = jest.fn().mockImplementation(() => {
				throw new Error("invalid");
			});

			for (let i = 0; i < 2; i++) {
				expect(() =>
					validateLoaderOptions(compilation, schema, { a: "1" }, validate)
				).toThrow("invalid");
			}
			expect(validate).toHaveBeenCalledTimes(2);
		});

		it("stops remembering content past the limit", () => {
			const compiler = fakeCompiler();
			const compilation = fakeCompilation(compiler);

			for (let i = 0; i <= MAX_KEYS; i++) {
				validateLoaderOptions(compilation, schema, { a: i }, () => {});
			}

			expect(getValidatedKeys(compiler).keys.size).toBe(MAX_KEYS);
		});
	});

	describe("with a filesystem cache", () => {
		beforeEach(() => {
			rimraf.sync(root);
			fs.mkdirSync(root, { recursive: true });
			fs.writeFileSync(
				loaderFile,
				`module.exports = function () {
	const options = this.getOptions({
		title: ${JSON.stringify(SCHEMA_TITLE)},
		type: "object",
		properties: { name: { type: "string" } }
	});
	return "module.exports = " + JSON.stringify(options.name) + ";";
};
`
			);
		});

		afterAll(() => {
			rimraf.sync(root);
		});

		/**
		 * Runs a new compiler against the same filesystem cache.
		 * @param {Record<string, string | number>} names name option of each module
		 * @returns {Promise<string[]>} error messages
		 */
		const build = (names) => {
			const files = Object.keys(names);
			fs.writeFileSync(
				path.join(root, "index.js"),
				files.map((file) => `require("./${file}");`).join("\n")
			);
			for (const file of files) {
				// a new content each build, so the loader runs again
				fs.writeFileSync(path.join(root, file), `${Date.now()}`);
			}

			return new Promise((resolve, reject) => {
				const compiler = webpack({
					context: root,
					entry: "./index.js",
					mode: "development",
					devtool: false,
					cache: {
						type: "filesystem",
						cacheDirectory: path.join(root, "cache")
					},
					module: {
						rules: files.map((file) => ({
							test: new RegExp(`${file.replace(".", "\\.")}$`),
							loader: loaderFile,
							options: { name: names[file] }
						}))
					},
					output: { path: path.join(root, "dist") }
				});
				compiler.run((err, stats) => {
					if (err) return reject(err);
					compiler.close((closeErr) => {
						if (closeErr) return reject(closeErr);
						const { errors = [] } = /** @type {import("../../").Stats} */ (
							stats
						).toJson({ all: false, errors: true });
						resolve(errors.map((error) => error.message));
					});
				});
			});
		};

		it("skips validating options that passed in an earlier run", async () => {
			validateSpy.mockClear();
			await build({ "a.txt": "a", "b.txt": "a" });
			expect(countValidations()).toBe(1);

			validateSpy.mockClear();
			const errors = await build({ "a.txt": "a", "b.txt": "b" });
			// "a" passed in the first run, "b" is new
			expect(countValidations()).toBe(1);
			expect(errors).toEqual([]);
		});

		it("validates invalid options again in every run", async () => {
			for (let run = 0; run < 2; run++) {
				validateSpy.mockClear();
				const errors = await build({ "a.txt": "a", "b.txt": 1 });

				expect(errors).toEqual([
					expect.stringMatching(/options\.name should be a string/)
				]);
				expect(countValidations()).toBe(run === 0 ? 2 : 1);
			}
		});
	});
});
