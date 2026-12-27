import fs from "fs";
import path from "path";

// Referenced so the worker chunk exists, never started: the harness cannot fetch the
// base the url resolves against. Kept on a global, or a minimizer drops it.
const spawn = (globalThis.spawnWorker = () =>
	new Worker(new URL("./worker.js", import.meta.url), { type: "module" }));

it("should keep the runtime form for a relative worker public path under a baseUri", () => {
	expect(typeof spawn).toBe("function");

	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);

	// A baked specifier would resolve `workers/` against the bundle's own url, where
	// the runtime form reads it against the base the entry set.
	expect(bundle).not.toMatch(/\/\* worker import \*\/ "workers\/[^"]+\.mjs"/);
	expect(bundle).toMatch(
		/__webpack_require__\.b = "https:\/\/base\.example\.com\/app\/"/
	);
	expect(bundle).toMatch(
		/\/\* worker import \*\/ "workers\/" \+ __webpack_require__\.u\(/
	);
});
