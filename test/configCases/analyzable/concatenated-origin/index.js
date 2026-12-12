import fs from "fs";
import path from "path";

const read = (name) =>
	fs.readFileSync(path.join(__STATS__.outputPath, name), "utf8");
// The minimizer renames the map, so find it by its first `id: () => import(` entry.
const importMap = process.env.WEBPACK_TEST_MINIMIZE
	? /[\w$]=\{(?:"[^"]*"|[\w$]+):\(\)=>import\(/
	: /\bchunkImports = \{/;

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

it("should keep the runtime form when the absorbed module reassigns the public path", () => {
	expect(read("overriding.mjs")).not.toMatch(importMap);
});

it("should load a chunk through the baked specifier", async () => {
	const { value } = await import("./plain-lazy");

	expect(value).toBe("plain-lazy");
});
