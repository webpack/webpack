"use strict";

const util = require("util");
const loadWithoutNodeApi = require("../helpers/loadWithoutNodeApi");
const { HAS_NODE_API, getNodeBuiltin } = require("../../lib/util/nodeApi");

// WHY: under Jest on Bun a module still sees a global the test deleted
const itWhereGlobalsDelete = process.versions.bun ? it.skip : it;

describe("nodeApi", () => {
	it("should detect the Node.js API", () => {
		expect(HAS_NODE_API).toBe(true);
	});

	/**
	 * Runs `fn` while `process.getBuiltinModule` is `value`, then restores it.
	 * @param {((id: string) => typeof util) | undefined} value the stand-in
	 * @param {() => void} fn the code to run
	 */
	const withGetBuiltinModule = (value, fn) => {
		const descriptor = Object.getOwnPropertyDescriptor(
			process,
			"getBuiltinModule"
		);
		// WHY: under Jest on Deno it is an accessor whose setter doesn't change what
		// its getter returns, so an assignment would leave the real one in place
		Object.defineProperty(process, "getBuiltinModule", {
			value,
			writable: true,
			configurable: true
		});
		try {
			fn();
		} finally {
			if (descriptor) {
				Object.defineProperty(process, "getBuiltinModule", descriptor);
			} else {
				Reflect.deleteProperty(process, "getBuiltinModule");
			}
		}
	};

	it("should load a built-in through process.getBuiltinModule", () => {
		/** @type {string[]} */
		const ids = [];
		withGetBuiltinModule(
			(id) => {
				ids.push(id);
				return util;
			},
			() => {
				/** @type {jest.Mock<typeof util, [], void>} */
				const load = jest.fn(() => util);
				expect(getNodeBuiltin("util", load)).toBe(util);
				expect(ids).toEqual(["node:util"]);
				expect(load).not.toHaveBeenCalled();
			}
		);
	});

	it("should call load without process.getBuiltinModule", () => {
		withGetBuiltinModule(undefined, () => {
			/** @type {jest.Mock<typeof util, [], void>} */
			const load = jest.fn(() => util);
			expect(getNodeBuiltin("util", load)).toBe(util);
			expect(load).toHaveBeenCalledTimes(1);
		});
	});

	it("should report no Node.js API and load nothing without process.versions.node", () => {
		const nodeApi = loadWithoutNodeApi(() => require("../../lib/util/nodeApi"));
		/** @type {jest.Mock<typeof util, [], void>} */
		const load = jest.fn(() => util);
		expect(nodeApi.HAS_NODE_API).toBe(false);
		expect(nodeApi.getNodeBuiltin("util", load)).toBeUndefined();
		expect(load).not.toHaveBeenCalled();
	});
});

describe("nodeApi TextDecoder", () => {
	it("should be the global TextDecoder", () => {
		expect(require("../../lib/util/nodeApi").TextDecoder).toBe(TextDecoder);
	});

	it("should come from util without a global TextDecoder, as on Node.js 10", () => {
		const descriptor =
			/** @type {PropertyDescriptor} */
			(Object.getOwnPropertyDescriptor(globalThis, "TextDecoder"));
		Reflect.deleteProperty(globalThis, "TextDecoder");
		try {
			jest.isolateModules(() => {
				expect(require("../../lib/util/nodeApi").TextDecoder).toBe(
					util.TextDecoder
				);
			});
		} finally {
			Object.defineProperty(globalThis, "TextDecoder", descriptor);
		}
	});

	itWhereGlobalsDelete(
		"should load without a TextDecoder in a runtime with neither",
		() => {
			const descriptor =
				/** @type {PropertyDescriptor} */
				(Object.getOwnPropertyDescriptor(globalThis, "TextDecoder"));
			Reflect.deleteProperty(globalThis, "TextDecoder");
			try {
				const nodeApi = loadWithoutNodeApi(() =>
					require("../../lib/util/nodeApi")
				);
				expect(nodeApi.TextDecoder).toBeUndefined();
			} finally {
				Object.defineProperty(globalThis, "TextDecoder", descriptor);
			}
		}
	);
});

