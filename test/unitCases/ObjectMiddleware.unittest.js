"use strict";

const path = require("path");
const deprecationTracking = require("../helpers/deprecationTracking");
const { Logger } = require("../../lib/logging/Logger");
const ObjectMiddleware = require("../../lib/serialization/ObjectMiddleware");
const SerializerMiddleware = require("../../lib/serialization/SerializerMiddleware");

/** @typedef {import("../../lib/serialization/types").ComplexSerializableType} ComplexSerializableType */
/** @typedef {import("../../lib/serialization/types").PrimitiveSerializableType} PrimitiveSerializableType */
/** @typedef {import("../../lib/serialization/SerializerMiddleware").LazyTarget} LazyTarget */
/** @typedef {typeof globalThis & { __serializationFixtureLoaded?: boolean }} FixtureGlobal */
/** @typedef {{ self?: Circular }} Circular */

const middleware = new ObjectMiddleware(() => {}, "xxhash64");
// Only the error paths log, so a sink is enough
/** @type {Logger} */
const logger = new Logger(
	() => {},
	() => logger
);
const context = { logger };

/** A node that reaches itself, so only `setCircularReference` can serialize it. */
class Cycle {
	/**
	 * @param {string} name name
	 */
	constructor(name) {
		/** @type {string} */
		this.name = name;
		/** @type {Cycle | undefined} */
		this.next = undefined;
	}
}

ObjectMiddleware.register(
	Cycle,
	"test/unitCases/ObjectMiddleware.unittest",
	"Cycle",
	{
		/**
		 * @param {Cycle} item item
		 * @param {import("../../lib/serialization/ObjectMiddleware").ObjectSerializerContext} context context
		 */
		serialize(item, { write, setCircularReference }) {
			setCircularReference(item);
			write(item.name);
			write(item.next);
		},
		/**
		 * @param {import("../../lib/serialization/ObjectMiddleware").ObjectDeserializerContext} context context
		 * @returns {Cycle} item
		 */
		deserialize({ read, setCircularReference }) {
			const item = new Cycle("");
			setCircularReference(item);
			item.name = /** @type {string} */ (read());
			item.next = /** @type {Cycle | undefined} */ (read());
			return item;
		}
	}
);

/** Registered under a moved request, still restorable from the old one. */
class Moved {
	/**
	 * @param {number} value value
	 */
	constructor(value) {
		/** @type {number} */
		this.value = value;
	}
}

ObjectMiddleware.register(
	Moved,
	"test/ObjectMiddleware.unittest/new",
	"Moved",
	{
		/**
		 * @param {Moved} item item
		 * @param {import("../../lib/serialization/ObjectMiddleware").ObjectSerializerContext} context context
		 */
		serialize(item, { write }) {
			write(item.value);
		},
		/**
		 * @param {import("../../lib/serialization/ObjectMiddleware").ObjectDeserializerContext} context context
		 * @returns {Moved} item
		 */
		deserialize({ read }) {
			return new Moved(/** @type {number} */ (read()));
		}
	}
);

ObjectMiddleware.registerLegacyRequest(
	Moved,
	"test/ObjectMiddleware.unittest/old",
	"Moved"
);

/** Rolls back over its own `setCircularReference`, then writes itself again. */
class RolledBackCycle {
	constructor() {
		/** @type {string} */
		this.name = "rolled back";
	}
}

ObjectMiddleware.register(
	RolledBackCycle,
	"test/unitCases/ObjectMiddleware.unittest",
	"RolledBackCycle",
	{
		/**
		 * @param {RolledBackCycle} item item
		 * @param {import("../../lib/serialization/ObjectMiddleware").ObjectSerializerContext} context context
		 */
		serialize(item, context) {
			const state = context.snapshot();
			context.setCircularReference(item);
			context.rollback(state);
			context.write(item);
		},
		/**
		 * @returns {RolledBackCycle} item
		 */
		deserialize() {
			return new RolledBackCycle();
		}
	}
);

class Unregistered {}

class NotSerializable {}

ObjectMiddleware.registerNotSerializable(NotSerializable);

/**
 * @template {ComplexSerializableType} T
 * @param {T} value the value to round-trip
 * @returns {T} what came back
 */
