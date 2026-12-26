"use strict";

const fs = require("fs");
const path = require("path");

// a minimized page drops attribute quotes
it("should link the page to the script of this step", () => {
	const page = fs.readFileSync(path.resolve(__dirname, "page.html"), "utf8");
	expect(page).toMatch(/<link [^>]*href="?style\.css/);
	const script = /<script [^>]*src="?([^"\s>]+)/.exec(page);
	expect(script).not.toBeNull();
	const code = fs.readFileSync(
		path.resolve(__dirname, /** @type {RegExpExecArray} */ (script)[1]),
		"utf8"
	);
	expect(code).toContain(`a-${WATCH_STEP}`);
});
