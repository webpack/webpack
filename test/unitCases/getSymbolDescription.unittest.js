"use strict";

const getSymbolDescription = require("../../lib/util/getSymbolDescription");

const descriptor = Object.getOwnPropertyDescriptor(
	Symbol.prototype,
	"description"
);

describe("getSymbolDescription", () => {
	it("reads the description", () => {
		expect(getSymbolDescription(Symbol("name"))).toBe("name");
		expect(getSymbolDescription(Symbol("a(b)"))).toBe("a(b)");
		expect(getSymbolDescription(Symbol())).toBeUndefined();
	});

	// Without it, `Symbol("")` prints as `Symbol()` and reads `undefined` too
	(descriptor ? it : it.skip)("tells an empty description from none", () => {
		expect(getSymbolDescription(Symbol(""))).toBe("");
	});

	describe("without Symbol#description", () => {
		// Node 10 has no `Symbol#description`: every symbol reads `undefined`
		beforeAll(() => {
			Object.defineProperty(Symbol.prototype, "description", {
				configurable: true,
				get: () => undefined
			});
		});

		afterAll(() => {
			if (descriptor) {
				Object.defineProperty(Symbol.prototype, "description", descriptor);
			} else {
				delete (
					/** @type {{ description?: string }} */ (Symbol.prototype).description
				);
			}
		});

		it("reads the description from the symbol's string", () => {
			expect(getSymbolDescription(Symbol("name"))).toBe("name");
			expect(getSymbolDescription(Symbol("a(b)"))).toBe("a(b)");
			expect(getSymbolDescription(Symbol())).toBeUndefined();
		});
	});
});
