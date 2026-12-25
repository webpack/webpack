import { isDEV, isProd, nothing, zero } from "./env.js";
import * as env from "./env.js";
import { obj } from "./dynamic.js";
import { V as LIVE } from "./live.js";
import { V as DEAD_T } from "./dead_ternary.js";
import { V as DEAD_IF } from "./dead_if.js";
import { V as DEAD_NOT } from "./dead_not.js";
import { V as DEAD_AND } from "./dead_and.js";
import { V as DEAD_OR } from "./dead_or.js";
import { V as DEAD_QQ } from "./dead_qq.js";
import { V as DEAD_NESTED } from "./dead_nested.js";
import { V as LOGICAL_AND } from "./logical_esm.js?and";
import { V as LOGICAL_OR } from "./logical_esm.js?or";
import { V as LOGICAL_LIVE } from "./logical_esm.js?live";
import * as LOGICAL_NS from "./logical_esm.js?ns";
import { V as KEPT_A } from "./kept_a.js";
import { V as KEPT_B } from "./kept_b.js";

// True when the module factory for `id` was bundled (named module ids).
const hasModule = (id) => id in __webpack_modules__;

const inAnyChunk = (id) =>
	__STATS__.children[__STATS_I__].modules.some(
		(module) => module.name === id && module.chunks.length !== 0
	);

it("ternary: imported boolean gates the dead branch specifier", () => {
	const v = isDEV ? DEAD_T : LIVE;
	expect(v).toBe("LIVE_VALUE");
});

it("if-statement: imported boolean gates the dead branch specifier", () => {
	let v;
	if (isProd) {
		v = LIVE;
	} else {
		v = DEAD_IF;
	}
	expect(v).toBe("LIVE_VALUE");
});

it("negation gates the dead branch specifier", () => {
	const v = !isProd ? DEAD_NOT : LIVE;
	expect(v).toBe("LIVE_VALUE");
});

it("&& gates the dead branch specifier", () => {
	const v = isProd && isDEV ? DEAD_AND : LIVE;
	expect(v).toBe("LIVE_VALUE");
});

it("|| gates the dead branch specifier", () => {
	const v = isDEV || isProd ? LIVE : DEAD_OR;
	expect(v).toBe("LIVE_VALUE");
});

it("?? gates the dead branch specifier", () => {
	const v = (nothing ?? isProd) ? LIVE : DEAD_QQ;
	expect(v).toBe("LIVE_VALUE");
});

it("nested if: dead inner branch under an unknown outer branch drops its specifier", () => {
	let v = LIVE;
	if (obj.flag) {
		if (isDEV) {
			v = DEAD_NESTED;
		}
	}
	expect(v).toBe("LIVE_VALUE");
	expect(hasModule("./dead_nested.js")).toBe(false);
});

it("keeps both branches when the test is not statically known", () => {
	// obj.flag is not an inlinable primitive → neither branch can be proven dead
	const v = obj.flag ? KEPT_A : KEPT_B;
	expect(v.tag).toBe("B");
});

it("ternary: imported boolean gates the dead branch require()", () => {
	const v = isDEV
		? require("./dead_cjs_ternary.js")
		: require("./live_cjs.js");
	expect(v).toBe("LIVE_CJS");
	expect(hasModule("./dead_cjs_ternary.js")).toBe(false);
	expect(hasModule("./live_cjs.js")).toBe(true);
});

it("if-statement: imported boolean gates the dead branch require()", () => {
	let v;
	if (isProd) {
		v = require("./live_cjs.js");
	} else {
		v = require("./dead_cjs_if.js");
	}
	expect(v).toBe("LIVE_CJS");
	expect(hasModule("./dead_cjs_if.js")).toBe(false);
});

it("negation gates the dead branch require()", () => {
	const v = !isProd ? require("./dead_cjs_not.js") : require("./live_cjs.js");
	expect(v).toBe("LIVE_CJS");
	expect(hasModule("./dead_cjs_not.js")).toBe(false);
});

