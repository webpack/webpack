import "./pure-nullish";
import "./pure-plugin-text";
import "./effect-nullish-left";
import "./effect-nullish-right";
import "./effect-or";
import "./chain-loader?kind=alias!./chain";
import "./chain-loader?kind=array!./chain-array";
import "./chain-loader?kind=negated!./chain";
import { calls } from "./values";

it("should convert only the value a template can hold", () => {
	expect(calls).toEqual(["converted", "converted", "converted"]);
	const names = __STATS__.modules
		.filter((m) => m.chunks.length > 0)
		.map((m) => m.name);
	expect(names).toContain("./effect-nullish-left.js");
	expect(names).not.toContain("./pure-nullish.js");
	expect(names).not.toContain("./pure-plugin-text.js");
});

it("should look through a long chain of constants", () => {
	const kept = __STATS__.modules.filter(
		(m) => m.chunks.length > 0 && m.name.includes("kind=")
	);
	expect(kept.map((m) => /kind=(\w+)/.exec(m.name)[1])).toEqual(["array"]);
});
