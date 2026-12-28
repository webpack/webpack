import fs from "fs";
import path from "path";

// Referenced so the worker chunk exists, never started. Kept on a global, or a
// minimizer drops it.
const spawn = (globalThis.spawnWorker = () =>
	new Worker(new URL("./worker.js", import.meta.url), { type: "module" }));

it("should keep a protocol-relative baseUri in front of the worker public path", () => {
	expect(typeof spawn).toBe("function");

	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);

	// The base names a host but no scheme, and takes that scheme from the url this
	// literal is read against, exactly as the runtime would have read `.b`.
	expect(bundle).toMatch(
		/"\/\/cdn\.example\/app\/workers\/worker_js\.mjs"\s*,\s*import\.meta\.url/
	);
	// Built at runtime so the assertion doesn't self-match this file's source.
	expect(bundle).not.toContain(`${"__webpack_require__"}.u(`);
});
