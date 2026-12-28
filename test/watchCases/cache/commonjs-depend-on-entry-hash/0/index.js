import { execFileSync } from "child_process";
import path from "path";

for (const stats of STATS_JSON.children) {
	if (stats.name === "test") continue;

	it(`should load the current file of every entry it depends on (${stats.name})`, () => {
		expect(stats.errors).toHaveLength(0);
		if (stats.name.startsWith("webworker")) return;
		const server = stats.assetsByChunkName.server[0];
		// A real process: the runner's own `require` replaces what the output calls.
		expect(
			execFileSync(process.execPath, [path.join(stats.outputPath, server)], {
				encoding: "utf8"
			}).trim()
		).toBe(`helper: helper base shared-v${WATCH_STEP} lazy`);
	});
}