it("&& gates the dead branch require()", () => {
	const v =
		isProd && isDEV ? require("./dead_cjs_and.js") : require("./live_cjs.js");
	expect(v).toBe("LIVE_CJS");
	expect(hasModule("./dead_cjs_and.js")).toBe(false);
});

it("|| gates the dead branch require()", () => {
	const v =
		isDEV || isProd ? require("./live_cjs.js") : require("./dead_cjs_or.js");
	expect(v).toBe("LIVE_CJS");
	expect(hasModule("./dead_cjs_or.js")).toBe(false);
});

it("?? gates the dead branch require()", () => {
	const v =
		(nothing ?? isProd)
			? require("./live_cjs.js")
			: require("./dead_cjs_qq.js");
	expect(v).toBe("LIVE_CJS");
	expect(hasModule("./dead_cjs_qq.js")).toBe(false);
});

it("nested if: dead inner branch under an unknown outer branch drops its require()", () => {
	let v = require("./live_cjs.js");
	if (obj.flag) {
		if (isDEV) {
			v = require("./dead_cjs_nested_inner.js");
		}
	}
	expect(v).toBe("LIVE_CJS");
	expect(hasModule("./dead_cjs_nested_inner.js")).toBe(false);
});

it("nested if: unknown inner branch under a dead outer branch drops its require()", () => {
	let v = require("./live_cjs.js");
	if (isDEV) {
		if (obj.flag) {
			v = require("./dead_cjs_nested_outer.js");
		}
	}
	expect(v).toBe("LIVE_CJS");
	expect(hasModule("./dead_cjs_nested_outer.js")).toBe(false);
});

it("nested if: keeps require() under a live outer and unknown inner branch", () => {
	if (isProd) {
		if (obj.flag) {
			require("./kept_cjs_nested.js");
		}
	}
	expect(hasModule("./kept_cjs_nested.js")).toBe(true);
});

it("keeps require() in both branches when the test is not statically known", () => {
	const v = obj.flag ? require("./kept_cjs_a.js") : require("./kept_cjs_b.js");
	expect(v.tag).toBe("B");
	expect(hasModule("./kept_cjs_a.js")).toBe(true);
	expect(hasModule("./kept_cjs_b.js")).toBe(true);
});

it("ternary: imported boolean gates the dead branch require().prop", () => {
	const v = isDEV
		? require("./dead_cjs_full_ternary.js").value
		: require("./live_cjs_full.js").value;
	expect(v).toBe("LIVE_CJS_FULL");
	expect(hasModule("./dead_cjs_full_ternary.js")).toBe(false);
	expect(hasModule("./live_cjs_full.js")).toBe(true);
});

it("if-statement: imported boolean gates the dead branch require().prop", () => {
	let v;
	if (isProd) {
		v = require("./live_cjs_full.js").value;
	} else {
		v = require("./dead_cjs_full_if.js").value;
	}
	expect(v).toBe("LIVE_CJS_FULL");
	expect(hasModule("./dead_cjs_full_if.js")).toBe(false);
});

it("imported boolean gates the dead branch require().prop()", () => {
	const v = isDEV
		? require("./dead_cjs_full_call.js").get()
		: require("./live_cjs_full.js").get();
	expect(v).toBe("LIVE_CJS_FULL_CALL");
	expect(hasModule("./dead_cjs_full_call.js")).toBe(false);
});

it("nested if: dead inner branch under an unknown outer branch drops its require().prop", () => {
	let v = require("./live_cjs_full.js").value;
	if (obj.flag) {
		if (isDEV) {
			v = require("./dead_cjs_full_nested.js").value;
		}
	}
	expect(v).toBe("LIVE_CJS_FULL");
	expect(hasModule("./dead_cjs_full_nested.js")).toBe(false);
});

it("keeps require().prop when the test is not statically known", () => {
	const v = obj.flag ? require("./kept_cjs_full.js").value : "fallback";
	expect(v).toBe("fallback");
	expect(hasModule("./kept_cjs_full.js")).toBe(true);
});

