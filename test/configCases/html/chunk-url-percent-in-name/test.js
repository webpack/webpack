const fs = require("fs");
const path = require("path");

const page = fs.readFileSync(path.resolve(__dirname, "page%50.html"), "utf-8");

it("should escape `%` in the chunk and page urls a page writes", () => {
	// a minimized page drops the quotes
	expect(page).toMatch(/<script type="?module"? src="?runtime%2550\.mjs"?>/);
	expect(page).toMatch(/<link rel="?modulepreload"? href="?runtime%2550\.mjs"?>/);
	expect(page).toMatch(/<a href="?other%2550\.html"?>/);
	expect(fs.existsSync(path.resolve(__dirname, "runtime%50.mjs"))).toBe(true);
	expect(fs.existsSync(path.resolve(__dirname, "other%50.html"))).toBe(true);
});

it("should escape `%` in the entrypoint hints in stats", () => {
	const stats = JSON.parse(
		fs.readFileSync(path.resolve(__dirname, "stats.json"), "utf-8")
	);
	// no `flatMap` on Node.js 10
	const hints = [].concat(
		...Object.keys(stats.entrypoints).map(
			(name) => stats.entrypoints[name].resourceHints || []
		)
	);
	expect(hints).toContainEqual(
		expect.objectContaining({ href: "runtime%2550.mjs" })
	);
	expect(hints).not.toContainEqual(
		expect.objectContaining({ href: "runtime%50.mjs" })
	);
});
