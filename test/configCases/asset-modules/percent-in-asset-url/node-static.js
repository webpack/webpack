import asset from "./asset.txt";
import custom from "./override.txt";

it("escapes the file name under an absolute public path", () => {
	expect(asset).toBe("/static/asset%2550.txt");
});

it("escapes the file name under an absolute generator public path", () => {
	expect(custom).toBe("/custom%20files/override%2550.txt");
});
