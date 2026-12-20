import asset from "./asset.txt";

it("keeps a UNC path usable as a file path", () => {
	expect(asset).toBe("//server/share/asset%50.txt");
});
