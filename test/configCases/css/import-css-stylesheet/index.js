import sheet from "./basic.css" with { type: "css" };
import sheetAssert from "./basic.css" assert { type: "css" };
import otherSheet from "./other-style.txt" with { type: "css" };

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

it("should import CSS as CSSStyleSheet with 'with' syntax", () => {
	expect(sheet).toBeInstanceOf(CSSStyleSheet);
	expect(sheet.cssRules.length).toBeGreaterThan(0);
	
	// Check that the CSS content is correct
	const rules = Array.from(sheet.cssRules);
	const testRule = rules.find(rule => rule.selectorText === ".test");
	expect(testRule).toBeDefined();
	expect(testRule.style.color).toBe("red");
	expect(testRule.style.background).toBe("blue");
});

it("should import CSS as CSSStyleSheet with 'assert' syntax", () => {
	expect(sheetAssert).toBeInstanceOf(CSSStyleSheet);
	expect(sheetAssert.cssRules.length).toBeGreaterThan(0);
	
	// Check that the CSS content is correct
	const rules = Array.from(sheetAssert.cssRules);
	const testRule = rules.find(rule => rule.selectorText === ".test");
	expect(testRule).toBeDefined();
});

it("should be able to adopt the stylesheet", () => {
	// Test that the stylesheet can be adopted (basic API check)
	expect(typeof sheet.replaceSync).toBe("function");
});

it("should handle @import in CSSStyleSheet", () => {
	const rules = Array.from(sheet.cssRules);
	
	// Check that imported styles are included
	const importedRule = rules.find(rule => rule.selectorText === ".imported");
	expect(importedRule).toBeDefined();
	expect(importedRule.style.color).toBe("green");
	expect(importedRule.style["font-style"]).toBe("italic");
});

it("should handle url() for images in CSSStyleSheet", () => {
	const rules = Array.from(sheet.cssRules);
	
	// Check that the rule with background-image exists
	const imageRule = rules.find(rule => rule.selectorText === ".with-image");
	expect(imageRule).toBeDefined();
	expect(imageRule.style["background-image"]).toContain("url(");
	expect(imageRule.style.width).toBe("100px");
	expect(imageRule.style.height).toBe("100px");
});

it("should handle CSS nesting in CSSStyleSheet", () => {
	const rules = Array.from(sheet.cssRules);
	// CSS nesting syntax (& .child) should be preserved in cssText; the
	// minifier writes the nested rule out as `.test .child`.
	const nested = MINIMIZE ? ".test .child" : "& .child";
	const nestedRule = rules.find(rule => rule.cssText.includes(nested));
	expect(nestedRule).toBeDefined();
	expect(nestedRule.cssText).toMatch(/color:\s*green/);
});

it("should parse a file of another extension as CSS with 'with' syntax", () => {
	expect(otherSheet).toBeInstanceOf(CSSStyleSheet);
	const rules = Array.from(otherSheet.cssRules);
	const otherRule = rules.find(rule => rule.selectorText === ".other");
	expect(otherRule).toBeDefined();
	expect(otherRule.style.color).toBe("green");
});