it("ternary: imported boolean gates the dead branch import()", async () => {
	const ns = await (isDEV ? import("./dead_dyn.js") : import("./live_dyn.js"));
	expect(ns.V).toBe("LIVE_DYN");
	expect(hasModule("./live_dyn.js")).toBe(true);
	expect(hasModule("./dead_dyn.js")).toBe(false);
});

it("negation gates the dead branch import()", async () => {
	const ns = await (!isProd
		? import("./dead_dyn_not.js")
		: import("./live_dyn.js"));
	expect(ns.V).toBe("LIVE_DYN");
	expect(hasModule("./dead_dyn_not.js")).toBe(false);
});

it("&& gates the dead branch import()", async () => {
	const ns = await (isProd && isDEV
		? import("./dead_dyn_and.js")
		: import("./live_dyn.js"));
	expect(ns.V).toBe("LIVE_DYN");
	expect(hasModule("./dead_dyn_and.js")).toBe(false);
});

it("|| gates the dead branch import()", async () => {
	const ns = await (isDEV || isProd
		? import("./live_dyn.js")
		: import("./dead_dyn_or.js"));
	expect(ns.V).toBe("LIVE_DYN");
	expect(hasModule("./dead_dyn_or.js")).toBe(false);
});

it("?? gates the dead branch import()", async () => {
	const ns = await ((nothing ?? isProd)
		? import("./live_dyn.js")
		: import("./dead_dyn_qq.js"));
	expect(ns.V).toBe("LIVE_DYN");
	expect(hasModule("./dead_dyn_qq.js")).toBe(false);
});

it("nested if: dead inner branch under an unknown outer branch drops its import()", () => {
	if (obj.flag) {
		if (isDEV) {
			import("./dead_dyn_nested.js");
		}
	}
	expect(hasModule("./dead_dyn_nested.js")).toBe(false);
});

it("drops the provably-dead branch modules and keeps the rest", () => {
	const dead = [
		"./dead_ternary.js",
		"./dead_if.js",
		"./dead_not.js",
		"./dead_and.js",
		"./dead_or.js",
		"./dead_qq.js"
	];
	for (const id of dead) expect(hasModule(id)).toBe(false);
	expect(hasModule("./live.js")).toBe(true);
	expect(hasModule("./kept_a.js")).toBe(true);
	expect(hasModule("./kept_b.js")).toBe(true);
});

it("&& and || gate the right operand specifier", () => {
	expect(isDEV && LOGICAL_AND.query).toBe(false);
	expect(isDEV && LOGICAL_AND()).toBe(false);
	expect(isDEV && { LOGICAL_AND }).toBe(false);
	expect(isProd || LOGICAL_OR).toBe(true);
	expect(isDEV && LOGICAL_NS.V.query.length).toBe(false);
	expect(isDEV && LOGICAL_NS).toBe(false);
	expect(hasModule("./logical_esm.js?and")).toBe(false);
	expect(hasModule("./logical_esm.js?or")).toBe(false);
	expect(hasModule("./logical_esm.js?ns")).toBe(false);
});

it("&& and || keep a reachable right operand specifier", () => {
	expect((isProd && LOGICAL_LIVE).query).toBe("?live");
	expect((isDEV || LOGICAL_LIVE).query).toBe("?live");
	expect(hasModule("./logical_esm.js?live")).toBe(true);
});

it("&& and || gate the right operand require()", () => {
	expect(isDEV && require("./logical_cjs.js?and")).toBe(false);
	expect(isProd || require("./logical_cjs.js?or")).toBe(true);
	expect(isDEV && require("./logical_cjs.js?member").V).toBe(false);
	expect(isDEV && require("./logical_cjs.js?call").get()).toBe(false);
	expect(isDEV && new (require("./logical_cjs.js?new").V)()).toBe(false);
	for (const name of ["and", "or", "member", "call", "new"]) {
		expect(hasModule(`./logical_cjs.js?${name}`)).toBe(false);
	}
	expect((isProd && require("./logical_cjs.js?live")).V).toBe("?live");
	expect((isDEV || require("./logical_cjs.js?live-or")).V).toBe("?live-or");
});

