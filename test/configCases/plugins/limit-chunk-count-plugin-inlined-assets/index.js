it("should merge chunks with inlined assets", () =>
	Promise.all([import("./a"), import("./b")]).then(([a, b]) => {
		expect(a.default).toBe("data:text/plain;base64,YQ==");
		expect(b.default).toBe("data:text/plain;base64,YmI=");
	}));
