import fs from "fs";
import path from "path";

// Referenced so the worker chunk exists, never started. Kept on a global, or a
// minimizer drops it.
const spawn = (globalThis.spawnWorker = () =>
	new Worker(new URL("./worker.js", import.meta.url), { type: "module" }));

it("should keep the runtime form where the baseUri resolves nothing", () => {
	expect(typeof spawn).toBe("function");

	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);
	// Needles built at runtime so the assertions don't self-match this file's source.
	const chunkFilename = `${"__webpack_require__"}.u`;
	const baseURI = `${"__webpack_require__"}.b`;

	// No url can be resolved against a base with no origin, so the runtime reads the
	// path against whatever `.b` holds there instead.
	expect(bundle).toContain(`"workers/" + ${chunkFilename}(`);
	expect(bundle).toContain(`${baseURI} = "mailto:workers@example.com"`);
});
