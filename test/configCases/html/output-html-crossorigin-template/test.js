const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

const read = (file) => fs.readFileSync(path.resolve(__dirname, file), "utf-8");
const count = (str, sub) => str.split(sub).length - 1;

it("adds output.crossOriginLoading to a template tag without crossorigin", () => {
	const html = quoteAttributes(read("page.html"));
	// the `a.js` tag had no crossorigin -> exactly one tag gets the default
	expect(count(html, 'crossorigin="anonymous"')).toBe(1);
});

it("preserves an author-set crossorigin value on a template tag", () => {
	const html = quoteAttributes(read("page.html"));
	// the `b.js` tag's value is kept, not duplicated or overridden
	expect(count(html, 'crossorigin="use-credentials"')).toBe(1);
});
