import { execFile } from "child_process";
import fs from "fs";
import path from "path";

const step = Number(WATCH_STEP);
const version = (editedIn) => (step >= editedIn ? editedIn : 0);
const expected = `helper: helper base-v${version(2)} shared-v${version(1)} lazy-v${version(3)} runs: 1`;

// An entry sharing this runtime as a Node.js file, run without the runner's `require`.
const run = (file) =>
	new Promise((resolve, reject) => {
		execFile(process.execPath, [file], (err, stdout) => {
			if (err) reject(err);
			else resolve(stdout.trim());
		});
	});

for (const stats of STATS_JSON.children) {
	if (stats.name === "test") continue;

	it(`should only name current files (${stats.name})`, () => {
		expect(stats.errors).toHaveLength(0);
		expect(stats.warnings).toHaveLength(0);
		const current = stats.assets.map(({ name }) => name);
		const names = current.join("\n");
		for (const name of current) {
			if (!name.endsWith(".js")) continue;
			const source = fs.readFileSync(path.join(stats.outputPath, name), "utf8");
			for (const hash of source.match(/\b[0-9a-f]{20}\b/g) || []) {
				expect(names).toContain(hash);
			}
		}
	});

	if (/^(web|webworker|electron-renderer) /.test(stats.name)) continue;

	it(`should run the current code (${stats.name})`, async () => {
		const file = stats.assetsByChunkName.server
			.map((name) => name.split("?")[0])
			.find((name) => name.endsWith(".js"));
		expect(await run(path.join(stats.outputPath, file))).toBe(expected);
	});
}
