import "./style.css";
import * as mod from "./comp.module.css";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

/**
 * Drop the whitespace around punctuation, which the minifier removes.
 * @param {string} text CSS text
 * @returns {string} text without that whitespace
 */
const squash = (text) => text.replace(/\s*([:;,{}()>+~])\s*/g, "$1");

const readBundle = () =>
	squash(fs.readFileSync(path.join(__dirname, "bundle0.css"), "utf-8"));

it("should resolve a simple @custom-media reference", () => {
	expect(readBundle()).toContain(squash("@media (max-width: 30em)"));
});

it("should resolve a comma-list @custom-media as an `or` group", () => {
	expect(readBundle()).toContain(
		squash("@media ((color) or (hover)) and (min-width: 100px)")
	);
});

it("should wrap a `not` @custom-media value", () => {
	expect(readBundle()).toContain(squash("@media (not (hover: hover))"));
});

it("should resolve a @custom-media defined after its use", () => {
	expect(readBundle()).toContain(squash("@media (min-width: 60em)"));
});

it("should resolve each ref in a comma-separated media-query list", () => {
	expect(readBundle()).toContain(squash("@media (max-width: 30em), (min-width: 60em)"));
});

it("should keep a calc() media feature while scanning for refs", () => {
	// The minifier folds the `calc()`.
	expect(readBundle()).toContain(
		squash(MINIMIZE ? "(min-width: 2px)" : "calc(1px + 1px)")
	);
});

it("should inline a media-type @custom-media value", () => {
	const css = readBundle();
	expect(css).toMatch(/@media screen\s*\{/);
	expect(css).toContain(squash("@media screen and (min-width: 100px)"));
	expect(css).toMatch(/@media not all\s*\{/);
});

it("should fold a `true` / `false` @custom-media into the query around it", () => {
	const css = readBundle();
	// Nothing left to test: the query matches everywhere / nowhere.
	expect(css).toMatch(/@media all\s*\{\s*\.always/);
	expect(css).toMatch(/@media not all\s*\{\s*\.never/);
	// A constant term drops out of an `and`, and takes the whole query with it.
	expect(css).toContain(squash("@media (min-width: 100px)"));
	expect(css).toMatch(/@media not all\s*\{\s*\.and-false/);
	expect(css).toMatch(/@media not all\s*\{\s*\.type-and-false/);
	// `or` keeps the other branch, and `not false` is always true.
	expect(css).toMatch(/@media\s*\(min-width:\s*100px\)\s*\{\s*\.or-false/);
	expect(css).toMatch(/@media all\s*\{\s*\.not-false/);
});

it("should resolve a @custom-media whose value names another one", () => {
	const css = readBundle();
	expect(css).toMatch(/@media\s*\(max-width:\s*30em\)\s*\{\s*\.nested/);
	expect(css).toMatch(
		/@media\s*\(min-width:\s*100px\)\s*\{\s*\.nested-boolean/
	);
	expect(css).toContain(squash("((max-width: 30em) or (min-width: 80em))"));
});

it("should expand a @custom-selector to :is()", () => {
	const css = readBundle();
	expect(css).toContain(squash(":is(h1, h2, h3)"));
	expect(css).toContain(squash("a:is(h1, h2, h3)"));
	expect(css).toContain(squash(":not(:is(h1, h2, h3))"));
});

it("should leave an undefined custom selector untouched", () => {
	expect(readBundle()).toContain(squash(".unknown:--not-defined"));
});

it("should not scope the selector list of a @custom-selector in a css module", () => {
	// The minifier unwraps an `:is()` of one compound selector.
	expect(readBundle()).toContain(MINIMIZE ? ".button{" : ":is(.button)");
});

it("should scope regular class names in a css module while resolving custom-media", () => {
	const css = readBundle();
	expect(mod.box).toBeDefined();
	expect(css).toContain(squash("@media (max-width: 20em)"));
	expect(css).toContain(`.${mod.box}`);
});

it("should drop the @custom-media and @custom-selector at-rules", () => {
	const css = readBundle();
	expect(css).not.toContain(squash("@custom-media"));
	expect(css).not.toContain(squash("@custom-selector"));
	expect(css).not.toContain(squash("(--narrow)"));
	expect(css).not.toContain(squash(":--heading"));
	expect(css).not.toContain(squash(":--btn"));
});

it("should resolve a @custom-media reading another in any order", () => {
	expect(readBundle()).toContain(squash("@media (min-width: 1px) and (hover)"));
});

it("should group a value of several terms where it joins another operator", () => {
	const css = readBundle();
	expect(css).toContain(squash("@media not ((min-width: 1px) and (max-width: 2px))"));
	expect(css).toContain(
		squash("@media ((min-width: 1px) and (max-width: 2px)) or (hover)")
	);
	expect(css).toContain(squash("@media ((min-width: 1px) or (hover)) and (color)"));
	expect(css).toContain(
		squash("@media ((color) or (not ((min-width: 1px) and (max-width: 2px))))")
	);
});

it("should resolve a @custom-selector reading another", () => {
	const css = readBundle();
	expect(css).toContain(
		squash(":is(:is(h1, h2, h3) .title, :is(h1, h2, h3):hover)")
	);
	expect(css).toContain(squash(".cycle:--cycle-a"));
});

it("should keep a value of `and` terms as written inside another `and`", () => {
	const css = readBundle();
	expect(css).toContain(squash("@media (min-width: 1px) and (max-width: 2px) and (hover)"));
	expect(css).toMatch(/@media all\s*\{\s*\.always-or/);
	expect(css).toContain(squash("@media screen and (hover)"));
	expect(css).toContain(squash("@media print, (max-width: 30em)"));
	expect(css).toMatch(/@media not all\s*\{\s*\.never-and/);
	expect(css).toContain(squash(".cycle-again:--cycle-a"));
});

it("should read no name in a string or after an escape", () => {
	const css = readBundle();
	expect(css).toContain(
		// The minifier picks the quote that needs no escape.
		squash(
			MINIMIZE
				? ":is([title='a\" :--nested-heading'] .x\\:--nested-heading, :--undefined-name)"
				: ':is([title="a\\" :--nested-heading"] .x\\:--nested-heading, :--undefined-name)'
		)
	);
	expect(css).toContain(
		squash(".again:is(:is(h1, h2, h3) .title, :is(h1, h2, h3):hover)")
	);
});
