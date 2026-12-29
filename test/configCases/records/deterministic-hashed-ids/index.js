it("should keep a recorded id nothing took since", function () {
	var a = require("./a");
	var b = require("./b");
	var c = require("./c");
	if (__TEST_KIND__ === "numeric") {
		expect([typeof a, typeof b, typeof c]).toEqual(["number", "number", "number"]);
		return;
	}
	expect(a).toBe("zz");
	// `./c.js` records the id `./b.js` took first in pre-order, so it hashes a new one.
	expect(b).toBe("zy");
	expect(c).not.toBe("zy");
	expect([a, b, c]).not.toContain("zx");
});

it("should record the ids it gave and keep the others", function () {
	var fs = require("fs");
	var path = require("path");
	var records = JSON.parse(
		fs.readFileSync(
			path.join(__dirname, "records-" + __TEST_KIND__ + ".json"),
			"utf-8"
		)
	);
	// Numbers leave the short ids as they were recorded.
	if (__TEST_KIND__ === "numeric") {
		expect(records.hashedModuleIds).toEqual({
			"./a.js": "zz",
			"./b.js": "zy",
			"./c.js": "zy",
			"./gone.js": "zx"
		});
		return;
	}
	expect(records.hashedModuleIds["./a.js"]).toBe("zz");
	expect(records.hashedModuleIds["./b.js"]).toBe("zy");
	expect(records.hashedModuleIds["./c.js"]).toBe(require("./c"));
	// A module missing from this build keeps its record for when it returns.
	expect(records.hashedModuleIds["./gone.js"]).toBe("zx");
});
