import { shared } from "./shared";

it("should use the shared module in the first runtime only", () => {
	expect(shared()).toBe("shared");
});
