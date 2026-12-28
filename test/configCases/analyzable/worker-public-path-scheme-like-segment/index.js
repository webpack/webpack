import fs from "fs";
import path from "path";

// Referenced so the worker chunk exists, never started. Kept on a global, or a
// minimizer drops it.
const spawn = (globalThis.spawnWorker = () =>
	new Worker(new URL("./worker.js", import.meta.url), { type: "module" }));

it("should keep a public path whose first segment holds a colon under the base", () => {
	expect(typeof spawn).toBe("function");

	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);

	// Without the `./` the first segment would read as a scheme, which drops the base
	// the rest of the url is resolved against.
	expect(bundle).toMatch(
		/"https:\/\/base\.example\.com\/app\/a:b\/worker_js\.mjs"/
	);
});
