import fs from "fs";
import path from "path";

const sourceUrl = new URL("./source.js", import.meta.url);

it("should emit source.js as an asset", () => {
    expect(sourceUrl).toBeInstanceOf(URL);
    expect(sourceUrl.href).toContain("source.js");

    const emittedFile = path.join(__STATS__.outputPath, "source.js");

    expect(fs.existsSync(emittedFile)).toBe(true);
});