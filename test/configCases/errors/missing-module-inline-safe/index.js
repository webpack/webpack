it("should keep a missing request from closing an inline script", function () {
	var closeTag = "<" + "/script>";
	expect(function () {
		require("./missing</script>\u2028");
	}).toThrow("Cannot find module './missing" + closeTag + "\u2028'");
	var source = require("fs").readFileSync(__filename, "utf-8");
	expect(source).not.toContain(closeTag);
	expect(source).not.toContain("\u2028");
});
