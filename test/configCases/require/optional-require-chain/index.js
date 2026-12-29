it("should keep an optional member after require()", () => {
	expect(require("./without-config.json").config?.port ?? 3000).toBe(3000);
	expect(require("./with-config.json").config?.port ?? 3000).toBe(8080);
	expect(require("./without-config.json").config?.server?.port ?? 3000).toBe(3000);
	expect(require("./with-config.json").config?.server?.port ?? 3000).toBe(9000);
	expect(require("./without-config.json").config?.["port"] ?? 3000).toBe(3000);
	expect(module.require("./without-config.json").config?.port ?? 3000).toBe(3000);
	expect((require("./without-config.json").config)?.port ?? 3000).toBe(3000);
});

it("should keep an optional member directly after require()", () => {
	expect(require("./null")?.config.port ?? 3000).toBe(3000);
	expect(require("./null")?.getPort() ?? 3000).toBe(3000);
	expect(require("./with-config.json")?.config.port).toBe(8080);
});

it("should keep an optional call and its receiver after require()", () => {
	expect(require("./without-config.json").config?.getPort?.() ?? 3000).toBe(3000);
	expect(require("./with-method").config?.getPort?.()).toBe(8080);
	expect(require("./with-method").config?.getPort()).toBe(8080);
	expect(require("./with-method").config.getPort?.()).toBe(8080);
	expect(require("./with-method").config.missing?.()).toBe(undefined);
});

it("should walk the arguments of a call after an optional member", () => {
	expect(require("./with-method").config?.add(require("./with-config.json").config?.port)).toBe(16160);
	let evaluations = 0;
	expect(require("./without-config.json").config?.add(evaluations++)).toBe(undefined);
	expect(evaluations).toBe(0);
});

it("should keep an optional member of an ES module", () => {
	expect(require("./esm").config?.port).toBe(8080);
	expect(require("./esm").nothing?.port).toBe(undefined);
	expect(require("./esm").nothing?.getPort()).toBe(undefined);
});

it("should still reference only the members before the optional one", () => {
	const { modules } = __STATS__.children[__STATS_I__];
	const { usedExports } = modules.find((m) => m.name.endsWith("esm.js"));

	// development doesn't track used exports
	expect(usedExports).toEqual(
		process.env.NODE_ENV === "production" ? ["config", "nothing"] : null
	);
});
