import { Worker } from "worker_threads";
import fs from "fs";
import path from "path";

// Referenced but never spawned: the `async-node` loader cannot run inside an ESM
// worker, and what is under test is the code webpack generates for its chunk.
export const spawn = () =>
	new Worker(new URL("./worker.js", import.meta.url), { type: "module" });

it("should keep the runtime ensureChunk form inside such a worker", () => {
	const workerChunk = fs
		.readdirSync(__STATS__.outputPath)
		.find((f) => !f.endsWith(".LICENSE.txt") && f.startsWith("worker_js"));
	const source = fs.readFileSync(
		path.join(__STATS__.outputPath, workerChunk),
		"utf8"
	);

	// a minimizer renames `__webpack_require__`
	expect(source).toMatch(/[\w$]\.e\(/);
	expect(source).not.toMatch(/[\w$]\.ei\(/);
});