it("&& and || gate the right operand import()", async () => {
	expect(isDEV && import("./logical_dyn.js?and")).toBe(false);
	expect(isProd || import("./logical_dyn.js?or")).toBe(true);
	expect(!isProd && import("./logical_dyn.js?not")).toBe(false);
	expect(env.isDEV && import("./logical_dyn.js?namespace")).toBe(false);
	expect(
		isDEV && (async () => (await import("./logical_dyn.js?function")).V)()
	).toBe(false);
	for (const name of ["and", "or", "not", "namespace", "function"]) {
		expect(inAnyChunk(`./logical_dyn.js?${name}`)).toBe(false);
	}
	expect(inAnyChunk("./logical_dyn.js?live")).toBe(true);
	expect((await (isProd && import("./logical_dyn.js?live"))).V).toBe("?live");
	expect((await (isDEV || import("./logical_dyn.js?live-or"))).V).toBe(
		"?live-or"
	);
});

it("one failing operand gates the rest of a chain with unknown operands", () => {
	const calls = [];
	const unknown = (value) => {
		calls.push(value);
		return value;
	};
	expect(isDEV && unknown(1) && import("./logical_dyn.js?and-first")).toBe(
		false
	);
	expect(unknown(2) && isDEV && import("./logical_dyn.js?and-last")).toBe(
		false
	);
	expect(isProd || unknown(3) || import("./logical_dyn.js?or-first")).toBe(
		true
	);
	expect(unknown(0) || isProd || import("./logical_dyn.js?or-last")).toBe(true);
	expect(unknown(4) && (isDEV && import("./logical_dyn.js?and-right"))).toBe(
		false
	);
	expect(calls).toEqual([2, 0, 4]);
	for (const name of [
		"and-first",
		"and-last",
		"or-first",
		"or-last",
		"and-right"
	]) {
		expect(inAnyChunk(`./logical_dyn.js?${name}`)).toBe(false);
	}
});

it("keeps a right operand an unknown operand can still reach", async () => {
	expect(
		(await ((isDEV || !obj.flag) && import("./logical_dyn.js?mixed-or"))).V
	).toBe("?mixed-or");
	expect(
		(await ((isProd && obj.flag) || import("./logical_dyn.js?mixed-and"))).V
	).toBe("?mixed-and");
	expect(
		(await ((obj.flag && isDEV) || import("./logical_dyn.js?dead-left"))).V
	).toBe("?dead-left");
});

it("combines with an enclosing test, ternary or guard", async () => {
	if (obj.flag || (isDEV && require("./logical_cjs.js?in-test"))) {
		throw new Error("unreachable");
	}
	const ternary = (isDEV && require("./logical_cjs.js?in-ternary"))
		? import("./logical_dyn.js?consequent")
		: isProd && import("./logical_dyn.js?alternate");
	expect((await ternary).V).toBe("?alternate");
	if (isDEV) {
		isProd && import("./logical_dyn.js?outer-dead");
	}
	if (!obj.flag) {
		isDEV && import("./logical_dyn.js?inner-dead");
	}
	expect(inAnyChunk("./logical_cjs.js?in-test")).toBe(false);
	expect(inAnyChunk("./logical_cjs.js?in-ternary")).toBe(false);
	expect(inAnyChunk("./logical_dyn.js?consequent")).toBe(false);
	expect(inAnyChunk("./logical_dyn.js?outer-dead")).toBe(false);
	expect(inAnyChunk("./logical_dyn.js?inner-dead")).toBe(false);
});

it("reads a comparison starting with an imported constant as unknown", async () => {
	expect(
		(await (zero === 0 && isProd && import("./logical_dyn.js?compared"))).V
	).toBe("?compared");
	let inIf;
	if (zero === 0 && isProd) inIf = import("./logical_dyn.js?compared-if");
	expect((await inIf).V).toBe("?compared-if");
});
