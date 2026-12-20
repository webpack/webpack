import { createRequire } from "module";
import { useA } from "./flag";

it("should not resolve requests in a branch a constant test removes", () => {
	expect(
		require(true ? (useA ? "./a" : "./b") : require("./missing") ? "./c" : "./d")
	).toBe("a");
	expect(
		typeof require.resolve(
			true ? (useA ? "./a" : "./b") : require("./missing") ? "./c" : "./d"
		)
	).not.toBe("undefined");
});

it("should keep the side effects of a test a branch folds", () => {
	let calls = 0;
	const bump = () => {
		calls++;
		return 0;
	};
	expect(require(!useA ? "./c" : (bump() || true) ? "./a" : "./b")).toBe("a");
	expect(calls).toBe(1);
});

it("should evaluate a condition a logical expression wraps", () => {
	expect(require(true && (useA ? "./a" : "./b"))).toBe("a");
});

it("should keep the side effects of a request a string operation folds", async () => {
	let calls = 0;
	const bump = () => {
		calls++;
		return true;
	};
	expect(require(((bump() || true) ? "./a" : "./b") + "")).toBe("a");
	expect(require("./" + ((bump() || true) ? "a" : "b"))).toBe("a");
	expect(
		typeof require.resolve(((bump() || true) ? "./a" : "./b").concat(""))
	).not.toBe("undefined");
	expect((await import(((bump() || true) ? "./a" : "./b") + ".js")).default).toBe(
		"a"
	);
	expect(
		(await import(useA ? ((bump() || true) ? "./a" : "./b") + ".js" : "./c.js"))
			.default
	).toBe("a");
	expect(calls).toBe(5);
});

it("should bundle a dependency inside a request a string operation folds", () => {
	expect(require(((require("./side").ok || true) ? "./a" : "./b") + "")).toBe(
		"a"
	);
	expect(require("./log")).toEqual(["side"]);
});

it("should resolve the branches of a created require from its directory", () => {
	const r = createRequire(new URL("./sub/index.js", import.meta.url));
	expect(r(r("./flag") ? "./a" : "./b")).toBe("sub-a");
	expect(r.resolve(r("./flag") ? "./a" : "./b")).toBe(r.resolve("./a"));
	expect(r.resolve("./a")).not.toBe(require.resolve("./a"));
});

it("should walk an import inside a folded context branch once", () => {
	const name = "b";
	expect(require(useA ? "./a" : (import("./c") || true) && "./" + name)).toBe(
		"a"
	);
});

it("should resolve a named AMD module a string operation folds", () => {
	expect(require("./amd")).toEqual({
		value: 42,
		asi: 0,
		trailingComma: 42,
		grouped: 42,
		groupedTrailingComma: 42,
		groupedCallee: 42,
		calls: 6
	});
});
