import fs from "fs";
import path from "path";
import asset from "./asset.txt";

it("exports the name of the file on disk", () => {
	expect(asset).toBe("asset%50.txt");
	expect(fs.readFileSync(path.join(__dirname, asset), "utf8").trim()).toBe(
		"asset content"
	);
});
