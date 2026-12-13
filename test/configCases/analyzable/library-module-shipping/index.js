import fs from "fs";
import path from "path";

// Exported, not used behind a flag: a reference nothing exports is shaken out, taking
// the chunk and the asset with it.
export const value = 42;
export const load = () => import(/* webpackChunkName: "lazy" */ "./lazy");
export const assetUrl = new URL("./asset.txt", import.meta.url).href;

const bundle = () =>
	fs.readFileSync(
		path.join(__STATS__.children[0].outputPath, `bundle${__INDEX__}.mjs`),
		"utf8"
	);

if (__ON_DISK__) {
	it("should load the chunk a module library names by a literal", async () => {
		const lazy = await load();

		expect(lazy.value).toBe("lazy");
	});
}

it("should bake a literal chunk specifier into a module library", () => {
	const source = bundle();
	// The minimizer renames the map, so find it by its first `id: () => import(` entry.
	const importMap = process.env.WEBPACK_TEST_MINIMIZE
		? /[\w$]=\{(?:"[^"]*"|[\w$]+):\(\)=>import\(/
		: /\bchunkImports = \{/;

	expect(source).toMatch(/export\s*\{/);
	expect(source).toMatch(importMap);

	// A chunk `import()` needs no `import.meta`, so it bakes even where the module
	// body is wrapped for the eval devtool — quoted with escapes there, plain here.
	const specifier = /import\((?:\/\*[^*]*\*\/\s*)?\\?"([^"\\]+)\\?"\)/.exec(
		source.slice(source.search(importMap))
	);

	expect(specifier).not.toBe(null);
	if (__ON_DISK__) {
		expect(
			fs.existsSync(path.join(__STATS__.children[0].outputPath, specifier[1]))
		).toBe(true);
	} else {
		// The public path carries the compilation hash, so the deferred pass filled it
		// in rather than leaving a stand-in behind.
		expect(specifier[1]).toMatch(
			/^https:\/\/cdn\.example\.invalid\/[\da-f]+\/2-lazy\.mjs$/
		);
	}
});

it("should bake an asset url only where import.meta survives", () => {
	const source = bundle();
	// The class keeps this pattern from matching its own source in the bundle.
	const evalCall = /\beval[(]/;
	const baseUri = `${"__webpack_require__"}.b`;

	if (__URL_FORMS_BAKE__) {
		expect(source).not.toMatch(evalCall);
		// The minimizer may requote the specifier.
		expect(source).toMatch(
			/new URL\((?:\/\*[^*]*\*\/\s*)?["'`][^"'`]*asset\.txt["'`]/
		);
		// The minimizer mangles the name and folds this needle into a literal.
		if (!process.env.WEBPACK_TEST_MINIMIZE) {
			expect(source).not.toContain(baseUri);
		}
	} else {
		// `import.meta` does not parse inside an eval wrapper, so the url is built
		// against the base uri the runtime holds instead of being spelled here.
		expect(source).toMatch(evalCall);
		expect(source).toContain(baseUri);
		expect(source).not.toMatch(/new URL\((?:\/\*[^*]*\*\/\s*)?\\?"[^"]*asset\.txt/);
	}
});
