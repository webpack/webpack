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
