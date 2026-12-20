const fs = require("fs");
const path = require("path");

it("should write a stylesheet an inline style imports into the page alone", () => {
	const files = fs
		.readdirSync(__dirname)
		.filter((f) => f.endsWith(".js") || f.endsWith(".css") || f.endsWith(".html"));

	expect(files.sort()).toEqual(["page.html", "page.js", "test.js"]);

	const html = fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8");
	expect(html).toMatch(/\.imported\s*\{\s*color:\s*green;?\s*\}/);
	expect(html).toMatch(/<script src="?page\.js"?/);

	const js = fs.readFileSync(path.resolve(__dirname, "page.js"), "utf-8");
	expect(js).toMatch(/window\.inlineScript\s*=\s*(?:true|!0)/);
	expect(js).not.toContain(".imported");
});
