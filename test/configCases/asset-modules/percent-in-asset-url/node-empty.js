import fs from "fs";
import path from "path";
import asset from "./asset.txt";
import plain from "./plain.txt";

const stats = __STATS__.children[__STATS_I__];
const read = (url) => fs.readFileSync(url, "utf8").trim();

it("exports the name of the file on disk", () => {
	expect(asset).toBe("asset%50.txt");
	expect(read(path.join(stats.outputPath, asset))).toBe("asset content");
});

it("keeps the name of a concatenated asset module", () => {
	expect(plain).toBe("plain%50.txt");
	expect(read(path.join(stats.outputPath, plain))).toBe("plain content");
});

it("resolves new URL(..., import.meta.url) to an escaped url", () => {
	const url = new URL("./asset.txt", import.meta.url);

	expect(url.pathname).toMatch(/\/asset%2550\.txt$/);
	expect(read(url)).toBe("asset content");
});
