import { dirname as aDirname, filename as aFilename } from "./a.js";
import { dirname as bDirname, filename as bFilename } from "./b.mjs";

// `a.js` (javascript/auto) and `b.mjs` (javascript/esm) are parsed by two
// different parsers in the same compilation.
it("should replace import.meta destructuring in .js and .mjs files in one build", () => {
    expect(aFilename).toMatch(/a\.js$/);
    expect(bFilename).toMatch(/b\.mjs$/);
    expect(typeof aDirname).toBe("string");
    expect(typeof bDirname).toBe("string");
});
