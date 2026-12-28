import fs from "fs";
import path from "path";

// Referenced so the worker chunk exists, never started: the harness cannot fetch the
// base the url resolves against. Kept on a global, or a minimizer drops it.
const spawn = (globalThis.spawnWorker = () =>
	new Worker(new URL("./worker.js", import.meta.url), { type: "module" }));

it("should escape a quote in the worker public path it bakes", () => {
	// The bundle running at all is half the assertion: an unescaped quote closes the
	// literal, and the module fails to parse.
	expect(typeof spawn).toBe("function");

	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);

	// A regexp, so the needle's own source cannot match it: `new URL` resolves the
	// quote to `%22` rather than leaving it to the literal's escaping.
	expect(bundle).toMatch(
		/"https:\/\/base\.example\.com\/app\/workers\/%22quoted%22\/worker_js\.mjs"/
	);
});
