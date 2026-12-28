import update from "../../update.esm";
import value from "./value";

import.meta.webpackHot.accept("./value");

it("should reach a chunk whose name the update moved", (done) => {
	expect(value).toBe("zero");
	NEXT(
		update(done, true, () => {
			// Loaded for the first time after the update, so the url the running runtime
			// reads is the one the update re-shipped. The name this build gave the chunk
			// is new, and the one the first build baked still sits beside it.
			import("./lazy")
				.then((lazy) => {
					expect(lazy.value).toBe("one");
					done();
				})
				.catch(done);
		})
	);
});
