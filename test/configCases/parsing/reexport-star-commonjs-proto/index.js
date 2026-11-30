import * as d from "./d.js";

it("should reexport a dynamic CommonJS export named __proto__", () => {
	expect(Object.prototype.hasOwnProperty.call(d, "__proto__")).toBe(true);
	expect(d[String("__proto__")]).toBe(5);
	expect(d[String("z")]).toBe(1);
	expect(d.own).toBe(1);
});
