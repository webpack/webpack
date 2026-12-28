import fs from "fs";
import path from "path";

// Referenced so the worker chunk exists, never started: the harness cannot fetch
// the base the url resolves against. Kept on a global, or a minimizer drops it.
const spawn = (globalThis.spawnWorker = () =>
	new Worker(new URL("./worker.js", import.meta.url), { type: "module" }));

it("should fill a hashed worker chunk name into the url it resolves", () => {
	expect(typeof spawn).toBe("function");

	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);

	// The hash is spelled by the pass that fills the name in, which resolves the
	// whole url against the base rather than leaving a hash to open a scheme.
	const specifier = bundle.match(
		/"https:\/\/base\.example\.com\/app\/workers\/([0-9a-f]+\.worker_js\.mjs)"/
	);
	expect(specifier).not.toBe(null);
	expect(__STATS__.assets.map((asset) => asset.name)).toContain(specifier[1]);
});
