it("validates loader options in a thread once per schema and options", () => {
	const a = require("./a.txt");
	expect(a).toEqual({ name: "a", thread: true });
	// The same schema with other options is still checked
	expect(() => require("./b.txt")).toThrow(/options\.name should be a string/);
});
