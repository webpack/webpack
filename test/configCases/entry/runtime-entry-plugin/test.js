const fs = require("fs");
const path = require("path");

const read = (file) => fs.readFileSync(path.resolve(__dirname, file), "utf-8");
const MARKER = "__runtimeEntry";

/**
 * @param {string} page a page's markup
 * @returns {string[]} the scripts it loads
 */
const scriptsOf = (page) => {
	const regexp = /<script\b[^>]*\bsrc="?([^"\s>]+)/g;
	const scripts = [];
	let match;
	while ((match = regexp.exec(page)) !== null) scripts.push(match[1]);
	return scripts;
};

it("should run the module first in an entry point running JavaScript", () => {
	expect(read("a.js")).toContain(MARKER);
	require("./a.js");
	expect(window.__order).toEqual(["runtime-entry", "a"]);
});

it("should leave it to the entry point another depends on", () => {
	expect(read("b.js")).not.toContain(MARKER);
	require("./b.js");
	expect(window.__runtimeEntry).toBe(1);
});

it("should leave out an entry point the filter refuses", () => {
	expect(read("skipped.js")).not.toContain(MARKER);
});

it("should give a stylesheet entry point no script", () => {
	expect(fs.existsSync(path.resolve(__dirname, "style.js"))).toBe(false);
	expect(fs.existsSync(path.resolve(__dirname, "style.css"))).toBe(true);
});

it("should run it in the script of a page with one", () => {
	const [script] = scriptsOf(read("page.html"));
	expect(read(script)).toContain(MARKER);
	expect(read(script)).toContain("page-script");
});

it("should give a page with no script of its own one running it", () => {
	const scripts = scriptsOf(read("markup.html"));
	expect(scripts).toEqual(["markup.runtime.chunk.js"]);
	expect(read(scripts[0])).toContain(MARKER);
});

it("should run it in the script of a page with none that only pages depend on", () => {
	expect(scriptsOf(read("parent.html"))).toEqual(["parent.js"]);
	expect(scriptsOf(read("child.html"))).toEqual(["parent.js"]);
	expect(read("parent.js")).toContain(MARKER);
});
