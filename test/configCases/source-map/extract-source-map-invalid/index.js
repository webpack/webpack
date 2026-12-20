const fs = require("fs");

it("should drop invalid extracted source maps and keep the modules", () => {
	expect(require("./mappings-null")).toBe("mappings-null");
	expect(require("./mappings-array")).toBe("mappings-array");
	expect(require("./names-number")).toBe("names-number");
	expect(require("./valid")).toBe("valid");
	const { sources } = JSON.parse(
		fs.readFileSync(__filename + ".map", "utf-8")
	);
	expect(sources).toContain("webpack:///./original.js");
});
