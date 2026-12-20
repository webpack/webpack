import { a } from "./barrel";

it("should build the barrel's requested re-export", () => {
	expect(a).toBe("a");
});
