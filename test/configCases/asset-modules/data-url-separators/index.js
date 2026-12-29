it("should escape Unicode separators in JavaScript for ES5 assets", function () {
	var source = require("data:text/plain,a\u2028b\u2029c");
	var inline = require("data:text/csv,a\u2028b\u2029c");
	expect(source).toBe("a\u2028b\u2029c");
	expect(inline).toBe("data:text/csv,a\u2028b\u2029c");
	expect(require("fs").readFileSync(__filename, "utf8")).not.toMatch(
		/[\u2028\u2029]/
	);
});
