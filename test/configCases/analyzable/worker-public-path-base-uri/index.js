import fs from "fs";
import path from "path";

// Referenced so the worker chunk exists, never started: the harness cannot fetch the
// base the url resolves against. Kept on a global, or a minimizer drops it.
const spawn = (globalThis.spawnWorker = () =>
	new Worker(new URL("./worker.js", import.meta.url), { type: "module" }));

it("should resolve a relative worker public path against the entry baseUri", () => {
	expect(typeof spawn).toBe("function");

	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);

	// `workers/` is read against the base the entry set, so the literal names that
	// base rather than the bundle's own url - and nothing reads `.b` or `.u` for it.
	expect(bundle).toMatch(
		/"https:\/\/base\.example\.com\/app\/workers\/worker_js\.mjs"\s*,\s*import\.meta\.url/
	);
	// Built at runtime so the assertions don't self-match this file's source.
	expect(bundle).not.toContain(`${"__webpack_require__"}.u(`);
	expect(bundle).not.toContain(`${"__webpack_require__"}.b`);
});
