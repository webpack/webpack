import "./style.css";
import sheet from "./sheet.module.css" with { type: "css" };
import repeatSheet from "./sheet-repeat.module.css" with { type: "css" };
import edgeSheet from "./sheet-edge.module.css" with { type: "css" };

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

/**
 * The text of a stylesheet outside every `@layer base { ... }` block.
 * @param {string} css stylesheet text without comments
 * @returns {string} what is left once those blocks are cut out
 */
const outsideBaseLayer = (css) => {
	let result = "";
	let index = 0;
	const opening = /@layer base\s*\{/g;
	let match;
	while ((match = opening.exec(css)) !== null) {
		if (match.index < index) continue;
		result += css.slice(index, match.index);
		let depth = 1;
		index = match.index + match[0].length;
		while (depth > 0 && index < css.length) {
			if (css[index] === "{") depth++;
			else if (css[index] === "}") depth--;
			index++;
		}
	}
	return result + css.slice(index);
};

it("should put the modules a stylesheet composes from in its layer", () => {
	const css = fs
		.readFileSync(path.join(__dirname, "bundle0.css"), "utf-8")
		.replace(/\/\*[^]*?\*\//g, "");
	// The minimizer merges adjacent blocks of one layer, so a rule may follow others.
	const inBase = (color) =>
		new RegExp(
			`@layer base\\s*\\{(?:\\s*[^{}]+\\{[^{}]*\\})*?\\s*\\.[\\w-]+\\s*\\{\\s*color:\\s*${color};?\\s*\\}`
		);
	expect(css).toMatch(inBase("blue"));
	expect(css).toMatch(inBase("green"));
	expect(css).toMatch(inBase("red"));
	expect(outsideBaseLayer(css)).not.toMatch(/color:\s*(?:blue|green)/);
});

it("should put the modules a sheet composes from in the sheet, once each", () => {
	expect(sheet).toBeInstanceOf(CSSStyleSheet);
	const text = Array.from(sheet.cssRules, (rule) => rule.cssText).join("\n");
	expect(text.match(/color:\s*purple/g)).toHaveLength(1);
	expect(text.match(/color:\s*teal/g)).toHaveLength(1);
	expect(text).toMatch(/color:\s*orange/);
	const css = fs.readFileSync(path.join(__dirname, "bundle0.css"), "utf-8");
	expect(css).not.toContain("purple");
});

it("should keep a repeated @import of a composed module last in a sheet", () => {
	const text = Array.from(sheet.cssRules, (rule) => rule.cssText).join("\n");
	expect(text.lastIndexOf("maroon")).toBeGreaterThan(text.indexOf("olive"));
	expect(text.indexOf("olive")).toBeGreaterThan(-1);
});

it("should keep a repeated @import inside a module composed twice over", () => {
	const text = Array.from(repeatSheet.cssRules, (rule) => rule.cssText).join("\n");
	expect(text.indexOf("olive")).toBeGreaterThan(-1);
	expect(text.lastIndexOf("maroon")).toBeGreaterThan(text.indexOf("olive"));
	expect(text.match(/color:\s*navy/g)).toHaveLength(1);
});

it("should keep a repeated @import of a module that is also composed", () => {
	const text = Array.from(edgeSheet.cssRules, (rule) => rule.cssText).join("\n");
	expect(text.indexOf("indigo")).toBeGreaterThan(-1);
	expect(text.lastIndexOf("sienna")).toBeGreaterThan(text.indexOf("indigo"));
});
