const fs = require("fs");
const path = require("path");

it("should emit the page's script and the kept runtime under their own hashes", () => {
	const page = fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8");
	const script = page.match(/<script\b[^>]*\bsrc="?([^"\s>]+)/);
	expect(script).not.toBeNull();
	// A minimized build also writes a `.LICENSE.txt` beside each script.
	const files = fs
		.readdirSync(path.resolve(__dirname, "dist"))
		.filter((file) => file.endsWith(".js"))
		.map((file) => `dist/${file}`);
	expect(files).toHaveLength(2);
	expect(files).toContain(script[1]);

	const runtime = files.find((file) => file !== script[1]);
	require(`./${runtime}`);
	require(`./${script[1]}`);
	require("./main.js");
	expect(window.__bootRan).toBe(true);
	expect(window.__mainRan).toBe(true);
});
