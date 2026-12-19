import Default, { declared, Declared, exported } from "./declarations";
import { values } from "./expressions";

it("should preserve declarations without redundant export separators", () => {
	expect(declared()).toBe(1);
	expect(new Declared()).toBeInstanceOf(Declared);
	expect(exported()).toBe(2);
	expect(new Default()).toBeInstanceOf(Default);
});

it("should keep separators after expressions ending in braces or loop bodies", () => {
	expect(values).toEqual([3, 4, true, 5, 6, 7, 8, 9, 10, 11, 12, 13]);
});
