it("runtime-performance: should not take too long to evaluate nested async modules", async () => {
	// A regression re-walking the async DAG per path is exponential and hangs.
	await import(/* webpackMode: "eager" */ "./loader.js?i=40!./loader.js");
});
