const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

const page = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8"));
const head = page.slice(0, page.indexOf("</head>"));

it("should default modulepreload on for ESM output without resourceHints set", () => {
	// The runtime sibling chunk is preloaded automatically (Vite-style ESM default).
	expect(head).toContain('<link rel="modulepreload" href="runtime.mjs">');
});
