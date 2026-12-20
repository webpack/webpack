global.topLevelReturnEntries.push("b");

it("should run the next entry after a top-level return", () => {
	expect(global.topLevelReturnEntries).toEqual(["a", "b"]);
	delete global.topLevelReturnEntries;
});
