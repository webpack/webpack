import fs from "fs";
import path from "path";

const PRELOAD =
	/<link rel=["']?preload["']? as=["']?fetch["']? href=["']?asset%2550\.txt["']?>/;

it("should escape the file name of a preloaded asset url in a page", () => {
	const emitted = fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8");
	expect(emitted).toMatch(PRELOAD);
	expect(
		fs.readFileSync(path.resolve(__dirname, "asset%50.txt"), "utf-8").trim()
	).toBe("asset content");
});
