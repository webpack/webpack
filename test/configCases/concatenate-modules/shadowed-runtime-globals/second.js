const Error = "Error";

it("should load a chunk when the second of two entries declares such a name", () => {
	expect(Error).toBe("Error");

	return import("./lazy").then((ns) => {
		expect(ns.default).toBe("leaf lazy");
	});
});
