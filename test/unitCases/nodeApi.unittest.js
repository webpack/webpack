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
