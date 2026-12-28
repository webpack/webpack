import fs from "fs";
import path from "path";

// Referenced so the worker chunk exists, never started: the harness cannot fetch an
// absolute CDN url. Kept on a global, or a minimizer drops it.
const spawn = (globalThis.spawnWorker = () =>
	new Worker(new URL("./worker.js", import.meta.url), { type: "module" }));

it("should bake an absolute worker public path under a baseUri", () => {
	expect(typeof spawn).toBe("function");

	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);

	expect(bundle).toMatch(
		/\/\* worker import \*\/ "https:\/\/cdn\.example\.com\/workers\/[^"]+\.mjs"/
	);
});
