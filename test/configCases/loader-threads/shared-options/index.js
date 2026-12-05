it("gives every job of a rule the same options object in a thread", () => {
	const a = require("./a.txt");
	const b = require("./b.txt");
	expect(a.thread).toBe(true);
	expect(b.thread).toBe(true);
	expect(a.optionObjects).toBe(1);
	expect(b.optionObjects).toBe(1);
});
