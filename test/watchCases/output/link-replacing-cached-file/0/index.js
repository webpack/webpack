import value from "./changing-module";

const fs = require("fs");
const path = require("path");

it("should keep the file a file with its own content", () => {
	expect(value).toBe(Number(WATCH_STEP));
	const file = path.join(__dirname, "file.txt");
	expect(fs.lstatSync(file).isSymbolicLink()).toBe(false);
	expect(fs.readFileSync(file, "utf-8")).toBe("file");
});
