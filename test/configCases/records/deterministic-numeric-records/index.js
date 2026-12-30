it("should keep recorded numbers and give other modules string ids", function () {
	expect(require("./a")).toBe(711);
	expect(require("./b")).toBe(330);
	expect(typeof require("./c")).toBe("string");
});

it("should record each id where its kind belongs", function () {
	var fs = require("fs");
	var path = require("path");
	var records = JSON.parse(
		fs.readFileSync(
			path.join(__dirname, "records-" + __STATS_I__ + ".json"),
			"utf-8"
		)
	);
	expect(records.modules.byIdentifier).toEqual({ "./a.js": 711, "./b.js": 330 });
	expect(records.hashedModuleIds["./c.js"]).toBe(require("./c"));
	expect(records.hashedModuleIds).not.toHaveProperty(["./a.js"]);
	expect(records.hashedModuleIds).not.toHaveProperty(["./b.js"]);
});
