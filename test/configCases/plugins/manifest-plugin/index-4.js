it("should key an unnamed chunk with numeric id 0 as 0.js", () => {
	if (Math.random() < 0) {
		import("./dependency");
		import("./module");
	}
	const { assets } = __non_webpack_require__("./chunk-id-zero.json");

	expect(assets["0.js"]).toBeDefined();
	expect(assets["0.js"].file).toMatch(/^chunks\/0\.[a-f0-9]+\.js$/);
	expect(assets["1.js"]).toBeDefined();
	expect(assets["1.js"].file).toMatch(/^chunks\/1\.[a-f0-9]+\.js$/);
	expect(Object.keys(assets)).not.toEqual(
		expect.arrayContaining([expect.stringMatching(/^chunks\/0\.[a-f0-9]+\.js$/)])
	);
});
