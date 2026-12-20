import "./selectors.css";
import "./media.css";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

/**
 * Drop the whitespace around punctuation, which the minifier removes.
 * @param {string} text CSS text
 * @returns {string} text without that whitespace
 */
const squash = (text) => text.replace(/\s*([:;,{}()>+~])\s*/g, "$1");

it("should stop writing out custom selectors and media that double with each definition", () => {
	const css = squash(
		fs.readFileSync(path.join(__dirname, "bundle0.css"), "utf-8")
	);
	expect(css.length).toBeLessThan(100000);
	// Names under the limit are still written out.
	expect(css).toContain(squash(":is(.ok-a, .ok-b)"));
	expect(css).toContain(squash("@media (min-width: 100px)"));
	// Names past it are left as written, and the rest of the file is kept.
	expect(css).toContain(squash(":--s18"));
	expect(css).toContain(squash("(--m18)"));
	expect(css).toContain(squash(".after-selectors"));
	expect(css).toContain(squash(".after-media"));
});
