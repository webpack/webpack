const fs = require("fs");
const path = require("path");

const SHEBANG = "#!/usr/bin/env node";

const readShared = (name) => {
	const chunks = __STATS__.assetsByChunkName;
	expect(chunks[`${name}-a`]).toEqual(chunks[`${name}-b`]);
	return fs.readFileSync(path.join(__dirname, chunks[`${name}-a`][0]), "utf8");
};

const readBanner = (name) => {
	const source = readShared(name);
	return source.slice(0, source.indexOf("/******/")).trim().split("\n");
};

it("should add a shebang once and keep distinct footers", () => {
	const source = readShared("single");
	expect(readBanner("single")).toEqual([SHEBANG]);
	expect(source.match(/^console\.log\("single-[ab]"\);$/gm).sort()).toEqual([
		'console.log("single-a");',
		'console.log("single-b");'
	]);
});

it("should keep one shebang when several plugins add it", () => {
	expect(readBanner("instances")).toEqual([SHEBANG]);
});

it("should keep one shebang and the rest of each distinct banner", () => {
	const [first, ...rest] = readBanner("placeholder");
	expect(first).toBe(SHEBANG);
	expect(rest.sort()).toEqual(["// placeholder-a", "// placeholder-b"]);
});

it("should keep one of the shebangs when chunks ask for different ones", () => {
	const banner = readBanner("conflict");
	expect(banner).toHaveLength(1);
	expect(banner[0]).toMatch(/^#!\/usr\/bin\/env node --title=conflict-[ab]$/);
});

it("should keep a shebang above a banner added after it", () => {
	expect(readBanner("order")).toEqual([SHEBANG, "/*! license */"]);
});

it("should keep the same text as a header and a footer", () => {
	expect(readShared("repeat").match(/\/\* x \*\//g)).toHaveLength(2);
	expect(readBanner("repeat")).toEqual(["/* x */"]);
});
