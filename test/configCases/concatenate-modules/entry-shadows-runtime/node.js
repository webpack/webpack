const require = "require";

it("should load a chunk when the entry declares its own require", () => {
	expect(require).toBe("require");

	return import("./lazy").then((ns) => {
		expect(ns.lazy).toBe("lazy");
	});
});
