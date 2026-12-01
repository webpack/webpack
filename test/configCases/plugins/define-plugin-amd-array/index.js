it("should load an AMD require array given by a defined identifier", done => {
	require(DEPS, function (a, b) {
		expect(a).toBe("a");
		expect(b).toBe("b");
		done();
	});
});

it("should load an AMD define array given by a defined identifier", () => {
	expect(require("./module")).toBe("ab");
});

it("should keep an AMD array with an expression item valid", () => {
	const load = () => require(MIXED);
	expect(typeof load).toBe("function");
});
