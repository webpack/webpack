it("should build a context from template parts an object tap evaluated", () => {
	const name = Math.random() < 2 ? "a" : "b";
	const extension = ".js";
	expect(require(`./dir/${name}`)).toBe("a");
	expect(require(`./dir/${name}.js`)).toBe("a");
	expect(require(`./dir/${name}${extension}`)).toBe("a");
});
