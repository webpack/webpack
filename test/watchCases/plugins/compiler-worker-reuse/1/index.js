it("should run the rebuild's task on the thread of the first build", () => {
	expect(SAME_THREAD).toBe(true);
});

it("should release the thread the first build did not use", () => {
	// a minimized build runs the minimizer on the pool too, so both threads were used
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(TRIMMED).toBe(true);
	}
});
