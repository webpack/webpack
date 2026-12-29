import { execFileSync } from "child_process";
import fs from "fs";
import path from "path";

const step = Number(WATCH_STEP);

for (const stats of STATS_JSON.children) {
	if (stats.name === "test") continue;

	const run = (name) =>
		execFileSync(
			process.execPath,
			[path.join(stats.outputPath, stats.assetsByChunkName[name][0])],
			{ encoding: "utf8" }
		).trim();

	it(`should only name current files (${stats.name})`, () => {
		expect(stats.errors).toHaveLength(0);
		const names = stats.assets.map(({ name }) => name);
		const references = [];
		for (const name of names) {
			const source = fs.readFileSync(path.join(stats.outputPath, name), "utf8");
			const referencePattern = /(?:from\s*|require\()"\.\/([^"]+)"/g;
			let match;
			while ((match = referencePattern.exec(source)) !== null) {
				references.push(match[1]);
				expect(names).toContain(match[1]);
			}
		}
		expect(references.some((name) => name.startsWith("runtime"))).toBe(true);
	});

	// Node.js before 14 can't run the ESM output.
	const major = Number(process.versions.node.split(".")[0]);
	if (stats.name.startsWith("module") && major < 14) continue;

	it(`should run the current code (${stats.name})`, () => {
		// Nothing in this entry changes, only the runtime's file name does.
		expect(run("alone")).toBe("alone");
		expect(run("server")).toBe(
			`shared-v${step >= 1 ? 1 : 0} lazy-v${step >= 2 ? 2 : 0}`
		);
	});
}
