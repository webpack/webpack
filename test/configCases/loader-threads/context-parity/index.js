it("gives a thread the same loader context as the main thread", () => {
	const thread = require("./thread.txt");
	const main = require("./main.txt");
	expect(thread.thread).toBe(true);
	expect(main.thread).toBe(false);
	expect({ ...thread, thread: undefined }).toEqual({
		...main,
		thread: undefined
	});
	expect(main).toEqual({
		thread: false,
		hot: "undefined",
		readJson: "function",
		purge: "function"
	});
});
