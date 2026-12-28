import fs from "fs";
import path from "path";

// Referenced so the worker chunk exists, never started. Kept on a global, or a
// minimizer drops it.
const spawn = (globalThis.spawnWorker = () =>
	new Worker(new URL("./worker.js", import.meta.url), { type: "module" }));

it("should keep naming the file where the runtime form cannot", () => {
	expect(typeof spawn).toBe("function");

	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);
	// Needles built at runtime so the assertions don't self-match this file's source.
	const chunkFilename = `${"__webpack_require__"}.u`;

	// The runtime form reads the name from a helper with no runtime of its own, so
	// `[runtime]` would be lost there: the url is baked, base or no base.
	const specifier = /"(workers\/[^"]+worker_js\.mjs)"/.exec(bundle);
	expect(specifier).not.toBe(null);
	expect(bundle).not.toContain(`${chunkFilename}(`);
	expect(__STATS__.assets.map((a) => a.name)).toContain(
		specifier[1].slice("workers/".length)
	);
});
