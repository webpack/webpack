"use strict";

const util = require("util");
const loadWithoutNodeApi = require("../helpers/loadWithoutNodeApi");
const { HAS_NODE_API, getNodeBuiltin } = require("../../lib/util/nodeApi");

describe("nodeApi", () => {
	it("should detect the Node.js API", () => {
		expect(HAS_NODE_API).toBe(true);
	});

	it("should load a built-in through process.getBuiltinModule", () => {
		const getBuiltinModule = process.getBuiltinModule;
		/** @type {string[]} */
		const ids = [];
		Reflect.set(process, "getBuiltinModule", (/** @type {string} */ id) => {
			ids.push(id);
			return util;
		});
		try {
			const load = jest.fn(() => util);
			expect(getNodeBuiltin("util", load)).toBe(util);
			expect(ids).toEqual(["node:util"]);
			expect(load).not.toHaveBeenCalled();
		} finally {
			process.getBuiltinModule = getBuiltinModule;
		}
	});

	it("should call load without process.getBuiltinModule", () => {
		const getBuiltinModule = process.getBuiltinModule;
		Reflect.set(process, "getBuiltinModule", undefined);
		try {
			expect(getNodeBuiltin("util", () => require("util"))).toBe(util);
		} finally {
			process.getBuiltinModule = getBuiltinModule;
		}
	});

	it("should report no Node.js API and load nothing without process.versions.node", () => {
		const nodeApi = loadWithoutNodeApi(() => require("../../lib/util/nodeApi"));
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

		it("should print a circular value as [Circular]", () => {
			/** @type {{ self?: object }} */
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

		it("should build hrtime tuples from performance.now", () => {
			const now = jest.spyOn(performance, "now");
			now.mockReturnValueOnce(1500.25).mockReturnValueOnce(3000.5);
			const start = nodeApi.hrtime();
			expect(start).toEqual([1, 500250000]);
			expect(nodeApi.hrtime(start)).toEqual([1, 500250000]);
		});

		it("should borrow a second when the nanoseconds go negative", () => {
			jest.spyOn(performance, "now").mockReturnValueOnce(2100);
			expect(nodeApi.hrtime([1, 900000000])).toEqual([0, 200000000]);
		});

		it("should build hrtime tuples from Date.now without performance", () => {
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
		});

		it("should return an empty, frozen env", () => {
			expect(nodeApi.getEnv()).toEqual({});
			expect(Object.isFrozen(nodeApi.getEnv())).toBe(true);
		});
	});
});

describe("nodeApi path and url", () => {
	it("should use the path and url of Node.js with the Node.js API", () => {
		const nodeApi = require("../../lib/util/nodeApi");
		expect(nodeApi.path).toBe(require("path"));
		expect(nodeApi.pathToFileURL).toBe(require("url").pathToFileURL);
		expect(nodeApi.fileURLToPath).toBe(require("url").fileURLToPath);
	});

	it("should use the POSIX implementations without the Node.js API", () => {
		const [nodeApi, posixPath] = loadWithoutNodeApi(() => [
			require("../../lib/util/nodeApi"),
			require("../../lib/util/posixPath")
		]);
		expect(nodeApi.path).toBe(posixPath.path);
		expect(nodeApi.pathToFileURL).toBe(posixPath.pathToFileURL);
		expect(nodeApi.fileURLToPath).toBe(posixPath.fileURLToPath);
		expect(nodeApi.path.resolve("src", "../index.js")).toBe("/index.js");
	});
});
