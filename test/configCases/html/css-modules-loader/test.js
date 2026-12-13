const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

const page = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8"));
const styles = page.slice(page.indexOf("<style"), page.indexOf("</head>"));
const [moduleStyle, scssStyle, plainStyle] = styles.split("</style>");

it("should run a dependency rule's loaders on every <style module> body", () => {
	// The minifier drops the comments the loaders write
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(moduleStyle).toContain("/* MODULE */");
		expect(moduleStyle).toContain("/* GENERATED */");
		expect(scssStyle).toContain("/* MODULE */");
	}
	expect(moduleStyle).toMatch(/\.m_card\s*\{\s*color:\s*teal/);
	expect(scssStyle).toMatch(/color:\s*teal/);
});

it("should narrow a dependency rule to one lang with mimetype", () => {
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(scssStyle).toContain("/* SCSS_MODULE */");
	}
	expect(scssStyle).toMatch(/border-color:\s*navy/);
	// `lang`'s own rule runs too.
	expect(scssStyle).toMatch(/\.m_badge\s*\{[^}]*margin:\s*4px/);
	expect(moduleStyle).not.toContain("SCSS_MODULE");
});

it("should keep a plain <style> out of the module rules", () => {
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(plainStyle).toContain("/* PLAIN */");
	}
	expect(plainStyle).toMatch(/\.plain\s*\{\s*color:\s*gray/);
	expect(plainStyle).not.toContain("/* MODULE */");
	expect(moduleStyle).not.toContain("/* PLAIN */");
});

it("should match both kinds of inline style with one pattern", () => {
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		for (const style of [moduleStyle, scssStyle, plainStyle]) {
			expect(style).toContain("/* ANY */");
		}
	}
	expect(moduleStyle).toMatch(/background:\s*inherit/);
	expect(plainStyle).toMatch(/background:\s*inherit/);
});

it("should scope the names a loader writes and rewrite the page with them", () => {
	expect(moduleStyle).toMatch(/\.m_generated\s*\{\s*color:\s*red;?\s*\}/);
	expect(page).toContain(
		'<div class="m_card m_generated m_badge plain">one</div>'
	);
});

it("should generate the page", () => {
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8")).toMatchSnapshot();
	}
});
