import fs from "fs";
import path from "path";

const read = (name) =>
	fs.readFileSync(path.join(__STATS__.outputPath, name), "utf8");

it("should decide per runtime whether the worker url can be baked", () => {
	// The entry with a base reads the relative path against it, so only the entry
	// without one may name the file outright.
	expect(read("withbase.mjs")).toMatch(
		/\/\* worker import \*\/ "workers\/" \+ __webpack_require__\.u\(/
	);
	expect(read("nobase.mjs")).toMatch(
		/\/\* worker import \*\/ "workers\/[^"]+\.mjs"/
	);
});
