const fs = require("fs");
const path = require("path");

it("should add a shebang once and keep distinct banners on a shared file", () => {
	const { hello, greet } = __STATS__.assetsByChunkName;
	expect(hello).toEqual(greet);
	const source = fs.readFileSync(path.join(__dirname, hello[0]), "utf8");
	expect(source.startsWith("#!/usr/bin/env node\n")).toBe(true);
	expect(source.match(/^#!/gm)).toHaveLength(1);
	expect(source).toContain("hello");
	expect(source).toContain("greet");
});
