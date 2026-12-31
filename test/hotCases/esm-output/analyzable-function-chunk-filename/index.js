import update from "../../update.esm";
import value from "./value";

import.meta.webpackHot.accept("./value");

it("should load a chunk named by a function after an update", (done) => {
	expect(value).toBe("zero");
	NEXT(
		update(done, true, () => {
			expect(value).toBe("one");
			import(/* webpackChunkName: "lazy" */ "./lazy").then((lazy) => {
				expect(lazy.default).toBe("lazy");
				done();
			}, done);
		})
	);
});
