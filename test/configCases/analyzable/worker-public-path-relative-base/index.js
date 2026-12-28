import fs from "fs";
import path from "path";

// Referenced so the worker chunk exists, never started. Kept on a global, or a
// minimizer drops it.
const spawn = (globalThis.spawnWorker = () =>
	new Worker(new URL("./worker.js", import.meta.url), { type: "module" }));

it("should spell a relative baseUri in front of the worker public path", () => {
	expect(typeof spawn).toBe("function");

	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);

	// A relative base names no base of its own: the runtime reads it against the
	// chunk, which is what the literal resolves against too. A bare path would read
	// as a package name, so the url opens with `./`.
	expect(bundle).toMatch(
		/"\.\/sub\/workers\/worker_js\.mjs"\s*,\s*import\.meta\.url/
	);
	// Built at runtime so the assertion doesn't self-match this file's source.
	expect(bundle).not.toContain(`${"__webpack_require__"}.u(`);
});
