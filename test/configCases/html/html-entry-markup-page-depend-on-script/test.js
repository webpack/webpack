const fs = require("fs");
const path = require("path");

it("should load the entry a page with no script depends on", () => {
	const page = fs.readFileSync(
		path.resolve(__dirname, "pages/page.html"),
		"utf-8"
	);
	const regexp = /<script\b[^>]*\bsrc="?([^"\s>]+)/g;
	const scripts = [];
	let match;
	while ((match = regexp.exec(page)) !== null) scripts.push(match[1]);
	// Relative to the page's own directory.
	expect(scripts).toEqual(["../shared.js"]);
	// With the page's own SRI and `crossorigin`, before `</body>`.
	const shared = fs.readFileSync(path.resolve(__dirname, "shared.js"));
	const integrity = `sha384-${require("crypto")
		.createHash("sha384")
		.update(shared)
		.digest("base64")}`;
	expect(page).toContain(
		`<script crossorigin="anonymous" integrity="${integrity}" src="../shared.js"></script>`
	);
	expect(page).toMatch(/<\/script>\s*<\/body>/);
	// An end tag spelled in a comment is not the page's.
	expect(page).toContain("<!-- </body> -->");

	require("./shared.js");
	expect(window.__sharedRuns).toBe(1);
});
