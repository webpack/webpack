it("should preserve optional property access after require()", () => {
	expect(require("./without-config.json").config?.port ?? 3000).toBe(3000);
	expect(require("./with-config.json").config?.port ?? 3000).toBe(8080);
	expect(require("./without-config.json").config?.server?.port ?? 3000).toBe(3000);
	expect(require("./with-config.json").config?.server?.port ?? 3000).toBe(9000);
	expect(require("./without-config.json").config?.["port"] ?? 3000).toBe(3000);
	expect(module.require("./without-config.json").config?.port ?? 3000).toBe(3000);
});

it("should preserve optional calls and their receiver after require()", () => {
	expect(require("./without-config.json").config?.getPort?.() ?? 3000).toBe(3000);
	expect(require("./with-method").config?.getPort?.()).toBe(8080);
	expect(require("./with-method").config.getPort?.()).toBe(8080);
});
