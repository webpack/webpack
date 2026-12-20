import "./a.js";
import { fromX } from "./x.js";

// `p.js` is not loaded here, so the shared `x.js` must not require it, even
// after this runtime gets a new id and the other runtimes keep theirs.
it("should not wait for a cycle member this runtime does not load", () => {
	expect(fromX).toBe("at");
});
