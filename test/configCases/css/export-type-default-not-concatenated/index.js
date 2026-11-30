import sheet from "./sheet.css";
import sheetDefaultObject from "./sheet-default-object.css";
import text from "./text.css";
import textDefaultObject from "./text-default-object.css";
import attribute from "./attribute.scss" with { type: "css" };

it("should export the default of a css-style-sheet module that is not concatenated", () => {
	expect(sheet).toBeInstanceOf(CSSStyleSheet);
	expect(sheet._cssText).toContain("color: red");
	expect(attribute).toBeInstanceOf(CSSStyleSheet);
	expect(attribute._cssText).toContain("color: orange");
});

it("should export the default of a text module that is not concatenated", () => {
	expect(text).toContain("color: blue");
});

it("should export the default of a module without named exports", () => {
	expect(sheetDefaultObject).toBeInstanceOf(CSSStyleSheet);
	expect(sheetDefaultObject._cssText).toContain("color: green");
	expect(textDefaultObject).toContain("color: purple");
});

it("should export the same default from a lazy chunk", () =>
	import("./lazy").then(({ default: lazy }) => {
		expect(lazy.sheet).toBe(sheet);
		expect(lazy.sheetDefaultObject).toBe(sheetDefaultObject);
		expect(lazy.text).toBe(text);
		expect(lazy.textDefaultObject).toBe(textDefaultObject);
		expect(lazy.attribute).toBe(attribute);
	}));
