import { a } from "./barrel";

it("should keep the re-export of a barrel rebuilt after make", () => {
	expect(a).toBe("a");
});
