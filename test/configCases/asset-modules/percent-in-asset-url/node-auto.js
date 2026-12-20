import fs from "fs";
import asset from "./asset.txt?query=%50#fragment=%25";

const read = (url) => fs.readFileSync(url, "utf8").trim();

it("exports an asset url that names the emitted file", () => {
	const url = new URL(asset);

	expect(url.pathname).toMatch(/\/asset%2550\.txt$/);
	expect(url.search).toBe("?query=%50");
	expect(url.hash).toBe("#fragment=%25");
	expect(read(url)).toBe("asset content");
});

it("resolves new URL(..., import.meta.url) to the same url", () => {
	const url = new URL("./asset.txt?query=%50#fragment=%25", import.meta.url);

	expect(url.href).toBe(asset);
});

it("resolves import.meta.resolve to the emitted file", () => {
	const url = new URL(import.meta.resolve("./override.txt"));

	expect(url.pathname).toMatch(/\/override%2550\.txt$/);
	expect(read(url)).toBe("override content");
});
