"use strict";

const v8 = require("v8");
const BinaryMiddleware = require("../../lib/serialization/BinaryMiddleware");
const SerializerMiddleware = require("../../lib/serialization/SerializerMiddleware");

/** @typedef {import("../../lib/serialization/BinaryMiddleware").PrimitiveSerializableType} PrimitiveSerializableType */
/** @typedef {import("../../lib/serialization/types").BufferSerializableType} BufferSerializableType */
/** @typedef {import("../../lib/serialization/SerializerMiddleware").LazyTarget} LazyTarget */
/**
 * @typedef {import("../../lib/serialization/SerializerMiddleware").LazyFunction<PrimitiveSerializableType[], BufferSerializableType[], LazyTarget, undefined>} PrimitiveLazy
 */
/** @typedef {PrimitiveSerializableType | { resolvesTo: ResolvedItem | ResolvedItem[] }} ResolvedItem */

/**
 * @param {PrimitiveSerializableType[]} base base
 * @param {number} count count
 * @returns {PrimitiveSerializableType[]} result
 */
const cont = (base, count) => {
	/** @type {PrimitiveSerializableType[]} */
	const result = [];
	for (let i = 0; i < count; i++) {
		result.push(base[i % base.length]);
	}
	return result;
};

const mw = new BinaryMiddleware();
// a middleware other than `mw`, whose lazies `mw` passes through
/** @type {LazyTarget} */
const other = new SerializerMiddleware();

/**
 * @param {PrimitiveSerializableType[]} value value of the lazy
 * @param {LazyTarget} target middleware the lazy belongs to
 * @returns {PrimitiveLazy} lazy function
 */
const createLazy = (value, target) =>
	SerializerMiddleware.createLazy(value, target);

/**
 * @param {PrimitiveSerializableType} item item
 * @returns {ResolvedItem} resolved item
 */
const resolveLazy = (item) => {
	if (SerializerMiddleware.isLazy(item)) {
		const data = item();
		if (Array.isArray(data)) return { resolvesTo: data.map(resolveLazy) };
		// the lazies these tests write all resolve synchronously
		if (data instanceof Promise) throw new Error("Unexpected async lazy");
		return { resolvesTo: resolveLazy(data) };
	}
	return item;
};

