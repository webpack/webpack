const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

it("wraps a CSS entry with only a stylesheet link, no script", () => {
	const html = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "styles.html"), "utf-8"));
	expect(html).toMatch(/<link rel="stylesheet" href="[^"]+\.css">/);
	expect(html).not.toContain("<script");
});
