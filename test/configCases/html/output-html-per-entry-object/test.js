const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

const readHtml = (name) =>
	fs.readFileSync(path.resolve(__dirname, name), "utf-8");

const iconLink = (html) => html.match(/<link rel="icon"[^>]*>/i);
// Each page loads the script extracted from it, named after its own entry.
const scriptRe = (name) => new RegExp(`<script[^>]* src="${name}\\.js"[^>]*>`, "i");
const deferScriptRe = (name) => new RegExp(`<script defer src="${name}\\.js">`, "i");
const inHead = (html) => html.match(/<head>([\s\S]*?)<\/head>/i)[1];
const inBody = (html) => html.match(/<body>([\s\S]*?)<\/body>/i)[1];

it("entries without a per-entry html override inherit output.html", () => {
	const html = quoteAttributes(readHtml("d.html"));
	expect(iconLink(html)).not.toBeNull();
	expect(html).toContain('<link rel="manifest"');
	expect(html).toContain("<title>Global title</title>");
	expect(html).toContain('<meta charset="utf-8">');
	expect(html).toContain('<meta name="description" content="global description">');
	expect(inBody(html)).toMatch(deferScriptRe("d"));
});

it("per-entry html object with favicon:false keeps the other output.html options", () => {
	const html = quoteAttributes(readHtml("a.html"));
	expect(iconLink(html)).toBeNull();
	expect(html).toContain('<link rel="manifest"');
	expect(html).toContain("<title>Global title</title>");
	expect(html).toContain('<meta charset="utf-8">');
});

it("per-entry html object with inject:'head' places scripts in <head>", () => {
	const html = quoteAttributes(readHtml("b.html"));
	expect(inHead(html)).toMatch(scriptRe("b"));
	expect(inBody(html)).not.toMatch(scriptRe("b"));
	expect(iconLink(html)).not.toBeNull();
	expect(html).toContain("<title>Global title</title>");
});

it("per-entry html object with favicon path overrides the inherited favicon", () => {
	const html = quoteAttributes(readHtml("c.html"));
	const link = iconLink(html);
	expect(link).not.toBeNull();
	expect(link[0]).toContain('type="image/svg+xml"');
	expect(link[0]).toMatch(/href="[^"]+\.svg"/);
	expect(link[0]).not.toBe(iconLink(quoteAttributes(readHtml("d.html")))[0]);
});

it("per-entry html:true inherits every output.html option", () => {
	const html = quoteAttributes(readHtml("e.html"));
	expect(iconLink(html)[0]).toBe(iconLink(quoteAttributes(readHtml("d.html")))[0]);
	expect(html).toContain('<link rel="manifest"');
	expect(html).toContain("<title>Global title</title>");
	expect(inBody(html)).toMatch(deferScriptRe("e"));
});

it("per-entry html object overrides title and scriptLoading", () => {
	const html = quoteAttributes(readHtml("f.html"));
	expect(html).toContain("<title>Page f</title>");
	expect(html).not.toContain("Global title");
	expect(inBody(html)).toMatch(scriptRe("f"));
	expect(html).not.toContain("defer");
	expect(iconLink(html)).not.toBeNull();
});
