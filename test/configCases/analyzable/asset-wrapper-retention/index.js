import fs from "fs";
import path from "path";
import { url } from "./url-only";

const stats = __STATS__.children[__INDEX__];
const bundle = () =>
	fs.readFileSync(path.join(stats.outputPath, `bundle${__INDEX__}.mjs`), "utf8");
// The wrapper reads the runtime public path, or bakes the url where analyzable output
// can. Patterns rather than needles: the minimizer renames the module parameters and
// would fold a needle into a literal that matches itself.
const runtimeWrapper = /[\w$]\.exports\s*=\s*[\w$]+\.p\s*\+/;
const bakedWrapper = /[\w$]\.exports\s*=\s*new URL\(/;
const hasWrapper = () =>
	runtimeWrapper.test(bundle()) || bakedWrapper.test(bundle());

it("should point at the asset whatever the module exposes", () => {
	expect(String(url).endsWith("/asset.txt")).toBe(true);
});

if (__WRAPPER__) {
	it("should keep the wrapper while something still reads it", () => {
		expect(hasWrapper()).toBe(true);
	});
} else {
	it("should drop the wrapper no one reads", () => {
		expect(hasWrapper()).toBe(false);
	});
}

if (__INLINE__) {
	it("should concatenate the runtime public path at the call site", () => {
		// An `eval` devtool escapes the quotes inside its JSON string.
		expect(bundle()).toMatch(/[\w$]\.p\s*\+\s*\\?["'`]asset\.txt\\?["'`]/);
	});
}
