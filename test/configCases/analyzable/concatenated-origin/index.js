import fs from "fs";
import path from "path";

const read = (name) =>
	fs.readFileSync(path.join(__STATS__.outputPath, name), "utf8");
const importMap = /\bchunkImports = \{/;

it("should bake a literal when concatenation absorbed the consuming module", () => {
	const code = read("plain.mjs");

	// The chunk graph places the `ConcatenatedModule`, not `plain.js` inside it, so the
	// output depth this literal is relative to has to be read off the former.
	expect(code).toMatch(importMap);
	expect(code).toMatch(
		/import\((?:\/\*[^*]*\*\/\s*)?"\.\/plain-lazy_js\.mjs"\)/
	);
	expect(fs.existsSync(path.join(__STATS__.outputPath, "plain-lazy_js.mjs"))).toBe(
		true
	);
});

it("should bake what the absorbed module reassigns the public path to", () => {
	const code = read("overriding.mjs");

	// The reassignment is attributed to the `ConcatenatedModule` that absorbed it, so
	// it reaches this entry's runtime and no other.
	expect(code).toMatch(importMap);
	expect(code).toMatch(
		/import\((?:\/\*[^*]*\*\/\s*)?"\/from-runtime\/overriding-lazy_js\.mjs"\)/
	);
});

it("should load a chunk through the baked specifier", async () => {
	const { value } = await import("./plain-lazy");

	expect(value).toBe("plain-lazy");
});
