import "./effect-default";
import "./effect-computed-key";
import "./effect-array";
import "./effect-nested";
import "./effect-array-rest";
import "./effect-second-declarator";
import "./effect-export";
import "./effect-for";
import "./pure";
import { calls } from "./state";

it("should run the calls a destructuring pattern makes", () => {
	expect(calls).toEqual([
		"default",
		"computed key",
		"array",
		"nested",
		"array rest",
		"second declarator",
		"export",
		"for"
	]);
});

it("should drop a module whose destructuring patterns call nothing", () => {
	const { modules } = __STATS__.children[__STATS_I__];
	const bundle = modules.find((m) => m.modules);
	const names = (bundle ? bundle.modules : modules.filter((m) => !m.orphan)).map(
		(m) => m.name
	);
	expect(names).toContain("./effect-default.js");
	expect(names).not.toContain("./pure.js");
});
