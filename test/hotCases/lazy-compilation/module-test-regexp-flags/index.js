it("should lazily compile every import a global and sticky test matches", (done) => {
	let resolvedA;
	let resolvedB;
	const promiseA = import("./moduleA").then((r) => (resolvedA = r));
	const promiseB = import("./moduleB").then((r) => (resolvedB = r));
	// moduleC is a plain async chunk, while moduleA and moduleB need a re-compile
	import("./moduleC")
		.then((resolvedC) => {
			expect(resolvedC).toHaveProperty("default", "C");
			expect(resolvedA).toBe(undefined);
			expect(resolvedB).toBe(undefined);
			NEXT_DEFERRED(
				require("../../update")(done, true, () => {
					Promise.all([promiseA, promiseB]).then((results) => {
						expect(results[0]).toHaveProperty("default", "A");
						expect(results[1]).toHaveProperty("default", "B");
						setTimeout(() => {
							done();
						}, 100);
					}, done);
				})
			);
		})
		.catch(done);
});
