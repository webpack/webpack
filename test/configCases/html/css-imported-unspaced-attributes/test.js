const fs = require("fs");
const path = require("path");

it("should copy unspaced script attributes onto the stylesheet link", () => {
	const extracted = fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8");
	const linkTag = extracted.match(/<link rel="stylesheet"[^>]*>/)[0];
	expect(linkTag).toContain(' nonce="test-nonce"');
	expect(linkTag).toContain(' crossorigin="anonymous"');
	expect(linkTag).toContain(' referrerpolicy="origin"');
	expect(linkTag).not.toContain('""');
});
