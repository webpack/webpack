import fs from "fs";
import * as ns from "./barrel";
import * as ns2 from "./barrel2";
import * as strictNs from "./strict-barrel";

it("should copy runtime exports into a hoisted namespace object", () => {
	expect(Object.keys(ns).sort()).toEqual(["a", "v"]);
	expect(ns.a).toBe(3);
	expect(Reflect.get(ns, "v")).toBe(5);
});

it("should copy runtime exports of a wrapped CommonJS module", () => {
	expect(Object.keys(strictNs).sort()).toEqual(["s", "w"]);
	expect(Reflect.get(strictNs, "w")).toBe(6);
});

it("should copy runtime exports through a chain of export stars", () => {
	expect(Object.keys(ns2).sort()).toEqual(["a", "b", "v"]);
	expect(Reflect.get(ns2, "v")).toBe(5);
});

it("should keep the barrels hoisted", () => {
	const source = fs.readFileSync(__filename, "utf8");
	expect(source).toContain("NAMESPACE OBJECT: ./barrel.js");
	expect(source).toContain("NAMESPACE OBJECT: ./barrel2.js");
	expect(source).toContain("NAMESPACE OBJECT: ./strict-barrel.js");
});
