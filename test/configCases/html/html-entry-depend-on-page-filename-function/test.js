const fs = require("fs");
const path = require("path");

it("should give the page's script another file than the runtime's filename function", () => {
	const page = fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8");
	const script = page.match(/<script\b[^>]*\bsrc="?([^"\s>]+)/);
	expect(script).not.toBeNull();
	expect(script[1]).not.toBe("dist/boot.js");
	expect(script[1]).toMatch(/^dist\//);

	require("./dist/boot.js");
	require(`./${script[1]}`);
	require("./main.js");
	expect(window.__bootRan).toBe(true);
	expect(window.__mainRan).toBe(true);
});
