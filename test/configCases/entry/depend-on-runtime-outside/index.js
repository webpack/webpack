import base from "./base";

it("should load a runtime emitted beside the output directory", () => {
	expect(base.name).toBe("base");
	const source = __non_webpack_require__("fs").readFileSync(
		__filename,
		"utf8"
	);
	expect(source).toContain('require("../runtime-files/runtime.js")');
});
