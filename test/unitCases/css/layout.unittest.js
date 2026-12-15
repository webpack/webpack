"use strict";

const {
	formerOffset,
	hasEmptyLine
} = require("../../../lib/css/syntax-layout");

describe("CSS source layout", () => {
	it.each(
		/** @type {[string, boolean][]} */ ([
			["\n\n", true],
			[";\n \t\n", true],
			["\r\n\r\n", true],
			["\r\r", true],
			["\f\f", false],
			["\n", false],
			["\n/* comment */\n", false],
			[" \n\nx", false]
		])
	)("recognizes empty physical lines in %j", (source, expected) => {
		expect(hasEmptyLine(source, 0, source.length)).toBe(expected);
	});

	it("ignores reversed and unavailable source spans", () => {
		expect(hasEmptyLine("\n\n", -1, 2)).toBe(false);
		expect(hasEmptyLine("\n\n", 2, 1)).toBe(false);
		expect(hasEmptyLine("\n\n", 0, 3)).toBe(false);
	});

	it("maps positions through successive source rewrites", () => {
		const moves = [5, 9, 1, 20, 24, 5];
		expect(formerOffset(22, moves)).toBe(3);
		expect(formerOffset(15, moves)).toBe(15);
	});
});
