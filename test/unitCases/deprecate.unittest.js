"use strict";

const util = require("util");
const loadWithoutNodeApi = require("../helpers/loadWithoutNodeApi");
const { deprecate } = require("../../lib/util/deprecation");

describe("deprecate", () => {
	afterEach(() => {
		jest.restoreAllMocks();
	});

	it("should use util.deprecate with the Node.js API", () => {
		const spy = jest.spyOn(util, "deprecate");
		const fn = () => 1;
		deprecate(fn, "message", "DEP_TEST_NODE");
		expect(spy).toHaveBeenCalledWith(fn, "message", "DEP_TEST_NODE");
	});

	it("should warn through process.emitWarning when util resolves to false, as in a universal bundle", () => {
		const emitWarning = jest
			.spyOn(process, "emitWarning")
			.mockImplementation(() => {});
		const descriptor = Object.getOwnPropertyDescriptor(
			process,
			"getBuiltinModule"
		);
		// Deno exposes an accessor whose setter leaves its getter unchanged.
		Object.defineProperty(process, "getBuiltinModule", {
			value: () => false,
			writable: true,
			configurable: true
		});
		try {
			const first = deprecate(() => 1, "first", "DEP_TEST_BUNDLED");
			const second = deprecate(() => 2, "second", "DEP_TEST_BUNDLED");
			expect([first(), first(), second()]).toEqual([1, 1, 2]);
			expect(emitWarning.mock.calls).toEqual([
				["first", "DeprecationWarning", "DEP_TEST_BUNDLED"]
			]);
		} finally {
			if (descriptor) {
				Object.defineProperty(process, "getBuiltinModule", descriptor);
			} else {
				Reflect.deleteProperty(process, "getBuiltinModule");
			}
		}
	});

	describe("without the Node.js API", () => {
		const { deprecate: deprecateInBrowser } = loadWithoutNodeApi(() =>
			require("../../lib/util/deprecation")
		);

		it("should warn once per code through console.warn", () => {
			const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
			const deprecated = deprecateInBrowser(
				/**
				 * @this {{ base: number }}
				 * @param {number} value value
				 * @returns {number} sum
				 */
				function add(value) {
					return this.base + value;
				},
				"add is deprecated",
				"DEP_TEST_FALLBACK"
			);
			const receiver = { base: 1, add: deprecated };
			expect(receiver.add(2)).toBe(3);
			expect(receiver.add(3)).toBe(4);
			const sameCode = deprecateInBrowser(
				() => 0,
				"other",
				"DEP_TEST_FALLBACK"
			);
			expect(sameCode()).toBe(0);
			expect(warn.mock.calls).toEqual([
				["[DEP_TEST_FALLBACK] DeprecationWarning: add is deprecated"]
			]);
		});

		it("should construct a deprecated class", () => {
			const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
			class Point {
				/**
				 * @param {number} x x
				 */
				constructor(x) {
					this.x = x;
				}

				static create() {
					return new Point(0);
				}
			}
			const DeprecatedPoint = deprecateInBrowser(
				Point,
				"Point is deprecated",
				"DEP_TEST_FALLBACK_CLASS"
			);
			const point = new DeprecatedPoint(2);
			expect(point).toBeInstanceOf(Point);
			expect(point.x).toBe(2);
			expect(DeprecatedPoint.create().x).toBe(0);
			expect(warn).toHaveBeenCalledTimes(1);
		});
	});
});
