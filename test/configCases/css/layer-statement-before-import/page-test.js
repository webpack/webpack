const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

it("should write the statements of an inline style ahead of the styles its imports bring", () => {
	const page = fs.readFileSync(path.join(__dirname, "page.html"), "utf-8");
	const start = page.indexOf("<style>");
	const style = page
		.slice(start + "<style>".length, page.indexOf("</style>", start))
		.replace(/\/\*[^]*?\*\//g, "")
		.trim();
	expect(style).toMatch(
		/^@layer a,\s*c;\s*@layer c\s*\{[^}]*\.in-c\s*\{[^}]*\}\s*\}\s*@layer a\s*\{[^}]*\.in-a\s*\{[^}]*\}\s*\}\s*body\s*\{/
	);
});