describe("nodeApi format", () => {
	const { format } = require("../../lib/util/nodeApi");

	it("should use util.format with the Node.js API", () => {
		expect(format("%s has %d items", "list", 3, { extra: true })).toBe(
			util.format("%s has %d items", "list", 3, { extra: true })
		);
	});

	describe("without the Node.js API", () => {
		const { format: formatInBrowser } = loadWithoutNodeApi(() =>
			require("../../lib/util/nodeApi")
		);

		it("should replace every placeholder", () => {
			expect(
				formatInBrowser(
					"%s %d %i %f %j %o %O %c100%%",
					"text",
					"4",
					"5.9",
					"1.5",
					{ a: 1 },
					[1],
					null,
					"color: red"
				)
			).toBe('text 4 5 1.5 {"a":1} [1] null 100%');
		});

		it("should keep placeholders without values and append extra values", () => {
			expect(formatInBrowser("%s and %s", "one")).toBe("one and %s");
			expect(formatInBrowser("done", 1, true)).toBe("done 1 true");
			expect(formatInBrowser(42, "items")).toBe("42 items");
		});

		// WHY: util.format() prints objects and functions with util.inspect(), and
		// strings under %o and %O quoted by it; without Node.js the fallback prints
		// String() and JSON instead, so only the values below must match exactly.
		const VALUES = [
			"text",
			"",
			"42",
			"-0",
			"0x10",
			"4.5e3",
			" 7 ",
			"abc",
			42,
			-0,
			0,
			4.5,
			-1.5,
			1e21,
			Number.NaN,
			Infinity,
			-Infinity,
			true,
			false,
			null,
			undefined,
			BigInt(10),
			BigInt(-3),
			Symbol("s"),
			"%s",
			"%%"
		];
		const FORMATS = [
			"%s",
			"%d",
			"%i",
			"%f",
			"%j",
			"%o",
			"%O",
			"%c",
			"%%",
			"%x",
			"%",
			"100%",
			"%%s",
			"%s%s",
			"%s %% %s",
			"%s%",
			"%%%s%%",
			"a %s b %d c",
			"no placeholders"
		];

		it.each(FORMATS)("should match util.format for %j", (template) => {
			/** @type {string[]} */
			const differences = [];
			for (const value of VALUES) {
				const quoted =
					typeof value === "string" && /^%[oO]$/.test(template.trim());
				if (quoted) continue;
				/** @type {[string, ...(typeof VALUES)[number][]][]} */
				const calls = [
					[template],
					[template, value],
					[template, value, value],
					[template, value, "rest", value]
				];
				for (const args of calls) {
					/** @type {string} */
					let expected;
					try {
						expected = util.format(...args);
					} catch (_err) {
						expect(() => formatInBrowser(...args)).toThrow(/./);
						continue;
					}
					if (formatInBrowser(...args) !== expected) {
						differences.push(util.inspect(args));
					}
				}
			}
			expect(differences).toEqual([]);
		});

		it("should match util.format for a non-string first value", () => {
			for (const value of VALUES) {
				expect(formatInBrowser(value, "x", value)).toBe(
					util.format(value, "x", value)
				);
			}
		});

		it("should print an error by its stack and survive a value String() refuses", () => {
			const error = new Error("failed");
			expect(formatInBrowser("%s", error)).toBe(error.stack);
			expect(formatInBrowser("value", Object.create(null))).toBe(
				"value [object Object]"
			);
			expect(formatInBrowser("%s", { toString: () => "custom" })).toBe(
				"custom"
			);
		});

		it("should throw for %j as util.format does, unless the value is circular", () => {
			expect(() => util.format("%j", BigInt(1))).toThrow(/./);
			expect(() => formatInBrowser("%j", BigInt(1))).toThrow(/./);
			expect(formatInBrowser("%o", BigInt(1))).toBe(
				util.format("%o", BigInt(1))
			);
			// JSON can't print a BigInt inside an object, which util.format() prints
			expect(formatInBrowser("%o %O", { a: BigInt(1) }, [BigInt(2)])).toBe(
				"[object Object] 2"
			);
		});

		it("should print a circular value as [Circular]", () => {
			/** @typedef {{ self?: Circular }} Circular */
			/** @type {Circular} */
			const circular = {};
			circular.self = circular;
			expect(formatInBrowser("%j", circular)).toBe("[Circular]");
		});
	});
});

