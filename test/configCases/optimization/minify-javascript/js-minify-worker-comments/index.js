const fs = require("fs");
const path = require("path");

it("should keep every comment a global regexp matches in a worker", () => {
	const code = fs.readFileSync(path.join(__dirname, "other.js"), "utf8");
	expect(code).toContain("/*! @license first */");
	expect(code).toContain("/*! @license last */");
	expect(code).not.toContain("ordinary");
});
