const fs = require("fs");
const path = require("path");

const read = (name) => fs.readFileSync(path.join(__dirname, name), "utf8");

it("should load the chunk of an inline module script as UTF-8", () => {
	const tags = read("page.html").match(/<script\b[^>]*>/g);
	expect(tags).toHaveLength(2);
	expect(tags[0]).toMatch(/^<script src="page\d*\.js" charset="utf-8" defer>$/);
	// the chunk holds the page's characters, written as UTF-8
	expect(read("page.js")).toContain('window.page = "\u4e2d\u6587"');
	expect(tags[1]).toMatch(/^<script src="page\d*\.js" defer charset="UTF-8">$/);
});

it("should add nothing on a page that declares UTF-8", () => {
	const tags = read("utf8-page.html").match(/<script\b[^>]*>/g);
	expect(tags).toHaveLength(2);
	expect(tags[0]).toMatch(/^<script src="utf8-page\d*\.js" defer>$/);
});

it("should add nothing to a script written into the page", () => {
	const html = read("inlined.html");
	expect(html).toContain("window.inlined = true");
	expect(html).not.toContain('charset="utf-8"');
});
