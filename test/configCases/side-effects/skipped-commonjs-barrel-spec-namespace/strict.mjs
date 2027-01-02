import { dynamic, flagged, plain } from "./barrel.js";

it("should read in a strict ES module inherited and missing keys of required objects", () => {
	expect(typeof flagged.toString).toBe("function");
	expect(flagged.hasOwnProperty("a")).toBe(true);
	expect(flagged.missing).toBeUndefined();
	expect(typeof plain.toString).toBe("function");
	expect(plain.hasOwnProperty("a")).toBe(true);
	expect(plain.missing).toBeUndefined();
	expect(typeof dynamic.toString).toBe("function");
	expect(dynamic.hasOwnProperty("a")).toBe(true);
	expect([flagged.a, plain.a, dynamic.a]).toEqual([1, 1, 1]);
});
