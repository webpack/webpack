function conditional(count) {
	function value() {
		return count-- > 0 ? 10 : -0;
	}
	switch (value()) {
		case true:
			return "ran";
	}
	return "skipped";
}

function onRight(count) {
	function value() {
		return count-- > 0 ? 10 : -0;
	}
	switch (true) {
		case value():
			return "ran";
	}
	return "skipped";
}

function withDefault(count) {
	function value() {
		return count-- > 0 ? 10 : -0;
	}
	switch (value()) {
		case true:
			return "ran";
		default:
			return "skipped";
	}
}

it("should not print a `switch` as an `if` on a value that binds looser than `===`", () => {
	expect(conditional(60)).toBe("skipped");
	expect(onRight(60)).toBe("skipped");
	expect(withDefault(60)).toBe("skipped");
});
