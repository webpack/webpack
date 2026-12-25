"use strict";

const ObjectMiddleware = require("../../lib/serialization/ObjectMiddleware");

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
} = require("../../");

/** @typedef {import("webpack-sources").CachedSource} CachedSourceType */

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

		it("writes a nested CachedSource without its cached data", async () => {
			const outer = createNested();
			// original, outer buffer and outer map's `sourcesContent`; not the inner buffer
			expect(countCopies(await serialize(outer))).toBe(3);
		});

		it.each([
			["string", code],
			["binary", Buffer.from(code)]
		])(
			"writes a %s RawSource and its cached data once",
			async (_name, value) => {
				const source = new CachedSource(new RawSource(value));
				source.source();
				expect(countCopies(await serialize(source))).toBe(1);

				const restored = /** @type {CachedSourceType} */ (
					await buffersSerializer.deserialize(
						await buffersSerializer.serialize(source, {}),
						{}
					)
				);
				expect(restored.source()).toEqual(value);
				expect(restored.original()).toBeInstanceOf(RawSource);
				expect(restored.original().source()).toEqual(value);
				expect(countCopies(await serialize(restored))).toBe(1);
			}
		);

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
	});
});
