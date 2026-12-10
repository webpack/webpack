import fs from "fs";
import path from "path";

// Source of our own may spell a stand-in: one whose payload is not a chunk reference,
// one whose payload is not even readable.
const DECOYS = [
	"./@@webpackAnalyzableChunk:e30@@",
	"./@@webpackAnalyzableChunk:zzzz@@"
];

it("should load the chunk named after its css content hash", async () => {
	const lazy = await import("./lazy");
	expect(lazy.value).toBe("lazy");
});

it("should bake a specifier that is a file on disk", () => {
	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "main.mjs"),
		"utf8"
	);
	// The minimizer renames the map, so find it by its first `id: () => import(` entry.
	const importMap = process.env.WEBPACK_TEST_MINIMIZE
		? /[\w$]=\{(?:"[^"]*"|[\w$]+):\(\)=>import\(/
		: /\bchunkImports = \{/;

	expect(bundle).toMatch(importMap);
	const specifier = /import\((?:\/\*[^*]*\*\/\s*)?"([^"]+)"\)/.exec(
		bundle.slice(bundle.search(importMap))
	);

	expect(specifier).not.toBe(null);
	// A hash the probe never offered used to read back as `undefined` in both calls,
	// which made the name look constant and baked that word into the specifier.
	expect(specifier[1]).not.toContain("undefined");
	expect(fs.existsSync(path.join(__STATS__.outputPath, specifier[1]))).toBe(
		true
	);

	for (const decoy of DECOYS) {
		// The minimizer prints the escape back as the character it stands for.
		expect(bundle).toContain(
			process.env.WEBPACK_TEST_MINIMIZE
				? decoy
				: decoy.replace("@@webpack", "@\\u0040webpack")
		);
	}
});
