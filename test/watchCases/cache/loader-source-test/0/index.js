import value from "./value";

it("should restore and invalidate the loader source condition across compilers", () => {
	expect(value).toBe(WATCH_STEP === "2" ? "__VALUE__" : "filtered");
	if (WATCH_STEP === "1") {
		for (const child of STATS_JSON.children) {
			expect(child.modules.find((module) => module.name === "./value.js").built).toBe(false);
		}
	}
});
