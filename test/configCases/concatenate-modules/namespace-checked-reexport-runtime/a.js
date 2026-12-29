import { getLabel, has, parse } from "./shared";

it("should check exports in the runtime that reads them", () => {
	expect(has()).toBe(false);
	expect(parse()).toBe("parsed");
	expect(getLabel()).toBe("label");
});
