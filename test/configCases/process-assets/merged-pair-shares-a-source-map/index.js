const fs = require("fs");

it("should let the source maps of assets that came out the same share a name", () => {
	const files = fs.readdirSync(__dirname).sort();
	// a local function, so a minimizer can't fold a hash into the bundle,
	// where the real content hash would rewrite it
	const repeat = (text, count) => text.repeat(count);
	const c = repeat("c", 8);
	expect(files.filter((name) => name.endsWith(".js.map"))).toEqual([`${c}.js.map`]);
	expect(files.some((name) => name.startsWith(repeat("a", 8)))).toBe(false);
});
