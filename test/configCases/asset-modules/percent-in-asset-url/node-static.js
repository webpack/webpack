import fs from "fs";

const asset = require("./asset.txt");
const custom = require("./override.txt");

it("reads the files through absolute Node public paths", () => {
	expect(asset).toMatch(/^\/.*\/asset%50\.txt$/);
	expect(custom).toMatch(/^\/.*\/override%50\.txt$/);
	expect(fs.readFileSync(asset, "utf8").trim()).toBe("asset content");
	expect(fs.readFileSync(custom, "utf8").trim()).toBe("override content");
});
