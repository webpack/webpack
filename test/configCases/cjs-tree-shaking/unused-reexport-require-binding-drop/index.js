import { used, part, partA, ignored } from "./lib.cjs";

const libSource = () => String(__webpack_modules__["./lib.cjs"]);

it("drops a side-effect-free module whose require binding is only re-exported unused", () => {
	expect(used).toBe("used");
	expect("./sef.cjs" in __webpack_modules__).toBe(false);
	const src = libSource();
	expect(src).not.toMatch(/sef\.cjs/);
	// a minimizer drops the comments and the unused values
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(src).toMatch(/const sef = 0;/);
		expect((src.match(/\/\* unused reexport \*\/ 0;/g) || []).length).toBe(4);
	}
});

it("keeps only the exports read through a re-exported require binding", () => {
	expect(partA).toBe("a");
	expect(part.b).toBe("b");
	expect(part.usedExports).toEqual(["a", "b", "usedExports"]);
	expect(String(__webpack_modules__["./part.cjs"])).not.toMatch(/\.c\s*=/);
});

it("keeps the side effects of a module whose require binding is re-exported unused", () => {
	expect(global.__cjs_binding_effect_ran).toBe(true);
	delete global.__cjs_binding_effect_ran;
	const src = String(__webpack_modules__["./effect.cjs"]);
	expect(src).not.toMatch(/\.value\s*=/);
	expect(libSource()).not.toMatch(/\.effect\s*=/);
	// a minimizer drops the unused assignment
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(src).toMatch(/__webpack_unused_export__ = \[\];/);
	}
});

it("leaves a `webpackIgnore` require binding to the runtime require", () => {
	expect(typeof ignored.join).toBe("function");
	expect(libSource()).toMatch(/\.ignored\s*=/);
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(libSource()).toMatch(/exports\.ignored = ignored;/);
	}
});
