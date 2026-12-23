import "./effect-default";
import "./effect-computed-key";
import "./effect-array";
import "./effect-nested";
import "./effect-array-rest";
import "./effect-second-declarator";
import "./effect-export";
import "./effect-for";
import "./effect-getter";
import "./effect-getter-literal";
import "./effect-getter-nested";
import "./effect-getter-rest";
import "./effect-iterator";
import "./effect-switch-case";
import "./effect-shadowed";
import "./effect-defer";
import "./effect-template";
import "./effect-template-computed";
import "./effect-array-literal";
import "./effect-global-computed-key";
import "./effect-renamed";
import "./effect-template-import";
import "./effect-template-array";
import "./effect-template-sequence";
import "./effect-template-member";
import "./effect-template-class";
import "./pure";
import { calls } from "./state";

it("should run what destructuring and switch cases evaluate", () => {
	expect(calls).toEqual([
		"default",
		"computed key",
		"array",
		"nested",
		"array rest",
		"second declarator",
		"export",
		"for",
		"getter",
		"literal getter",
		"getter",
		"getter",
		"iterator",
		"switch case",
		"getter",
		"getter",
		"getter",
		"getter",
		"deferred member",
		"deferred pattern",
		"template",
		"computed template",
		"array literal",
		"global computed key",
		"renamed",
		"converted",
		"converted",
		"converted",
		"getter",
		"class template"
	]);
});

it("should keep a module that throws while evaluating", async () => {
	await expect(
		import(/* webpackMode: "eager" */ "./import-throws-null")
	).rejects.toThrow(TypeError);
	await expect(
		import(/* webpackMode: "eager" */ "./import-throws-in")
	).rejects.toThrow(TypeError);
	await expect(
		import(/* webpackMode: "eager" */ "./import-throws-early")
	).rejects.toThrow(ReferenceError);
	await expect(
		import(/* webpackMode: "eager" */ "./import-throws-refused")
	).rejects.toThrow(TypeError);
	await expect(
		import(/* webpackMode: "eager" */ "./import-throws-refused-pattern")
	).rejects.toThrow(TypeError);
	await expect(
		import(/* webpackMode: "eager" */ "./import-throws-own-key")
	).rejects.toThrow(ReferenceError);
	await expect(
		import(/* webpackMode: "eager" */ "./import-throws-unnamed-class")
	).rejects.toThrow(ReferenceError);
	await expect(
		import(/* webpackMode: "eager" */ "./import-throws-symbol")
	).rejects.toThrow(TypeError);
	await expect(
		import(/* webpackMode: "eager" */ "./import-throws-extends")
	).rejects.toThrow(TypeError);
	await expect(
		import(/* webpackMode: "eager" */ "./import-throws-read-early")
	).rejects.toThrow(ReferenceError);
	await expect(
		import(/* webpackMode: "eager" */ "./import-throws-typeof-early")
	).rejects.toThrow(ReferenceError);
	await expect(
		import(/* webpackMode: "eager" */ "./import-throws-class-early")
	).rejects.toThrow(ReferenceError);
});

it("should drop a module that evaluates nothing with an effect", () => {
	const { modules } = __STATS__.children[__STATS_I__];
	const bundle = modules.find((m) => m.modules && m.name.includes("index.js"));
	const names = [...modules, ...(bundle ? bundle.modules : [])]
		.filter((m) => !m.orphan)
		.map((m) => m.name);
	expect(names).toContain("./effect-default.js");
	expect(names).not.toContain("./pure.js");
});
