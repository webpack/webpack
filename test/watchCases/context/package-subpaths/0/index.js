it("should follow the files and the package.json of a package", () => {
	const context = require.context("pkg/lang", true);
	expect(context.keys().sort()).toEqual(
		{
			0: ["./a"],
			1: ["./a", "./sub/b"],
			2: ["./a"]
		}[WATCH_STEP]
	);
});
