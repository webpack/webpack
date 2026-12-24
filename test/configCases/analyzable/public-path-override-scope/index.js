import fs from "fs";
import path from "path";

const read = (name) =>
	fs.readFileSync(path.join(__STATS__.outputPath, name), "utf8");
const importMap = /\bchunkImports = \{/;

it("should bake the reassigned value in the entry that reassigns it", () => {
	const code = read("overriding.mjs");

	expect(code).toMatch(importMap);
	expect(code).toMatch(
		/import\((?:\/\*[^*]*\*\/\s*)?"\/from-runtime\/overriding-lazy_js\.mjs"\)/
	);
});

it("should bake the configured path in an entry that does not", () => {
	expect(read("plain.mjs")).toMatch(importMap);
	expect(read("plain.mjs")).toMatch(/import\((?:\/\*[^*]*\*\/\s*)?"\.\/plain-lazy_js\.mjs"\)/);
});
