"use strict";

const crypto = require("crypto");
const fs = require("fs");
const os = require("os");
const path = require("path");
const ObjectMiddleware = require("../../lib/serialization/ObjectMiddleware");

const webpack = require("../../");

const {
	javascript: {
		syntax: {
			parser: { ParserPosition }
		}
	},
	sources: { CachedSource, ConcatSource, OriginalSource, RawSource },
	util: {
		serialization: { buffersSerializer }
	}
} = webpack;

/** @typedef {import("webpack-sources").CachedSource} CachedSourceType */
/** @typedef {import("../../").Configuration} Configuration */
/** @typedef {import("../../").Stats} Stats */

describe("registerExternalSerializer", () => {
	it("keeps a restored string RawSource readable after clearCache", async () => {
		const content = "export default 42;";
		const restored = /** @type {import("webpack-sources").RawSource} */ (
			await buffersSerializer.deserialize(
				await buffersSerializer.serialize(new RawSource(content), {}),
				{}
			)
		);
		// what a cached module meets when its code is generated again and the
		// eval devtool releases the copies, before stats read its size
		restored.source();
		restored.clearCache({ maps: false, source: true });
		expect(restored.size()).toBe(content.length);
		expect(restored.source()).toBe(content);
	});

	it("restores a ParserPosition as a ParserPosition", async () => {
		const restored = /** @type {InstanceType<typeof ParserPosition>} */ (
			await buffersSerializer.deserialize(
				await buffersSerializer.serialize(new ParserPosition(3, 7), {}),
				{}
			)
		);
		expect(restored).toBeInstanceOf(ParserPosition);
		expect(restored.offset(2)).toEqual(new ParserPosition(3, 9));
	});

	describe("CachedSource", () => {
		const code = "export const marker = 'nested-marker';\n";

		/**
		 * Builds an asset-like source: a cached concatenation of cached modules.
		 * @returns {InstanceType<typeof CachedSource>} outer source with every level's caches filled
		 */
		const createNested = () => {
			const inner = new CachedSource(new OriginalSource(code, "module.js"));
			const outer = new CachedSource(new ConcatSource(inner, "// end\n"));
			outer.sourceAndMap();
			return outer;
		};

		/**
		 * @param {InstanceType<typeof CachedSource>} value value to serialize
		 * @returns {Promise<Buffer>} every serialized byte
		 */
		const serialize = async (value) =>
			Buffer.concat(
				/** @type {Buffer[]} */
				(
					(await buffersSerializer.serialize(value, {})).filter((item) =>
						Buffer.isBuffer(item)
					)
				)
			);

		/**
		 * @param {Buffer} buffer serialized bytes
		 * @returns {number} how often the module code was written
		 */
		const countCopies = (buffer) =>
			buffer.toString("latin1").split(code).length - 1;

		/**
		 * @param {Buffer} haystack bytes to search
		 * @param {Buffer} needle byte sequence to count
		 * @returns {number} non-overlapping occurrences of needle
		 */
		const countBytes = (haystack, needle) => {
			let count = 0;
			let position = 0;
			while ((position = haystack.indexOf(needle, position)) !== -1) {
				count++;
				position += needle.length;
			}
			return count;
		};

		/**
		 * @param {Configuration} options webpack configuration
		 * @returns {Promise<Stats>} stats after compiler close
		 */
		const runBuild = (options) =>
			new Promise((resolve, reject) => {
				const compiler = webpack(options);
				compiler.run((err, stats) => {
					compiler.close((closeErr) => {
						const error =
							err ||
							closeErr ||
							(stats && stats.hasErrors() ? new Error(stats.toString()) : null);
						if (error) reject(error);
						else resolve(/** @type {Stats} */ (stats));
					});
				});
			});

		it("writes a nested CachedSource without its cached data", async () => {
			const outer = createNested();
			// original, outer buffer and outer map's `sourcesContent`; not the inner buffer
			expect(countCopies(await serialize(outer))).toBe(3);
		});

		it("restores a nested CachedSource that answers from its original", async () => {
			const outer = createNested();
			const restored = /** @type {CachedSourceType} */ (
				await buffersSerializer.deserialize(
					await buffersSerializer.serialize(outer, {}),
					{}
				)
			);
			expect(restored.buffer().equals(outer.buffer())).toBe(true);
			const original = restored.original();
			expect(original.sourceAndMap()).toEqual(outer.original().sourceAndMap());
			const [inner] = /** @type {import("webpack-sources").ConcatSource} */ (
				original
			).getChildren();
			expect(inner).toBeInstanceOf(CachedSource);
			expect(inner.source()).toBe(code);
		});

		it("reuses a restored lazy original when stored again, also nested", async () => {
			const restored = /** @type {CachedSourceType} */ (
				await buffersSerializer.deserialize(
					await buffersSerializer.serialize(
						new CachedSource(new OriginalSource(code, "module.js")),
						{}
					),
					{}
				)
			);
			expect(typeof restored.originalLazy()).toBe("function");
			const outer = new CachedSource(new ConcatSource(restored, "// end\n"));
			outer.source();
			const again = /** @type {CachedSourceType[]} */ (
				await buffersSerializer.deserialize(
					await buffersSerializer.serialize([restored, outer], {}),
					{}
				)
			);
			const [top, nested] = again;
			expect(top.original().source()).toBe(code);
			expect(nested.original().source()).toBe(`${code}// end\n`);
		});

		it("calls a function original that isn't a serializer lazy", async () => {
			const outer = new CachedSource(
				() =>
					new ConcatSource(
						new CachedSource(() => new RawSource(code)),
						"// end\n"
					)
			);
			const restored = /** @type {CachedSourceType} */ (
				await buffersSerializer.deserialize(
					await buffersSerializer.serialize(outer, {}),
					{}
				)
			);
			expect(restored.original().source()).toBe(`${code}// end\n`);
		});

		it("writes the original inline when the context can't write lazily", () => {
			// touching `buffersSerializer` registers the webpack-sources serializers
			expect(buffersSerializer).toBeDefined();
			const middleware = new ObjectMiddleware(() => {}, "xxhash64");
			const outer = createNested();
			const serialized =
				/** @type {import("../../lib/serialization/types").PrimitiveSerializableType[]} */
				(middleware.serialize([outer], {}));
			const [restored] = /** @type {CachedSourceType[]} */ (
				middleware.deserialize(serialized, {})
			);
			expect(restored.original().sourceAndMap()).toEqual(
				outer.original().sourceAndMap()
			);
		});

		it("writes a CachedSource wrapping a binary RawSource once after buffer()", async () => {
			const binary = crypto.randomBytes(4096);
			const source = new CachedSource(new RawSource(binary));
			source.buffer();
			expect(countBytes(await serialize(source), binary)).toBe(1);
			const restored = /** @type {CachedSourceType} */ (
				await buffersSerializer.deserialize(
					await buffersSerializer.serialize(source, {}),
					{}
				)
			);
			const original = /** @type {import("webpack-sources").RawSource} */ (
				restored.original()
			);
			expect(original).toBeInstanceOf(RawSource);
			expect(original.isBuffer()).toBe(true);
			expect(original.buffer().equals(binary)).toBe(true);
			expect(restored.buffer().equals(binary)).toBe(true);
			expect(countBytes(await serialize(restored), binary)).toBe(1);
		});

		it("writes a CachedSource wrapping a binary RawSource once after buffers()", async () => {
			const binary = crypto.randomBytes(4096);
			const source = new CachedSource(new RawSource(binary));
			source.buffers();
			expect(countBytes(await serialize(source), binary)).toBe(1);
			const restored = /** @type {CachedSourceType} */ (
				await buffersSerializer.deserialize(
					await buffersSerializer.serialize(source, {}),
					{}
				)
			);
			expect(restored.original()).toBeInstanceOf(RawSource);
			expect(restored.original().buffer().equals(binary)).toBe(true);
			expect(restored.buffer().equals(binary)).toBe(true);
		});

		it("writes a CachedSource wrapping a string RawSource once", async () => {
			const source = new CachedSource(new RawSource(code));
			source.source();
			expect(countCopies(await serialize(source))).toBe(1);
			const restored = /** @type {CachedSourceType} */ (
				await buffersSerializer.deserialize(
					await buffersSerializer.serialize(source, {}),
					{}
				)
			);
			const original = /** @type {import("webpack-sources").RawSource} */ (
				restored.original()
			);
			expect(original).toBeInstanceOf(RawSource);
			expect(original.isBuffer()).toBe(false);
			expect(original.source()).toBe(code);
			expect(restored.source()).toBe(code);
			expect(restored.buffer().toString("utf8")).toBe(code);
		});

		it("preserves mismatched CachedSource(RawSource) buffers", async () => {
			const originalBytes = Buffer.from("original-bytes");
			const cachedBytes = Buffer.from("cached-bytes");
			const source = new CachedSource(new RawSource(originalBytes), {
				buffer: cachedBytes,
				source: false,
				maps: new Map()
			});
			const restored = /** @type {CachedSourceType} */ (
				await buffersSerializer.deserialize(
					await buffersSerializer.serialize(source, {}),
					{}
				)
			);
			expect(restored.original().buffer().equals(originalBytes)).toBe(true);
			expect(restored.buffer().equals(cachedBytes)).toBe(true);
		});

		it.each(
			/** @type {("development" | "production")[]} */ ([
				"development",
				"production"
			])
		)(
			"stores an asset/resource binary once in filesystem cache (%s)",
			async (mode) => {
				const directory = fs.mkdtempSync(
					path.join(os.tmpdir(), `wp-cached-raw-${mode}-`)
				);
				try {
					const srcDir = path.join(directory, "src");
					const outDir = path.join(directory, "dist");
					const cacheDir = path.join(directory, "cache");
					fs.mkdirSync(srcDir, { recursive: true });
					const binary = crypto.randomBytes(64 * 1024);
					fs.writeFileSync(path.join(srcDir, "image.png"), binary);
					fs.writeFileSync(
						path.join(srcDir, "index.js"),
						'import url from "./image.png";\nconsole.log(url);\n'
					);
					/** @type {Configuration} */
					const config = {
						mode,
						context: directory,
						entry: "./src/index.js",
						output: { path: outDir },
						cache: { type: "filesystem", cacheDirectory: cacheDir },
						infrastructureLogging: { level: "none" },
						module: {
							rules: [
								{
									test: /\.png$/,
									type: "asset/resource",
									parser: { dataUrlCondition: false },
									generator: { filename: "[name].[contenthash][ext]" }
								}
							]
						}
					};
					await runBuild(config);
					const pack = fs.readFileSync(
						path.join(cacheDir, `default-${mode}`, "0.pack")
					);
					expect(countBytes(pack, binary)).toBe(1);
					const warmStats = await runBuild(config);
					const modules = warmStats.toJson({ modules: true }).modules || [];
					expect(modules.filter((m) => m.built)).toHaveLength(0);
					const emittedPng = fs
						.readdirSync(outDir)
						.find((file) => file.endsWith(".png"));
					expect(emittedPng).toBeDefined();
					expect(
						fs
							.readFileSync(
								path.join(outDir, /** @type {string} */ (emittedPng))
							)
							.equals(binary)
					).toBe(true);
				} finally {
					fs.rmSync(directory, { recursive: true, force: true });
				}
			}
		);
	});
});
