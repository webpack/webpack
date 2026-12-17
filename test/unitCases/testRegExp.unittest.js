"use strict";

const testRegExp = require("../../lib/util/testRegExp");

describe("testRegExp", () => {
	it.each(["", "g", "y", "gy"])(
		"matches every string from its start with the %s flags",
		(flags) => {
			const regExp = new RegExp(".*keep-", flags);
			expect(
				["keep-a", "keep-b", "drop-c", "keep-d"].map((string) =>
					testRegExp(regExp, string)
				)
			).toEqual([true, true, false, true]);
		}
	);

	it("lets a subclass that overrides test decide", () => {
		class KeepEverything extends RegExp {
			/**
			 * @param {string} _string the string
			 * @returns {boolean} always a match
			 */
			test(_string) {
				return true;
			}
		}
		expect(testRegExp(new KeepEverything("^$", "g"), "anything")).toBe(true);
	});

	it("leaves a read-only lastIndex at 0 alone", () => {
		const regExp = /^keep-/g;
		regExp.test = (string) => string.startsWith("keep-");
		Object.freeze(regExp);
		expect(testRegExp(regExp, "keep-a")).toBe(true);
		expect(testRegExp(regExp, "drop-b")).toBe(false);
	});
});
