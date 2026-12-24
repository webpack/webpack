class Error {}

it("should throw the global Error from the require function", () => {
	let thrown;
	try {
		__webpack_require__("missing");
	} catch (err) {
		thrown = err;
	}
	expect(thrown).not.toBeInstanceOf(Error);
	expect(thrown.code).toBe("MODULE_NOT_FOUND");
});
