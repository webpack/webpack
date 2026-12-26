import fs from "fs";
import path from "path";

/**
 * @returns {Worker} a worker, never started by the test
 */
export function startWorker() {
	return new Worker(new URL("./worker.js", import.meta.url), {
		type: "module"
	});
}

it("should emit assets and workers referenced with import.meta.url and keep bare import.meta.url", () => {
	const files = fs.readdirSync(__STATS__.children[__STATS_I__].outputPath);
	expect(files.some(file => file.endsWith(".txt"))).toBe(true);
	expect(files.some(file => file.startsWith("worker"))).toBe(true);

	const bundle = fs.readFileSync(
		path.join(__STATS__.children[__STATS_I__].outputPath, "bundle0.mjs"),
		"utf8"
	);
	// a minimizer drops the comments and may change the quotes
	expect(bundle).toMatch(
		/new URL\((?:\/\* asset import \*\/ )?["'`]\.\/[0-9a-f]+\.txt["'`],\s*import\.meta\.url\)/
	);
	expect(bundle).toMatch(
		/new URL\((?:\/\* worker import \*\/ )?["'`]\.\/[^"'`]+\.mjs["'`],\s*import\.meta\.url\)/
	);
	expect(bundle).toMatch(/=\s*import\.meta\.url\b/);
	// a pattern that never matches its own text, which this bundle holds too
	expect(bundle).not.toMatch(/file[:]\/\//);
});

export const dataUrl = new URL("./data.txt", import.meta.url);
export const moduleUrl = import.meta.url;
