const fs = require("fs");
const path = require("path");

/**
 * @param {string} name page name
 * @returns {string[]} the scripts the page loads
 */
const scriptsOf = (name) => {
	const page = fs.readFileSync(path.resolve(__dirname, `${name}.html`), "utf-8");
	const regexp = /<script\b[^>]*\bsrc="?([^"\s>]+)/g;
	const scripts = [];
	let match;
	while ((match = regexp.exec(page)) !== null) scripts.push(match[1]);
	return scripts;
};

it("should not load a page's entry points from a script it shares with a page that doesn't depend on them", () => {
	expect(scriptsOf("declares")).toEqual(["app.js"]);
	expect(scriptsOf("plain")).toEqual(["app.js"]);
});

it("should build pages sharing a script that depend on different entry points", () => {
	expect(scriptsOf("first")).toEqual(["other.js"]);
	expect(scriptsOf("second")).toEqual(["other.js"]);
});

it("should keep a chain's order for a script that follows another on one page", () => {
	expect(scriptsOf("leads")).toEqual(["before.js", "chained.js"]);
	expect(scriptsOf("follows")).toEqual(["before.js", "chained.js"]);
});

it("should take a page's entry points back from a script a linked page shares", () => {
	expect(scriptsOf("links")).toEqual(["linkapp.js"]);
	expect(scriptsOf("linked")).toEqual(["linkapp.js"]);
});

it("should load none for a page entry points with different entry points load", () => {
	expect(scriptsOf("twice")).toEqual([]);
});
