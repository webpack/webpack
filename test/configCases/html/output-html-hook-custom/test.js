const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

it("lets a custom plugin tap the entry hook to wrap a non-HTML entry in HTML", () => {
	const html = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "main.html"), "utf-8"));
	expect(html).toContain("<h1>From plugin</h1>");
	expect(html).toMatch(/<script src="[^"]+\.js"><\/script>/);
});
