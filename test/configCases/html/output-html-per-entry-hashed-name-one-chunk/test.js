const fs = require("fs");
const path = require("path");

const pages = fs
	.readdirSync(__dirname)
	.filter((file) => /^index\.[0-9a-f]+\.html$/.test(file))
	.map((file) => fs.readFileSync(path.join(__dirname, file), "utf-8"));
const page = (title) => pages.find((html) => html.includes(`<title>${title}</title>`));

it("should emit both pages under a content-hashed name", () => {
	expect(pages).toHaveLength(2);
});

it("should keep each page's own html options after the rename", () => {
	expect(page("B")).toContain('http-equiv="Content-Security-Policy"');
	expect(page("A")).not.toContain("Content-Security-Policy");
});
