import fs from "fs";
import path from "path";

it("should load a chunk whose filename uses a digest-suffixed content hash", async () => {
	const { default: value } = await import(
		/* webpackChunkName: "dynamic" */ "./dynamic.js"
	);

	expect(value).toBe(42);
});

it("should bake a hashed chunk name the deferred pass fills in", () => {
	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);
	// The minimizer renames the map, so find it by its first `id: () => import(` entry.
	const importMap = process.env.WEBPACK_TEST_MINIMIZE
		? /[\w$]=\{(?:"[^"]*"|[\w$]+):\(\)=>import\(/
		: /\bchunkImports = \{/;

	expect(bundle).toMatch(importMap);
	// No stand-in may reach the bundle, and what is baked has to be on disk.
	// The class keeps this pattern from matching its own source in the bundle.
	expect(bundle).not.toMatch(/@@webpackAnalyzable[C]hunk:/);
	const specifier = /import\((?:\/\*[^*]*\*\/\s*)?"([^"]+)"\)/.exec(
		bundle.slice(bundle.search(importMap))
	);

	expect(specifier).not.toBe(null);
	expect(fs.existsSync(path.join(__STATS__.outputPath, specifier[1]))).toBe(
		true
	);
});
