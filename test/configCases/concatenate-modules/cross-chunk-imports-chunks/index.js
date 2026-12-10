import "./effects.js";

it("should link modules that import modules linked in another chunk", async () => {
	const page1 = await import(/* webpackChunkName: "page-1" */ "./page-1.js");
	expect(globalThis.crossChunkChunksEffects).toEqual([
		"deep effect",
		"shared",
		"deep late",
		"page-1"
	]);
	expect(page1.run()).toEqual(["deep value", "deep effect", "./deep", "abc", "deep late"]);
	const page2 = await import(/* webpackChunkName: "page-2" */ "./page-2.js");
	expect(globalThis.crossChunkChunksEffects).toEqual([
		"deep effect",
		"shared",
		"deep late",
		"page-1",
		"page-2"
	]);
	expect(page2.run()).toEqual(["deep value", "deep effect", "./deep", "abc", "deep late"]);
});

if (__STATS_I__ !== 1) {
	it("should import the other chunk's scope natively", () => {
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
		// scopes that import each other would read unset bindings
		expect(reasons).toEqual({
			"./cycle-x/a.js": [
				"Cross-chunk imports bailout: linked chunks would import each other"
			],
			"./cycle-y/b.js": [
				"Cross-chunk imports bailout: linked chunks would import each other"
			]
		});
		const shared = fs.readFileSync(
			path.join(__dirname, `shared-${__STATS_I__}.chunk.mjs`),
			"utf-8"
		);
		expect(shared).toMatch(
			new RegExp(
				`import\\s*\\{[^}]+\\}\\s*from\\s*["'\`]\\./deep-${__STATS_I__}\\.chunk\\.mjs["'\`]`
			)
		);
		// a minimizer renames and reprints the init functions
		if (!process.env.WEBPACK_TEST_MINIMIZE) {
			expect(shared).toMatch(
				new RegExp(
					`^import \\{ .* \\} from "\\./deep-${__STATS_I__}\\.chunk\\.mjs";$`,
					"m"
				)
			);
			// uses-deep.js runs in an init function that calls deep's ones first
			expect(shared).toMatch(/^function uses_deep_init\(\w+\) \{$/m);
			expect(shared).toMatch(/^__webpack_linked_\w+\$__\(__webpack_require__\);$/m);
		}
	});
}
