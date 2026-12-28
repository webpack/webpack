const a = require("./mod.js?1");
const b = require("./mod.js?2");

it("should fill in the devtoolNamespace placeholders of the fallback source names", () => {
    const fs = require("fs");
    const map = JSON.parse(fs.readFileSync(`${__filename}.map`, "utf-8"));
    const sources = map.sources.filter((source) => source.includes("/mod.js"));

    expect(a).toBe(1);
    expect(b).toBe(1);
    expect(sources).toHaveLength(2);
    for (const source of sources) {
        expect(source).toContain("webpack://library-main/./mod.js");
    }
});
