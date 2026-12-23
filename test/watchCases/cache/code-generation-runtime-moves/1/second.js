import { shared } from "./shared";

it("should generate the shared module for the second runtime once it moves there", () => {
	expect(shared()).toBe("shared");
});
