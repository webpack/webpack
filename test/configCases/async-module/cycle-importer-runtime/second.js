import "./a.js";
import { fromX } from "./x.js";

// `p.js` is in the cycle only through an import this runtime does not use, so
// this runtime never loads it and must not wait for it.
it("should wait only for the cycle members this runtime loads", () => {
	expect(fromX).toBe("at");
});
