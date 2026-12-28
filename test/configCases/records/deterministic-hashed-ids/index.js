it("should keep a recorded id nothing took since", function () {
	var a = require("./a");
	var b = require("./b");
	var c = require("./c");
	if (__TEST_NUMERIC__) {
		expect([typeof a, typeof b, typeof c]).toEqual(["number", "number", "number"]);
		return;
	}
	expect(a).toBe("zz");
	// `./c.js` records the id `./b.js` took first, so it hashes a new one.
	expect(b).toBe("zy");
	expect(c).not.toBe("zy");
	expect([a, b, c]).not.toContain("zx");
});

it("should record the ids it gave", function () {
	var fs = require("fs");
	var path = require("path");
	var records = JSON.parse(
		fs.readFileSync(
			path.join(__dirname, "records-" + __TEST_NUMERIC__ + ".json"),
			"utf-8"
		)
	);
	if (__TEST_NUMERIC__) {
		expect(records.hashedModuleIds).toEqual({});
		return;
	}
	expect(records.hashedModuleIds["./a.js"]).toBe("zz");
	expect(records.hashedModuleIds["./b.js"]).toBe("zy");
	expect(records.hashedModuleIds).not.toHaveProperty("./gone.js");
});
