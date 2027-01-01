import "./x";
import "./y";

globalThis.__loadRest = () =>
	Promise.all([import("./c.js"), import("./d.js")]);

it("should merge duplicate chunks produced by splitChunks", () => {
	const jsAssets = __STATS__.assets.filter((asset) =>
		asset.name.endsWith(".js")
	);
	expect(jsAssets).toHaveLength(6);
});
