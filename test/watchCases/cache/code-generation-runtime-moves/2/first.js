import { shared } from "./shared";

it("should generate the shared module for both runtimes in the first", () => {
	expect(shared()).toBe("shared");
});
