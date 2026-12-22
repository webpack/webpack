import plugin from "./plugin.cjs";

it("should load a CommonJS module through a namespace barrel", () => {
	expect(plugin()).toBe("1.0");
});
