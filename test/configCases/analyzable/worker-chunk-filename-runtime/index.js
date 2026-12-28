import fs from "fs";
import path from "path";

// Referenced so the worker chunk exists, never started: the url names where the
// chunk is served. Kept on a global, or a minimizer drops it.
const spawn = (globalThis.spawnWorker = () =>
	new Worker(new URL("./worker.js", import.meta.url), { type: "module" }));

it("should keep the baked url where only the emitter can spell the chunk name", () => {
	expect(typeof spawn).toBe("function");

	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);
	// The comment is dropped by a minimizer, so the url is read from `new URL`.
	const specifier = bundle.match(
		/new URL\(\s*(?:\/\* worker import \*\/\s*)?"https:\/\/base\.example\.com\/app\/workers\/([^"]+)"/
	);

	// The filename helper has no runtime of its own, so it would ask for a file
	// named `_.<chunk>.mjs` while the emitted one carries the runtime.
	expect(specifier).not.toBe(null);
	expect(__STATS__.assets.map((asset) => asset.name)).toContain(specifier[1]);
});
