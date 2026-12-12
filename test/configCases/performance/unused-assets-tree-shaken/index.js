// eslint-disable-next-line no-unused-vars
import unused from "./file.svg";

it("should not report an asset module that tree-shaking left out", () => {
	expect(__STATS__.assets.some((asset) => asset.name === "file.svg")).toBe(
		false
	);
	expect(__STATS__.warnings).toHaveLength(0);
});
