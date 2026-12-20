"use strict";

const getSymbolDescription = require("../../lib/util/getSymbolDescription");

describe("getSymbolDescription", () => {
	it("reads the description", () => {
		expect(getSymbolDescription(Symbol("name"))).toBe("name");
		expect(getSymbolDescription(Symbol("a(b)"))).toBe("a(b)");
		expect(getSymbolDescription(Symbol(""))).toBe("");
		expect(getSymbolDescription(Symbol())).toBeUndefined();
	});

	describe("without Symbol#description", () => {
		const descriptor = /** @type {PropertyDescriptor} */ (
			Object.getOwnPropertyDescriptor(Symbol.prototype, "description")
		);

		// Node 10 has no `Symbol#description`: every symbol reads `undefined`
		beforeAll(() => {
			Object.defineProperty(Symbol.prototype, "description", {
				configurable: true,
				get: () => undefined
			});
		});

		afterAll(() => {
			Object.defineProperty(Symbol.prototype, "description", descriptor);
		});

		it("reads the description from the symbol's string", () => {
			expect(getSymbolDescription(Symbol("name"))).toBe("name");
			expect(getSymbolDescription(Symbol("a(b)"))).toBe("a(b)");
			expect(getSymbolDescription(Symbol())).toBeUndefined();
		});
	});
});
