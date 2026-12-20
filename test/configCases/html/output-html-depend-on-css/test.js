const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

const read = (file) => fs.readFileSync(path.resolve(__dirname, file), "utf-8");

it("injects the dependOn target's stylesheet into the dependant page", () => {
	const html = quoteAttributes(read("app.html"));
	expect(html).toMatch(/<link rel="stylesheet" href="[^"]+\.css">/);
});

it("loads the stylesheet before the script that needs it", () => {
	const html = quoteAttributes(read("app.html"));
	const linkIndex = html.indexOf('rel="stylesheet"');
	const scriptIndex = html.indexOf("<script");
	expect(linkIndex).toBeGreaterThanOrEqual(0);
	expect(scriptIndex).toBeGreaterThanOrEqual(0);
	expect(linkIndex).toBeLessThan(scriptIndex);
});