describe("config defaults without the Node.js API", () => {
	it("should apply the same snapshot defaults as without Plug'n'Play", () => {
		const [defaults, normalization] = loadWithoutNodeApi(() => [
			require("../../lib/config/defaults"),
			require("../../lib/config/normalization")
		]);
		/**
		 * @param {typeof import("../../lib/config/defaults")} defaultsModule defaults module
		 * @param {typeof import("../../lib/config/normalization")} normalizationModule normalization module
		 * @returns {import("../../declarations/WebpackOptions").WebpackOptionsNormalized["snapshot"]} snapshot options with defaults
		 */
		const getSnapshot = (defaultsModule, normalizationModule) => {
			const options = normalizationModule.getNormalizedWebpackOptions({
				experiments: { futureDefaults: true }
			});
			defaultsModule.applyWebpackOptionsDefaults(options);
			return options.snapshot;
		};
		expect(getSnapshot(defaults, normalization)).toEqual(
			getSnapshot(
				require("../../lib/config/defaults"),
				require("../../lib/config/normalization")
			)
		);
	});
});

describe("nodeApi process helpers", () => {
	const { getEnv, hrtime, nextTick } = require("../../lib/util/nodeApi");

	afterEach(() => {
		jest.restoreAllMocks();
	});

	it("should call process.nextTick at call time with the Node.js API", () => {
		const spy = jest.spyOn(process, "nextTick");
		const callback = () => {};
		nextTick(callback);
		expect(spy).toHaveBeenCalledWith(callback);
	});

	it("should call process.hrtime with the Node.js API", () => {
		const spy = jest.spyOn(process, "hrtime");
		const start = hrtime();
		const elapsed = hrtime(start);
		expect(spy.mock.calls).toEqual([[undefined], [start]]);
		expect(elapsed[0]).toBeGreaterThanOrEqual(0);
	});

	it("should return process.env with the Node.js API", () => {
		expect(getEnv()).toBe(process.env);
	});

	describe("without the Node.js API", () => {
		const nodeApi = loadWithoutNodeApi(() => require("../../lib/util/nodeApi"));

		it("should run nextTick callbacks as microtasks, in order", async () => {
			/** @type {number[]} */
			const order = [];
			nodeApi.nextTick(() => order.push(1));
			nodeApi.nextTick(() => order.push(2));
			expect(order).toEqual([]);
			await Promise.resolve();
			expect(order).toEqual([1, 2]);
		});

		it("should fall back to a promise without queueMicrotask", async () => {
			const descriptor =
				/** @type {PropertyDescriptor} */
				(Object.getOwnPropertyDescriptor(globalThis, "queueMicrotask"));
			Reflect.deleteProperty(globalThis, "queueMicrotask");
			try {
				const { nextTick: nextTickWithPromise } = loadWithoutNodeApi(() =>
					require("../../lib/util/nodeApi")
				);
				/** @type {number[]} */
				const order = [];
				nextTickWithPromise(() => order.push(1));
				expect(order).toEqual([]);
				await Promise.resolve();
				expect(order).toEqual([1]);
			} finally {
				Object.defineProperty(globalThis, "queueMicrotask", descriptor);
			}
		});

		const hostNow = performance.now;

		/** @type {{ descriptor: PropertyDescriptor | undefined } | undefined} */
		let ownNow;

		/**
		 * Replaces `performance.now` with a mock until the test ends.
		 * @returns {jest.Mock<number, []>} the mock
		 */
		const mockPerformanceNow = () => {
			/** @type {jest.Mock<number, []>} */
			const now = jest.fn(() => 0);
			if (ownNow === undefined) {
				ownNow = {
					descriptor: Object.getOwnPropertyDescriptor(performance, "now")
				};
			}
			// WHY: Node.js 18 has a read-only `now` that no own property shadows, so the
			// assignment `jest.spyOn` makes throws; a defined own property shadows it
			Object.defineProperty(performance, "now", {
				value: now,
				configurable: true,
				writable: true
			});
			return now;
		};

		afterEach(() => {
			if (ownNow === undefined) return;
			// WHY: Bun keeps `now` as an own property, so deleting the mock alone
			// would leave the worker without `performance.now`
			if (ownNow.descriptor) {
				Object.defineProperty(performance, "now", ownNow.descriptor);
			} else {
				Reflect.deleteProperty(performance, "now");
			}
			ownNow = undefined;
		});

		it("should put the host performance.now back after a mock", () => {
			mockPerformanceNow();
			expect(performance.now).not.toBe(hostNow);
		});

		it("should keep the host performance.now once a mock is gone", () => {
			expect(performance.now).toBe(hostNow);
		});

		it("should build hrtime tuples from performance.now", () => {
			const now = mockPerformanceNow();
			now.mockReturnValueOnce(1500.25).mockReturnValueOnce(3000.5);
			const start = nodeApi.hrtime();
			expect(start).toEqual([1, 500250000]);
			expect(nodeApi.hrtime(start)).toEqual([1, 500250000]);
		});

		it("should borrow a second when the nanoseconds go negative", () => {
			mockPerformanceNow().mockReturnValueOnce(2100);
			expect(nodeApi.hrtime([1, 900000000])).toEqual([0, 200000000]);
		});

		it("should carry nanoseconds that round up to a whole second", () => {
			mockPerformanceNow().mockReturnValueOnce(999.9999999996);
			expect(nodeApi.hrtime()).toEqual([1, 0]);
		});

		it("should keep hrtime tuples in range and exact against BigInt math", () => {
			let seed = 7;
			const random = () =>
				(seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
			const now = mockPerformanceNow();
			for (let i = 0; i < 10000; i++) {
				const startMilliseconds = random() * 1e7;
				const endMilliseconds = startMilliseconds + random() * 1e5;
				now
					.mockReturnValueOnce(startMilliseconds)
					.mockReturnValueOnce(endMilliseconds);
				const start = nodeApi.hrtime();
				const elapsed = nodeApi.hrtime(start);
				for (const [seconds, nanoseconds] of [start, elapsed]) {
					expect(Number.isInteger(seconds) && seconds >= 0).toBe(true);
					expect(Number.isInteger(nanoseconds)).toBe(true);
					expect(nanoseconds >= 0 && nanoseconds < 1e9).toBe(true);
				}
				const toNanoseconds = (/** @type {number} */ milliseconds) =>
					BigInt(Math.round(milliseconds * 1e6));
				const expected =
					toNanoseconds(endMilliseconds) - toNanoseconds(startMilliseconds);
				const actual = BigInt(elapsed[0]) * BigInt(1e9) + BigInt(elapsed[1]);
				expect(Number(actual - expected)).toBeLessThanOrEqual(1);
				expect(Number(expected - actual)).toBeLessThanOrEqual(1);
			}
		});

		itWhereGlobalsDelete(
			"should build hrtime tuples from Date.now without performance",
			() => {
				const descriptor =
					/** @type {PropertyDescriptor} */
					(Object.getOwnPropertyDescriptor(globalThis, "performance"));
				Reflect.deleteProperty(globalThis, "performance");
				try {
					jest.spyOn(Date, "now").mockReturnValueOnce(2500);
					expect(nodeApi.hrtime()).toEqual([2, 500000000]);
				} finally {
					Object.defineProperty(globalThis, "performance", descriptor);
				}
			}
		);

		it("should return an empty, frozen env", () => {
			expect(nodeApi.getEnv()).toEqual({});
			expect(Object.isFrozen(nodeApi.getEnv())).toBe(true);
		});
	});
});
