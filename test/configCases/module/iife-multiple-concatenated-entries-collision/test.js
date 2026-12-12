const fs = require("fs");
const path = require("path");

const read = (file) => fs.readFileSync(path.join(__dirname, file), "utf-8");
const MARKER = "isolated against other entry modules";

it("resolves the colliding declaration by renaming instead of an IIFE", () => {
	// `value` collides (first reads it as a global, second declares it); the
	// colliding declaration must be renamed without capturing that reference
	expect(read("collide-true.mjs")).not.toContain(MARKER);
	// ...while disabling the optimization keeps the per-entry IIFE
	// a minimizer drops the comment naming why the entry is wrapped
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(read("collide-false.mjs")).toContain(MARKER);
	}
});
