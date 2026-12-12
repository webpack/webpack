it("builds on the main thread when importModule returns a Buffer", () => {
	expect(require("./bytes.txt")).toEqual({
		thread: false,
		key: [1],
		buffer: true
	});
});

it("builds on the main thread when importModule returns a class instance", () => {
	expect(require("./point.txt")).toEqual({ thread: false, read: 1 });
});
