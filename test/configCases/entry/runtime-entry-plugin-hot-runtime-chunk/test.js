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
	// One of them runs it at startup: a chunk apart from its runtime starts its
	// entry modules with `__webpack_exec__`.
	expect(
		sources.some((source) =>
			source.includes('__webpack_exec__("./client.js")')
		)
	).toBe(true);
});
