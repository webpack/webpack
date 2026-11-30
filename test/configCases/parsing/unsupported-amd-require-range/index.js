it("should keep the source after an unsupported AMD require", () => {
	let list;
	expect(() => {
		list = [require(5, function () {})];
	}).toThrow();
	expect(list).toBeUndefined();
	let after = false;
	expect(() => {
		require(5, function () {}) + (after = true);
	}).toThrow();
	expect(after).toBe(false);
});
