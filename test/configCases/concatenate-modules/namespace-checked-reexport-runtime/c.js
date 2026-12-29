import { getLabel, own } from "./shared";

it("should not check exports in a runtime that doesn't load their module", () => {
	expect(own()).toBe(1);
	expect(getLabel()).toBe("label");
});
