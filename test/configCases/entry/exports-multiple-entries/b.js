export const b = "b";

global.exportsMultipleEntries.push(b);

it("should give each entry with exports its own exports object", () => {
	expect(global.exportsMultipleEntries).toEqual(["a", "b"]);
	delete global.exportsMultipleEntries;
});
