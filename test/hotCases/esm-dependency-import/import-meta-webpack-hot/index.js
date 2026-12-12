import {val} from "./module";

it("should accept changes", (done) => {
	expect(val).toBe(1);
	// finish only once the update applied, so the rebuild never outlives the compiler
	NEXT(require("../../update")(done, true, () => done()));
});
