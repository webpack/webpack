"use strict";

const fs = require("fs");
const path = require("path");

// a minimized page drops attribute quotes
it("should name the script after the url the page now links", () => {
	const page = fs.readFileSync(path.resolve(__dirname, "page.html"), "utf8");
	const script = /<script [^>]*src="?([^"\s>]+)/.exec(page);
	expect(script).not.toBeNull();
	expect(/** @type {RegExpExecArray} */ (script)[1]).toBe(
		WATCH_STEP === "0" ? "a.js" : "b.js"
	);
});