const roundTrip = (value) => {
	const serialized = middleware.serialize([value], context);
	expect(serialized).not.toBeNull();
	// every value here serializes synchronously
	const deserialized = middleware.deserialize(
		/** @type {PrimitiveSerializableType[]} */ (serialized),
		context
	);
	return /** @type {T} */ (
		/** @type {ComplexSerializableType[]} */ (deserialized)[0]
	);
};

describe("ObjectMiddleware", () => {
	// One case per branch of the item dispatch, since the format is positional:
	// a value written on the wrong branch corrupts everything after it.
	const cases = {
		"a small integer": 42,
		"a negative integer": -7,
		"a float": 1.5,
		zero: 0,
		true: true,
		false: false,
		undefined,
		null: null,
		"an empty string": "",
		"a one character string": "a",
		"a short string": "ab",
		"a long string": "webpack".repeat(500),
		"a multibyte string": "😀 üñî",
		"a plain object": { a: 1, b: "two", c: false, d: undefined, e: null },
		"a nested object": { a: { b: { c: [1, 2, 3] } } },
		"an array of mixed items": [1, "two", true, null, undefined, { x: 1 }],
		"an empty array": [],
		"a Map": new Map([
			["a", 1],
			["b", 2]
		]),
		"a Set": new Set([1, "two", false]),
		"a Date": new Date(1600000000000),
		"a RegExp": /ab+c/gi,
		"a null prototype object": Object.assign(
			/** @type {Record<string, number>} */ (Object.create(null)),
			{ a: 1 }
		),
		"a buffer": Buffer.from("hello webpack"),
		"an empty buffer": Buffer.alloc(0)
	};

	for (const name of Object.keys(cases)) {
		it(`round-trips ${name}`, () => {
			const value = cases[/** @type {keyof typeof cases} */ (name)];
			expect(roundTrip(value)).toStrictEqual(value);
		});
	}

	it("round-trips an Error with its message", () => {
		const result = roundTrip(new TypeError("nope"));
		expect(result).toBeInstanceOf(TypeError);
		expect(result.message).toBe("nope");
	});

	it("keeps a repeated string equal on both sides", () => {
		const long = "a-repeated-request-string";
		expect(roundTrip([long, long, long])).toStrictEqual([long, long, long]);
	});

	it("restores a repeated object as one shared reference", () => {
		const shared = { shared: true };
		const result = roundTrip([shared, shared]);
		expect(result[0]).toStrictEqual(shared);
		expect(result[1]).toBe(result[0]);
	});

	it("restores equal buffers written twice", () => {
		const buffer = Buffer.from("some buffer content");
		const result = roundTrip([buffer, Buffer.from(buffer)]);
		expect(result[0]).toStrictEqual(buffer);
		expect(result[1]).toStrictEqual(buffer);
	});

	it("keeps different buffers of the same length apart", () => {
		// 17 buffers of 64 bytes go past the array and into the hashed map
		const buffers = Array.from({ length: 17 }, (_, i) => Buffer.alloc(64, i));
		const values = [
			...buffers,
			Buffer.from(buffers[0]),
			Buffer.from(buffers[16])
		];
		expect(roundTrip(values)).toStrictEqual(values);
	});

	it("round-trips a lazy value", () => {
		// Targets another middleware, as a real lazy targets the binary one
		/** @type {import("../../lib/serialization/SerializerMiddleware").LazyFunction<{ inside: string }[], PrimitiveSerializableType[], LazyTarget, undefined>} */
		const lazy = SerializerMiddleware.createLazy(
			() => [{ inside: "the lazy" }],
			/** @type {LazyTarget} */ (new SerializerMiddleware())
		);
		const result = roundTrip(lazy);
		expect(SerializerMiddleware.isLazy(result)).toBe(true);
		expect(result()).toStrictEqual([{ inside: "the lazy" }]);
	});

	it("rejects a function that is not lazy", () => {
		expect(() => middleware.serialize([() => {}], context)).toThrow(
			/Unexpected function/
		);
	});

	it("rejects a circular reference", () => {
		/** @type {Circular} */
		const circular = {};
		circular.self = circular;
		expect(() => middleware.serialize([circular], context)).toThrow(
			/circular references/
		);
	});

	it("round-trips a cycle declared with setCircularReference", () => {
		const first = new Cycle("first");
		const second = new Cycle("second");
		first.next = second;
		second.next = first;
		const result = roundTrip(first);
		expect(result.name).toBe("first");
		const next = /** @type {Cycle} */ (result.next);
		expect(next.name).toBe("second");
		expect(next.next).toBe(result);
	});

	it("names the path to the value it could not serialize", () => {
		expect(() =>
			middleware.serialize([{ outer: { inner: () => {} } }], context)
		).toThrow(/while serializing Object \{ outer \} -> Object \{ inner \}/);
	});

	it("names a RegExp in the path by its source", () => {
		const regExp = /a/g;
		let reads = 0;
		Object.defineProperty(regExp, "source", {
			get() {
				if (reads++ === 0) throw new Error("source unavailable");
				return "a";
			}
		});
		expect(() => middleware.serialize([{ regExp }], context)).toThrow(
			/while serializing Object \{ regExp \} -> \/a\/g/
		);
	});

	it("forgets a rolled back setCircularReference", () => {
		expect(() =>
			middleware.serialize([new RolledBackCycle()], context)
		).toThrow(/circular references/);
	});

	it("rejects a class with no registered serializer", () => {
		expect(() => middleware.serialize([new Unregistered()], context)).toThrow(
			/No serializer registered for Unregistered/
		);
	});

	it("returns null for a class registered as not serializable", () => {
		expect(middleware.serialize([new NotSerializable()], context)).toBeNull();
	});
});

