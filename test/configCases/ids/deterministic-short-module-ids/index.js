it("should give each module an id of the kind its options ask for", function () {
	var ids = [];
	for (var i = __TEST_SELECTS__ ? 2 : 1; i <= 15; i++) {
		var id = require("./files/file" + i + ".js");
		if (__TEST_NUMERIC__) {
			expect(typeof id).toBe("number");
		} else {
			expect(typeof id).toBe("string");
			expect(id).toMatch(/^[a-zA-Z_$][a-zA-Z0-9_$]?$/);
		}
		expect(ids.indexOf(id)).toBe(-1);
		ids.push(id);
	}
});

it("should leave modules the selector skips to the next plugin", function () {
	var id = require("./files/file1.js");
	expect(typeof id).toBe(__TEST_SELECTS__ || __TEST_NUMERIC__ ? "number" : "string");
});
