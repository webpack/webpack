import fs from "fs";
import path from "path";

// Referenced so the worker chunk exists, never started: the harness cannot fetch
// the base the url resolves against. Kept on a global, or a minimizer drops it.
const spawn = (globalThis.spawnWorker = () =>
	new Worker(new URL("./worker.js", import.meta.url), { type: "module" }));

it("should install the hash helper the worker chunk name asks for", () => {
	expect(typeof spawn).toBe("function");

	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);

	// Only the worker chunk name spells the hash, so nothing else asks for the
	// helper the runtime form calls. The runtime is named `\w+` and the comment is
	// dropped, so neither survives minimizing.
	expect(bundle).toMatch(/\w+\.h\s*=\s*\(\)\s*=>/);
	expect(bundle).toMatch(/"workers\/"\s*\+\s*\w+\.u\(/);
});
