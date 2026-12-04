it("gives a thread's loader the real module, compilation and compiler", () => {
	expect(require("./value")).toEqual({
		thread: true,
		resource: true,
		type: "javascript/auto",
		sameModule: true,
		buildMetaKeys: true,
		rulesIsArray: true,
		ruleTests: ["/value\\.js$/"],
		hashFunction: "md4",
		compilerName: "remote-objects",
		plugins: true
	});
});
