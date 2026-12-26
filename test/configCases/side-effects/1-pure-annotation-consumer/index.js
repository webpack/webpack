import { plus } from "library";

it("should keep the export it uses", () => {
	expect(plus(1, 2)).toBe(3);
});

it("should drop the side-effect-free module behind the unused export", () => {
	const fs = require("fs");
	const source = fs.readFileSync(__filename, "utf-8");
	// a pattern that never matches its own text, which this bundle holds too
	expect(source).not.toMatch(/PURE_CJS_MODULE[_]MARKER/);
});
