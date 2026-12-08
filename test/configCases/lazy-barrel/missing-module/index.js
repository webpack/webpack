import { a } from "./barrel";

it("should import the re-export of the barrel", () => {
	expect(a).toBe("a");
});
