import { other } from "./x.js";

// `x.js` renders once for both runtimes, but its import of the cycle is unused
// here, so this runtime loads neither the cycle nor waits for it.
it("should not wait for a cycle where the import is unused", () => {
	expect(other()).toBe("o");
});
