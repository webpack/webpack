const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

const readFile = (name) =>
	fs.readFileSync(path.resolve(__dirname, name), "utf-8");

it("should emit page.html for an HTML entry without explicit extract: true", () => {
	const extracted = quoteAttributes(readFile("page.html"));
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(readFile("page.html")).toMatchSnapshot();
	}
	expect(extracted).not.toContain('src="./script.js"');
	expect(extracted).not.toContain('src="./image.png"');
	expect(extracted).toMatch(/<script src="script\.js">/);
	expect(extracted).toMatch(/<img src="[a-f0-9]+\.png" alt="image">/);
});
