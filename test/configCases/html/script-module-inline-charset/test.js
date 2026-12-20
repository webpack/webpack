const fs = require("fs");
const path = require("path");

// a global only from Node.js 11
// eslint-disable-next-line n/prefer-global/text-decoder
const util = require("util");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

const read = (name) => fs.readFileSync(path.join(__dirname, name), "utf8");

// the page is GBK, decoded only where the runtime has full ICU
const decodesGbk = (() => {
	try {
		return new util.TextDecoder("gbk").encoding === "gbk";
	} catch (_err) {
		return false;
	}
})();

it("should load the chunk of an inline module script as UTF-8", () => {
	const tags = quoteAttributes(read("page.html")).match(/<script\b[^>]*>/g);
	expect(tags).toHaveLength(2);
	expect(tags[0]).toMatch(/^<script src="page\d*\.js" charset="utf-8" defer>$/);
	// the chunk holds the page's characters, written as UTF-8
	if (decodesGbk) {
		expect(read("page.js")).toMatch(/window\.page\s*=\s*["'`]\u4e2d\u6587["'`]/);
	}
	expect(tags[1]).toMatch(/^<script src="page\d*\.js" defer charset="UTF-8">$/);
});

it("should add nothing on a page that declares UTF-8", () => {
	const tags = quoteAttributes(read("utf8-page.html")).match(/<script\b[^>]*>/g);
	expect(tags).toHaveLength(2);
	expect(tags[0]).toMatch(/^<script src="utf8-page\d*\.js" defer>$/);
});

it("should add nothing to a script written into the page", () => {
	const html = quoteAttributes(read("inlined.html"));
	expect(html).toMatch(/window\.inlined\s*=\s*(?:true|!0)/);
	expect(html).not.toContain('charset="utf-8"');
});
