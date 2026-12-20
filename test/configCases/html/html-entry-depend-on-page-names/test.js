const fs = require("fs");
const path = require("path");

it("should keep the page's filename and CSS name when another entry depends on it", () => {
	const page = fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8");
	expect(page).toMatch(/href="?page\.css"?/);
	expect(page).toMatch(/src="?dist\/boot\.js"?/);
	expect(fs.existsSync(path.resolve(__dirname, "page.css"))).toBe(true);

	require("./dist/page.js");
	require("./dist/boot.js");
	require("./main.js");
	expect(window.__bootRan).toBe(true);
	expect(window.__mainRan).toBe(true);
});
