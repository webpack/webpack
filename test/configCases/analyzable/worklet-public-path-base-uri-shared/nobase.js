import fs from "fs";
import path from "path";
import { addWorklet } from "./shared.js";

// Kept on a global, or a minimizer drops the reference and the chunk with it.
globalThis.addWorklet = addWorklet;

const read = (name) =>
	fs.readFileSync(path.join(__STATS__.outputPath, name), "utf8");

it("should keep the baked worklet url under the entry that sets no baseUri", () => {
	expect(typeof addWorklet).toBe("function");

	// The same module is generated for both runtimes, so one source cannot serve
	// both: this one resolves against its own url.
	expect(read("nobase.mjs")).toMatch(
		/worklet import \*\/ "(?:\.\/)?worklet_js\.mjs", import\.meta\.url/
	);
	// The entry that sets a base reads the override against it instead.
	expect(read("withbase.mjs")).toMatch(
		/addModule\(new URL\("\.\/" \+ __webpack_require__\.u\(/
	);
});
