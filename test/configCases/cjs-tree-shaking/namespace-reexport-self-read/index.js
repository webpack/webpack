import plugin from "./plugin.cjs";

it("should finish when a CommonJS module reads itself through a namespace re-export", () => {
	expect(plugin()).toBe("1.0");
	expect(plugin.other).toBe("2.0");
});
