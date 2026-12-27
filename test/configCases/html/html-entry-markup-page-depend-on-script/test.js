const fs = require("fs");
const path = require("path");

it("should load the entry a page with no script depends on", () => {
	const page = fs.readFileSync(
		path.resolve(__dirname, "pages/page.html"),
		"utf-8"
	);
	const scripts = Array.from(
		page.matchAll(/<script\b[^>]*\bsrc="?([^"\s>]+)/g),
		(match) => match[1]
	);
	// Before `</body>`, relative to the page's own directory.
	expect(scripts).toEqual(["../shared.js"]);
	expect(page).toMatch(/<script src="\.\.\/shared\.js"><\/script>\s*<\/body>/);

	require("./shared.js");
	expect(window.__sharedRuns).toBe(1);
});
