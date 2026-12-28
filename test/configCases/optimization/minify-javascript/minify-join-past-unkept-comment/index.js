function joined(value) {
	var url;
	/* kept banner */
	url = value.url;
	if (!url) throw new Error("none");
	return url;
}

it("should join a declaration and its set across a comment a callback decides on", () => {
	expect(joined({ url: "x" })).toBe("x");
	expect(() => joined({ url: "" })).toThrow("none");
});
