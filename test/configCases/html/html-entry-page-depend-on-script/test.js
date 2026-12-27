const fs = require("fs");
const path = require("path");

it("should load the entry a page depends on before the page's scripts", () => {
	const page = fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8");
	const scripts = Array.from(
		page.matchAll(/<script\b[^>]*\bsrc="?([^"\s>]+)/g),
		(match) => match[1]
	);
	expect(scripts).toEqual(["shared.js", "app.js"]);
	// `app.js` runs on the runtime and the module `shared.js` holds.
	expect(fs.readFileSync(path.resolve(__dirname, "app.js"), "utf-8")).not.toContain(
		"__sharedRuns"
	);

	for (const script of scripts) require(`./${script}`);
	expect(window.__sharedRuns).toBe(1);
	expect(window.__appRan).toBe("shared");
});
