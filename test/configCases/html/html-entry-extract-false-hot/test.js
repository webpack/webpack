const fs = require("fs");
const path = require("path");

it("should not emit an unextracted HTML entry as a page under HMR", () => {
	const files = fs.readdirSync(__dirname);
	expect(files.filter((file) => file.endsWith(".html"))).toEqual([]);
	// The markup is the entry's JavaScript string instead.
	expect(fs.readFileSync(path.resolve(__dirname, "page.js"), "utf-8")).toContain(
		"not extracted"
	);
});
