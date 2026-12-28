const fs = require("fs");
const path = require("path");

const read = (file) => fs.readFileSync(path.resolve(__dirname, file), "utf-8");

/**
 * @param {string} page a page's file
 * @returns {number[]} how many times each script it loads holds the module
 */
const clientsPerScript = (page) => {
	const regexp = /<script\b[^>]*\bsrc="?([^"\s>]+)/g;
	const counts = [];
	let match;
	while ((match = regexp.exec(read(page))) !== null) {
		counts.push(read(match[1]).split("__runtimeEntry =").length - 1);
	}
	return counts;
};

it("should run the module once in the first script of each page", () => {
	expect(clientsPerScript("shared.html")).toEqual([1]);
	expect(clientsPerScript("app.html")).toEqual([1, 0]);
	expect(clientsPerScript("page.html")).toEqual([1]);
});

it("should give a page's stylesheet the runtime of the script it was given", () => {
	const [script] = /<script\b[^>]*\bsrc="?([^"\s>]+)/.exec(read("styled.html"))
		.slice(1);
	expect(script).toBe("styled.runtime.chunk.js");
	// The runtime that applies its hot updates knows its chunk.
	expect(read(script)).toContain('"styled-0": 0');
});

it("should emit a page a script depends on, loading its own script", () => {
	expect(read("held.html")).toContain("HELD");
	expect(clientsPerScript("held.html")).toEqual([1]);
});

it("should start a page under HMR in its script, which imports it only in a function nothing calls", () => {
	const [script] = /<script\b[^>]*\bsrc="?([^"\s>]+)/.exec(read("lazy.html"))
		.slice(1);
	// The page's module runs at startup, wiring its hot reload.
	const startup = read(script).split("// startup")[1];
	expect(startup).toContain('__webpack_require__("./lazy.html")');
});
