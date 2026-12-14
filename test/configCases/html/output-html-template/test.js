const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

it("applies the html parser template option to generated HTML", () => {
	const html = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "main.html"), "utf-8"));
	expect(html).toContain("<title>MyApp</title>");
	expect(html).toMatch(/<script defer src="[^"]+\.js"><\/script>/);
});
