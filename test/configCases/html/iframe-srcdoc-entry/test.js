const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

it("emits the entry .html (extract default) but not the inline srcdoc module", () => {
	const files = fs.readdirSync(__dirname);
	const htmlFiles = files.filter((f) => f.endsWith(".html"));

	// The not-`"inline"` branch: the HTML entry is emitted as a standalone file.
	expect(htmlFiles).toContain("page.html");

	// The `"inline"` branch: the nested `<iframe srcdoc>` document must NOT emit
	// its own `.html`, so the entry page is the only HTML file.
	expect(htmlFiles).toEqual(["page.html"]);

	// The srcdoc asset is still rewritten in place inside the emitted page.
	const page = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8"));
	expect(page).toMatch(
		/srcdoc="<img src=(&quot;)?handled-image\.png(&quot;)?>"/
	);
	expect(page).not.toContain("./image.png");
});

it("emits no JavaScript for a page whose only module is its srcdoc's", () => {
	// The srcdoc module is read only for its markup, so the entry, a page with
	// nothing to bundle, carries no chunk of its own.
	const scripts = fs.readdirSync(__dirname).filter((f) => f.endsWith(".js"));
	expect(scripts).toEqual(["test.js"]);
});
