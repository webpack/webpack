import "./effects.js";

it("should bind the runtime before a linked module reads it", async () => {
	const page2 = await import(/* webpackChunkName: "page-2" */ "./page-2.js");
	// an effect after one that reads the runtime waits for it, so the order holds
	expect(globalThis.crossChunkRuntimeEffects).toEqual(["a ./", "b"]);
	expect(page2.run()).toEqual([
		"./asset.txt",
		"./other.txt",
		"plain"
	]);
	const page1 = await import(/* webpackChunkName: "page-1" */ "./page-1.js");
	expect(page1.run()).toEqual([
		"./asset.txt",
		"./",
		"string",
		2,
		"plain",
		"boolean"
	]);
	// page-1.js imports both effects too, and each still ran once
	expect(globalThis.crossChunkRuntimeEffects).toEqual(["a ./", "b"]);
});

if (__STATS_I__ !== 1) {
	it("should link the modules that read the runtime", () => {
		const fs = __non_webpack_require__("fs");
		const path = __non_webpack_require__("path");
		/** @type {Record<string, string[]>} */
		const reasons = {};
		for (const module of __STATS__.children[__STATS_I__].modules) {
			const bailouts = (module.optimizationBailout || []).filter((reason) =>
				reason.startsWith("Cross-chunk imports bailout: ")
			);
			if (bailouts.length > 0) reasons[module.name] = bailouts;
		}
		expect(reasons).toEqual({});
		const shared = fs.readFileSync(
			path.join(__dirname, `shared-${__STATS_I__}.chunk.mjs`),
			"utf-8"
		);
		// the init function receives the runtime from its importer
		const initFunctions = shared.match(
			/function ([\w$]+)\(\w+\)\s*\{\s*\1\s*=\s*\w+\s*=>\s*\{\s*\}/g
		);
		expect(initFunctions.length).toBeGreaterThanOrEqual(2);
		// a minimizer renames the runtime and the init functions
		if (!process.env.WEBPACK_TEST_MINIMIZE) {
			expect(shared).toMatch(/^var __webpack_require__;$/m);
			expect(shared).toMatch(/^function paths_init\(\w+\) \{$/m);
			expect(shared).toMatch(/^function uses_paths_init\(\w+\) \{$/m);
		}
		// a module that reads no runtime value stays evaluated at the chunk's load
		expect(shared).not.toMatch(/plain_init/);
	});
}
