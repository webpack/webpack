import * as style from "./style.module.css";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

// Whitespace dropped around punctuation, so a minimized build reads the same;
// a space before `(` stays, as `local (x)` is no `local()` function.
const css = fs
	.readFileSync(path.join(__dirname, "bundle0.css"), "utf-8")
	.replace(/\s+/g, " ")
	.replace(/ ?([:;,){}]) ?/g, "$1")
	.replace(/\( /g, "(");

/**
 * @param {string} text literal text
 * @returns {string} the text, escaped for a regular expression
 */
const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * @param {string} text a declaration as `css` spells it
 * @returns {RegExp} the declaration, matched only where its value ends
 */
const declaration = (text) => new RegExp(`${escape(text)}[;}]`);

it("should keep `local()` in `@font-face src` as the native CSS function", () => {
	expect(css).toContain(
		'src:local(".AppleSystemUIFont"),local("Segoe UI"),local(Roboto)'
	);
	expect(css).toContain('local("My Font Regular")');
	expect(css).toContain("local(MyFont-Regular)");
	expect(css).toContain('local("In Media Regular")');
});

it("should not export the font names written in `local()`", () => {
	expect(Object.keys(style).sort()).toEqual([
		"bounce",
		"fly",
		"jump",
		"rotate",
		"spin",
		"supported",
		"text"
	]);
});

it("should still rewrite the CSS Modules `local()` / `global()` outside `@font-face`", () => {
	expect(css).toMatch(declaration(`animation-name:${style.bounce}`));
	expect(css).not.toContain("local(bounce)");
	expect(css).not.toContain("local(fly)");
	expect(css).not.toContain("global(spin)");
	expect(css).toContain(",spin 3s,");
	expect(css).toContain(`${style.fly} 6s`);
});

it("should still unwrap `global()` in an `@font-face` descriptor", () => {
	expect(css).toMatch(declaration("font-family:GlobalFont"));
	expect(css).not.toContain("global(GlobalFont)");
});

it("should match an escaped `src` descriptor name", () => {
	expect(css).toContain("local(EscapedFont)");
});

it("should still rewrite `local()` in an at-rule prelude after an `@font-face`", () => {
	expect(css).toMatch(
		new RegExp(`@supports ?\\(animation-name:${escape(style.bounce)}\\)`)
	);
	expect(css).not.toMatch(/@supports ?\(animation-name:local\(bounce\)\)/);
});
