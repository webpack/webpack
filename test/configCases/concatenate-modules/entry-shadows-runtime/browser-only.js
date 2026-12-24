const trustedTypes = {
	createPolicy() {
		throw new Error("the runtime reads the entry's trustedTypes");
	}
};

it("should not hide a global only browsers have from the runtime", () => {
	expect(typeof trustedTypes.createPolicy).toBe("function");

	return import("./lazy").then((ns) => {
		expect(ns.lazy).toBe("lazy");
	});
});
