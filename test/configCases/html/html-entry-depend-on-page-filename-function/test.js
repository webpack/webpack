const fs = require("fs");
const path = require("path");

it("should give the page's scripts their own files beside the runtime's filename function", () => {
	const page = fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8");
	const scriptRegExp = /<script\b[^>]*\bsrc="?([^"\s>]+)/g;
	const scripts = [];
	let match;
	while ((match = scriptRegExp.exec(page)) !== null) scripts.push(match[1]);
	expect(scripts).toHaveLength(2);
	expect(new Set(scripts).size).toBe(2);
	for (const script of scripts) {
		expect(script).not.toBe("dist/boot.js");
		expect(script).toMatch(/^dist\//);
	}

	require("./dist/boot.js");
	for (const script of scripts) require(`./${script}`);
	require("./main.js");
	expect(window.__bootRan).toBe(true);
	expect(window.__boot1Ran).toBe(true);
	expect(window.__mainRan).toBe(true);
});
