const sources = [
	require("./input.bin?ordinary"),
	require("./input.bin?slice"),
	require("./input.bin?pooled"),
	require("./input.bin?empty"),
	require("./input.bin?string"),
	require("./input.bin?cached"),
	require("./input.bin?mutate"),
	require("./input.bin?shared"),
	require("./input.bin?shadowed"),
	require("./input.bin?shadowed-short"),
	require("./input.bin?nullish"),
	require("./input.bin?metadata"),
	require("./input.bin?map"),
	require("./input.bin?getter-mutation"),
	require("./input.bin?getter-detach")
];

it("builds every loader source through the transfer boundary", () => {
	expect(sources).toHaveLength(15);
	for (const source of sources) expect(typeof source).toBe("string");
});
