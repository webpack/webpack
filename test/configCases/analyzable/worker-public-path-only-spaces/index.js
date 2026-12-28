import fs from "fs";
import path from "path";

// Referenced so the worker chunk exists, never started. Kept on a global, or a
// minimizer drops it.
const spawn = (globalThis.spawnWorker = () =>
	new Worker(new URL("./worker.js", import.meta.url), { type: "module" }));

it("should keep the runtime form for a path the name is read behind", () => {
	expect(typeof spawn).toBe("function");

	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);
	// Needles built at runtime so the assertions don't self-match this file's source.
	const chunkFilename = `${"__webpack_require__"}.u`;

	// A url drops these in front of the name, where writing them behind the base keeps
	// them: the path on its own resolves the same either way, the name behind it does not.
	expect(bundle).toContain(`${chunkFilename}(`);
	expect(bundle).not.toContain(`cdn.example/app/${"  "}`);
});
