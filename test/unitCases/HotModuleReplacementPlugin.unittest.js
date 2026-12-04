"use strict";

const HotModuleReplacementPlugin = require("../../lib/hmr/HotModuleReplacementPlugin");
const JavascriptParser = require("../../lib/javascript/JavascriptParser");

describe("HotModuleReplacementPlugin.getParserHooks", () => {
	it("attaches the hooks once per parser", () => {
		const parser = new JavascriptParser();
		const hooks = HotModuleReplacementPlugin.getParserHooks(parser);

		expect(typeof hooks.hotAcceptCallback.tap).toBe("function");
		expect(typeof hooks.hotAcceptWithoutCallback.tap).toBe("function");
		expect(HotModuleReplacementPlugin.getParserHooks(parser)).toBe(hooks);
		expect(
			HotModuleReplacementPlugin.getParserHooks(new JavascriptParser())
		).not.toBe(hooks);
	});

	it("accepts a parser from another webpack copy", () => {
		// same class name, different constructor identity — `instanceof` rejects it
		class JavascriptParserOtherCopy {}
		Object.defineProperty(JavascriptParserOtherCopy, "name", {
			value: "JavascriptParser"
		});
		// stands in for the JavascriptParser class of another webpack copy
		const parser = /** @type {JavascriptParser} */ (
			new JavascriptParserOtherCopy()
		);

		expect(parser instanceof JavascriptParser).toBe(false);
		const hooks = HotModuleReplacementPlugin.getParserHooks(parser);
		expect(typeof hooks.hotAcceptCallback.tap).toBe("function");
		expect(HotModuleReplacementPlugin.getParserHooks(parser)).toBe(hooks);
	});

	it("rejects anything that is not a JavascriptParser", () => {
		expect(() =>
			// @ts-expect-error not a parser, on purpose
			HotModuleReplacementPlugin.getParserHooks({})
		).toThrow(TypeError);
	});
});
