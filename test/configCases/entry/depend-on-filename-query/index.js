import base from "./base";

it("should load the files of the runtime and the entry it depends on without their query or fragment", () => {
	expect(base.name).toBe("base");
	const source = __non_webpack_require__("fs").readFileSync(
		__filename,
		"utf8"
	);
	expect(source).toContain(`require("../runtime-${INDEX}.js")`);
	expect(source).toContain(`require("../base/${INDEX}.js")`);
});
