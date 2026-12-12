const fs = require("fs");
const vm = require("vm");
const path = require("path");

const pageSource = require("./page.html");
const quoteAttributes = require("../_helpers/quoteAttributes");
const page = quoteAttributes(pageSource);

// The HTML module type is opaque to static analysis, so the imported page is
// normalized to a concrete string once.
const pageContent = typeof page === "string" ? page : "";

it("should read a foreign script body as character data", () => {
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageContent).toMatchSnapshot();
	}

	// The chunk is found by the `href` the page carries rather than by matching
	// the tag around it, which reads as an HTML filter and is never one.
	const match = /href="([^"]+\.js)"/.exec(pageContent);
	expect(match).not.toBe(null);
	const chunk = fs.readFileSync(path.resolve(__dirname, match[1]), "utf-8");
	// `<svg><script>` holds character data, so `&lt;` names the `<` the author
	// wrote. Kept as its source the body reads `1 & lt < 2`, which parses but
	// throws on an undefined `lt`.
	const sandbox = { window: {} };
	vm.runInNewContext(chunk, sandbox);
	expect(sandbox.window.__svgLess).toBe(true);
	expect(sandbox.window.__svgCopy).toBe("\u00a9=1");
	// The minifier folds the comparison to `!0`
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(chunk).toContain("1 < 2");
	}
	expect(chunk).not.toContain("&lt;");
	expect(chunk).not.toMatch(/\blt\b/);
	// Character data decodes a named reference the `=` after it would keep in
	// an attribute, so the two contexts disagree on exactly this shape.
	expect(chunk).toContain("\u00a9=1");
	expect(chunk).not.toContain("&copy=1");
});
