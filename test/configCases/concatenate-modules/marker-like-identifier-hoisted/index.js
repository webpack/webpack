import { kind, readProperty, sum } from "./module";

it("should keep the text after an identifier spelled like a module reference", () => {
	expect(kind).toBe("object");
	expect(sum).toBe(2);
});

it("should keep a property starting with an underscore after it", () => {
	expect(readProperty).not.toThrow();
	expect(readProperty()).toBeUndefined();
});
