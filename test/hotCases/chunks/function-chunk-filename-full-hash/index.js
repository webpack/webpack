import value from "./value";

module.hot.accept("./value");

it("should load a chunk named by a function after an update", (done) => {
	expect(value).toBe("zero");
	NEXT(
		require("../../update")(done, true, () => {
			expect(value).toBe("one");
			import(/* webpackChunkName: "lazy" */ "./lazy").then((lazy) => {
				expect(lazy.default).toBe("lazy");
				done();
			}, done);
		})
	);
});