describe("ObjectMiddleware.registerLegacyRequest", () => {
	it("restores what was written before the class moved", () => {
		const written = middleware.serialize([new Moved(42)], context);
		const oldPack = /** @type {PrimitiveSerializableType[]} */ (written).map(
			(token) =>
				token === "test/ObjectMiddleware.unittest/new"
					? "test/ObjectMiddleware.unittest/old"
					: token
		);

		const [restored] = /** @type {Moved[]} */ (
			middleware.deserialize(oldPack, context)
		);

		expect(restored).toBeInstanceOf(Moved);
		expect(restored.value).toBe(42);
	});

	it("keeps writing the current request", () => {
		expect(middleware.serialize([new Moved(1)], context)).toContain(
			"test/ObjectMiddleware.unittest/new"
		);
	});

	it("rejects a constructor that is not registered", () => {
		expect(() =>
			ObjectMiddleware.registerLegacyRequest(Unregistered, "test/whatever")
		).toThrow(/is not registered/);
	});

	it("rejects a request that is already taken", () => {
		expect(() =>
			ObjectMiddleware.registerLegacyRequest(
				Moved,
				"test/ObjectMiddleware.unittest/old",
				"Moved"
			)
		).toThrow(/is already registered/);
	});
});

describe("ObjectMiddleware restoring a request that is not registered", () => {
	const fixtures = path.resolve(__dirname, "./ObjectMiddleware");
	const loadedFlag = path.join(fixtures, "loaded-flag.js");
	const lateClass = path.join(fixtures, "late-class.js");

	afterEach(() => {
		delete (
			/** @type {FixtureGlobal} */ (globalThis).__serializationFixtureLoaded
		);
	});

	/**
	 * @param {string} request request to write in place of the registered one
	 * @returns {PrimitiveSerializableType[]} serialized data naming that request
	 */
	const naming = (request) =>
		/** @type {PrimitiveSerializableType[]} */ (
			middleware.serialize([new Moved(1)], context)
		).map((token) =>
			token === "test/ObjectMiddleware.unittest/new" ? request : token
		);

	it("imports the request with a deprecation", async () => {
		const tracker = deprecationTracking.start();
		const result = middleware.deserialize(naming(loadedFlag), context);
		expect(result).toBeInstanceOf(Promise);
		await expect(result).rejects.toThrow(
			`No deserializer registered for ${loadedFlag}/Moved`
		);
		expect(tracker().map(({ code }) => code)).toEqual([
			"DEP_WEBPACK_SERIALIZATION_REQUIRE_FROM_CACHE"
		]);
		expect(
			/** @type {FixtureGlobal} */ (globalThis).__serializationFixtureLoaded
		).toBe(true);
	});

	it("says how to register it", async () => {
		await expect(
			Promise.resolve().then(() =>
				middleware.deserialize(naming(loadedFlag), context)
			)
		).rejects.toThrow(/registerLoader/);
	});

	// `import()` with top-level await runs from Node.js 14.8
	(Number(process.versions.node.split(".")[0]) >= 16 ? it : it.skip)(
		"imports a request that is an ES module",
		async () => {
			const esmFlag = path.join(fixtures, "esm-flag.mjs");
			await expect(
				middleware.deserialize(naming(esmFlag), context)
			).rejects.toThrow(`No deserializer registered for ${esmFlag}/Moved`);
			expect(
				/** @type {FixtureGlobal} */ (globalThis).__serializationFixtureLoaded
			).toBe(true);
		}
	);

	it("restores a class a loader registered for the request", () => {
		ObjectMiddleware.registerLoader(/[\\/]late-class\.js$/, (request) => {
			require(request);
			return true;
		});
		const written = naming(lateClass).map((token) =>
			token === "Moved" ? null : token
		);

		const tracker = deprecationTracking.start();
		// an instance of the fixture's class
		const [restored] = /** @type {{ value: number }[]} */ (
			middleware.deserialize(written, context)
		);

		expect(tracker()).toEqual([]);
		expect(restored).toBeInstanceOf(require(lateClass));
		expect(restored.value).toBe(1);
	});

	it("asks a global and sticky loader about every request it matches", async () => {
		const requests = ["/virtual/flagged-a.js", "/virtual/flagged-b.js"];
		/** @type {string[]} */
		const asked = [];
		ObjectMiddleware.registerLoader(/.*[\\/]flagged-[ab]\.js$/gy, (request) => {
			asked.push(request);
			class Flagged {}
			ObjectMiddleware.register(Flagged, request, null, {
				serialize() {},
				deserialize({ read }) {
					read();
					return new Flagged();
				}
			});
			return true;
		});
		for (const request of requests) {
			// a request no loader claims falls back to `require` and rejects
			await Promise.resolve()
				.then(() =>
					middleware.deserialize(
						naming(request).map((token) => (token === "Moved" ? null : token)),
						context
					)
				)
				.catch(() => {});
		}
		expect(asked).toEqual(requests);
	});

	it("waits for a loader that returns a promise", async () => {
		const lateAsyncClass = path.join(fixtures, "late-async-class.js");
		ObjectMiddleware.registerLoader(/[\\/]late-async-class\.js$/, (request) =>
			Promise.resolve().then(() => {
				require(request);
				return true;
			})
		);
		const written = naming(lateAsyncClass).map((token) =>
			token === "Moved" ? null : token
		);

		const tracker = deprecationTracking.start();
		const result = middleware.deserialize(written, context);
		// the class is not registered yet, so the result waits for the loader
		expect(result).toBeInstanceOf(Promise);
		const [restored] = /** @type {{ value: number }[]} */ (await result);

		expect(tracker()).toEqual([]);
		expect(restored).toBeInstanceOf(require(lateAsyncClass));
		expect(restored.value).toBe(1);
	});

	it("waits for a loader that returns a promise in a lazy value", async () => {
		const lateLazyClass = path.join(fixtures, "late-lazy-class.js");
		ObjectMiddleware.registerLoader(/[\\/]late-lazy-class\.js$/, (request) =>
			Promise.resolve().then(() => {
				require(request);
				return true;
			})
		);
		const inner = naming(lateLazyClass).map((token) =>
			token === "Moved" ? null : token
		);
		const written = [
			.../** @type {PrimitiveSerializableType[]} */ (
				middleware.serialize([], context)
			),
			// no options and nothing serialized yet, so neither is left to inference
			SerializerMiddleware.createLazy(
				() => inner,
				/** @type {LazyTarget} */ (new SerializerMiddleware()),
				undefined,
				undefined
			)
		];

		const [lazy] = /** @type {(() => Promise<{ value: number }>)[]} */ (
			middleware.deserialize(
				/** @type {PrimitiveSerializableType[]} */ (written),
				context
			)
		);
		const restored = await lazy();

		expect(restored).toBeInstanceOf(require(lateLazyClass));
		expect(restored.value).toBe(1);
	});

	it("imports the request when a loader's promise resolves to false", async () => {
		// a request no earlier test loaded
		const unclaimedFlag = path.join(fixtures, "unclaimed-flag.js");
		ObjectMiddleware.registerLoader(/[\\/]unclaimed-flag\.js$/, () =>
			Promise.resolve(false)
		);

		const tracker = deprecationTracking.start();
		await expect(
			middleware.deserialize(naming(unclaimedFlag), context)
		).rejects.toThrow(`No deserializer registered for ${unclaimedFlag}/Moved`);
		expect(
			/** @type {FixtureGlobal} */ (globalThis).__serializationFixtureLoaded
		).toBe(true);
		expect(tracker()).toHaveLength(1);
	});

	/** A class a loader registers itself, without loading a file. */
	class Virtual {
		/**
		 * @param {number} value value
		 */
		constructor(value) {
			/** @type {number} */
			this.value = value;
		}
	}

	/**
	 * @param {string} request request to register `Virtual` under
	 */
	const registerVirtual = (request) => {
		// a constructor registers once, so each request gets its own
		ObjectMiddleware.register(class extends Virtual {}, request, "Moved", {
			/**
			 * @param {Virtual} item item
			 * @param {import("../../lib/serialization/ObjectMiddleware").ObjectSerializerContext} context context
			 */
			serialize(item, { write }) {
				write(item.value);
			},
			/**
			 * @param {import("../../lib/serialization/ObjectMiddleware").ObjectDeserializerContext} context context
			 * @returns {Virtual} item
			 */
			deserialize({ read }) {
				return new Virtual(/** @type {number} */ (read()));
			}
		});
	};

	it("tries the next loader when a loader's promise resolves to false", async () => {
		ObjectMiddleware.registerLoader(/^virtual\/chained$/, () =>
			Promise.resolve(false)
		);
		ObjectMiddleware.registerLoader(/^virtual\/chained$/, (request) => {
			registerVirtual(request);
			return true;
		});

		const tracker = deprecationTracking.start();
		const [restored] = /** @type {Virtual[]} */ (
			await middleware.deserialize(naming("virtual/chained"), context)
		);

		expect(tracker()).toEqual([]);
		expect(restored).toBeInstanceOf(Virtual);
		expect(restored.value).toBe(1);
	});

	it("loads a request once for restores that wait on it together", async () => {
		let calls = 0;
		ObjectMiddleware.registerLoader(/^virtual\/shared$/, (request) => {
			calls++;
			return Promise.resolve().then(() => {
				// registering twice would throw
				registerVirtual(request);
				return true;
			});
		});
		const written = naming("virtual/shared");

		const restored = /** @type {Virtual[][]} */ (
			await Promise.all([
				middleware.deserialize(written, context),
				middleware.deserialize(written, context)
			])
		);

		expect(calls).toBe(1);
		expect(restored.map(([item]) => item.value)).toEqual([1, 1]);
	});

	it("tests a loader's RegExp only when the loader's turn comes", async () => {
		ObjectMiddleware.registerLoader(/^virtual\/first$/, (request) => {
			registerVirtual(request);
			return true;
		});
		// a global RegExp moves its `lastIndex` on each successful test
		ObjectMiddleware.registerLoader(
			/^virtual\/(?:first|second)$/g,
			(request) => {
				registerVirtual(request);
				return true;
			}
		);

		const tracker = deprecationTracking.start();
		const first = /** @type {Virtual[]} */ (
			await middleware.deserialize(naming("virtual/first"), context)
		);
		const second = /** @type {Virtual[]} */ (
			await middleware.deserialize(naming("virtual/second"), context)
		);

		expect(tracker()).toEqual([]);
		expect([first[0].value, second[0].value]).toEqual([1, 1]);
	});

	it("waits for a load that registered its class before it settled", async () => {
		let initialized = false;
		/** @type {(() => void) | undefined} */
		let finish;
		ObjectMiddleware.registerLoader(/^virtual\/early$/, (request) => {
			registerVirtual(request);
			return new Promise((resolve) => {
				finish = () => {
					initialized = true;
					resolve(true);
				};
			});
		});
		const written = naming("virtual/early");

		const first = middleware.deserialize(written, context);
		const second = middleware.deserialize(written, context);
		// the class is registered, but its load has not settled yet
		expect(second).toBeInstanceOf(Promise);
		const waited = Promise.resolve(second).then(() => initialized);
		/** @type {() => void} */ (finish)();

		expect(await waited).toBe(true);
		await first;
	});
});
