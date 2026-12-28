import "./shared.css";

it("should keep both manifest keys when two entries emit the same CSS file", () => {
	const { assets, entrypoints } = __non_webpack_require__("./manifest.json");

	expect(entrypoints.first.imports).toContain("first.css");
	expect(entrypoints.second.imports).toContain("second.css");
	expect(assets["first.css"].file).toMatch(/^[a-f0-9]+\.css$/);
	expect(assets["second.css"]).toEqual(assets["first.css"]);
});
