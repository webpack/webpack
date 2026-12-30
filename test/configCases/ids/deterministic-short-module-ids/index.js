it("should give each module a short string id of the length its options ask for", function () {
	var ids = [];
	for (var i = __TEST_SELECTS__ ? 2 : 1; i <= 15; i++) {
		var id = require("./files/file" + i + ".js");
		expect(typeof id).toBe("string");
		expect(id).toMatch(/^[a-zA-Z_$][a-zA-Z0-9_$]*$/);
		expect(id.length).toBeLessThanOrEqual(__TEST_LENGTH__);
		expect(ids.indexOf(id)).toBe(-1);
		ids.push(id);
	}
	expect(Math.max.apply(null, ids.map(function (id) { return id.length; }))).toBe(__TEST_LENGTH__);
});

it("should leave modules the selector skips to the next plugin", function () {
	var id = require("./files/file1.js");
	expect(typeof id).toBe(__TEST_SELECTS__ ? "number" : "string");
});
