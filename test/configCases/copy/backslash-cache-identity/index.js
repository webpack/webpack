const fs = require("fs");
const path = require("path");

it("should copy files only told apart by a '\\' with their own contents", () => {
	expect(fs.readFileSync(path.resolve(__dirname, "a/b.txt"), "utf-8")).toBe(
		"slash"
	);
	expect(fs.readFileSync(path.resolve(__dirname, "a\\b.txt"), "utf-8")).toBe(
		"backslash"
	);
});
