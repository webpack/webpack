import * as library from "./library.mjs";

it("should export an entry that declares a global the runtime mentions", () => {
	expect(new library.Promise().name()).toBe("own");
});
