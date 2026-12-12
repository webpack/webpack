const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

const page = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8"));
const head = page.slice(0, page.indexOf("</head>"));

it("should emit a preconnect link for the cross-origin publicPath origin", () => {
	expect(head).toContain(
		'<link rel="preconnect" href="https://cdn.example.com" crossorigin="anonymous">'
	);
	// Only the origin, not the full path.
	expect(head).not.toContain('href="https://cdn.example.com/assets/"');
});
