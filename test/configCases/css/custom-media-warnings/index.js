import "./style.css";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

/**
 * Drop the whitespace around punctuation, which the minifier removes.
 * @param {string} text CSS text
 * @returns {string} text without that whitespace
 */
const squash = (text) => text.replace(/\s*([:;,{}()>+~])\s*/g, "$1");

it("should leave unresolvable @custom-media references untouched and warn", () => {
	const css = squash(
		fs.readFileSync(path.join(__dirname, "bundle0.css"), "utf-8")
	);
	// Unknown / invalid / cyclic / non-leading references stay as authored.
	expect(css).toContain(squash("(--undefined-mq)"));
	expect(css).toContain(squash("(--defined: 1px)"));
	expect(css).toContain(squash("(--loop)"));
	expect(css).toContain(squash("(min-width: 1px) and (--tvish)"));
	expect(css).toContain(squash("(--parenthesised-type)"));
	// A value reading an unknown name keeps its reference.
	expect(css).toContain(squash("(--compound)"));
	expect(css).toContain(squash("(--bad-inner)"));
	expect(css).toContain(squash("(--bad-segment)"));
	expect(css).toContain(squash("(--type-segment)"));
	// The definitions themselves are still removed, malformed ones included.
	expect(css).not.toContain(squash("@custom-media"));
	expect(css).not.toContain(squash("@custom-selector"));
});
