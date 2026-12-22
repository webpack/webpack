import os from "node:os";
import fs from "node:fs";

// The two imports swap places between steps, with no other change to them.
it("should import module externals in the order the source does", () => {
	expect(typeof os).toBe("object");
	expect(typeof fs).toBe("object");
	const source = fs.readFileSync(
		`${STATS_JSON.outputPath}/bundle.mjs`,
		"utf8"
	);
	const first = source.indexOf('from "node:os"');
	expect(first).toBeGreaterThan(-1);
	expect(source.indexOf('from "node:fs"')).toBeGreaterThan(first);
});
