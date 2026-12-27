const fs = require("fs");
const path = require("path");

/**
 * @param {string} name page name
 * @returns {string[]} the scripts the page loads
 */
const scriptsOf = (name) =>
	Array.from(
		fs
			.readFileSync(path.resolve(__dirname, `${name}.html`), "utf-8")
			.matchAll(/<script\b[^>]*\bsrc="?([^"\s>]+)/g),
		(match) => match[1]
	);

it("should not load a page's entry points from a script it shares with a page that doesn't depend on them", () => {
	expect(scriptsOf("declares")).toEqual(["app.js"]);
	expect(scriptsOf("plain")).toEqual(["app.js"]);
});

it("should build pages sharing a script that depend on different entry points", () => {
	expect(scriptsOf("first")).toEqual(["other.js"]);
	expect(scriptsOf("second")).toEqual(["other.js"]);
});
