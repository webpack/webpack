const customGlobal = "own";

it("should load a chunk when the entry declares the name of the global object", () => {
	expect(customGlobal).toBe("own");

	return import("./lazy").then((ns) => {
		expect(ns.lazy).toBe("lazy");
	});
});
