const fs = require("fs");
const path = require("path");
const sameSource = require("./same.html");
const otherSource = require("./other.html");
const quoteAttributes = require("../_helpers/quoteAttributes");
const same = quoteAttributes(sameSource);
const other = quoteAttributes(otherSource);

it("scopes a fragment when the base names the emitted page", () => {
	const raw = fs.readFileSync(path.join(__dirname, "pages", "same.out.html"), "utf8");
	const html = quoteAttributes(raw);
	expect(html).toContain('id="scoped-target"');
	expect(html).toContain('href="#scoped-target"');
	// The minifier decodes references and re-serializes the srcdoc document
	if (process.env.WEBPACK_TEST_MINIMIZE) {
		expect(html).toContain('<a href="#scoped-target">Encoded</a>');
		expect(html).toContain("<a href=#scoped-target>Link</a>");
	} else {
		expect(raw).toContain("href=#scoped-target");
		expect(raw).toContain("href=&quot;#scoped-target&quot;");
	}
	expect(html).toContain("__WEBPACK_HTML_FRAGMENT__61__62__63__0__END__");
});

it("keeps a fragment when the base names the source but not the emitted page", () => {
	const raw = fs.readFileSync(path.join(__dirname, "pages", "other.out.html"), "utf8");
	const html = quoteAttributes(raw);
	expect(html).toContain('id="scoped-target"');
	expect(html).toContain('href="#target"');
	// The minifier decodes the character reference
	if (process.env.WEBPACK_TEST_MINIMIZE) {
		expect(html).toContain('<a href="#target">Encoded</a>');
	} else {
		expect(raw).toContain("href=&#35;target");
	}
});

it("scopes a fragment when a root-relative base names the emitted page", () => {
	const html = quoteAttributes(fs.readFileSync(path.join(__dirname, "pages", "root.out.html"), "utf8"));
	expect(html).toContain('id="scoped-target"');
	expect(html).toContain('href="#scoped-target"');
});

it("keeps the existing behavior for HTML imported as a string", () => {
	expect(same).toContain('href="#target"');
	expect(other).toContain('href="#scoped-target"');
});
