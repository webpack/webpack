import { text } from "./other";

it("should keep a </script> in module source from closing an inline script", function () {
	var closeTag = "<" + "/script>";
	expect(text).toBe(closeTag);
	var source = require("fs").readFileSync(__filename, "utf-8");
	expect(source).not.toContain(closeTag);
});
