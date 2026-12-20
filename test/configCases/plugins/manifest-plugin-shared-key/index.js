import fs from "fs";
import path from "path";

it("should keep every asset whose hash-free key is shared", () => {
	const manifest = JSON.parse(
		fs.readFileSync(path.resolve(__dirname, MANIFEST), "utf-8")
	);
	const maps = Object.keys(manifest.assets).filter(
		(key) => key.endsWith(".map") && key !== `${NAME}.map`
	);

	expect(maps).toHaveLength(2);
	for (const key of maps) {
		expect(manifest.assets[key]).toEqual({ file: key });
	}
	expect(maps.sort()).toEqual(
		[manifest.assets["main.js"].file, manifest.assets["other.js"].file]
			.map((file) => `${file}.map`)
			.sort()
	);
});

it("should keep the key of an asset named like a chunk file without its hash", () => {
	const manifest = JSON.parse(
		fs.readFileSync(path.resolve(__dirname, MANIFEST), "utf-8")
	);

	expect(manifest.assets[NAME]).toEqual({ file: NAME });
	expect(manifest.assets[`${NAME}.map`]).toEqual({ file: `${NAME}.map` });
});
