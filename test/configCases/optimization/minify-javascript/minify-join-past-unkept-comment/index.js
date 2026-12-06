function read(value) {
	return value;
}

function joined(value) {
	var url;
	/* kept banner */
	url = read(value);
	if (!url) throw new Error("none");
	return url;
}

it("should join a declaration and its set across a comment a callback decides on", () => {
	expect(joined("x")).toBe("x");
	expect(() => joined("")).toThrow("none");
});
