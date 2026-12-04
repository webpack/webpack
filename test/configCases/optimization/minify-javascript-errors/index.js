const fs = require("fs");
const path = require("path");

it("should minify the asset whose tree options are turned off", () => {
	expect(fs.readFileSync(path.join(__dirname, "accepted.js"), "utf8")).toBe(
		"a();"
	);
});
