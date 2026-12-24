import fs from "fs";
import path from "path";

const read = (name) =>
	fs.readFileSync(path.join(__STATS__.outputPath, name), "utf8");
const importMap = /\bchunkImports = \{/;

it("should keep the runtime form when two modules assign different values", () => {
	expect(read("disagreeing.mjs")).not.toMatch(importMap);
});

it("should keep the runtime form when one module assigns twice", () => {
	expect(read("twice.mjs")).not.toMatch(importMap);
});

it("should keep the runtime form when a branch may never assign", () => {
	expect(read("branching.mjs")).not.toMatch(importMap);
});
