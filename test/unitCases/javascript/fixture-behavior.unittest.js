"use strict";

const { fixture } = require("../../helpers/fixture");
const { behaviorOf } = require("../../helpers/syntaxInvariants/javascript");

describe("JavaScript fixture behavior", () => {
	it("runs strict-mode assignment fixtures in strict mode", () => {
		const source = fixture("javascript", "minify-assignment-targets-regexp");
		expect(behaviorOf(source, false).transcript).toContain(
			"toThrow throws TypeError"
		);
	});

	it("observes the receiver of a strict optional call", () => {
		const source = fixture(
			"javascript",
			"minify-optional-call-semantics-object"
		);
		expect(behaviorOf(source, false).transcript).toContain("toBe true");
	});

	it("distinguishes an infinity from NaN in a fixture transcript", () => {
		const source = fixture(
			"javascript",
			"minify-number-constant-semantics-patterns"
		);
		const changed = source.replace(
			"value = Number.NEGATIVE_INFINITY",
			"value = NaN"
		);
		expect(behaviorOf(source, false).transcript).not.toBe(
			behaviorOf(changed, false).transcript
		);
		const zero = source.replace(
			"value = Number.NEGATIVE_INFINITY",
			"value = 0"
		);
		const negativeZero = source.replace(
			"value = Number.NEGATIVE_INFINITY",
			"value = -0"
		);
		expect(behaviorOf(zero, false).transcript).not.toBe(
			behaviorOf(negativeZero, false).transcript
		);
	});
});
