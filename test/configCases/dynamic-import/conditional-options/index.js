import { isDEV } from "./env.js";
const bareEn = require("./en.json");
const bareFr = require("./fr.json");

import en from "./en.json" with { type: "json" };
import fr from "./fr.json" with { type: "json" };

it("loads both conditional branches with static import attributes", async () => {
	expect(en.attribute).toBe(true);
	expect(fr.attribute).toBe(true);
	const load = french => import(french ? "./fr.json" : "./en.json", {
		with: { type: "json" }
	});
	expect((await load(false)).default).toEqual(en);
	expect((await load(true)).default).toEqual(fr);
});

it("loads folded logical and nested requests with an empty options object", async () => {
	const load = french => import(true && (french ? "./fr.json" : "./en.json"), {});
	const nested = language => import(language === "fr" ? "./fr.json" :
		language === "en" ? "./en.json" : "./fr.json", {});
	expect((await load(false)).default).toEqual(bareEn);
	expect((await load(true)).default).toEqual(bareFr);
	expect((await nested("fr")).default).toEqual(bareFr);
	expect((await nested("en")).default).toEqual(bareEn);
	expect((await nested("other")).default).toEqual(bareFr);
});

it("evaluates runtime options once after the condition", async () => {
	const trace = [];
	const condition = french => {
		trace.push("condition");
		return french;
	};
	const load = french => import(condition(french) ? "./fr.json" : "./en.json", {
		with: { type: "json" }, extra: trace.push("options")
	});
	expect((await load(false)).default).toEqual(en);
	expect(trace).toEqual(["condition", "options"]);
	trace.length = 0;
	expect((await load(true)).default).toEqual(fr);
	expect(trace).toEqual(["condition", "options"]);
});

it("rejects invalid options for either conditional branch", async () => {
	const load = french => import(french ? "./fr.json" : "./en.json", null);
	await expect(load(false)).rejects.toBeInstanceOf(TypeError);
	await expect(load(true)).rejects.toBeInstanceOf(TypeError);
});


it("keeps dependencies in a parenthesized options sequence", async () => {
	const trace = [];
	const load = french => import(french ? "./fr.json" : "./en.json",
		(trace.push("options"), require("./options.js")));
	expect((await load(false)).default).toEqual(bareEn);
	expect((await load(true)).default).toEqual(bareFr);
	expect(trace).toEqual(["options", "options"]);
});

it("keeps a condition that folds to one request with side effects", async () => {
	const trace = [];
	const condition = () => { trace.push("condition"); return false; };
	const result = await import((condition() || true) ? "./en.json" : "./fr.json", {
		with: { type: "json" }, extra: trace.push("options")
	});
	expect(result.default).toEqual(en);
	expect(trace).toEqual(["condition", "options"]);
});


it("keeps runtime options balanced in a dead conditional import", async () => {
	const load = french => isDEV
		? import(french ? "./fr.json" : "./en.json", { unused: require("./options.js") })
		: import("./en.json");
	expect((await load(false)).default).toEqual(bareEn);
	expect((await load(true)).default).toEqual(bareEn);
});
