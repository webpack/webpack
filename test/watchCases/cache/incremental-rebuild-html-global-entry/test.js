"use strict";

const fs = require("fs");
const path = require("path");

// a minimized page drops attribute quotes
it("should run the client and this step's code in the page's script", () => {
	const page = fs.readFileSync(path.resolve(__dirname, "page.html"), "utf8");
	const script = /<script [^>]*src="?([^"\s>]+)/.exec(page);
	expect(script).not.toBeNull();
	const source = fs.readFileSync(
		path.resolve(__dirname, /** @type {RegExpExecArray} */ (script)[1]),
		"utf8"
	);
	expect(source).toContain("client-marker");
	expect(source).toContain(`a-${WATCH_STEP}`);
});
