it("uses the loader context's file system on the main thread", () => {
	const value = require("./value.txt");

	expect(value).toEqual({
		source: "custom-fs-content",
		thread: false
	});
});
