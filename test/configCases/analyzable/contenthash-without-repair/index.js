import fs from "fs";
import path from "path";

it("should bake the name with no repair pass behind it", async () => {
	const mod = await import("./lazy.js");
	expect(mod.default).toBe("lazy");
	const dir = __STATS__.outputPath;
	const entry = __STATS__.assets.find((asset) =>
		!asset.name.endsWith(".LICENSE.txt") && asset.name.startsWith("bundle0.")
	).name;
	const lazy = __STATS__.assets.find((asset) =>
		!asset.name.endsWith(".LICENSE.txt") && asset.name.startsWith("lazy_js.")
	).name;
	const source = fs.readFileSync(path.join(dir, entry), "utf8");

	// The minimizer renames the map, so find it by its first `id: () => import(` entry.
	const importMap = process.env.WEBPACK_TEST_MINIMIZE
		? /[\w$]=\{(?:"[^"]*"|[\w$]+):\(\)=>import\(/
		: /\bchunkImports = \{/;
	const start = source.search(importMap);

	expect(start).not.toBe(-1);
	// Read inside the map, so the name cannot be matched from anywhere else in the chunk.
	const region = source.slice(start, source.indexOf("}", start));

	expect(region).toContain(`"./${lazy}"`);
	// The minimizer mangles runtime names and folds these needles into literals.
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(source).not.toContain(`${"__webpack_require__"}.u(`);
	}
});
