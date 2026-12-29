import { getDirect, getLabel, own } from "./shared";

it("should not check exports in a runtime that only reads the module directly", () => {
	expect(own()).toBe(1);
	expect(getDirect()).toBe("parsed");
	expect(getLabel()).toBe("label");
});
