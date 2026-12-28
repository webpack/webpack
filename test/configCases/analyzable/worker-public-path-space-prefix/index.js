import fs from "fs";
import path from "path";

// Referenced so the worker chunk exists, never started. Kept on a global, or a
// minimizer drops it.
const spawn = (globalThis.spawnWorker = () =>
	new Worker(new URL("./worker.js", import.meta.url), { type: "module" }));

it("should keep the runtime form for a path a url reads without its space", () => {
	expect(typeof spawn).toBe("function");

	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);
	// Needles built at runtime so the assertions don't self-match this file's source.
	const chunkFilename = `${"__webpack_require__"}.u`;

	// A url drops the space in front of the path, so writing the path behind the base
	// would keep one the runtime never reads.
	expect(bundle).toContain(`${chunkFilename}(`);
	expect(bundle).not.toContain(`cdn.example/app/${" "}workers`);
});
