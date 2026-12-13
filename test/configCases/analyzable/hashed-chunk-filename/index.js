import fs from "fs";
import path from "path";

it("should load the hashed chunk whichever form is emitted", async () => {
	const lazy = await import(/* webpackChunkName: "lazy" */ "./lazy");
	expect(lazy.value).toBe("lazy");
});

it("should bake a name that is really on disk", () => {
	const dir = __STATS__.children[0].outputPath;
	// The minimizer renames the map, so find it by its first `id: () => import(` entry.
	const importMap = process.env.WEBPACK_TEST_MINIMIZE
		? /[\w$]=\{(?:"[^"]*"|[\w$]+):\(\)=>import\(/
		: /\bchunkImports = \{/;
	const bundle = fs.readFileSync(
		path.join(dir, `bundle${__INDEX__}.mjs`),
		"utf8"
	);

	if (!__ANALYZABLE__) {
		expect(bundle).not.toMatch(importMap);
		return;
	}
	expect(bundle).toMatch(importMap);
	// No stand-in may reach the bundle, cached rebuild included.
	// The class keeps this pattern from matching its own source in the bundle.
	expect(bundle).not.toMatch(/@@webpackAnalyzable[C]hunk:/);

	// Anchored past the map so the pattern cannot match its own source below.
	const specifier = /import\((?:\/\*[^*]*\*\/\s*)?"([^"]+)"\)/.exec(
		bundle.slice(bundle.search(importMap))
	);

	expect(specifier).not.toBe(null);
	expect(fs.existsSync(path.join(dir, specifier[1]))).toBe(true);
});
