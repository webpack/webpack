import fs from "fs";
import path from "path";

// Referenced so the worker chunk exists, never started: the url names where the
// chunk is served. Kept on a global, or a minimizer drops it.
const spawn = (globalThis.spawnWorker = () =>
	new Worker(new URL("./worker.js", import.meta.url), { type: "module" }));

it("should keep the baked url where the entry base names no base of its own", () => {
	expect(typeof spawn).toBe("function");

	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);

	// An empty baseUri leaves `__webpack_require__.b` at the chunk's own url, which
	// is what a baked specifier resolves against anyway.
	expect(bundle).toMatch(
		/\/\* worker import \*\/ "workers\/worker_js\.mjs", import\.meta\.url/
	);
});
