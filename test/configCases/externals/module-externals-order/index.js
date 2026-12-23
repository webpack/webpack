import os from "node:os";
import fs from "node:fs";
import "./local.js";

it("should import module externals in the order the source does", () => {
	expect(typeof os.platform).toBe("function");
	expect(typeof fs.readFileSync).toBe("function");
	const source = fs.readFileSync(BUNDLE, "utf8");
	const osAt = source.indexOf('from "node:os"');
	const fsAt = source.indexOf('from "node:fs"');
	expect(osAt).toBeGreaterThan(-1);
	expect(fsAt).toBeGreaterThan(osAt);
});
