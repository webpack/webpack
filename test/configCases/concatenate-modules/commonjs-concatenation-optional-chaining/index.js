import { member, missing, nested } from "./consumer";

it("should substitute a require() behind optional chaining", () => {
	expect(member()).toBe("value");
	expect(nested()).toBe("nested");
	expect(missing()).toBe(undefined);
});
