import "./style.css";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

/**
 * Drop the whitespace around punctuation, which the minifier removes.
 * @param {string} text CSS text
 * @returns {string} text without that whitespace
 */
const squash = (text) => text.replace(/\s*([:;,{}()>+~])\s*/g, "$1");

it("should not count a custom media use that is left as written against the limit", () => {
	const css = squash(
		fs.readFileSync(path.join(__dirname, "bundle0.css"), "utf-8")
	);
	// A media type out of place is kept, and costs nothing.
	expect(css).toContain(squash("@media (width > 0) and (--t)"));
	// So the later use still fits and is written out.
	expect(css).not.toContain(squash("@media (--m13)"));
	expect(css).toMatch(/\.after\s*\{\s*color:\s*green/);
});
