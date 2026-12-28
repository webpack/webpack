const fs = require("fs");
const path = require("path");

it("should build the page and run the module in a script it loads", () => {
	const html = fs.readFileSync(path.resolve(__dirname, "styled.html"), "utf-8");
	const regexp = /<script\b[^>]*\bsrc="?([^"\s>]+)/g;
	const sources = [];
	let match;
	while ((match = regexp.exec(html)) !== null) {
		sources.push(fs.readFileSync(path.resolve(__dirname, match[1]), "utf-8"));
	}
	expect(sources.join("\n")).toContain("__runtimeEntry =");
});
