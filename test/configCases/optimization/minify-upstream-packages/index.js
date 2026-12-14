const { spawnSync } = require("child_process");
const path = require("path");
const fs = require("fs");

for (const name of ["events", "zod"]) {
	it(`runs upstream ${name} assertions against the built library`, () => {
		const result = spawnSync(process.execPath, [
			"--test-reporter=tap",
			upstreamRunner,
			name,
			path.join(upstreamOutput, `${upstreamPrefix}${name}.js`)
		], { encoding: "utf8", timeout: 30000 });
		fs.writeFileSync(path.join(upstreamOutput, `${upstreamPrefix}${name}.tap`), result.stdout || "");
		expect(result.error).toBeUndefined();
		if (result.status !== 0) {
			throw new Error(`Upstream ${name} exited ${result.status}\n${result.stderr}\n${result.stdout}`);
		}
		if (name === "events") {
			expect(result.stdout).toContain("# ./remove-listeners.js");
			expect(result.stdout).toContain("# ok");
		} else {
			expect(result.stdout).toMatch(/# (?:tests|pass) [1-9]\d*/);
		}
	});
}
