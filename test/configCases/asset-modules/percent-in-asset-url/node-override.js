import asset from "./asset.txt";
import override from "./override.txt";
import buildTimeUrl from "./asset.txt?build-time";

it("escapes the file name under a url public path", () => {
	expect(asset).toBe("https://example.com/public%20files/asset%2550.txt");
});

it("keeps the file name of an asset with an empty generator public path", () => {
	expect(override).toBe("override%50.txt");
});

it("escapes the url a loader gets from this.importModule", () => {
	expect(buildTimeUrl).toBe("https://example.com/public%20files/asset%2550.txt");
});
