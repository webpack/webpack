import { a } from "./barrel";

// built but kept out of every chunk, so rebuilding it after chunks exist is safe
require.resolveWeak("./consumer");

it("should keep the re-export of a barrel rebuilt after make", () => {
	expect(a).toBe("a");
});
