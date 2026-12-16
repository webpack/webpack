import { useA } from "./flag";
import { log as sideLog } from "./side";

it("should preserve side effects when a folded conditional is inside + or .concat()", async () => {
	let calls = 0;
	const bump = () => {
		calls++;
		return true;
	};

	const m1 = await import(((bump() || true) ? "./a" : "./b") + ".js");
	const m2 = await import("./" + ((bump() || true) ? "a.js" : "b.js"));
	const m3 = await import(((bump() || true) ? "./a" : "./b").concat(".js"));
	const m4 = await import("./a".concat((bump() || true) ? ".js" : ".mjs"));
	const m5 = await import(
		useA ? (((bump() || true) ? "./a" : "./b") + ".js") : "./c.js"
	);

	expect(calls).toBe(5);
	expect([m1.default, m2.default, m3.default, m4.default, m5.default]).toEqual([
		"a",
		"a",
		"a",
		"a",
		"a"
	]);
});

it("should not resolve dead branches inside a folded binary expression", async () => {
	let calls = 0;
	const bump = () => {
		calls++;
		return true;
	};

	const mod = await import(
		((bump() || true) ? "./a" : (require("./missing"), "./b")) + ".js"
	);
	expect(calls).toBe(1);
	expect(mod.default).toBe("a");
});

it("should walk and run nested dependencies inside a folded binary expression", async () => {
	sideLog.length = 0;
	const mod = await import(
		((require("./side").record() || true) ? "./a" : "./b") + ".js"
	);
	expect(sideLog).toEqual(["side"]);
	expect(mod.default).toBe("a");
});

it("should preserve side effects in eager, lazy-once, weak, .then() and ASI positions", async () => {
	let calls = 0;
	const bump = () => {
		calls++;
		return true;
	};

	const eagerMod = await import(
		/* webpackMode: "eager" */
		((bump() || true) ? "./a" : "./b") + ".js"
	);
	const lazyOnceMod = await import(
		/* webpackMode: "lazy-once" */
		useA ? (((bump() || true) ? "./a" : "./b") + ".js") : "./c.js"
	);
	const weakMod = await import(
		/* webpackMode: "weak" */
		((bump() || true) ? "./a" : "./b") + ".js"
	);
	const named = await import(((bump() || true) ? "./a" : "./b") + ".js").then(
		({ named }) => named
	);

	const noop = () => {};
	noop()
	const asiMod = await import(((bump() || true) ? "./a" : "./b") + ".js");

	expect(calls).toBe(5);
	expect(eagerMod.default).toBe("a");
	expect(lazyOnceMod.default).toBe("a");
	expect(weakMod.default).toBe("a");
	expect(named).toBe("a-named");
	expect(asiMod.default).toBe("a");
});
