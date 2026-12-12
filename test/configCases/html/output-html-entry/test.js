const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

it("generates an HTML file for a JS entry with the bundle and CSS injected", () => {
	const html = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "main.html"), "utf-8"));
	expect(html).toMatch(/<script defer src="[^"]+\.js"><\/script>/);
	expect(html).toMatch(/<link rel="stylesheet" href="[^"]+\.css">/);
});
