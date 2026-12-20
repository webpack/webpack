it("should resolve a conditional require with a nested constant test", () => {
	const value = require(Math.random() < 2
		? process.env.NODE_ENV === "production"
			? "./a.js"
			: "./b.js"
		: "./c.js");
	expect(value).toBe("a");
});
