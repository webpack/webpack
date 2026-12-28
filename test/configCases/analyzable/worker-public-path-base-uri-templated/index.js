import fs from "fs";
import path from "path";

// Referenced so the worker chunk exists, never started: the harness cannot fetch
// the place the url names. Kept on a global, or a minimizer drops it.
const spawn = (globalThis.spawnWorker = () =>
	new Worker(new URL("./worker.js", import.meta.url), { type: "module" }));

it("should spell a template the compiler resolved rather than hand it over", () => {
	expect(typeof spawn).toBe("function");

	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);
	const specifier = bundle.match(
		/new URL\(\s*(?:\/\* worker import \*\/\s*)?"(https:\/\/base\.example\.com\/app\/workers\/[^"]+worker_js\.mjs)"/
	);

	// A fallback would write the option as configured, naming a directory spelled
	// with the template rather than the one the compiler resolved.
	expect(specifier).not.toBe(null);
	expect(specifier[1]).not.toContain("[runtime]");
});
