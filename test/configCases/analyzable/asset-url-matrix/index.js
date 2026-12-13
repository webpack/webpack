import fs from "fs";
import path from "path";

// Referenced so both chunks exist; the baked specifier is what is under test.
const flat = () => import(/* webpackChunkName: "flat" */ "./flat");
const deep = () => import(/* webpackChunkName: "nested/deep" */ "./deep");
// The entry is loaded by the host rather than through the public path, so this one
// spells it where a chunk webpack loaded is already inside it.
export const own = new URL("./asset.txt", import.meta.url);

const stats = __STATS__.children[__INDEX__];
// The minimizer drops the marker comment and may requote the specifier.
const baked = process.env.WEBPACK_TEST_MINIMIZE
	? /new URL\(["'`]([^"'`]+)["'`],\s*import\.meta\.url\)/
	: /asset import \*\/ "([^"]+)"/;
const read = (...parts) =>
	fs
		.readFileSync(path.join(stats.outputPath, ...parts), "utf8")
		.match(baked)[1];
const specifier = (name) => read(__DIR__, name);

it("should keep both chunks referenced", () => {
	expect(typeof flat).toBe("function");
	expect(typeof deep).toBe("function");
});

it("should bake what each depth needs", () => {
	expect(specifier("flat.mjs")).toBe(__ROOT__);
	expect(specifier("nested/deep.mjs")).toBe(__DEEP__);
});

it("should spell the public path in the chunk the host loads", () => {
	expect(read(`bundle${__INDEX__}.mjs`)).toBe(__OWN__);
});
