import update from "../../update.esm";
import value from "./value";

it("should update a module of the entry this one depends on", (done) => {
	expect(value).toBe("value-1");
	import("./lazy")
		.then((lazy) => {
			expect(lazy.default).toBe("lazy-1");
			NEXT(
				update(done, true, () => {
					expect(value).toBe("value-2");
					import("./lazy")
						.then((lazy) => {
							expect(lazy.default).toBe("lazy-2");
							done();
						})
						.catch(done);
				})
			);
		})
		.catch(done);
});

import.meta.webpackHot.accept(["./value", "./lazy"]);
