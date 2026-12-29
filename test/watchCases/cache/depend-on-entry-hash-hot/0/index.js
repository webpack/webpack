import { execFileSync } from "child_process";
import fs from "fs";
import path from "path";

const step = Number(WATCH_STEP);
const version = (editedIn) => (step >= editedIn ? editedIn : 0);

// A rebuild also lists the update files of a chunk.
const fileOf = (stats, name) =>
	path.join(
		stats.outputPath,
		stats.assetsByChunkName[name].find((file) => !file.includes("hot-update"))
	);

for (const stats of STATS_JSON.children) {
	if (stats.name === "test") continue;

	it(`should not name the file of an entry in the runtime (${stats.name})`, () => {
		expect(stats.errors).toHaveLength(0);
		const source = fs.readFileSync(fileOf(stats, "runtime"), "utf8");
		const lazy = stats.assets.find(({ name }) =>
			/^lazy_js\.[0-9a-f]{20}\.js$/.test(name)
		);
		expect(source).toContain(lazy.name.split(".")[1]);
		// Minified output drops the quotes around a key.
		expect(source).not.toMatch(
			/\b(base|shared|server)"?:\s*"[0-9a-f]{20}"/
		);
	});

	if (stats.name === "web") continue;

	it(`should run the current code (${stats.name})`, () => {
		expect(
			execFileSync(process.execPath, [fileOf(stats, "server")], {
				encoding: "utf8"
			}).trim()
		).toBe(
			`helper: helper base-v${version(2)} shared-v${version(1)} lazy-v${version(3)} runs: 1`
		);
	});
}
