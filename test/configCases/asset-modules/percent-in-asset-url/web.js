import asset from "./asset.txt?query=%50#fragment=%25";

__webpack_public_path__ = "/cdn%20files/";

it("escapes the file name under the output public path", () => {
	expect(asset).toBe("/cdn%20files/asset%2550.txt?query=%50#fragment=%25");
});

it("escapes an asset that only a url references", () => {
	expect(new URL("./url-only.txt", import.meta.url).href).toMatch(
		/\/cdn%20files\/url-only%2550\.txt$/
	);
});

it("escapes the file name under a generator public path", () => {
	expect(new URL("./override.txt", import.meta.url).href).toMatch(
		/\/custom%20files\/override%2550\.txt$/
	);
});
