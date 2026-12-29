"use strict";

it("should preserve optional chaining on JSON requires", () => {
	expect(require("./pkg-missing.json").config?.port ?? 3000).toBe(3000);
	expect(require("./pkg-null.json").config?.port ?? 3000).toBe(3000);
	expect(require("./pkg-present.json").config?.port ?? 3000).toBe(8080);
	expect(require("./pkg-missing.json")?.config?.port ?? 3000).toBe(3000);
	expect(require("./pkg-present.json")?.config?.port ?? 3000).toBe(8080);
	expect(module.require("./pkg-missing.json").config?.port ?? 3000).toBe(3000);
	expect(module.require("./pkg-present.json").config?.port ?? 3000).toBe(8080);

	const pkgMissing = require("./pkg-missing.json");
	expect(pkgMissing.config?.port ?? 3000).toBe(3000);
	const pkgPresent = require("./pkg-present.json");
	expect(pkgPresent.config?.port ?? 3000).toBe(8080);
});

it("should preserve optional chaining on CommonJS requires", () => {
	const key = "b";
	expect(require("./cjs-mod.cjs").a?.b?.c).toBe("abc");
	expect(require("./cjs-mod.cjs").a?.b.c).toBe("abc");
	expect(require("./cjs-mod.cjs").missing?.b?.c).toBeUndefined();
	expect(require("./cjs-mod.cjs").missing?.b.c).toBeUndefined();
	expect(require("./cjs-mod.cjs").undef?.b?.c).toBeUndefined();
	expect(require("./cjs-mod.cjs").nil?.b?.c).toBeUndefined();
	expect(require("./cjs-mod.cjs").empty.b?.c).toBeUndefined();
	expect(require("./cjs-null.cjs")?.a?.b).toBeUndefined();
	expect(require("./cjs-mod.cjs")?.a?.b?.c).toBe("abc");

	expect(require("./cjs-mod.cjs").a?.[key]?.c).toBe("abc");
	expect(require("./cjs-mod.cjs").missing?.[key]).toBeUndefined();
	expect(require("./cjs-mod.cjs").a?.["b"]?.["c"]).toBe("abc");
	expect(require("./cjs-mod.cjs").missing?.["b"]).toBeUndefined();
	expect(require("./cjs-mod.cjs").a?.[`b`]?.[`c`]).toBe("abc");
	expect(require("./cjs-mod.cjs").missing?.[`b`]).toBeUndefined();
});

it("should preserve optional calls, arguments, short-circuiting and receiver", () => {
	let evaluations = 0;
	const sideEffect = () => {
		evaluations++;
		return "!";
	};

	expect(require("./cjs-mod.cjs").a?.method(require("./arg.cjs"))).toBe(
		"obj-a!"
	);
	expect(require("./cjs-mod.cjs").a.method?.("?")).toBe("obj-a?");
	expect(require("./cjs-mod.cjs").missing?.method(sideEffect())).toBeUndefined();
	expect(require("./cjs-mod.cjs").empty.method?.(sideEffect())).toBeUndefined();
	expect(require("./cjs-mod.cjs")?.topMethod(require("./arg.cjs"))).toBe(
		"top!"
	);
	expect(require("./cjs-mod.cjs").topMethod?.("?")).toBe("top?");
	expect(require("./cjs-null.cjs")?.topMethod(sideEffect())).toBeUndefined();
	expect(module.require("./cjs-mod.cjs").a?.method("!")).toBe("obj-a!");
	expect(
		module.require("./cjs-mod.cjs").missing?.method(sideEffect())
	).toBeUndefined();

	expect((require("./cjs-mod.cjs").a?.method)("!")).toBe("obj-a!");
	expect(() => (require("./cjs-mod.cjs").missing?.method)()).toThrow(TypeError);
	expect((require("./cjs-mod.cjs").a?.method)?.("?")).toBe("obj-a?");
	expect(
		(require("./cjs-mod.cjs").missing?.method)?.(sideEffect())
	).toBeUndefined();
	expect(evaluations).toBe(0);
});

it("should preserve optional chaining when requiring ESM modules", () => {
	expect(require("./esm-mod.mjs").a?.b).toBe("esm-ab");
	expect(require("./esm-mod.mjs").missing?.b).toBeUndefined();
	expect(require("./esm-mod.mjs").nil?.b).toBeUndefined();
	expect(require("./esm-mod.mjs").a?.method("!")).toBe("esm-a!");
	expect(require("./esm-mod.mjs")?.a?.b).toBe("esm-ab");
	expect(require("./esm-module-exports.mjs").present?.nested).toBe("esm-me");
	expect(require("./esm-module-exports.mjs").missing?.nested).toBeUndefined();
	expect(
		require("./esm-module-exports-null.mjs")?.present?.nested
	).toBeUndefined();
});

it("should preserve optional chaining with tree-shaking and module concatenation", () => {
	const { readConcatenated } = require("./concatenated.js");
	expect(readConcatenated()).toEqual({
		missingJson: 3000,
		presentJson: 8080,
		cjsPresent: "abc",
		cjsMissing: undefined,
		cjsCall: "obj-a!",
		cjsCallMissing: undefined,
		cjsOptionalRoot: undefined,
		esmPresent: "esm-ab",
		esmMissing: undefined,
		esmCall: "esm-a!",
		esmModuleExports: "esm-me",
		esmModuleExportsMissing: undefined,
		esmModuleExportsNull: undefined
	});
});
