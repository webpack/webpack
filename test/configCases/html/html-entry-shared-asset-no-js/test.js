const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

it("should not emit JavaScript for a page-only entry whose asset is also imported from JavaScript", () => {
	const files = fs.readdirSync(__dirname);
	expect(files).toContain("page.html");
	expect(files).toContain("main.js");
	expect(files).not.toContain("page.js");
	const page = quoteAttributes(
		fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8")
	);
	expect(page).toContain('src="image.bin"');

	require("./main.js");
	expect(typeof window.__image).toBe("string");
	const pageUrl = new URL("https://test.cases/path/page.html");
	const pageSrc = page.match(/<img\b[^>]*\bsrc="([^"]+)"/);
	expect(pageSrc).not.toBeNull();
	const pageAssetUrl = new URL(pageSrc[1], pageUrl);
	const scriptAssetUrl = new URL(window.__image, pageUrl);
	expect(pageAssetUrl.href).toBe(scriptAssetUrl.href);
	expect(pageAssetUrl.pathname).toBe("/path/image.bin");
	const asset = path.resolve(__dirname, pageAssetUrl.pathname.slice("/path/".length));
	expect(fs.existsSync(asset)).toBe(true);
	expect(fs.readFileSync(asset, "utf-8")).toBe("shared image bytes\n");
});
