const fs = require("fs");
const path = require("path");
const ATTRIBUTES = require("./attributes");

const stat = (name) => fs.statSync(path.resolve(__dirname, name));

it("should set the times an asset carries on a file it did not rewrite", () => {
	expect(FIRST_BUILD.emitted).not.toContain("times.txt");
	expect(FIRST_BUILD.compared).toContain("times.txt");
	expect(stat("times.txt").mtimeMs).toBe(ATTRIBUTES.mtime);
});

it("should set the permissions an asset carries on a file it did not rewrite", () => {
	expect(FIRST_BUILD.emitted).not.toContain("permissions.txt");
	expect(FIRST_BUILD.compared).toContain("permissions.txt");
	// Windows keeps no execute permission
	if (process.platform !== "win32") {
		expect(stat("permissions.txt").mode & 0o777).toBe(ATTRIBUTES.mode);
	}
});

it("should accept the file of an immutable asset without reading it", () => {
	expect(FIRST_BUILD.emitted).not.toContain("immutable.txt");
	expect(FIRST_BUILD.compared).not.toContain("immutable.txt");
	expect(stat("immutable.txt").mtimeMs).toBe(1000);
});
