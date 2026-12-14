it("should evaluate an optional chain on null as undefined", () => {
	expect(null?.value === undefined ? "undefined" : "other").toBe("undefined");
});

it("should evaluate a short-circuited optional call as undefined", () => {
	let calls = 0;
	const result = null?.(calls++) === undefined ? "undefined" : "other";
	expect(result).toBe("undefined");
	expect(calls).toBe(0);
});