describe("BinaryMiddleware", () => {
	/** @type {PrimitiveSerializableType[]} */
	const items = [
		true,
		false,
		null,
		"",
		"hi",
		"hi".repeat(200),
		"😀",
		"😀".repeat(200),
		Buffer.from("hello"),
		1,
		11,
		0x100,
		-1,
		-11,
		-0x100,
		-1.25,
		createLazy([5], other)
	];

	/** @type {PrimitiveSerializableType[]} */
	const itemsWithLazy = [
		...items,
		createLazy([createLazy([5], other)], mw),
		createLazy([1, createLazy([2], mw), createLazy([5], other), 4], mw)
	];
	itemsWithLazy.push(createLazy([...itemsWithLazy], mw));
	itemsWithLazy.push(createLazy([...itemsWithLazy], other));

	items.push(undefined);

	const cases = [
		...itemsWithLazy.map((item) => [item]),
		[true, true],
		[false, true],
		[true, false],
		[false, false],
		[false, false, false],
		[false, true, false, true],
		[true, true, true],
		[false, false, false],
		cont([false, true, false, true], 5),
		cont([true], 5),
		cont([false], 5),
		cont([false, true, false, true], 6),
		cont([true], 6),
		cont([false], 6),
		cont([false, true, false, true], 7),
		cont([false, true, false, true], 8),
		cont([false, true, false, true], 9),
		cont([false, true, false, true], 132),
		cont([false, true, false, true], 133),
		cont([false, true, false, true], 134),
		cont([false, true, false, true], 135),
		cont([false, true, false, true], 10000),
		cont([true], 135),
		[null],
		[null, null],
		[null, null, null],
		cont([null], 4),
		cont([null], 100),
		cont([null], 300),
		cont([-20], 20),
		cont([400], 20),
		cont([5.5], 20)
	];

	describe("bigints", () => {
		const bigints = [
			BigInt(0),
			BigInt(5),
			BigInt(10),
			BigInt(11),
			BigInt(-1),
			BigInt(-128),
			BigInt(127),
			BigInt(128),
			BigInt(-2147483648),
			BigInt(2147483647),
			BigInt("123456789012345678901234567890"),
			BigInt("-987654321098765432109876543210")
		];
		for (const b of bigints) {
			it(`should serialize bigint ${b} correctly`, () => {
				const data = [b, b, "x", b, true, b];
				const serialized =
					/** @type {Buffer[]} */
					(mw.serialize(data, {}));
				expect(mw.deserialize(serialized, {})).toEqual(data);
			});
		}
	});

	describe("chunked streams", () => {
		// mixed payload without lazies so the serialized buffers can be re-split
		const data = [
			"",
			"hi",
			"hi".repeat(200),
			"😀",
			"café",
			1,
			11,
			0x100,
			-1,
			-1.25,
			...cont([3], 40),
			...cont([1000], 40),
			...cont([0.5], 40),
			...cont([true, false], 17),
			null,
			true,
			null,
			false,
			null,
			42,
			null,
			5000,
			null,
			null,
			null,
			...cont([null], 5),
			...cont([null], 300),
			BigInt(7),
			BigInt(100000),
			BigInt("123456789012345678901234567890"),
			Buffer.from("hello"),
			Buffer.alloc(0),
			Buffer.alloc(10000, 1)
		];
		for (const chunkSize of [1, 2, 3, 5, 8, 13, 64]) {
			it(`should deserialize a stream split into ${chunkSize}-byte chunks`, () => {
				const serialized =
					/** @type {Buffer[]} */
					(mw.serialize(data, {}));
				const whole = Buffer.concat(serialized);
				/** @type {Buffer[]} */
				const chunks = [];
				for (let i = 0; i < whole.length; i += chunkSize) {
					chunks.push(whole.subarray(i, i + chunkSize));
				}
				expect(mw.deserialize(chunks, {})).toEqual(data);
			});
		}

		for (const chunkSize of [1, 3, 7]) {
			it(`should deserialize inlined lazy sections split into ${chunkSize}-byte chunks`, () => {
				const data = [1, createLazy([2, "x"], mw), true];
				const serialized =
					/** @type {Buffer[]} */
					(mw.serialize(data, {}));
				const whole = Buffer.concat(serialized);
				/** @type {Buffer[]} */
				const chunks = [];
				for (let i = 0; i < whole.length; i += chunkSize) {
					chunks.push(whole.subarray(i, i + chunkSize));
				}
				const result =
					/** @type {import("../../lib/serialization/BinaryMiddleware").DeserializedType} */ (
						mw.deserialize(chunks, {})
					);
				expect(result.map(resolveLazy)).toEqual(data.map(resolveLazy));
			});
		}
	});

	describe("lazies", () => {
		it("should let a lazy read the values it is serialized with", () => {
			/** @type {PrimitiveSerializableType[]} */
			const data = [Buffer.from("x")];
			// the lazy is called while its section is written
			data.push(SerializerMiddleware.createLazy(() => [data[0]], mw));
			const result =
				/** @type {import("../../lib/serialization/BinaryMiddleware").DeserializedType} */ (
					mw.deserialize(
						/** @type {Buffer[]} */
						(mw.serialize(data, {})),
						{}
					)
				);
			expect(resolveLazy(result[1])).toEqual({
				resolvesTo: [Buffer.from("x")]
			});
		});
	});

	describe("measured regions", () => {
		it("keeps a lazy of a section a measure operation closes", () => {
			// the measure symbols are handled, though the input type leaves them out
			const data = /** @type {PrimitiveSerializableType[]} */ ([
				1,
				createLazy([2, "two"], mw),
				BinaryMiddleware.MEASURE_START_OPERATION,
				"ab",
				BinaryMiddleware.MEASURE_END_OPERATION,
				3
			]);
			const result = mw.deserialize(
				/** @type {import("../../lib/serialization/BinaryMiddleware").SerializedType} */
				(mw.serialize(data, {})),
				{}
			);
			const [one, lazy, ab, size, three] =
				/** @type {PrimitiveSerializableType[]} */ (result);
			expect([one, resolveLazy(lazy), ab, three]).toEqual([
				1,
				{ resolvesTo: [2, "two"] },
				"ab",
				3
			]);
			// the bytes of the section holding "ab"
			expect(size).toBeGreaterThan(0);
		});
	});

	describe("large streams", () => {
		it("should split values exceeding the section size into several sections", () => {
			// 20 MiB of strings, above the 16 MiB at which a section is closed
			/** @type {PrimitiveSerializableType[]} */
			const data = [];
			for (let i = 0; i < 20; i++) data.push(`${i}`.repeat(1024 * 1024));
			data.push(Buffer.from("tail"), 42);
			const serialized =
				/** @type {import("../../lib/serialization/BinaryMiddleware").SerializedType} */
				(mw.serialize(data, {}));
			// two values sections, each with its own header and payload
			expect(
				serialized.filter((item) => Buffer.isBuffer(item) && item[0] === 0xf3)
			).toHaveLength(2);
			expect(mw.deserialize(serialized, {})).toEqual(data);
		});
	});

	describe("invalid data", () => {
		it("should throw on a non-buffer object", () => {
			expect(() =>
				// @ts-expect-error an object is no primitive serializable type
				mw.serialize([{ a: 1 }], {})
			).toThrow(/Unexpected object/);
		});

		it("should throw on a non-lazy function", () => {
			expect(() =>
				// @ts-expect-error a function that is no lazy is no primitive serializable type
				mw.serialize([() => 1], {})
			).toThrow(/Unexpected function/);
		});
	});

	describe("invalid streams", () => {
		it("should throw on a payload from a newer V8 format version", () => {
			// Guard is byte-based (0xff + version vs. the runtime's own v8.serialize(null)[1]);
			// a hand-built payload runs on Node/Deno/Bun and throws before v8.deserialize.
			const supportedVersion = v8.serialize(null)[1];
			const futureVersion = Math.min(supportedVersion + 1, 0xff);
			const payload = Buffer.from([0xff, futureVersion]);
			const header = Buffer.alloc(13);
			header[0] = 0xf3; // VALUES_HEADER
			header.writeUInt32LE(payload.length, 1); // payload size
			header.writeUInt32LE(0, 5); // no retained buffers
			header.writeUInt32LE(0, 9); // no lazies
			expect(() => mw.deserialize([header, payload], {})).toThrow(
				new RegExp(`V8 serialization format version ${futureVersion}`)
			);
		});

		it("should throw on an unexpected header byte", () => {
			expect(() => mw.deserialize([Buffer.from([0x1d])], {})).toThrow(
				/Unexpected header byte/
			);
		});

		it("should throw on unexpected end of stream", () => {
			// values section claiming a 10 byte payload with only 2 bytes present
			expect(() =>
				mw.deserialize(
					[
						Buffer.from([0xf3, 10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0x61, 0x62])
					],
					{}
				)
			).toThrow(/Unexpected end of stream/);
		});

		it("should throw on a lazy element where bytes are expected", () => {
			const lazy = createLazy([5], other);
			expect(() =>
				mw.deserialize(
					[
						Buffer.from([
							0xf3, 10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0x61, 0x62
						]),
						// @ts-expect-error a lazy of numbers is no serialized buffer data
						lazy
					],
					{}
				)
			).toThrow(/Unexpected lazy element in stream/);
		});

		/**
		 * Builds a values section holding one value, a lazy placeholder.
		 * @returns {Buffer[]} header and payload of the section
		 */
		const sectionWithOneLazy = () => {
			const payload = v8.serialize([null]);
			const header = Buffer.alloc(17);
			header[0] = 0xf3; // VALUES_HEADER
			header.writeUInt32LE(payload.length, 1); // payload size
			header.writeUInt32LE(0, 5); // no retained buffers
			header.writeUInt32LE(1, 9); // one lazy
			header.writeUInt32LE(0, 13); // at value 0
			return [header, payload];
		};

		it("should throw on a non-lazy element in a lazy section", () => {
			// lazy section with one zero-length entry must be followed by a lazy fn
			expect(() =>
				mw.deserialize(
					[
						...sectionWithOneLazy(),
						Buffer.from([0xf2, 1, 0, 0, 0, 0, 0, 0, 0]),
						Buffer.from([0xf3])
					],
					{}
				)
			).toThrow(/Unexpected non-lazy element in stream/);
		});

		it("should throw when a lazy placeholder is followed by no lazy", () => {
			expect(() =>
				mw.deserialize([...sectionWithOneLazy(), Buffer.from([0xf3])], {})
			).toThrow(/Unexpected header byte 0xf3/);
		});
	});

	for (const c of [1, 100]) {
		for (const caseData of cases) {
			for (const prepend of items) {
				for (const append of items) {
					if (c > 1 && append !== undefined) continue;
					const data = [prepend, ...caseData, append].filter(
						(x) => x !== undefined
					);
					if (data.length * c > 200000) continue;
					if (data.length === 0) continue;
					let key = JSON.stringify(data.map(resolveLazy));
					if (key.length > 100) {
						key = `${key.slice(0, 50)} ... ${key.slice(-50)}`;
					}

					it(`should serialize ${c} x ${key} (${data.length}) correctly`, () => {
						// process.stderr.write(
						// 	`${c} x ${key.slice(0, 20)} (${data.length})\n`
						// );
						const realData = cont(data, data.length * c);
						const serialized =
							/** @type {import("../../lib/serialization/BinaryMiddleware").SerializedType} */ (
								mw.serialize(realData, {})
							);
						const newData =
							/** @type {import("../../lib/serialization/BinaryMiddleware").DeserializedType} */ (
								mw.deserialize(serialized, {})
							);
						expect(newData.map(resolveLazy)).toEqual(realData.map(resolveLazy));
					});
				}
			}
		}
	}
});
