it("should keep both consumers executable after another split takes the shared CSS", async () => {
	const [a, b] = await Promise.all([
		import("./a-update"),
		import("./b-update")
	]);
	expect(a.default).toBe("shared:a");
	expect(b.default).toBe("shared:b");
});
