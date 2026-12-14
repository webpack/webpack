import update from "../../update.esm";
import value from "./value";

it("should download updates whose filenames hold a percent sign, a space, a query and a fragment", (done) => {
	import(/* webpackChunkName: "lazy%41 b" */ "./lazy").then((lazy) => {
		expect(value).toBe(1);
		expect(lazy.default).toBe("lazy 1");
		import.meta.webpackHot.accept(["./value", "./lazy"], () => {
			expect(value).toBe(2);
			import("./lazy").then((updated) => {
				expect(updated.default).toBe("lazy 2");
				done();
			}, done);
		});
		NEXT(update(done));
	}, done);
});
