it("should record no named module id", function () {
	var fs = require("fs");
	var path = require("path");
	var content = fs.readFileSync(path.join(__dirname, "records.json"), "utf-8");
	var modules = JSON.parse(content).modules;
	// `fs` and `path` are named like identifiers, yet still record nothing.
	expect(modules.byIdentifier).toEqual({});
	expect(modules.usedIds).toEqual([]);
});
