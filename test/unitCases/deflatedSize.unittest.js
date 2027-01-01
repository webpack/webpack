"use strict";

const deflatedSize = require("../../lib/javascript/deflated-size");

describe("deflatedSize", () => {
	it("should count what a block of fixed codes takes", () => {
		expect(deflatedSize("")).toBe(2);
		expect(deflatedSize("a")).toBe(3);
		expect(deflatedSize("var a=1,b=2;")).toBe(14);
	});

	it("should count a repeat once, but for one of the first place", () => {
		expect(deflatedSize("abcdefgh")).toBe(10);
		expect(deflatedSize("abcdefgh abcdefgh")).toBe(13);
		expect(deflatedSize("-".repeat(1000))).toBeLessThan(12);
	});

	it("should take the longer of two repeats opening side by side", () => {
		const held = "_start a;_tart apple;";

		expect(deflatedSize(`${held}start apple;`)).toBeLessThan(
			deflatedSize(`${held}start angle;`)
		);
	});

	it("should count codes of a block's own where they are smaller", () => {
		const words = ["tea", "ate", "eat", "nat", "ten", "net", "ant", "tan"];
		let text = "";
		for (let i = 0; i < 300; i++) text += words[(i * i + 3 * i) % 8];

		// Eight bits a letter would take at least 900 bytes without repeats.
		expect(deflatedSize(text)).toBeLessThan(300);
		expect(deflatedSize("\u0100\u00FF\u00FE")).toBe(5);
	});
});
