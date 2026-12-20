const fs = require("fs");
const path = require("path");

it("should keep the entry chunk's record when an asset has the same name", () => {
	const url = new URL("./main.js", import.meta.url);
	expect(url.href).toMatch(/asset\.js$/);
	const manifest = JSON.parse(
		fs.readFileSync(path.join(__dirname, "manifest.json"), "utf-8")
	);

	expect(manifest.entrypoints.main.imports).toEqual(["main.js"]);
	expect(manifest.assets["main.js"]).toEqual({ file: "bundle0.js" });
	expect(manifest.assets["asset.js"]).toEqual({
		file: "asset.js",
		src: "main.js"
	});
});

it("should key an asset by an unused name when its own file is named like a chunk file", () => {
	const manifest = JSON.parse(
		fs.readFileSync(path.join(__dirname, "manifest.json"), "utf-8")
	);

	expect(manifest.assets["main.js"]).toEqual({ file: "bundle0.js" });
	expect(manifest.assets["main.js~1"]).toEqual({ file: "main.js~1" });
	expect(manifest.assets["main.js~2"]).toEqual({ file: "main.js" });
});
