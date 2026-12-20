__webpack_public_path__ = "./";

const fs = require("fs");
const path = require("path");
const asset = require("./asset.txt");

it("reads the file after overriding the public path", () => {
	expect(asset).toBe("./asset%50.txt");
	expect(fs.readFileSync(path.join(__dirname, asset), "utf8").trim()).toBe(
		"asset content"
	);
});
