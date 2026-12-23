import fs from "node:fs";
import os from "node:os";

// The two imports swap places between steps, with no other change to them.
it("should import module externals in the order the source does", () => {
	expect(typeof fs).toBe("object");
	expect(typeof os).toBe("object");
	const source = fs.readFileSync(
		`${STATS_JSON.outputPath}/bundle.mjs`,
		"utf8"
	);
	const first = source.indexOf('from "node:fs"');
	expect(first).toBeGreaterThan(-1);
	expect(source.indexOf('from "node:os"')).toBeGreaterThan(first);
});
